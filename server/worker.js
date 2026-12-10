/* Plaza Town Square: Cloudflare server.
   - Serves the game (public/) as static files.
   - /ws opens a WebSocket to one "World" Durable Object that relays
     player presence (who is where) and stores the shared data
     (board posts, pins, player registry, land, global chat) in SQLite.

   Protocol (JSON text frames)
   client -> server
     {t:'pr', d:patch}                 merge into my presence, relay to others
     {t:'em', e:topic, d:data}         relay a moment (voice signalling); d.to = peer targets one player
     {t:'sub', c:collection, n:limit}  subscribe: get a snapshot now, then live changes
     {t:'set', q, c, id, d}            write a document (only your own id, unless admin)
     {t:'del', q, c, id}               delete a document (same rule)
   server -> client
     {t:'me', peer, uid, admin}
     {t:'peers', l:[[peer, presence], ...]}   everyone already here
     {t:'pp', p:peer, d:patch}                 someone's presence changed (merge)
     {t:'pl', p:peer}                          someone left
     {t:'em', p:peer, e, d}
     {t:'snap', c, docs:[[id, data], ...]}
     {t:'doc', c, id, d}                       d === null means deleted
     {t:'ok', q} / {t:'err', q, m}
*/

const COLLECTIONS = new Set(['posts', 'pins', 'reg', 'land', 'gchat', 'announcements', 'notes', 'world']);
const MAX_DOC = 200 * 1024;          // bytes per document
const MAX_PER_COLL = 2000;           // documents kept per collection
const MAX_PRESENCE = 1800;           // bytes; must fit the 2 KB socket attachment
const MAX_EMIT = 16 * 1024;
const MSG_BURST = 60, MSG_RATE = 30; // per connection: burst, then messages per second
const WRITE_BURST = 8, WRITE_RATE = 0.5;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/ws') {
      if (request.headers.get('Upgrade') !== 'websocket') return new Response('Expected a WebSocket', { status: 426 });
      const stub = env.WORLD.get(env.WORLD.idFromName('world'));
      return stub.fetch(request);
    }
    if (url.pathname === '/health') return new Response('ok');
    if (url.pathname === '/turn') return turn(env);
    return env.ASSETS.fetch(request);
  },
};

/* Voice relay (TURN). Phones on mobile data often cannot reach each other directly;
   a TURN relay passes the audio through Cloudflare instead. Needs two secrets:
   TURN_KEY_ID and TURN_KEY_API_TOKEN (Realtime > TURN Server in the dashboard).
   Without them, only free STUN is used and some players may not hear each other. */
const STUN_ONLY = [{ urls: ['stun:stun.cloudflare.com:3478', 'stun:stun.l.google.com:19302'] }];
let turnCache = null;
async function turn(env) {
  const json = (o) => new Response(JSON.stringify(o), { headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
  if (!env.TURN_KEY_ID || !env.TURN_KEY_API_TOKEN) return json({ iceServers: STUN_ONLY, relay: false });
  if (turnCache && turnCache.until > Date.now()) return json(turnCache.body);
  try {
    const r = await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${env.TURN_KEY_ID}/credentials/generate-ice-servers`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.TURN_KEY_API_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ ttl: 86400 }),
    });
    if (!r.ok) throw new Error('turn ' + r.status);
    const d = await r.json();
    // Browsers block port 53, so drop those addresses.
    const iceServers = (d.iceServers ? [].concat(d.iceServers) : []).map(s => ({ ...s, urls: [].concat(s.urls).filter(u => !/:53(\?|$)/.test(u)) })).filter(s => s.urls.length);
    turnCache = { until: Date.now() + 6 * 3600e3, body: { iceServers: [...STUN_ONLY, ...iceServers], relay: true } };
    return json(turnCache.body);
  } catch (e) {
    return json({ iceServers: STUN_ONLY, relay: false });
  }
}

async function sha16(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('plaza:' + s));
  return [...new Uint8Array(b)].slice(0, 8).map(x => x.toString(16).padStart(2, '0')).join('');
}
function sameStr(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0;
}
const bucket = (burst) => ({ tk: burst, at: Date.now() });
function take(b, burst, rate) {
  const now = Date.now(); b.tk = Math.min(burst, b.tk + (now - b.at) / 1000 * rate); b.at = now;
  if (b.tk < 1) return false; b.tk -= 1; return true;
}

export class World {
  constructor(ctx, env) {
    this.ctx = ctx; this.env = env;
    this.cache = new Map();   // collection -> Map(id -> {d: string, ts})
    this.limits = new Map();  // websocket -> {m, w}  rate buckets (reset on wake, which is fine)
    ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS docs (c TEXT NOT NULL, id TEXT NOT NULL, d TEXT NOT NULL, ts INTEGER NOT NULL, PRIMARY KEY (c, id))');
    // Keep-alive pings are answered without waking the object.
    try { ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong')); } catch (e) {}
  }

  async fetch(request) {
    const url = new URL(request.url);
    const secret = (url.searchParams.get('s') || '').slice(0, 128);
    if (secret.length < 16) return new Response('Missing player key', { status: 400 });
    const uid = await sha16(secret);
    const key = this.env.ADMIN_KEY || '';
    const admin = !!key && sameStr(url.searchParams.get('a') || '', key);
    const peer = crypto.randomUUID().slice(0, 12);

    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ peer, uid, admin, pr: {}, subs: {} });

    server.send(JSON.stringify({ t: 'me', peer, uid, admin }));
    const l = [];
    for (const ws of this.ctx.getWebSockets()) {
      if (ws === server) continue;
      const a = this.att(ws); if (a && a.peer && Object.keys(a.pr).length) l.push([a.peer, a.pr]);
    }
    server.send(JSON.stringify({ t: 'peers', l }));
    return new Response(null, { status: 101, webSocket: client });
  }

  att(ws) { try { return ws.deserializeAttachment(); } catch (e) { return null; } }
  lim(ws) { let x = this.limits.get(ws); if (!x) { x = { m: bucket(MSG_BURST), w: bucket(WRITE_BURST) }; this.limits.set(ws, x); } return x; }
  others(ws, msg) {
    const s = typeof msg === 'string' ? msg : JSON.stringify(msg);
    for (const o of this.ctx.getWebSockets()) if (o !== ws) { try { o.send(s); } catch (e) {} }
  }

  async webSocketMessage(ws, raw) {
    if (typeof raw !== 'string' || raw.length > MAX_DOC + 1024) return;
    if (!take(this.lim(ws).m, MSG_BURST, MSG_RATE)) return;
    let m; try { m = JSON.parse(raw); } catch (e) { return; }
    if (!m || typeof m !== 'object') return;
    const a = this.att(ws); if (!a) return;

    if (m.t === 'pr') {
      if (!m.d || typeof m.d !== 'object' || Array.isArray(m.d)) return;
      const next = Object.assign({}, a.pr, m.d);
      let s = JSON.stringify(next);
      if (s.length > MAX_PRESENCE) { delete next.say; s = JSON.stringify(next); if (s.length > MAX_PRESENCE) return; }
      a.pr = next; ws.serializeAttachment(a);
      this.others(ws, { t: 'pp', p: a.peer, d: m.d });
      return;
    }

    if (m.t === 'em') {
      if (typeof m.e !== 'string' || m.e.length > 40) return;
      const s = JSON.stringify({ t: 'em', p: a.peer, e: m.e, d: m.d === undefined ? null : m.d });
      if (s.length > MAX_EMIT) return;
      const to = m.d && typeof m.d === 'object' ? m.d.to : null;
      for (const o of this.ctx.getWebSockets()) {
        if (o === ws) continue;
        if (to) { const oa = this.att(o); if (!oa || oa.peer !== to) continue; }
        try { o.send(s); } catch (e) {}
      }
      return;
    }

    if (m.t === 'sub') {
      if (!COLLECTIONS.has(m.c)) return;
      const n = Math.max(1, Math.min(MAX_PER_COLL, m.n | 0 || 500));
      a.subs[m.c] = n; ws.serializeAttachment(a);
      const docs = [...this.coll(m.c).entries()].sort((x, y) => y[1].ts - x[1].ts).slice(0, n);
      ws.send(`{"t":"snap","c":${JSON.stringify(m.c)},"docs":[${docs.map(([id, v]) => `[${JSON.stringify(id)},${v.d}]`).join(',')}]}`);
      return;
    }

    if (m.t === 'set' || m.t === 'del') {
      const fail = (msg) => ws.send(JSON.stringify({ t: 'err', q: m.q, m: msg }));
      if (!COLLECTIONS.has(m.c)) return fail('unknown collection');
      if (typeof m.id !== 'string' || !m.id || m.id.length > 80) return fail('bad id');
      if (m.id !== a.uid && !a.admin) return fail('not yours');
      if (!take(this.lim(ws).w, WRITE_BURST, WRITE_RATE)) return fail('slow down');
      const c = this.coll(m.c);
      let d = null;
      if (m.t === 'set') {
        if (!m.d || typeof m.d !== 'object') return fail('bad data');
        d = JSON.stringify(m.d);
        if (d.length > MAX_DOC) return fail('too big');
        const ts = Date.now();
        this.ctx.storage.sql.exec('INSERT OR REPLACE INTO docs (c, id, d, ts) VALUES (?, ?, ?, ?)', m.c, m.id, d, ts);
        c.set(m.id, { d, ts });
        if (c.size > MAX_PER_COLL) this.trim(m.c, c);
      } else {
        this.ctx.storage.sql.exec('DELETE FROM docs WHERE c = ? AND id = ?', m.c, m.id);
        c.delete(m.id);
      }
      ws.send(JSON.stringify({ t: 'ok', q: m.q }));
      const out = `{"t":"doc","c":${JSON.stringify(m.c)},"id":${JSON.stringify(m.id)},"d":${d === null ? 'null' : d}}`;
      for (const o of this.ctx.getWebSockets()) {
        const oa = this.att(o); if (oa && oa.subs && oa.subs[m.c]) { try { o.send(out); } catch (e) {} }
      }
    }
  }

  coll(name) {
    let c = this.cache.get(name);
    if (!c) {
      c = new Map();
      for (const r of this.ctx.storage.sql.exec('SELECT id, d, ts FROM docs WHERE c = ?', name)) c.set(r.id, { d: r.d, ts: r.ts });
      this.cache.set(name, c);
    }
    return c;
  }
  trim(name, c) {
    const old = [...c.entries()].sort((x, y) => x[1].ts - y[1].ts).slice(0, c.size - MAX_PER_COLL);
    for (const [id] of old) { c.delete(id); this.ctx.storage.sql.exec('DELETE FROM docs WHERE c = ? AND id = ?', name, id); }
  }

  async webSocketClose(ws, code) { this.gone(ws); try { ws.close(code === 1005 || code === 1006 ? 1000 : code, 'bye'); } catch (e) {} }
  async webSocketError(ws) { this.gone(ws); }
  gone(ws) {
    this.limits.delete(ws);
    const a = this.att(ws); if (a && a.peer) this.others(ws, { t: 'pl', p: a.peer });
  }
}

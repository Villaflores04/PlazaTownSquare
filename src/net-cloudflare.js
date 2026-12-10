/* Plaza Town Square: Cloudflare network adapter.
   Gives the game the same window.claude.use('room' | 'db' | 'user') API it uses
   inside the Claude artifact, but backed by our own server at /ws.
   Only included in the Cloudflare build (public/index.html). */
(function () {
  if (window.claude && window.claude.use) return;
  if (!/^https?:$/.test(location.protocol)) return;

  const LS = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  const rnd = n => { const a = new Uint8Array(n); crypto.getRandomValues(a); return [...a].map(x => x.toString(16).padStart(2, '0')).join(''); };

  // Player key: a secret kept on this device. The server turns it into your player id.
  let secret = LS('plaza.key'); if (!secret || secret.length < 32) { secret = rnd(24); LS('plaza.key', secret); }
  // Owner: open the site once with ?admin=YOUR_ADMIN_KEY; it is remembered on this device.
  try {
    const u = new URL(location.href), ak = u.searchParams.get('admin');
    if (ak !== null) { LS('plaza.adminKey', ak); u.searchParams.delete('admin'); history.replaceState(null, '', u.pathname + u.search + u.hash); }
  } catch (e) {}
  const adminKey = LS('plaza.adminKey') || '';

  const uidP = crypto.subtle.digest('SHA-256', new TextEncoder().encode('plaza:' + secret))
    .then(b => [...new Uint8Array(b)].slice(0, 8).map(x => x.toString(16).padStart(2, '0')).join(''));

  /* ---------- connection ---------- */
  let ws = null, open = false, myPeer = null, admin = false, tries = 0, pingT = 0, pingAt = 0, rtt = 0;
  let meWait = []; const pend = new Map(); let qn = 0;
  const connL = [], peersL = [], topicL = new Map();
  const peers = new Map();           // peer -> presence
  let myPr = {}, prDirty = null, prLast = 0, prTimer = 0;
  const subs = new Map();            // collection -> {n, docs: Map, ls: Set}

  function send(o) { if (open && ws && ws.readyState === 1) { ws.send(JSON.stringify(o)); return true; } return false; }

  function connect() {
    const url = (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws?s=' + encodeURIComponent(secret) + (adminKey ? '&a=' + encodeURIComponent(adminKey) : '');
    try { ws = new WebSocket(url); } catch (e) { retry(); return; }
    ws.onopen = () => {
      open = true; tries = 0;
      clearInterval(pingT); rtt = 0; window.PLAZA_PING = 0;
      // Round-trip time to the server, shown as "ms" in the clock menu. The server answers
      // 'ping' with 'pong' without waking up, so this costs nothing.
      const ping = () => { if (pingAt && performance.now() - pingAt < 10000) return; pingAt = performance.now(); try { ws.send('ping'); } catch (e) {} };
      pingT = setInterval(ping, 3000); setTimeout(ping, 300);
      if (Object.keys(myPr).length) send({ t: 'pr', d: myPr });
      for (const [c, s] of subs) send({ t: 'sub', c, n: s.n });
      for (const [q, p] of pend) send(p.msg);
      connL.forEach(f => f(true));
    };
    ws.onmessage = ev => {
      if (ev.data === 'pong') { if (pingAt) { const ms = performance.now() - pingAt; pingAt = 0; rtt = rtt ? rtt * 0.7 + ms * 0.3 : ms; window.PLAZA_PING = Math.max(1, Math.round(rtt)); } return; }
      let m; try { m = JSON.parse(ev.data); } catch (e) { return; }
      switch (m.t) {
        case 'me': myPeer = m.peer; admin = !!m.admin; meWait.forEach(f => f()); meWait = []; peers.clear(); peerChanged(); break;
        case 'peers': for (const [p, d] of m.l) peers.set(p, d); peerChanged(); break;
        case 'pp': peers.set(m.p, Object.assign({}, peers.get(m.p) || {}, m.d)); peerChanged(); break;
        case 'pl': peers.delete(m.p); peerChanged(); break;
        case 'em': { const ls = topicL.get(m.e); if (ls) ls.forEach(f => { try { f({ peer: m.p, sameTab: false, data: m.d }); } catch (e) {} }); break; }
        case 'snap': { const s = subs.get(m.c); if (!s) break; s.docs = new Map(m.docs.map(([id, d]) => [id, d])); fire(s); break; }
        case 'doc': { const s = subs.get(m.c); if (!s) break; if (m.d === null) s.docs.delete(m.id); else s.docs.set(m.id, m.d); fire(s); break; }
        case 'ok': case 'err': { const p = pend.get(m.q); if (!p) break; pend.delete(m.q); clearTimeout(p.to); m.t === 'ok' ? p.res() : p.rej(new Error(m.m || 'error')); break; }
      }
    };
    ws.onclose = () => {
      const was = open; open = false; clearInterval(pingT); pingAt = 0; window.PLAZA_PING = 0;
      if (peers.size) { peers.clear(); peerChanged(); }
      if (was) connL.forEach(f => f(false));
      retry();
    };
    ws.onerror = () => {};
  }
  function retry() { tries++; setTimeout(connect, Math.min(15000, 500 * 2 ** Math.min(tries, 5)) + Math.random() * 500); }

  let peerT = 0;
  function peerChanged() {
    if (peerT) return;
    peerT = setTimeout(() => {
      peerT = 0;
      const list = [];
      if (myPeer) list.push({ peer: myPeer, sameTab: true, presence: myPr });
      for (const [peer, presence] of peers) list.push({ peer, sameTab: false, presence });
      peersL.forEach(f => { try { f({ peers: list }); } catch (e) { console.error(e); } });
    }, 16);
  }

  /* ---------- room ---------- */
  const PR_GAP = 100; // ms between presence sends; keeps the free plan's message budget
  function flushPr() {
    prTimer = 0; if (!prDirty) return;
    if (send({ t: 'pr', d: prDirty })) { prDirty = null; prLast = Date.now(); }
  }
  const room = Object.freeze({
    presence(patch) {
      if (!patch || typeof patch !== 'object') return Promise.resolve();
      myPr = Object.assign({}, myPr, patch);
      prDirty = Object.assign(prDirty || {}, patch);
      const wait = PR_GAP - (Date.now() - prLast);
      if (wait <= 0 && !prTimer) flushPr(); else if (!prTimer) prTimer = setTimeout(flushPr, Math.max(0, wait));
      return Promise.resolve();
    },
    onPeers(fn) { peersL.push(fn); peerChanged(); return () => { const i = peersL.indexOf(fn); if (i >= 0) peersL.splice(i, 1); }; },
    onConnection(fn) { connL.push(fn); if (open) fn(true); return () => {}; },
    emit(topic, data) { send({ t: 'em', e: String(topic), d: data }); return Promise.resolve(); },
    on(topic, fn) { if (!topicL.has(topic)) topicL.set(topic, new Set()); topicL.get(topic).add(fn); return () => topicL.get(topic).delete(fn); },
  });

  /* ---------- db ---------- */
  function fire(s) {
    const docs = [...s.docs.entries()].map(([id, d]) => ({ id, data: () => d }));
    const snap = { docs, size: docs.length, empty: !docs.length };
    s.ls.forEach(f => { try { f(snap); } catch (e) { console.error(e); } });
  }
  function write(msg) {
    return new Promise((res, rej) => {
      const q = ++qn; msg.q = q;
      const to = setTimeout(() => { pend.delete(q); rej(new Error('offline')); }, 12000);
      pend.set(q, { msg, res, rej, to });
      send(msg);
    });
  }
  function docRef(c, id) {
    return {
      id,
      set: data => write({ t: 'set', c, id, d: JSON.parse(JSON.stringify(data)) }),
      delete: () => write({ t: 'del', c, id }),
    };
  }
  function query(c, n) {
    return {
      limit: k => query(c, k),
      doc: id => docRef(c, id),
      onSnapshot(fn, err) {
        let s = subs.get(c);
        if (!s) { s = { n: n || 500, docs: new Map(), ls: new Set(), got: false }; subs.set(c, s); send({ t: 'sub', c, n: s.n }); }
        else if ((n || 500) > s.n) { s.n = n; send({ t: 'sub', c, n }); }
        s.ls.add(fn);
        return () => s.ls.delete(fn);
      },
    };
  }
  const db = Object.freeze({
    collection: c => query(c, 0),
    doc: path => { const i = path.indexOf('/'); return docRef(path.slice(0, i), path.slice(i + 1)); },
  });

  /* ---------- user ---------- */
  const meReady = () => myPeer ? Promise.resolve() : new Promise(r => { meWait.push(r); setTimeout(r, 6000); });
  const user = Object.freeze({
    id: () => uidP,
    canEdit: () => meReady().then(() => admin),
    can: () => Promise.resolve(true),
    me: () => Promise.resolve(null),
  });

  window.PLAZA_NET = true;
  connect();
  const api = { room, db, user };
  window.claude = Object.freeze({ use: name => Promise.resolve(api[name] || null) });
})();

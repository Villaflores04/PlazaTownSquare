/* =============================== 🧚 WHISP: "Ang Huling Alitaptap" ===============================
   A tiny glowing spirit who guides new players through the normal maps. Each map has a short chapter
   that teaches what you do there and gives a clue to one legendary treasure. The finale is at the
   Dambana ng Diwata on the Peak: every legend stone you earn gives Whisp back one memory.
   Whisp never enters the legend realms. */
const WH_LEGEND_SC=new Set(['bir','sky','ilalim','kataw','deep']);
const whLegendHere=()=>RM_IDS.has(me.scene)||WH_LEGEND_SC.has(me.scene);
const WH_STONES=['magindara','minokawa','sarimanok','bakunawa','sigbin'];
const whStones=()=>WH_STONES.filter(id=>{try{return hasStone(id)}catch(e){return false}}).length;
const WH_CH=[
  {k:'town',sc:['o','h'],e:'⛲',name:'The Town Square',
    intro:['Psst! Down here! No, up here! Hello!','I am… hmm. I don’t remember my name. Call me Whisp, I suppose. I woke up by this fountain with no memories at all.','All I know is that the light on top of the mountain went dark, and the five legends stopped answering. Will you help me find out why?','Let’s start small, in the Town Square by the fountain, where everyone meets.'],
    steps:[{t:'Tap the 🧚 button to talk to Whisp.',ev:'whisp'},{t:'Say hello in the chat.',ev:'chat'}],
    done:['You’re a natural! People here are friendly. You can read announcements on the board, and send notes too.','I feel… a little brighter. Let’s look around the rest of the town. Try the Palengke, the beach, the park, Sangandaan, Animal Land, or the mountain.'],reward:300},
  {k:'market',sc:['m','mh'],e:'🧺',name:'The Palengke',
    intro:['The Palengke! It smells like bread and fish and fresh vegetables.','Everything you catch, grow or find can be sold here, and you can buy seeds, food, clothes and furniture.'],
    steps:[{t:'Sell something to a vendor.',ev:'sell'},{t:'Buy something from a stall.',ev:'buy'}],
    done:['A vendor told me something while you were shopping: “Long ago a little light used to visit the market every morning.”','A little light… like me? My chest feels warm when I hear that.'],reward:400},
  {k:'beach',sc:['c'],e:'🎣',name:'Baybayin Beach',lg:'magindara',
    intro:['The sea! Look how it sparkles.','Fishing is easy: face the water, cast, wait for the bite, and reel in when the fish is in the zone.'],
    steps:[{t:'Catch 3 fish.',ev:'got',f:id=>ITEMS[id].cat==='fish',n:3}],
    done:['The old fishermen whisper about a golden lapu-lapu that only bites in the rain, far out in the deep water.','And a golden dalag that rises in the river, deep at night.','They say only the Pamingwit ng Diwata can hold one. Aling Rosing sells it at her fish stall, if you can save up.','If you ever catch one… bring it to the Dambana on the Peak. I think the Magindara is waiting for it.'],reward:500},
  {k:'park',sc:['p'],e:'🦋',name:'Liwasang Luntian',lg:'minokawa',
    intro:['Trees! Flowers! Bugs everywhere!','Ate Mayumi lends nets to catch bugs. Swing when one flutters close.'],
    steps:[{t:'Talk to Ate Mayumi.',ev:'talk',k:['bug']},{t:'Catch 3 bugs.',ev:'got',f:id=>ITEMS[id].cat==='bug',n:3}],
    done:['Ate Mayumi says that if you catch every kind of bug in the park, she will give you her lola’s net, the Lambat ng Diwata.','With it, up in the canopy at night, a Diwata butterfly sometimes appears.','A Diwata butterfly… it looks like family to me. The Minokawa loves them. Offer one at the Dambana.'],reward:500},
  {k:'animals',sc:['al'],e:'🐔',name:'Animal Land',lg:'sarimanok',
    intro:['Moo! Baa! Bok bok bok!','Mang Lando sells animals for your land, and Ate Mimi has pets that follow you around.'],
    steps:[{t:'Talk to Mang Lando.',ev:'talk',k:['lando']},{t:'Talk to Ate Mimi.',ev:'talk',k:['mimi']}],
    done:['Mang Lando told me a secret: a hen that is completely happy sometimes lays a Gintong Itlog, a golden egg.','Feed her, care for her, keep her happy… The Sarimanok can never resist a golden egg. Bring it to the Dambana.'],reward:500},
  {k:'cross',sc:['s'],e:'🍄',name:'Sangandaan',lg:'bakunawa',
    intro:['The crossroads above the waterfall. West is the Palengke, north is the mountain.','Mang Pido buys anything you gather in the woods: mushrooms, herbs and wild fruit.'],
    steps:[{t:'Talk to Mang Pido.',ev:'talk',k:['pido']},{t:'Gather 3 things from the woods.',ev:'got',f:id=>ITEMS[id].cat==='forage',n:3}],
    done:['Mang Pido says if you find every kind of forage, he will give you the Bakol ng Diwata, his enchanted basket.','With it, deep in the woods while it rains, you may find a Kabuteng Diwata, a mushroom that glows… just like me.','The great Bakunawa of the moon dreams of that mushroom. Offer it at the Dambana.'],reward:500},
  {k:'mount',sc:['b1','b2','m1','m2','m3'],e:'⛏️',name:'Bundok',lg:'sigbin',
    intro:['The mountain! The air is thinner here, but I feel stronger the higher we go.','Panday Berto the blacksmith makes tools, and the mine has stones and gems to dig up.'],
    steps:[{t:'Talk to Panday Berto at the foothills.',ev:'talk',k:['berto']},{t:'Mine 3 stones or gems.',ev:'got',f:id=>ITEMS[id].cat==='ore',n:3}],
    done:['The miners talk about the monster trial on the fourth floor. Whoever wins it earns the Piko ng Diwata.','With that pickaxe, on the deepest floor of the mine, you might dig up the Mutya ng Bundok.','The Sigbin guards everything lost under the mountain. The Mutya is its heart’s wish. Bring it to the Dambana.'],reward:600},
  {k:'peak',sc:['b5'],e:'⛩️',name:'The Peak',
    intro:['The Peak… and there, the Dambana ng Diwata. The shrine whose light went dark.','I know this place. I know it! Why do I know it?','Every legend once came here for an offering. If you bring one of the five treasures, maybe the light will come back.'],
    steps:[{t:'Offer a legendary treasure at the Dambana ng Diwata and earn a legend stone.',ev:'stones',n:1}],
    done:['The light is back! And I… I remember!','I am the Diwata of the Peak. When the legends were sealed away, my light broke, and all that was left was a tiny spark. Me.','Every treasure you bring back gives me another memory. Let’s find them all.'],reward:2000}];
const WH_MEM=['I remember the first morning, when I lit the shrine and the whole town woke up singing.','I remember the Magindara bringing lost boats home through the fog.','I remember the Minokawa flying so high it nearly swallowed the moon, and laughing when I scolded it.','I remember the Sarimanok dancing at a wedding in Biringan, its tail like a rainbow.','I remember everything now. Thank you, friend. The Peak shines again, and so do I.'];
function whS(){const w=wal();if(!w.wh||typeof w.wh!=='object')w.wh={on:1,ch:{},mem:0};w.wh.ch=w.wh.ch||{};return w.wh}
function whCh(k){const S=whS();return S.ch[k]||(S.ch[k]={s:-1,n:0})}
const whDone=k=>{const C=WH_CH.find(c=>c.k===k);return whCh(k).s>=C.steps.length};
const WHX={x:0,y:0,sc:'',say:null,sayT:0,unread:0,legendNote:'',coins:null,glowT:0};
function whSay(lines,title){WHX.unread=0;sheetMode='npc';openSheet(h('h2',{id:'sheetTitle',text:title||'🧚 Whisp'}),...lines.map(l=>h('div',{className:'paper sm',text:l})),...whTasks())}
function whBubble(t){WHX.say=t;WHX.sayT=performance.now();WHX.unread=1}
function whStart(C){const st=whCh(C.k);if(st.s>=0)return;if(C.k!=='town'&&!whDone('town'))return;
  if(C.lg&&(()=>{try{return hasStone(C.lg)}catch(e){return false}})()){st.s=C.steps.length;saveW();return}
  st.s=0;st.n=0;saveW();whBubble(C.e+' '+C.name);toast('🧚 Whisp',C.name+': '+C.steps[0].t)}
function whAdvance(C){const st=whCh(C.k);st.s++;st.n=0;try{sfx('ann')}catch(e){}
  if(st.s>=C.steps.length){const w=wal();w.coins+=C.reward;WHX.coins=w.coins;saveW();whBubble('✨');toast(`🧚 ${C.name}: done!`,`+${C.reward} coins. Tap 🧚 to hear what Whisp found out.`);WHX.pendingDone=C.k}
  else{saveW();toast('🧚 Whisp','Next: '+C.steps[st.s].t)}}
function whispEv(ev,a,b){if(!entered)return;const S=whS();
  for(const C of WH_CH){const st=whCh(C.k);if(st.s<0||st.s>=C.steps.length)continue;const P=C.steps[st.s];if(P.ev!==ev)continue;
    if(ev==='scene'&&!P.sc.includes(a))continue;if(ev==='talk'&&!P.k.includes(a))continue;
    if(ev==='got'){if(!P.f(a))continue;st.n+=(b||1);if(st.n<P.n){saveW();continue}}
    whAdvance(C)}}
function whispCoins(c){if(WHX.coins!==null&&entered){if(c>WHX.coins&&!WHX.noSell)whispEv('sell');else if(c<WHX.coins)whispEv('buy')}WHX.coins=c}
/* checks that run every second: which map you are on, stones, memories */
function whTick(){if(!entered)return;const S=whS(),sc=me.scene;
  if(!whLegendHere()){for(const C of WH_CH)if(C.sc.includes(sc))whStart(C);
    whispEv('scene',sc);
    const pk=whCh('peak');if(pk.s>=0&&pk.s<1&&whStones()>=1)whAdvance(WH_CH.find(c=>c.k==='peak'));
    const n=whStones();if(whDone('peak')&&n>(S.mem|0)){S.mem=n;saveW();whBubble('💭');toast('🧚 Whisp remembers…',WH_MEM[Math.min(4,n-1)]);if(n>=5){const w=wal();if(!S.full){S.full=1;w.coins+=10000;WHX.coins=w.coins;saveW();setTimeout(()=>{toast('🌟 The Diwata of the Peak','All five legends answer again. +10,000 coins.');try{announce('🌟 restored the Diwata of the Peak! ✨')}catch(e){}},1500)}}}
    WHX.legendNote=''}
  else if(WHX.legendNote!==sc&&S.on){WHX.legendNote=sc;if(!S.lgSeen){S.lgSeen=1;saveW();toast('🧚 Whisp waits at the gate','“The legends’ homes are not mine to enter. I’ll wait for you outside!”')}}}
/* what Whisp tells you when you tap her */
function whTalk(){const S=whS();setTimeout(()=>whispEv('whisp'),50);
  if(WHX.pendingDone){const C=WH_CH.find(c=>c.k===WHX.pendingDone);WHX.pendingDone=null;return whSay(C.done,`🧚 Whisp · ${C.name}`)}
  if(whLegendHere())return whSay(['(Whisp is waiting for you outside this realm.)'],'🧚 Whisp');
  const here=WH_CH.find(c=>c.sc.includes(me.scene)),st=here&&whCh(here.k);
  if(here&&st.s===0&&st.n===0&&!st.heard){st.heard=1;saveW();return whSay(here.intro,`🧚 Whisp · ${here.name}`)}
  if(!whDone('town')){const t=WH_CH[0],s=whCh('town');if(s.s<0){s.s=0;saveW()}return whSay(t.intro,'🧚 Whisp')}
  const lines=[];if(whDone('peak')){const n=whStones();lines.push(`Memories restored: ${n} of 5.`);for(let i=0;i<n;i++)lines.push('💭 '+WH_MEM[i]);if(n<5)lines.push('Bring another legendary treasure to the Dambana and I’ll remember more.')}
  else lines.push(whHint());
  whSay(lines,'🧚 Whisp')}
function whHint(){const open=WH_CH.find(c=>{const s=whCh(c.k);return s.s>=0&&s.s<c.steps.length});if(open)return `${open.e} ${open.name}: ${open.steps[whCh(open.k).s].t}`;
  const next=WH_CH.find(c=>whCh(c.k).s<0);if(next)return `Let’s visit ${next.name} next! I have a feeling something is waiting there.`;
  return 'Every place has told us its secret. Now the treasures… and the Dambana on the Peak.'}
function whTasks(){const kids=[],S=whS();
  const rows=WH_CH.map(C=>{const s=whCh(C.k),d=s.s>=C.steps.length,P=C.steps[Math.max(0,s.s)];const cnt=!d&&s.s>=0&&P.n>1&&P.ev==='got'?` (${s.n}/${P.n})`:'';
    return h('div',{className:'paper sm',style:'padding:6px 10px;opacity:'+(s.s<0?.55:1),text:`${d?'✅':s.s<0?'🔒':C.e} ${C.name}: ${d?'done':s.s<0?'go there to begin':P.t+cnt}`})});
  kids.push(h('div',{style:'font-weight:700;margin:8px 0 2px',text:'Whisp’s journey'}),...rows);
  kids.push(h('div',{className:'paper sm',style:'padding:6px 10px',text:`💎 Legend stones: ${whStones()} of 5. Offer treasures at the Dambana ng Diwata on the Peak.`}));
  kids.push(h('button',{className:'btn ghost',type:'button',text:S.on?'Hide Whisp':'Show Whisp',on:{click:()=>{S.on=S.on?0:1;saveW();closeSheet();toast('🧚 Whisp',S.on?'Whisp is back at your side.':'Whisp hides. Tap 🧚 anytime to call her back.')}}}));return kids}
/* the button and the little light that follows you */
function whUI(){let b=document.getElementById('whispBtn');if(!b){b=document.createElement('button');b.id='whispBtn';b.title='Whisp';b.innerHTML='🧚<i id="whDot" style="position:absolute;right:2px;top:2px;width:11px;height:11px;border-radius:50%;background:#ff5a7a;box-shadow:0 0 0 2px #fff;display:none"></i>';
    b.style.cssText='position:fixed;left:10px;top:188px;width:48px;height:48px;border-radius:50%;border:0;background:#f0fbff;box-shadow:0 2px 8px rgba(0,0,0,.25);font-size:22px;z-index:6;display:none';b.onclick=()=>{try{whTalk()}catch(e){console.warn(e)}};document.body.appendChild(b)}
  b.style.display=entered?'block':'none';const d=document.getElementById('whDot');if(d)d.style.display=(WHX.unread||WHX.pendingDone)?'block':'none'}
setInterval(()=>{try{whTick();whUI()}catch(e){}},1000);
function whispDraw(t){if(!entered)return;const S=whS();if(!S.on||whLegendHere())return;
  const side=me.d===1?1:-1,tx=me.x+side*14,ty=me.y-30+Math.sin(t/420)*3;
  if(WHX.sc!==me.scene){WHX.sc=me.scene;WHX.x=tx;WHX.y=ty}WHX.x+=(tx-WHX.x)*.06;WHX.y+=(ty-WHX.y)*.06;
  const done=WH_CH.filter(c=>whDone(c.k)).length,mem=whStones(),full=S.full,x=Math.round(WHX.x),y=Math.round(WHX.y);
  const g=.5+done*.05+mem*.06,r=10+done*1.2+mem*2+(full?6:0);
  ctx.save();ctx.globalCompositeOperation='lighter';drawRadial(x,y,r*1.6,full?'255,230,170':'170,240,255',.22*g+.06*Math.sin(t/300),0);drawRadial(x,y,r*.6,'255,255,255',.35*g,0);
  for(let i=0;i<5;i++){const p=((t/900+i/5)%1),sx=x-side*(4+p*14)+Math.sin(i*7+t/300)*2,sy=y+2+p*6;ctx.globalAlpha=(1-p)*.7;ctx.fillStyle=full?'#ffe9a8':'#bff4ff';ctx.fillRect(sx,sy,1,1)}
  ctx.restore();ctx.save();const fl=Math.sin(t/60)>0;
  ctx.fillStyle='rgba(220,250,255,.75)';if(fl){ctx.fillRect(x-4,y-3,3,2);ctx.fillRect(x+2,y-3,3,2)}else{ctx.fillRect(x-4,y-1,3,2);ctx.fillRect(x+2,y-1,3,2)}
  ctx.fillStyle=full?'#fff1c0':'#e8fdff';ctx.fillRect(x-1,y-2,3,4);ctx.fillStyle='#fff';ctx.fillRect(x,y-3,1,1);
  if(full){ctx.fillStyle='#ffd15c';ctx.fillRect(x-1,y-5,1,1);ctx.fillRect(x+1,y-5,1,1);ctx.fillRect(x,y-6,1,1)}
  if(WHX.unread||WHX.pendingDone){const bb=Math.round(Math.sin(t/180)*1.5);ctx.fillStyle='#ffd15c';ctx.fillRect(x-1,y-13+bb,2,5);ctx.fillRect(x-1,y-7+bb,2,2)}
  ctx.restore()}

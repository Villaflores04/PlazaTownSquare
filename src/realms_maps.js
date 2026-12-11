/* =====================================================================
   LEGEND REALM MAPS: 5 realms, 5 maps each
   ===================================================================== */
const RM_SELL={moon:'Sell moon goods to Kuneho in Mayari’s City.'};
function rmNpcView(n){if(n.fn)return n.fn(n);if(n.board)return rmBoard(n.board);if(n.shop)return rmShop(n.shop,n);if(n.sell){const S=n.sell;return mSellView(n,S.cats,S.e,S.bg,S.sub,n.lines)}
  const lines=n.say?n.say(n):n.lines||['…'];const th=n.think&&n.think(n);
  birTalk(n,lines,th?[h('button',{className:'btn',text:'🧠 Basa-isip: read their thoughts',onclick:()=>{birTalk({name:'🧠 '+n.name+' is thinking…'},['“'+th+'”']);if(n.onThink)n.onThink(n)}})]:[])}
const O_=(sk,hs,hc,tp,tc,bt,bc,g=1,b=1)=>({sk,g,b,ht:1,hs,hc,tp,tc,bt,bc,sh:g?0:1,gl:0,nk:g?3:0,hat:0,hac:0});
/* teleport list: one section per legend realm */
{const gi=TP_GROUPS.findIndex(G=>G.g==='legend');if(gi>=0)TP_GROUPS.splice(gi,1);
  TP_GROUPS.push({g:'r_bir',n:'Isla Biringan',e:'🐓',sub:'Realm of the Sarimanok'},{g:'r_sky',n:'Kalangitan',e:'🦅',sub:'Realm of the Minokawa'},{g:'r_sea',n:'Kaharian ng Kataw',e:'🦎',sub:'Realm of the Abyssal Axolotl'},{g:'r_cave',n:'Kailaliman',e:'🐐',sub:'Realm of the Sigbin'},{g:'r_moon',n:'Kabuwanan',e:'🌙',sub:'Realm of the Lunar Kirin'});
  for(const P of TP_PLACES){if(P.k==='bir')P.g='r_bir';if(P.k==='sky')P.g='r_sky';if(P.k==='ilalim')P.g='r_cave';if(P.k==='deep'||P.k==='kataw')P.g='r_sea'}
  for(const G of TP_GROUPS)if(TP_OPEN[G.g]===undefined)TP_OPEN[G.g]=G.g==='town'||G.g==='mount'}
const rmItem=(id,n,e,p,tier,cat,desc)=>{ITEMS[id]={id,n,e,p,tier,cat,stack:99,desc}};
const rmTrophy=(id,n,e,desc)=>{ITEMS[id]={id,n,e,p:0,tier:'legendary',cat:'trophy',stack:1,keep:1,desc}};
/* a relic pedestal row that lights up as you collect a realm's relics */
function rmPedRow(R,litFn,list,img){R.anim=(R.anim||[]).concat(list.map(([x,y],k)=>({y:y*T+15,draw:t=>{const lit=litFn(k);ctx.drawImage(img(lit),x*T-2,y*T+16-28,20,28);if(lit){ctx.globalCompositeOperation='lighter';drawRadial(x*T+8,y*T-6,16,'230,240,255',.35+.08*Math.sin(t/300+k),0);ctx.globalCompositeOperation='source-over'}}})));
  for(const[x,y]of list)R.s.map[y*R.w+x]=26;if(R.b_map)for(const[x,y]of list)R.b_map[y*R.w+x]=26}
/* add a story person to an older map, on a free spot near (x,y) */
function rmAddNpc(sc,n){const G=rmGate({sc,x:n.x,y:n.y,to:null,label:null,dry:1});RM_GATES.splice(RM_GATES.indexOf(G),1);const N=Object.assign({},n,{sc,x:G.x*T,y:G.y*T,talk:[G.x*T,(G.y+1.2)*T],rm:1});NPCS.push(N);
  if(n.show&&!n.wrap){delete N.sc;Object.defineProperty(N,'sc',{get:()=>n.show()?sc:'_hidden',enumerable:true})}
  const M0=MSC[sc];if(M0&&n.wrap){const e0=M0.ents,s0=M0.signs;M0.ents=t=>{const L=e0(t);if(!N.show||N.show()){L.push({npc:N,y:N.y});if(N.acc)L.push({mdraw:()=>rmAcc(t,N),y:N.y+.05})}return L};M0.signs=(sign,S)=>{if(s0)s0(sign,S);if(!N.show||N.show())tag(...S(N.x,N.y-36),N.name,false,'rgba(60,60,140,.9)')}}return N}

/* ---------- shared helpers for the stories ---------- */
const SAY=(lines)=>()=>lines;
function rmRails(g,fr,pts){for(let i=0;i<pts.length-1;i++){const[a,b]=pts[i],[c,d]=pts[i+1],L=Math.hypot(c-a,d-b)*32,hz=Math.abs(c-a)>Math.abs(d-b);for(let k=0;k<L;k+=10){const x=(a+(c-a)*k/L)*32,y=(b+(d-b)*k/L)*32;fr(hz?x-2:x-6,hz?y-6:y-2,hz?5:12,hz?12:5,'#4a3220')}
  for(let k=0;k<L;k++){const x=(a+(c-a)*k/L)*32,y=(b+(d-b)*k/L)*32;fr(hz?x:x-5,hz?y-5:y,2,2,'#9a90b0');fr(hz?x:x+4,hz?y+4:y,2,2,'#9a90b0')}}}
/* a row of instruments (gongs, chimes) to strike in the right order */
function rmSeq(R,list,order,r,flag,emoji,onDone){let got=[];R.acts=(R.acts||[]).concat(list.map(([x,y],i)=>({x:x+.5,y:y+1,r:16,label:`${emoji} Strike ${i+1}`,dy:0,
  draw:(t)=>{const X=x*T+8,Y=y*T+14,lit=stHas(r,flag);ctx.fillStyle='#3a2a1a';ctx.fillRect(X-8,Y-22,2,22);ctx.fillRect(X+6,Y-22,2,22);ctx.fillRect(X-8,Y-23,16,2);const sw=R.seqHit===i&&performance.now()-R.seqT<400?Math.sin(performance.now()/30)*1.5:0;
    if(emoji==='🔔'){ctx.fillStyle=lit?'#ffe08a':'#c89a3a';ctx.beginPath();ctx.arc(X+sw,Y-12,6,0,6.283);ctx.fill();ctx.fillStyle='#8a6020';ctx.beginPath();ctx.arc(X+sw,Y-12,2.5,0,6.283);ctx.fill()}else{for(let k=0;k<3;k++){ctx.fillStyle=lit?'#e8f8ff':'#b8c8e0';ctx.fillRect(X-4+k*3+sw,Y-21,2,8+k*2)}}
    ctx.fillStyle='#fff';ctx.font='6px sans-serif';ctx.textAlign='center';ctx.fillText(i+1,X,Y+5);ctx.textAlign='left'},
  fn:()=>{R.seqHit=i;R.seqT=performance.now();try{sfx(emoji==='🔔'?'ann':'chat')}catch(e){}if(stHas(r,flag))return;got.push(i+1);const want=order.slice(0,got.length);
    if(want.join()!==got.join()){got=[];toast(emoji+' The sound fades…','That was not the right order. Start again.');return}
    if(got.length===order.length){got=[];stFlag(r,flag);toast(emoji+' The melody is complete!','Something deep inside the hill answers.');if(onDone)onDone()}}})))}
const ROSE=['🌹'];
RM_REQ.bir={items:['isdanglanao','malong','tansong','kabibe'],tok:'🪶',rare:'perlas'};
RM_REQ.sky={items:['gintonguhay','perlasulap','kidlatbato'],tok:'☁️',rare:'kidlatbato'};
RM_REQ.sea={items:['damongdagat','gintongkabibe','korales','barya'],tok:'🐚',rare:'perlangitim'};
RM_REQ.cave={items:['kristalpula','kabutengasul','salamin','kristal'],tok:'💎',rare:'salamin'};
RM_REQ.moon={items:['bulaklakbuwan','kawayangpilak','batongbuwan','alikabok'],tok:'🌙',rare:'isdangtala'};
function rmFinish(r,coins,prize,news){const w=wal();w.coins+=coins;w.tok=w.tok||{};w.tok[r]=(w.tok[r]||0)+10;if(prize)invAdd(prize,1);saveW();
  try{gSave(items=>{items.push({t:'🎉 '+(nick||'Someone')+' '+news,at:Date.now(),sys:1});return items}).catch(()=>{})}catch(e){}}
/* items */
rmItem('batongbuwan','Batong Buwan','🌑',60,'uncommon','moon','A moonstone that glows softly in the dark.');rmItem('bulaklakbuwan','Bulaklak ng Buwan','🌼',22,'common','moon','A pale moon flower from the Crater Gardens.');
rmItem('kawayangpilak','Kawayang Pilak','🎋',18,'common','moon','Silver bamboo that rings like a bell.');rmItem('isdangtala','Isdang Tala','⭐',140,'rare','moon','A star fish that twinkles in your bag.');rmItem('alikabok','Alikabok ng Bituin','✨',120,'rare','moon','Stardust from where shooting stars land.');
rmItem('gintonguhay','Gintong Uhay','🌾',20,'common','sky','A golden ear of cloud rice.');rmItem('perlasulap','Perlas ng Ulap','🫧',55,'uncommon','sky','A pearl of hardened cloud.');rmItem('kidlatbato','Batong Kidlat','⚡',130,'rare','sky','A thunderstone that crackles in the rain.');
rmItem('kristalpula','Pulang Kristal','🔴',70,'uncommon','ilalim','A red crystal from the deep mines.');rmItem('salamin','Salaming Bulkan','🖤',150,'rare','ilalim','Volcanic glass from the Lake of Embers.');rmItem('kabutengasul','Asul na Kabute','🍄',20,'common','ilalim','A blue mushroom that glows when you whisper to it.');
rmItem('damongdagat','Damong-dagat','🌿',16,'common','deep','Soft seagrass from the coral gardens.');rmItem('gintongkabibe','Gintong Kabibe','🐚',65,'uncommon','deep','A golden shell polished by the tides.');rmItem('perlangitim','Itim na Perlas','⚫',160,'rare','deep','A black pearl. Very rare, very beautiful.');
rmItem('tansong','Gong na Tanso','🔔',75,'uncommon','island','A little brass gong from Tugaya.');rmItem('malong','Malong','🧣',60,'uncommon','island','A woven malong in red, yellow and green.');rmItem('isdanglanao','Isdang Lanao','🐟',24,'common','island','A fish from Lake Lanao.');
rmTrophy('sarimanokginto','Gintong Sarimanok','🐓','A golden Sarimanok from the Sultan, for bringing Noraida home.');rmTrophy('saranggola','Saranggola ni Bagwis','🪁','Bagwis’s kite, a thank-you gift from his mother.');
rmTrophy('lambatisko','Lambat ni Isko','🎣','Mang Isko’s lucky fishing net, given in thanks.');rmTrophy('ilawrosa','Lampara ni Rosa','🪔','Aling Rosa’s miner’s lamp, that she kept lit every night.');rmTrophy('parolningning','Parol ni Luningning','🏮','A lantern Luningning made for you, lit with moonlight.');

/* =============================== 🌙 KABUWANAN: "Ang Dalagang Naglaho sa Kabilugan" =============================== */
STORY.moon={title:'Ang Dalagang Naglaho sa Kabilugan',e:'🏮',hook:'Luningning, the lamp-lighter of Plaza Town Square, vanished on the night of the full moon.',done:'Luningning is home, the Bakunawa’s name is clear, and the moons shine again.',
  steps:['Talk to Lola Ilaw on the Peak.','At night in Mayari’s City, follow the serpent shadow that swallows the lamps.','Show Mayari what you found.','Read Bulan’s thoughts with Basa-isip.','Freeze the puddles in the Crater Gardens and climb to the hidden workshop.','Melt the ice off Tala’s telescope in the Sea of Tranquility.','Reveal the hidden bridge on the Sea of Tranquility and free Luningning.','Go to the Temple of the Seven Moons and face Bulan.']};
RM_LORE.moon=[['The Seven Moons','Long ago seven moons lit the sky, one for each night of the week. Then, one by one, six of them disappeared.'],['The Serpent','The Bakunawa rose from the sea and was seen with its jaws open at the sky. Since then, everyone has said it swallowed the moons.'],['Mayari and Bulan','Mayari and her brother Bulan shared the moon. She ruled the bright nights; he ruled the dark ones. He was never happy with his share.'],['Shadow Plays','In old Kabuwanan, puppet masters told stories with shadows on cloth. The best of them could make a shadow move without a hand behind it.'],['The Dark Side','There is a side of the Moon no lamp has ever reached. Tala says you can only see the way there if you know how to look.']];
rmDefine({id:'moon_gate',realm:'moon',parent:'b5',name:'Pintuan ng Buwan',sub:'Where the Lunar Kirin lands',w:36,h:28,bg:'#0a0a20',base:[K_VOID,0],hello:'The Lunar Kirin lands softly on the Moon. Welcome to Kabuwanan!',
  ops:[['ell',18,16,15,10,K_GROUND,1],['ell',18,7,8,4,K_GROUND,2],['rect',16,0,20,4,K_PATH,2],['ell',18,20,4,2.6,K_PLAZA,1],['ell',29,15,4,3,K_G2,2],['path',[[18,4],[18,18]],2],['path',[[22,20],[27,18]],2]],
  plz:[{x:18,y:20,rx:4,ry:2.6}],stairs:[[17,10,2],[27,17,2]],
  props:[['gate',16,2],['lamp',15,8],['lamp',21,8],['lamp',14,18],['lamp',22,18],['earth',0,0],['tree',8,12,0],['tree',29,12,1],['rock',6,18,1],['rock',30,22,2],['tablet',25,22]],
  scatter:[['flower',6],['rock',3]],spots:[[9,16,'batongbuwan'],[30,14,'alikabok'],[24,23,'bulaklakbuwan']],way:[22,23],spawn:[18,20],
  npcs:[{k:'bantay',name:'Bantay ng Buwan',x:13,y:20.4,acc:'moon',o:O_(1,4,8,6,6,1,6,0,0),say:()=>stStep('moon')<1?['Welcome, rider of the Kirin. Mayari’s City is through the Crescent Gate to the north.','Lately our lamps go dark at night, one after another. People say the Bakunawa is back.']:['The lamps keep vanishing at night. Be careful in the city after dark.'],think:()=>'I saw the serpent shadow once. It had strings… or was I dreaming?'}],
  acts:[{x:18,y:20,r:12,label:'🌍 Return to Earth',fn:()=>{goScene('b5',13*T,4*T,0)}},{x:25.5,y:23,r:16,label:'📖 Read tablet',fn:()=>rmTablet('moon',0)}],
  exits:[{side:'n',r:[16,20],to:'moon_city',at:[24,32.4],d:3}],signs:[[18,15.4,'PINTUAN NG BUWAN']]});
rmDefine({id:'moon_city',realm:'moon',parent:'b5',name:'Lungsod ni Mayari',sub:'The moon city',w:48,h:34,bg:'#0a0a20',base:[K_VOID,0],hello:'Lungsod ni Mayari, the city of the moon goddess.',
  ops:[['ell',24,18,22,15,K_GROUND,1],['rect',14,2,34,10,K_GROUND,2],['rect',22,30,26,33,K_PATH,1],['rect',0,15,3,18,K_PATH,1],['rect',44,15,47,18,K_PATH,1],['rect',30,0,33,2,K_PATH,2],
    ['rect',5,21,43,21,K_LIQ,1],['bridge',[[24,20],[24,22.5]],3,1],['bridge',[[10,20],[10,22.5]],2,1],['bridge',[[38,20],[38,22.5]],2,1],['ell',24,15,4.6,2.8,K_PLAZA,1],
    ['path',[[24,10],[24,33]],3],['path',[[0,16.5],[48,16.5]],2],['path',[[31,2],[31,9],[24,9]],2]],
  plz:[{x:24,y:15,rx:4.6,ry:2.8}],stairs:[[23,10,3]],
  props:[['palace',17,1],['house',4,10,0],['house',38,10,1],['house',4,23,2],['house',39,23,0],['house',10,26,1],['house',32,26,2],['stall',18,25,0],['stall',30,25,1],['lamp',20,13],['lamp',28,13],['lamp',20,18],['lamp',28,18],['lamp',16,8],['lamp',32,8],['lamp',22,27],['lamp',26,27],['tree',14,4,0],['tree',34,4,2],['tablet',36,14]],
  scatter:[['tree',5],['flower',6]],spots:[[12,14,'bulaklakbuwan'],[36,19,'batongbuwan'],[14,28,'kawayangpilak']],way:[28,16],
  npcs:[{k:'mayari',name:'Mayari',x:24,y:8.6,acc:'crown',o:O_(1,2,6,6,6,0,6),say:n=>{const s=stStep('moon');
      if(s===2){givePow('frost');stGo('moon',3);return['A puppet string… made of moonlight? Then it was never the Bakunawa.','Someone has been making a shadow move, to blame the serpent. Take my frozen tear. It is Lamig: it turns water into ice.','My brother Bulan has been strange lately. Look into his heart.']}
      if(s<2)return['I am Mayari. My lamps vanish every night, and my people say the Bakunawa has returned.','I do not believe it. The Bakunawa sleeps. Find out the truth for me.'];return stDoneR('moon')?['You brought the light back, friend. Kabuwanan will remember you.']:['Bulan… what have you done?']},think:()=>'If the Bakunawa is innocent, then someone in my own city is lying to me.'},
    {k:'bulan',name:'Bulan',x:30,y:15.4,acc:'moon',o:O_(0,0,0,0,0,1,0,0,0),say:()=>['Hm? I am Bulan, keeper of the dark nights. The lamps? Surely the Bakunawa. Everyone knows it.'],think:()=>stStep('moon')>=3?'The workshop in the craters is safe… no one will climb that rim. And the girl on the dark isle will never tell.':'If they all fear the serpent, no one will look at me.',
      onThink:()=>{if(stStep('moon')===3){stClue('moon','Bulan thought about a hidden workshop above the craters, and a girl on a dark isle.');stGo('moon',4)}}},
    {k:'kuneho',name:'Kuneho',x:19,y:27.6,acc:'rabbit',o:O_(3,6,0,4,1,0,2),sell:{cats:['moon'],e:'🐇',bg:'#4a4a9a',sub:'Moon goods'},lines:['Kuneho buys all moon goods. Hop hop!']},
    {k:'mboard',name:'Request Board',x:14,y:16.6,board:'moon',o:O_(2,0,0,0,0,0,0)},{k:'mshop',name:'Aling Mochi',x:31,y:27.6,acc:'rabbit',shop:'moon',o:O_(2,4,1,2,4,0,4)}],
  acts:[{x:36.5,y:14.8,r:16,label:'📖 Read tablet',fn:()=>rmTablet('moon',1)}],
  shadow:{r:'moon',need:1,kind:'serpent',path:[[10,18],[18,13],[30,13],[38,18],[38,25],[30,29]],end:()=>{stClue('moon','The serpent shadow left a glowing string behind, like a puppet string.');stGo('moon',2)}},
  exits:[{side:'s',r:[22,26],to:'moon_gate',at:[18,1.6],d:0},{side:'n',r:[30,33],to:'moon_temple',at:[18,27.4],d:3},{side:'w',r:[15,18],to:'moon_garden',at:[37.6,16],d:1},{side:'e',r:[15,18],to:'moon_sea',at:[1.6,15],d:2}],
  signs:[[24,11.4,'PALASYO NI MAYARI']]});
rmDefine({id:'moon_garden',realm:'moon',parent:'b5',name:'Hardin ng Liwanag',sub:'Crater gardens',w:40,h:30,bg:'#0a0a20',base:[K_VOID,0],hello:'The Crater Gardens glow with moon flowers.',
  ops:[['ell',20,16,18,13,K_G2,1],['rect',36,14,39,17,K_PATH,1],['ell',13,19,6,4,K_GROUND,0],['ell',26,7,7,3,K_GROUND,2],['ell',29,4,3,1.4,K_GROUND,3],['path',[[39,15.5],[26,16],[14,15]],2],['ell',13,21,1.6,1,K_LIQ,0]],
  stairs:[[12,14,2]],
  props:[['burrow',30,18],['burrow',34,21],['lamp',24,14],['lamp',30,14],['tree',6,10,2],['tree',34,9,0],['tree',8,26,1],['stall',28,4,0],['tablet',17,26]],
  scatter:[['flower',16,[K_G2]],['tree',4]],spots:[[10,20,'bulaklakbuwan'],[30,25,'kawayangpilak'],[22,22,'bulaklakbuwan'],[16,6,'alikabok']],
  pz:[['puddle',30,10],['puddle',30,6]],
  npcs:[{k:'lolakuneho',name:'Lola Kuneho',x:32,y:21.4,acc:'rabbit',o:O_(4,6,0,6,2,0,6),say:()=>['Welcome to our burrows! We moon rabbits tend these craters.','Someone builds things up on the high rim at night. Tap tap tap. But no one can climb up there… unless the puddles froze into steps.'],think:()=>'I hope that poor girl is warm, wherever she is.'}],
  acts:[{x:28.5,y:5.6,r:18,label:'🔎 Search the workshop',ok:()=>stStep('moon')===4,fn:()=>{stClue('moon','In Bulan’s secret workshop: shadow puppets of a serpent, and six empty moon jars labelled with the days of the week.');stGo('moon',5)}},
    {x:17.5,y:26.8,r:16,label:'📖 Read tablet',fn:()=>rmTablet('moon',2)}],
  exits:[{side:'e',r:[14,17],to:'moon_city',at:[1.6,16.5],d:2}],signs:[[13,14.2,'Malaking Bunganga']]});
rmDefine({id:'moon_sea',realm:'moon',parent:'b5',name:'Dagat ng Katahimikan',sub:'Floating isles over the silver sea',w:40,h:30,bg:'#0a0a20',base:[K_VOID,0],hello:'Islands of moon rock drift over the Sea of Tranquility.',
  ops:[['ell',10,15,9,8,K_GROUND,1],['rect',0,13,2,16,K_PATH,1],['ell',26,10,7,6,K_GROUND,1],['hell',26,8,5,3.4,2],['bridge',[[18,12.5],[20,12.5]],2,1],['ell',32,24,5,3.4,K_G2,1],['path',[[1,14.5],[10,14],[19,12.5]],2]],
  stairs:[[25,11,2]],
  props:[['observatory',23,1],['earth',0,22],['lamp',8,12],['lamp',22,14],['rock',6,19,0],['tree',29,14,1],['flower',33,22,0],['tablet',13,20]],
  spots:[[30,25,'isdangtala'],[35,23,'isdangtala'],[8,18,'alikabok'],[29,11,'batongbuwan']],
  pz:[['iceblock',27,5],['hidden',28,16,29,22,1]],
  npcs:[{k:'tala',name:'Tala',x:23,y:9.4,acc:'star',o:O_(1,2,3,6,4,0,4),say:()=>{const s=stStep('moon');if(s===5&&pzGet(RM.moon_sea,RM.moon_sea.pzs[0])){givePow('reveal');stGo('moon',6);return['You melted the ice off my telescope! Now look… on the far isle, a girl, alone.','Take my lens: Silip. It shows what is hidden. There is a bridge of light to that isle, but only Silip can show it.']}
      if(s===5)return['Someone froze my telescope solid! I cannot see the sky.','Can you melt the ice? Only Sindi, the fire of Panday Apoy deep in Kailaliman, is hot enough.'];return['I am Tala, keeper of the stars. The sky is quiet tonight.']},think:()=>'Bulan froze my telescope. He did not want me to see the dark isle.'},
    {k:'luningning',name:'Luningning',x:32,y:22.4,acc:'star',o:O_(1,4,2,1,1,0,1),show:()=>!stDoneR('moon'),say:()=>{const s=stStep('moon');if(s===6){stGo('moon',7);return['You found me! I am Luningning, the lamp-lighter from Plaza Town Square.','I saw Bulan carrying the six moons in jars. He trapped me here so I could not tell anyone.','Please, go to the Temple of the Seven Moons and stop him. I will be right behind you.']}return['Is that… someone? Please, help me!']},think:()=>'Lola must be so worried. I just want to go home and light the lamps.'}],
  acts:[{x:13.5,y:20.8,r:16,label:'📖 Read tablet',fn:()=>rmTablet('moon',3)}],
  exits:[{side:'w',r:[13,16],to:'moon_city',at:[46.4,16.5],d:1}],signs:[[26,15.6,'Obserbatoryo ni Tala']]});
rmDefine({id:'moon_temple',realm:'moon',parent:'b5',name:'Templo ng Pitong Buwan',sub:'The temple of the seven moons',w:36,h:30,bg:'#0a0a20',base:[K_VOID,0],hello:'The Temple of the Seven Moons. Six pedestals are dark.',
  ops:[['ell',18,17,16,12,K_GROUND,1],['rect',16,26,20,29,K_PATH,1],['rect',8,6,28,14,K_GROUND,2],['rect',12,2,24,7,K_PLAZA,3],['path',[[18,29],[18,6]],3]],
  plz:[{x:18,y:4.5,rx:6,ry:2.6}],stairs:[[17,14,3],[17,7,3]],
  props:[['bakhead',2,18],['bakhead',28,20],['lamp',15,17],['lamp',21,17],['lamp',10,10],['lamp',26,10],['rock',6,14,0],['tablet',30,15]],
  spots:[[10,22,'batongbuwan'],[26,24,'alikabok']],way:[22,22],
  npcs:[{k:'bulant',name:'Bulan',x:18,y:6.4,acc:'moon',o:O_(0,0,0,0,0,1,0,0,0),show:()=>stStep('moon')===7,say:()=>{stGo('moon',8);rmFinish('moon',8000,'parolningning','freed Luningning and restored the Seven Moons!');return['…So you know. Yes, I took the moons. Mayari had all the bright nights. I wanted one thing that was mine.','I made the serpent shadow so everyone would blame the Bakunawa. I am… sorry.','Take the jars. Let the moons go back to the sky.','✨ The six moons rise and the Temple shines. Luningning thanks you with a lantern she made. Reward: 8,000 🪙, 🏮 Parol ni Luningning and 10 🌙 tokens.']},think:()=>'I never meant for the girl to be hurt.'}],
  acts:[{x:30.5,y:15.8,r:16,label:'📖 Read tablet',fn:()=>rmTablet('moon',4)}],
  exits:[{side:'s',r:[16,20],to:'moon_city',at:[31.5,1.6],d:0}],signs:[[18,1.4,'TEMPLO NG PITONG BUWAN']]});
rmPedRow(RM.moon_temple,k=>k===0||stDoneR('moon'),[[18,3],[15,4],[21,4],[13,5],[23,5],[12,6],[24,6]],lit=>(moonSprites(),MOON_SP.ped[lit?1:0]));
function RM_MOON_TARGET(){if(me.scene!=='b5'||me.mount!=='bakunawa')return null;if(nightK()<.5)return{kind:'rm',label:'🌙 Moon is not up',fn:()=>toast('🌙 Wait for night','The moonbeam only reaches the Peak at night.')};
  return{kind:'rm',label:'🌙 Fly to the Moon',fn:()=>{try{sfx('ann')}catch(e){}rmGo('moon_gate',[18,20],3)}}}
rmAddNpc('b5',{k:'lolailaw',name:'Lola Ilaw',x:15,y:6,acc:'star',wrap:1,o:O_(4,6,8,0,6,0,6),say:()=>{const s=stStep('moon');if(s===0){stGo('moon',1);return['Luningning… my granddaughter. She lit the lamps of Plaza every night. On the full moon she climbed up here… and never came down.','Every night I call to the Moon. If you can ride the Lunar Kirin, please, find her.','They say a serpent swallows the lamps up there at night. Go after dark.']}
  return stDoneR('moon')?['My Luningning is home! Salamat, salamat. The lamps of Plaza are lit again.']:['Please bring her home…']},think:()=>'She wrote in her diary about a man made of shadows on the Moon.'});
rmAddNpc('b5',{k:'luningning2',name:'Luningning',x:17,y:6,acc:'star',wrap:1,show:()=>stDoneR('moon'),o:O_(1,4,2,1,1,0,1),lines:['Thank you for finding me! I light the lamps again every night.','When the moon is full, look up. All seven moons shine now.']});

/* =============================== 🐓 ISLA BIRINGAN: "Ang Nawawalang Manghahabi" =============================== */
STORY.bir={title:'Ang Nawawalang Manghahabi',e:'🧵',hook:'Noraida, the best weaver in Biringan, has been missing for seven days.',done:'Noraida is home and the veil of Biringan is mended.',
  steps:['Talk to Bai Amina on Torogan Hill.','Talk to the Sultan, then read his thoughts with Basa-isip.','Strike the royal gongs in the right order. The tablet beside them tells the order.','At night, follow the tall shadow on Torogan Hill.','In the Tugaya bazaar, grow a vine with Tubo and climb to the weaver’s loft.','Find what Noraida left on the cliff by Lake Lanao.','At the Sarimanok’s Nest, pull the bridge lever with Hila and cross.']};
RM_LORE.bir=[['The Royal Melody','“Strike them as the Sarimanok flies: the third, the fifth, the first, the fourth, the second.”'],['The Invisible City','Biringan is hidden behind a veil. Only those carried by the Sarimanok, or born inside, can see it.'],['The Two Brothers','Two princes once shared the hill. The younger, Kalimudan, was banished the night the veil first tore.'],['Okir','Every okir carving is a prayer. Weave the wrong pattern, the old weavers warn, and you may open a door you cannot close.'],['The Nest','When the veil is whole, the Sarimanok sleeps on the summit, and the rainbow falls never stop.']];
rmDefine({id:'bir_torogan',realm:'bir',parent:'bir',name:'Burol ng Torogan',sub:'Torogan Hill and the Sultan’s house',w:44,h:32,bg:'#1e6e96',base:[K_VOID,0],hello:'Torogan Hill. People whisper about gongs that ring at night by themselves.',
  ops:[['ell',22,17,20,14,K_GROUND,1],['hell',22,11,15,7,2],['hell',22,6,3.5,2,3],['kell',22,24,5,3,K_PLAZA],['rect',0,16,3,19,K_PATH,1],['rect',40,13,43,16,K_PATH,1],['path',[[0,17.5],[17,23],[27,23],[43,14.5]],2],['path',[[22,31],[22,10]],2]],
  plz:[{x:22,y:24,rx:5,ry:3}],stairs:[[21,18,3],[22,8,1]],
  props:[['torogan',9,5,1],['torogan',28,5,0],['house',4,20,0],['house',34,22,1],['pole',16,23],['pole',28,23],['stall',18,27,1],['lamp',19,20],['lamp',25,20],['lamp',19,12],['lamp',25,12],['tablet',23,15],['tablet',34,8]],
  scatter:[['palm',8]],spots:[[8,24,'malong'],[36,17,'tansong'],[30,26,'kabibe']],
  pz:[['gate','vault',21,9,23,10,()=>stHas('bir','gongs'),'bars'],['vine',36,15]],
  npcs:[{k:'baiamina',name:'Bai Amina',x:17,y:26.4,acc:'turban',o:O_(2,4,1,4,2,0,2),say:()=>{const s=stStep('bir');if(s===0){stGo('bir',1);return['My daughter Noraida… seven days now. She went out to the bazaar for thread and never came home.','Every night the gongs ring on the hill and a tall shadow walks the walls. People say an engkanto took her.','Please, find her. Talk to the Sultan. He knows everything that happens on this hill.']}
      return stDoneR('bir')?['My Noraida is home! Here, take this, and know you are always welcome in our house.']:['Have you found anything? Anything at all?']},think:()=>'If only I had not let her weave that old pattern…'},
    {k:'noraidah',name:'Noraida',x:15,y:26.4,acc:'turban',show:()=>stDoneR('bir'),o:O_(1,6,1,5,2,0,2),lines:['Salamat! The veil is whole again, and my uncle Kalimudan is free.','I will never weave that pattern again… well, maybe just once more, for the Sultan’s new robe.']},
    {k:'sultan',name:'Sultan sa Biringan',x:26,y:15.4,acc:'turban',o:O_(1,0,0,6,5,1,5,0,0),say:()=>['The gongs? The wind. The shadow? Stories for children. Do not trouble yourself.','This hill has been at peace for many years. Let it stay that way.'],think:()=>stStep('bir')>=1?'Kalimudan… brother, is it you? The vault, the melody… no one must open the vault.':'Peace. Only peace.',
      onThink:()=>{if(stStep('bir')===1){stClue('bir','The Sultan is afraid someone will open the royal vault, and he thinks of a brother, Kalimudan.');stGo('bir',2)}}},
    {k:'birboard',name:'Request Board',x:30,y:26.6,board:'bir',o:O_(2,0,0,0,0,0,0)},{k:'birshop',name:'Datu Pilak',x:13,y:22.4,acc:'turban',shop:'bir',o:O_(3,0,0,2,3,1,3,0,0)}],
  acts:[{x:22.5,y:6.4,r:16,label:'🗝️ Open the vault chest',ok:()=>!hasPow('grow')||stStep('bir')===2,fn:()=>{if(!stHas('bir','gongs'))return;givePow('grow');stClue('bir','In the vault: a babaylan’s seed (Tubo) and an old letter: “Forgive me, Kalimudan.”');stGo('bir',3)}},
    {x:23.5,y:15.8,r:16,label:'📖 Read tablet',fn:()=>rmTablet('bir',0)},{x:34.5,y:8.8,r:16,label:'📖 Read tablet',fn:()=>rmTablet('bir',1)}],
  shadow:{r:'bir',need:3,kind:'tall',path:[[10,13],[16,15],[28,15],[33,12],[35,10]],end:()=>{stClue('bir','The shadow vanished at the east wall, leaving a thread of red-and-gold malong, the kind sold in Tugaya.');stGo('bir',4)}},
  gates:[{x:22,y:29,to:'bir',label:'⛵ Back to the port',back:1}],
  exits:[{side:'w',r:[16,19],to:'bir_lanao',at:[37.6,15],d:1},{side:'e',r:[13,16],to:'bir_tugaya',at:[1.6,15],d:2}],signs:[[22,3,'BUROL NG TOROGAN']]});
rmSeq(RM.bir_torogan,[[12,13],[15,14],[18,13],[27,13],[30,14]],[3,5,1,4,2],'bir','gongs','🔔',()=>{RM.bir_torogan.pzW=null});
rmDefine({id:'bir_lanao',realm:'bir',parent:'bir',name:'Baybay ng Lanao',sub:'The shore of Lake Lanao',w:40,h:30,bg:'#1e6e96',base:[K_VOID,0],hello:'Lake Lanao lies calm under the cliffs.',
  ops:[['ell',20,15,19,14,K_GROUND,1],['ell',17,15,10,8,K_LIQ,1],['hell',31,6,7,4,2],['kell',8,24,6,4,K_G2],['rect',37,13,39,17,K_PATH,1],['path',[[39,15],[30,18],[22,25],[8,25]],2]],
  props:[['stilt',6,8],['stilt',8,18],['stilt',22,3],['torogan',28,2,0],['lamp',20,24],['lamp',26,22],['tablet',6,22]],
  scatter:[['palm',8]],spots:[[12,25,'isdanglanao'],[26,22,'isdanglanao'],[30,17,'malong']],
  pz:[['vine',31,11],['grab',17,21,()=>{invAdd('isdanglanao',3);toast('🧺 A fish basket!','You pulled a floating basket of fish to shore.')},'🧺']],
  npcs:[{k:'manglanao',name:'Mang Lanao',x:24,y:25.4,acc:'turban',o:O_(3,0,0,2,0,1,0,0,0),say:()=>['The lake gives fish to anyone who is patient.','A week ago I saw a girl climb that cliff with a bundle of thread. She never came back down. The vine there died.'],think:()=>'That girl… she looked so scared. Like someone was chasing her.'},
    {k:'baisittie',name:'Bai Sittie',x:14,y:26.4,acc:'turban',o:O_(1,6,1,5,2,0,2),sell:{cats:['island'],e:'🐟',bg:'#1e7a8a',sub:'Island goods'},lines:['I buy fish, shells, brass and cloth!']}],
  acts:[{x:32,y:7.4,r:16,label:'🧵 Take the golden shuttle',ok:()=>stStep('bir')===5,fn:()=>{givePow('grab');stClue('bir','Noraida’s golden shuttle was on the cliff, with a note: “Uncle K. says only my weaving can close the tear. Meet at the nest.”');stGo('bir',6)}},
    {x:6.5,y:22.8,r:16,label:'📖 Read tablet',fn:()=>rmTablet('bir',2)}],
  exits:[{side:'e',r:[13,17],to:'bir_torogan',at:[1.6,17.5],d:2}],signs:[[17,6.4,'LAWA NG LANAO']]});
rmDefine({id:'bir_tugaya',realm:'bir',parent:'bir',name:'Pamilihan ng Tugaya',sub:'The brass and malong bazaar',w:40,h:30,bg:'#1e6e96',base:[K_VOID,0],hello:'The Tugaya bazaar: brass gongs and woven malong.',
  ops:[['ell',20,15,19,14,K_GROUND,1],['hset',0,0,39,17,2],['hell',30,6,6,3,3],['kell',20,23,5,2.6,K_PLAZA],['rect',0,13,2,17,K_PATH,2],['rect',18,0,21,2,K_PATH,2],['path',[[0,15],[39,15]],2],['path',[[19.5,29],[19.5,0]],2]],
  plz:[{x:20,y:23,rx:5,ry:2.6}],stairs:[[19,17,2]],
  props:[['stall',8,13,0],['stall',14,13,1],['stall',26,13,0],['stall',8,20,1],['stall',30,20,0],['house',4,5,0],['house',10,4,1],['pole',16,22],['pole',24,22],['lamp',17,19],['lamp',22,19],['tablet',35,18]],
  scatter:[['palm',5]],spots:[[12,17,'tansong'],[28,17,'tansong'],[25,26,'malong']],
  pz:[['vine',30,10]],
  npcs:[{k:'baitugaya',name:'Bai Tugaya',x:31,y:7.4,acc:'turban',o:O_(2,2,8,4,1,0,1),say:()=>{const s=stStep('bir');if(s===4)return['You climbed up here? Hmm. Yes, I wove with Noraida. We are friends.','What thread she bought? I… do not remember.'];return['Welcome to my loft. The best malong in Tugaya are woven up here.']},
      think:()=>stStep('bir')>=4?'I sold her the old thread from the lake shrine. The one that opens the veil. She went to the cliff by Lake Lanao to hide it.':'My looms, my looms.',onThink:()=>{if(stStep('bir')===4){stClue('bir','Bai Tugaya sold Noraida enchanted thread. Noraida hid it on the cliff by Lake Lanao.');stGo('bir',5)}}},
    {k:'pandaytanso',name:'Panday Tanso',x:20,y:16.6,acc:'turban',o:O_(4,0,0,0,0,2,0,0,0),sell:{cats:['island'],e:'🔔',bg:'#8a3030',sub:'Island goods'},lines:['Bong! The finest brass in the world. I buy island goods too.']}],
  acts:[{x:35.5,y:18.8,r:16,label:'📖 Read tablet',fn:()=>rmTablet('bir',3)}],
  exits:[{side:'w',r:[13,17],to:'bir_torogan',at:[42.4,14.5],d:1},{side:'n',r:[18,21],to:'bir_nest',at:[18,27.4],d:3}],signs:[[20,26.4,'PAMILIHAN NG TUGAYA'],[19.5,1,'↑ Nest']]});
rmDefine({id:'bir_nest',realm:'bir',parent:'bir',name:'Pugad ng Sarimanok',sub:'The summit and the rainbow falls',w:36,h:30,bg:'#1e6e96',base:[K_VOID,0],hello:'The summit of the Sarimanok, cut in two by a deep chasm.',
  ops:[['ell',18,17,16,12,K_GROUND,1],['rect',4,13,32,15,K_VOID,0],['bridge',[[18,12],[18,16.5]],3,1],['hell',18,6,8,3,2],['rect',11,5,12,8,K_LIQ,2],['rect',16,27,20,29,K_PATH,1],['path',[[18,29],[18,16]],2]],
  stairs:[[17,9,2]],
  props:[['nest',15,1],['pole',10,20],['pole',26,20],['lamp',15,18],['lamp',21,18],['tablet',26,9],['tablet',8,24]],
  scatter:[['palm',6]],spots:[[12,22,'malong'],[24,24,'tansong']],
  pz:[['gate','bridge',17,13,19,15,()=>stHas('bir','lever'),'bars'],['grab',22,12,()=>{stFlag('bir','lever');RM.bir_nest.pzW=null},'🔱']],
  npcs:[{k:'datu',name:'Datu Kalimudan',x:21,y:7.4,acc:'turban',o:O_(0,0,0,0,0,1,0,0,0),show:()=>stStep('bir')>=6,say:()=>{if(stStep('bir')===6){stGo('bir',7);rmFinish('bir',8000,'sarimanokginto','brought Noraida home and mended the veil of Biringan!');
      return['So you found us. I am Kalimudan, the Sultan’s brother. The shadow on the walls was me. The gongs were my call for help.','The veil that hides Biringan was tearing. Only Noraida’s weaving could close it, so I asked her to come. My brother banished me for trying to warn him.','Look: the tear is closed. Biringan is safe. Take Noraida home to her mother, and tell my brother I forgive him.','✨ Reward: 8,000 🪙, 🐓 Gintong Sarimanok and 10 🪶 tokens.']}return['The veil is whole. Thank you, friend of Biringan.']},think:()=>'My brother… I only wanted to save our city.'},
    {k:'noraida',name:'Noraida',x:14,y:7.4,acc:'turban',show:()=>stStep('bir')===6,o:O_(1,6,1,5,2,0,2),lines:['You came! Uncle Kalimudan is not a monster. He is trying to save us all.']},
    {k:'birrinda',name:'Bai Rinda',x:22,y:24.4,acc:'turban',o:O_(1,2,1,6,6,0,6),say:()=>['The bridge was raised the night of the storm. The lever is on the far side. If only someone could reach it from here…'],think:()=>'Two people went up to the nest a week ago. I heard weaving.'}],
  acts:[{x:26.5,y:9.8,r:16,label:'📖 Read tablet',fn:()=>rmTablet('bir',4)},{x:8.5,y:24.8,r:16,label:'📖 Read the old sign',fn:()=>birTalk({name:'📖 Old sign'},['“Bridge lever on the summit side. Pull when you are ready to cross.”'])}],
  exits:[{side:'s',r:[16,20],to:'bir_tugaya',at:[19.5,1.6],d:0}],signs:[[18,0.6,'PUGAD NG SARIMANOK']]});

/* =============================== 🦅 KALANGITAN: "Ang Batang Hindi Bumaba" =============================== */
STORY.sky={title:'Ang Batang Hindi Bumaba',e:'🪁',hook:'Bagwis, a boy who flew kites on the Cloud Terraces, vanished during the last eclipse.',done:'Bagwis is home, and the Minokawa has her chick back.',
  steps:['Talk to Aling Hangin on the Cloud Terraces.','In the Sky Harbor, read the thoughts of the new sailor.','Ring the wind chimes at the Sky Harbor in the order the wind blows.','At night, follow the winged shadow over the Cloud Terraces.','Blow the cloud drift off the Storm Spire’s high ledge with Ihip.','Float on the wind spots at the Eyrie to reach the hidden nest.']};
RM_LORE.sky=[['The Winds','“North wind first, then the west, the east, the south, and last the wind that comes from nowhere.” (Chimes: 4, 2, 5, 1, 3)'],['The Minokawa','A bird so large its wings can hide the sun. When it is hungry, it swallows the moon, and the people bang pots until it lets go.'],['Sky Pirates','Kapitan Unos sailed a black balangay. He stole from the sky itself, they say, and laughed at the storms.'],['Kites','On the terraces, children fly kites to talk to the wind. A kite string that breaks during an eclipse is a bad sign.'],['The Chick','No one has seen a Minokawa chick in a hundred years. They are born blind, and they love the light.']];
rmDefine({id:'sky_terraces',realm:'sky',parent:'sky',name:'Hagdang Palayan ng Ulap',sub:'Rice terraces in the clouds',w:40,h:30,bg:'#5a90d8',base:[K_VOID,0],hello:'Rice terraces in the clouds. Every night, a lantern goes missing.',
  ops:[['ell',20,15,19,14,K_GROUND,1],['hset',0,0,39,18,2],['hset',0,0,39,10,3],['rect',6,13,14,17,K_LIQ,2],['rect',25,13,33,18,K_LIQ,2],['rect',8,5,15,8,K_LIQ,3],['rect',24,6,31,10,K_LIQ,3],['rect',36,20,39,23,K_PATH,1],['path',[[20,30],[20,2]],2],['path',[[20,22],[39,21.5]],2]],
  stairs:[[19,18,2],[19,10,2]],
  props:[['house',4,19,0],['house',28,22,1],['house',6,1,2],['mill',35,15],['lamp',17,20],['lamp',23,20],['lamp',17,12],['lamp',23,12],['ped',20,4],['tablet',34,6]],
  scatter:[['tree',6]],spots:[[8,22,'gintonguhay'],[30,20,'gintonguhay'],[12,10,'gintonguhay'],[34,11,'perlasulap']],
  pz:[['cloud',33,8]],
  npcs:[{k:'alinghangin',name:'Aling Hangin',x:14,y:24.4,acc:'halo',o:O_(2,4,3,3,2,0,2),say:()=>{const s=stStep('sky');if(s===0){stGo('sky',1);return['My son Bagwis… he flew his kite during the eclipse, and the string broke. He chased it into the clouds and never came down.','Every night a huge winged shadow steals our lanterns. People say the Minokawa ate him.','I light his lantern anyway. Someone in the harbor must know something. There is a new sailor there I do not trust.']}
      return stDoneR('sky')?['My Bagwis is home! And he will not stop talking about his baby Minokawa.']:['Please… find my boy.']},think:()=>'He was not afraid of anything. That is what scares me.'},
    {k:'bagwish',name:'Bagwis',x:16,y:24.4,acc:'halo',show:()=>stDoneR('sky'),o:O_(2,1,4,1,1,1,1,0,0),lines:['I fed her rice and told her stories! She can see a little now.','Mama says I can visit her every week. Want to fly kites?']}],
  acts:[{x:34.5,y:6.8,r:16,label:'📖 Read tablet',fn:()=>rmTablet('sky',0)}],
  shadow:{r:'sky',need:3,kind:'wings',path:[[10,26],[20,22],[30,20],[34,14],[30,8],[22,5]],end:()=>{stClue('sky','The winged shadow dropped a lantern and a torn kite tail. It flew toward the Storm Spire. It seemed blind, bumping into the mill.');stGo('sky',4)}},
  gates:[{x:20,y:27,to:'sky',label:'☁ Back to Kalangitan',back:1}],
  exits:[{side:'e',r:[20,23],to:'sky_harbor',at:[1.6,16],d:2}],signs:[[20,1.2,'HAGDANG PALAYAN']]});
rmDefine({id:'sky_harbor',realm:'sky',parent:'sky',name:'Daungan ng Langit',sub:'The sky harbor',w:40,h:30,bg:'#5a90d8',base:[K_VOID,0],hello:'The Sky Harbor. Balangay boats with cloud sails rock at the piers.',
  ops:[['ell',20,16,12,8,K_GROUND,1],['ell',20,4,6,3,K_GROUND,1],['bridge',[[20,6.5],[20,8.5]],2,1],['ell',20,16,4,2.6,K_PLAZA,1],['rect',0,15,8,17,K_PATH,1],['rect',18,0,22,1,K_PATH,1],['bridge',[[14,23.5],[14,28]],2,1],['bridge',[[26,23.5],[26,28]],2,1],['path',[[1,16],[20,16]],2],['path',[[20,2],[20,16]],2]],
  plz:[{x:20,y:16,rx:4,ry:2.6}],
  props:[['boat',15,25],['boat',27,25],['house',9,17,0],['house',27,17,1],['stall',12,12],['stall',28,12],['lamp',16,13],['lamp',24,13],['lamp',16,19],['lamp',24,19],['tablet',31,15]],
  spots:[[11,20,'perlasulap'],[20,3,'gintonguhay']],
  npcs:[{k:'marinero',name:'Bagong Marinero',x:24,y:20.4,acc:'halo',o:O_(0,0,0,0,0,2,0,0,0),say:()=>['Ahoy. Just a simple sailor. Nothing to see here.'],think:()=>stStep('sky')>=1?'If they find out the Kapitan stole the mother Minokawa’s sun feathers… The ship is hidden at the Storm Spire. And that brat with the kite saw us.':'Keep your head down.',
      onThink:()=>{if(stStep('sky')===1){stClue('sky','The sailor works for Kapitan Unos, who stole the mother Minokawa’s sun feathers. A boy with a kite saw them.');stGo('sky',2)}}},
    {k:'ateulap',name:'Ate Ulap',x:12,y:13.6,acc:'halo',o:O_(1,2,3,5,5,0,5),sell:{cats:['sky'],e:'☁️',bg:'#3a7ab8',sub:'Sky goods'},lines:['I buy anything from the sky!']},
    {k:'skyboard',name:'Request Board',x:8,y:13.6,board:'sky',o:O_(2,0,0,0,0,0,0)},{k:'skyshop',name:'Kapitan Habagat',x:28,y:13.6,acc:'halo',shop:'sky',o:O_(0,0,0,0,0,1,0,0,0)}],
  acts:[{x:31.5,y:15.8,r:16,label:'📖 Read tablet',fn:()=>rmTablet('sky',1)},{x:20,y:7,r:12,label:'🪁 Look at the shrine',ok:()=>stHas('sky','chimes')&&!hasPow('gust'),fn:()=>{givePow('gust');stClue('sky','The Shrine of Winds gave you Ihip after the chimes sang.');stGo('sky',3)}}],
  exits:[{side:'w',r:[15,17],to:'sky_terraces',at:[37.6,21.5],d:1},{side:'n',r:[18,22],to:'sky_spire',at:[18,31.4],d:3}],signs:[[20,10,'DAUNGAN NG LANGIT']]});
rmSeq(RM.sky_harbor,[[14,9],[17,10],[20,10],[23,10],[26,9]],[4,2,5,1,3],'sky','chimes','🎐',()=>{if(stStep('sky')===2){givePow('gust');stClue('sky','The wind chimes sang and the Shrine of Winds gave you Ihip.');stGo('sky',3)}});
rmDefine({id:'sky_spire',realm:'sky',parent:'sky',name:'Tore ng Unos',sub:'The Storm Spire',w:36,h:34,bg:'#4a78c0',base:[K_VOID,0],hello:'The Storm Spire. Thunder rolls around its tiers.',
  ops:[['ell',18,20,16,12,K_GROUND,1],['hell',18,15,11,7,2],['hell',18,9,6,3,3],['rect',26,9,29,11,K_GROUND,3],['rect',23,9,25,11,K_VOID,0],['rect',23,10,25,10,K_PATH,3],['rect',16,31,20,33,K_PATH,1],['rect',17,0,19,6,K_PATH,3],['path',[[18,33],[18,6]],2]],
  stairs:[[17,22,2],[17,12,2]],
  props:[['spire',5,12],['lamp',15,25],['lamp',21,25],['lamp',15,17],['lamp',21,17],['boat',27,24],['tablet',6,20]],
  spots:[[13,8,'kidlatbato'],[28,9,'kidlatbato'],[26,22,'perlasulap']],
  pz:[['cloud',24,10]],
  npcs:[{k:'kidlat',name:'Bantay Kidlat',x:20,y:28.4,acc:'halo',o:O_(3,0,8,0,0,1,0,0,0),say:()=>['A black balangay is tied up on the far side of the spire. Pirates, if you ask me.','A boy went up to that east ledge after the storm. The clouds closed behind him.'],think:()=>'I heard a baby bird crying up there. A very, very big baby bird.'}],
  acts:[{x:28.5,y:10.8,r:16,label:'🪶 Take the kite-feather charm',ok:()=>stStep('sky')===4&&pzGet(RM.sky_spire,RM.sky_spire.pzs[0]),fn:()=>{givePow('float');stClue('sky','On the ledge: Bagwis’s kite, tied with a feather charm that floats on the wind. He wrote: “Gone to the Eyrie with the chick.”');stGo('sky',5)}},
    {x:6.5,y:20.8,r:16,label:'📖 Read tablet',fn:()=>rmTablet('sky',2)}],
  exits:[{side:'s',r:[16,20],to:'sky_harbor',at:[20,1.6],d:0},{side:'n',r:[17,19],to:'sky_eyrie',at:[14,27.4],d:3}],signs:[[18,4.6,'TORE NG UNOS']],
  glowFx(t){const k=(t/1000)%7;if(k<.15){ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(camX-50,camY-50,2000,2000)}}});
rmDefine({id:'sky_eyrie',realm:'sky',parent:'sky',name:'Pugad ng Minokawa',sub:'The eyrie of the Minokawa',w:36,h:30,bg:'#5a90d8',base:[K_VOID,0],hello:'The Eyrie. A nest floats on a separate isle, out of reach.',
  ops:[['ell',14,18,12,9,K_GROUND,1],['ell',29,9,6,5,K_G2,1],['rect',12,26,16,29,K_PATH,1],['path',[[14,29],[14,14],[22,13]],2]],
  props:[['nest',25,4],['lamp',11,16],['lamp',17,16],['tablet',6,20],['tablet',33,11]],
  spots:[[8,22,'perlasulap'],[20,22,'gintonguhay']],way:[10,24],
  pz:[['wind',23,13,26,10],['wind',26,12,21,14]],
  npcs:[{k:'bagwis',name:'Bagwis',x:28,y:11.4,acc:'halo',show:()=>!stDoneR('sky'),o:O_(2,1,4,1,1,1,1,0,0),say:()=>{if(stStep('sky')===5){stGo('sky',6);rmFinish('sky',8000,'saranggola','brought Bagwis home and returned the Minokawa’s chick!');
      return['You found me! This is my friend. She is a baby Minokawa. She is blind, so she took lanterns because she was scared of the dark.','The pirates stole her mother’s sun feathers. When the mother came back, the pirates had fled. I stayed to look after the chick.','Look! Her mother is coming. I can go home now. Tell Mama I am sorry!','✨ Reward: 8,000 🪙, 🪁 Saranggola ni Bagwis and 10 ☁️ tokens.']}return['Shh, she is sleeping.']},think:()=>'I miss Mama. But who would look after the chick?'}],
  acts:[{x:6.5,y:20.8,r:16,label:'📖 Read tablet',fn:()=>rmTablet('sky',3)},{x:33.5,y:11.8,r:16,label:'📖 Read tablet',fn:()=>rmTablet('sky',4)}],
  exits:[{side:'s',r:[12,16],to:'sky_spire',at:[18,1.6],d:0}],signs:[[29,3,'PUGAD NG MINOKAWA']]});
RM.sky_eyrie.anim=[{y:9*T,draw:t=>{drawLegendAt(ctx,'minokawa','idle',t/1000,31*T,9*T-2,stDoneR('sky')?1:.55)}}];

/* =============================== 🦎 KAHARIAN NG KATAW: "Ang Mangingisdang Hindi Umuwi" =============================== */
STORY.sea={title:'Ang Mangingisdang Hindi Umuwi',e:'🎣',hook:'Mang Isko went fishing and never came home. His family waits at Bayan ng Kataw.',done:'Mang Isko is home, and Kapitan Lunod’s curse is broken.',
  steps:['Talk to Aling Nena in Bayan ng Kataw.','At night, follow the singing shadow in the Coral Gardens.','Read the singer’s thoughts with Basa-isip.','Tell Lola Alon in the Coral Gardens the truth.','Fill the dry basin with Ulan to float the log bridge, and go east.','Blow the sand off the old scoop near the wreck (Ihip).','Dig under the galleon’s hull with Hukay.','Put out the ghost fire in the Palace and take the black pearl.','Bring the black pearl back to Mang Isko in the galleon.']};
RM_LORE.sea=[['The Kataw','The sea folk have fins on their arms and voices that carry for miles. They sing to guide lost boats home, not to drown them.'],['Kapitan Lunod','The captain of the last galleon swore he would never leave his treasure. He kept his word, even after he drowned.'],['The Black Pearl','A pearl from the deepest trench. It can hold a memory, or steal one.'],['Air Pockets','Sunken ships sometimes keep a pocket of air in their holds. A person could sleep there for weeks, if something kept them asleep.'],['Rain Under the Sea','Lola Alon can make rain fall even under water. “It is not water that falls,” she says, “it is kindness.”']];
rmAddNpc('kataw',{k:'alingnena',name:'Aling Nena',x:9,y:24,o:O_(2,4,1,3,3,0,3),say:()=>{const s=stStep('sea');if(s===0){stGo('sea',1);return['My husband Isko went out to fish ten days ago. His boat came back empty.','Every night there are wet footprints in town, and something sings under the pier. They say a sirena took him.','I do not believe it. Isko always said the sea folk were kind. Please, find out what happened. Swim to the Coral Gardens at night, that is where the singing comes from.']}
  return stDoneR('sea')?['Isko is home! He remembers us again. Salamat, salamat!']:['Please, bring him home.']},think:()=>'The children ask every night when Papa is coming home.'});
rmAddNpc('kataw',{k:'mangisko',name:'Mang Isko',x:11,y:24,show:()=>stDoneR('sea'),o:O_(4,0,0,2,0,1,0,0,0),lines:['I was asleep in that old galleon. Dalaga sang to me every night so I would not be alone.','I will never fish near those wrecks again!']});
rmDefine({id:'sea_coral',realm:'sea',parent:'deep',wet:1,name:'Hardin ng Korales',sub:'The coral gardens',w:40,h:30,bg:'#04162c',base:[K_VOID,0],hello:'The Coral Gardens. At night, a song drifts through the coral.',
  ops:[['ell',16,15,14,12,K_GROUND,1],['hell',14,9,8,4,2],['kell',10,20,6,4,K_G2],['ell',34,15,5,7,K_GROUND,1],['rect',29,9,30,21,K_VOID,0],['rect',36,13,39,16,K_PATH,1],['path',[[2,15],[28,15]],2],['path',[[31,15],[39,14.5]],2]],
  stairs:[[13,12,2]],
  props:[['house',18,4,1],['lamp',12,13],['lamp',20,13],['clam',8,24],['clam',24,24],['tablet',6,10],['tablet',35,20]],
  scatter:[['coral',16],['kelp',6]],spots:[[10,20,'damongdagat'],[22,20,'gintongkabibe'],[14,7,'korales'],[34,10,'damongdagat']],
  pz:[['basin',29,14,30,15]],
  npcs:[{k:'lolaalon',name:'Lola Alon',x:16,y:9.4,acc:'fin',finC:'#7ae8d8',o:O_(0,6,8,6,6,0,6),say:()=>{const s=stStep('sea');if(s===3){givePow('rain');stGo('sea',4);return['So Dalaga did not drown the fisherman. She saved him. I knew it.','Take my blessing: Ulan. Rain falls where you ask, even down here.','The trench to the east is dry. Fill the basin and the old logs will float into a bridge.']}
      return stStep('sea')<3?['The singing at night? Only Dalaga, the shy one. But people say terrible things about her.']:['May the tides be gentle with you.']},think:()=>'If only someone would listen to the girl.'},
    {k:'dalaga',name:'Dalaga',x:22,y:24.4,acc:'fin',finC:'#9ae8ff',show:()=>stStep('sea')>=2,o:O_(1,6,5,6,4,0,4),say:()=>['Oh! You followed me. Please, do not be afraid. I am Dalaga.','I cannot say more. If the ghost captain hears me…'],think:()=>stStep('sea')>=2?'I pulled the fisherman out of the sinking boat and hid him in the galleon’s air pocket. But Kapitan Lunod’s black pearl put him to sleep. I sing so he is not alone.':'…',
      onThink:()=>{if(stStep('sea')===2){stClue('sea','Dalaga saved Isko and hid him in the galleon’s air pocket. Kapitan Lunod’s black pearl keeps him asleep.');stGo('sea',3)}}},
    {k:'seaboard',name:'Request Board',x:24,y:12.6,board:'sea',o:O_(2,0,0,0,0,0,0)},{k:'seashop',name:'Ate Korales',x:8,y:13.6,acc:'fin',finC:'#ff8ab8',shop:'sea',o:O_(2,4,8,6,6,0,6)}],
  acts:[{x:6.5,y:10.8,r:16,label:'📖 Read tablet',fn:()=>rmTablet('sea',0)},{x:35.5,y:20.8,r:16,label:'📖 Read tablet',fn:()=>rmTablet('sea',1)}],
  shadow:{r:'sea',need:1,kind:'hair',path:[[4,15],[12,18],[18,22],[22,23]],end:()=>{stClue('sea','The singing shadow was a young Kataw girl, hiding among the clams.');stGo('sea',2)}},
  gates:[{x:4,y:15,to:'deep',label:'🌊 Back to the open sea',back:1}],
  exits:[{side:'e',r:[13,16],to:'sea_galleon',at:[1.6,15],d:2}],signs:[[16,2.4,'HARDIN NG KORALES']]});
rmDefine({id:'sea_galleon',realm:'sea',parent:'deep',wet:1,name:'Libingan ng Galyon',sub:'The galleon graveyard',w:40,h:30,bg:'#04122a',base:[K_VOID,0],hello:'A Manila galleon rests on the sea floor. The sand is full of secrets.',
  ops:[['ell',20,15,19,14,K_GROUND,1],['hset',0,0,39,10,2],['rect',0,13,2,16,K_PATH,1],['rect',18,27,22,29,K_PATH,1],['rect',29,2,37,9,K_VOID,0],['rect',31,3,35,7,K_GROUND,2],['rect',32,8,34,9,K_GROUND,2],['path',[[1,15],[20,16],[20,29]],2]],
  stairs:[[19,10,2]],
  props:[['galleon',22,13],['chest',8,22],['anchor',12,6],['column',6,12,0],['column',34,22,1],['lamp',17,18],['lamp',23,22],['tablet',4,20]],
  scatter:[['coral',12],['column',3]],spots:[[10,24,'barya'],[30,24,'barya'],[14,4,'gintongkabibe']],
  pz:[['sand',10,18],['mound',26,20,()=>{stFlag('sea','dug');stClue('sea','Under the hull: a hatch into the galleon’s hold. Air bubbles leak out of it.');stGo('sea',7);RM.sea_galleon.pzW=null}],['gate','hold',32,9,34,9,()=>stHas('sea','dug'),'coral']],
  npcs:[{k:'isko',name:'Mang Isko (asleep)',x:33,y:5.4,acc:'fin',finC:'#5aa8f8',show:()=>!stDoneR('sea'),o:O_(4,0,0,2,0,1,0,0,0),say:()=>{if(stStep('sea')===8){stGo('sea',9);rmFinish('sea',8000,'lambatisko','woke Mang Isko and broke Kapitan Lunod’s curse!');
      return['…Where am I? Nena? The children?','The black pearl… the captain put it on my chest and I could not wake. I heard someone singing every night.','Thank you, friend. Let us go home.','✨ Reward: 8,000 🪙, 🎣 Lambat ni Isko and 10 🐚 tokens.']}return['Zzz… (He is fast asleep. Something is keeping him asleep.)']},think:()=>'Nena… I am still here… so cold…'},
    {k:'barko',name:'Mang Barko',x:12,y:16.4,acc:'fin',finC:'#5aa8f8',o:O_(4,0,0,0,0,1,0,0,0),say:()=>['I salvage what the sea gives back. The sand here shifts every tide. Sometimes things get buried right next to the wreck.'],think:()=>'Someone dropped a fisherman’s scoop over there. The sand covered it.'}],
  acts:[{x:10.5,y:19,r:14,label:'⛏️ Take the old scoop',ok:()=>pzGet(RM.sea_galleon,RM.sea_galleon.pzs[0])&&stStep('sea')===5,fn:()=>{givePow('dig');stClue('sea','Isko’s initials are scratched on the scoop: Hukay is now yours.');stGo('sea',6)}},
    {x:4.5,y:20.8,r:16,label:'📖 Read tablet',fn:()=>rmTablet('sea',2)}],
  exits:[{side:'w',r:[13,16],to:'sea_coral',at:[37.6,14.5],d:1},{side:'s',r:[18,22],to:'sea_palace',at:[18,1.6],d:0}],signs:[[20,1.6,'LIBINGAN NG GALYON']]});
rmDefine({id:'sea_palace',realm:'sea',parent:'deep',wet:1,name:'Palasyo ng Kataw',sub:'The palace of the sea folk',w:36,h:30,bg:'#030e22',base:[K_VOID,0],hello:'The shell palace of the sea folk. A cold green fire burns by the throne.',
  ops:[['ell',18,16,16,13,K_GROUND,0],['rect',6,7,30,16,K_PLAZA,1],['rect',16,0,20,7,K_PATH,1],['ell',18,22,6,3,K_G2,0],['path',[[18,16],[18,28]],3]],
  plz:[{x:18,y:12,rx:11,ry:4}],stairs:[[16,16,5]],
  props:[['palace',11,2],['column',8,8,1],['column',28,8,1],['column',8,14,1],['column',28,14,1],['lamp',14,19],['lamp',22,19],['tablet',4,20],['tablet',31,22]],
  scatter:[['coral',10]],spots:[[10,24,'gintongkabibe'],[26,24,'perlangitim']],way:[24,24],
  pz:[['fire',25,11]],
  npcs:[{k:'haringdagat',name:'Haring Dagat',x:14,y:10.6,acc:'crown',o:O_(1,0,8,6,6,1,6,0,0),say:()=>['I am the King of the Kataw. The ghost captain’s fire burns by my throne and I cannot put it out.','Behind it, his black pearl. Whoever holds it can wake those he put to sleep.'],think:()=>'If only someone had the rain of Lola Alon.'}],
  acts:[{x:26.5,y:11.4,r:14,label:'⚫ Take the black pearl',ok:()=>pzGet(RM.sea_palace,RM.sea_palace.pzs[0])&&stStep('sea')===7,fn:()=>{stClue('sea','You have Kapitan Lunod’s black pearl. With it, Isko can wake.');stGo('sea',8)}},
    {x:4.5,y:20.8,r:16,label:'📖 Read tablet',fn:()=>rmTablet('sea',3)},{x:31.5,y:22.8,r:16,label:'📖 Read tablet',fn:()=>rmTablet('sea',4)}],
  exits:[{side:'n',r:[16,20],to:'sea_galleon',at:[20,27.4],d:3}],signs:[[18,0.6,'PALASYO NG KATAW']]});

/* =============================== 🐐 KAILALIMAN: "Ang Minerong Nilamon ng Dilim" =============================== */
STORY.cave={title:'Ang Minerong Nilamon ng Dilim',e:'⛏️',hook:'Dodong the miner was lost when a tunnel collapsed in the Crystal Mines.',done:'Dodong is home with Aling Rosa, and Don Ramil’s secret is out.',
  steps:['Talk to Aling Rosa at the Crystal Mines.','Talk to Don Ramil, then read his thoughts.','Pull the lever of the old miners’ locker across the chasm with Hila.','Push both carts onto the switches to open the deep tunnel.','At night, follow the goat shadow in the Mushroom Forest.','Put out Panday Apoy’s forge fire with Ulan (Lake of Embers).','Burn the thorns and pound the pillar to reach Ramil’s secret dig.','Light the three torches at the Heart of the Balete.']};
RM_LORE.cave=[['The Sigbin','A creature like a hornless goat that walks backward with its head between its legs. It is said to guard what is lost.'],['The Miners’ Guild','The old guild kept its tools in a locker over the chasm. Only a miner who can pull from afar could open it.'],['Golden Roots','The Balete tree grows roots of gold deep under the mountain. To cut them is to wound the whole world.'],['Fire and Water','The forge of Panday Apoy never goes out. Unless, of course, it rains underground.'],['The Heart','Three torches guard the heart of the Balete. Light them all and the roots will open.']];
rmDefine({id:'cave_mines',realm:'cave',wallH:1,parent:'ilalim',name:'Minahan ng Kristal',sub:'The crystal mines',w:40,h:30,bg:'#0a0812',base:[K_WALL,2],edgeK:K_WALL,hello:'The Crystal Mines. Someone leaves rice at a collapsed tunnel every night.',
  ops:[['ell',12,16,9,8,K_GROUND,0],['rect',20,14,28,17,K_PATH,0],['ell',30,16,6,6,K_GROUND,0],['rect',35,14,39,17,K_PATH,0],['rect',14,3,26,6,K_GROUND,0],['rect',13,7,22,9,K_VOID,0]],
  props:[['scaffold',24,1],['cart',8,22],['lamp',8,12],['lamp',16,12],['lamp',26,13],['lamp',32,20],['mon',30,9],['tablet',6,20]],
  scatter:[['crys',8,[K_GROUND]]],spots:[[6,15,'kristal'],[30,20,'kristalpula'],[9,10,'kristalpula']],
  pz:[['grab',18,6,()=>{givePow('push');givePow('pound');stClue('cave','The guild locker held old gauntlets: Tulak and Bayo.');stGo('cave',3)},'🧤'],['crate',27,15],['crate',23,16],['plate',31,14,'deep'],['plate',31,18,'deep'],['gate','deep',35,14,35,17,null,'bars']],
  npcs:[{k:'rosa',name:'Aling Rosa',x:10,y:18.4,acc:'lantern',o:O_(3,6,0,3,4,0,4),say:()=>{const s=stStep('cave');if(s===0){stGo('cave',1);return['My husband Dodong was in the tunnel when it fell. Two weeks ago. Everyone says he is gone.','But every night I hear scratching in the walls… and something like a goat walks the tunnels. They say it is the Sigbin, eating the dead.','Don Ramil, the mine owner, says to forget him. I cannot.']}
      return stDoneR('cave')?['He is home! My Dodong is home!']:['I leave rice every night, just in case.']},think:()=>'Dodong said Don Ramil was digging where no one should dig.'},
    {k:'ramil',name:'Don Ramil',x:16,y:15.4,o:O_(0,0,0,2,5,1,0,0,0),say:()=>['A tragedy. The tunnel was old. Nothing anyone could do. Now, please, stop asking questions.'],think:()=>stStep('cave')>=1?'If anyone opens that deep tunnel, they will find my dig. The golden roots… Dodong saw too much.':'Profits, profits.',
      onThink:()=>{if(stStep('cave')===1){stClue('cave','Don Ramil is hiding a secret dig past the deep tunnel. Dodong saw it.');stGo('cave',2)}}},
    {k:'caveboard',name:'Request Board',x:4,y:14.6,board:'cave',o:O_(2,0,0,0,0,0,0)},{k:'caveshop',name:'Mang Piko',x:26,y:18.6,acc:'lantern',shop:'cave',o:O_(4,0,0,0,0,1,0,0,0)}],
  acts:[{x:6.5,y:20.8,r:16,label:'📖 Read tablet',fn:()=>rmTablet('cave',0)}],
  gates:[{x:4,y:17,to:'ilalim',label:'⛏ Back to Ilalim',back:1}],
  exits:[{side:'e',r:[14,17],to:'cave_mushroom',at:[1.6,15],d:2}],signs:[[20,2.6,'MINAHAN NG KRISTAL']],
  decor(g,fr){rmRails(g,fr,[[4,22],[12,20],[20,16],[34,16]])}});
RM.cave_mines.onOpen=()=>{if(stStep('cave')===3){stClue('cave','The deep tunnel to the Mushroom Forest is open.');stGo('cave',4)}};
rmDefine({id:'cave_mushroom',realm:'cave',wallH:1,parent:'ilalim',name:'Gubat ng Kabute',sub:'The giant mushroom forest',w:40,h:30,bg:'#0a0812',base:[K_WALL,2],edgeK:K_WALL,hello:'The Mushroom Forest. Something scratches inside the walls.',
  ops:[['ell',20,15,18,12,K_G2,0],['hell',20,10,11,5,1],['rect',0,13,3,16,K_PATH,0],['rect',36,13,39,16,K_PATH,0],['path',[[0,14.5],[39,14.5]],2]],
  stairs:[[19,15,2]],
  props:[['house',8,6,3],['house',26,6,4],['lamp',16,12],['lamp',24,12],['shroom',12,20,0],['shroom',28,20,1],['tablet',33,20]],
  scatter:[['shroom',14],['crys',4]],spots:[[8,20,'kabutengasul'],[20,24,'kabutengasul'],[30,22,'kabutengasul'],[20,7,'kristalpula']],
  npcs:[{k:'lolakabute',name:'Lola Kabute',x:20,y:9.4,acc:'lantern',o:O_(3,6,0,6,3,0,3),say:()=>['Something comes through here at night. A goat, walking backwards! The Sigbin.','It never eats anything. It just carries water from the drips… and squeezes into a crack in the north wall.'],think:()=>'I think the Sigbin is helping someone.'}],
  acts:[{x:33.5,y:20.8,r:16,label:'📖 Read tablet',fn:()=>rmTablet('cave',1)}],
  shadow:{r:'cave',need:4,kind:'goat',path:[[4,15],[12,18],[22,20],[30,17],[34,10]],end:()=>{stClue('cave','The Sigbin pushed water through a crack in the north wall. From inside, a weak voice said “Rosa?” Dodong is alive!');stGo('cave',5)}},
  exits:[{side:'w',r:[13,16],to:'cave_mines',at:[37.6,15.5],d:1},{side:'e',r:[13,16],to:'cave_embers',at:[1.6,15],d:2}],signs:[[20,3,'GUBAT NG KABUTE']]});
rmDefine({id:'cave_embers',realm:'cave',wallH:1,parent:'ilalim',name:'Lawa ng Baga',sub:'The lake of embers',w:40,h:30,bg:'#120806',base:[K_WALL,2],edgeK:K_WALL,liquid:'lava',dark:.42,hello:'The Lake of Embers glows red. The forge has gone wild.',
  ops:[['ell',20,15,18,12,K_GROUND,0],['ell',20,17,9,5,K_LIQ,0],['bridge',[[11,17.5],[29,17.5]],2,0],['rect',0,13,3,16,K_PATH,0],['rect',18,0,22,4,K_PATH,0],['ell',30,8,6,3,K_GROUND,1],['rect',8,4,17,5,K_VOID,0],['rect',8,7,17,8,K_LIQ,0],['rect',8,6,19,6,K_PATH,0],['path',[[1,14.5],[11,17]],2],['path',[[29,17],[33,14],[20,8],[20,0]],2]],
  stairs:[[31,10,2]],
  props:[['vent',8,24],['vent',32,24],['scaffold',4,6],['lamp',14,9],['lamp',24,5],['tablet',8,10]],
  scatter:[['crys',5],['vent',3]],spots:[[12,24,'salamin'],[28,23,'salamin'],[34,7,'salamin']],
  pz:[['fire',26,9],['thorn',15,6],['pillar',13,6]],
  npcs:[{k:'apoy',name:'Panday Apoy',x:28,y:8.4,acc:'lantern',o:O_(4,0,0,2,0,2,0,0,0),say:()=>{const s=stStep('cave');if(s===5&&pzGet(RM.cave_embers,RM.cave_embers.pzs[0])){givePow('blaze');stGo('cave',6);return['You put out my forge before it burned the whole cave! Salamat.','Don Ramil made me build his digging drills. I did not know what he was digging. Take Sindi: fire you can control.','His dig is behind the thorns and the old pillar, west of here.']}
      if(s===5)return['The forge! It is out of control! If only it would rain down here!'];return['Hot enough for you?']},think:()=>'Ramil paid me in gold that smelled like roots.'},
    {k:'apoysell',name:'Batang Panday',x:22,y:20.4,acc:'lantern',o:O_(2,1,4,1,1,1,1,0,0),sell:{cats:['ilalim'],e:'🔥',bg:'#8a3a1a',sub:'Cave goods'},lines:['I buy crystals, glass and mushrooms!']}],
  acts:[{x:10.5,y:6.4,r:16,label:'🔎 Search the secret dig',ok:()=>pzGet(RM.cave_embers,RM.cave_embers.pzs[1])&&pzGet(RM.cave_embers,RM.cave_embers.pzs[2])&&stStep('cave')===6,fn:()=>{stClue('cave','Ramil’s secret dig: golden roots cut and stacked, and a map to the Heart of the Balete. The tunnel collapse was on purpose.');stGo('cave',7)}},
    {x:8.5,y:10.8,r:16,label:'📖 Read tablet',fn:()=>rmTablet('cave',2)}],
  exits:[{side:'w',r:[13,16],to:'cave_mushroom',at:[37.6,14.5],d:1},{side:'n',r:[18,22],to:'cave_heart',at:[18,27.4],d:3}],signs:[[20,23.6,'LAWA NG BAGA']],
  glowFx(t){const R=RM.cave_embers,ts=t/1000;for(let i=0;i<R.liq.length;i+=7){const[x,y]=R.liq[i];drawRadial(x*T+8,y*T+8,26,'255,110,40',.14+.06*Math.sin(ts*1.5+x*.7+y),0)}}});
rmDefine({id:'cave_heart',realm:'cave',wallH:1,parent:'ilalim',name:'Puso ng Balete',sub:'The heart of the world tree',w:36,h:30,bg:'#060a08',base:[K_WALL,2],edgeK:K_WALL,hello:'The Heart of the Balete. Rubble seals a chamber in the north.',
  ops:[['ell',18,17,15,11,K_G2,0],['ell',18,10,8,4,K_GROUND,1],['rect',16,3,20,5,K_GROUND,1],['rect',16,26,20,29,K_PATH,0],['path',[[18,29],[18,10]],2]],
  stairs:[[17,13,3]],
  props:[['heart',14,-1],['lamp',12,18],['lamp',24,18],['tablet',6,20],['tablet',30,20]],
  scatter:[['shroom',6],['crys',6]],spots:[[8,22,'kabutengasul'],[28,22,'kristalpula']],way:[24,24],
  pz:[['torch',10,15,'heart'],['torch',26,15,'heart'],['torch',18,20,'heart'],['gate','heart',17,6,19,6,null,'roots']],
  npcs:[{k:'dodong',name:'Dodong',x:18,y:4.4,acc:'lantern',show:()=>!stDoneR('cave'),o:O_(4,0,0,3,0,1,0,0,0),say:()=>{if(stStep('cave')===7){stGo('cave',8);rmFinish('cave',8000,'ilawrosa','rescued Dodong and exposed Don Ramil!');
      return['Light! Is someone there? I am Dodong!','Ramil caved in the tunnel to bury me after I saw him cutting the golden roots. The Sigbin found me and brought me water every night.','Tell Rosa I am coming home. And tell the guild about Ramil.','✨ Reward: 8,000 🪙, 🪔 Lampara ni Rosa and 10 💎 tokens.']}return['(Behind the rubble, someone is breathing.)']},think:()=>'Rosa… I kept your face in my mind every night.'},
    {k:'lolougat',name:'Lolo Ugat',x:22,y:11.4,acc:'lantern',o:O_(0,0,8,3,0,1,0,0,0),say:()=>['The three torches guard the heart. Light them, and the roots will open.'],think:()=>'Someone is trapped behind the roots. I can hear him.'}],
  acts:[{x:6.5,y:20.8,r:16,label:'📖 Read tablet',fn:()=>rmTablet('cave',3)},{x:30.5,y:20.8,r:16,label:'📖 Read tablet',fn:()=>rmTablet('cave',4)}],
  exits:[{side:'s',r:[16,20],to:'cave_embers',at:[20,1.6],d:0}],signs:[[24,25,'PUSO NG BALETE']]});
rmAddNpc('ilalim',{k:'dodong2',name:'Dodong',x:12,y:26,acc:'lantern',show:()=>stDoneR('cave'),o:O_(4,0,0,3,0,1,0,0,0),lines:['Free at last! Rosa and I are going to open a little noodle stall. No more mines.']});

/* =============================== gates from the older realm maps, and terraces =============================== */
for(const[sc,x,y,to,at,label,c]of[['sky',22,32,'sky_terraces',[20,26],'☁ Cloud Terraces','255,250,200'],['ilalim',14,24,'cave_mines',[5,16],'⛏ Crystal Mines','140,230,255'],['deep',20,10,'sea_coral',[5,15],'🪸 Coral Gardens','160,240,255'],['bir',34,14,'bir_torogan',[22,28],'🏯 Torogan Hill','255,220,140']])rmGate({sc,x,y,to,at,label,c});
for(const id of RM_IDS){const R=RM[id];for(const G of R.gates||[]){const back=RM_GATES.find(q=>q.to===id&&q.sc===G.to);rmGate({sc:id,x:G.x,y:G.y,to:G.to,at:back?[back.x,back.y+1.2]:G.at,label:G.label,c:RM_THEME[R.realm].spotC})}}
rmTerrace('bir',{rects:[[0,0,39,7,1]],stairs:[[19,7,2]],face:[[150,104,70],[132,90,60],[166,120,84]],lip:[150,210,110],moss:[70,140,60]});
rmTerrace('sky',{rects:[[14,0,45,14,1]],stairs:[[20,14,2],[39,14,2]],face:[[150,122,172],[132,106,156],[166,140,188]],lip:[200,240,160],moss:[110,190,90]});
rmTerrace('ilalim',{rects:[[24,6,41,21,1]],stairs:[[26,21,2],[35,21,2]],face:[[88,76,108],[78,66,98],[98,86,118]],lip:[140,130,162]});
rmTerrace('kataw',{rects:[[4,0,46,14,1]],stairs:[[12,14,2],[23,14,2],[36,14,2]],face:[[128,100,116],[112,88,104],[142,112,128]],lip:[230,216,190]});
rmTerrace('deep',{rects:[[2,0,61,18,1]],stairs:[[10,18,2],[30,18,2],[58,18,2]],face:[[128,100,116],[112,88,104],[142,112,128]],lip:[230,216,190]});
/* story pieces that must wait for the story */
RM.sea_coral.pzs[0].st=4;RM.sea_coral.pzs[0].fn=()=>{stClue('sea','The basin filled and the old logs floated up into a bridge.');stGo('sea',5)};
RM.sea_galleon.pzs[0].st=5;RM.sea_galleon.pzs[1].st=6;RM.sea_palace.pzs[0].st=7;RM.cave_mines.pzs[0].st=2;
RM.sky_spire.pzs[0].st=4;RM.cave_embers.pzs[0].st=5;RM.cave_embers.pzs[1].st=6;RM.cave_embers.pzs[2].st=6;
rmQuestUI();

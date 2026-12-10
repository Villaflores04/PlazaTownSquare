/* =====================================================================
   LEGEND REALM MAPS: 5 realms, 5 maps each
   ===================================================================== */
const RM_SELL={moon:'Sell moon goods to Kuneho in Mayari’s City.'};
function rmNpcView(n){if(n.fn)return n.fn(n);if(n.sell){const S=n.sell;return mSellView(n,S.cats,S.e,S.bg,S.sub,n.lines)}return birTalk(n,n.lines||['…'])}
const O_=(sk,hs,hc,tp,tc,bt,bc,g=1,b=1)=>({sk,g,b,ht:1,hs,hc,tp,tc,bt,bc,sh:g?0:1,gl:0,nk:g?3:0,hat:0,hac:0});
/* teleport list: one section per legend realm */
{const gi=TP_GROUPS.findIndex(G=>G.g==='legend');if(gi>=0)TP_GROUPS.splice(gi,1);
  TP_GROUPS.push({g:'r_bir',n:'Isla Biringan',e:'🐓',sub:'Realm of the Sarimanok'},{g:'r_sky',n:'Kalangitan',e:'🦅',sub:'Realm of the Minokawa'},{g:'r_sea',n:'Kaharian ng Kataw',e:'🦎',sub:'Realm of the Abyssal Axolotl'},{g:'r_cave',n:'Kailaliman',e:'🐐',sub:'Realm of the Sigbin'},{g:'r_moon',n:'Kabuwanan',e:'🌙',sub:'Realm of the Lunar Kirin'});
  for(const P of TP_PLACES){if(P.k==='bir')P.g='r_bir';if(P.k==='sky')P.g='r_sky';if(P.k==='ilalim')P.g='r_cave';if(P.k==='deep'||P.k==='kataw')P.g='r_sea'}
  for(const G of TP_GROUPS)if(TP_OPEN[G.g]===undefined)TP_OPEN[G.g]=G.g==='town'||G.g==='mount'}
const rmItem=(id,n,e,p,tier,cat,desc)=>{ITEMS[id]={id,n,e,p,tier,cat,stack:99,desc}};
const rmTrophy=(id,n,e,desc)=>{ITEMS[id]={id,n,e,p:0,tier:'legendary',cat:'trophy',stack:1,keep:1,desc}};
/* a relic pedestal row that lights up as you collect a realm's relics */
function rmPedRow(R,qid,list,img){const Q=RM_QUEST[qid];R.anim=(R.anim||[]).concat(list.map(([x,y],k)=>({y:y*T+15,draw:t=>{const w=wal(),lit=k===0&&Q.firstLit||rmQuestDone(qid)||!!((w.relic||{})[Q.relics[k-(Q.firstLit?1:0)]]);ctx.drawImage(img(lit),x*T-2,y*T+16-28,20,28);if(lit){ctx.globalCompositeOperation='lighter';drawRadial(x*T+8,y*T-6,16,Q.rgb,.35+.08*Math.sin(t/300+k),0);ctx.globalCompositeOperation='source-over'}}})));
  for(const[x,y]of list)R.s.map[y*R.w+x]=26}

/* =============================== KABUWANAN (Moon) =============================== */
rmItem('batongbuwan','Batong Buwan','🌑',60,'uncommon','moon','A moonstone that glows softly in the dark. Kuneho in Mayari’s City buys moon goods.');
rmItem('bulaklakbuwan','Bulaklak ng Buwan','🌼',22,'common','moon','A pale moon flower from the Crater Gardens. It smells of rain and silver.');
rmItem('kawayangpilak','Kawayang Pilak','🎋',18,'common','moon','A stalk of silver bamboo that rings like a bell when tapped.');
rmItem('isdangtala','Isdang Tala','⭐',140,'rare','moon','A star fish from the pools of the Sea of Tranquility. It twinkles in your bag.');
rmItem('alikabok','Alikabok ng Bituin','✨',120,'rare','moon','Stardust, swept up where shooting stars land.');
rmTrophy('koronamayari','Korona ni Mayari','👑','The silver crown of the moon goddess, given to the one who brought back the seven moons.');
RM_QUEST.moon={e:'🌕',piece:'Moon Shard',where:'the Temple of the Seven Moons',rgb:'230,240,255',firstLit:1,relics:['ms1','ms2','ms3','ms4','ms5','ms6'],coins:15000,prize:'koronamayari',
  ask:'Long ago the Bakunawa swallowed six of the seven moons. Only one still shines on this altar.',hint:'The shards are hidden across Kabuwanan: by the Moon Gate, in Mayari’s City, in the craters, out on the Sea of Tranquility, here in the ruins, and one is kept by Tala.',
  win:'One by one you set the shards on the pedestals… and all seven moons rise and shine again! Mayari herself places her silver crown in your hands.',news:'restored the Seven Moons of Kabuwanan!',doneT:'The seven moons shine',doneS:'Kabuwanan is whole again, thanks to you.'};
RM_RELICS.push({id:'ms1',q:'moon',sc:'moon_gate',x:56,y:21},{id:'ms2',q:'moon',sc:'moon_city',x:74,y:47},{id:'ms3',q:'moon',sc:'moon_garden',x:52,y:33},{id:'ms4',q:'moon',sc:'moon_sea',x:34,y:13},{id:'ms5',q:'moon',sc:'moon_temple',x:54,y:27});

/* 1. Pintuan ng Buwan: the Moon Gate, where the Lunar Kirin lands */
rmDefine({id:'moon_gate',realm:'moon',parent:'b5',name:'Pintuan ng Buwan',sub:'The Moon Gate, where the Kirin lands',w:64,h:44,bg:'#0a0a20',base:[K_VOID,0],
  hello:'The Lunar Kirin leaps into the moonbeam… and lands softly on the Moon! Welcome to Kabuwanan. The great Crescent Gate to the north leads to Mayari’s City.',
  ops:[['ell',32,25,28,17,K_GROUND,1],['ell',32,11,15,7,K_GROUND,2],['rect',29,0,35,8,K_PATH,2],['ell',52,23,7,5,K_G2,2],['ell',12,30,7,5,K_G2,1],['ell',32,31,5,3.2,K_PLAZA,1],
    ['path',[[32,8],[32,28]],2],['path',[[36,31],[46,29],[51,28]],2],['path',[[27,31],[18,31]],2],['ell',44,36,3,2,K_LIQ,1]],
  plz:[{x:32,y:31,rx:5,ry:3.2}],stairs:[[31,17,2],[50,27,2]],ledges:[[54,57,27]],
  props:[['gate',30,6],['lamp',29,12],['lamp',34,12],['lamp',30,21],['lamp',33,21],['lamp',27,28],['lamp',37,28],['lamp',47,27],['earth',1,1],['rock',20,24,0],['rock',45,21,1],['rock',8,24,2],['flower',14,28,0],['flower',10,32,1],['tree',53,20,1],['tree',57,24,0]],
  scatter:[['rock',10],['flower',12],['tree',7]],
  spots:[[20,22,'batongbuwan'],[44,31,'batongbuwan'],[11,30,'bulaklakbuwan'],[55,25,'alikabok']],way:[38,33],spawn:[32,31],
  npcs:[{k:'bantay',name:'Bantay ng Buwan',x:26,y:31.4,acc:'moon',o:O_(1,4,8,6,6,1,6,0,0),lines:['Halt, traveller… ah, you came on the Lunar Kirin. Then the Moon welcomes you.','Through the Crescent Gate lies Mayari’s City. Beyond it: the Crater Gardens to the west, the Sea of Tranquility to the east, and the Temple of the Seven Moons far to the north.','Stand on the landing ring when you want to ride the moonbeam back down to the Peak.']}],
  acts:[{x:32,y:31,r:14,label:'🌍 Return to Earth',fn:()=>{goScene('b5',13*T,4*T,0);addLog('Plaza','You ride the moonbeam back down to the Peak.',true,true)}}],
  exits:[{side:'n',r:[29,35],to:'moon_city',at:[42,54.4],d:3}],signs:[[32,27.4,'PINTUAN NG BUWAN']]});

/* 2. Lungsod ni Mayari: the moon city */
rmDefine({id:'moon_city',realm:'moon',parent:'b5',name:'Lungsod ni Mayari',sub:'The moon city and Mayari’s palace',w:84,h:56,bg:'#0a0a20',base:[K_VOID,0],
  hello:'Welcome to Lungsod ni Mayari, the city of the moon goddess! Her palace stands on the high terrace. The market is by the moonlight canal.',
  ops:[['ell',42,30,40,25,K_GROUND,1],['rect',26,3,58,17,K_GROUND,2],['rect',54,0,58,3,K_PATH,2],['rect',0,22,4,25,K_PATH,1],['rect',79,22,83,25,K_PATH,1],
    ['rect',6,31,78,32,K_LIQ,1],['ell',42,24,7,4.6,K_PLAZA,1],['hset',3,42,81,55,0],['ell',72,47,6,4,K_G2,1],
    ['bridge',[[42,30],[42,33]],3,1],['bridge',[[12,30],[12,33]],2,1],['bridge',[[70,30],[70,33]],2,1],['path',[[42,17],[42,29]],3],['path',[[0,23.5],[84,23.5]],2],['path',[[42,33],[42,56]],3],['path',[[30,14],[56,14],[56,3]],2],['path',[[12,23],[12,48]],2],['path',[[70,23],[70,44]],2]],
  ops2:null,plz:[{x:42,y:24,rx:7,ry:4.6}],
  stairs:[[41,17,3],[41,41,3],[69,41,2],[11,41,2],[71,45,2]],ledges:[[75,77,45]],
  props:[['palace',35,6],['house',8,18,0],['house',16,19,1],['house',60,18,2],['house',66,19,0],['house',6,35,1],['house',15,36,2],['house',59,35,0],['house',67,36,1],['house',20,44,2],['house',58,46,0],
    ['stall',30,38,0],['stall',36,38,1],['stall',48,38,0],['stall',54,38,1],['lamp',37,20],['lamp',46,20],['lamp',37,28],['lamp',46,28],['lamp',40,35],['lamp',44,35],['lamp',27,23],['lamp',57,23],['lamp',40,44],['lamp',44,44],['lamp',32,12],['lamp',52,12],
    ['tree',29,8,0],['tree',55,8,2],['tree',28,15,1],['tree',57,15,1],['tree',72,46,1],['tree',76,49,0]],
  bridges:null,scatter:[['tree',8],['rock',6],['flower',10]],
  spots:[[22,27,'bulaklakbuwan'],[64,27,'batongbuwan'],[32,47,'kawayangpilak']],way:[47,26],spawn:[56.5,2],
  npcs:[{k:'mayari',name:'Mayari',x:42,y:15.2,acc:'crown',o:O_(1,2,6,6,6,0,6),lines:['I am Mayari, goddess of the moon. Welcome to my city, friend of the Kirin.','Once there were seven moons. The Bakunawa rose from the sea and swallowed six of them. Only one remains.','If you can find the six Moon Shards and set them on the pedestals in the Temple of the Seven Moons, the sky will be whole again.']},
    {k:'kuneho',name:'Kuneho',x:33,y:40.6,acc:'rabbit',o:O_(3,6,0,4,1,0,2),sell:{cats:['moon'],e:'🐇',bg:'#4a4a9a',sub:'Moon goods · buys moonstones, flowers, bamboo, stardust and star fish'},lines:['Mabuhay! Kuneho buys all moon goods. Hop hop!','Moonstones by the gate, flowers in the craters, star fish out on the quiet sea. Bring them all!']},
    {k:'bulan',name:'Bulan',x:46,y:25.6,acc:'moon',o:O_(0,0,0,0,0,1,0,0,0),lines:['I am Bulan, Mayari’s brother. Some nights I am the moon, some nights she is.','The canal carries moonlight, not water. Dip your hand in and it will glow for an hour.']},
    {k:'mochi',name:'Aling Mochi',x:37,y:40.6,acc:'rabbit',o:O_(2,4,1,2,4,0,4),lines:['Moon cakes! Fresh mochi pounded by moonlight!','My grandmother pounded rice for the gods on the Moon. Now I pound it for travellers like you.']}],
  exits:[{side:'s',r:[40,44],to:'moon_gate',at:[32,2],d:0},{side:'n',r:[54,58],to:'moon_temple',at:[32,45.4],d:3},{side:'w',r:[21,26],to:'moon_garden',at:[70,24.5],d:1},{side:'e',r:[21,26],to:'moon_sea',at:[1.8,23.5],d:2}],
  signs:[[42,18.8,'PALASYO NI MAYARI'],[42,29.2,'LUNGSOD NI MAYARI'],[42,36,'Pamilihan ng Buwan'],[2,21.2,'← Crater Gardens'],[81,21.2,'Sea of Tranquility →'],[56.5,1.2,'↑ Temple']]});

/* 3. Hardin ng Liwanag: the crater gardens and the moon rabbits' village */
rmDefine({id:'moon_garden',realm:'moon',parent:'b5',name:'Hardin ng Liwanag',sub:'Crater gardens and the moon rabbits',w:72,h:50,bg:'#0a0a20',base:[K_VOID,0],
  hello:'The Crater Gardens glow with moon flowers. Climb down into the craters, and say hello to the moon rabbits in their burrows.',
  ops:[['ell',36,25,34,22,K_G2,1],['rect',66,22,71,26,K_PATH,1],['ell',20,18,8,6,K_GROUND,0],['ell',48,30,10,7,K_GROUND,0],['ell',22,37,6,4.5,K_GROUND,0],['ell',59,15,8,6,K_GROUND,2],
    ['path',[[71,24.5],[58,24.5],[48,22],[36,24],[22,26],[20,22]],2],['path',[[58,24],[58,19]],2],['ell',48,32,2.4,1.6,K_LIQ,0]],
  stairs:[[19,11,2],[47,22,2],[21,31,2],[57,19,2]],ledges:[[62,64,19]],
  props:[['burrow',53,10],['burrow',60,9],['burrow',56,14],['burrow',63,14],['stall',58,18,1],['lamp',55,18],['lamp',61,18],['lamp',36,22],['lamp',28,26],['lamp',44,26],
    ['tree',10,10,2],['tree',30,8,0],['tree',12,40,1],['tree',36,44,2],['tree',64,34,0]],
  scatter:[['flower',30,[K_G2]],['tree',10],['rock',8,[K_GROUND]]],
  spots:[[18,19,'bulaklakbuwan'],[30,14,'bulaklakbuwan'],[40,40,'bulaklakbuwan'],[12,28,'kawayangpilak'],[26,44,'kawayangpilak'],[51,31,'alikabok']],spawn:[69,24.5],
  npcs:[{k:'lolakuneho',name:'Lola Kuneho',x:59,y:21.6,acc:'rabbit',o:O_(4,6,0,6,2,0,6),lines:['Welcome to our burrows, little one! We moon rabbits have tended these gardens for a thousand years.','The craters were made when the Bakunawa thrashed its tail. We filled them with flowers so they would stop being sad.','They say a Moon Shard fell into the biggest crater, by the little moonlight pool.']},
    {k:'hardinero',name:'Hardinero',x:34,y:25.6,acc:'moon',o:O_(2,0,2,3,3,1,3,0,0),lines:['Careful where you step, the moon flowers bruise easily.','The silver bamboo grows where the craters are deepest. Tap it, it rings!']}],
  exits:[{side:'e',r:[21,27],to:'moon_city',at:[1.8,23.5],d:2}],signs:[[60,8.2,'Nayon ng Kuneho'],[48,21.4,'Malaking Bunganga']]});

/* 4. Dagat ng Katahimikan: floating isles over the silver sea, and Tala's observatory */
rmDefine({id:'moon_sea',realm:'moon',parent:'b5',name:'Dagat ng Katahimikan',sub:'Floating isles and Tala’s observatory',w:80,h:48,bg:'#0a0a20',base:[K_VOID,0],
  hello:'The Sea of Tranquility: islands of moon rock drift in the starlight, joined by bridges of light. Tala’s observatory stands on the tallest isle.',
  ops:[['ell',13,24,10,8,K_GROUND,1],['rect',0,22,4,25,K_PATH,1],['ell',36,35,9,6,K_G2,1],['ell',56,23,11,9,K_GROUND,1],['hell',56,19,9,5.5,2],['ell',34,13,7,5,K_G2,2],['ell',70,36,8,6,K_G2,2],
    ['bridge',[[16,30.5],[30,30.5]],2,1],['bridge',[[42,31.5],[52,31.5]],2,1],['bridge',[[40,15.5],[51.5,15.5]],2,2],['bridge',[[64,19.5],[72.5,19.5],[72.5,31]],2,2],
    ['ell',68,36,1.6,1.2,K_LIQ,2],['ell',73,38,1.5,1,K_LIQ,2],['ell',70,33,1.2,.9,K_LIQ,2],['path',[[3,23.5],[13,24]],2]],
  stairs:[[56,23,2]],
  props:[['observatory',52,13],['earth',2,36],['lamp',53,20],['lamp',60,20],['lamp',15,21],['lamp',38,32],['rock',9,27,0],['rock',33,37,1],['tree',38,11,0],['tree',72,33,1],['flower',66,38,0],['flower',30,12,1]],
  scatter:[['rock',6,[K_GROUND]],['flower',8,[K_G2]]],
  spots:[[66,37,'isdangtala'],[72,39.5,'isdangtala'],[71,34.5,'isdangtala'],[16,26,'alikabok'],[40,36,'alikabok'],[58,27,'batongbuwan']],spawn:[2,23.5],
  npcs:[{k:'tala',name:'Tala',x:59,y:21.4,acc:'star',o:O_(1,2,3,6,4,0,4),fn:n=>{const w=wal();w.relic=w.relic||{};if(!w.relic.ms6){rmTakeRelic({id:'ms6',q:'moon'});birTalk(n,['I am Tala, keeper of the stars. I have watched you cross the light bridges.','When the Bakunawa swallowed the moons, one shard fell into my telescope. Take it. It belongs with its sisters in the temple.'])}else birTalk(n,['The stars are brighter tonight. I think they know what you are doing.','Fish the star pools on the far isle. The fish there are made of starlight.'])}},
    {k:'bantala',name:'Bituin',x:14,y:22.6,acc:'star',o:O_(0,4,5,2,5,1,1,0,0),lines:['Walk the bridges of light, but don’t look down. There is no bottom to this sea.','The tall isle is Tala’s. The little one up north has something shiny on it.']}],
  exits:[{side:'w',r:[21,26],to:'moon_city',at:[81.2,23.5],d:1}],signs:[[56,11.6,'Obserbatoryo ni Tala'],[70,30.2,'Mga Lawa ng Tala']]});

/* 5. Templo ng Pitong Buwan: the temple of the seven moons */
rmDefine({id:'moon_temple',realm:'moon',parent:'b5',name:'Templo ng Pitong Buwan',sub:'The temple of the seven moons',w:64,h:48,bg:'#0a0a20',base:[K_VOID,0],
  hello:'The Temple of the Seven Moons rises in three tiers. Six of its seven pedestals are dark. The stone Bakunawa still guards the stairs.',
  ops:[['ell',32,28,27,18,K_GROUND,1],['rect',30,43,34,47,K_PATH,1],['rect',14,9,50,22,K_GROUND,2],['rect',22,3,42,12,K_PLAZA,3],['ell',54,27,5,4,K_G2,2],
    ['path',[[32,47],[32,23]],3],['path',[[32,22],[32,13]],3],['path',[[38,30],[50,29]],2]],
  plz:[{x:32,y:7.5,rx:10,ry:4.5}],stairs:[[31,22,3],[31,12,3],[50,30,2]],ledges:[[55,58,30]],
  props:[['bakhead',10,31],['bakhead',44,36],['lamp',29,25],['lamp',35,25],['lamp',29,35],['lamp',35,35],['lamp',20,15],['lamp',44,15],['rock',18,24,0],['rock',46,24,2],['rock',12,40,1],['tree',16,11,0],['tree',48,11,2]],
  scatter:[['rock',8,[K_GROUND]],['flower',8]],
  spots:[[22,30,'batongbuwan'],[42,40,'alikabok']],way:[38,40],spawn:[32,45],
  npcs:[{k:'pari',name:'Paring Buwan',x:27,y:14.6,acc:'moon',o:O_(0,0,8,0,0,1,0,0,0),lines:['Shh… this is a holy place. Six moons were swallowed, but their shards are still somewhere in Kabuwanan.','Set the shards on the pedestals at the top of the temple. Touch the bright pedestal in the middle when you have them all.']}],
  acts:[{x:32,y:6.6,r:22,label:()=>rmQuestDone('moon')?'🌕 Seven moons':'🌕 Offer the shards',fn:()=>rmQuestAct('moon')}],
  exits:[{side:'s',r:[30,34],to:'moon_city',at:[56.5,1.6],d:0}],signs:[[32,2.6,'TEMPLO NG PITONG BUWAN']]});
rmPedRow(RM.moon_temple,'moon',[[32,5],[28,6],[36,6],[25,8],[39,8],[23,10],[41,10]],lit=>(moonSprites(),MOON_SP.ped[lit?1:0]));
WAYS.moon_temple=RM.moon_temple.wayObj;

/* the moon flight: ride the Lunar Kirin on the Peak at night */
function RM_MOON_TARGET(){if(me.scene!=='b5'||me.mount!=='bakunawa')return null;if(nightK()<.5)return{kind:'rm',label:'🌙 Moon is not up',fn:()=>toast('🌙 Wait for night','The moonbeam only reaches the Peak at night. Come back after sunset.')};
  return{kind:'rm',label:'🌙 Fly to the Moon',fn:()=>{try{sfx('ann')}catch(e){}myBubble={t:'🦌 To the Moon!',time:performance.now()};rmGo('moon_gate',[32,31],3)}}}

/* =============================== KALANGITAN (sky): 4 new maps =============================== */
rmItem('gintonguhay','Gintong Uhay','🌾',20,'common','sky','A golden ear of cloud rice from the terraces. Tala in Kalangitan buys sky goods.');
rmItem('perlasulap','Perlas ng Ulap','🫧',55,'uncommon','sky','A pearl made of hardened cloud. It floats if you let go of it.');
rmItem('kidlatbato','Batong Kidlat','⚡',130,'rare','sky','A thunderstone from the Storm Spire. It crackles when it rains.');
rmTrophy('balahibongaraw','Balahibo ng Araw','🪶','A golden feather of the Minokawa, warm as the morning sun.');
RM_QUEST.sky={e:'☀️',piece:'Sun Feather',where:'the Minokawa’s nest',rgb:'255,230,140',relics:['sf1','sf2','sf3','sf4'],coins:12000,prize:'balahibongaraw',
  ask:'Every eclipse, the Minokawa sheds four Sun Feathers. Without them, the sun cannot rise over the clouds.',hint:'They drift down on the Cloud Terraces, the Sky Harbor, the Storm Spire and around this eyrie.',
  win:'You lay the four Sun Feathers in the great nest. The clouds part, the sun and moon shine side by side, and a golden feather drifts down into your hands.',news:'returned the Sun Feathers to the Minokawa!',doneT:'The sun shines on Kalangitan',doneS:'The Minokawa remembers your kindness.'};
RM_RELICS.push({id:'sf1',q:'sky',sc:'sky_terraces',x:60,y:11},{id:'sf2',q:'sky',sc:'sky_harbor',x:67,y:28},{id:'sf3',q:'sky',sc:'sky_spire',x:18,y:26},{id:'sf4',q:'sky',sc:'sky_eyrie',x:54,y:20});
rmDefine({id:'sky_terraces',realm:'sky',parent:'sky',name:'Hagdang Palayan ng Ulap',sub:'Rice terraces in the clouds',w:76,h:50,bg:'#5a90d8',base:[K_VOID,0],
  hello:'Hagdang Palayan ng Ulap: rice terraces carved into the clouds, like Banaue in the sky. Water spills from paddy to paddy in little waterfalls.',
  ops:[['ell',38,26,35,21,K_GROUND,1],['hset',0,0,75,31,2],['hset',0,0,75,21,3],['rect',14,13,26,17,K_LIQ,3],['rect',42,13,56,17,K_LIQ,3],['rect',44,18,58,21,K_LIQ,3],['rect',8,24,30,28,K_LIQ,2],['rect',46,24,66,31,K_LIQ,2],['rect',18,38,30,42,K_LIQ,1],
    ['rect',66,36,75,39,K_PATH,1],['path',[[38,50],[38,4]],2],['path',[[38,40],[66,37.5]],2]],
  stairs:[[37,31,2],[37,21,2]],
  props:[['house',8,33,0],['house',13,35,1],['house',52,34,2],['house',58,33,0],['house',31,23,1],['mill',31,35],['mill',45,35],['stall',34,44],['stall',42,44],['ped',38,8],
    ['lamp',35,24],['lamp',40,24],['lamp',35,33],['lamp',40,33],['lamp',35,43],['lamp',40,43],['lamp',35,12],['lamp',40,12]],
  scatter:[['tree',14]],spots:[[12,30,'gintonguhay'],[50,22,'gintonguhay'],[27,19,'gintonguhay'],[61,33,'gintonguhay'],[24,36,'perlasulap'],[56,9,'perlasulap']],spawn:[38,45],
  npcs:[{k:'magsasaka',name:'Magsasaka Ulan',x:30,y:45.4,acc:'halo',o:O_(2,0,0,3,2,1,2,0,0),lines:['Rice grows best above the clouds. The sun is closer and the rain is free!','Each terrace spills into the one below. My grandfather carved them with a feather and a lot of patience.','To the east is the Sky Harbor, where the balangay boats sail between the islands.']}],
  gates:[{x:38,y:47,to:'sky',label:'☁ Back to Kalangitan',back:1}],
  exits:[{side:'e',r:[36,39],to:'sky_harbor',at:[1.8,20.5],d:2}],signs:[[38,3.4,'HAGDANG PALAYAN'],[72,35.2,'Sky Harbor →']]});
rmDefine({id:'sky_harbor',realm:'sky',parent:'sky',name:'Daungan ng Langit',sub:'The sky harbor of the balangay boats',w:80,h:48,bg:'#5a90d8',base:[K_VOID,0],
  hello:'Daungan ng Langit, the Sky Harbor! Balangay boats with cloud sails are moored at the piers. North, a bridge leads toward the Storm Spire.',
  ops:[['ell',40,26,16,11,K_GROUND,1],['ell',14,20,8,6,K_GROUND,1],['ell',66,30,9,7,K_G2,1],['hell',66,28,5,4,2],['ell',40,7,9,5,K_GROUND,1],['ell',40,26,5,3.4,K_PLAZA,1],
    ['bridge',[[21,22.5],[26,22.5]],2,1],['bridge',[[54,30.5],[58,30.5]],2,1],['bridge',[[40.5,11.5],[40.5,16]],2,1],['rect',0,19,7,22,K_PATH,1],['rect',38,0,42,3,K_PATH,1],
    ['bridge',[[33,36.5],[33,42]],2,1],['bridge',[[47,36.5],[47,42]],2,1],['bridge',[[66,36.5],[66,42]],2,1],
    ['path',[[7,20.5],[14,21],[26,22.5],[40,26],[54,30.5]],2],['path',[[40,16],[40,26]],2],['path',[[40,2],[40,12]],2]],
  plz:[{x:40,y:26,rx:5,ry:3.4}],stairs:[[66,32,2]],
  props:[['boat',34,38],['boat',48,38],['boat',60,38],['house',27,27,0],['house',49,27,1],['stall',33,20],['stall',47,20],['mill',16,17],['lamp',35,24],['lamp',45,24],['lamp',35,29],['lamp',45,29],['lamp',39,13],['lamp',42,13],['tree',44,6],['tree',36,6]],
  scatter:[['tree',6]],spots:[[12,22,'perlasulap'],[69,28,'perlasulap'],[38,6,'gintonguhay']],
  npcs:[{k:'habagat',name:'Kapitan Habagat',x:40,y:33.4,acc:'halo',o:O_(0,0,0,0,0,1,0,0,0),lines:['Ahoy! I sail the balangay between the sky islands. The wind is my oar.','The east isle has a little hill. Something golden landed there during the last eclipse.']},
    {k:'ateulap',name:'Ate Ulap',x:33,y:21.6,acc:'halo',o:O_(1,2,3,5,5,0,5),sell:{cats:['sky'],e:'☁️',bg:'#3a7ab8',sub:'Sky goods · buys cloud rice, cloud pearls, thunderstones and more'},lines:['Welcome to my stall! I buy anything from the sky.','Cloud rice from the terraces, cloud pearls, thunderstones from the spire. I pay well!']}],
  exits:[{side:'w',r:[19,22],to:'sky_terraces',at:[73,37.5],d:1},{side:'n',r:[38,42],to:'sky_spire',at:[32,53.4],d:3}],signs:[[40,22,'DAUNGAN NG LANGIT'],[40,1.2,'↑ Storm Spire']]});
rmDefine({id:'sky_spire',realm:'sky',parent:'sky',name:'Tore ng Unos',sub:'The Storm Spire',w:64,h:56,bg:'#4a78c0',base:[K_VOID,0],
  hello:'Tore ng Unos, the Storm Spire. Thunder rolls around its tiers. Climb all the way up to find the path to the Minokawa’s eyrie.',
  ops:[['ell',32,36,24,17,K_GROUND,1],['ell',32,26,16,10,K_GROUND,2],['ell',32,17,10,6,K_PLAZA,3],['rect',35,0,38,12,K_PATH,3],['rect',30,50,34,55,K_PATH,1],
    ['path',[[32,55],[32,44],[20,40],[20,34]],2],['path',[[20,31],[24,25],[40,25],[40,22]],2]],
  plz:[{x:32,y:17,rx:10,ry:6}],stairs:[[20,32,2],[40,20,2]],ledges:[[16,18,30]],
  props:[['spire',28,8],['house',42,26,2],['lamp',26,14],['lamp',39,14],['lamp',30,42],['lamp',34,42],['lamp',22,29],['lamp',38,23]],
  scatter:[['tree',10]],spots:[[24,16,'kidlatbato'],[40,17,'kidlatbato'],[30,21,'kidlatbato'],[12,40,'perlasulap']],
  npcs:[{k:'kidlat',name:'Bantay Kidlat',x:34,y:20.6,acc:'halo',o:O_(3,0,8,0,0,1,0,0,0),lines:['I guard the spire. When lightning strikes the top, I catch the thunderstones that fall.','The path north leads to the eyrie of the Minokawa. Go gently. It is a very big bird.']}],
  exits:[{side:'s',r:[30,34],to:'sky_harbor',at:[40,1.8],d:0},{side:'n',r:[35,38],to:'sky_eyrie',at:[36,45.4],d:3}],signs:[[32,10,'TORE NG UNOS']],
  glowFx(t){const k=(t/1000)%7;if(k<.18||(k>.32&&k<.4)){ctx.fillStyle=`rgba(255,255,255,${k<.18?.22:.12})`;ctx.fillRect(camX-50,camY-50,2000,2000);ctx.strokeStyle='rgba(255,255,220,.9)';ctx.lineWidth=1;ctx.beginPath();let x=29.5*T,y=8.5*T-80;ctx.moveTo(x,y);for(let i=0;i<6;i++){x+=(hr(i,Math.floor(t/7000),31)-.5)*14;y+=10;ctx.lineTo(x,y)}ctx.stroke()}}});
rmDefine({id:'sky_eyrie',realm:'sky',parent:'sky',name:'Pugad ng Minokawa',sub:'The eyrie of the Minokawa',w:72,h:48,bg:'#5a90d8',base:[K_VOID,0],
  hello:'Pugad ng Minokawa: the great nest above the world, where the sun and the moon pass close by. Bring the Sun Feathers to the nest.',
  ops:[['ell',36,29,30,17,K_GROUND,1],['ell',36,23,20,11,K_G2,2],['ell',36,16,13,6,K_PLAZA,3],['rect',34,44,38,47,K_PATH,1],['path',[[36,47],[36,22]],2]],
  plz:[{x:36,y:16,rx:13,ry:6}],stairs:[[35,33,3],[35,21,3]],
  props:[['nest',30,10],['lamp',28,18],['lamp',44,18],['lamp',32,30],['lamp',40,30],['lamp',30,40],['lamp',42,40]],
  scatter:[['tree',12]],spots:[[20,30,'perlasulap'],[52,32,'gintonguhay']],way:[44,36],
  npcs:[{k:'silay',name:'Babaylan Silay',x:40,y:18.6,acc:'halo',o:O_(1,4,6,6,2,0,2),lines:['I am Silay, priestess of the Minokawa. Its wings are so wide they can hide the sun.','When the Minokawa is restless it swallows the moon, and we bang pots to make it spit it out again!','Bring the four Sun Feathers and lay them in the nest. Then the sky will shine again.']}],
  acts:[{x:33.5,y:16.5,r:26,label:()=>rmQuestDone('sky')?'☀️ Sun Feathers':'☀️ Lay the feathers',fn:()=>rmQuestAct('sky')}],
  exits:[{side:'s',r:[34,38],to:'sky_spire',at:[36.5,1.6],d:0}],signs:[[36,8.4,'PUGAD NG MINOKAWA']],
  glowFx(t){const ts=t/1000;drawRadial(9*T,7*T,60,'255,210,110',.55,0);drawRadial(9*T,7*T,22,'255,250,220',.9,0);drawRadial(63*T,7*T,50,'200,220,255',.45,0);drawRadial(63*T,7*T,18,'250,252,255',.85,0)}});
RM.sky_eyrie.anim=[{y:27*T,draw:t=>{const S=skySprites();ctx.drawImage(S.ped,36*T-8,27*T-22+16,32,22);drawLegendAt(ctx,'minokawa','idle',t/1000,36*T+8,27*T-3,1)}}];RM.sky_eyrie.s.map[26*72+36]=26;

/* =============================== KAILALIMAN (Sigbin): 4 new maps =============================== */
rmItem('kristalpula','Pulang Kristal','🔴',70,'uncommon','ilalim','A red crystal from the deep mines. Liwanag in Ilalim buys cave goods.');
rmItem('salamin','Salaming Bulkan','🖤',150,'rare','ilalim','Volcanic glass from the Lake of Embers, black and sharp as a mirror.');
rmItem('kabutengasul','Asul na Kabute','🍄',20,'common','ilalim','A blue mushroom from the Mushroom Forest. It glows when you whisper to it.');
rmTrophy('pusongbalete','Buto ng Balete','🌰','A seed from the Heart of the Balete, the world tree under the mountain. It is warm, like something alive.');
RM_QUEST.cave={e:'🌿',piece:'Golden Root',where:'the Heart of the Balete',rgb:'150,255,190',relics:['rg1','rg2','rg3','rg4'],coins:12000,prize:'pusongbalete',
  ask:'The world tree’s heart is fading. Four of its golden roots were torn away when the mines were dug.',hint:'Look in the Crystal Mines, the Mushroom Forest, the Lake of Embers and around this cavern.',
  win:'You press the four Golden Roots back into the Heart of the Balete. Light races up through the roots, the whole cavern breathes, and the tree gives you one of its seeds.',news:'healed the Heart of the Balete!',doneT:'The Balete is healed',doneS:'Its roots glow with new light.'};
RM_RELICS.push({id:'rg1',q:'cave',sc:'cave_mines',x:30,y:18},{id:'rg2',q:'cave',sc:'cave_mushroom',x:56,y:15},{id:'rg3',q:'cave',sc:'cave_embers',x:60,y:12},{id:'rg4',q:'cave',sc:'cave_heart',x:12,y:30});
function rmRails(g,fr,pts){for(let i=0;i<pts.length-1;i++){const[a,b]=pts[i],[c,d]=pts[i+1],L=Math.hypot(c-a,d-b)*32;for(let k=0;k<L;k+=10){const x=(a+(c-a)*k/L)*32,y=(b+(d-b)*k/L)*32;fr(x-6,y-2,12,5,'#4a3220')}
  for(let k=0;k<L;k++){const x=(a+(c-a)*k/L)*32,y=(b+(d-b)*k/L)*32,h=Math.abs(c-a)>Math.abs(d-b);fr(h?x:x-5,h?y-5:y,2,2,'#9a90b0');fr(h?x:x+4,h?y+4:y,2,2,'#9a90b0')}}}
rmDefine({id:'cave_mines',realm:'cave',parent:'ilalim',name:'Minahan ng Kristal',sub:'The crystal mines',w:72,h:50,bg:'#0a0812',base:[K_WALL,2],edgeK:K_WALL,
  hello:'Minahan ng Kristal: the old crystal mines below Ilalim. Rails run through the tunnels, and red crystals glitter in the raised hall.',
  ops:[['ell',14,26,10,8,K_GROUND,0],['rect',22,33,31,35,K_PATH,0],['ell',38,38,9,6,K_GROUND,0],['rect',46,33,50,35,K_PATH,0],['ell',58,30,11,9,K_GROUND,0],['ell',38,20,12,8,K_G2,1],['rect',36,28,40,33,K_GROUND,0],['rect',66,28,71,32,K_PATH,0]],
  stairs:[[37,27,2]],
  props:[['scaffold',44,15],['cart',20,30],['cart',54,26],['lamp',10,22],['lamp',18,22],['lamp',26,32],['lamp',34,36],['lamp',42,36],['lamp',52,32],['lamp',62,26],['lamp',30,16],['lamp',46,21],['mon',38,13]],
  scatter:[['crys',14,[K_GROUND,K_G2]],['shroom',4,[K_GROUND]]],
  spots:[[34,16,'kristalpula'],[44,24,'kristalpula'],[61,34,'kristalpula'],[10,24,'kabutengasul'],[38,41,'kristal']],
  npcs:[{k:'piko',name:'Mang Piko',x:15,y:29.4,acc:'lantern',o:O_(4,0,0,0,0,1,0,0,0),lines:['These mines are older than Ilalim. The Sigbin dug the first tunnel, so they say.','Red crystals grow in the raised hall. Take the stairs up from the pit.','East through the tunnel is the Mushroom Forest. Mind the spores, they make you sneeze glitter.']}],
  gates:[{x:8,y:24,to:'ilalim',label:'⛏ Back to Ilalim',back:1}],
  exits:[{side:'e',r:[28,32],to:'cave_mushroom',at:[1.8,26],d:2}],signs:[[38,10.4,'MINAHAN NG KRISTAL']],
  decor(g,fr){rmRails(g,fr,[[6,31],[22,34],[31,34],[38,38],[50,34],[58,30],[70,30]])}});
rmDefine({id:'cave_mushroom',realm:'cave',parent:'ilalim',name:'Gubat ng Kabute',sub:'The giant mushroom forest',w:76,h:52,bg:'#0a0812',base:[K_WALL,2],edgeK:K_WALL,
  hello:'Gubat ng Kabute: a forest of giant glowing mushrooms, climbing up in terraces of moss.',
  ops:[['ell',38,28,34,21,K_G2,0],['hell',38,20,24,10,1],['hell',38,14,14,5,2],['ell',58,38,6,4,K_LIQ,0],['rect',0,24,5,28,K_PATH,0],['rect',70,24,75,28,K_PATH,0],
    ['path',[[0,26],[20,31],[38,33],[56,31],[75,26]],2],['path',[[38,33],[38,10]],2]],
  stairs:[[37,30,2],[37,19,2]],ledges:[[52,55,28]],
  props:[['house',20,17,3],['house',50,17,4],['house',12,30,3],['stall',30,24],['lamp',35,22],['lamp',41,22],['lamp',35,12],['lamp',41,12],['lamp',20,32],['lamp',56,32],['shroom',28,13,0],['shroom',48,13,1],['shroom',24,40,1],['shroom',52,42,0]],
  scatter:[['shroom',22],['crys',6]],
  spots:[[16,36,'kabutengasul'],[30,28,'kabutengasul'],[46,26,'kabutengasul'],[62,30,'kabutengasul'],[40,8,'kristalpula']],
  npcs:[{k:'lolakabute',name:'Lola Kabute',x:38,y:13.6,acc:'lantern',o:O_(3,6,0,6,3,0,3),lines:['Welcome, welcome! Mind the caps, they are older than me.','The blue mushrooms only glow when somebody talks to them. So I talk to them all day.','Past the east tunnel the air gets hot. That is the Lake of Embers.']},
    {k:'batakabute',name:'Totoy Kabute',x:24,y:34.6,o:O_(2,1,4,1,1,1,1,0,0),lines:['I climbed the biggest mushroom once! Then it sneezed.','Lola says there is a golden root on the east terrace. You have to jump down from the top to reach the bottom bit.']}],
  exits:[{side:'w',r:[24,28],to:'cave_mines',at:[69.6,30],d:1},{side:'e',r:[24,28],to:'cave_embers',at:[1.8,24],d:2}],signs:[[38,8.4,'GUBAT NG KABUTE']]});
rmDefine({id:'cave_embers',realm:'cave',parent:'ilalim',name:'Lawa ng Baga',sub:'The lake of embers',w:72,h:48,bg:'#120806',base:[K_WALL,2],edgeK:K_WALL,liquid:'lava',dark:.42,
  hello:'Lawa ng Baga: a lake of glowing lava. Stone bridges cross it. Keep to the path!',
  ops:[['ell',36,24,32,19,K_GROUND,0],['ell',36,26,16,9,K_LIQ,0],['ell',14,16,9,6,K_GROUND,1],['ell',58,14,9,6,K_GROUND,1],
    ['bridge',[[20,26.5],[52,26.5]],2,0],['bridge',[[36,17],[36,35]],2,0],['rect',0,22,5,26,K_PATH,0],['rect',34,0,38,6,K_PATH,0],
    ['path',[[0,24],[20,26.5]],2],['path',[[52,26.5],[60,32]],2],['path',[[36,17],[36,0]],2],['path',[[36,35],[36,42]],2]],
  stairs:[[14,21,2],[58,19,2]],
  props:[['vent',10,34],['vent',24,38],['vent',48,38],['vent',62,34],['vent',20,10],['vent',52,9],['lamp',34,8],['lamp',38,8],['lamp',34,40],['lamp',38,40],['scaffold',62,28]],
  scatter:[['crys',8],['vent',4]],
  spots:[[22,35,'salamin'],[50,35,'salamin'],[12,14,'kristalpula'],[30,8,'salamin']],
  npcs:[{k:'apoy',name:'Panday Apoy',x:60,y:33.6,acc:'lantern',o:O_(4,0,0,2,0,2,0,0,0),sell:{cats:['ilalim'],e:'🔥',bg:'#8a3a1a',sub:'Cave goods · buys crystals, volcanic glass and mushrooms'},lines:['Hot enough for you? I forge with lava. No coal needed!','Volcanic glass from the lake shore makes the sharpest tools. I buy it, and every other cave good too.']}],
  exits:[{side:'w',r:[22,26],to:'cave_mushroom',at:[74.2,26],d:1},{side:'n',r:[34,38],to:'cave_heart',at:[32,45.4],d:3}],signs:[[36,15.6,'LAWA NG BAGA']],
  glowFx(t){const R=RM.cave_embers,ts=t/1000;for(let i=0;i<R.liq.length;i+=9){const[x,y]=R.liq[i];drawRadial(x*T+8,y*T+8,26,'255,110,40',.14+.06*Math.sin(ts*1.5+x*.7+y),0)}}});
rmDefine({id:'cave_heart',realm:'cave',parent:'ilalim',name:'Puso ng Balete',sub:'The heart of the world tree',w:64,h:48,bg:'#060a08',base:[K_WALL,2],edgeK:K_WALL,
  hello:'Puso ng Balete: the roots of the world tree fill this cavern, and its heart glows softly… but it is fading.',
  ops:[['ell',32,26,27,19,K_G2,0],['ell',32,22,16,10,K_GROUND,1],['ell',32,18,9,6,K_PLAZA,2],['rect',30,43,34,47,K_PATH,0],['ell',12,34,4,3,K_LIQ,0],['ell',52,34,4,3,K_LIQ,0],['path',[[32,47],[32,24]],2]],
  plz:[{x:32,y:18,rx:9,ry:6}],stairs:[[31,31,3],[31,23,3]],
  props:[['heart',28,9],['lamp',24,24],['lamp',40,24],['lamp',28,36],['lamp',36,36],['crys',14,26,0],['crys',50,26,1]],
  scatter:[['shroom',8],['crys',8]],spots:[[20,38,'kabutengasul'],[44,38,'kristalpula']],way:[40,40],
  npcs:[{k:'lologugat',name:'Lolo Ugat',x:37,y:18.6,acc:'lantern',o:O_(0,0,8,3,0,1,0,0,0),lines:['I have tended the Balete for longer than I can remember. Its heart beats once every hundred years.','When the miners dug too deep, four Golden Roots were torn away. Without them, the heart is going dim.','Bring them back and press them into the heart. Please.']}],
  acts:[{x:32,y:16.4,r:26,label:()=>rmQuestDone('cave')?'🌿 The Balete glows':'🌿 Return the roots',fn:()=>rmQuestAct('cave')}],
  exits:[{side:'s',r:[30,34],to:'cave_embers',at:[36,1.6],d:0}],signs:[[32,7,'PUSO NG BALETE']]});

/* =============================== KAHARIAN NG KATAW (Axolotl): 3 new maps =============================== */
rmItem('damongdagat','Damong-dagat','🌿',16,'common','deep','Soft seagrass from the coral gardens. Ate Perla in Bayan ng Kataw buys sea goods.');
rmItem('gintongkabibe','Gintong Kabibe','🐚',65,'uncommon','deep','A golden shell, polished by the tides.');
rmItem('perlangitim','Itim na Perlas','⚫',160,'rare','deep','A black pearl from the galleon graveyard. Very rare, very beautiful.');
rmTrophy('kabibengreyna','Kabibe ng Reyna','🪸','The queen’s shell. Hold it to your ear and you hear the whole sea singing.');
RM_QUEST.sea={e:'🫧',piece:'Tide Pearl',where:'the Palace of the Kataw',rgb:'190,240,255',relics:['tp1','tp2','tp3'],coins:10000,prize:'kabibengreyna',
  ask:'The three Tide Pearls keep the sea calm. A storm scattered them, and now the currents are restless.',hint:'One is in the Coral Gardens, one at the Galleon Graveyard, and one somewhere around this palace.',
  win:'You place the three Tide Pearls in the throne’s shell. The currents settle, the coral glows, and the King gives you the Queen’s Shell.',news:'calmed the sea with the Tide Pearls!',doneT:'The sea is calm',doneS:'The Kataw sing your name.'};
RM_RELICS.push({id:'tp1',q:'sea',sc:'sea_coral',x:36,y:9},{id:'tp2',q:'sea',sc:'sea_galleon',x:66,y:18},{id:'tp3',q:'sea',sc:'sea_palace',x:44,y:44});
rmDefine({id:'sea_coral',realm:'sea',parent:'deep',wet:1,name:'Hardin ng Korales',sub:'The coral gardens',w:72,h:48,bg:'#04162c',base:[K_VOID,0],
  hello:'Hardin ng Korales: terraces of living coral, giant clams and swaying seagrass. Your Axolotl swims happily here.',
  ops:[['ell',36,24,33,21,K_GROUND,1],['hell',36,16,22,9,2],['hell',36,11,12,4,3],['kell',16,30,9,6,K_G2],['kell',54,32,9,5,K_G2],['ell',36,34,5,3,K_LIQ,1],['rect',0,26,4,30,K_PATH,1],['rect',68,22,71,26,K_PATH,1],
    ['path',[[2,28],[20,28],[36,27],[54,25],[71,24]],2],['path',[[36,27],[36,8]],2]],
  stairs:[[35,24,2],[35,14,2]],
  props:[['house',50,27,1],['house',14,22,0],['lamp',33,26],['lamp',39,26],['lamp',33,18],['lamp',39,18],['clam',22,36],['clam',48,38],['clam',30,10]],
  scatter:[['coral',30],['kelp',10],['clam',3]],
  spots:[[14,32,'damongdagat'],[56,33,'damongdagat'],[28,18,'gintongkabibe'],[46,14,'gintongkabibe'],[8,26,'korales'],[62,24,'korales']],
  npcs:[{k:'korales',name:'Ate Korales',x:30,y:29.6,acc:'fin',finC:'#ff8ab8',o:O_(2,4,8,6,6,0,6),lines:['Welcome to my garden! Every coral here was planted by hand. Well, by fin.','Swim up the terraces. At the very top there is a pearl that glows like the moon.','East, the old galleons lie where the storm left them.']}],
  gates:[{x:6,y:26,to:'deep',label:'🌊 Back to the open sea',back:1}],
  exits:[{side:'e',r:[22,26],to:'sea_galleon',at:[1.8,24],d:2}],signs:[[36,6.4,'HARDIN NG KORALES']]});
rmDefine({id:'sea_galleon',realm:'sea',parent:'deep',wet:1,name:'Libingan ng Galyon',sub:'The galleon graveyard',w:76,h:50,bg:'#04122a',base:[K_VOID,0],
  hello:'Libingan ng Galyon: three Manila galleons rest on the sloping sea floor, their treasure still aboard.',
  ops:[['ell',38,26,35,22,K_GROUND,0],['hset',0,0,75,33,1],['hset',0,0,75,20,2],['rect',0,22,4,26,K_PATH,1],['rect',36,46,40,49,K_PATH,0],
    ['path',[[0,24],[20,25],[38,28],[38,49]],2],['path',[[38,28],[38,10]],2]],
  stairs:[[37,20,2],[37,33,2]],
  props:[['galleon',10,8],['galleon',50,22],['galleon',14,36],['chest',30,14],['chest',64,30],['chest',30,44],['anchor',46,12],['anchor',60,40],['column',22,26,0],['column',26,24,1],['column',58,14,1],['lamp',36,30],['lamp',40,30],['lamp',36,18],['lamp',40,18]],
  scatter:[['coral',18],['column',6],['kelp',6]],
  spots:[[26,16,'barya'],[62,32,'barya'],[44,42,'gintongkabibe'],[20,44,'perlangitim']],
  npcs:[{k:'barko',name:'Mang Barko',x:30,y:29.6,acc:'fin',finC:'#5aa8f8',o:O_(4,0,0,0,0,1,0,0,0),lines:['I salvage what the sea gives back. Coins, mostly. Sometimes a boot.','The galleons sailed from Manila to Acapulco, full of silk and silver. Three never made it.','Downhill to the south, the trench opens onto the Palace of the Kataw.']}],
  exits:[{side:'w',r:[22,26],to:'sea_coral',at:[69.6,24],d:1},{side:'s',r:[36,40],to:'sea_palace',at:[32,1.6],d:0}],signs:[[38,6.4,'LIBINGAN NG GALYON']]});
rmDefine({id:'sea_palace',realm:'sea',parent:'deep',wet:1,name:'Palasyo ng Kataw',sub:'The palace of the sea folk',w:64,h:52,bg:'#030e22',base:[K_VOID,0],
  hello:'Palasyo ng Kataw: the shell palace of the sea folk, glowing at the bottom of the trench.',
  ops:[['ell',32,28,28,21,K_GROUND,0],['rect',14,10,50,23,K_PLAZA,1],['rect',30,0,34,10,K_PATH,1],['ell',32,32,10,5,K_G2,0],['ell',14,40,4,3,K_LIQ,0],['ell',50,40,4,3,K_LIQ,0],['path',[[32,23],[32,46]],3],['path',[[35,10],[46,16],[46,22]],2]],
  plz:[{x:32,y:17,rx:18,ry:7}],stairs:[[30,23,5]],
  props:[['palace',25,12],['column',16,12,1],['column',48,12,1],['column',16,20,1],['column',48,20,1],['lamp',28,26],['lamp',36,26],['lamp',24,36],['lamp',40,36],['shrine',32,44]],
  scatter:[['coral',16],['crys',6],['clam',2]],spots:[[20,30,'gintongkabibe'],[44,30,'perlangitim'],[10,36,'damongdagat']],way:[40,40],
  npcs:[{k:'haringdagat',name:'Haring Dagat',x:35,y:20.6,acc:'crown',o:O_(1,0,8,6,6,1,6,0,0),lines:['I am the King of the Kataw. My queen, Alunsina, keeps our little town above. I keep the deep.','The Tide Pearls calm the currents. Without them, even the turtles get seasick.','Place all three in the shell of my throne and the sea will thank you.']}],
  acts:[{x:29.5,y:20.4,r:26,label:()=>rmQuestDone('sea')?'🫧 The sea is calm':'🫧 Offer the pearls',fn:()=>rmQuestAct('sea')}],
  exits:[{side:'n',r:[30,34],to:'sea_galleon',at:[38,48.4],d:3}],signs:[[32,8.6,'PALASYO NG KATAW']]});

/* =============================== ISLA BIRINGAN (Sarimanok): 4 new maps =============================== */
rmItem('tansong','Gong na Tanso','🔔',75,'uncommon','island','A little brass gong from Tugaya. Aling Dayang in Isla Biringan buys island goods.');
rmItem('malong','Malong','🧣',60,'uncommon','island','A woven malong in red, yellow and green, the colours of the Maranao.');
rmItem('isdanglanao','Isdang Lanao','🐟',24,'common','island','A fish from the lake shore of Biringan.');
rmTrophy('sarimanokginto','Gintong Sarimanok','🐓','A golden Sarimanok figure, given by the Sultan of Biringan. It brings good fortune.');
RM_QUEST.bir={e:'🪶',piece:'Golden Plume',where:'the Sarimanok’s nest',rgb:'255,220,120',relics:['gp1','gp2','gp3','gp4'],coins:12000,prize:'sarimanokginto',
  ask:'The Sarimanok lost four golden plumes when it flew through the storm. Its nest is cold without them.',hint:'They fell on Torogan Hill, by Lake Lanao, in the Tugaya bazaar and near this nest.',
  win:'You weave the four Golden Plumes into the nest. The rainbow falls shine brighter, and the Sultan sends you a golden Sarimanok of your own.',news:'brought the Golden Plumes home to the Sarimanok!',doneT:'The nest is warm',doneS:'The Sarimanok crows for you every morning.'};
RM_RELICS.push({id:'gp1',q:'bir',sc:'bir_torogan',x:45,y:10},{id:'gp2',q:'bir',sc:'bir_lanao',x:30,y:26},{id:'gp3',q:'bir',sc:'bir_tugaya',x:63,y:14},{id:'gp4',q:'bir',sc:'bir_nest',x:46,y:22});
rmDefine({id:'bir_torogan',realm:'bir',parent:'bir',name:'Burol ng Torogan',sub:'Torogan Hill and the Sultan’s house',w:72,h:48,bg:'#1e6e96',base:[K_VOID,0],
  hello:'Burol ng Torogan: royal Maranao houses climb the hill in terraces. At the top lives the Sultan of Biringan.',
  ops:[['ell',36,26,33,21,K_GROUND,1],['hell',36,20,24,11,2],['hell',36,13,13,5,3],['kell',8,34,7,6,K_G2],['ell',36,38,6,3.4,K_PLAZA,1],['rect',0,30,4,34,K_PATH,1],['rect',68,24,71,28,K_PATH,1],
    ['path',[[0,32],[20,35],[30,38]],2],['path',[[42,38],[56,32],[71,26]],2],['path',[[36,44],[36,8]],2]],
  plz:[{x:36,y:38,rx:6,ry:3.4}],stairs:[[35,30,2],[35,17,2]],
  props:[['torogan',28,9,1],['torogan',16,16,0],['torogan',50,16,0],['house',6,26,0],['house',58,32,1],['house',16,38,2],['pole',30,37],['pole',42,37],['stall',46,41,0],['stall',26,41,1],
    ['lamp',33,25],['lamp',39,25],['lamp',33,14],['lamp',39,14],['lamp',33,42],['lamp',39,42]],
  scatter:[['palm',12,[K_G2,K_GROUND]]],spots:[[22,27,'malong'],[52,27,'malong'],[44,10,'tansong'],[10,36,'kabibe']],
  npcs:[{k:'sultan',name:'Sultan sa Biringan',x:33,y:15.4,acc:'turban',o:O_(1,0,0,6,5,1,5,0,0),lines:['Assalamu alaikum, traveller. Welcome to Biringan, the city that others cannot see.','The Sarimanok is our guardian. Its golden plumes fell during the storm, and the nest at the summit grows cold.','Find all four plumes and bring them to the nest. I will reward you as a friend of my house.']},
    {k:'baiamina',name:'Bai Amina',x:20,y:22.6,acc:'turban',o:O_(2,4,1,4,2,0,2),lines:['My malong took three months to weave. Every stripe is a story.','Through the west is Lake Lanao. Through the east is the Tugaya bazaar, the best brass in all the islands.']}],
  gates:[{x:36,y:45,to:'bir',label:'⛵ Back to the port',back:1}],
  exits:[{side:'w',r:[30,34],to:'bir_lanao',at:[73.6,30],d:1},{side:'e',r:[24,28],to:'bir_tugaya',at:[1.8,24],d:2}],signs:[[36,5.6,'BUROL NG TOROGAN'],[2,28.6,'← Lanao'],[70,22.6,'Tugaya →']]});
rmDefine({id:'bir_lanao',realm:'bir',parent:'bir',name:'Baybay ng Lanao',sub:'The shore of Lake Lanao',w:76,h:50,bg:'#1e6e96',base:[K_VOID,0],
  hello:'Baybay ng Lanao: stilt houses stand over the calm lake. A long pier leads to a tiny island in the middle.',
  ops:[['ell',38,25,35,22,K_GROUND,1],['hset',52,0,75,33,2],['ell',30,26,18,13,K_LIQ,1],['ell',30,26,3.4,2.6,K_G2,1],['bridge',[[30,28],[30,40.5]],2,1],['kell',12,40,9,5,K_G2],['rect',72,28,75,32,K_PATH,2],
    ['path',[[75,30],[57,30],[57,36],[40,42],[18,42]],2]],
  stairs:[[56,33,2]],
  props:[['stilt',10,20],['stilt',14,31],['stilt',24,9],['stilt',40,10],['stilt',44,30],['torogan',58,16,0],['house',64,24,1],['lamp',28,42],['lamp',33,42],['lamp',54,36],['lamp',60,30],['pole',56,26]],
  scatter:[['palm',14]],spots:[[16,42,'isdanglanao'],[42,40,'isdanglanao'],[50,24,'isdanglanao'],[8,38,'kabibe']],
  npcs:[{k:'manglanao',name:'Mang Lanao',x:24,y:43.4,acc:'turban',o:O_(3,0,0,2,0,1,0,0,0),lines:['Lake Lanao is old, older than the islands. They say a giant once lifted the land and the lake filled the hole.','Walk the pier to the little island. Something golden has been sitting there since the storm.']},
    {k:'baisittie',name:'Bai Sittie',x:48,y:43.4,acc:'turban',o:O_(1,6,1,5,2,0,2),sell:{cats:['island'],e:'🐟',bg:'#1e7a8a',sub:'Island goods · buys fish, shells, brass, malong and more'},lines:['Fresh from the lake? I buy fish, shells, brass and cloth.','Sell to me or to Aling Dayang at the port. Same good prices!']}],
  exits:[{side:'e',r:[28,32],to:'bir_torogan',at:[1.8,32],d:2}],signs:[[30,10.6,'LAWA NG LANAO']]});
rmDefine({id:'bir_tugaya',realm:'bir',parent:'bir',name:'Pamilihan ng Tugaya',sub:'The brass and malong bazaar',w:72,h:48,bg:'#1e6e96',base:[K_VOID,0],
  hello:'Pamilihan ng Tugaya: three streets of brassmakers and weavers stepping down the hill. Listen: you can hear the gongs!',
  ops:[['ell',36,24,33,21,K_GROUND,1],['hset',0,0,71,30,2],['hset',0,0,71,17,3],['ell',36,40,7,3.6,K_PLAZA,1],['rect',0,22,4,26,K_PATH,2],['rect',34,0,38,5,K_PATH,3],
    ['path',[[0,24],[71,24]],3],['path',[[4,36],[68,36]],3],['path',[[10,11],[62,11]],3],['path',[[36,47],[36,4]],2]],
  plz:[{x:36,y:40,rx:7,ry:3.6}],stairs:[[35,30,2],[35,17,2],[55,30,2],[55,17,2],[16,30,2]],
  props:[['stall',20,21,0],['stall',28,21,1],['stall',44,21,0],['stall',52,21,1],['stall',24,28,1],['stall',48,28,0],['stall',28,33,0],['stall',44,33,1],['house',16,6,0],['house',22,6,1],['house',46,6,2],['house',52,6,0],
    ['pole',32,40],['pole',40,40],['lamp',33,27],['lamp',39,27],['lamp',33,14],['lamp',39,14],['lamp',20,36],['lamp',52,36]],
  scatter:[['palm',10]],spots:[[18,25,'tansong'],[50,25,'tansong'],[26,12,'malong'],[46,37,'malong']],
  npcs:[{k:'pandaytanso',name:'Panday Tanso',x:24,y:23.6,acc:'turban',o:O_(4,0,0,0,0,2,0,0,0),lines:['Bong! Bong! That is the sound of a good gong. Tugaya brass is the finest in the world.','Every piece is cast by hand, with patterns of okir. My grandfather made the Sultan’s kulintang.']},
    {k:'baitugaya',name:'Bai Tugaya',x:33,y:41.4,acc:'turban',o:O_(2,2,8,4,1,0,1),sell:{cats:['island'],e:'🔔',bg:'#8a3030',sub:'Island goods · buys brass, malong, fish and shells'},lines:['Welcome to the bazaar! I buy brass, malong and anything else from the islands.','The summit path is north, up all the stairs. The rainbow falls are worth the climb.']}],
  exits:[{side:'w',r:[22,26],to:'bir_torogan',at:[69.6,26],d:1},{side:'n',r:[34,38],to:'bir_nest',at:[32,45.4],d:3}],signs:[[36,44.4,'PAMILIHAN NG TUGAYA'],[36,1.6,'↑ Sarimanok’s Nest']]});
rmDefine({id:'bir_nest',realm:'bir',parent:'bir',name:'Pugad ng Sarimanok',sub:'The summit nest and the rainbow falls',w:64,h:48,bg:'#1e6e96',base:[K_VOID,0],
  hello:'Pugad ng Sarimanok: the golden nest on the summit, where rainbow waterfalls tumble down every terrace into the sea.',
  ops:[['ell',32,27,28,19,K_GROUND,1],['hell',32,21,19,10,2],['hell',32,15,11,5,3],['rect',13,18,14,24,K_LIQ,2],['rect',13,26,14,40,K_LIQ,1],['rect',49,18,50,24,K_LIQ,2],['rect',49,26,50,40,K_LIQ,1],['rect',30,44,34,47,K_PATH,1],['path',[[32,47],[32,15]],2]],
  stairs:[[31,31,3],[31,20,3]],
  props:[['nest',25,9],['pole',24,17],['pole',40,17],['lamp',28,24],['lamp',36,24],['lamp',28,36],['lamp',36,36]],
  scatter:[['palm',12]],spots:[[20,30,'malong'],[44,34,'tansong']],way:[40,38],
  npcs:[{k:'bairinda',name:'Bai Rinda',x:36,y:16.6,acc:'turban',o:O_(1,2,1,6,6,0,6),lines:['I keep the nest warm while the Sarimanok flies. It has been cold since the storm.','Weave the four Golden Plumes back into the nest, and the Sarimanok will crow again.']}],
  acts:[{x:28.5,y:15,r:26,label:()=>rmQuestDone('bir')?'🪶 The nest is warm':'🪶 Weave the plumes',fn:()=>rmQuestAct('bir')}],
  exits:[{side:'s',r:[30,34],to:'bir_tugaya',at:[36,1.6],d:0}],signs:[[32,6.6,'PUGAD NG SARIMANOK']],
  decor(g,fr){const C=['rgba(255,80,80,.18)','rgba(255,180,60,.18)','rgba(255,240,80,.18)','rgba(80,220,120,.18)','rgba(80,160,255,.18)','rgba(170,110,255,.18)'];
    for(const cx of[13.5,49.5])for(let k=0;k<6;k++){const r=(150-k*7);for(let a=Math.PI*1.08;a<Math.PI*1.92;a+=.004){const x=cx*32+Math.cos(a)*r,y=34*32+Math.sin(a)*r*.7;fr(x,y,4,4,C[k])}}}});

/* =============================== gates from the older realm maps =============================== */
for(const[sc,x,y,to,at,label,c]of[['sky',22,32,'sky_terraces',[38,45],'☁ Cloud Terraces','255,250,200'],['ilalim',14,24,'cave_mines',[8,27],'⛏ Crystal Mines','140,230,255'],['deep',20,10,'sea_coral',[6,28],'🪸 Coral Gardens','160,240,255'],['bir',34,14,'bir_torogan',[36,42],'🏯 Torogan Hill','255,220,140']])rmGate({sc,x,y,to,at,label,c});
for(const id of RM_IDS){const R=RM[id];for(const G of R.gates||[]){const back=RM_GATES.find(q=>q.to===id&&q.sc===G.to);rmGate({sc:id,x:G.x,y:G.y,to:G.to,at:back?[back.x,back.y+1.2]:G.at,label:G.label,c:RM_THEME[R.realm].spotC})}}
/* polish of the older Biringan port: the upper town now sits on a raised terrace */
rmTerrace('bir',{rects:[[0,0,39,7,1]],stairs:[[19,7,2]],face:[[150,104,70],[132,90,60],[166,120,84]],lip:[150,210,110],moss:[70,140,60]});
rmTerrace('sky',{rects:[[14,0,45,14,1]],stairs:[[20,14,2],[39,14,2]],face:[[150,122,172],[132,106,156],[166,140,188]],lip:[200,240,160],moss:[110,190,90]});
rmTerrace('ilalim',{rects:[[24,6,41,21,1]],stairs:[[26,21,2],[35,21,2]],face:[[88,76,108],[78,66,98],[98,86,118]],lip:[140,130,162]});
rmTerrace('kataw',{rects:[[4,0,46,14,1]],stairs:[[12,14,2],[23,14,2],[36,14,2]],face:[[128,100,116],[112,88,104],[142,112,128]],lip:[230,216,190]});
rmTerrace('deep',{rects:[[2,0,61,18,1]],stairs:[[10,18,2],[30,18,2],[58,18,2]],face:[[128,100,116],[112,88,104],[142,112,128]],lip:[230,216,190]});

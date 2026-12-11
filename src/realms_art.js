/* =====================================================================
   LEGEND REALMS ART: ground themes (painted pixel by pixel) and prop sprites
   Sprites are drawn at 2 art px per world px, like the rest of the game.
   ===================================================================== */
const RMO='#161222';
function rmCv(w,h,fn){return pxCanvas(w,h,(g,P)=>{
  const ell=(cx,cy,rx,ry,c)=>{for(let dy=-ry;dy<=ry;dy++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-dy*dy/(ry*ry))));if(w>0)P(cx-w,cy+dy,2*w,1,c)}};
  const shadeRow=(x0,x1,y,C,hi)=>{for(let x=x0;x<x1;x++){const u=(x-x0)/Math.max(1,x1-x0);P(x,y,1,1,u<.18?C[0]:u>.78?C[2]:C[1])}if(hi)P(x0+((x1-x0)*.28|0),y,1,1,hi)};
  const H={P,g,ell,shadeRow,
    box:(x,y,w,h,C)=>{P(x-1,y-1,w+2,h+2,RMO);for(let yy=y;yy<y+h;yy++)shadeRow(x,x+w,yy,C)},
    dome:(cx,by,rx,ry,C,ring)=>{for(let dy=-ry-1;dy<=0;dy++){const w=Math.round((rx+1)*Math.sqrt(Math.max(0,1-dy*dy/((ry+1)*(ry+1)))));if(w>0)P(cx-w,by+dy,2*w,1,RMO)}for(let dy=-ry;dy<=0;dy++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-dy*dy/(ry*ry))));if(w<=0)continue;for(let x=-w;x<w;x++){const u=(x+w)/(2*w),v=-dy/ry;let c=u<.3?C[0]:u>.72?C[2]:C[1];if(u>.18&&u<.3&&v>.25&&v<.8)c='#ffffff';P(cx+x,by+dy,1,1,c)}}
      if(ring){P(cx-rx-1,by-1,2*rx+2,4,RMO);P(cx-rx,by,2*rx,2,ring)}},
    circ:(cx,cy,r,c)=>ell(cx,cy,r,r,c),
    moonc:(cx,cy,r,c)=>{ell(cx,cy,r+1,r+1,RMO);ell(cx,cy,r,r,c);const ox=Math.round(r*.5),oy=-Math.round(r*.35),r2=Math.round(r*.85);for(let dy=-r2;dy<=r2;dy++){const w=Math.round(r2*Math.sqrt(Math.max(0,1-dy*dy/(r2*r2))));g.clearRect(cx+ox-w,cy+oy+dy,2*w,1)}},
    cres:(cx,cy,r,c,cut)=>{ell(cx,cy,r,r,c);ell(cx+Math.round(r*.45),cy-Math.round(r*.2),Math.round(r*.82),Math.round(r*.82),cut)},
    star:(cx,cy,r,c)=>{P(cx-r,cy,2*r+1,1,c);P(cx,cy-r,1,2*r+1,c);P(cx-1,cy-1,3,3,c)},
    arch:(cx,by,w,h,c,fr)=>{const r=w/2|0;if(fr){P(cx-r-2,by-h+r-2,w+4,h-r+2,fr);ell(cx,by-h+r,r+2,r+2,fr)}P(cx-r,by-h+r,w,h-r,c);ell(cx,by-h+r,r,r,c)},
    win:(cx,cy,r,gl,fr)=>{ell(cx,cy,r+2,r+2,RMO);ell(cx,cy,r+1,r+1,fr);ell(cx,cy,r,r,gl);P(cx-r+1,cy-1,2*r-2,1,fr);P(cx-1,cy-r+1,1,2*r-2,fr);P(cx-r+2,cy-r+2,2,2,'#ffffff')},
    blocks:(x0,y0,x1,y1,C,sd,bh=8,bw=18)=>{for(let y=y0;y<y1;y+=bh){const off=((y-y0)/bh)%2?bw/2|0:0;for(let x=x0-off;x<x1;x+=bw){const a=Math.max(x0,x),b=Math.min(x1,x+bw-1);if(b<=a)continue;const c=C[Math.floor(mfh(x,y,sd)*C.length)];P(a,y,b-a,Math.min(bh-1,y1-y),c);P(a,y,b-a,1,'rgba(255,255,255,.18)')}P(x0,y+bh-1,x1-x0,1,'rgba(0,0,0,.25)')}},
    grain:(x0,y0,x1,y1,c,d,sd)=>{for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)if(mfh(x,y,sd)<d)P(x,y,1,1,c)}};
  fn(H,P,g)})}
const rmC=a=>`rgb(${a[0]|0},${a[1]|0},${a[2]|0})`;

/* =========================== MOON: Kabuwanan =========================== */
const MOON_SP={};
function moonSprites(){if(MOON_SP.ok)return;MOON_SP.ok=1;
  const PEARL=['#f4f6ff','#d8dcf0','#a8acd0'],LAPIS=['#7a8cf0','#4a5cc8','#2e3a8a'],LILAC=['#e6d8ff','#bca8ec','#8a74c4'],GOLD='#f0cc5a',GOLDD='#a8822a',INK='#24204a';
  /* pearl dome houses (128 x 124): stone plinth, pearl walls, a big dome, glowing round windows */
  MOON_SP.house=[0,1,2].map(v=>rmCv(128,124,(H,P)=>{const R=[PEARL,LAPIS,LILAC][v],wall=v===1?['#eef0ff','#d4d8ee','#aab0d4']:PEARL;
    P(6,104,116,18,RMO);H.blocks(7,105,121,121,['#9ea2c4','#8e92b6','#aeb2d2','#9498bc'],v+40,8,16);P(7,105,114,2,'#d8dcf4');
    H.box(16,60,96,46,wall);for(let x=16;x<112;x+=12)P(x,62,1,44,'rgba(120,130,190,.18)');P(16,96,96,10,INK);P(16,96,96,2,'#5a5aa0');for(let x=20;x<110;x+=8)P(x,99,4,4,'#7a86d8');
    H.dome(64,60,v===2?40:50,v===2?44:40,R,GOLD);
    if(v===2){H.dome(26,62,14,16,PEARL,GOLD);H.dome(102,62,14,16,PEARL,GOLD)}
    /* finial */
    const fy=60-(v===2?44:40);P(63,fy-12,3,12,GOLDD);P(64,fy-12,1,12,GOLD);
    if(v===0)H.moonc(64,fy-18,7,GOLD);else if(v===1)H.star(64,fy-17,5,GOLD);else{H.circ(64,fy-16,4,'#bff4ff');P(63,fy-18,2,2,'#ffffff')}
    H.arch(64,106,26,36,'#2a2a6a','#d8c070');P(55,80,18,26,'#3a3a8a');P(63,80,2,26,'#24245a');P(68,92,2,2,GOLD);H.cres(64,66,4,'#fff3c4','#d4d8ee');
    H.win(34,80,8,'#c8f0ff','#c8b060');H.win(94,80,8,'#c8f0ff','#c8b060');if(v!==2){H.win(64,46,6,'#e8faff','#c8b060')}
    for(let k=0;k<6;k++)P(20+k*18,58,2,2,'#ffffff')}));
  /* the palace of Mayari (288 x 240) */
  MOON_SP.palace=rmCv(288,240,(H,P)=>{const wall=['#f6f8ff','#dde0f4','#b0b4d8'];
    P(4,206,280,32,RMO);for(let i=0;i<4;i++){const y=208+i*7;P(10+i*6,y,268-i*12,7,i%2?'#a8acd0':'#c4c8e4');P(10+i*6,y,268-i*12,1,'#eef0ff')}
    H.box(20,120,248,88,wall);H.blocks(21,121,267,207,['#e8eaf8','#dcdff2','#f0f2fc'],71,10,22);
    for(const x of[36,76,116,160,200,240]){P(x-1,124,12,84,RMO);for(let y=125;y<208;y++)H.shadeRow(x,x+10,y,['#ffffff','#e4e6f6','#b4b8dc'])}
    P(20,118,248,8,RMO);P(21,119,246,6,GOLD);for(let x=24;x<264;x+=10)P(x,121,5,2,GOLDD);
    H.dome(144,122,64,70,['#f8faff','#d8dcf4','#9ca2d0'],GOLD);H.dome(44,124,24,34,['#8a9cf8','#5a6cd8','#34408e'],GOLD);H.dome(244,124,24,34,['#8a9cf8','#5a6cd8','#34408e'],GOLD);
    P(142,30,5,22,GOLDD);P(143,30,2,22,GOLD);H.moonc(144,20,12,GOLD);
    for(const x of[44,244]){P(43,82,3,10,GOLD);H.star(x,78,4,GOLD)}
    H.arch(144,208,44,62,'#24245c','#e0c878');P(126,160,36,48,'#30307a');P(143,160,2,48,'#1c1c48');H.cres(144,138,8,'#fff3c4','#dde0f4');
    for(const x of[96,192]){H.arch(x,190,22,34,'#bfeaff','#c8b060');P(x-1,160,2,30,'#c8b060')}
    for(const x of[60,228]){H.win(x,160,10,'#c8f0ff','#c8b060')}
    for(let k=0;k<7;k++){const x=84+k*20;H.circ(x,104,4,k===3?'#fff3c4':'#dfe8ff');if(k!==3)H.circ(x+2,103,3,'#d8dcf4')}});
  /* moon market stall (96 x 88): silver posts, indigo awning sewn with stars */
  MOON_SP.stall=[0,1].map(v=>rmCv(96,88,(H,P)=>{const aw=v?['#ffc8e0','#f094bc','#c86a96']:['#5a6ad8','#3a48a8','#28306e'];
    for(const x of[6,84]){P(x-1,14,7,72,RMO);P(x,15,5,70,'#c8cce4');P(x+3,15,2,70,'#8a8eb4')}
    P(0,2,96,17,RMO);for(let x=1;x<95;x++)for(let y=3;y<18;y++){const st=Math.floor(x/8)%2;P(x,y,1,1,y<6?aw[0]:st?aw[1]:aw[2])}for(let x=4;x<92;x+=8)P(x,17,4,3,aw[2]);
    for(let k=0;k<7;k++)H.star(10+k*13,9+(k%2)*3,1,'#fff3c4');
    P(4,62,88,24,RMO);P(5,63,86,22,'#4a4a8a');P(5,63,86,3,'#8a8ad0');for(let x=5;x<91;x+=12)P(x,66,1,19,'#3a3a70');
    if(v){for(let k=0;k<6;k++){H.circ(14+k*13,58,5,'#fff6fa');H.circ(14+k*13,57,3,'#ffffff');P(13+k*13,52,2,2,'#ff9cc8')}}
    else{for(let k=0;k<5;k++){const x=14+k*17;P(x,48,8,14,RMO);P(x+1,49,6,12,k%2?'#bff4ff':'#e8d8ff');P(x+2,50,2,8,'#ffffff')}}}));
  /* crescent lantern (24 x 64) */
  MOON_SP.lamp=rmCv(24,64,(H,P)=>{P(10,20,5,42,RMO);P(11,21,3,41,'#c8cce4');P(11,21,1,41,'#ffffff');P(6,58,13,5,RMO);P(7,59,11,3,'#9ea2c4');
    H.moonc(12,12,9,'#f0cc5a');
    H.circ(10,14,3,'#e8faff');P(9,13,1,1,'#ffffff')});
  /* moon trees: crystal trunks and glowing leaves (64 x 88) */
  MOON_SP.tree=[['#f0f4ff','#c4ccf0','#8a94d0','#ffffff'],['#9ce8ff','#5ab8e8','#2a78b8','#e8ffff'],['#e8d0ff','#b894f0','#7a5ac0','#fff0ff']].map(([c1,c2,c3,sp],v)=>rmCv(64,88,(H,P)=>{
    P(26,50,12,36,RMO);for(let y=51;y<86;y++)H.shadeRow(27,37,y,['#e4e0f8','#b4acdc','#7c74a8']);P(18,82,28,5,RMO);P(19,83,26,3,'#8a84b4');
    for(const[x,y,r]of[[32,30,22],[18,40,13],[46,40,13],[32,14,14]]){H.ell(x,y,r+1,Math.round(r*.85)+1,RMO)}
    for(const[x,y,r]of[[32,30,22],[18,40,13],[46,40,13],[32,14,14]])for(let dy=-Math.round(r*.85);dy<=Math.round(r*.85);dy++){const w=Math.round(r*Math.sqrt(Math.max(0,1-dy*dy/(r*r*.72))));for(let dx=-w;dx<w;dx++){const u=(dx+w)/(2*w),q=mfh(x+dx,y+dy,v+70);P(x+dx,y+dy,1,1,q<.06?sp:dy<-r*.35&&u<.6?c1:u>.7||dy>r*.4?c3:c2)}}
    for(let k=0;k<14;k++)P(8+mfh(k,v,71)*48|0,6+mfh(k,v,72)*44|0,2,2,sp)}));
  MOON_SP.rock=[0,1,2].map(v=>rmCv(48,40,(H,P)=>{const rx=[20,16,22][v],ry=[14,12,15][v];H.ell(24,26,rx+1,ry+1,RMO);for(let dy=-ry;dy<=ry;dy++){const w=Math.round(rx*Math.sqrt(1-dy*dy/(ry*ry)));for(let dx=-w;dx<w;dx++){const u=(dx+w)/(2*w),q=mfh(dx,dy,v+80);P(24+dx,26+dy,1,1,dy<-ry*.4&&u<.6?'#dcdcec':u>.68||dy>ry*.5?'#7e7e9c':q<.1?'#a4a4bc':'#b8b8cc')}}
    for(let k=0;k<3;k++){const x=14+mfh(k,v,81)*20|0,y=20+mfh(k,v,82)*10|0,r=2+(k%2);H.ell(x,y,r,r-1,'#8a8aa4');P(x-r+1,y-1,r,1,'#6a6a84')}P(10,38,28,2,'rgba(0,0,0,.25)')}));
  MOON_SP.flower=[0,1].map(v=>rmCv(40,24,(H,P)=>{for(let k=0;k<7;k++){const x=4+mfh(k,v,90)*32|0,y=6+mfh(k,v,91)*14|0;P(x,y,1,24-y,'#3a6a7a');const c=v?['#bff4ff','#7ad8ff']:['#ffffff','#d8e0ff'];P(x-2,y-1,5,3,c[1]);P(x-1,y-2,3,5,c[1]);P(x-1,y-1,3,3,c[0]);P(x,y,1,1,'#fff3b0')}}));
  /* rabbit burrow home (96 x 72) */
  MOON_SP.burrow=rmCv(96,72,(H,P)=>{H.ell(48,52,44,22,RMO);for(let dy=-21;dy<=20;dy++){const w=Math.round(43*Math.sqrt(Math.max(0,1-dy*dy/441)));for(let dx=-w;dx<w;dx++){const u=(dx+w)/(2*w),q=mfh(dx,dy,95);P(48+dx,52+dy,1,1,dy<-8&&u<.6?(q<.15?'#bff4ff':'#7aa0c8'):u>.7?'#3a5a84':q<.08?'#a8e8ff':'#5a80b0')}}
    H.arch(48,70,26,30,'#5a3a2a','#2a1a12');P(37,46,22,24,'#7a5238');for(let y=48;y<70;y+=4)P(37,y,22,1,'#5a3a26');H.circ(54,58,2,GOLD);
    P(70,28,3,22,RMO);P(71,29,1,20,'#8a6a4a');P(62,22,18,8,RMO);P(63,23,16,6,'#e8d8b0');P(66,25,6,2,'#ff9a3a');P(72,24,1,4,'#3a9a3a');
    for(const x of[16,80]){P(x,40,1,6,'#3a6a7a');H.circ(x,39,2,'#ffffff')}});
  /* Tala's observatory (160 x 220) */
  MOON_SP.observatory=rmCv(160,220,(H,P)=>{P(14,196,132,22,RMO);H.blocks(15,197,145,217,['#9ea2c4','#8e92b6','#aeb2d2'],301,8,16);
    H.box(30,90,100,108,['#e8eaf8','#c8cce4','#9ea2c4']);H.blocks(31,91,129,197,['#d8dcf0','#ccd0e8','#e4e6f6'],302,9,20);
    H.dome(80,92,56,56,['#5a6ad8','#3a48a8','#22296a'],GOLD);for(let y=40;y<92;y++)P(76,y,8,1,'#141236');
    /* telescope */
    for(let k=0;k<44;k++){const x=84+k,y=60-k*.8|0;P(x,y,8,8,RMO)}for(let k=0;k<44;k++){const x=85+k,y=61-k*.8|0;P(x,y,6,6,k<6?GOLDD:'#c8a040');P(x,y,6,1,'#f0d880')}H.circ(130,26,5,'#bff4ff');
    H.arch(80,198,28,40,'#24245c','#d8c070');H.win(52,130,9,'#c8f0ff','#c8b060');H.win(108,130,9,'#c8f0ff','#c8b060');
    for(let k=0;k<5;k++)H.star(40+k*20,104,2,'#fff3c4')});
  /* moon pedestal: dark (0) or holding a glowing moon (1) (40 x 56) */
  MOON_SP.ped=[0,1].map(v=>rmCv(40,56,(H,P)=>{P(6,46,28,9,RMO);P(7,47,26,7,'#8e92b6');P(7,47,26,2,'#c8cce4');H.box(12,24,16,22,['#e4e6f6','#b4b8d4','#8488ac']);P(9,20,22,5,RMO);P(10,21,20,3,'#c8cce4');
    if(v){H.circ(20,12,8,'#ffffff');H.circ(18,10,4,'#ffffff');P(23,13,3,3,'#d8e0ff');P(16,15,2,2,'#d8e0ff')}else{H.circ(20,14,5,'#3a3a5a');P(18,12,2,2,'#5a5a7a')}}));
  /* the Bakunawa's carved head guarding the temple (192 x 144) */
  MOON_SP.bakhead=rmCv(192,144,(H,P)=>{const S=['#c8c4dc','#9a96b8','#6a6690'];
    H.ell(96,92,90,48,RMO);for(let dy=-47;dy<=47;dy++){const w=Math.round(89*Math.sqrt(Math.max(0,1-dy*dy/2209)));for(let dx=-w;dx<w;dx++){const u=(dx+w)/(2*w),sc=((dx+200)>>3)+((dy+200)>>3)&1;P(96+dx,92+dy,1,1,dy<-18&&u<.6?S[0]:u>.72||dy>20?S[2]:sc?S[1]:'#a8a4c4')}}
    /* open mouth = the temple door */
    H.ell(96,118,46,26,RMO);H.ell(96,118,44,24,'#141030');for(let k=0;k<7;k++){const x=58+k*13;P(x,95,5,10,'#f4f2ff');P(x+1,104,3,4,'#f4f2ff');P(x,128,5,9,'#f4f2ff')}
    for(const x of[50,142]){H.ell(x,62,14,10,RMO);H.ell(x,62,12,8,'#ffe070');H.ell(x,62,4,7,'#141030');P(x-6,58,3,2,'#ffffff')}
    for(let k=0;k<9;k++){const x=24+k*18;P(x,40,6,12,RMO);P(x+1,41,4,10,S[0])}for(const x of[22,170]){P(x,20,5,28,RMO);P(x+1,21,3,26,S[1])}
    P(80,10,32,8,RMO);P(81,11,30,6,'#8a86a8');H.star(96,14,3,'#fff3c4')});
  /* the great crescent gate (112 x 120) */
  MOON_SP.gate=rmCv(112,120,(H,P)=>{P(14,104,84,14,RMO);H.blocks(15,105,97,117,['#9ea2c4','#8e92b6','#aeb2d2'],330,7,14);
    for(let a=0;a<=180;a+=1.2){const r=a*Math.PI/180;for(let t=0;t<14;t++){const R2=46-t,x=56-Math.cos(r)*R2,y=104-Math.sin(r)*R2*1.05;const u=t/13;P(x,y,2,2,t===0||t===13?RMO:u<.3?'#ffffff':u>.75?'#a8acd0':'#dfe3f6')}}
    for(let k=0;k<9;k++){const r=(10+k*20)*Math.PI/180;H.star(56-Math.cos(r)*39|0,104-Math.sin(r)*41|0,1,'#f0cc5a')}
    H.moonc(56,40,13,'#f0cc5a')});
  /* soft "earthrise" disc baked into the void */
  MOON_SP.earth=rmCv(160,160,(H,P)=>{for(let y=0;y<160;y++)for(let x=0;x<160;x++){const dx=(x-80)/72,dy=(y-80)/72,d=dx*dx+dy*dy;if(d>1)continue;const n=mvn(x,y,14,341),cl=mvn(x+50,y,9,342),lit=Math.max(0,.5-dx*.6-dy*.5);
      let c=n>.55?[58,130,70]:[36,84,170];if(cl>.62)c=[230,236,246];c=c.map(v=>v*(.35+lit*1.1));if(d>.86)c=c.map((v,j)=>v*.6+[90,150,255][j]*.4);P(x,y,1,1,`rgb(${c[0]|0},${c[1]|0},${c[2]|0})`)}})}

/* ============ other realms: new landmark sprites (they reuse each realm's own sprites too) ============ */
const RXS={};
function rmSkyNew(){if(RXS.sky)return;RXS.sky=1;
  /* balangay sky boat at its mooring (160 x 96) */
  RXS.boat=rmCv(160,96,(H,P)=>{for(let x=8;x<152;x++){const u=(x-80)/72,d=Math.round(18*(1-u*u)),top=58-Math.round(Math.abs(u)**3*16);P(x,top-1,1,d+3,RMO);for(let y=top;y<top+d;y++)P(x,y,1,1,y<top+3?'#e8c890':y>top+d-4?'#6a4422':((x>>3)&1)?'#a8703a':'#94602e')}
    for(let x=20;x<140;x+=12){P(x,56,2,10,'#5a3418')}P(78,6,4,56,RMO);P(79,7,2,54,'#8a5a2a');
    for(let y=10;y<46;y++){const w=Math.round((y-8)*1.2);P(80-w,y,w,1,y%6<1?'#d8c8f0':'#f4f0ff');P(82,y,Math.round(w*.8),1,y%6<1?'#c8b8e8':'#ece6ff')}P(80,8,1,2,'#ff5a5a');
    for(let x=10;x<150;x+=24){P(x,74,2,18,'#c8d8f0')}});
  /* the storm spire (96 x 200) */
  RXS.spire=rmCv(96,200,(H,P)=>{P(16,178,64,20,RMO);H.blocks(17,179,79,197,['#8a86b0','#7a76a0','#9a96c0'],401,8,16);
    for(let y=24;y<180;y++){const w=Math.round(10+(y-24)*.14);H.shadeRow(48-w,48+w,y,['#c8c4e8','#8e8ab8','#5a5684']);P(48-w-1,y,1,1,RMO);P(48+w,y,1,1,RMO)}
    for(let k=0;k<6;k++){const y=40+k*24;P(34,y,28,3,RMO);P(35,y+1,26,1,'#f0cc5a')}for(const y of[60,104,148])H.win(48,y,5,'#fff3a0','#c8b060');
    P(46,0,4,26,RMO);P(47,1,2,24,'#f0cc5a');H.ell(48,6,6,6,'#fff6a0');P(40,4,16,3,'#fff6a0')});
  /* the Minokawa's eyrie: a giant nest of gold and cloud-wood (224 x 128) */
  RXS.nest=rmCv(224,128,(H,P)=>{H.ell(112,84,108,40,RMO);for(let dy=-39;dy<=39;dy++){const w=Math.round(107*Math.sqrt(Math.max(0,1-dy*dy/1521)));for(let dx=-w;dx<w;dx++){const q=mfh(dx>>1,dy,411),ring=Math.abs(Math.hypot(dx/107,dy/39)-.78)<.16;P(112+dx,84+dy,1,1,ring?(q<.3?'#e8c070':q<.6?'#b08040':'#7a5226'):q<.08?'#ffffff':'#f0f0fa')}}
    for(let k=0;k<26;k++){const a=k/26*6.283,x=112+Math.cos(a)*92,y=84+Math.sin(a)*32;P(x,y-2,10,3,'#6a4422');P(x+1,y-2,8,1,'#c8904a')}
    for(const[x,c]of[[92,'#ffe08a'],[132,'#e8f0ff']]){H.ell(x,76,14,17,RMO);H.ell(x,76,13,16,c);P(x-5,66,4,5,'#ffffff')}})}
function rmIlmNew(){if(RXS.ilm)return;RXS.ilm=1;
  /* lava vent (64 x 48) */
  RXS.vent=rmCv(64,48,(H,P)=>{H.ell(32,32,28,14,RMO);H.ell(32,32,27,13,'#3a2a2a');H.ell(32,30,20,9,'#5a3a30');H.ell(32,30,11,5,'#ff7a2a');H.ell(32,29,6,3,'#ffd06a');for(let k=0;k<8;k++){const a=k*.785;P(32+Math.cos(a)*22,32+Math.sin(a)*10,3,2,'#1e1414')}});
  /* the Heart of the Balete: giant glowing roots around a heart crystal (256 x 192) */
  RXS.heart=rmCv(256,192,(H,P)=>{const R=['#8a6a50','#6a4e38','#4a3424'];
    for(let k=0;k<16;k++){const a=k/16*6.283,len=80+mfh(k,1,501)*40;for(let t=0;t<len;t+=1){const x=128+Math.cos(a)*t+Math.sin(t/9+k)*6,y=120+Math.sin(a)*t*.55+Math.cos(t/11+k)*4,w=Math.max(2,10-t/12);P(x-w/2-1,y-1,w+2,4,RMO);P(x-w/2,y,w,2,t%9<2?R[0]:R[1])}}
    H.ell(128,96,40,52,RMO);for(let dy=-51;dy<=51;dy++){const w=Math.round(39*Math.sqrt(Math.max(0,1-dy*dy/2601)));for(let dx=-w;dx<w;dx++){const u=(dx+w)/(2*w),q=mfh(dx,dy>>1,502);P(128+dx,96+dy,1,1,q<.05?'#ffffff':u<.3?'#8ae8b0':u>.7?'#2a8a6a':'#4ac890')}}
    for(let k=0;k<10;k++){const y=56+k*8;P(100,y,56,1,'rgba(0,0,0,.18)')}H.ell(128,96,10,14,'#e8fff0')});
  /* mine scaffold with a winch (96 x 112) */
  RXS.scaffold=rmCv(96,112,(H,P)=>{for(const x of[10,80]){P(x-1,10,8,100,RMO);P(x,11,6,98,'#8a5a32');P(x+4,11,2,98,'#5a3418')}for(const y of[14,50,86]){P(8,y,82,7,RMO);P(9,y+1,80,5,'#a87040')}for(let k=0;k<4;k++){P(16+k*2,20+k*20,62-k*4,2,'#6a4220')}
    H.circ(48,30,12,RMO);H.circ(48,30,11,'#7a7a8a');H.circ(48,30,4,'#3a3a4a');P(47,30,2,60,'#c8c8d0');P(42,88,12,10,RMO);P(43,89,10,8,'#6a5e74')})}
function rmKatNew(){if(RXS.kat)return;RXS.kat=1;
  /* the coral palace of the Kataw (288 x 240) */
  RXS.palace=rmCv(288,240,(H,P)=>{const W=['#f6e8f0','#e0c8dc','#b090b4'];P(4,206,280,32,RMO);for(let i=0;i<4;i++){const y=208+i*7;P(10+i*6,y,268-i*12,7,i%2?'#a898b8':'#c8b8d4');P(10+i*6,y,268-i*12,1,'#f4ecf8')}
    H.box(24,116,240,92,W);for(let y=118;y<206;y+=10)for(let x=26;x<262;x+=12)P(x+((y/10)%2)*6,y,8,6,'rgba(255,255,255,.18)');
    for(const x of[44,84,184,224]){P(x-1,124,14,84,RMO);for(let y=125;y<208;y++)H.shadeRow(x,x+12,y,['#ffe4ec','#f0b8c8','#c0849c'])}
    /* shell dome */
    H.ell(144,118,80,72,RMO);for(let dy=-71;dy<=0;dy++){const w=Math.round(79*Math.sqrt(Math.max(0,1-dy*dy/5041)));for(let dx=-w;dx<w;dx++){const a=Math.atan2(-dy,dx),rib=Math.floor(a/(Math.PI/12))%2,u=(dx+w)/(2*w);P(144+dx,118+dy,1,1,rib?(u<.3?'#ffe8f0':u>.72?'#d090b0':'#f4c4d8'):(u<.3?'#fff4f8':u>.72?'#e0a8c4':'#fad8e6'))}}
    P(140,30,9,20,RMO);H.circ(144,30,9,'#f8f4ff');P(140,27,3,3,'#ffffff');
    H.arch(144,208,46,64,'#2a5a7a','#f0d080');P(124,160,40,48,'#3a7aa0');H.circ(144,150,6,'#e8faff');
    for(const x of[64,224]){H.arch(x,190,22,34,'#9ae8f0','#e0c070')}for(const[x,c]of[[30,'#ff8a6a'],[258,'#ff6a9a'],[100,'#ffb86a'],[188,'#ff8ab8']]){for(let k=0;k<6;k++)P(x+((k*5)%9)-4,196-k*6,3,6,c)}});
  /* broken stone column (40 x 72) */
  RXS.column=[0,1].map(v=>rmCv(40,72,(H,P)=>{P(6,62,28,9,RMO);P(7,63,26,7,'#8a8aa0');const top=v?18:34;H.box(12,top,16,62-top,['#d8d4e4','#aaa6c0','#7a7698']);for(let y=top+4;y<62;y+=6)P(13,y,14,1,'rgba(0,0,0,.15)');if(v){P(9,14,22,5,RMO);P(10,15,20,3,'#c8c4dc')}else{for(let k=0;k<5;k++)P(12+k*3,top-2-(k%2)*3,3,4,'#aaa6c0')}
    for(let k=0;k<6;k++)P(12+mfh(k,v,521)*16|0,top+mfh(k,v,522)*(58-top)|0,2,2,['#ff8ab8','#5ad8a0','#ffb86a'][k%3])}))}
function rmBirNew(){if(RXS.bir)return;RXS.bir=1;
  const okirRow=(P,x0,x1,y,c1,c2)=>{for(let x=x0;x<x1;x++){const u=(x-x0)%16,v=Math.round(Math.sin(u/16*6.283)*2);P(x,y+2+v,1,1,c1);if(u===4||u===12)P(x-1,y+1+v,3,3,c2)}};
  /* the torogan: a royal Maranao house on posts, with flared panolong wing-beams (192 x 168) */
  RXS.torogan=[0,1].map(v=>rmCv(192,168,(H,P)=>{const WD=['#c89060','#a87040','#7a4e2a'],RF=v?['#5a3a2a','#3e2618','#2a180e']:['#8a6a3a','#6a4e2a','#4a3418'];
    for(let k=0;k<7;k++){const x=22+k*24;P(x-1,128,10,38,RMO);P(x,129,8,36,'#5a3a20');P(x,129,2,36,'#8a5a30');H.ell(x+4,164,7,3,RMO)}
    P(10,96,172,34,RMO);for(let y=97;y<129;y++)H.shadeRow(11,181,y,WD);for(let x=12;x<180;x+=14)P(x,97,1,32,'rgba(0,0,0,.15)');okirRow(P,12,180,100,'#e8c040','#c83030');okirRow(P,12,180,118,'#2a8a4a','#e8c040');
    for(const x of[54,96,138])H.win(x,110,6,'#ffe8a0','#e8c040');
    /* roof: tall upswept gable */
    for(let y=8;y<98;y++){const u=(y-8)/90,w=Math.round(18+u*u*80+u*12);P(96-w-1,y,2*w+2,1,RMO);for(let x=96-w;x<96+w;x++){const q=(x+y*3)%10;P(x,y,1,1,q<1?RF[2]:x<96-w*.4?RF[0]:x>96+w*.5?RF[2]:RF[1])}}
    P(14,92,164,6,RMO);P(15,93,162,4,'#c83030');okirRow(P,15,177,92,'#e8c040','#2a8a4a');
    /* panolong wing beams */
    for(const s of[-1,1]){for(let k=0;k<30;k++){const x=96+s*(84+k),y=110-Math.round(k*k*.06)-k*.5;P(x,y,2,6,RMO);P(x,y+1,2,4,k%6<3?'#e8c040':'#c83030')}H.ell(96+s*114,100,4,4,'#2a8a4a')}
    P(94,0,4,10,RMO);P(95,1,2,8,'#e8c040');H.ell(96,2,5,4,'#c83030')}));
  /* stilt house over the lake (128 x 136) */
  RXS.stilt=rmCv(128,136,(H,P)=>{for(let k=0;k<5;k++){const x=16+k*24;P(x-1,92,6,44,RMO);P(x,93,4,42,'#6a4422')}P(6,86,116,8,RMO);P(7,87,114,6,'#a87040');
    P(14,52,100,36,RMO);for(let y=53;y<87;y++)H.shadeRow(15,113,y,['#e0c090','#c8a070','#9a7448']);for(let x=16;x<112;x+=6)P(x,53,1,34,'rgba(0,0,0,.12)');H.arch(64,87,18,26,'#3a2418',null);H.win(34,68,5,'#ffe8a0','#8a5a30');H.win(94,68,5,'#ffe8a0','#8a5a30');
    for(let y=14;y<54;y++){const w=Math.round(14+(y-14)*1.3);P(64-w-1,y,2*w+2,1,RMO);for(let x=64-w;x<64+w;x++)P(x,y,1,1,(x+y)%6<1?'#5a6a2a':x<64?'#9aa84a':'#7a8a3a')}P(10,50,108,4,RMO);P(11,51,106,2,'#c83030')});
  /* brass and malong stalls (96 x 88) */
  RXS.stall=[0,1].map(v=>rmCv(96,88,(H,P)=>{for(const x of[6,84]){P(x-1,14,7,72,RMO);P(x,15,5,70,'#8a5a30')}P(0,2,96,17,RMO);const C=[['#c83030','#e8c040','#2a8a4a'],['#7a3aa8','#e8c040','#c83030']][v];for(let x=1;x<95;x++)for(let y=3;y<18;y++)P(x,y,1,1,C[Math.floor(x/8)%3]);for(let x=4;x<92;x+=8)P(x,17,4,3,'#2a1a10');
    P(4,62,88,24,RMO);P(5,63,86,22,'#7a4e2a');P(5,63,86,3,'#a87040');
    if(v){for(let k=0;k<5;k++){const x=10+k*16;P(x,28,12,34,RMO);for(let y=29;y<61;y++)P(x+1,y,10,1,['#c83030','#e8c040','#2a8a4a','#7a3aa8'][(k+(y>>2))%4])}}else{for(let k=0;k<5;k++){const x=16+k*16;H.ell(x,54,6,7,RMO);H.ell(x,54,5,6,'#e8b040');P(x-2,49,2,4,'#fff0a0');P(x-1,44,2,5,'#c89020')}}}));
  /* sarimanok on a tall pole (48 x 140) and the golden nest (224 x 128) */
  RXS.pole=rmCv(48,140,(H,P)=>{P(20,40,8,98,RMO);for(let y=41;y<138;y++)P(21,y,6,1,(y>>3)%2?'#c83030':'#e8c040');P(12,132,24,6,RMO);P(13,133,22,4,'#8a6a3a');
    H.ell(24,26,14,10,RMO);H.ell(24,26,13,9,'#f4f0e8');for(let k=0;k<5;k++)P(8+k*2,18+k*3,8,3,['#c83030','#e8c040','#2a8a4a','#3a6ad8','#c83030'][k]);H.ell(34,16,5,5,'#f4f0e8');P(38,16,5,2,'#e8b020');P(32,8,4,6,'#c83030');P(34,14,1,1,RMO)});
  RXS.nest=rmCv(224,128,(H,P)=>{H.ell(112,84,108,40,RMO);for(let dy=-39;dy<=39;dy++){const w=Math.round(107*Math.sqrt(Math.max(0,1-dy*dy/1521)));for(let dx=-w;dx<w;dx++){const q=mfh(dx>>1,dy,611),ring=Math.abs(Math.hypot(dx/107,dy/39)-.78)<.16;P(112+dx,84+dy,1,1,ring?(q<.3?'#ffd860':q<.6?'#e8a030':'#b07020'):['#c83030','#e8c040','#2a8a4a'][(dx+200>>4)%3])}}
    for(let k=0;k<24;k++){const a=k/24*6.283;P(112+Math.cos(a)*94,82+Math.sin(a)*33,8,3,'#8a5a20')}for(const x of[94,130]){H.ell(x,76,13,16,RMO);H.ell(x,76,12,15,'#ffe8a0');P(x-4,67,4,4,'#ffffff')}})}

/* ---------- props per realm ---------- */
const RM_TABLET=rmCv(28,36,(H,P)=>{P(2,30,24,5,RMO);P(3,31,22,3,'#6a6478');H.box(5,4,18,27,['#c8c4d8','#9a96b0','#6a6684']);P(5,2,18,4,RMO);P(6,3,16,2,'#d8d4e8');for(let y=9;y<27;y+=4)P(8,y,12,1,'#5a5670');P(8,7,6,1,'#5a5670')});
RM_PROPS.common={tablet:{img:RM_TABLET,w:14,h:18,ox:1,by:1,foot:[0,0,0,0]},palm:v=>{beachSprites();return{img:()=>PALMS[v%PALMS.length],w:40,h:60,ox:-12,by:1,foot:[0,0,0,0]}}};
RM_PROPS.moon={
  house:v=>({img:()=>MOON_SP.house[v%3],w:64,h:62,by:4,foot:[0,2,3,3],light:[[16,46,22,'200,230,255',.35],[48,46,22,'200,230,255',.35]],hole:[[32,40,46,.7]]}),
  palace:{img:()=>MOON_SP.palace,w:144,h:120,by:7,foot:[0,4,8,6],light:[[72,60,70,'230,236,255',.3]],hole:[[72,70,120,.85]]},
  stall:v=>({img:()=>MOON_SP.stall[v%2],w:48,h:44,ox:-24,by:1,dy:-2,foot:[-1,0,1,0],light:[[0,-10,26,'200,220,255',.3]],hole:[[0,-6,40,.6]]}),
  lamp:{img:()=>MOON_SP.lamp,w:12,h:32,ox:2,by:1,foot:[0,0,0,0],light:[[8,-12,30,'190,225,255',.42]],hole:[[8,-10,54,.8]]},
  tree:v=>({img:()=>MOON_SP.tree[v%3],w:32,h:44,ox:-8,by:1,foot:[0,0,0,0],light:[[8,-18,22,v%3===1?'120,220,255':'220,220,255',.22]],hole:[[8,-16,30,.45]]}),
  rock:v=>({img:()=>MOON_SP.rock[v%3],w:24,h:20,ox:-4,by:1,foot:[0,0,0,0]}),
  flower:v=>({img:()=>MOON_SP.flower[v%2],w:20,h:12,ox:-2,by:1,light:[[8,-4,12,'190,240,255',.3]],hole:[[8,-4,16,.5]]}),
  burrow:{img:()=>MOON_SP.burrow,w:48,h:36,ox:-8,by:2,foot:[0,1,1,1],light:[[28,-10,14,'255,210,140',.35]],hole:[[16,-4,30,.6]]},
  observatory:{img:()=>MOON_SP.observatory,w:80,h:110,by:6,foot:[1,3,3,5],light:[[40,40,30,'200,230,255',.3],[26,22,14,'200,240,255',.35],[54,22,14,'200,240,255',.35]],hole:[[40,30,70,.8]]},
  ped:v=>({img:()=>MOON_SP.ped[v%2],w:20,h:28,ox:-2,by:1,foot:[0,0,0,0],light:v%2?[[8,-22,24,'230,240,255',.6]]:[],hole:[[8,-16,26,.6]]}),
  bakhead:{img:()=>MOON_SP.bakhead,w:96,h:72,by:4,foot:[0,1,5,2],light:[[25,-33,14,'255,220,120',.6],[71,-33,14,'255,220,120',.6]],hole:[[48,-20,70,.7]]},
  gate:{img:()=>MOON_SP.gate,w:56,h:60,by:2,foot:[0,1,0,1],light:[[28,-40,40,'230,240,255',.35]],hole:[[28,-30,60,.8]]},
  earth:{img:()=>MOON_SP.earth,w:80,h:80,by:5,dy:-9999}};
/* the other realms reuse their own sprites, plus the new landmarks above */
RM_PROPS.sky={house:v=>({img:()=>skySprites().house[v%3],w:64,h:62,by:4,foot:[0,2,3,3]}),temple:{img:()=>skySprites().temple,w:160,h:120,by:6,foot:[0,3,9,5]},
  mill:{img:()=>skySprites().mill,w:32,h:84,ox:-8,by:1,foot:[0,0,0,0]},tree:{img:()=>skySprites().tree,w:32,h:44,ox:-8,by:1,foot:[0,0,0,0]},
  stall:{img:()=>skySprites().stall,w:48,h:44,ox:-24,by:1,foot:[-1,0,1,0]},lamp:{img:()=>skySprites().lamp,w:12,h:32,ox:2,by:1,foot:[0,0,0,0]},
  boat:{img:()=>(rmSkyNew(),RXS.boat),w:80,h:48,by:3,foot:[0,1,4,2]},spire:{img:()=>(rmSkyNew(),RXS.spire),w:48,h:100,by:6,foot:[0,4,2,5],light:[[24,-90,26,'255,240,160',.5]]},
  nest:{img:()=>(rmSkyNew(),RXS.nest),w:112,h:64,by:4,foot:[0,1,6,3]},ped:{img:()=>skySprites().ped,w:32,h:22,ox:-8,by:1,foot:[0,0,0,0]}};
RM_PROPS.cave={house:v=>({img:()=>ilmSprites().house[v%5],w:64,h:v%5>=3?70:62,by:4,foot:[0,2,3,3],light:[[16,40,18,'255,200,120',.4],[48,40,18,'255,200,120',.4]],hole:[[32,34,44,.6]]}),
  hall:{img:()=>ilmSprites().hall,w:144,h:112,by:7,foot:[0,3,8,6],hole:[[72,70,90,.7]],light:[[72,60,50,'120,220,255',.3]]},
  stall:{img:()=>ilmSprites().stall,w:48,h:44,ox:-24,by:1,foot:[-1,0,1,0],hole:[[0,-6,40,.6]],light:[[0,-12,24,'255,210,140',.35]]},
  lamp:{img:()=>ilmSprites().lamp,w:12,h:32,ox:2,by:1,foot:[0,0,0,0],light:[[8,-14,26,'120,220,255',.45]],hole:[[8,-12,52,.8]]},
  shroom:v=>({img:()=>ilmSprites().tree[v%2],w:32,h:44,ox:-8,by:1,foot:[0,0,0,0],light:[[8,-26,24,v%2?'200,150,255':'120,230,240',.35]],hole:[[8,-22,34,.6]]}),
  crys:v=>({img:()=>ilmSprites().crys[v%2],w:24,h:26,ox:-4,by:1,foot:[0,0,0,0],light:[[8,-10,18,'140,220,255',.4]],hole:[[8,-8,26,.6]]}),
  mon:{img:()=>ilmSprites().mon,w:48,h:72,ox:-16,by:1,foot:[-1,0,1,0],light:[[8,-50,34,'140,220,255',.45]],hole:[[8,-40,60,.8]]},
  cart:{img:()=>ilmSprites().cart,w:22,h:17,ox:-3,by:1,foot:[0,0,0,0]},
  vent:{img:()=>(rmIlmNew(),RXS.vent),w:32,h:24,ox:-8,by:1,foot:[0,0,0,0],light:[[8,-6,30,'255,140,60',.55]],hole:[[8,-6,40,.8]]},
  heart:{img:()=>(rmIlmNew(),RXS.heart),w:128,h:96,by:5,foot:[2,2,5,4],light:[[64,-32,60,'120,255,180',.5]],hole:[[64,-30,110,.9]]},
  scaffold:{img:()=>(rmIlmNew(),RXS.scaffold),w:48,h:56,by:3,foot:[0,2,2,2],hole:[[24,-20,30,.5]]}};
RM_PROPS.sea={house:v=>({img:()=>katSprites().house[v%3],w:64,h:62,by:4,foot:[0,2,3,3],hole:[[32,34,44,.6]],light:[[16,40,16,'230,240,255',.3],[48,40,16,'230,240,255',.3]]}),
  shrine:{img:()=>katSprites().shrine,w:80,h:64,ox:-40,by:1,foot:[-2,-1,2,0],hole:[[0,-24,70,.8]]},stall:{img:()=>katSprites().stall,w:48,h:44,ox:-24,by:1,foot:[-1,0,1,0],hole:[[0,-6,40,.6]]},
  lamp:{img:()=>katSprites().lamp,w:12,h:32,ox:2,by:1,foot:[0,0,0,0],light:[[8,-14,26,'200,240,255',.42]],hole:[[8,-12,52,.8]]},
  coral:v=>({img:()=>deepSprites().coral[v%3],w:28,h:26,ox:-6,by:1,foot:[0,0,0,0],hole:[[8,-8,20,.35]]}),clam:{img:()=>deepSprites().clam,w:30,h:22,ox:-7,by:1,foot:[0,0,0,0]},
  chest:{img:()=>deepSprites().chest,w:18,h:15,ox:-1,by:1},anchor:{img:()=>deepSprites().anchor,w:18,h:25,ox:-1,by:1,foot:[0,0,0,0]},galleon:{img:()=>deepSprites().galleon,w:160,h:105,by:6,foot:[1,3,8,5]},
  crys:v=>({img:()=>ilmSprites().crys[v%2],w:24,h:26,ox:-4,by:1,foot:[0,0,0,0],light:[[8,-10,18,'140,220,255',.4]],hole:[[8,-8,26,.6]]}),
  kelp:{img:()=>katSprites().tree,w:24,h:20,ox:-4,by:1},
  palace:{img:()=>(rmKatNew(),RXS.palace),w:144,h:120,by:7,foot:[0,4,8,6],light:[[72,40,70,'255,220,240',.3]],hole:[[72,60,120,.9]]},
  column:v=>({img:()=>(rmKatNew(),RXS.column[v%2]),w:20,h:36,ox:-2,by:1,foot:[0,0,0,0]})};
RM_PROPS.bir={house:v=>({img:()=>(seaSprites(),BIR_HOUSE[v%3]),w:64,h:56,by:4,foot:[0,2,3,3]}),stallb:{img:()=>(seaSprites(),BIR_STALL),w:44,h:42,ox:-22,by:1,foot:[-1,0,1,0]},
  torogan:v=>({img:()=>(rmBirNew(),RXS.torogan[v%2]),w:96,h:84,by:5,foot:[0,2,5,4],light:[[48,40,30,'255,220,140',.3]]}),
  stilt:{img:()=>(rmBirNew(),RXS.stilt),w:64,h:68,by:4,foot:[0,2,3,3]},
  stall:v=>({img:()=>(rmBirNew(),RXS.stall[v%2]),w:48,h:44,ox:-24,by:1,foot:[-1,0,1,0]}),
  pole:{img:()=>(rmBirNew(),RXS.pole),w:24,h:70,ox:-4,by:1,foot:[0,0,0,0]},nest:{img:()=>(rmBirNew(),RXS.nest),w:112,h:64,by:4,foot:[0,1,6,3]},
  lamp:{img:()=>skySprites().lamp,w:12,h:32,ox:2,by:1,foot:[0,0,0,0]},ped:{img:()=>(seaSprites(),BIR_PED),w:32,h:20,ox:-8,by:1,foot:[0,0,0,0]}};

/* ---------- ground themes: painted once per map, pixel by pixel ---------- */
function rmFaceStd(ax,ay,fd,ft,n,b,C){const u=Math.min(1,fd/Math.max(1,ft)),band=Math.floor((ay+mvn(ax,0,16,C.sd)*12)/7)%3;let c=rmMix(C.f[band],C.f[(band+1)%3],mvn(ax,ay,5,C.sd+1)*.4);
  c=rmMix(c,[0,0,0],u*.32);const vert=mvn(ax*.6,ay*.08,6,C.sd+2);if(vert>.68)c=rmMix(c,[0,0,0],.25);if(vert<.2)c=rmMix(c,[255,255,255],.08);
  if(fd<3)c=rmMix(c,C.lip,.75);else if(fd<6)c=rmMix(c,C.lip,.25);if(u>.9)c=rmMix(c,[0,0,0],.3);
  if(C.acc&&mfh(ax>>1,ay>>1,C.sd+3)<C.accD)c=C.acc[(mfh(ax>>2,ay>>2,C.sd+4)*C.acc.length)|0];
  if(C.drip&&fd<14&&mvn(ax,0,3,C.sd+5)>.5+fd/30)c=rmMix(c,C.drip,.85);
  const d=(b-.5)*5;return[c[0]+d+(n-.5)*10,c[1]+d+(n-.5)*10,c[2]+d+(n-.5)*10]}
function rmStairs(ax,ay,b,C){const ly=ay&7;let c=ly<2?C[2]:ly<3?C[0]:C[1];const d=(b-.5)*5;return[c[0]+d,c[1]+d,c[2]+d]}
function rmLiquid(ctx2,ax,ay,b,A,B,C2,edge,seed){const sd=rmShoreD(ctx2,ax,ay,K_LIQ);const u=Math.min(1,(sd-3)/28+(mvn(ax,ay,40,seed)-.5)*.25);let c=rmLerp3(A,B,C2,u);if(sd<=3)c=edge;else if(sd<=6&&mvn(ax,ay,6,seed+1)>.55)c=rmMix(c,edge,.5);
  const cw=mvn(ax,ay,22,seed+2)*.6+mvn(ax,ay,9,seed+3)*.4;if(Math.abs(cw-.5)<.016)c=rmMix(c,[255,255,255],.18);const d=(b-.5)*5;return[c[0]+d,c[1]+d,c[2]+d]}
function rmBridgePx(ax,ay,b,ctx2,C){const{KP,W}=ctx2,tx=ax>>5,ty=ay>>5,R=ctx2.R,nb=(x,y)=>x>=0&&y>=0&&x<R.w&&y<R.h&&(R.K[y*R.w+x]===K_BRIDGE||R.K[y*R.w+x]!==K_VOID&&R.K[y*R.w+x]!==K_LIQ);
  const lx=ax&31,ly=ay&31,ns=nb(tx,ty-1)&&nb(tx,ty+1)&&!(nb(tx-1,ty)&&nb(tx+1,ty));let c;
  if(ns){c=(lx%8===0)?C[2]:hr(lx>>3,ty,77)<.5?C[0]:C[1];if(!nb(tx-1,ty)&&lx<3)c=C[3];if(!nb(tx+1,ty)&&lx>28)c=C[3]}else{c=(ly%8===0)?C[2]:hr(ly>>3,tx,78)<.5?C[0]:C[1];if(!nb(tx,ty-1)&&ly<3)c=C[3];if(!nb(tx,ty+1)&&ly>28)c=C[3]}
  const d=(b-.5)*6;return[c[0]+d,c[1]+d,c[2]+d]}
function rmGrass(ax,ay,n,b,P,sd){let c=P[Math.min(2,Math.floor(n*2.6+b*.8))].slice();const pa=mvn(ax,ay,26,sd);if(pa>.62)c=rmMix(c,P[3],.35);if(pa<.3)c=rmMix(c,[0,0,0],.12);
  const t=mfh(ax,ay,sd+1);if(t<.05&&mvn(ax,ay,3,sd+2)>.45){c=rmMix(c,[255,255,255],.22)}if(t>.985)c=rmMix(c,[0,0,0],.25);return c}

const RM_THEME={};
/* MOON */
RM_THEME.moon={sprites:moonSprites,outdoor:0,dark:.42,darkC:'10,10,42',by:'🦌 Lunar Kirin',tagC:'rgba(60,60,140,.9)',spotC:'200,230,255',shimmer:'230,245,255',fallC:'225,240,255',lip:[238,240,255],
  void(ax,ay,n,b){const neb=mvn(ax,ay,90,61),neb2=mvn(ax+300,ay,60,62);let c=[10+neb*16,10+neb2*8,32+neb*30];if(neb2>.62)c=rmMix(c,[60,40,110],.35*(neb2-.62)/.38);const s=mfh(ax,ay,63);if(s<.0035)c=s<.0008?[255,255,255]:[170,190,255];if(s<.00025){c=[255,255,240]}return c},
  ground(ax,ay,n,b){const P=[[132,138,166],[142,148,176],[152,158,186]];let c=P[Math.min(2,Math.floor(n*2.6+b*.8))].slice();const cs=40,cx=Math.floor(ax/cs),cy=Math.floor(ay/cs);
    {const gx=cx,gy=cy;if(mfh(gx,gy,64)<=.5){const px=(gx+.3+mfh(gx,gy,65)*.4)*cs,py=(gy+.3+mfh(gx,gy,66)*.4)*cs,r=4+mfh(gx,gy,67)*6,dx=(ax-px)/r,dy=(ay-py)/(r*.72),d=Math.hypot(dx,dy);
      if(d<1.25){if(d>1)c=rmMix(c,dx+dy<0?[184,190,214]:[104,108,136],.3);else c=rmMix(c,dx+dy<0?[108,112,140]:[168,174,200],(1-d)*.35+.1)}}}
    if(mfh(ax,ay,68)<.015)c=rmMix(c,[255,255,255],.25);if(mvn(ax,ay,6,69)>.8)c=rmMix(c,[96,100,130],.25);return c},
  ground2(ax,ay,n,b){let c=rmGrass(ax,ay,n,b,[[58,78,128],[66,90,142],[76,102,156],[110,150,200]],71);const f=mfh(ax>>1,ay>>1,72);if(f<.012)c=f<.004?[255,255,255]:[150,230,255];return c},
  path(ax,ay,n,b){return rmFlag(ax,ay,b,[[178,184,210],[166,172,200],[190,196,220],[90,100,160]],5401)},
  plaza(ax,ay,n,b,ctx2,wx,wy){const P=rmPlazaPx(ctx2.R,wx,wy);if(!P)return rmFlag(ax,ay,b,[[226,228,242],[214,218,236],[236,238,248],[150,160,210]],5402);const d=P.d,a=P.a;
    if(d>.9)return d<.92||d>.98?[230,200,110]:[60,74,170];if(d>.78)return(Math.floor((a+3.2)/(Math.PI/14))%2)?[236,238,250]:[200,206,236];
    for(let k=0;k<7;k++){const aa=k/7*6.283-1.57,mx=Math.cos(aa)*.6,my=Math.sin(aa)*.6,dx=(wx-P.p.x)/P.p.rx-mx,dy=(wy-P.p.y)/P.p.ry-my,dd=Math.hypot(dx,dy);if(dd<.085)return Math.hypot(dx-.03,dy+.02)<.07&&k?[60,74,170]:[250,250,255];if(dd<.1)return[230,200,110]}
    if(d<.22){const cx=(wx-P.p.x)/P.p.rx,cy=(wy-P.p.y)/P.p.ry;return Math.hypot(cx+.03,cy+.02)<.16&&Math.hypot(cx-.05,cy-.05)>.13?[240,204,90]:[44,56,140]}if(d<.26)return[230,200,110];
    const r=Math.floor(d*16);return rmFlag(ax,ay,b,r%2?[[234,236,248],[222,226,242],[242,244,252],[170,176,220]]:[[214,218,238],[206,210,234],[222,226,242],[160,166,212]],5403)},
  liquid(ax,ay,n,b,ctx2){return rmLiquid(ctx2,ax,ay,b,[170,230,255],[90,160,240],[40,70,170],[230,248,255],5404)},
  fall(ax,ay,fd,ft,n){const r=mfh(ax>>1,(ay/5)|0,5405);return r<.3?[240,250,255]:r<.65?[170,220,255]:[110,170,240]},
  bridge(ax,ay,n,b,ctx2){return rmBridgePx(ax,ay,b,ctx2,[[214,226,255],[196,212,250],[150,170,230],[250,252,255]])},
  stairs(ax,ay,n,b){return rmStairs(ax,ay,b,[[236,238,250],[196,200,222],[120,124,160]])},
  face(ax,ay,fd,ft,n,b,ctx2,sk){return rmFaceStd(ax,ay,fd,ft,n,b,{sd:5406,f:[[112,112,142],[96,96,126],[126,126,156]],lip:[236,238,252],acc:[[160,230,255],[220,200,255]],accD:.004})},
  air(R,t,cx,cy,vw,vh){const ts=t/1000;for(let i=0;i<30;i++){const x=cx+(hr(i,1,7501)*vw),y=cy+(hr(i,2,7501)*vh),a=.25+.25*Math.sin(ts*2+i*1.7);ctx.fillStyle=`rgba(220,235,255,${a.toFixed(2)})`;ctx.fillRect(x,y,1,1)}
    for(let i=0;i<14;i++){const x=cx+((hr(i,3,7502)*vw+ts*3)%vw),y=cy+((hr(i,4,7502)*vh-ts*2+vh*9)%vh);ctx.fillStyle='rgba(230,236,255,.35)';ctx.fillRect(x,y,1,1)}
    const met=WX.rain>.2?3:((ts/7|0)%3===0?1:0);for(let k=0;k<met;k++){const p=((ts*.45+k*.37)%1),sx=cx+vw*(.2+hr(Math.floor(ts*.45+k*.37),k,7503)*.7),sy=cy+vh*.05;const x=sx-p*90,y=sy+p*60;ctx.strokeStyle=`rgba(255,255,255,${(.8*(1-p)).toFixed(2)})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+14,y-9);ctx.stroke()}}};
/* SKY */
RM_THEME.sky={outdoor:1,dark:0,by:'🦅 Minokawa',tagC:'rgba(40,90,160,.9)',spotC:'255,250,210',shimmer:'255,255,255',fallC:'240,250,255',lip:[226,250,200],
  void(ax,ay,n,b){const c1=mvn(ax,ay,70,81),c2=mvn(ax+400,ay,30,82),cl=c1*.65+c2*.35;let c=[92+cl*40,146+cl*40,220+cl*20];if(cl>.55)c=rmMix(c,[244,248,255],Math.min(1,(cl-.55)*4));if(cl>.5&&cl<.56)c=rmMix(c,[180,200,240],.5);return c},
  ground(ax,ay,n,b){return rmGrass(ax,ay,n,b,[[96,176,82],[110,192,92],[126,206,104],[170,230,120]],83)},
  ground2(ax,ay,n,b){const q=mvn(ax,ay,8,84);let c=[232+q*16,240+q*12,250];if(mfh(ax,ay,85)<.01)c=[255,240,180];return c},
  path(ax,ay,n,b){return rmFlag(ax,ay,b,[[244,240,230],[232,228,216],[250,248,240],[200,170,100]],5501)},
  plaza(ax,ay,n,b,ctx2,wx,wy){const P=rmPlazaPx(ctx2.R,wx,wy);if(!P)return rmFlag(ax,ay,b,[[246,244,236],[236,232,222],[252,250,244],[210,180,110]],5502);const d=P.d,a=P.a;
    if(d>.9)return d<.92||d>.98?[220,180,80]:[60,110,200];if(d<.2)return[240,200,80];const ray=Math.abs(((a+6.283)%(Math.PI/4))-Math.PI/8)<(.5-d*.45)*.35;if(d<.62&&ray)return d<.58?[240,204,90]:[200,160,60];
    return rmFlag(ax,ay,b,Math.floor(d*10)%2?[[248,246,240],[238,236,228],[252,252,248],[214,190,130]]:[[236,232,222],[228,224,212],[244,240,232],[200,176,120]],5503)},
  liquid(ax,ay,n,b,ctx2){return rmLiquid(ctx2,ax,ay,b,[150,220,240],[80,170,220],[40,110,190],[230,250,255],5504)},
  fall(ax,ay){const r=mfh(ax>>1,(ay/5)|0,5505);return r<.3?[250,252,255]:r<.65?[190,226,250]:[140,196,240]},
  bridge(ax,ay,n,b,ctx2){return rmBridgePx(ax,ay,b,ctx2,[[250,250,255],[236,240,250],[200,210,230],[220,190,110]])},
  stairs(ax,ay,n,b){return rmStairs(ax,ay,b,[[250,248,240],[224,220,206],[150,140,120]])},
  face(ax,ay,fd,ft,n,b){return rmFaceStd(ax,ay,fd,ft,n,b,{sd:5506,f:[[150,122,172],[132,106,156],[166,140,188]],lip:[200,240,160],drip:[110,190,90],acc:[[255,240,170]],accD:.002})},
  air(R,t,cx,cy,vw,vh){const ts=t/1000;for(let i=0;i<6;i++){const x=cx+((hr(i,1,7601)*vw*1.4+ts*10*(1+i%3*.3))%(vw*1.4))-vw*.2,y=cy+hr(i,2,7601)*vh;drawRadial(x,y,22,'255,255,255',.12,0,.4)}
    for(let i=0;i<16;i++){const x=cx+hr(i,3,7602)*vw,y=cy+hr(i,4,7602)*vh,a=.2+.3*Math.sin(ts*3+i);ctx.fillStyle=`rgba(255,250,210,${a.toFixed(2)})`;ctx.fillRect(x,y,1,1)}}};
/* CAVE (Kailaliman) */
RM_THEME.cave={outdoor:0,dark:.55,darkC:'6,4,16',by:'🐐 Sigbin',tagC:'rgba(70,50,110,.9)',spotC:'150,240,255',shimmer:'200,250,255',fallC:'210,245,255',lip:[150,140,170],
  void(ax,ay,n,b){const m=mvn(ax,ay,30,91);return[6+m*10,4+m*8,14+m*16]},
  wallTop(ax,ay,n,b){const bl=mvn(ax,ay,16,92),cr=mvn(ax,ay,3,93)>.8?-6:0;let c=[30+bl*20+cr+n*8,24+bl*16+cr+n*7,40+bl*20+cr+n*8];if(mvn(ax,ay,3,94)>.93)c=hr(ax>>2,ay>>2,95)<.5?[70,150,190]:[120,90,170];return c},
  ground(ax,ay,n,b){const P0=[[96,88,108],[104,96,116],[88,80,100]];let c=P0[Math.min(2,Math.floor(n*2.6+b*.8))].slice();if(mvn(ax,ay,6,96)>.8)c=rmMix(c,[255,255,255],.06);if(Math.abs(mvn(ax,ay,14,97)-.5)<.012)c=rmMix(c,[0,0,0],.3);if(mfh(ax>>1,ay>>1,98)<.0025)c=[150,220,255];return c},
  ground2(ax,ay,n,b){let c=rmGrass(ax,ay,n,b,[[54,84,80],[62,96,90],[70,108,98],[90,150,130]],99);if(mfh(ax>>1,ay>>1,100)<.01)c=[120,240,200];return c},
  path(ax,ay,n,b){return rmFlag(ax,ay,b,[[78,74,96],[70,66,88],[86,82,104],[30,26,40]],5601)},
  plaza(ax,ay,n,b,ctx2,wx,wy){const P=rmPlazaPx(ctx2.R,wx,wy);if(P&&P.d>.88){if(P.d<.9||P.d>.975)return[200,160,80];return Math.floor((P.a+3.2)/(Math.PI/12))%2?[120,80,170]:[150,110,200]}
    const s=16,q=ay/(s*.866),r=Math.round(q),qx=ax/s-(r%2?.5:0),cx=Math.round(qx),dx=qx-cx,dy=q-r,e=Math.max(Math.abs(dx),Math.abs(dy)*1.15);if(e>.44)return[80,220,240];const v=hr(cx,r,5602);return v<.33?[52,46,66]:v<.66?[60,54,76]:[46,40,58]},
  liquid(ax,ay,n,b,ctx2){if(ctx2.R.liquid==='lava'){const sd=rmShoreD(ctx2,ax,ay,K_LIQ),f=mvn(ax,ay,14,5603),f2=mvn(ax,ay,5,5604),cr=Math.abs(f-.5);let c;
      if(cr<.03)c=cr<.012?[255,240,150]:[255,170,60];else{const k=Math.min(1,(cr-.03)*5);c=rmMix([240,110,40],rmMix([120,36,20],[70,22,16],f2),k)}
      if(sd<=4)c=[255,200,90];else if(sd<=8)c=rmMix(c,[255,150,60],.6);if(sd<=2)c=[60,30,26];if(mfh(ax,ay,5609)<.003)c=[255,250,200];return c}
    return rmLiquid(ctx2,ax,ay,b,[78,176,184],[34,112,148],[16,58,96],[150,226,232],5605)},
  fall(ax,ay,fd,ft,n,b,ctx2){const r=mfh(ax>>1,(ay/5)|0,5606);if(ctx2.R.liquid==='lava')return r<.3?[255,240,160]:r<.65?[255,150,60]:[200,70,30];return r<.25?[232,250,255]:r<.6?[154,216,240]:[106,184,224]},
  bridge(ax,ay,n,b,ctx2){return rmBridgePx(ax,ay,b,ctx2,[[128,88,56],[112,76,48],[70,46,30],[50,32,22]])},
  stairs(ax,ay,n,b){return rmStairs(ax,ay,b,[[124,118,140],[96,90,112],[44,40,58]])},
  face(ax,ay,fd,ft,n,b){return rmFaceStd(ax,ay,fd,ft,n,b,{sd:5607,f:[[88,76,108],[78,66,98],[98,86,118]],lip:[140,130,162],acc:[[110,230,255],[200,150,255]],accD:.006})},
  air(R,t,cx,cy,vw,vh){const ts=t/1000;for(let i=0;i<26;i++){const x=cx+((hr(i,1,7701)*vw+Math.sin(ts*.5+i)*8)%vw),y=cy+((hr(i,2,7701)*vh-ts*5*(1+i%3)+vh*9)%vh);ctx.fillStyle=R.liquid==='lava'?`rgba(255,${150+(i%3)*30},80,.5)`:i%2?'rgba(140,240,220,.45)':'rgba(200,170,255,.4)';ctx.fillRect(x,y,1,1)}}};
/* SEA (Kaharian ng Kataw) */
RM_THEME.sea={outdoor:0,dark:.34,darkC:'4,18,44',by:'🦎 Abyssal Axolotl',tagC:'rgba(30,110,130,.9)',spotC:'200,250,255',shimmer:'210,250,255',fallC:'220,250,255',lip:[226,214,190],
  void(ax,ay,n,b){const m=mvn(ax,ay,60,111),m2=mvn(ax,ay,14,112);let c=[4+m*8,18+m*20,44+m*30];if(mfh(ax,ay,113)<.002)c=[120,220,255];if(m2>.7)c=rmMix(c,[10,40,80],.3);return c},
  ground(ax,ay,n,b){const P=[[186,170,132],[196,180,142],[206,192,156]];let c=P[Math.min(2,Math.floor(n*2.6+b*.8))].slice();const rp=Math.sin(ax*.22+mvn(ax,ay,30,114)*9+ay*.06);if(rp>.82)c=rmMix(c,[236,226,200],.3);if(rp<-.86)c=rmMix(c,[140,124,96],.25);
    const s=mfh(ax>>1,ay>>1,115);if(s<.004)c=s<.0015?[255,200,210]:[240,236,226];return c},
  ground2(ax,ay,n,b){let c=rmGrass(ax,ay,n,b,[[52,110,96],[60,124,104],[70,138,112],[110,170,120]],116);return c},
  path(ax,ay,n,b){return rmFlag(ax,ay,b,[[226,206,206],[214,192,196],[236,220,220],[150,120,130]],5701)},
  plaza(ax,ay,n,b,ctx2,wx,wy){const P=rmPlazaPx(ctx2.R,wx,wy);if(!P)return rmFlag(ax,ay,b,[[236,226,232],[226,214,224],[244,236,240],[170,150,170]],5702);const d=P.d,a=P.a;if(d>.9)return d<.92||d>.98?[230,200,120]:[60,140,170];
    const sp=(a+d*9+6.283)%(6.283/6);if(d<.7&&sp<.25)return[250,230,240];const sh=.5+.5*Math.sin(d*40+a*3);return rmMix([220,236,246],[246,220,236],sh)},
  liquid(ax,ay,n,b,ctx2){return rmLiquid(ctx2,ax,ay,b,[40,120,140],[20,70,110],[8,30,70],[120,220,230],5703)},
  fall(ax,ay){const r=mfh(ax>>1,(ay/4)|0,5704);return r<.3?[236,226,200]:r<.65?[214,200,170]:[190,176,146]},
  bridge(ax,ay,n,b,ctx2){return rmBridgePx(ax,ay,b,ctx2,[[150,110,80],[132,96,70],[90,64,46],[230,200,120]])},
  stairs(ax,ay,n,b){return rmStairs(ax,ay,b,[[236,222,222],[200,182,186],[110,90,100]])},
  face(ax,ay,fd,ft,n,b){return rmFaceStd(ax,ay,fd,ft,n,b,{sd:5705,f:[[128,100,116],[112,88,104],[142,112,128]],lip:[230,216,190],acc:[[255,120,150],[255,170,90],[90,220,170],[160,120,255]],accD:.02})},
  air(R,t,cx,cy,vw,vh){const ts=t/1000;ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<8;i++){const x=cx+((hr(i,1,7801)*vw+ts*6)%vw),y=cy+((hr(i,2,7801)*vh+Math.sin(ts*.7+i)*12+vh)%vh);drawRadial(x,y,30,'120,200,230',.06+.03*Math.sin(ts+i),0,.5)}ctx.restore();
    for(let i=0;i<22;i++){const x=cx+((hr(i,3,7802)*vw+Math.sin(ts+i)*4)%vw),y=cy+((hr(i,4,7802)*vh-ts*14*(1+i%3*.4)+vh*9)%vh);ctx.strokeStyle='rgba(220,250,255,.5)';ctx.lineWidth=.5;ctx.beginPath();ctx.arc(x,y,.8+(i%3)*.5,0,6.283);ctx.stroke()}
    ctx.fillStyle='rgba(20,90,140,.12)';ctx.fillRect(cx,cy,vw,vh)}};
/* BIRINGAN */
RM_THEME.bir={outdoor:1,dark:0,by:'🐓 Sarimanok',tagC:'rgba(150,40,40,.9)',spotC:'255,240,180',shimmer:'240,255,255',fallC:'240,252,255',lip:[200,230,140],
  void(ax,ay,n,b){const w=mvn(ax,ay,40,121),w2=Math.sin(ax*.05+ay*.11+mvn(ax,ay,60,122)*8);let c=[30+w*20,110+w*30,150+w*30];if(w2>.92)c=rmMix(c,[220,245,250],.5);if(mfh(ax,ay,123)<.002)c=[240,255,255];return c},
  ground(ax,ay,n,b){return rmGrass(ax,ay,n,b,[[66,140,60],[78,154,68],[92,168,76],[140,200,90]],124)},
  ground2(ax,ay,n,b){const P=[[226,206,160],[234,216,172],[242,226,184]];let c=P[Math.min(2,Math.floor(n*2.6+b*.8))].slice();if(mfh(ax,ay,125)<.006)c=[255,250,236];return c},
  path(ax,ay,n,b){return rmFlag(ax,ay,b,[[196,160,120],[184,148,110],[206,172,132],[120,90,60]],5801)},
  plaza(ax,ay,n,b,ctx2,wx,wy){const P=rmPlazaPx(ctx2.R,wx,wy);if(!P)return rmFlag(ax,ay,b,[[214,196,170],[204,186,160],[222,206,180],[150,120,90]],5802);const d=P.d,a=P.a;
    if(d>.9)return d<.92||d>.98?[230,190,60]:Math.floor((a+3.2)/(Math.PI/16))%3===0?[200,48,40]:Math.floor((a+3.2)/(Math.PI/16))%3===1?[232,192,64]:[42,138,74];
    if(d<.18){const st=Math.abs(Math.cos(a*4))*(.18-d)>.02;return st?[232,192,64]:[200,48,40]}const wv=Math.sin(a*8+d*20);if(d>.5&&d<.6)return wv>0?[200,48,40]:[232,192,64];
    return rmFlag(ax,ay,b,[[222,206,182],[212,196,172],[230,216,194],[160,130,100]],5803)},
  liquid(ax,ay,n,b,ctx2){return rmLiquid(ctx2,ax,ay,b,[90,190,190],[40,140,170],[20,90,130],[220,240,230],5804)},
  fall(ax,ay){const r=mfh(ax>>1,(ay/5)|0,5805);return r<.3?[250,255,255]:r<.65?[180,230,240]:[120,190,220]},
  bridge(ax,ay,n,b,ctx2){return rmBridgePx(ax,ay,b,ctx2,[[168,116,64],[150,100,54],[96,62,34],[200,48,40]])},
  stairs(ax,ay,n,b){return rmStairs(ax,ay,b,[[214,190,150],[176,150,112],[96,74,50]])},
  face(ax,ay,fd,ft,n,b){return rmFaceStd(ax,ay,fd,ft,n,b,{sd:5806,f:[[150,104,70],[132,90,60],[166,120,84]],lip:[150,210,110],drip:[70,140,60],acc:[[90,70,50]],accD:.006})},
  air(R,t,cx,cy,vw,vh){const ts=t/1000,nk=nightK();for(let i=0;i<10;i++){const x=cx+((hr(i,1,7901)*vw+ts*8+Math.sin(ts*2+i)*10)%vw),y=cy+((hr(i,2,7901)*vh+Math.cos(ts*1.7+i)*8+vh)%vh);
    if(nk>.4){ctx.globalCompositeOperation='lighter';drawRadial(x,y,4,'255,240,140',.5*Math.max(0,Math.sin(ts*2+i)),0);ctx.globalCompositeOperation='source-over'}else{ctx.fillStyle=['#ff8a3a','#f0d040','#ffffff'][i%3];const f=Math.sin(ts*12+i)>0?2:1;ctx.fillRect(x-f,y,f,1);ctx.fillRect(x+1,y,f,1)}}}};

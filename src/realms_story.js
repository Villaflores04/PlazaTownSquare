/* =====================================================================
   POWERS (Mutya), FIELD PUZZLES and REALM STORIES
   Powers are used with the A button when you face something they work on.
   Puzzle progress is saved per player, so every player solves their own copy.
   ===================================================================== */
const POW={mind:['Basa-isip','🧠',0,'Read the thoughts of people and animals.'],grow:['Tubo','🌱',2,'Grow a sprout into a vine you can climb.'],grab:['Hila','🪝',1,'Pull something far away toward you.'],
  gust:['Ihip','🌬️',1,'Blow away leaves, sand and cloud.'],float:['Lutang','🪶',2,'Float across a gap from a wind spot.'],rain:['Ulan','💧',2,'Call rain: put out fires and fill dry basins.'],dig:['Hukay','⛏️',1,'Dig up what is buried in soft ground.'],
  push:['Tulak','🪨',1,'Push a crate from a distance.'],pound:['Bayo','🔨',2,'Hammer a tall pillar into the ground.'],blaze:['Sindi','🔥',2,'Light torches, burn thorns and melt ice.'],frost:['Lamig','❄️',2,'Freeze a puddle into an ice step.'],reveal:['Silip','👁️',3,'Reveal hidden bridges.']};
const hasPow=k=>k==='mind'||(isAdmin&&!window.__strictPow)||!!((wal().pow||{})[k]);
function givePow(k){const w=wal();w.pow=w.pow||{};if(w.pow[k])return;w.pow[k]=1;saveW();try{sfx('ann')}catch(e){}const P=POW[k];toast(`${P[1]} New power: ${P[0]}`,P[3]+' Face the right thing and press A.')}
const DIWA={v:10};const diwaMax=()=>10+2*Object.keys(wal().charm||{}).length;
function diwaUI(){let el=document.getElementById('diwa');const show=entered&&RM_IDS.has(me.scene);if(!el){el=document.createElement('div');el.id='diwa';el.style.cssText='position:fixed;right:16px;bottom:150px;width:92px;height:9px;border-radius:6px;background:rgba(20,20,40,.55);box-shadow:0 0 0 2px rgba(255,255,255,.7);z-index:5;pointer-events:none;overflow:hidden';el.innerHTML='<i style="display:block;height:100%;background:linear-gradient(90deg,#7ad8ff,#c8a0ff);width:100%"></i>';document.body.appendChild(el)}
  el.style.display=show?'block':'none';el.firstChild.style.width=(100*DIWA.v/diwaMax()).toFixed(0)+'%';el.title='Diwa '+DIWA.v+'/'+diwaMax()}
/* first time through a realm's story you play it alone; other players reappear once it is finished */
function soloHere(){if(!entered||!RM_IDS.has(me.scene))return false;const r=RM[me.scene].realm;return !!STORY[r]&&!stDoneR(r)}
function soloUI(){let el=document.getElementById('soloTag');const on=soloHere();if(!el){if(!on)return;el=document.createElement('div');el.id='soloTag';el.style.cssText='position:fixed;left:50%;top:12px;transform:translateX(-50%);padding:5px 12px;border-radius:14px;background:rgba(30,20,50,.72);color:#fff;font:600 12px system-ui,sans-serif;z-index:5;pointer-events:none;box-shadow:0 0 0 2px rgba(255,255,255,.5)';el.textContent='🔒 Story mode · solo';document.body.appendChild(el)}
  el.style.display=on?'block':'none';const k=on?me.scene:'';if(SOLO_WAS&&!on&&RM_IDS.has(me.scene)&&RM[me.scene].realm===SOLO_WAS)toast('🌏 The realm opens up','Other travelers appear around you again.');SOLO_WAS=on?RM[me.scene].realm:(RM_IDS.has(me.scene)?null:SOLO_WAS&&null)}
let SOLO_WAS=null;
setInterval(()=>{try{if(DIWA.v<diwaMax())DIWA.v=Math.min(diwaMax(),DIWA.v+1);diwaUI();soloUI()}catch(e){}},1500);
function usePow(k){const c=POW[k][2];if(DIWA.v<c){toast('Not enough Diwa','Your Diwa comes back by itself in a few seconds.');return false}DIWA.v-=c;diwaUI();return true}

/* ---------- puzzle pieces ---------- */
const PZ_POW={vine:'grow',puddle:'frost',leaves:'gust',sand:'gust',cloud:'gust',fire:'rain',basin:'rain',mound:'dig',crate:'push',pillar:'pound',thorn:'blaze',torch:'blaze',iceblock:'blaze',hidden:'reveal',wind:'float',grab:'grab'};
const PZ_VERB={vine:'Grow',puddle:'Freeze',leaves:'Blow',sand:'Blow',cloud:'Blow',fire:'Rain',basin:'Rain',mound:'Dig',crate:'Push',pillar:'Pound',thorn:'Burn',torch:'Light',iceblock:'Melt',hidden:'Reveal',wind:'Float',grab:'Pull'};
const pzKey=(R,p)=>R.id+':'+p.id;
const pzGet=(R,p)=>((wal().pz||{})[pzKey(R,p)]);
function pzSet(R,p,v){const w=wal();w.pz=w.pz||{};w.pz[pzKey(R,p)]=v;saveW()}
function rmPzInit(R){R.pzs=(R.pz||[]).map((a,i)=>{const t=a[0],p={t,id:t+i};
  if(t==='gate'){Object.assign(p,{g:a[1],x0:a[2],y0:a[3],x1:a[4],y1:a[5],need:a[6]||null,look:a[7]||'bars'});p.x=(p.x0+p.x1+1)/2;p.y=p.y1+1}
  else if(t==='basin'||t==='hidden'){Object.assign(p,{x0:a[1],y0:a[2],x1:a[3],y1:a[4],h:a[5]||0});p.x=(p.x0+p.x1+1)/2;p.y=(p.y0+p.y1+1)/2}
  else if(t==='wind')Object.assign(p,{x:a[1],y:a[2],tx:a[3],ty:a[4]});
  else if(t==='plate'||t==='torch')Object.assign(p,{x:a[1],y:a[2],g:a[3]});
  else if(t==='grab'||t==='mound')Object.assign(p,{x:a[1],y:a[2],fn:a[3],e:a[4]||'✨'});
  else Object.assign(p,{x:a[1],y:a[2]});return p});
  const s=R.s;R.b_map=s.map.slice();R.b_HG=R.HG.slice();R.b_ST=R.STLO.slice();R.b_FACE=R.FACE.slice()}
function rmGateOpen(R,g){const P=R.pzs.filter(p=>p.g===g.g);const plates=P.filter(p=>p.t==='plate'),torches=P.filter(p=>p.t==='torch');
  if(plates.length&&!plates.every(pl=>R.pzs.some(c=>c.t==='crate'&&rmCratePos(R,c).join()===[pl.x,pl.y].join())))return false;
  if(torches.length&&!torches.every(tc=>pzGet(R,tc)))return false;if(g.need&&!g.need())return false;return true}
function rmCratePos(R,c){const v=pzGet(R,c);return v?v.split(',').map(Number):[c.x,c.y]}
function rmClimb(R,x0,y){const W=R.w;const col=x=>{const yy=y-1;if(x<0||x>=W||!R.FACE[yy*W+x])return;let top=yy;while(top>0&&R.FACE[top*W+x])top--;const hi=R.HG[top*W+x],lo=R.HG[y*W+x];
  for(let q=top+1;q<=y-1;q++){const i=q*W+x;R.FACE[i]=0;R.STLO[i]=lo;R.HG[i]=hi;R.s.map[i]=1}};
  if(!R.FACE[(y-1)*W+x0])return;col(x0);const w=R.HG[y*W+x0];for(const nx of[x0+1,x0-1])if(R.FACE[(y-1)*W+nx]&&R.HG[y*W+nx]===w&&!SOLID.has(R.b_map[y*W+nx]))col(nx)}
function rmApplyPZ(R){if(!R.pzs)return;const s=R.s,W=R.w;s.map.set(R.b_map);R.HG.set(R.b_HG);R.STLO.set(R.b_ST);R.FACE.set(R.b_FACE);
  const solid=(x,y)=>{if(x>=0&&y>=0&&x<W&&y<R.h)s.map[y*W+x]=26};
  for(const p of R.pzs){const ok=pzGet(R,p);
    if(p.t==='vine'||p.t==='puddle'){if(ok)rmClimb(R,p.x,p.y)}
    else if(['leaves','sand','cloud','fire','thorn','iceblock','pillar'].includes(p.t)){if(!ok)solid(p.x,p.y)}
    else if(p.t==='crate'){const[x,y]=rmCratePos(R,p);solid(x,y)}
    else if(p.t==='torch')solid(p.x,p.y);
    else if(p.t==='basin'){for(let y=p.y0;y<=p.y1;y++)for(let x=p.x0;x<=p.x1;x++){if(ok){s.map[y*W+x]=1;R.FACE[y*W+x]=0}else solid(x,y)}}
    else if(p.t==='hidden'){if(ok)for(let y=p.y0;y<=p.y1;y++)for(let x=p.x0;x<=p.x1;x++){const i=y*W+x;s.map[i]=1;R.FACE[i]=0;R.HG[i]=p.h;R.STLO[i]=-1}}}
  for(const g of R.pzs)if(g.t==='gate'){g.open=rmGateOpen(R,g);if(!g.open)for(let y=g.y0;y<=g.y1;y++)for(let x=g.x0;x<=g.x1;x++)solid(x,y)}}
/* the thing in front of you that a power works on */
function rmPzTarget(R){if(!R.pzs)return null;const dx=[0,-1,1,0][me.d],dy=[1,0,0,-1][me.d];let best=null,bd=99;
  for(const p of R.pzs){const pw=PZ_POW[p.t];if(!pw)continue;if(p.t!=='crate'&&p.t!=='wind'&&pzGet(R,p))continue;if(p.t==='hidden'&&pzGet(R,p))continue;
    const px=(p.x0!=null?p.x:p.x+.5)*T,py=(p.y0!=null?p.y:p.y+.5)*T;let vx=px-me.x,vy=py-(me.y-4),d=Math.hypot(vx,vy);
    if(p.t==='hidden'||p.t==='basin'){const cx=Math.max(p.x0*T,Math.min((p.x1+1)*T,me.x)),cy=Math.max(p.y0*T,Math.min((p.y1+1)*T,me.y-4));vx=cx-me.x;vy=cy-(me.y-4);d=Math.hypot(vx,vy)}
    const range=p.t==='grab'?5*T:p.t==='wind'?.9*T:p.t==='crate'?2.6*T:(p.t==='hidden'||p.t==='basin')?2.2*T:2*T;if(d>range)continue;
    if(p.t!=='wind'&&d>6&&(vx*dx+vy*dy)/d<.55)continue;if(d<bd){bd=d;best=p}}
  if(!best)return null;const pw=PZ_POW[best.t],P=POW[pw];
  if(best.st!=null&&stStep(R.realm)<best.st)return{kind:'rm',label:'❔ Not yet',fn:()=>toast('Not yet','Something tells you to follow the story a little further first.')};
  if(!hasPow(pw))return{kind:'rm',label:'❔ '+({vine:'Sprout',puddle:'Puddle',leaves:'Leaves',sand:'Sand',cloud:'Cloud drift',fire:'Fire',basin:'Dry basin',mound:'Soft ground',crate:'Crate',pillar:'Pillar',thorn:'Thorns',torch:'Torch',iceblock:'Ice',hidden:'Strange air',wind:'Wind spot',grab:'Out of reach'}[best.t]),fn:()=>toast('A power could help here','Something about this place needs a power you do not have yet. Keep following the story.')};
  return{kind:'rm',label:P[1]+' '+PZ_VERB[best.t],fn:()=>rmPzUse(R,best)}}
function rmPzUse(R,p){const pw=PZ_POW[p.t];if(!usePow(pw))return;const fxAt=(x,y,c)=>{RMX.fx.push({x,y,c,t0:performance.now()})};
  if(p.t==='crate'){const dx=[0,-1,1,0][me.d],dy=[1,0,0,-1][me.d],[x,y]=rmCratePos(R,p),nx=x+dx,ny=y+dy,W=R.w,i=ny*W+nx;
    const free=nx>=0&&ny>=0&&nx<W&&ny<R.h&&(R.b_map[i]===0||R.b_map[i]===1)&&R.s.map[i]!==26&&!R.FACE[i]&&R.STLO[i]<0&&R.HG[i]===R.HG[y*W+x];
    if(!free){toast('It won’t budge','Something is in the way on the other side.');DIWA.v+=POW.push[2];return}
    pzSet(R,p,nx+','+ny);fxAt(nx*T+8,ny*T+8,'200,190,170');try{sfx('step')}catch(e){}rmApplyPZ(R);
    for(const g of R.pzs)if(g.t==='gate'&&g.open&&!g.wasOpen){g.wasOpen=1;toast('🚪 Something opened','You hear stone grinding somewhere nearby.');if(R.onOpen)R.onOpen(g)}return}
  if(p.t==='wind'){RMX.glide={t0:performance.now(),x0:me.x,y0:me.y,x1:p.tx*T+8,y1:p.ty*T+12};RMX.fly=1;fxAt(me.x,me.y,'255,255,255');return}
  pzSet(R,p,1);const C={vine:'120,220,90',puddle:'190,240,255',leaves:'150,220,120',sand:'240,220,170',cloud:'255,255,255',fire:'140,200,255',basin:'120,200,255',mound:'200,160,110',pillar:'230,220,200',thorn:'255,140,60',torch:'255,180,80',iceblock:'255,170,90',hidden:'220,200,255',grab:'255,230,140'}[p.t]||'255,255,255';
  fxAt((p.x0!=null?p.x:p.x+.5)*T,(p.y0!=null?p.y:p.y+.5)*T,C);try{sfx('ann')}catch(e){}rmApplyPZ(R);
  if(p.fn)p.fn();for(const g of R.pzs)if(g.t==='gate'&&g.open&&!g.wasOpen){g.wasOpen=1;toast('🚪 The way is open','The barrier gives way.');if(R.onOpen)R.onOpen(g)}}
/* drawing the pieces */
function rmDrawPz(t,R,p){const ts=t/1000,ok=pzGet(R,p),x=p.x*T,y=p.y*T;
  switch(p.t){
  case'vine':if(ok){let yy=p.y-1;while(yy>=0&&R.STLO[yy*R.w+p.x]>=0)yy--;const top=(yy+1)*T;for(let q=top;q<y+12;q+=3){ctx.fillStyle=(q/3)%2?'#3a8a3a':'#5ac85a';ctx.fillRect(x+6+Math.sin(q*.4)*2,q,3,3);if((q/3)%4===0){ctx.fillStyle='#7ae07a';ctx.fillRect(x+2+Math.sin(q*.4)*2,q,4,2);ctx.fillRect(x+10,q+1,4,2)}}}
    else{ctx.fillStyle='#2a5a2a';ctx.fillRect(x+7,y+6,2,8);ctx.fillStyle='#6ad86a';ctx.fillRect(x+4,y+5,4,3);ctx.fillRect(x+9,y+3,4,3);const a=.4+.3*Math.sin(ts*3);ctx.fillStyle=`rgba(160,255,140,${a.toFixed(2)})`;ctx.fillRect(x+7,y+1,2,2)}break;
  case'puddle':if(ok){ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(x+1,y+12,14,3);let yy=p.y-1;while(yy>=0&&R.STLO[yy*R.w+p.x]>=0)yy--;const top=(yy+1)*T-4;ctx.fillStyle='#bfefff';ctx.fillRect(x+2,top,12,y+14-top);ctx.fillStyle='#e8fbff';ctx.fillRect(x+3,top,3,y+14-top);ctx.fillStyle='#7ab8d8';ctx.fillRect(x+12,top,2,y+14-top);for(let q=top;q<y+14;q+=6){ctx.fillStyle='rgba(255,255,255,.6)';ctx.fillRect(x+2,q,12,1)}}
    else{ctx.fillStyle='rgba(120,190,230,.75)';ctx.beginPath();ctx.ellipse(x+8,y+10,7,3.5,0,0,6.283);ctx.fill();ctx.fillStyle='rgba(255,255,255,.6)';ctx.fillRect(x+4+Math.sin(ts*2)*2,y+9,3,1)}break;
  case'leaves':case'sand':case'cloud':if(!ok){const c=p.t==='leaves'?['#3a7a3a','#5ab04a','#8ad06a']:p.t==='sand'?['#b89a68','#d8bc88','#efd8a8']:['#c8d8f0','#e8f0ff','#ffffff'];for(let k=0;k<9;k++){const a=k*.7,r=3+(k%3)*2;ctx.fillStyle=c[k%3];ctx.beginPath();ctx.arc(x+8+Math.cos(a)*r,y+8+Math.sin(a)*r*.7-(k%2)*2,4,0,6.283);ctx.fill()}}break;
  case'fire':if(!ok){for(let k=0;k<5;k++){const h=8+Math.sin(ts*9+k*2)*3;ctx.fillStyle=k%2?'#ffb040':'#ff6a20';ctx.fillRect(x+3+k*2,y+14-h,3,h)}ctx.fillStyle='#fff0a0';ctx.fillRect(x+7,y+8,2,5)}else{ctx.fillStyle='#3a3030';ctx.fillRect(x+3,y+12,10,3)}break;
  case'thorn':if(!ok){ctx.strokeStyle='#5a3a4a';ctx.lineWidth=2;for(let k=0;k<4;k++){ctx.beginPath();ctx.moveTo(x+2+k*4,y+15);ctx.quadraticCurveTo(x+(k%2?14:2),y+6,x+4+k*3,y-2);ctx.stroke()}ctx.fillStyle='#c84a6a';for(let k=0;k<5;k++)ctx.fillRect(x+2+k*3,y+2+(k%3)*4,2,2)}break;
  case'iceblock':if(!ok){ctx.fillStyle='#9ad8f0';ctx.fillRect(x,y-6,16,20);ctx.fillStyle='#d8f4ff';ctx.fillRect(x+2,y-4,4,16);ctx.fillStyle='#6aa8c8';ctx.fillRect(x+13,y-6,3,20)}break;
  case'pillar':if(!ok){ctx.fillStyle='#4a4250';ctx.fillRect(x+1,y-18,14,32);ctx.fillStyle='#a8a0b4';ctx.fillRect(x+2,y-17,12,30);ctx.fillStyle='#d8d0e0';ctx.fillRect(x+2,y-17,3,30);ctx.fillStyle='#8a8296';ctx.fillRect(x+2,y-17,12,3)}else{ctx.fillStyle='#8a8296';ctx.fillRect(x+1,y+10,14,4);ctx.fillStyle='#a8a0b4';ctx.fillRect(x+2,y+10,12,2)}break;
  case'crate':{const[cx,cy]=rmCratePos(R,p),X=cx*T,Y=cy*T;ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(X+1,Y+13,15,3);ctx.fillStyle='#4a3020';ctx.fillRect(X,Y-4,16,18);ctx.fillStyle='#a8703a';ctx.fillRect(X+1,Y-3,14,16);ctx.fillStyle='#c8904a';ctx.fillRect(X+1,Y-3,14,2);ctx.fillStyle='#6a4422';ctx.fillRect(X+1,Y+4,14,1);ctx.fillRect(X+7,Y-3,1,16);break}
  case'plate':{const on=R.pzs.some(c=>c.t==='crate'&&rmCratePos(R,c).join()===[p.x,p.y].join());ctx.fillStyle='#3a3440';ctx.fillRect(x+1,y+2,14,12);ctx.fillStyle=on?'#ffd860':'#8a8296';ctx.fillRect(x+3,y+4,10,8);break}
  case'torch':ctx.fillStyle='#3a2a20';ctx.fillRect(x+6,y-6,4,20);ctx.fillStyle='#6a5040';ctx.fillRect(x+4,y-8,8,3);if(ok){for(let k=0;k<3;k++){ctx.fillStyle=k%2?'#ffb040':'#ff6a20';ctx.fillRect(x+5+k*2,y-14-Math.sin(ts*10+k)*2,2,6)}ctx.globalCompositeOperation='lighter';drawRadial(x+8,y-10,22,'255,170,80',.5,0);ctx.globalCompositeOperation='source-over'}break;
  case'gate':if(!p.open){for(let yy=p.y0;yy<=p.y1;yy++)for(let xx=p.x0;xx<=p.x1;xx++){const X=xx*T,Y=yy*T;if(p.look==='roots'){ctx.fillStyle='#5a3a24';for(let k=0;k<3;k++)ctx.fillRect(X+2+k*5,Y-8,3,24);ctx.fillStyle='#8a5a34';ctx.fillRect(X,Y+2,16,3)}
      else if(p.look==='coral'){ctx.fillStyle='#e86a8a';for(let k=0;k<4;k++)ctx.fillRect(X+1+k*4,Y-6+(k%2)*4,3,20);ctx.fillStyle='#ffb0c8';ctx.fillRect(X+1,Y-6,14,2)}
      else if(p.look==='light'){const a=.35+.15*Math.sin(ts*3);ctx.fillStyle=`rgba(200,220,255,${a})`;ctx.fillRect(X,Y-10,16,26)}
      else{ctx.fillStyle='#2a2430';ctx.fillRect(X,Y-10,16,3);for(let k=0;k<4;k++){ctx.fillStyle='#5a5468';ctx.fillRect(X+1+k*4,Y-10,2,26);ctx.fillStyle='#8a84a0';ctx.fillRect(X+1+k*4,Y-10,1,26)}}}}break;
  case'basin':for(let yy=p.y0;yy<=p.y1;yy++)for(let xx=p.x0;xx<=p.x1;xx++){const X=xx*T,Y=yy*T;if(ok){ctx.fillStyle='#3a8ab8';ctx.fillRect(X,Y,16,16);ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(X+((xx*5)%10),Y+6+Math.sin(ts*2+xx)*2,5,1)}else{ctx.fillStyle='#5a4a3a';ctx.fillRect(X,Y,16,16);ctx.fillStyle='#4a3a2a';ctx.fillRect(X+((xx*7+yy*3)%12),Y+((xx*5)%10),4,1)}}
    if(ok){const horiz=p.x1-p.x0>=p.y1-p.y0;for(let yy=p.y0;yy<=p.y1;yy++)for(let xx=p.x0;xx<=p.x1;xx++){const X=xx*T,Y=yy*T+Math.sin(ts*1.5+xx+yy)*1;ctx.fillStyle='#7a5030';if(horiz)ctx.fillRect(X,Y+4,16,8);else ctx.fillRect(X+4,Y,8,16);ctx.fillStyle='#a8703a';if(horiz)ctx.fillRect(X,Y+4,16,2);else ctx.fillRect(X+4,Y,2,16)}}break;
  case'hidden':if(ok){for(let yy=p.y0;yy<=p.y1;yy++)for(let xx=p.x0;xx<=p.x1;xx++){const X=xx*T,Y=yy*T,a=.55+.15*Math.sin(ts*2+xx*.6);ctx.fillStyle=`rgba(200,210,255,${a.toFixed(2)})`;ctx.fillRect(X,Y,16,16);ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(X,Y,16,1)}}
    else{for(let k=0;k<4;k++){const a=(ts*.5+k*.25)%1;ctx.fillStyle=`rgba(220,210,255,${(.4*(1-a)).toFixed(2)})`;ctx.fillRect((p.x0+((k*3)%(p.x1-p.x0+1)))*T+6,(p.y0+.5)*T-a*10,2,2)}}break;
  case'wind':{for(let k=0;k<3;k++){const a=(ts*.8+k/3)%1;ctx.strokeStyle=`rgba(255,255,255,${(.7*(1-a)).toFixed(2)})`;ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(x+8,y+10,4+a*6,1.5+a*2,0,0,6.283);ctx.stroke()}ctx.fillStyle='rgba(230,250,255,.8)';ctx.fillRect(x+7,y+7-Math.sin(ts*4)*2,2,2);break}
  case'grab':case'mound':if(!ok){if(p.t==='mound'){ctx.fillStyle='#8a6a4a';ctx.beginPath();ctx.ellipse(x+8,y+12,7,3.5,0,0,6.283);ctx.fill();ctx.fillStyle='#a8845a';ctx.fillRect(x+4,y+9,5,2);if(Math.sin(ts*3)>.6){ctx.fillStyle='#fff6c0';ctx.fillRect(x+10,y+8,2,2)}}
      else{ctx.font='9px sans-serif';ctx.textAlign='center';ctx.fillText(p.e,x+8,y+12+Math.sin(ts*2)*1.5);ctx.textAlign='left';ctx.globalCompositeOperation='lighter';drawRadial(x+8,y+8,12,'255,230,150',.35,0);ctx.globalCompositeOperation='source-over'}}break}}
function rmPzEnts(t,R){if(!R.pzs)return[];return R.pzs.filter(p=>p.t!=='hidden'||pzGet(R,p)).map(p=>({mdraw:()=>rmDrawPz(t,R,p),y:p.t==='basin'||p.t==='hidden'||p.t==='plate'?-1e5+p.y:p.t==='crate'?rmCratePos(R,p)[1]*T+14:(p.y1!=null?p.y1:p.y)*T+(p.t==='vine'||p.t==='puddle'?0:14)}))}
function rmFxDraw(t){const now=performance.now();RMX.fx=(RMX.fx||[]).filter(f=>now-f.t0<700);for(const f of RMX.fx){const k=(now-f.t0)/700;ctx.globalCompositeOperation='lighter';drawRadial(f.x,f.y,10+k*26,f.c,.6*(1-k),0);ctx.globalCompositeOperation='source-over';for(let i=0;i<8;i++){const a=i*.785;ctx.fillStyle=`rgba(${f.c},${(1-k).toFixed(2)})`;ctx.fillRect(f.x+Math.cos(a)*k*20,f.y+Math.sin(a)*k*14,2,2)}}}

/* ---------- stories ---------- */
const STORY={};/* realm -> {title,e,steps:[...],done} */
const sst=r=>{const w=wal();w.st=w.st||{};return w.st[r]=w.st[r]||{s:0,f:{},c:[]}};
const stStep=r=>sst(r).s,stHas=(r,f)=>!!sst(r).f[f],stDoneR=r=>sst(r).s>=STORY[r].steps.length;
function stGo(r,n){const S=sst(r);if(S.s!==n-1)return false;S.s=n;saveW();try{sfx('ann')}catch(e){}const Sx=STORY[r];toast(`${Sx.e} ${Sx.title}`,n>=Sx.steps.length?Sx.done:'Next: '+Sx.steps[n]);return true}
function stFlag(r,f){const S=sst(r);if(S.f[f])return false;S.f[f]=1;saveW();return true}
function stClue(r,text){const S=sst(r);if(S.c.includes(text))return;S.c.push(text);saveW();toast('🔎 Clue added to your Kuwaderno',text)}
/* night shadows: they only come out at night, and flee as you follow them */
function rmShadowEnts(t,R){const S=R.shadow;if(!S)return[];const ts=t/1000,night=nightK()>.45;if(!night||stStep(S.r)!==S.need)return[];
  if(R.shI==null){R.shI=0;R.shX=S.path[0][0]*T;R.shY=S.path[0][1]*T}
  const[tx,ty]=S.path[Math.min(R.shI,S.path.length-1)],gx=tx*T,gy=ty*T;const d=Math.hypot(me.x-R.shX,me.y-R.shY);
  if(me.scene===R.id&&d<3.2*T&&Math.hypot(gx-R.shX,gy-R.shY)<2){if(R.shI<S.path.length-1){R.shI++;try{sfx('step')}catch(e){}}else if(!R.shEnd){R.shEnd=1;S.end()}}
  const vx=gx-R.shX,vy=gy-R.shY,L=Math.hypot(vx,vy);if(L>1){const sp=Math.min(L,(L>40?3.4:2.2)*T/60);R.shX+=vx/L*sp;R.shY+=vy/L*sp}
  if(R.shEnd)return[];return[{mdraw:()=>rmDrawShadow(ts,S.kind,R.shX,R.shY),y:R.shY}]}
function rmDrawShadow(ts,kind,x,y){const fl=.75+.25*Math.sin(ts*7);ctx.save();ctx.globalAlpha=.78*fl;ctx.fillStyle='#07060e';ctx.beginPath();ctx.ellipse(x,y,9,3,0,0,6.283);ctx.fill();
  if(kind==='tall'){ctx.fillRect(x-5,y-40,10,40);ctx.beginPath();ctx.arc(x,y-43,6,0,6.283);ctx.fill();ctx.fillRect(x-9,y-34,4,20);ctx.fillRect(x+5,y-34,4,20)}
  else if(kind==='wings'){const f=Math.sin(ts*6)*8;ctx.beginPath();ctx.moveTo(x,y-26);ctx.lineTo(x-30,y-34-f);ctx.lineTo(x-14,y-22);ctx.lineTo(x,y-18);ctx.lineTo(x+14,y-22);ctx.lineTo(x+30,y-34-f);ctx.closePath();ctx.fill();ctx.beginPath();ctx.ellipse(x,y-24,6,9,0,0,6.283);ctx.fill()}
  else if(kind==='hair'){ctx.beginPath();ctx.ellipse(x,y-18,7,18,0,0,6.283);ctx.fill();for(let k=0;k<5;k++)ctx.fillRect(x-7+k*3,y-30,2,26+Math.sin(ts*3+k)*3)}
  else if(kind==='goat'){ctx.beginPath();ctx.ellipse(x,y-12,13,7,0,0,6.283);ctx.fill();ctx.fillRect(x-10,y-8,3,8);ctx.fillRect(x+7,y-8,3,8);ctx.beginPath();ctx.arc(x+2,y-3,5,0,6.283);ctx.fill();ctx.fillRect(x-14,y-24,3,14);ctx.fillRect(x+11,y-24,3,14)}
  else{for(let k=0;k<12;k++){const a=ts*1.5+k*.5;ctx.beginPath();ctx.arc(x+Math.cos(a)*(14-k),y-10-k*2+Math.sin(a)*4,7-k*.3,0,6.283);ctx.fill()}}
  ctx.globalAlpha=1;const ey=kind==='tall'?y-44:kind==='wings'?y-26:kind==='hair'?y-24:kind==='goat'?y-5:y-32;ctx.fillStyle=kind==='hair'?'#9ae8ff':'#ffd060';ctx.fillRect(x-4,ey,2,1.5);ctx.fillRect(x+2,ey,2,1.5);ctx.globalCompositeOperation='lighter';drawRadial(x,ey,8,'255,210,120',.5,0);ctx.globalCompositeOperation='source-over';ctx.restore()}
/* lore tablets, request boards and the realm token shop */
const RM_LORE={};
function rmTablet(r,i){const w=wal();w.lore=w.lore||{};const k=r+i,L=RM_LORE[r][i];if(!w.lore[k]){w.lore[k]=1;saveW();const n=RM_LORE[r].filter((_,j)=>w.lore[r+j]).length;if(n===RM_LORE[r].length){w.coins+=1500;w.tok=w.tok||{};w.tok[r]=(w.tok[r]||0)+10;saveW();toast('📖 All tablets read!','+1,500 🪙 and +10 tokens for reading every tablet of this realm.')}}
  birTalk({name:'📖 '+L[0]},[L[1],`Tablets read in this realm: ${RM_LORE[r].filter((_,j)=>(wal().lore||{})[r+j]).length}/${RM_LORE[r].length}`])}
const RM_REQ={};/* realm -> {items:[ids],tok:'emoji name'} */
function rmDayKey(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function rmReqs(r){const L=RM_REQ[r].items,day=rmDayKey(),seed=[...day+r].reduce((a,c)=>(a*31+c.charCodeAt(0))%99991,7);return[0,1,2].map(k=>{const id=L[Math.floor(hr(k,seed,881)*L.length)],q=2+Math.floor(hr(k,seed,882)*4);return{k,id,q,key:day+':'+r+':'+k}})}
function rmBoard(r){const w=wal();w.req=w.req||{};w.tok=w.tok||{};const Q=RM_REQ[r];
  const rows=rmReqs(r).map(t=>{const done=!!w.req[t.key],it=ITEMS[t.id],have=invCount(t.id);return h('div',{className:'paper sm'},h('div',{text:`${it.e} ${it.n} × ${t.q}  ${done?'✅ done':`(you have ${have})`}`}),done?null:h('button',{className:'btn',text:have>=t.q?`Deliver · +250 🪙 +3 ${Q.tok}`:'Not enough yet',disabled:have<t.q,onclick:()=>{if(invTake(t.id,t.q)){w.req[t.key]=1;w.coins+=250;w.tok[r]=(w.tok[r]||0)+3;saveW();try{sfx('coin')}catch(e){}rmBoard(r)}}}))});
  birTalk({name:'📋 Daily requests'},[`Three new requests every day. Tokens: ${w.tok[r]||0} ${Q.tok}.`],rows)}
function rmShop(r,npc){const w=wal();w.tok=w.tok||{};w.charm=w.charm||{};const Q=RM_REQ[r],tk=w.tok[r]||0,rare=Q.rare;
  const buy=(cost,fn)=>{if((w.tok[r]||0)<cost){toast('Not enough tokens','Do the daily requests on the board to earn tokens.');return}w.tok[r]-=cost;fn();saveW();try{sfx('coin')}catch(e){}rmShop(r,npc)};
  birTalk(npc,[`You have ${tk} ${Q.tok}.`],[h('button',{className:'btn',text:w.charm[r]?'💠 Mutya Charm (owned)':`💠 Mutya Charm · +2 max Diwa · 25 ${Q.tok}`,disabled:!!w.charm[r],onclick:()=>buy(25,()=>{w.charm[r]=1;toast('💠 Mutya Charm','Your Diwa can hold 2 more.')})}),
    h('button',{className:'btn',text:`${ITEMS[rare].e} ${ITEMS[rare].n} · 6 ${Q.tok}`,onclick:()=>buy(6,()=>{if(!invAdd(rare,1)){w.tok[r]+=6;toast('Bag full','Make some room first.')}})}),
    h('button',{className:'btn',text:`🪙 500 coins · 4 ${Q.tok}`,onclick:()=>buy(4,()=>{w.coins+=500})})])}
/* quest log button */
function rmQuestUI(){if(document.getElementById('qlog'))return;const b=document.createElement('button');b.id='qlog';b.textContent='📜';b.title='Quests';b.style.cssText='position:fixed;left:10px;top:134px;width:48px;height:48px;border-radius:50%;border:0;background:#fff8e8;box-shadow:0 2px 8px rgba(0,0,0,.25);font-size:22px;z-index:6;display:none';b.onclick=()=>rmQuestLog();document.body.appendChild(b);
  setInterval(()=>{b.style.display=entered?'block':'none'},1000)}
function rmQuestLog(){const kids=[];const pw=Object.keys(POW).filter(hasPow).map(k=>POW[k][1]+' '+POW[k][0]).join('  ');kids.push(h('div',{className:'paper sm',text:'Powers: '+pw+`   ·   Diwa ${DIWA.v}/${diwaMax()}`}));
  for(const r of['bir','sky','sea','cave','moon']){const S=STORY[r];if(!S)continue;const st=sst(r),done=st.s>=S.steps.length;
    kids.push(h('details',{className:'tpg',open:!done&&st.s>0},h('summary',{text:`${S.e} ${S.title} ${done?'✅':st.s>0?`(${st.s}/${S.steps.length})`:''}`}),h('div',{className:'paper sm',text:done?S.done:(st.s===0?'Not started. '+S.hook:'Now: '+S.steps[st.s])}),...(st.c.length?[h('div',{className:'paper sm',text:'🔎 Kuwaderno: '+st.c.join(' · ')})]:[])))}
  sheetMode='npc';openSheet(h('h2',{id:'sheetTitle',text:'📜 Mga Kaso (Cases)'}),...kids)}

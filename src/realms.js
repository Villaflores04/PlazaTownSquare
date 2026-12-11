/* =====================================================================
   LEGEND REALMS ENGINE
   Every legendary realm is made of wide maps built from a short description (rmDefine):
   ground kinds, raised ground (height 0-3), stairs, one-way ledges, bridges, buildings,
   lamps, trees, gather spots, people, teleport stones and exits to the next map.
   Raised ground: a higher area shows a cliff face below it (one tile per level).
   You can only change level on stairs; ledges let you hop down. Water or light flowing
   over an edge becomes a waterfall automatically.
   ===================================================================== */
const RM={},RM_IDS=new Set(),RM_NAME={},RM_PARENT={},RM_WET=new Set(),RM_READY={},RMX={hop:null,glide:null,fly:0,fx:[],seen:ls.get('plaza.rmseen',{})};
const K_GROUND=0,K_PATH=1,K_LIQ=2,K_PLAZA=3,K_G2=4,K_BRIDGE=5,K_WALL=8,K_VOID=9;
SOLID.add(40);SOLID.add(42);
/* ---------- building the map from its description ---------- */
function rmWob(dx,dy,s){const a=Math.atan2(dy,dx);return 1+.06*Math.sin(3*a+s)+.04*Math.sin(5*a+s*1.7)}
function rmBuild(R){const W=R.w,H=R.h,N=W*H,K=new Uint8Array(N),HG=new Uint8Array(N);const[bk,bh]=R.base||[K_VOID,0];K.fill(bk);HG.fill(bh);
  const set=(x,y,k,h)=>{if(x<0||y<0||x>=W||y>=H)return;const i=y*W+x;if(k!=null)K[i]=k;if(h!=null)HG[i]=h};
  for(const op of R.ops||[]){const t=op[0];
    if(t==='ell'||t==='hell'||t==='kell'){const[,cx,cy,rx,ry]=op,sd=op[8]||cx*.7+cy;for(let y=Math.floor(cy-ry-2);y<=cy+ry+2;y++)for(let x=Math.floor(cx-rx-2);x<=cx+rx+2;x++){const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry;if(Math.hypot(dx,dy)/rmWob(dx,dy,sd)>=1)continue;
      if(t==='ell')set(x,y,op[5],op[6]);else{if(x<0||y<0||x>=W||y>=H)continue;const k0=K[y*W+x];if(k0===K_VOID||k0===K_WALL)continue;if(t==='hell')set(x,y,null,op[5]);else set(x,y,op[5],null)}}}
    else if(t==='rect'){const[,x0,y0,x1,y1,k,h]=op;for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)set(x,y,k,h)}
    else if(t==='hset'){const[,x0,y0,x1,y1,h]=op;for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(x<0||y<0||x>=W||y>=H)continue;const k0=K[y*W+x];if(k0!==K_VOID&&k0!==K_WALL)HG[y*W+x]=h}}
    else if(t==='path'||t==='bridge'){const[,pts,wd]=op,P=pts.map(([x,y])=>[x,y]);for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(segD(x+.5,y+.5,P)>wd/2)continue;const i=y*W+x,k0=K[i];
      if(t==='path'){if(k0===K_VOID||k0===K_WALL||k0===K_LIQ||k0===K_BRIDGE||k0===K_PLAZA)continue;K[i]=op[3]==null?K_PATH:op[3]}else{K[i]=K_BRIDGE;HG[i]=op[3]}}}}
  /* void and walls: void is the lowest thing there is, cave walls stand 3 levels high */
  for(let i=0;i<N;i++){if(K[i]===K_VOID)HG[i]=0;if(K[i]===K_WALL)HG[i]=R.wallH||2}
  /* cliff faces: a tile is a face when ground above it is high enough to hang down over it */
  const FACE=new Uint8Array(N),SRC=new Uint8Array(N);
  for(let x=0;x<W;x++){let M=-1,src=0;for(let y=0;y<H;y++){const i=y*W+x,h=HG[i],k=K[i];
    if(M-h>=y&&k!==K_BRIDGE&&src>h){FACE[i]=1;SRC[i]=src;continue}
    if(k!==K_BRIDGE&&y+h>=M){M=y+h;src=h}}}
  const STLO=new Int8Array(N).fill(-1),LEDGE=new Uint8Array(N);
  const findTop=(x,y)=>{y=Math.max(0,Math.min(H-1,Math.round(y)));for(let d=0;d<=10;d++)for(const r of[y-d,y+d]){if(r<0||r>=H||!FACE[r*W+x])continue;let t=r;while(t>0&&FACE[(t-1)*W+x])t--;return t-1}return -1};
  for(const[x0,yA,w]of R.stairs||[]){const yTop=findTop(x0,yA);if(yTop<0){console.warn('rm stairs: no cliff at',R.id,x0,yA);continue}for(let x=x0;x<x0+w;x++){const hi=HG[yTop*W+x];let y=yTop+1;while(y<H&&FACE[y*W+x]){const i=y*W+x;FACE[i]=0;STLO[i]=HG[i];HG[i]=hi;y++}const lo=y<H?HG[y*W+x]:0;for(let yy=yTop+1;yy<y;yy++)STLO[yy*W+x]=lo}}
  for(const[x0,x1,yA]of R.ledges||[])for(let x=x0;x<=x1;x++){const yTop=findTop(x,yA);if(yTop<0)continue;let y=yTop+1;while(y<H&&FACE[y*W+x]){LEDGE[y*W+x]=1;y++}}
  /* the walking map */
  const s=R.s;for(let i=0;i<N;i++){const k=K[i];s.map[i]=FACE[i]?(LEDGE[i]?42:40):k===K_VOID||k===K_WALL?26:k===K_LIQ?2:k===K_PATH||k===K_BRIDGE||k===K_PLAZA?1:0;if(STLO[i]>=0)s.map[i]=1}
  Object.assign(R,{K,HG,FACE,SRC,STLO,LEDGE});s.rm=R;s.hgt=HG;
  /* buildings, lamps and trees take up their tiles */
  R.ents=[];R.lights=[];R.holes=[];
  for(const p of R.props||[]){const[key,x,y,v]=p,P=rmProp(R.realm,key,v|0);if(!P){console.warn('rm prop?',R.realm,key);continue}
    if(P.foot){const[a,b,c,d]=P.foot;for(let yy=y+b;yy<=y+d;yy++)for(let xx=x+a;xx<=x+c;xx++)if(xx>=0&&yy>=0&&xx<W&&yy<H&&s.map[yy*W+xx]!==40)s.map[yy*W+xx]=26}
    const X=x*T+(P.ox||0),BY=(y+(P.by==null?1:P.by))*T-(P.lift||0);
    R.ents.push({P,v:v|0,X,BY,y:BY-1+(P.dy||0),k:key,tx:x,ty:y});
    for(const L of P.light||[])R.lights.push([x*T+L[0],y*T+L[1],L[2],L[3],L[4]]);
    for(const L of P.hole||[])R.holes.push([x*T+L[0],y*T+L[1],L[2],L[3]])}
  /* scatter trees, rocks and flowers on open ground, away from paths, people and exits */
  const busy=new Uint8Array(N);const mark=(x,y,r)=>{for(let yy=y-r;yy<=y+r;yy++)for(let xx=x-r;xx<=x+r;xx++)if(xx>=0&&yy>=0&&xx<W&&yy<H)busy[yy*W+xx]=1};
  for(const e of R.ents)mark(e.tx,e.ty,2);for(const n of R.npcs||[])mark(Math.floor(n.x),Math.floor(n.y),2);for(const o of R.spots||[])mark(Math.floor(o[0]),Math.floor(o[1]),1);if(R.way)mark(R.way[0],R.way[1],2);if(R.spawn)mark(Math.floor(R.spawn[0]),Math.floor(R.spawn[1]),3);
  for(const ex of R.exits||[]){const[x,y]=ex.at;mark(Math.floor(x),Math.floor(y),3)}
  for(const[key,n,kinds,gap]of R.scatter||[]){let made=0;for(let i=0;i<n*40&&made<n;i++){const x=1+Math.floor(hr(i,R.seed,7101+key.length)*(W-2)),y=1+Math.floor(hr(i,R.seed+3,7102+key.length)*(H-2)),j=y*W+x;
    if(busy[j]||s.map[j]!==0||!(kinds||[K_GROUND,K_G2]).includes(K[j]))continue;let ok=true;for(let yy=y-1;yy<=y+1&&ok;yy++)for(let xx=x-1;xx<=x+1;xx++){const q=yy*W+xx;if(xx<0||yy<0||xx>=W||yy>=H||s.map[q]===40||s.map[q]===42||STLO[q]>=0||K[q]===K_PATH||HG[q]!==HG[j]){ok=false;break}}if(!ok)continue;
    const P=rmProp(R.realm,key,i%3);if(!P)break;mark(x,y,gap||2);made++;if(P.foot)s.map[j]=26;R.ents.push({P,v:i%3,X:x*T+(P.ox||0),BY:(y+(P.by==null?1:P.by))*T-(P.lift||0),y:(y+(P.by==null?1:P.by))*T-1,k:key,tx:x,ty:y});
    for(const L of P.light||[])R.lights.push([x*T+L[0],y*T+L[1],L[2],L[3],L[4]]);for(const L of P.hole||[])R.holes.push([x*T+L[0],y*T+L[1],L[2],L[3]])}}
  if(R.way){const[x,y]=R.way;s.map[y*W+x]=26;WAYS[R.id]=R.wayObj={x:x*T+8,y:y*T+14}}
  s.door={x:-999,y:-999,x0:-999,x1:-999};
  /* liquid tiles for shimmer, and waterfalls (liquid pouring over a face) */
  R.liq=[];for(let i=0;i<N;i++)if(K[i]===K_LIQ)R.liq.push([i%W,(i/W)|0]);
  R.falls=[];for(let x=0;x<W;x++)for(let y=1;y<H;y++){const i=y*W+x;if(FACE[i]&&K[(y-1)*W+x]===K_LIQ&&!FACE[(y-1)*W+x]){let n=0;while(y+n<H&&(FACE[(y+n)*W+x]||STLO[(y+n)*W+x]>=0))n++;R.falls.push([x,y,n])}}}

/* ---------- walking between levels: only on stairs ---------- */
function rmRange(R,tx,ty){if(tx<0||ty<0||tx>=R.w||ty>=R.h)return null;const i=ty*R.w+tx;if(R.FACE[i])return null;const h=R.HG[i],lo=R.STLO[i];return lo>=0?[Math.min(lo,h),Math.max(lo,h)]:[h,h]}
function rmHB(s,x,y){const R=s.rm;if(!R||RMX.fly)return false;const f=rmRange(R,Math.floor(me.x/T),Math.floor(me.y/T));if(!f)return false;
  for(const[px,py]of[[x-4,y-4],[x+4,y-4],[x-4,y],[x+4,y]]){const r=rmRange(R,Math.floor(px/T),Math.floor(py/T));if(!r)continue;if(r[1]<f[0]||r[0]>f[1])return true}return false}

/* ---------- painting ---------- */
const RM_BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function rmPaint(R){if(RM_READY[R.id])return;RM_READY[R.id]=1;const TH=RM_THEME[R.realm];if(TH.sprites)TH.sprites();
  paint(R.s,(g,fr,pc,oval)=>{const W=R.w*32,H=R.h*32,tw=R.w,th=R.h,sd=R.seed;
    const KK=(tx,ty)=>tx<0||ty<0||tx>=tw||ty>=th?(R.edgeK!=null?R.edgeK:R.K[Math.min(th-1,Math.max(0,ty))*tw+Math.min(tw-1,Math.max(0,tx))]):R.K[ty*tw+tx];
    const HH=(tx,ty)=>tx<0||ty<0||tx>=tw||ty>=th?(R.edgeH!=null?R.edgeH:R.HG[Math.min(th-1,Math.max(0,ty))*tw+Math.min(tw-1,Math.max(0,tx))]):R.HG[ty*tw+tx];
    const ST=(tx,ty)=>tx<0||ty<0||tx>=tw||ty>=th?-1:R.STLO[ty*tw+tx];
    /* per-pixel ground kind and height, with a little wobble so edges look natural */
    const KP=new Uint8Array(W*H),HP=new Int8Array(W*H),SP=new Uint8Array(W*H);let jx=0,jy=0,Jx=0,Jy=0;
    for(let ay=0;ay<H;ay++)for(let ax=0;ax<W;ax++){const ty0=ay>>5,tx0=ax>>5,i=ay*W+ax;const stair=ST(tx0,ty0)>=0,below=!stair&&ST(tx0,ty0-1)>=0;
      if(!(ax&1)){jx=(mvn(ax,ay,9,sd+1)-.5)*8;jy=(mvn(ax,ay,9,sd+2)-.5)*6;Jx=(mvn(ax,ay,26,sd+3)-.5)*30+(mvn(ax,ay,7,sd+4)-.5)*6;Jy=(mvn(ax,ay,26,sd+8)-.5)*18}
      const tx=stair?tx0:Math.floor((ax+jx)/32),ty=stair?ty0:Math.floor((ay+jy)/32);
      let k=KK(tx,ty),h=HH(tx,ty);if(below){k=KK(tx0,ty0);h=HH(tx0,ty0)}
      if(!stair&&!below){const bx=Math.floor((ax+Jx)/32),by=Math.floor((ay+Jy)/32),kb=KK(bx,by);
        if((kb===K_VOID)!==(k===K_VOID)){k=kb;h=HH(bx,by)}else if(HH(bx,by)!==h&&k!==K_PATH&&k!==K_PLAZA&&KK(bx,by)!==K_PATH&&KK(bx,by)!==K_PLAZA){h=HH(bx,by);if(kb!==K_BRIDGE)k=kb}}const kc=KK(tx0,ty0);if(kc===K_BRIDGE||k===K_BRIDGE){k=kc;h=HH(tx0,ty0)}if(stair){k=kc;h=HH(tx0,ty0)}KP[i]=k;HP[i]=h;SP[i]=stair?1:below?2:0}
    /* face test per column: how far the ground above hangs down over this pixel */
    const FD=new Int16Array(W*H).fill(-1),FT=new Int16Array(W*H),FS=new Uint8Array(W*H),SH=new Uint8Array(W*H);
    for(let ax=0;ax<W;ax++){let M=-1e9,srcY=0,srcH=0,srcK=0,last=-999;for(let ay=0;ay<H;ay++){const i=ay*W+ax,h=HP[i],k=KP[i];SH[i]=Math.min(255,ay-last);
      if(!SP[i]&&k!==K_BRIDGE&&M-h*32>ay&&srcH>h){FD[i]=ay-srcY;FT[i]=(srcH-h)*32;FS[i]=srcK;last=ay}
      else{const reach=ay+h*32;if(k!==K_BRIDGE&&!SP[i]&&reach>=M){M=reach;srcY=ay;srcH=h;srcK=k}else if(SP[i]){M=-1e9}}}}
    /* distance to the shore for every liquid pixel (two-pass chamfer), used for depth colours */
    let DL=null;if(R.liq.length){DL=new Uint8Array(W*H);for(let i=0;i<W*H;i++)DL[i]=KP[i]===K_LIQ?40:0;
      for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!DL[i])continue;let v=DL[i];if(x>0)v=Math.min(v,DL[i-1]+1);if(y>0)v=Math.min(v,DL[i-W]+1);DL[i]=v}
      for(let y=H-1;y>=0;y--)for(let x=W-1;x>=0;x--){const i=y*W+x;if(!DL[i])continue;let v=DL[i];if(x<W-1)v=Math.min(v,DL[i+1]+1);if(y<H-1)v=Math.min(v,DL[i+W]+1);DL[i]=v}}
    const img=g.createImageData(W,H),D=img.data,ctx2={R,KP,HP,FD,W,H,DL};
    for(let ay=0;ay<H;ay++){for(let ax=0;ax<W;ax++){const i=ay*W+ax,o=i*4,b=RM_BAY[(ay&3)*4+(ax&3)]/16,n=mvn(ax,ay,10,sd+5)*.55+mvn(ax,ay,4,sd+6)*.3+mfh(ax,ay,sd+7)*.15;let c;
      const k=KP[i];
      if(FD[i]>=0){c=FS[i]===K_LIQ?TH.fall(ax,ay,FD[i],FT[i],n,b,ctx2):TH.face(ax,ay,FD[i],FT[i],n,b,ctx2,FS[i])}
      else if(k===K_VOID)c=TH.void(ax,ay,n,b,ctx2);
      else if(k===K_WALL)c=TH.wallTop?TH.wallTop(ax,ay,n,b,ctx2):TH.void(ax,ay,n,b,ctx2);
      else{const wx=ax/32,wy=ay/32;
        if(SP[i]===1)c=TH.stairs(ax,ay,n,b,ctx2);
        else if(k===K_LIQ)c=TH.liquid(ax,ay,n,b,ctx2);
        else if(k===K_BRIDGE)c=TH.bridge(ax,ay,n,b,ctx2);
        else if(k===K_PLAZA)c=TH.plaza(ax,ay,n,b,ctx2,wx,wy);
        else if(k===K_PATH)c=TH.path(ax,ay,n,b,ctx2);
        else if(k===K_G2)c=TH.ground2(ax,ay,n,b,ctx2);
        else c=TH.ground(ax,ay,n,b,ctx2);
        /* edges of raised ground: a bright lip where it drops away, a shadow where a cliff rises above */
        const h=HP[i];if(k!==K_LIQ){
          if(ay>2&&HP[i-3*W]<h&&KP[i-3*W]!==K_VOID&&!SP[i])c=rmMix(c,TH.lip,.55);
          else if((ax>2&&HP[i-3]<h&&FD[i-3]<0)||(ax<W-3&&HP[i+3]<h&&FD[i+3]<0)){if(!SP[i])c=rmMix(c,TH.lip,.35)}
          if(ay<H-2&&HP[i+2*W]<h&&FD[i+2*W]>=0&&!SP[i])c=rmMix(c,TH.lip,.7);
          const sd2=SH[i];if(sd2<=10)c=rmMix(c,[0,0,0],(11-sd2)/11*.35);
          if(ax>3&&HP[i-4]>h&&FD[i-4]<0&&KP[i-4]!==K_VOID)c=rmMix(c,[0,0,0],.22);if(ax<W-4&&HP[i+4]>h&&FD[i+4]<0&&KP[i+4]!==K_VOID)c=rmMix(c,[0,0,0],.28)}}
      D[o]=c[0];D[o+1]=c[1];D[o+2]=c[2];D[o+3]=255}}
    g.putImageData(img,0,0);
    if(TH.decor)TH.decor(g,fr,pc,oval,R,ctx2);if(R.decor)R.decor(g,fr,pc,oval,R,ctx2)
  },1)}
const rmMix=(c,d,k)=>[c[0]+(d[0]-c[0])*k,c[1]+(d[1]-c[1])*k,c[2]+(d[2]-c[2])*k];
const rmLerp3=(A,B,C,u)=>u<.5?rmMix(A,B,u*2):rmMix(B,C,(u-.5)*2);
/* shared texture helpers (art px) */
function rmFlag(ax,ay,b,pal,seed){const CH=12,row=Math.floor(ay/CH),off=hr(row,0,seed)*14|0,CW=12+((row%3)*3),col=Math.floor((ax+off)/CW),lx=(ax+off)-col*CW,ly=ay-row*CH;
  if(lx===0||ly===0)return pal[3];const v=hr(col,row,seed+1);let c=pal[v<.33?0:v<.66?1:2].slice();if(lx===1||ly===1)c=rmMix(c,[255,255,255],.12);if(lx===CW-1||ly===CH-1)c=rmMix(c,[0,0,0],.15);const d=(b-.5)*6;return[c[0]+d,c[1]+d,c[2]+d]}
function rmShoreD(ctx2,ax,ay,kind){if(ctx2.DL)return Math.min(34,ctx2.DL[ay*ctx2.W+ax]);const{KP,W,H}=ctx2;for(const r of[3,6,10,15,21,28])for(let k=0;k<8;k++){const a=k*.785,x=ax+Math.round(Math.cos(a)*r),y=ay+Math.round(Math.sin(a)*r);if(x<0||y<0||x>=W||y>=H)continue;if(KP[y*W+x]!==kind)return r}return 34}
function rmPlazaPx(R,wx,wy){let best=null,bd=9;for(const p of R.plz||[]){const d=Math.hypot((wx-p.x)/p.rx,(wy-p.y)/p.ry);if(d<bd){bd=d;best=p}}return best?{p:best,d:bd,a:Math.atan2((wy-best.y)/best.ry,(wx-best.x)/best.rx)}:null}

/* ---------- props: every realm has a small library of buildings and objects ---------- */
const RM_PROPS={};
function rmProp(realm,key,v){const L=RM_PROPS[realm];if(!L)return null;let P=L[key];if(!P&&RM_PROPS.common)P=RM_PROPS.common[key];if(!P)return null;return typeof P==='function'?P(v):Array.isArray(P)?P[v%P.length]:P}
function rmDrawEnt(e){const P=e.P,im=typeof P.img==='function'?P.img(e.v):P.img;if(!im)return;ctx.drawImage(im,e.X,e.BY-P.h,P.w,P.h)}

/* ---------- people: realm accessories over the normal character ---------- */
function rmAcc(t,n){const x=n.x,y=n.y-25;switch(n.acc){
  case'halo':{ctx.strokeStyle='rgba(255,236,150,.95)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(x,y-4+Math.sin(t/500)*.6,5,1.6,0,0,6.283);ctx.stroke();break}
  case'crown':ctx.fillStyle='#3a2a10';ctx.fillRect(x-5,y-1,10,3);ctx.fillStyle='#f0c84a';ctx.fillRect(x-4,y-2,8,2);ctx.fillRect(x-4,y-4,2,2);ctx.fillRect(x-1,y-5,2,3);ctx.fillRect(x+2,y-4,2,2);ctx.fillStyle='#ff5a7a';ctx.fillRect(x-.5,y-1.5,1,1);break;
  case'moon':ctx.fillStyle='#dfe8ff';ctx.fillRect(x-5,y,10,1);ctx.fillStyle='#fff3c4';ctx.fillRect(x-1,y-7,2,1);ctx.fillRect(x-2,y-6,1,1);ctx.fillRect(x-3,y-5,2,3);ctx.fillRect(x-2,y-2,1,1);ctx.fillRect(x-1,y-1,2,1);break;
  case'star':ctx.fillStyle='#fff3b0';ctx.fillRect(x-.5,y-6,1,5);ctx.fillRect(x-2.5,y-4,5,1);ctx.fillStyle='rgba(255,243,176,.5)';ctx.fillRect(x-1.5,y-5,3,3);break;
  case'fin':{ctx.fillStyle=n.finC||'#5ad8e8';ctx.fillRect(x-7,y+4,2,4);ctx.fillRect(x+5,y+4,2,4);ctx.fillRect(x-8,y+5,1,2);ctx.fillRect(x+7,y+5,1,2);break}
  case'lantern':{const lx=x+7,ly=n.y-12;ctx.fillStyle='#2a2040';ctx.fillRect(lx,ly-6,1,6);ctx.fillStyle='#7ae0ff';ctx.fillRect(lx-1,ly,3,4);break}
  case'turban':ctx.fillStyle='#c8302a';ctx.fillRect(x-5,y-2,10,4);ctx.fillStyle='#f0c040';ctx.fillRect(x-5,y,10,1);ctx.fillStyle='#2a8a4a';ctx.fillRect(x-1,y-3,2,2);break;
  case'rabbit':{ctx.fillStyle='#f4f2ff';ctx.fillRect(x-4,y-7,2,7);ctx.fillRect(x+2,y-7,2,7);ctx.fillStyle='#ffc0d8';ctx.fillRect(x-3.5,y-6,1,5);ctx.fillRect(x+2.5,y-6,1,5);break}}}

/* ---------- defining a map ---------- */
function rmDefine(R){const id=R.id;R.seed=R.seed||[...id].reduce((a,c)=>(a*31+c.charCodeAt(0))%9973,17);
  const s=scene(id,R.w,R.h,26,R.bg||'#000');SC[id]=s;R.s=s;RM[id]=R;RM_IDS.add(id);RM_NAME[id]=R.name;RM_PARENT[id]=R.parent;if(R.wet)RM_WET.add(id);
  rmBuild(R);R.spotObjs=(R.spots||[]).map(([x,y,it],i)=>({id:id+'_s'+i,x,y,it}));
  for(const n of R.npcs||[])if(n.board||n.shop){}
  for(const n of R.npcs||[]){const N=Object.assign({},n,{sc:id,x:n.x*T,y:n.y*T,talk:[n.x*T,(n.y+1.2)*T],rm:1});NPCS.push(N)}
  if(typeof rmPzInit==='function')rmPzInit(R);
  const TH=RM_THEME[R.realm];
  MSC[id]={paint:()=>rmPaint(R),ready:()=>!!RM_READY[id],indoor:TH.outdoor?0:1,ride:1,
    ents:t=>rmEnts(R,t),live:(t,cx,cy,vw,vh)=>rmLive(R,t,cx,cy,vw,vh),air:(t,cx,cy,vw,vh)=>{if(TH.air)TH.air(R,t,cx,cy,vw,vh);rmFxDraw(t)},
    glow:(t,cx,cy,vw,vh)=>rmGlow(R,t,cx,cy,vw,vh),lamps:TH.outdoor?R.lampObjs||[]:[],
    signs:(sign,S)=>{for(const[x,y,tx]of R.signs||[])sign(x*T,y*T,tx);for(const n of NPCS)if(n.sc===id)tag(...S(n.x,n.y-36),n.name,false,TH.tagC||'rgba(40,40,90,.9)')},
    lights:()=>{},target:()=>rmTarget(R),edge:(vx,vy)=>rmEdge(R,vx,vy)};
  UNBAKE[id]=()=>{RM_READY[id]=0};
  if(R.way)TP_PLACES.push({g:'r_'+R.realm,k:id,n:R.name,sub:R.sub,by:TH.by});
  return R}
function rmEnts(R,t){const L=[];if(R.wayObj)L.push({way:R.wayObj,y:R.wayObj.y});
  L.push(...memoEnts('rm_'+R.id,()=>R.ents.map(e=>({mdraw:()=>rmDrawEnt(e),y:e.y}))));
  for(const e of R.anim||[])L.push({mdraw:()=>e.draw(t),y:e.y});
  for(const o of R.spotObjs||[])if(isleReady(o))L.push({mdraw:()=>rmDrawSpot(t,o,R),y:o.y*T});
  for(const r of RM_RELICS)if(r.sc===R.id&&!rmHasRelic(r))L.push({mdraw:()=>rmDrawRelic(t,r),y:r.y*T});
  for(const n of NPCS)if(n.sc===R.id&&(!n.show||n.show())){L.push({npc:n,y:n.y});if(n.acc)L.push({mdraw:()=>rmAcc(t,n),y:n.y+.05})}
  L.push(...rmPzEnts(t,R),...rmShadowEnts(t,R));for(const a of R.acts||[])if(a.draw&&(!a.ok||a.ok()))L.push({mdraw:()=>a.draw(t,a),y:a.y*T+(a.dy||0)});
  return L}
function rmDrawSpot(t,o,R){const x=o.x*T,y=o.y*T,b=Math.sin(t/420+o.x)*.7,c=RM_THEME[R.realm].spotC||'255,255,255';ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(x,y+1,4,1.4,0,0,6.283);ctx.fill();
  const it=ITEMS[o.it];ctx.font='8px sans-serif';ctx.textAlign='center';ctx.fillText(it?it.e:'✦',x,y-1+b);ctx.textAlign='left';
  const a=.35+.3*Math.sin(t/300+o.y);ctx.fillStyle=`rgba(${c},${a.toFixed(2)})`;ctx.fillRect(x-.5,y-11+b,1,3);ctx.fillRect(x-1.5,y-10+b,3,1)}
function rmTarget(R){{const pt=rmPzTarget(R);if(pt)return pt}for(const o of R.spotObjs||[]){if(!isleReady(o))continue;if(Math.hypot(me.x-o.x*T,me.y-o.y*T)<16)return{kind:'isle',spot:o,label:'Gather'}}
  for(const r of RM_RELICS)if(r.sc===R.id&&!rmHasRelic(r)&&Math.hypot(me.x-r.x*T,me.y-r.y*T)<18)return{kind:'rm',label:'Pick up',fn:()=>rmTakeRelic(r)};
  for(const a of R.acts||[])if(Math.hypot(me.x-a.x*T,me.y-a.y*T)<(a.r||22)&&(!a.ok||a.ok()))return{kind:'rm',label:typeof a.label==='function'?a.label():a.label,fn:a.fn};
  return null}
function rmEdge(R,vx,vy){if(RMX.hop)return 1;
  if(vy>.3&&R.LEDGE){const tx=Math.floor(me.x/T),ty=Math.floor((me.y+6)/T);if(tx>=0&&ty>=0&&tx<R.w&&ty<R.h&&R.LEDGE[ty*R.w+tx]){let y=ty;while(y<R.h&&R.FACE[y*R.w+tx])y++;if(y<R.h&&R.s.map[y*R.w+tx]!==26&&!SOLID.has(R.s.map[y*R.w+tx])){RMX.hop={t0:performance.now(),x:me.x,y0:me.y,y1:y*T+9};try{sfx('step')}catch(e){}return 1}}}
  for(const ex of R.exits||[]){const[a,b]=ex.r,ok=ex.side==='n'?vy<-.3&&me.y<1.4*T&&me.x>=a*T&&me.x<=b*T:ex.side==='s'?vy>.3&&me.y>(R.h-1.4)*T&&me.x>=a*T&&me.x<=b*T:ex.side==='w'?vx<-.3&&me.x<1.4*T&&me.y>=a*T&&me.y<=b*T:vx>.3&&me.x>(R.w-1.4)*T&&me.y>=a*T&&me.y<=b*T;
    if(ok){rmGo(ex.to,ex.at,ex.d);return 1}}return 0}
function rmGo(id,at,d){const R=RM[id];goScene(id,at[0]*T,at[1]*T,d==null?0:d);if(R&&!RMX.seen[id]){RMX.seen[id]=1;ls.set('plaza.rmseen',RMX.seen);addLog('Plaza',R.hello||('You arrive at '+R.name+'.'),true,true)}}
function rmLive(R,t,cx,cy,vw,vh){const TH=RM_THEME[R.realm];
  if(R.pzW!==wal()){R.pzW=wal();rmApplyPZ(R)}
  if(RMX.glide&&me.scene===R.id){const G=RMX.glide,k=Math.min(1,(performance.now()-G.t0)/900);me.x=G.x0+(G.x1-G.x0)*k;me.y=G.y0+(G.y1-G.y0)*k;if(k>=1){RMX.glide=null;RMX.fly=0;lastKey=''}}
  if(RMX.hop&&me.scene===R.id){const k=Math.min(1,(performance.now()-RMX.hop.t0)/260);me.x=RMX.hop.x;me.y=RMX.hop.y0+(RMX.hop.y1-RMX.hop.y0)*k;if(k>=1){RMX.hop=null;lastKey=''}}
  if(TH.live)TH.live(R,t,cx,cy,vw,vh);if(R.liveFx)R.liveFx(t,cx,cy,vw,vh);rmSafety(R);
  /* liquid shimmer and falls */
  const ts=t/1000,lc=TH.shimmer||'230,250,255';for(const[x,y]of R.liq){const X=x*T,Y=y*T;if(X+T<cx||X>cx+vw||Y+T<cy||Y>cy+vh)continue;const p=Math.sin(ts*1.6+x*1.7+y*2.3);if(p>.82){ctx.fillStyle=`rgba(${lc},.55)`;ctx.fillRect(X+((x*7+y*3)%12)+2,Y+((x*5)%11)+3,3,1)}}
  const fc=TH.fallC||'235,250,255';for(const[x,y,n]of R.falls){const X=x*T,Y=y*T;if(X+T<cx||X>cx+vw||Y+n*T<cy||Y>cy+vh)continue;for(let k=0;k<5;k++){const xx=X+((k*5+x*3)%15),p=((ts*1.4+k*.23+x*.1)%1);ctx.fillStyle=`rgba(${fc},.45)`;ctx.fillRect(xx,Y+p*n*T,1,5)}
    const by=Y+n*T;for(let k=0;k<3;k++){const p=(ts*1.2+k/3+x*.37)%1;ctx.strokeStyle=`rgba(${fc},${(.5*(1-p)).toFixed(2)})`;ctx.beginPath();ctx.ellipse(X+8,by+2,3+p*8,1+p*2.5,0,0,6.283);ctx.stroke()}}}
function rmSafety(R){if(me.scene!==R.id||!entered)return;
  if(R.wet&&me.mount!=='magindara'){if(hasStone('magindara')){if(LGOUT)LGOUT=null;mountLegend('magindara',true);if(me.mount==='magindara'){toast('🦎 Your Axolotl swims to you','Its glow lets you breathe under the sea.');return}}
    goScene('c',(PIER.x0+PIER.x1+1)/2*T,(PIER.y1-.4)*T,3);toast('Splash!','You cannot breathe under the sea without the Abyssal Axolotl. A bangka pulled you back to the pier.');return}
  if(!skyborne()&&!RMX.hop&&!RMX.glide&&blocked(R.s,me.x,me.y)){const[x,y]=safeSpot(R.s,me.x,me.y);me.x=x;me.y=y}}
/* darkness with pools of light for night realms; warm lamp glows for all */
let RMDK=null;
function rmGlow(R,t,cx,cy,vw,vh){const TH=RM_THEME[R.realm],ts=t/1000;ctx.globalCompositeOperation='lighter';
  for(const[x,y,r,rgb,a]of R.lights){if(x+r<cx||x-r>cx+vw||y+r<cy||y-r>cy+vh)continue;drawRadial(x,y,r,rgb,a*(.92+.08*Math.sin(ts*1.3+x)),0)}
  if(TH.glow)TH.glow(R,t,cx,cy,vw,vh);if(R.glowFx)R.glowFx(t,cx,cy,vw,vh);ctx.globalCompositeOperation='source-over';
  const dk=R.dark!=null?R.dark:TH.dark||0;if(dk<=0)return;
  const W=Math.ceil(vw),Hh=Math.ceil(vh);if(!RMDK)RMDK=document.createElement('canvas');if(RMDK.width!==W||RMDK.height!==Hh){RMDK.width=W;RMDK.height=Hh}const g=RMDK.getContext('2d');g.globalCompositeOperation='source-over';g.clearRect(0,0,W,Hh);g.fillStyle=`rgba(${TH.darkC||'6,6,20'},${dk})`;g.fillRect(0,0,W,Hh);g.globalCompositeOperation='destination-out';
  const hole=(x,y,r,a)=>{if(x+r<cx||x-r>cx+vw||y+r<cy||y-r>cy+vh)return;g.globalAlpha=a;g.drawImage(HOLE_SP(),x-cx-r,y-cy-r,r*2,r*2);g.globalAlpha=1};
  hole(me.x,me.y-8,90,.85);for(const[x,y,r,a]of R.holes)hole(x,y,r,a);for(const[x,y,r,,a]of R.lights)hole(x,y,r*1.6,Math.min(.9,a+.3));
  for(const n of NPCS)if(n.sc===R.id)hole(n.x,n.y-10,34,.5);for(const[,r]of others)if(r.sc===R.id)hole(r.x,r.y-8,70,.75);for(const o of R.spotObjs||[])if(isleReady(o))hole(o.x*T,o.y*T-4,18,.5);if(R.wayObj)hole(R.wayObj.x,R.wayObj.y-10,40,.7);
  ctx.drawImage(RMDK,cx,cy,W,Hh)}

/* ---------- relics: one-time treasures for each realm's final quest ---------- */
const RM_RELICS=[];
const rmHasRelic=r=>!!((wal().relic||{})[r.id]);
function rmTakeRelic(r){const w=wal();w.relic=w.relic||{};if(w.relic[r.id])return;w.relic[r.id]=1;saveW();try{sfx('ann')}catch(e){}const Q=RM_QUEST[r.q],got=Q.relics.filter(id=>w.relic[id]).length;
  toast(`${Q.e} ${Q.piece} found! (${got}/${Q.relics.length})`,got>=Q.relics.length?`You have every ${Q.piece}. Bring them to ${Q.where}.`:r.hint||`Bring them all to ${Q.where}.`)}
function rmDrawRelic(t,r){const Q=RM_QUEST[r.q],x=r.x*T,y=r.y*T,b=Math.sin(t/300+r.x)*1.2;ctx.globalCompositeOperation='lighter';drawRadial(x,y-6+b,14,Q.rgb,.55+.15*Math.sin(t/200),0);ctx.globalCompositeOperation='source-over';
  ctx.font='9px sans-serif';ctx.textAlign='center';ctx.fillText(Q.e,x,y-2+b);ctx.textAlign='left';for(let k=0;k<4;k++){const a=t/600+k*1.57;ctx.fillStyle='rgba(255,255,255,.8)';ctx.fillRect(x+Math.cos(a)*8,y-6+b+Math.sin(a)*3,1,1)}}
const RM_QUEST={};
function rmQuestAct(qid){const Q=RM_QUEST[qid],w=wal();w.relic=w.relic||{};w.rmq=w.rmq||{};
  if(w.rmq[qid]){toast(`${Q.e} ${Q.doneT}`,Q.doneS);return}
  const got=Q.relics.filter(id=>w.relic[id]).length;if(got<Q.relics.length){birTalk({name:Q.where},[Q.ask,`You have ${got} of ${Q.relics.length} ${Q.piece}s. ${Q.hint}`]);return}
  w.rmq[qid]=1;w.coins+=Q.coins;if(Q.prize&&!invAdd(Q.prize,1)){toast('Bag full','Make room in your bag for the reward, then try again.');w.rmq[qid]=0;w.coins-=Q.coins;return}saveW();try{sfx('ann')}catch(e){}
  birTalk({name:Q.where},[Q.win,`Reward: ${Q.coins.toLocaleString()} 🪙`+(Q.prize?` and ${ITEMS[Q.prize].e} ${ITEMS[Q.prize].n}.`:'.')]);
  try{gSave(items=>{items.push({t:'🎉 '+Q.news,at:Date.now(),sys:1});return items}).catch(()=>{})}catch(e){}}
const rmQuestDone=qid=>!!((wal().rmq||{})[qid]);

/* ---------- linking: gates on the older realm maps, and the moon flight from the Peak ---------- */
const RM_GATES=[];/* {sc,x,y,to,at,d,label,c,stone} */
/* place a gate on an open spot near (x,y): searches outward for 3x3 free ground */
function rmGate(G){const s=SC[G.sc];if(s){const W=s.w,H=s.h,ok=(x,y)=>{for(let yy=y-1;yy<=y+1;yy++)for(let xx=x-1;xx<=x+1;xx++){if(xx<0||yy<0||xx>=W||yy>=H)return false;const v=s.map[yy*W+xx];if(v!==0&&v!==1)return false;if(s.rm&&s.rm.HG&&s.rm.HG[yy*W+xx]!==s.rm.HG[y*W+x])return false}return true};
    let best=null;for(let r=0;r<14&&!best;r++)for(let dy=-r;dy<=r&&!best;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const x=Math.round(G.x)+dx,y=Math.round(G.y)+dy;if(ok(x,y)){best=[x,y];break}}if(best){G.x=best[0]+.5;G.y=best[1]+.5}}
  RM_GATES.push(G);const M0=MSC[G.sc];if(M0&&!M0._gw){M0._gw=1;const en0=M0.ents;M0.ents=t=>[...en0(t),...rmGateEnts(t)]}return G}
function rmGlobalTarget(){for(const G of RM_GATES)if(G.sc===me.scene&&Math.hypot(me.x-G.x*T,me.y-G.y*T)<24)return{kind:'rm',label:G.label,fn:()=>rmGo(G.to,G.at,G.d)};
  if(typeof RM_MOON_TARGET==='function'){const m=RM_MOON_TARGET();if(m)return m}return null}
function rmGateEnts(t){const L=[];for(const G of RM_GATES)if(G.sc===me.scene)L.push({mdraw:()=>rmDrawGate(t,G),y:G.y*T+6});return L}
function rmDrawGate(t,G){const x=G.x*T,y=G.y*T,c=G.c||'180,220,255',ts=t/1000;ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(x,y+6,14,3,0,0,6.283);ctx.fill();
  ctx.fillStyle='#2a2238';ctx.fillRect(x-13,y-26,4,32);ctx.fillRect(x+9,y-26,4,32);ctx.fillStyle=G.stone||'#8a86a8';ctx.fillRect(x-12,y-25,2,30);ctx.fillRect(x+10,y-25,2,30);
  ctx.fillStyle='#2a2238';ctx.beginPath();ctx.arc(x,y-26,13,Math.PI,0);ctx.lineTo(x+9,y-26);ctx.arc(x,y-26,9,0,Math.PI,true);ctx.fill();ctx.fillStyle=G.stone||'#8a86a8';ctx.beginPath();ctx.arc(x,y-26,12,Math.PI,0);ctx.lineTo(x+10,y-26);ctx.arc(x,y-26,10,0,Math.PI,true);ctx.fill();
  ctx.globalCompositeOperation='lighter';const g2=ctx.createLinearGradient(0,y-34,0,y+6);g2.addColorStop(0,`rgba(${c},.0)`);g2.addColorStop(.5,`rgba(${c},${(.35+.1*Math.sin(ts*2)).toFixed(2)})`);g2.addColorStop(1,`rgba(${c},.15)`);ctx.fillStyle=g2;ctx.beginPath();ctx.arc(x,y-26,9,Math.PI,0);ctx.lineTo(x+9,y+6);ctx.lineTo(x-9,y+6);ctx.fill();
  for(let k=0;k<6;k++){const p=(ts*.5+k/6)%1;ctx.fillStyle=`rgba(${c},${(1-p).toFixed(2)})`;ctx.fillRect(x-7+((k*5)%14),y+4-p*30,1,1)}ctx.globalCompositeOperation='source-over'}
/* raise part of an older map: plateau of height h with stairs; faces painted over its picture */
function rmTerrace(sid,spec){const s=SC[sid];if(!s)return;const W=s.w,H=s.h,N=W*H;const HG=s.hgt||new Uint8Array(N),FACE=new Uint8Array(N),STLO=new Int8Array(N).fill(-1),K=new Uint8Array(N);
  for(const[x0,y0,x1,y1,h]of spec.rects||[])for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(x>=0&&y>=0&&x<W&&y<H&&s.map[y*W+x]!==2)HG[y*W+x]=h;
  for(let x=0;x<W;x++){let M=-1,src=0;for(let y=0;y<H;y++){const i=y*W+x,h=HG[i];if(M-h>=y&&src>h&&s.map[i]!==2){FACE[i]=1;continue}if(y+h>=M){M=y+h;src=h}}}
  for(const[x0,yTop,w]of spec.stairs||[])for(let x=x0;x<x0+w;x++){const hi=HG[yTop*W+x];let y=yTop+1;while(y<H&&FACE[y*W+x]){const i=y*W+x;FACE[i]=0;STLO[i]=HG[i];HG[i]=hi;y++}}
  const R={w:W,h:H,HG,FACE,STLO,K,LEDGE:new Uint8Array(N),retro:1,spec};s.rm=R;s.hgt=HG;R.s=s;
  for(let i=0;i<N;i++)if(FACE[i]&&!SOLID.has(s.map[i]))s.map[i]=40;
  const M0=MSC[sid];if(M0&&!M0._rmWrap){M0._rmWrap=1;const p0=M0.paint,e0=M0.edge,t0=M0.target,en0=M0.ents;
    M0.paint=()=>{const was=M0.ready();p0();if(!was&&M0.ready())rmTerracePaint(s,R)};
    M0.edge=(vx,vy)=>(e0&&e0(vx,vy))||0;
    M0.target=()=>(t0&&t0())||null}}
function rmTerracePaint(s,R){const g=s.cv.getContext('2d'),W=s.w,H=s.h,fc=R.spec.face||[[150,120,96],[120,92,72],[96,72,56]],lip=R.spec.lip||[230,240,200];
  const sc=s.cv.width/W;let im;try{im=g.getImageData(0,0,s.cv.width,s.cv.height)}catch(e){return}const D=im.data,CW=s.cv.width;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;
    if(R.FACE[i]){let top=y;while(top>0&&R.FACE[(top-1)*W+x])top--;const tot=top>0?Math.max(1,R.HG[(top-1)*W+x]-R.HG[i]):1;
      for(let py=0;py<sc;py++)for(let pxx=0;pxx<sc;pxx++){const ax=x*sc+pxx,ay=y*sc+py,o=(ay*CW+ax)*4,u=((y-top)*sc+py)/(tot*sc),n=mvn(ax,ay,6,911)*.6+mfh(ax,ay,912)*.4;
        const band=Math.floor((ay+mvn(ax,0,18,913)*10)/7)%3;let c=fc[band].map(v=>v*(1.08-u*.35)+(n-.5)*18);if(u<.08)c=rmMix(c,lip,.6);if(mvn(ax,ay,3,914)>.86)c=rmMix(c,[0,0,0],.3);if(u>.92)c=rmMix(c,[0,0,0],.35);
        if(R.spec.moss&&u<.3&&mvn(ax,ay*2,3,915)>.55-u)c=rmMix(c,R.spec.moss,.75);D[o]=c[0];D[o+1]=c[1];D[o+2]=c[2]}}
    else if(R.STLO[i]>=0){for(let py=0;py<sc;py++)for(let pxx=0;pxx<sc;pxx++){const ax=x*sc+pxx,ay=y*sc+py,o=(ay*CW+ax)*4,st=(py%8),c=st<2?[0x5a,0x50,0x46]:st<3?[230,226,214]:[186,180,166];D[o]=c[0];D[o+1]=c[1];D[o+2]=c[2]}}
    else{const h=R.HG[i];if(y<H-1&&R.FACE[(y+1)*W+x]){for(let pxx=0;pxx<sc;pxx++)for(let py=sc-3;py<sc;py++){const o=((y*sc+py)*CW+x*sc+pxx)*4;const c=rmMix([D[o],D[o+1],D[o+2]],lip,.45);D[o]=c[0];D[o+1]=c[1];D[o+2]=c[2]}}
      if(y>0&&R.FACE[(y-1)*W+x]){for(let py=0;py<10;py++)for(let pxx=0;pxx<sc;pxx++){const o=((y*sc+py)*CW+x*sc+pxx)*4,k=(10-py)/10*.32;D[o]*=1-k;D[o+1]*=1-k;D[o+2]*=1-k}}
      for(const[dx,side]of[[-1,0],[1,1]]){const nx=x+dx;if(nx<0||nx>=W)continue;if(R.HG[y*W+nx]<h&&!R.FACE[y*W+nx]){for(let py=0;py<sc;py++)for(let k=0;k<3;k++){const ax=side?x*sc+sc-1-k:x*sc+k,o=((y*sc+py)*CW+ax)*4,c=rmMix([D[o],D[o+1],D[o+2]],lip,.4-k*.1);D[o]=c[0];D[o+1]=c[1];D[o+2]=c[2]}}}}}
  g.putImageData(im,0,0)}

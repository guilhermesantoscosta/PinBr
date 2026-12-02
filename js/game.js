// ── física base ──────────────────────────────────────────
function newBall(){b={x:486,y:648,vx:0,vy:0,r:8};}
function hud(){$('sc').textContent=score;$('bl').textContent=balls;$('hs').textContent=hi;}

function add(p,x,y,note){
  score+=p;
  pops.push({t:'+'+p,x,y,l:40});
  beep(note||440);
  if(score>hi){hi=score;try{localStorage.setItem('pinbr_hi',hi)}catch(e){}}
  hud();
}

function segCol(x1,y1,x2,y2,th,e,om,px,py){
  const dx=x2-x1,dy=y2-y1;
  let t=((b.x-x1)*dx+(b.y-y1)*dy)/(dx*dx+dy*dy);
  t=Math.max(0,Math.min(1,t));
  const cx=x1+dx*t,cy=y1+dy*t,ex=b.x-cx,ey=b.y-cy,d=Math.hypot(ex,ey);
  if(d<b.r+th&&d>0){
    const nx=ex/d,ny=ey/d,fx=-om*(cy-py),fy=om*(cx-px);
    let rx=b.vx-fx,ry=b.vy-fy;
    const vn=rx*nx+ry*ny;
    if(vn<0){rx-=(1+e)*vn*nx;ry-=(1+e)*vn*ny;b.vx=rx+fx;b.vy=ry+fy;}
    b.x=cx+nx*(b.r+th);b.y=cy+ny*(b.r+th);
    return -vn;
  }
  return 0;
}

function sub(){
  const dt=.25;
  b.vy+=.2*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
  const sp=Math.hypot(b.vx,b.vy);
  if(sp>18){b.vx*=18/sp;b.vy*=18/sp;}

  walls.forEach((w,i)=>{
    const h=segCol(w[0],w[1],w[2],w[3],w[5],w[4],0,0,0);
    if(h>2&&w[6]==1){sling[w[0]<200?0:1]=10;add(10,(w[0]+w[2])/2,(w[1]+w[3])/2,300);}
  });

  fl.forEach(f=>{
    const old=f.a,tg=f.on?-.5:.5;
    f.a+=Math.max(-.075,Math.min(.075,tg-f.a));
    const om=(f.a-old)*4*f.dir,ang=f.dir==1?f.a:PI-f.a;
    segCol(f.px,f.py,f.px+FL*Math.cos(ang),f.py+FL*Math.sin(ang),FW,.35,om,f.px,f.py);
  });

  bumpers.forEach(k=>{
    const dx=b.x-k.x,dy=b.y-k.y,d=Math.hypot(dx,dy);
    if(d<k.r+b.r&&d>0){
      const nx=dx/d,ny=dy/d,vn=b.vx*nx+b.vy*ny;
      if(vn<0){b.vx-=2*vn*nx;b.vy-=2*vn*ny;}
      const minS=k.t=='d'?10:k.t=='chin'?9:8;
      const s=Math.max(Math.hypot(b.vx,b.vy),minS);
      const m=Math.hypot(b.vx,b.vy)||1;
      b.vx*=s/m;b.vy*=s/m;
      b.x=k.x+nx*(k.r+b.r);b.y=k.y+ny*(k.r+b.r);
      k.fl=10;
      if(k.t=='d'){dogHits++;if(dogHits%5==0){add(2000,k.x,k.y+45,880);msg='Caramelo ficou feliz! +2000';msgT=120;}}
      add(k.p,k.x,k.y-k.r-4,k.t=='d'?660:k.t=='f'?520:k.t=='chin'?700:780);
    }
  });
}

function lt(){
  pads.forEach(p=>{
    if(p.cd>0)p.cd--;
    else if(Math.hypot(b.x-p.x,b.y-p.y)<14){
      p.cd=30;b.vy=Math.min(b.vy,-10);b.vx+=(260-p.x)*.03;
      add(40,p.x,p.y-12,700);
    }
  });
  lights.forEach(l=>{
    if(!l.on&&Math.hypot(b.x-l.x,b.y-l.y)<14){
      l.on=true;add(25,l.x,l.y-10,980);
      if(lights.every(q=>q.on)){add(1000,210,260,1200);msg='Quintal iluminado! +1000';msgT=120;lights.forEach(q=>q.on=false);}
    }
  });
}

function update(){
  fl[0].on=keys.L;fl[1].on=keys.R;
  if(charging)power=Math.min(1,power+.022);
  if(state!='play')return;
  for(let i=0;i<4;i++)sub();
  lt();
  if(b.y>H+20){
    balls--;hud();
    if(balls<=0){
      state='over';
      showOv('Fim de jogo','Você fez '+score+' pontos'+(score>=hi&&score>0?'. Novo recorde!':'.')+' Quer tentar de novo?','Jogar de novo');
    }else{
      newBall();
      msg='Perdeu a bola! Faltam '+balls;msgT=90;
    }
  }
}

function launch(){
  if(state!='play'||!(b.x>474&&b.y>620)){power=0;return;}
  b.vy=-(10.5+power*6.5);b.vx=0;beep(200,.15);power=0;
}

function loop(){update();draw();requestAnimationFrame(loop);}

// ── input ────────────────────────────────────────────────
const keys={L:false,R:false};
const KL=['ArrowLeft','KeyZ','KeyA'],KR=['ArrowRight','KeyM','KeyL','Slash','KeyD'];

function showOv(t,p,btn){$('ov').querySelector('h2').textContent=t;$('ovt').textContent=p;$('go').textContent=btn;$('ov').style.display='flex';}
function start(){score=0;balls=3;dogHits=0;newBall();state='play';power=0;$('ov').style.display='none';hud();}
$('go').onclick=start;

// Teclado (desktop)
addEventListener('keydown',e=>{
  if(KL.includes(e.code))keys.L=true;
  else if(KR.includes(e.code))keys.R=true;
  else if(e.code=='Space'){e.preventDefault();if(state=='menu'||state=='over')return;charging=true;}
  else if(e.code=='Enter'&&state!='play')start();
  if(KL.concat(KR).includes(e.code)||e.code.startsWith('Arrow'))e.preventDefault();
});
addEventListener('keyup',e=>{
  if(KL.includes(e.code))keys.L=false;
  else if(KR.includes(e.code))keys.R=false;
  else if(e.code=='Space'&&charging){charging=false;launch();}
});

// ── Touch / mouse no canvas ──────────────────────────────
// Zonas (coordenadas do canvas 520×720):
//   x < 260       → portão esquerdo
//   260 ≤ x < 460 → portão direito
//   x ≥ 460       → lançador (só quando a bola está no início)
// Apenas a faixa inferior do canvas (y > H*0.62) recebe toques.
const activePointers = new Map();
const LAUNCH_X = 460;
const ZONE_Y   = H * 0.62;

function canvasPos(e){
  const r = cv.getBoundingClientRect();
  return { x: (e.clientX - r.left) * (W / r.width),
           y: (e.clientY - r.top)  * (H / r.height) };
}

cv.addEventListener('pointerdown', e=>{
  e.preventDefault();
  if(cv.setPointerCapture) cv.setPointerCapture(e.pointerId);
  const {x, y} = canvasPos(e);
  if(y < ZONE_Y) return; // acima da zona de toque: ignora

  // Lançador
  if(x >= LAUNCH_X && state==='play' && b && b.x>474 && b.y>620){
    charging = true;
    activePointers.set(e.pointerId, 'launcher');
    return;
  }
  // Portão esquerdo / direito
  if(x < W*0.5){
    keys.L = true;
    activePointers.set(e.pointerId, 'L');
  } else {
    keys.R = true;
    activePointers.set(e.pointerId, 'R');
  }
}, { passive:false });

function releasePointer(e){
  const role = activePointers.get(e.pointerId);
  if(role==='L') keys.L = false;
  else if(role==='R') keys.R = false;
  else if(role==='launcher' && charging){ charging = false; launch(); }
  activePointers.delete(e.pointerId);
}
cv.addEventListener('pointerup', releasePointer);
cv.addEventListener('pointercancel', releasePointer);
cv.addEventListener('lostpointercapture', releasePointer);

// ── Fullscreen ───────────────────────────────────────────
const gameRoot = $('game-root');
const fsBtn = $('fsBtn');

function toggleFullscreen(){
  if(!document.fullscreenElement){
    const req = gameRoot.requestFullscreen || gameRoot.webkitRequestFullscreen || gameRoot.msRequestFullscreen;
    if(req){
      req.call(gameRoot).catch(()=>{ /* iOS: fallback silencioso */ });
    } else {
      // iOS Safari: esconde a barra de URL ao máximo
      window.scrollTo(0, 1);
    }
  } else {
    const exit = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
    if(exit) exit.call(document);
  }
}
fsBtn.addEventListener('click', toggleFullscreen);

document.addEventListener('fullscreenchange', ()=>{
  const isFs = !!document.fullscreenElement;
  gameRoot.classList.toggle('is-fullscreen', isFs);
  fsBtn.setAttribute('aria-label', isFs ? 'Sair da tela cheia' : 'Tela cheia');
  fsBtn.title = isFs ? 'Sair da tela cheia' : 'Tela cheia';
});

// ── boot ─────────────────────────────────────────────────
newBall();hud();loop();

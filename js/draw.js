const bg=document.createElement('canvas');

function buildBg(){
  bg.width=W;bg.height=H;
  const g=bg.getContext('2d');
  g.fillStyle='#2a1810';g.fillRect(0,0,W,H);
  g.beginPath();g.moveTo(20,H);g.lineTo(20,250);g.arc(260,250,240,PI,2*PI);g.lineTo(500,H);g.closePath();g.clip();
  g.fillStyle=FLOOR_BG;g.fillRect(0,0,W,H);
  let s=7;const R=()=>(s=s*16807%2147483647)/2147483647,n=30,cols=18,rows=25,P=[];
  for(let j=0;j<=rows;j++){P[j]=[];for(let i=0;i<=cols;i++)P[j][i]=[i*n+(R()-.5)*n*.6,j*n+(R()-.5)*n*.6];}
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const a=P[j][i],b=P[j][i+1],c=P[j+1][i+1],d=P[j+1][i];
    g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.closePath();
    g.fillStyle=FLOOR_PAL[R()*6|0];g.fill();
    g.lineWidth=2.5;g.strokeStyle=FLOOR_BG;g.stroke();
  }
  const v=g.createRadialGradient(260,360,120,260,360,460);
  v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(30,10,0,.3)');
  g.fillStyle=v;g.fillRect(0,0,W,H);
}

// ── utilitários ──────────────────────────────────────────
function circ(x,y,r,f,s,lw){ctx.beginPath();ctx.arc(x,y,r,0,2*PI);if(f){ctx.fillStyle=f;ctx.fill();}if(s){ctx.lineWidth=lw||2;ctx.strokeStyle=s;ctx.stroke();}}

function leafS(x,y,a,h,w){
  ctx.save();ctx.translate(x,y);ctx.rotate(a);
  ctx.beginPath();ctx.moveTo(-w,0);ctx.quadraticCurveTo(-w*.6,-h*.5,0,-h);ctx.quadraticCurveTo(w*.6,-h*.5,w,0);ctx.closePath();
  ctx.fillStyle='#2e7d32';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#e0c94a';ctx.stroke();
  ctx.restore();
}
function heart(x,y,s,a){
  ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(s,s);
  ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-9,-9,-18,3,0,16);ctx.bezierCurveTo(18,3,9,-9,0,0);
  ctx.fillStyle='#43a047';ctx.fill();ctx.strokeStyle='#d4e157';ctx.lineWidth=1;ctx.stroke();
  ctx.restore();
}

function plantsCanvas(){
  [90,420].forEach(x=>{
    ctx.fillStyle='#b5472f';ctx.beginPath();ctx.moveTo(x-24,696);ctx.lineTo(x+24,696);ctx.lineTo(x+17,722);ctx.lineTo(x-17,722);ctx.fill();
    ctx.fillStyle='#c4573a';ctx.fillRect(x-27,690,54,9);
    [[-.55,52],[-.28,78],[0,98],[.28,76],[.55,50]].forEach(([a,h])=>leafS(x,692,a,h,8));
  });
  [[8,1],[W-8,-1]].forEach(([x,s])=>{
    ctx.beginPath();ctx.moveTo(x,0);ctx.bezierCurveTo(x+s*14,50,x-s*10,100,x+s*6,175);
    ctx.strokeStyle='#2e7d32';ctx.lineWidth=2.5;ctx.stroke();
    for(let k=0;k<7;k++)heart(x+s*(k%2?9:-3),18+k*24,.9,s*(k%2?.4:-.4));
  });
}

// ── Pads e luzes ─────────────────────────────────────────
function drawLT(){
  const T=performance.now();
  pads.forEach(p=>{
    const a=.5+.5*Math.sin(T/150);
    ctx.fillStyle='rgba(255,210,63,'+(.5+.5*a)+')';
    for(let k=0;k<2;k++){
      const y=p.y+8-k*10;
      ctx.beginPath();ctx.moveTo(p.x-10,y);ctx.lineTo(p.x,y-9);ctx.lineTo(p.x+10,y);ctx.lineTo(p.x+10,y+4);ctx.lineTo(p.x,y-5);ctx.lineTo(p.x-10,y+4);ctx.fill();
    }
  });
  lights.forEach((l,i)=>{
    const on=l.on||Math.sin(T/260+i)>.8;
    if(on)circ(l.x,l.y,12,'rgba(255,228,94,.28)');
    circ(l.x,l.y,6,on?'#ffe45e':'#6b4a2a','#3b2314',2);
  });
  const C=['#ffd23f','#ff6f91','#3ddc84','#4fa8ff'];
  for(let i=1;i<36;i++){
    const a=PI+PI*i/36,x=260+231*Math.cos(a),y=250+231*Math.sin(a);
    const on=(i+(T/220|0))%3==0;
    if(on)circ(x,y,8,'rgba(255,255,255,.25)');
    circ(x,y,3.5,on?C[i%4]:'#5b3a22');
  }
}

// ── Bandeirinhas juninas ─────────────────────────────────
function flags(){
  const C=['#ffd23f','#3ddc84','#2f7fe0','#ff6f91','#fff3d6'],y0=t=>4+Math.sin(t*PI)*18;
  ctx.beginPath();for(let i=0;i<=40;i++)ctx[i?'lineTo':'moveTo'](i/40*W,y0(i/40));
  ctx.strokeStyle='#4a2a1a';ctx.lineWidth=1.5;ctx.stroke();
  for(let i=0;i<14;i++){
    const t=(i+.5)/14,x=t*W,y=y0(t);
    ctx.beginPath();ctx.moveTo(x-10,y);ctx.lineTo(x+10,y);ctx.lineTo(x,y+19);ctx.closePath();
    ctx.fillStyle=C[i%5];ctx.fill();
  }
}

// ── Bumpers ──────────────────────────────────────────────
function drawFiltro(k){
  const{x,y,r}=k,f=k.fl>0;
  circ(x+2,y+3,r+2,'rgba(40,10,0,.45)');
  circ(x,y,r,f?'#ffb066':'#c0683a','#7a3b1f',3);
  circ(x,y,r-7,null,'#8a4424',2);
  circ(x,y,r*.42,f?'#ffd9a8':'#a85a30','#7a3b1f',2);
  ctx.fillStyle='#e8d6b0';ctx.fillRect(x-4,y+r-8,8,11);
  ctx.fillStyle='#2f7fe0';ctx.fillRect(x-2,y+r-6,4,3);
  ctx.beginPath();ctx.arc(x,y,r-3,3.4,4.3);ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;ctx.stroke();
}
function drawCopo(k){
  const{x,y,r}=k,f=k.fl>0;
  circ(x+2,y+3,r+1,'rgba(40,10,0,.4)');
  circ(x,y,r,f?'rgba(255,255,255,.95)':'rgba(190,225,240,.85)','#fff',3);
  circ(x,y,r*.58,null,'rgba(255,255,255,.8)',2);
  for(let i=0;i<8;i++){
    const a=i*PI/4;
    ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r*.58,y+Math.sin(a)*r*.58);ctx.lineTo(x+Math.cos(a)*r*.95,y+Math.sin(a)*r*.95);
    ctx.strokeStyle='rgba(120,170,200,.8)';ctx.lineWidth=1.5;ctx.stroke();
  }
}
function drawBalde(k){
  const{x,y,r}=k,f=k.fl>0;
  circ(x+2,y+3,r+1,'rgba(40,10,0,.4)');
  circ(x,y,r,f?'#e3eaee':'#aeb7bd','#5d676d',3);
  circ(x,y,r*.72,'#2f6f8f','#4a565c',2);
  circ(x-3,y-3,r*.25,'rgba(255,255,255,.5)');
  ctx.beginPath();ctx.arc(x,y,r-1,3.6,5.8);ctx.strokeStyle='#3b4449';ctx.lineWidth=2;ctx.stroke();
}
function drawToco(k){
  const{x,y,r}=k,f=k.fl>0;
  circ(x+2,y+3,r+1,'rgba(40,10,0,.4)');
  circ(x,y,r,f?'#c98b4a':'#8a5a36','#4a2a1a',3);
  circ(x,y,r*.6,null,'#d9a566',1.5);
  circ(x,y,r*.25,null,'#d9a566',1.5);
}
function drawDog(k){
  const{x,y,r}=k,f=k.fl>0,w=Math.sin(performance.now()/90)*(f?.5:.08);
  ctx.save();ctx.translate(x,y);
  circ(2,3,r+2,'rgba(40,10,0,.4)');
  [-1,1].forEach(s=>{
    ctx.save();ctx.translate(s*r*.85,-r*.1);ctx.rotate(s*(.35+w));
    ctx.beginPath();ctx.ellipse(0,r*.25,r*.3,r*.62,0,0,2*PI);ctx.fillStyle='#9a5b1f';ctx.fill();ctx.restore();
  });
  circ(0,0,r*.92,f?'#f0a64f':'#d98d3a','#8a4f18',2);
  ctx.beginPath();ctx.ellipse(0,r*.32,r*.45,r*.34,0,0,2*PI);ctx.fillStyle='#f1c27d';ctx.fill();
  if(f){ctx.beginPath();ctx.ellipse(0,r*.62,r*.14,r*.2,0,0,2*PI);ctx.fillStyle='#ff6f91';ctx.fill();}
  circ(-r*.33,-r*.2,r*.1,'#1a0d05');circ(r*.33,-r*.2,r*.1,'#1a0d05');
  ctx.beginPath();ctx.ellipse(0,r*.14,r*.17,r*.11,0,0,2*PI);ctx.fillStyle='#1a0d05';ctx.fill();
  ctx.restore();
}

// ── Bambu (feixe de 3 colmos) ────────────────────────────
function drawBamboo(k){
  const {x,y,r}=k,f=k.fl>0;
  const T=performance.now(),sway=Math.sin(T/400)*0.04;
  circ(x+2,y+3,r+1,'rgba(40,10,0,.4)');
  [-0.65,0,0.65].forEach((off,i)=>{
    const sx=x+off*r*0.75, w=r*0.42, h=r*2.05;
    ctx.save();
    ctx.translate(sx,y);ctx.rotate(sway*(i-1));
    ctx.fillStyle='#3a5010';ctx.fillRect(-w/2,-h/2,w,h);
    const g=ctx.createLinearGradient(-w/2,0,w/2,0);
    g.addColorStop(0,'#4a6a1a');g.addColorStop(0.5,'#8aaa4a');g.addColorStop(1,'#4a6a1a');
    ctx.fillStyle=g;ctx.fillRect(-w/2+1,-h/2+1,w-2,h-2);
    for(let j=-1;j<=1;j++){
      ctx.fillStyle='#3a5010';
      ctx.fillRect(-w/2,j*h*0.33-w*0.12,w,w*0.24);
    }
    ctx.restore();
  });
  ctx.strokeStyle='#a8825a';ctx.lineWidth=3;
  ctx.beginPath();ctx.ellipse(x,y,r*0.95,r*0.42,0,0,PI*2);ctx.stroke();
  if(f)circ(x,y,r*1.1,'rgba(255,255,150,.15)');
}

// ── Chinelo (havaiana) ───────────────────────────────────
function drawChinelo(k){
  const {x,y,r}=k,f=k.fl>0;
  const T=performance.now();
  const wob=f?Math.sin(T/60)*0.15:0;
  circ(x+2,y+3,r+1,'rgba(40,10,0,.4)');
  ctx.save();ctx.translate(x,y);ctx.rotate(wob);
  ctx.beginPath();ctx.ellipse(0,0,r,r*0.75,0,0,PI*2);
  ctx.fillStyle=f?'#ffd23f':'#3ddc84';ctx.fill();
  ctx.strokeStyle='#1a5a2a';ctx.lineWidth=2.5;ctx.stroke();
  ctx.beginPath();ctx.ellipse(0,0,r*0.85,r*0.63,0,0,PI*2);
  ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=1.5;ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0,-r*0.1);ctx.lineTo(-r*0.5,-r*0.45);
  ctx.moveTo(0,-r*0.1);ctx.lineTo(r*0.5,-r*0.45);
  ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.lineCap='round';ctx.stroke();
  circ(0,-r*0.1,2.5,'#fff');
  ctx.restore();
  if(f)circ(x,y,r*1.15,'rgba(255,255,150,.2)');
}

// ── Portão de ferro (flipper) ────────────────────────────
function drawGate(f){
  const ang=f.dir==1?f.a:PI-f.a;
  ctx.save();ctx.translate(f.px,f.py);ctx.rotate(ang);
  const L=FL,Wd=16;
  ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(-1,-Wd/2+3,L+2,Wd);
  ctx.fillStyle='#6a4525';ctx.fillRect(-2,-Wd/2,L+4,Wd);
  ctx.fillStyle='#3a2515';ctx.fillRect(0,-Wd/2+1,L,Wd-2);
  for(let i=0;i<9;i++){
    const x=4+i*(L-8)/8;
    ctx.fillStyle='#2a1a10';ctx.fillRect(x-1.5,-Wd/2+2,3,Wd-4);
    ctx.fillStyle='#8a5a30';ctx.fillRect(x-1.5,-Wd/2+2,1,Wd-4);
  }
  ctx.fillStyle='#6a4525';
  for(let i=0;i<9;i++){
    const x=4+i*(L-8)/8;
    ctx.beginPath();ctx.moveTo(x-2,-Wd/2);ctx.lineTo(x,-Wd/2-2.5);ctx.lineTo(x+2,-Wd/2);ctx.fill();
    ctx.beginPath();ctx.moveTo(x-2,Wd/2);ctx.lineTo(x,Wd/2+2.5);ctx.lineTo(x+2,Wd/2);ctx.fill();
  }
  ctx.fillStyle='rgba(232,184,96,.85)';
  ctx.fillRect(2,-Wd/2+2,L-4,1);
  ctx.fillRect(2,Wd/2-3,L-4,1);
  ctx.fillStyle='rgba(240,200,120,.4)';ctx.fillRect(-2,-Wd/2,L+4,1);
  [1,L-1].forEach(x=>{
    ctx.strokeStyle='#3a2515';ctx.lineWidth=2;
    ctx.beginPath();ctx.arc(x,0,4,0,PI*2);ctx.stroke();
    ctx.fillStyle='#e8b860';ctx.beginPath();ctx.arc(x,0,1.5,0,PI*2);ctx.fill();
  });
  circ(0,0,5,'#6a4525','#2a1a10',2);
  circ(0,0,2.5,'#e8b860');
  circ(0,0,1,'#fff3d6');
  ctx.restore();
}

// ── Draw principal ───────────────────────────────────────
function draw(){
  ctx.drawImage(bg,0,0,W,H);

  // área de ralo
  ctx.fillStyle='#2a1810';
  ctx.beginPath();ctx.moveTo(20,520);ctx.lineTo(165,618);ctx.lineTo(355,618);ctx.lineTo(472,520);ctx.lineTo(472,H);ctx.lineTo(20,H);ctx.fill();
  ctx.fillStyle='rgba(255,210,63,.9)';ctx.font="22px 'Bowlby One',Impact,sans-serif";ctx.textAlign='center';
  ctx.fillText('PinBr',260,690);
  plantsCanvas();
  ctx.fillStyle='rgba(30,10,0,.25)';ctx.fillRect(473,250,26,410);

  // paredes
  walls.forEach((w,i)=>{
    ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(w[0],w[1]);ctx.lineTo(w[2],w[3]);
    const sl=w[6]==1,wd=w[6]==2,fl_=sl&&sling[w[0]<200?0:1]>0;
    ctx.strokeStyle=sl?(fl_?'#ffd23f':'#1f9d55'):wd?'#a8692f':'#4a2a1a';
    ctx.lineWidth=w[5]*2+(sl?0:2);ctx.stroke();
    if(!sl){ctx.strokeStyle=wd?'#d9a566':'#8a5a36';ctx.lineWidth=2;ctx.stroke();}
  });

  drawLT();

  // bumpers
  bumpers.forEach(k=>{
    k.t=='f'?drawFiltro(k):
    k.t=='c'?drawCopo(k):
    k.t=='b'?drawBalde(k):
    k.t=='w'?drawToco(k):
    k.t=='bam'?drawBamboo(k):
    k.t=='chin'?drawChinelo(k):
    drawDog(k);
    if(k.fl>0)k.fl--;
  });

  sling[0]>0&&sling[0]--;sling[1]>0&&sling[1]--;

  // portões (flippers)
  fl.forEach(drawGate);

  // mola do lançador
  const pull=power*28;
  ctx.fillStyle='#e8d6b0';ctx.fillRect(475,664+pull,22,56);
  ctx.strokeStyle='#7a3b1f';ctx.lineWidth=2;
  for(let i=0;i<5;i++){
    ctx.beginPath();
    ctx.moveTo(476,666+pull+i*(10-power*3));
    ctx.lineTo(496,666+pull+i*(10-power*3));
    ctx.stroke();
  }

  // bola
  if(state=='play'||state=='over'){
    const g=ctx.createRadialGradient(b.x-3,b.y-3,1,b.x,b.y,b.r);
    g.addColorStop(0,'#fff');g.addColorStop(.6,'#b8c4cc');g.addColorStop(1,'#56626b');
    circ(b.x,b.y,b.r,g,'#2b3338',1.5);
  }

  // pops
  pops=pops.filter(p=>p.l>0);
  ctx.font='bold 16px system-ui,sans-serif';
  pops.forEach(p=>{
    ctx.globalAlpha=Math.min(1,p.l/20);
    ctx.fillStyle='#fff3d6';ctx.strokeStyle='#4a2a1a';ctx.lineWidth=3;
    ctx.strokeText(p.t,p.x,p.y-(40-p.l)*.7);
    ctx.fillText(p.t,p.x,p.y-(40-p.l)*.7);
    p.l--;
  });
  ctx.globalAlpha=1;

  // hints de toque (bem sutis) na faixa inferior
  if(state==='play'){
    ctx.save();
    ctx.globalAlpha = 0.18;
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('◀', 110, 700);
    ctx.fillText('▶', 350, 700);
    if(b && b.x>474 && b.y>620) ctx.fillText('▲', 486, 700);
    ctx.restore();
  }

  // mensagem
  if(msgT>0){
    msgT--;
    ctx.font="16px 'Bowlby One',Impact,sans-serif";
    ctx.fillStyle='#fff3d6';ctx.strokeStyle='#4a2a1a';ctx.lineWidth=4;
    ctx.strokeText(msg,260,520);ctx.fillText(msg,260,520);
  }
}

buildBg();

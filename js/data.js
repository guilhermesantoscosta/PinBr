const W=520,H=720,PI=Math.PI;
const cv=document.getElementById('c'),ctx=cv.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2);
cv.width=W*dpr;cv.height=H*dpr;ctx.scale(dpr,dpr);
const $=id=>document.getElementById(id);

// ── Paleta do chão (mais clara) ───────────────────────────
const FLOOR_BG = '#e8dcc4';                                   // areia clara
const FLOOR_PAL = ['#d97757','#d4704d','#e08858','#dd8354','#e8926a','#d47550'];

// ── Paredes ───────────────────────────────────────────────
const walls=[];
const wl=(a,b,c,d,e=.5,th=3,k=0)=>walls.push([a,b,c,d,e,th,k]);
wl(20,250,20,520);wl(500,250,500,660);wl(472,275,472,660);wl(472,660,500,660);
for(let i=0;i<36;i++){const t1=PI+PI*i/36,t2=PI+PI*(i+1)/36;wl(260+240*Math.cos(t1),250+240*Math.sin(t1),260+240*Math.cos(t2),250+240*Math.sin(t2));}
wl(20,520,165,618,.4,4);wl(472,520,355,618,.4,4);
wl(60,430,115,520,1.4,5,1);wl(412,430,357,520,1.4,5,1);
wl(20,312,70,322,.3,4,2);wl(70,322,112,352,.3,4,2);wl(232,338,288,328,.6,4,2);

// ── Bumpers (com bamboo e chinelo) ────────────────────────
const bumpers=[
  {x:165,y:330,r:26,t:'f',p:100},{x:355,y:330,r:26,t:'f',p:100},{x:260,y:395,r:26,t:'f',p:100},
  {x:150,y:400,r:17,t:'c',p:50},{x:370,y:400,r:17,t:'c',p:50},{x:260,y:470,r:17,t:'c',p:50},
  {x:100,y:210,r:20,t:'b',p:75},{x:420,y:210,r:20,t:'b',p:75},
  {x:205,y:75,r:11,t:'w',p:30},{x:315,y:75,r:11,t:'w',p:30},
  {x:160,y:130,r:17,t:'c',p:50},{x:360,y:130,r:17,t:'c',p:50},
  {x:260,y:190,r:30,t:'d',p:500},
  // ─── NOVOS obstáculos ────────────────────────────
  {x:90,y:150,r:16,t:'bam',p:80},   // bambu topo-esq
  {x:430,y:150,r:16,t:'bam',p:80},  // bambu topo-dir
  {x:260,y:250,r:14,t:'bam',p:80},  // bambu central
  {x:100,y:380,r:15,t:'chin',p:120},// chinelo esq
  {x:420,y:380,r:15,t:'chin',p:120} // chinelo dir
];

// ── Flippers ──────────────────────────────────────────────
const fl=[{px:165,py:618,dir:1,a:.5,on:false},{px:355,py:618,dir:-1,a:.5,on:false}];
const FL=84,FW=7;

// ── Pads de impulso e luzes ───────────────────────────────
const pads=[200,320].map(x=>({x,y:485,cd:0}));
const lights=[150,190,330,370].map(x=>({x,y:255,on:false}));

// ── Estado do jogo ────────────────────────────────────────
let b,state='menu',score=0,balls=3,hi=0,power=0,charging=false;
let pops=[],sling=[0,0],dogHits=0,msg='',msgT=0;
try{hi=+localStorage.getItem('pinbr_hi')||0}catch(e){}
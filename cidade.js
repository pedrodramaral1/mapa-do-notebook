// A cidade fica sobre a planta real do Inspiron 15 3520 (manual de serviço da Dell): dobradiça em cima, processador no meio,
// os dois pentes de memória abaixo dele, ventoinha e Wi-Fi à esquerda, bateria embaixo. O lugar do disco e do Windows é escolha.
const $=i=>document.getElementById(i),cv=$('cv'),g=cv.getContext('2d'),COR=['#2ff5c3','#ffe45c','#ff8b3d','#ff3b5c'],PARADO=matchMedia('(prefers-reduced-motion:reduce)').matches;
const LARGA={W:1600,H:1010,z:1,b:{calor:[70,75,230,240],internet:[350,95,190,215],processador:[650,95,300,215],windows:[1060,95,460,215],memoria:[[360,400,540,185],[960,400,560,185]],claude:[70,390,220,195],disco:[70,690,400,235],bateria:[540,690,620,235],protecao:[1230,690,290,235]},
  ruas:[[[300,80],[330,62],[800,62],[800,90]],[[955,200],[1055,200]],[[720,315],[720,350],[600,350],[600,395]],[[880,315],[880,350],[1100,350],[1140,395]],[[295,490],[355,490]],[[905,490],[955,490]],[[1290,315],[1290,395]],[[180,590],[180,685]],[[620,590],[620,640],[700,685]],[[1360,590],[1360,685]],[[475,810],[535,810]],[[180,320],[180,385]],[[1165,810],[1225,810]],[[545,200],[645,200]]]};
const ALTA={W:900,H:1660,z:1.15,b:{calor:[50,95,215,235],processador:[300,95,225,235],windows:[610,95,240,235],memoria:[[50,440,385,215],[470,440,380,215]],claude:[50,755,350,210],internet:[460,755,390,210],disco:[50,1065,440,220],protecao:[550,1065,300,220],bateria:[50,1385,800,215]},
  ruas:[[[270,150],[296,150]],[[530,215],[605,215]],[[390,335],[390,375],[330,435]],[[480,335],[480,375],[620,375],[660,435]],[[720,335],[720,435]],[[438,570],[467,570]],[[200,660],[200,750]],[[640,660],[640,750]],[[405,860],[455,860]],[[200,970],[200,1060]],[[700,970],[700,1060]],[[495,1175],[545,1175]],[[250,1290],[250,1380]],[[700,1290],[700,1380]],[[150,335],[150,435]]]};
let chaoH=0,mexeu=0,D=null,Z=[],L=LARGA,sel=null,base=null,cam={x:0,y:0,k:1},alvo={x:0,y:0,k:1},carros=[],dpr=1,vw=0,vh=0,botoes={};
const sorte=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const de=id=>Z.find(z=>z.id===id),caixa=id=>{const r=L.b[id];if(typeof r[0]==='number')return r;const x=r[0][0],y=r[0][1],u=r[r.length-1];return [x,y,u[0]+u[2]-x,u[1]+u[3]-y]};

// prédio visto de cima e um pouco de frente: teto, fachada e janelas
function predio(c,x,y,w,d,h,luz,r,q='#d8fff8'){
  c.fillStyle='rgba(0,0,0,.45)';c.fillRect(x+5,y+6,w+h*.12,d);
  const f=c.createLinearGradient(0,y+d-h,0,y+d);f.addColorStop(0,'#141b20');f.addColorStop(1,'#090d10');c.fillStyle=f;c.fillRect(x,y+d-h,w,h);
  c.fillStyle='#1b252b';c.fillRect(x,y-h,w,d);c.fillStyle='#5fd9d0';c.fillRect(x,y-h,w,2);c.fillRect(x,y-h,2,d);c.fillStyle='#10171b';c.fillRect(x+w*.55,y-h+d*.3,w*.25,d*.35);
  const n=Math.max(1,Math.floor((w-6)/10)),a=(w-n*10+4)/2;for(let j=y+d-h+7;j<y+d-7;j+=11)for(let i=0;i<n;i++){const v=r();c.fillStyle=v<luz?q:'#06090b';c.globalAlpha=v<luz?.55+r()*.45:1;c.fillRect(x+a+i*10,j,6,6)}c.globalAlpha=1}
function halo(c,x,y,w,h,n){c.save();c.beginPath();c.roundRect(12,12,L.W-24,L.H-24,34);c.clip();c.shadowColor=COR[n];c.shadowBlur=(n?80:30)*c.getTransform().a;c.globalAlpha=n?.5:.16;c.fillStyle=COR[n];c.beginPath();c.roundRect(x+8,y+8,w-16,h-16,8);c.fill();c.restore()}
function chao(c,x,y,w,h,n){
  const cor=COR[n];c.fillStyle='#07090b';c.beginPath();c.roundRect(x,y,w,h,8);c.fill();c.strokeStyle=n?cor:'#1d5b58';c.globalAlpha=n?.95:.9;c.lineWidth=n?2.6:1.6;c.stroke();c.globalAlpha=1}

function pintar(){
  const e=Math.min(2.2,Math.max(1,(vw/L.W)*dpr*1.7));base=document.createElement('canvas');base.width=L.W*e;base.height=L.H*e;const c=base.getContext('2d');c.scale(e,e);const r=sorte(3520);
  // carcaça e placa
  c.fillStyle='#040506';c.beginPath();c.roundRect(12,12,L.W-24,L.H-24,34);c.fill();c.strokeStyle='#23292d';c.lineWidth=3;c.stroke();
  const fim=L===LARGA?630:1010;c.fillStyle='#05080a';c.beginPath();c.roundRect(32,38,L.W-64,(fim)-38,18);c.fill();
  for(const [x,y] of [[34,30],[L.W-34,30],[34,L.H-34],[L.W-34,L.H-34]]){c.fillStyle='#2c3439';c.beginPath();c.arc(x,y,7,0,7);c.fill();c.fillStyle='#040506';c.fillRect(x-5,y-1,10,2);c.fillRect(x-1,y-5,2,10)}
  c.strokeStyle='#123c3d';c.lineWidth=1.2;c.globalAlpha=.5;for(let i=0;i<70;i++){let x=50+r()*(L.W-100),y=60+r()*(fim-120);c.beginPath();c.moveTo(x,y);const s=r()<.5?-1:1;x+=s*(20+r()*70);c.lineTo(x,y);c.lineTo(x+s*16,y+16);c.lineTo(x+s*16,y+30+r()*50);c.stroke();c.fillStyle='#1d6a69';c.beginPath();c.arc(x+s*16,y+30,2.4,0,7);c.fill()}c.globalAlpha=1;
  for(const z of Z)for(const q of z.id==='memoria'?L.b.memoria:[caixa(z.id)])halo(c,...q,z.n);
  // ruas de cobre
  for(const u of L.ruas){c.lineJoin='round';for(const [k,t] of [['#04100f',17],['#167e78',13],['#030506',9]]){c.strokeStyle=k;c.lineWidth=t;c.beginPath();u.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()}}
  // memória: cada prédio é um programa, a altura é o que ele ocupa
  const mem=de('memoria'),ap=D.memoria.apps,mx=Math.max(3000,ap[0].mb);window.__pred=[];L.b.memoria.forEach((q,k)=>{chao(c,...q,mem.n);
    c.fillStyle='#3aa9a0';for(let i=q[0]+14;i<q[0]+q[2]-14;i+=9)c.fillRect(i,q[1]+q[3]-9,5,7);
    const meus=ap.filter((_,i)=>i%2===k),peso=meus.map(a=>.55+Math.sqrt(a.mb/mx)),t=peso.reduce((a,b)=>a+b,0),util=q[2]-24;let x=q[0]+12;meus.forEach((a,i)=>{const w=util*peso[i]/t-9,h=(16+145*Math.sqrt(a.mb/mx))*L.z,y=q[1]+q[3]-93;predio(c,x,y,w,58,h,.72,r);window.__pred.push({x:x+w/2,y:y-h,nome:a.nome,mb:a.mb,w});x+=w+9})});
  // processador
  const p=de('processador'),[px,py,pw,ph]=caixa('processador');chao(c,px,py,pw,ph,p.n);c.fillStyle='#0a1a1e';c.fillRect(px+18,py+18,pw-36,ph-36);const lu=.25+D.processador.uso/140,cx=px+pw/2,pb=py+ph-95;
  predio(c,cx-pw*.36,pb,pw*.2,50,52*L.z,lu,r);predio(c,cx+pw*.16,pb,pw*.2,50,66*L.z,lu,r);predio(c,cx-pw*.14,pb-16,pw*.28,64,125*L.z,lu,r);
  // Windows: a prefeitura
  const w=de('windows'),[wx,wy,ww,wh]=caixa('windows');chao(c,wx,wy,ww,wh,w.n);const wb=wy+wh-105,ry=wb+76-104*L.z;predio(c,wx+ww*.1,wb,ww*.8,56,40*L.z,.6,r);predio(c,wx+ww*.39,wb+8,ww*.22,54,104*L.z,.55,r);c.fillStyle='#121a1e';c.fillRect(wx+ww/2-18,ry-18,36,36);
  c.fillStyle='#eafffb';c.beginPath();c.arc(wx+ww/2,ry,13,0,7);c.fill();const h=new Date(D.quando),ang=(v,t)=>[wx+ww/2+Math.sin(v)*t,ry-Math.cos(v)*t];c.strokeStyle='#030506';c.lineWidth=2;for(const [v,t] of [[(h.getHours()%12+h.getMinutes()/60)*Math.PI/6,7],[h.getMinutes()*Math.PI/30,10]]){c.beginPath();c.moveTo(wx+ww/2,ry);c.lineTo(...ang(v,t));c.stroke()}
  // Claude: uma antena por sessão
  const a=de('claude'),[ax,ay,aw,ah]=caixa('claude');chao(c,ax,ay,aw,ah,a.n);const na=Math.min(12,D.claude.sessoes),col=Math.min(na,4)||1;window.__ant=[];for(let i=0;i<na;i++){const x=ax+aw*(i%col+.5)/col,y=ay+ah-62-Math.floor(i/col)*30,t=(82-Math.floor(i/col)*10)*L.z;predio(c,x-15,y,30,20,18,.6,r);c.strokeStyle='#9fc4c6';c.lineWidth=1.6;c.beginPath();c.moveTo(x-8,y-14);c.lineTo(x,y-t);c.lineTo(x+8,y-14);for(let j=1;j<5;j++){c.moveTo(x-8+j*1.6,y-14-j*(t-14)/5);c.lineTo(x+8-j*1.6,y-14-j*(t-14)/5)}c.stroke();window.__ant.push([x,y-t])}
  // calor: a ventoinha de verdade (gira em quadro()); internet: torre com ondas; proteção: muralha de quatro guardas
  chao(c,...caixa('calor'),de('calor').n);
  const it=de('internet'),[ix,iy,iw,ih]=caixa('internet');chao(c,ix,iy,iw,ih,it.n);{const x=ix+iw/2,y=iy+ih-66,t=iy+52;predio(c,x-30,y-4,60,30,26,.6,r);c.strokeStyle='#a9d2d2';c.lineWidth=2.4;c.beginPath();c.moveTo(x-15,y-22);c.lineTo(x,t);c.lineTo(x+15,y-22);for(let j=1;j<5;j++){const a=15*(1-j/5),b=15*(1-(j-1)/5),yj=y-22-j*(y-22-t)/5,yi=y-22-(j-1)*(y-22-t)/5;c.moveTo(x-b,yi);c.lineTo(x+a,yj);c.moveTo(x+b,yi);c.lineTo(x-a,yj)}c.stroke();window.__torre=[x,t]}
  const pt=de('protecao'),[qx,qy,qw,qh]=caixa('protecao'),X=D.protecao||{};chao(c,qx,qy,qw,qh,pt.n);{const ok=[X.antivirus,(X.vacinaDias||0)<=3,X.restauracao,(X.varreduraDias||0)<=14],m=26,T=[[qx+m,qy+48],[qx+qw-m-38,qy+48],[qx+m,qy+qh-98],[qx+qw-m-38,qy+qh-98]];
    const muro=(x,y,w,h,v)=>{if(v){c.fillStyle='#10171b';c.fillRect(x+3,y+4,w,h);c.fillStyle='#24464b';c.fillRect(x,y,w,h);c.fillStyle='#3f7f84';for(let k=0;k<Math.max(w,h);k+=14)w>h?c.fillRect(x+k,y-4,8,5):c.fillRect(x-1,y+k,w+2,7)}else{c.setLineDash([6,8]);c.strokeStyle='#66757c';c.lineWidth=2.5;c.strokeRect(x,y,w,h);c.setLineDash([])}};
    muro(qx+m+38,qy+58,qw-2*m-76,12,ok[0]);muro(qx+qw-m-26,qy+72,12,qh-172,ok[1]);muro(qx+m+14,qy+72,12,qh-172,ok[2]);muro(qx+m+38,qy+qh-88,qw-2*m-76,12,ok[3]);T.forEach(([x,y],k)=>ok[k]?predio(c,x,y,38,26,30,.8,r):(c.setLineDash([5,6]),c.strokeStyle='#66757c',c.lineWidth=2.5,c.strokeRect(x,y-28,38,54),c.setLineDash([])));predio(c,qx+qw/2-22,qy+qh/2-14,44,24,26,.9,r)}
  // disco: galpões, acesos na parte ocupada
  const s=de('disco'),[sx,sy,sw,sh]=caixa('disco');chao(c,sx,sy,sw,sh,s.n);const N=21,uso=1-D.disco.livreGB/D.disco.totalGB;for(let i=0;i<N;i++){const cl=i%7,li=Math.floor(i/7),lw=(sw-28)/7;predio(c,sx+14+cl*lw+3,sy+34+li*(sh-79)/3,lw-9,26,17,i<uso*N?1:0,r)}
  // bateria: três células; a carga é a luz, o gasto é o trecho que não acende mais
  const b=de('bateria'),[bx,by,bw,bh]=caixa('bateria');chao(c,bx,by,bw,bh,b.n);const cw=(bw-40)/3,sd=(D.bateria.saude||100)/100;for(let i=0;i<3;i++){const x=bx+14+i*(cw+6),y=by+20,al=bh-84,vivo=cw*sd,q=vivo*D.bateria.carga/100;c.fillStyle='#05090a';c.beginPath();c.roundRect(x,y,cw,al,6);c.fill();const f=c.createLinearGradient(0,y,0,y+al);f.addColorStop(0,'#c9fff2');f.addColorStop(.5,'#22cdb0');f.addColorStop(1,'#0b5a55');c.fillStyle=f;c.beginPath();c.roundRect(x+4,y+4,Math.max(4,q-8),al-8,4);c.fill();c.fillStyle='rgba(0,10,10,.45)';for(let j=x+22;j<x+q-8;j+=22)c.fillRect(j,y+4,3,al-8);
    c.save();c.beginPath();c.rect(x+vivo,y+3,cw-vivo-3,al-6);c.clip();c.strokeStyle='#2b3439';c.lineWidth=2;for(let j=-al;j<cw;j+=11){c.beginPath();c.moveTo(x+vivo+j,y+al);c.lineTo(x+vivo+j+al,y);c.stroke()}c.restore()}
  const n=PARADO||D.caiu?0:Math.round(10+D.processador.uso*.7);carros=Array.from({length:n},(_,i)=>({u:i%L.ruas.length,t:r(),v:(.6+r()*.6)*(r()<.5?-1:1)}));
}
const ponto=(u,t)=>{let tot=0;const s=u.slice(1).map((p,i)=>{const d=Math.hypot(p[0]-u[i][0],p[1]-u[i][1]);tot+=d;return d});let k=t*tot;for(let i=0;i<s.length;i++){if(k<=s[i]||i===s.length-1){const f=k/s[i];return [u[i][0]+(u[i+1][0]-u[i][0])*f,u[i][1]+(u[i+1][1]-u[i][1])*f]}k-=s[i]}};

// barra larga ou encolhida: vale a escolha dele; sem escolha, larga só em tela grande
{let c;try{c=localStorage.getItem('mapa.barra')}catch{}document.documentElement.classList.toggle('larga',c?c==='larga':innerWidth>=1200)}
function mirar(){
  const lado=innerWidth>=900,topo=lado?76:Math.max(62,document.querySelector('header').offsetHeight),ab=document.body.classList.contains('perto'),pw=lado&&ab?vw-400:vw,ph=!lado&&ab&&sel?vh-Math.min(vh*.66,$('ficha').offsetHeight):vh;
  const k0=Math.min((pw-(lado?40:0))/L.W,(vh-chaoH-topo-(lado?14:8))/L.H);
  if(!sel)alvo={k:k0,x:(pw-L.W*k0)/2,y:topo+(vh-chaoH-topo-L.H*k0)/2};
  else{const [x,y,w,h]=caixa(sel),k=Math.min(k0*(lado?1.6:1.75),(pw-24)/w,(ph-topo)/(h+80));alvo={k,x:pw/2-(x+w/2)*k,y:topo+(ph-topo)/2-(y+h/2+(lado?-20:16/k))*k}}
  if(PARADO)cam={...alvo}}
function quadro(ms){
  const t=ms/1000,f=PARADO||ms-mexeu>45000?1:.11;for(const i of ['x','y','k'])cam[i]+=(alvo[i]-cam[i])*f;
  g.setTransform(1,0,0,1,0,0);g.fillStyle='#000000';g.fillRect(0,0,cv.width,cv.height);if(!base)return;const s=cam.k*dpr;g.setTransform(s,0,0,s,cam.x*dpr,cam.y*dpr);g.drawImage(base,0,0,L.W,L.H);
  // ventoinha, no ritmo do processador
  const [kx,ky,kw,kh]=caixa('calor'),vx=kx+kw/2,vy=ky+kh/2-14,vr=Math.min(kw,kh)/2-20;g.fillStyle='#05080a';g.beginPath();g.arc(vx,vy,vr,0,7);g.fill();g.strokeStyle='#2a3a40';g.lineWidth=4;g.stroke();g.save();g.translate(vx,vy);g.rotate(PARADO?0:t*(.5+D.processador.uso/18));g.fillStyle='#1c2a30';for(let i=0;i<11;i++){g.rotate(Math.PI*2/11);g.beginPath();g.moveTo(vr*.28,0);g.quadraticCurveTo(vr*.6,-vr*.22,vr*.9,-vr*.06);g.lineTo(vr*.88,vr*.1);g.quadraticCurveTo(vr*.6,-vr*.02,vr*.28,vr*.12);g.fill()}g.restore();g.fillStyle='#2c3d44';g.beginPath();g.arc(vx,vy,vr*.27,0,7);g.fill();
  for(const c of carros){c.t+=c.v*.0045;if(c.t>1)c.t=0;if(c.t<0)c.t=1;const [x,y]=ponto(L.ruas[c.u],c.t);g.fillStyle=c.v>0?'#e6fffb':'#ff6b57';g.beginPath();g.arc(x,y+(c.v>0?-2.4:2.4),2.3,0,7);g.fill()}
  const pisca=PARADO?1:.35+.65*Math.max(0,Math.sin(t*2.4));g.fillStyle='#ff3b5c';g.globalAlpha=pisca;for(const [x,y] of window.__ant){g.beginPath();g.arc(x,y,3.4,0,7);g.fill()}g.globalAlpha=1;
  // guindaste enquanto o Windows está em reparo
  if(D.windows.reparando){const [x,y,w]=caixa('windows'),bx=x+w*.84,by=y+L.b.windows[3]-97,a=PARADO?.4:Math.sin(t*.35)*.9;g.strokeStyle='#ffb13d';g.lineWidth=3.5;g.beginPath();g.moveTo(bx,by);g.lineTo(bx,by-112*L.z);const px=bx-Math.cos(a)*w*.36,py=by-108*L.z+Math.sin(a)*16;g.moveTo(bx+Math.cos(a)*24,by-108*L.z-Math.sin(a)*4);g.lineTo(px,py);g.stroke();g.lineWidth=1.3;g.beginPath();g.moveTo(px+8,py);g.lineTo(px+8,py+30);g.stroke();g.fillStyle='#ffb13d';g.fillRect(px+2,py+30,12,8)}
  {const [x,y]=window.__torre,i=D.internet||{},n=i.ms==null?0:i.ms<60?3:i.ms<150?2:1;g.strokeStyle='#e6fffb';g.lineWidth=2.6;for(let k=1;k<=n;k++){g.globalAlpha=PARADO?.8:.3+.7*Math.max(0,Math.sin(t*3-k*.9));for(const a of [-Math.PI/2.6,Math.PI-Math.PI/2.6]){g.beginPath();g.arc(x,y,k*13,a+.35,a+1.6);g.stroke()}}g.globalAlpha=1;g.fillStyle='#e6fffb';g.beginPath();g.arc(x,y,4,0,7);g.fill()}
  // quem precisa de cuidado respira
  for(const z of Z)if(z.n>1)for(const q of z.id==='memoria'?L.b.memoria:[caixa(z.id)]){g.strokeStyle=COR[z.n];g.lineWidth=7;g.globalAlpha=PARADO?.4:.18+.32*(.5+.5*Math.sin(t*(z.n>2?4:2)));g.beginPath();g.roundRect(q[0]-5,q[1]-5,q[2]+10,q[3]+10,12);g.stroke();g.globalAlpha=1}
  // nome dos 6 maiores: quem bateria no vizinho sobe um degrau, com um fio até o próprio prédio
  if(D.caiu){g.fillStyle='rgba(2,4,3,.8)';g.fillRect(0,0,L.W,L.H)}
  if(sel==='memoria'){const px=(innerWidth>=900?14:13)/cam.k,al=px*1.45,ps=[],lim=(innerWidth>=900?vw-400:vw);g.textAlign='left';g.font=`650 ${px}px Instrument`;
    for(const p of window.__pred.slice().sort((a,b)=>b.mb-a.mb).slice(0,6).sort((a,b)=>b.x-a.x)){const tx=p.nome.replace('Atualização do','Atualiza').replace('Serviços do Windows','Serviços'),w=g.measureText(tx).width+10/cam.k,x=Math.max((6-cam.x)/cam.k,Math.min((lim-6-cam.x)/cam.k-w,p.x-w/2));let y=p.y-al-px*.5;while(ps.some(q=>x<q.x+q.w+4/cam.k&&q.x<x+w+4/cam.k&&y<q.y+al+3/cam.k&&q.y<y+al+3/cam.k))y-=al*.5;ps.push({x,y,w,tx,p})}
    window.__nomes=ps;g.strokeStyle='#f4f8fa';g.lineWidth=1.2/cam.k;for(const q of ps){g.beginPath();g.moveTo(q.p.x,q.y+al);g.lineTo(q.p.x,q.p.y+2);g.stroke()}
    for(const q of ps){g.fillStyle='rgba(0,0,0,.9)';g.fillRect(q.x,q.y,q.w,al);g.fillStyle='#f4f8fa';g.fillText(q.tx,q.x+5/cam.k,q.y+px*1.06)}}
  for(const z of Z){const b=botoes[z.id],[x,y,w,h]=caixa(z.id),bw=b.offsetWidth,bh=b.offsetHeight;let X=z.id==='calor'&&L===ALTA&&!sel?cam.x+x*cam.k-14:cam.x+(x+w/2)*cam.k-bw/2,Y=cam.y+(y+h)*cam.k-bh*.55;if(L===ALTA&&!sel){if(z.id==='windows')X=cam.x+(x+w)*cam.k-bw+12;if(z.id==='processador'){const e=Math.max(3,cam.x+L.b.calor[0]*cam.k-14)+botoes.calor.offsetWidth,q=L.b.windows,r=Math.min(vw-6,cam.x+(q[0]+q[2])*cam.k+12)-botoes.windows.offsetWidth;X=(e+r-bw)/2}}X=Math.max(3,Math.min((sel?1e5:vw)-bw-6,X));b.style.transform=`translate(${X}px,${Y}px)`}
}
let ult=0;function roda(ms){if(!document.hidden&&ms-ult>(ms-mexeu>45000?120:31)){ult=ms;quadro(ms)}requestAnimationFrame(roda)}

function medida(){dpr=Math.min(2,devicePixelRatio||1);vw=$('mapa').clientWidth;vh=$('mapa').clientHeight;cv.width=vw*dpr;cv.height=vh*dpr;chaoH=$('tempo').hidden?0:$('tempo').offsetHeight;L=vw/vh>1?LARGA:ALTA;if(D)pintar();mirar()}
cv.onclick=e=>{const x=(e.offsetX-cam.x)/cam.k,y=(e.offsetY-cam.y)/cam.k,z=Z.find(z=>{const [a,b,w,h]=caixa(z.id);return x>a&&x<a+w&&y>b&&y<b+h});abrir(z&&z.id!==sel?z.id:null)};
for(const e of ['pointerdown','pointermove','keydown'])addEventListener(e,()=>mexeu=performance.now(),{passive:true});

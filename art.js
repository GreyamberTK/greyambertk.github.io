const about=document.querySelector('dialog');
document.querySelector('#about').onclick=()=>about.showModal();
about.onclick=e=>{if(e.target===about && !about.matches(':hover')) about.close()};
function draw(canvas){
 const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,2);
 canvas.width=w*d;canvas.height=h*d;
 const c=canvas.getContext('2d');c.scale(d,d);
 const {sin,cos,exp,PI}=Math;
 let seed=731;
 const random=()=> (seed=seed*16807%2147483647)/2147483647;
 for(let i=0;i<570;i++){
  c.fillStyle=i%6?'#91d7d859':'#ffc07baf';
  c.fillRect(random()*w,random()*h,random()*1.7,1.3);
 }
 if(canvas.closest('.lab')){
  c.translate(w*.53,h*.47);
  for(let i=0;i<42;i++){
   c.beginPath();c.ellipse(0,0,w*.38,h*.16,i*.075,0,PI*2);
   c.strokeStyle=i%4?'#54e9cb66':'#ffb75a99';c.stroke();
  }
  c.shadowBlur=24;c.shadowColor='#ff9922';c.fillStyle='#ffd283';
  c.beginPath();c.arc(0,0,9,0,PI*2);c.fill();return
 }
 for(let i=0;i<74;i++){
  const t=i/73;
  c.beginPath();
  for(let x=0;x<w;x+=2){
   const u=x/w;
   const y=h*(.49+t*.26+.054*sin(14*u+5*t)-.43*exp(-((u-.65+.26*t)**2)/.017)*sin(1+3*t)-.21*exp(-((u-.24-.6*t)**2)/.016)*sin(t*3.1));
   c.lineTo(x,y);
   if(random()<.009){c.fillStyle='#ffbc62';c.fillRect(x,y,1.6,1.6)}
  }
  c.strokeStyle=i>55?'#efac5466':'#55e4cc70';c.lineWidth=.7;c.stroke()
 }
}
const observer=new ResizeObserver(entries=>entries.forEach(e=>draw(e.target)));
document.querySelectorAll('canvas').forEach(el=>observer.observe(el));

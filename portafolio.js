const id = key => document.getElementById(key);
function menu(open){
  id('nav').classList.toggle('open',open);
  id('menu').setAttribute('aria-expanded',String(open));
  id('menu').textContent=open?'Cerrar ×':'Menú ☰';
}
id('menu').onclick=()=>menu(!id('nav').classList.contains('open'));
document.addEventListener('click',e=>{if(e.target!==id('menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&id('nav').classList.contains('open')){menu(false);id('menu').focus()}});
id('year').textContent=new Date().getFullYear();
id('whatsapp').onsubmit=e=>{
  e.preventDefault();
  window.open('https://wa.me/523315274798?text='+encodeURIComponent(id('whatsapp-msg').value.trim()),'_blank','noopener,noreferrer');
};

const topBar=document.querySelector('header');
function glassOnScroll(){topBar.classList.toggle('scrolled',window.scrollY>8)}
window.addEventListener('scroll',glassOnScroll,{passive:true});
window.addEventListener('pageshow',glassOnScroll);
glassOnScroll();

// La superficie se dibuja de nuevo solo mientras la portada está visible.
(function interactiveWave(){
  const hero=id('hero'),canvas=hero.querySelector('canvas'),ctx=canvas.getContext('2d');
  if(!ctx)return;
  const control=id('motion'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let paused=reduce.matches,visible=true,raf=0,previous=0,time=0;
  let width=0,height=0,columns=0,rows=0,amplitude=0;
  const pointer={x:0,y:0,tx:0,ty:0,strength:0,active:false};
  function paint(){
    ctx.clearRect(0,0,width,height);
    const mobile=width<=700, reach=mobile?120:Math.min(280,width*.24);
    const center=height-amplitude*.64;
    const focus=pointer.strength;
    for(let j=0;j<rows;j++){
      const z=j/(rows-1);
      const phase=2.4*z+time*.6;
      const depth=(z-.5)*.78;
      const radius=(mobile?.85:1.04)+z*.67;
      ctx.fillStyle='rgba('+Math.round(37+59*z)+','+Math.round(117+95*z)+',255,'+(.31+.54*z)+')';
      ctx.beginPath();
      for(let i=-3;i<=columns+3;i++){
        const u=i/columns;
        let x=u*width+Math.sin(z*2.8+time*.35+u*5)*amplitude*.12;
        const y0=center+amplitude*(depth+.50*Math.sin(u*7.45+phase-.95)+.23*Math.cos(12*u-phase*1.25)+.10*Math.sin(4*u+time*.34));
        const dx=x-pointer.x;
        const effect=focus*Math.exp(-dx*dx/(2*reach*reach));
        const pull=Math.max(-1,Math.min(.65,(pointer.y-y0)/height*2));
        const y=y0+effect*amplitude*(.65*pull+.2*Math.sin(dx/reach*4-time*2.2+j*.09));
        x+=effect*dx*.12;
        if(y>height+4||x< -4||x>width+4)continue;
        const r=radius*(1+.38*effect);
        ctx.moveTo(x+r,y);
        ctx.arc(x,y,r,0,Math.PI*2);
      }
      ctx.fill();
    }
  }
  function resize(){
    width=canvas.clientWidth;height=canvas.clientHeight;
    const scale=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale);
    ctx.setTransform(scale,0,0,scale,0,0);
    columns=Math.min(220,Math.ceil(width/(width<=700?7:10)));
    rows=width<=700?24:34;
    amplitude=Math.min(width<=700?88:148,height*.19);
    paint();
  }
  function tick(now){
    raf=requestAnimationFrame(tick);
    if(previous&&now-previous<1000/36)return;
    const dt=previous?Math.min(.06,(now-previous)/1000):0;
    previous=now;time+=dt;
    const ease=1-Math.exp(-dt*8);
    pointer.x+=(pointer.tx-pointer.x)*ease;
    pointer.y+=(pointer.ty-pointer.y)*ease;
    pointer.strength+=((pointer.active?1:0)-pointer.strength)*ease;
    paint();
  }
  function sync(){
    cancelAnimationFrame(raf);previous=0;
    control.classList.toggle('paused',paused);
    control.title=paused?'Activar animación':'Pausar animación';
    control.setAttribute('aria-label',control.title);
    if(visible&&!paused&&!document.hidden)raf=requestAnimationFrame(tick);
  }
  function move(e){
    if(paused)return;
    const bounds=hero.getBoundingClientRect();
    pointer.tx=e.clientX-bounds.left;pointer.ty=e.clientY-bounds.top;
    if(pointer.strength<.01){pointer.x=pointer.tx;pointer.y=pointer.ty}
    pointer.active=true;
  }
  hero.addEventListener('pointermove',move,{passive:true});
  hero.addEventListener('pointerdown',move,{passive:true});
  for(const event of ['pointerleave','pointercancel','pointerup']){
    hero.addEventListener(event,e=>{if(event!=='pointerup'||e.pointerType==='touch')pointer.active=false});
  }
  control.hidden=false;
  control.onclick=()=>{paused=!paused;sync()};
  reduce.addEventListener('change',()=>{paused=reduce.matches;sync()});
  document.addEventListener('visibilitychange',sync);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(hero);
  new ResizeObserver(resize).observe(hero);
  resize();sync();
})();

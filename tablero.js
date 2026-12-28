// Las imágenes y los textos se editan en el HTML de cada proyecto.
const id = key => document.getElementById(key);
const gallery = id('gallery');
const reports = [...document.querySelectorAll('.report')];
const current = {
  vistas:reports.map(report=>({
    imagen:report.querySelector('img').src,
    pregunta:report.querySelector('h3').textContent,
    muestra:report.querySelector('.shows').textContent,
    utilidad:report.querySelector('.use').textContent
  }))
};
let page=0;
id('year').textContent=new Date().getFullYear();
id('gTitle').textContent=document.querySelector('h1').textContent;
reports.forEach((report,i)=>{
  report.querySelector('.picture').onclick=()=>{renderView(i);gallery.showModal()};
});
function zoom(enabled){
  gallery.classList.toggle('large',enabled);
  id('zoom').textContent=enabled?'Ajustar imagen':'Ampliar imagen';
  id('full').setAttribute('aria-label',id('zoom').textContent);
  id('full').setAttribute('aria-pressed',String(enabled));
  id('full').scrollLeft=0;
  id('full').scrollTop=0;
}
function renderView(index){
  page=(index+current.vistas.length)%current.vistas.length;
  const v=current.vistas[page];
  zoom(false);
  id('view').src=v.imagen;
  id('view').alt=v.muestra;
  id('count').textContent='Vista '+(page+1)+' de '+current.vistas.length;
  id('question').textContent=v.pregunta;
  id('shows').textContent=v.muestra;
  id('use').textContent=v.utilidad;
  gallery.scrollTop=0;
}
id('close').onclick=()=>gallery.close();
id('prev').onclick=()=>renderView(page-1);
id('next').onclick=()=>renderView(page+1);
id('full').onclick=id('zoom').onclick=()=>{zoom(!gallery.classList.contains('large'));gallery.scrollTop=0};
gallery.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();renderView(page+(e.key==='ArrowRight'?1:-1))}
});
gallery.onclick=e=>{
  const r=gallery.getBoundingClientRect();
  if(e.target===gallery&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))gallery.close();
};
const topBar=document.querySelector('header');
function glassOnScroll(){topBar.classList.toggle('scrolled',window.scrollY>8)}
window.addEventListener('scroll',glassOnScroll,{passive:true});
window.addEventListener('pageshow',glassOnScroll);
glassOnScroll();


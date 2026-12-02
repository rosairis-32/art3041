{
/* Shared: lightbox for any [data-zoom] image, scroller arrows, active nav link */
const lb=document.createElement('div');
lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Enlarged image');
lb.innerHTML='<button type="button">Close ✕</button><img alt=""><p></p>';
document.body.appendChild(lb);
const lbImg=lb.querySelector('img'),lbCap=lb.querySelector('p'),lbBtn=lb.querySelector('button');
let last=null;
const open=el=>{last=el;const img=el.tagName==='IMG'?el:el.querySelector('img');lbImg.src=el.dataset.zoom||img.src;lbImg.alt=img?img.alt:'';lbCap.textContent=el.dataset.cap||(img?img.alt:'');lb.classList.add('open');lbBtn.focus()};
const close=()=>{if(!lb.classList.contains('open'))return;lb.classList.remove('open');if(last)last.focus()};
document.addEventListener('click',e=>{
  if(e.target.closest('.lb')){close();return}
  const z=e.target.closest('[data-zoom]');if(z){e.preventDefault();open(z)}
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')close();
  if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('[data-zoom]')){e.preventDefault();open(e.target)}
});
document.querySelectorAll('[data-zoom]').forEach(el=>{if(!el.hasAttribute('tabindex'))el.tabIndex=0;el.setAttribute('role','button')});

document.querySelectorAll('[data-scroll]').forEach(box=>{
  const sc=document.getElementById(box.dataset.scroll);if(!sc)return;
  const step=d=>{const k=sc.firstElementChild;const w=k?k.getBoundingClientRect().width+22:300;sc.scrollBy({left:d*w,behavior:'smooth'})};
  box.querySelector('.prev').addEventListener('click',()=>step(-1));
  box.querySelector('.next').addEventListener('click',()=>step(1));
  sc.tabIndex=0;sc.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();step(1)}if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}});
});

const links=[...document.querySelectorAll('.links a[href^="#"]')];
if('IntersectionObserver' in window&&links.length){
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+en.target.id))}}),{rootMargin:'-45% 0px -50% 0px'});
  links.forEach(a=>{const t=document.querySelector(a.getAttribute('href'));if(t)io.observe(t)});
}
}

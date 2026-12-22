const menu=document.querySelector('#menu'),nav=document.querySelector('#nav');
menu.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){
    entry.target.classList.add('visible');
    entry.target.querySelectorAll?.('.cards article').forEach((card,index)=>{
      card.style.animationDelay=`${index*110}ms`;
      card.style.animationPlayState='running';
    });
    observer.unobserve(entry.target);
  }
}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
document.querySelectorAll('.reveal,.section').forEach(el=>observer.observe(el));

// Subtle pointer-following glow on cards, without affecting touch devices.
if(window.matchMedia('(pointer:fine)').matches){
  document.querySelectorAll('.cards article,.contact').forEach(card=>{
    card.addEventListener('pointermove',event=>{
      const rect=card.getBoundingClientRect();
      card.style.setProperty('--mouse-x',`${event.clientX-rect.left}px`);
      card.style.setProperty('--mouse-y',`${event.clientY-rect.top}px`);
    });
  });
}

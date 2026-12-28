const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
const observer=new IntersectionObserver(entries=>entries.forEach((entry,i)=>{if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target)}}),{threshold:.12});
$$('.reveal').forEach(el=>observer.observe(el));
const skillObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){const chips=$$('.skill-chip');chips.forEach((chip,i)=>setTimeout(()=>chip.classList.add('visible'),i*115));skillObserver.unobserve(entry.target)}}),{threshold:.22});
skillObserver.observe($('#skillsStage'));
const langSwitch=$('#langSwitch');
let language=localStorage.getItem('portfolio-language')||'fa';
function setLanguage(next){language=next;localStorage.setItem('portfolio-language',next);$$('a.project-arrow').forEach(a=>{const url=new URL(a.href);url.searchParams.set('lang',next);a.href=url.href;});document.documentElement.lang=next;document.documentElement.dir=next==='fa'?'rtl':'ltr';document.body.setAttribute('dir',next==='fa'?'rtl':'ltr');document.body.setAttribute('lang',next);$$('[data-fa][data-en]').forEach(el=>{el.innerHTML=el.dataset[next]});langSwitch.textContent=next==='fa'?'EN':'فا';}
setLanguage(language);
langSwitch.addEventListener('click',()=>setLanguage(language==='fa'?'en':'fa'));
$$('a.project-arrow').forEach(a=>{const url=new URL(a.href);url.searchParams.set('lang',language);a.href=url.href;});
$$('a.project-arrow').forEach(a=>a.addEventListener('click',()=>localStorage.setItem('portfolio-language',language)));
$('#menuToggle').addEventListener('click',()=>$('#mobileMenu').classList.toggle('open'));
$$('#mobileMenu a').forEach(a=>a.addEventListener('click',()=>$('#mobileMenu').classList.remove('open')));
const progress=$('#progress');
function onScroll(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%';}
addEventListener('scroll',onScroll,{passive:true});onScroll();
// Each project card is a single, keyboard-accessible entry point.
$$('.project-card').forEach(card=>{
  const link=$('a.project-arrow',card);
  if(!link) return;
  card.setAttribute('role','link');
  card.setAttribute('tabindex','0');
  card.setAttribute('aria-label',`Open ${$('h3',card)?.textContent || 'project'} case study`);
  card.addEventListener('click',event=>{
    if(event.target.closest('a,button')) return;
    location.href=link.href;
  });
  card.addEventListener('keydown',event=>{
    if(event.key==='Enter' || event.key===' '){event.preventDefault();location.href=link.href;}
  });
});
// Smooth anchor behavior for sticky header.
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const target=$(a.getAttribute('href'));if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth',block:'start'});}}));

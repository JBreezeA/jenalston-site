/* Close the Expertise dropdown on outside click, Esc, or scroll on phones */
document.addEventListener('click',function(e){document.querySelectorAll('details.nav-dd[open]').forEach(function(d){if(!d.contains(e.target))d.removeAttribute('open')})});document.addEventListener('keydown',function(e){if(e.key==='Escape')document.querySelectorAll('details.nav-dd[open]').forEach(function(d){d.removeAttribute('open')})});window.addEventListener('scroll',function(){if(window.innerWidth<=640)document.querySelectorAll('details.nav-dd[open]').forEach(function(d){d.removeAttribute('open')})},{passive:true});

/* Mobile menu toggle */
(function(){var b=document.querySelector('.nav-toggle'),m=document.getElementById('nav-links');if(!b||!m)return;
function set(o){b.setAttribute('aria-expanded',o?'true':'false');m.classList.toggle('open',o);}
b.addEventListener('click',function(){set(b.getAttribute('aria-expanded')!=='true');});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('open')){set(false);b.focus();}});
document.addEventListener('click',function(e){if(m.classList.contains('open')&&!m.contains(e.target)&&!b.contains(e.target))set(false);});
window.addEventListener('resize',function(){if(window.innerWidth>760)set(false);});})();

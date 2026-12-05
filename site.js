(function(){
var b=document.getElementById('menubtn'),m=document.getElementById('mnav');
if(b&&m){b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');document.documentElement.classList.toggle('lock',o);});
window.addEventListener('resize',function(){if(window.innerWidth>900&&m.classList.contains('open')){m.classList.remove('open');b.setAttribute('aria-expanded','false');document.documentElement.classList.remove('lock');}});}
var d=document.querySelector('.dd>button');
if(d){d.addEventListener('click',function(){var p=d.parentNode,o=p.classList.toggle('open');d.setAttribute('aria-expanded',o?'true':'false');});
document.addEventListener('click',function(e){if(!d.parentNode.contains(e.target)){d.parentNode.classList.remove('open');d.setAttribute('aria-expanded','false');}});}
})();

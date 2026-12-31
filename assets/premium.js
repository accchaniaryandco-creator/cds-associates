(function(){
var h=document.querySelector('.home .site-head');
if(h){var m=document.getElementById('menu'),d=h.querySelector('.dd'),tick=function(){h.classList.toggle('clear',scrollY<40&&!(m&&m.classList.contains('open'))&&!(d&&d.classList.contains('open')))};
tick();addEventListener('scroll',tick,{passive:true});if(window.MutationObserver){var mo=new MutationObserver(tick);[m,d].forEach(function(x){if(x)mo.observe(x,{attributes:true,attributeFilter:['class']})})}}
var pic=document.querySelector('.stage-pic');if(!pic)return;
var im=[].slice.call(pic.querySelectorAll('img')),li=[].slice.call(document.querySelectorAll('.stage .index li')),cur=-1,hold=0;
function on(i){if(i===cur)return;cur=i;im.forEach(function(x,k){x.classList.toggle('on',k===i);x.style.viewTransitionName=k===i?'svc-'+x.dataset.k:'none'});li.forEach(function(x,k){x.classList.toggle('on',k===i)})}
on(0);li.forEach(function(x,i){x.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){hold=Date.now();on(i)}});x.addEventListener('focusin',function(){on(i)})});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(en){if(Date.now()-hold<900)return;en.forEach(function(e){if(e.isIntersecting)on(li.indexOf(e.target))})},{rootMargin:'-44% 0px -52% 0px'});li.forEach(function(x){io.observe(x)})}
})();

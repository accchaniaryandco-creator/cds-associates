(function(){var b=document.querySelector('.navbtn'),n=document.getElementById('menu');if(b&&n){var set=function(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o)},isOpen=function(){return n.classList.contains('open')};
b.addEventListener('click',function(){set(!isOpen())});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&isOpen()){set(false);b.focus()}});
document.addEventListener('click',function(e){if(isOpen()&&!n.contains(e.target)&&!b.contains(e.target))set(false)});
var out=function(e){var t=e.relatedTarget;if(t&&t!==b&&!n.contains(t))set(false)};n.addEventListener('focusout',out);b.addEventListener('focusout',out)}
var dds=[].slice.call(document.querySelectorAll('.dd'));dds.forEach(function(d){var t=d.querySelector('.ddbtn');if(!t)return;var hov=false;
d.set=function(o){if(!o)hov=false;d.classList.toggle('open',o);t.setAttribute('aria-expanded',o)};
var openOnly=function(){dds.forEach(function(x){if(x!==d&&x.set)x.set(false)});d.set(true)};
t.addEventListener('click',function(){if(hov){hov=false;return}if(d.classList.contains('open'))d.set(false);else openOnly()});
d.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'&&!d.classList.contains('open')){openOnly();hov=true}});
d.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'&&!d.contains(document.activeElement))d.set(false)});
d.addEventListener('focusout',function(e){if(e.relatedTarget&&!d.contains(e.relatedTarget))d.set(false)});
document.addEventListener('click',function(e){if(!d.contains(e.target))d.set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&d.classList.contains('open')){var a=document.activeElement;d.set(false);if(d.contains(a)||a===document.body)t.focus()}})})
var y=document.querySelector('[data-year]');if(y)y.textContent=new Date().getFullYear()})();
(function(){
var sel=document.getElementById('mfilter');
if(sel){var bs=document.querySelectorAll('.ledger-t tbody[data-m]'),st=document.getElementById('mstat');
sel.addEventListener('change',function(){var v=sel.value,n=0;bs.forEach(function(b){var s=!v||b.dataset.m===v;b.hidden=!s;if(s)n+=b.querySelectorAll('tr:not(.mh)').length});if(st)st.textContent='Showing '+n+' due dates'+(v?' for '+sel.options[sel.selectedIndex].text:'')+'.'})}
var f=document.getElementById('enq');if(!f)return;
f.hidden=false;var nj=document.getElementById('enq-nojs');if(nj)nj.hidden=true;
var steps=f.querySelectorAll('fieldset'),i=0,pg=f.querySelector('.prog'),bar=f.querySelector('.bar2 i');
var msg={name:'Please enter your name.',service:'Please choose a service.',msg:'Please add a short message.',office:'Please choose an office.'};
function show(n,back){i=n;document.getElementById('enq-done').textContent='';steps.forEach(function(s,k){s.hidden=k!==n});pg.textContent='Step '+(n+1)+' of '+steps.length;bar.style.width=((n+1)/steps.length*100)+'%';var t=steps[n].querySelector('input,select,textarea');if(t&&(n>0||back))t.focus()}
function bad(el,m){var e=document.getElementById(el.id+'-e');e.textContent=m;el.setAttribute('aria-invalid','true');el.focus();return false}
function ok(el){document.getElementById(el.id+'-e').textContent='';el.removeAttribute('aria-invalid')}
function valid(n){var q=function(id){return document.getElementById(id)};
if(n===0){var a=q('e-name'),b=q('e-service');ok(a);ok(b);if(!a.value.trim())return bad(a,msg.name);if(!b.value)return bad(b,msg.service)}
if(n===1){var m=q('e-msg');ok(m);if(m.value.trim().length<5)return bad(m,msg.msg)}
if(n===2){var o=q('e-office');ok(o);if(!o.value)return bad(o,msg.office)}
return true}
f.addEventListener('click',function(e){var t=e.target;if(t.dataset.next!==undefined){e.preventDefault();if(valid(i))show(i+1)}if(t.dataset.back!==undefined){e.preventDefault();show(i-1,true)}});
f.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.tagName==='SELECT'&&i<steps.length-1){e.preventDefault();if(valid(i))show(i+1)}});
f.addEventListener('submit',function(e){e.preventDefault();if(i<steps.length-1){if(valid(i))show(i+1);return}for(var k=0;k<steps.length;k++){if(!valid(k)){show(k);valid(k);return}}
var g=function(id){return document.getElementById(id).value.trim()};
var t='Hello, I would like to enquire.\nName: '+g('e-name')+'\nService: '+g('e-service')+'\nPreferred office: '+g('e-office')+'\nMessage: '+g('e-msg');
var u='https://wa.me/919004602724?text='+encodeURIComponent(t);window.open(u,'_blank','noopener');
var done=document.getElementById('enq-done'),l=document.createElement('a');l.href=u;l.target='_blank';l.rel='noopener';l.className='tap';l.textContent='Open WhatsApp';
done.textContent='WhatsApp has been opened with your message. Nothing is sent until you press send there. If it did not open: ';done.appendChild(l)});
show(0)})();

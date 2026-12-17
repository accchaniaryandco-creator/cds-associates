(function(){var b=document.querySelector('.navbtn'),n=document.getElementById('menu');if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
var y=document.querySelector('[data-year]');if(y)y.textContent=new Date().getFullYear()})();
(function(){
var sel=document.getElementById('mfilter');
if(sel){var bs=document.querySelectorAll('.ledger-t tbody[data-m]'),st=document.getElementById('mstat');
sel.addEventListener('change',function(){var v=sel.value,n=0;bs.forEach(function(b){var s=!v||b.dataset.m===v;b.hidden=!s;if(s)n+=b.querySelectorAll('tr:not(.mh)').length});if(st)st.textContent='Showing '+n+' due dates'+(v?' for '+sel.options[sel.selectedIndex].text:'')+'.'})}
var f=document.getElementById('enq');if(!f)return;
f.hidden=false;var nj=document.getElementById('enq-nojs');if(nj)nj.hidden=true;
var steps=f.querySelectorAll('fieldset'),i=0,pg=f.querySelector('.prog'),bar=f.querySelector('.bar2 i');
var msg={name:'Please enter your name.',service:'Please choose a service.',msg:'Please add a short message.',office:'Please choose an office.'};
function show(n){i=n;steps.forEach(function(s,k){s.hidden=k!==n});pg.textContent='Step '+(n+1)+' of '+steps.length;bar.style.width=((n+1)/steps.length*100)+'%';var t=steps[n].querySelector('input,select,textarea');if(t&&n>0)t.focus()}
function bad(el,m){var e=document.getElementById(el.id+'-e');e.textContent=m;el.setAttribute('aria-invalid','true');el.focus();return false}
function ok(el){document.getElementById(el.id+'-e').textContent='';el.removeAttribute('aria-invalid')}
function valid(n){var q=function(id){return document.getElementById(id)};
if(n===0){var a=q('e-name'),b=q('e-service');ok(a);ok(b);if(!a.value.trim())return bad(a,msg.name);if(!b.value)return bad(b,msg.service)}
if(n===1){var m=q('e-msg');ok(m);if(m.value.trim().length<5)return bad(m,msg.msg)}
if(n===2){var o=q('e-office');ok(o);if(!o.value)return bad(o,msg.office)}
return true}
f.addEventListener('click',function(e){var t=e.target;if(t.dataset.next!==undefined){e.preventDefault();if(valid(i))show(i+1)}if(t.dataset.back!==undefined){e.preventDefault();show(i-1)}});
f.addEventListener('submit',function(e){e.preventDefault();for(var k=0;k<steps.length;k++){if(!valid(k)){show(k);valid(k);return}}
var g=function(id){return document.getElementById(id).value.trim()};
var t='Hello, I would like to enquire.\nName: '+g('e-name')+'\nService: '+g('e-service')+'\nPreferred office: '+g('e-office')+'\nMessage: '+g('e-msg');
window.open('https://wa.me/919004602724?text='+encodeURIComponent(t),'_blank','noopener');
document.getElementById('enq-done').textContent='WhatsApp has been opened with your message. Nothing is sent until you press send there.'});
show(0)})();

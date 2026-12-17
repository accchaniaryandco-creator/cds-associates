(function(){var b=document.querySelector('.navbtn'),n=document.getElementById('menu');if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
var y=document.querySelector('[data-year]');if(y)y.textContent=new Date().getFullYear()})();

/* Mobile menu, shared by the home, projects and certificates pages */
var tog=document.getElementById('mob-tog');
var nav=document.getElementById('main-nav');
function setNav(open){nav.classList.toggle('open',open);tog.setAttribute('aria-expanded',open);tog.textContent=open?'Close':'Menu';}
tog.addEventListener('click',function(){setNav(!nav.classList.contains('open'));});
nav.addEventListener('click',function(e){if(e.target.tagName==='A')setNav(false);});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){setNav(false);tog.focus();}});

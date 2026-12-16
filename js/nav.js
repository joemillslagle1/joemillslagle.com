/* jm-nav: desktop dropdowns (one open at a time, outside click / Esc closes, hover on mouse) */
(function(){
  var ms=[].slice.call(document.querySelectorAll('.jm-mega .mg'));
  function closeAll(except){ms.forEach(function(d){if(d!==except)d.removeAttribute('open');});}
  ms.forEach(function(d){
    d.addEventListener('toggle',function(){if(d.open)closeAll(d);});
    var t;
    d.addEventListener('mouseenter',function(){if(window.matchMedia('(hover:hover)').matches){clearTimeout(t);closeAll(d);d.setAttribute('open','');}});
    d.addEventListener('mouseleave',function(){if(window.matchMedia('(hover:hover)').matches){t=setTimeout(function(){d.removeAttribute('open');},180);}});
  });
  document.addEventListener('click',function(e){
    if(!e.target.closest('.jm-mega'))closeAll(null);
    var m=document.querySelector('.nav-menu[open]');
    if(m&&!e.target.closest('.nav-menu'))m.removeAttribute('open');
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeAll(null);var m=document.querySelector('.nav-menu[open]');if(m)m.removeAttribute('open');}});
})();

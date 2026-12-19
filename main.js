(function(){
  // Mobile menu — instant toggle
  var btn=document.querySelector('[data-menu-toggle]');
  var menu=document.querySelector('[data-mobile-menu]');
  if(btn&&menu){
    btn.addEventListener('click',function(){
      var open=menu.hasAttribute('hidden');
      if(open){menu.removeAttribute('hidden');btn.setAttribute('aria-expanded','true');btn.setAttribute('aria-label','Close menu');}
      else{menu.setAttribute('hidden','');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','Open menu');}
    });
    menu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click',function(){menu.setAttribute('hidden','');btn.setAttribute('aria-expanded','false');});
    });
  }
  // Active nav highlight
  var links=document.querySelectorAll('.main-nav a[href^="#"]');
  var map={};
  links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a;});
  var obs=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting&&map[e.target.id]){
        links.forEach(function(a){a.classList.remove('active');});
        map[e.target.id].classList.add('active');
      }
    });
  },{rootMargin:'-40% 0px -55% 0px'});
  ['journey','stay','restaurant','facilities','gallery','book'].forEach(function(id){
    var el=document.getElementById(id); if(el)obs.observe(el);
  });
  // Reveal on scroll
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduced){
    var ro=new IntersectionObserver(function(entries){
      entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target);}});
    },{threshold:.08});
    document.querySelectorAll('.chapter,.trust-in div').forEach(function(el){el.classList.add('reveal');ro.observe(el);});
  }
  // FAQ accordion
  document.querySelectorAll('.faq-q').forEach(function(q){
    q.addEventListener('click',function(){
      var a=q.nextElementSibling;
      var open=q.getAttribute('aria-expanded')==='true';
      q.setAttribute('aria-expanded',String(!open));
      if(open)a.setAttribute('hidden','');else a.removeAttribute('hidden');
    });
  });
  // Lightbox
  var items=Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
  var lb=document.getElementById('lightbox');
  if(lb&&items.length){
    var img=lb.querySelector('img'),cap=lb.querySelector('figcaption'),idx=0,lastFocus=null;
    function show(i){
      idx=(i+items.length)%items.length;
      img.src=items[idx].getAttribute('data-full');
      img.alt=items[idx].querySelector('img').alt;
      cap.textContent=items[idx].getAttribute('data-caption')||'';
    }
    function open(i){lastFocus=document.activeElement;show(i);lb.removeAttribute('hidden');lb.querySelector('.lb-close').focus();}
    function close(){lb.setAttribute('hidden','');img.removeAttribute('src');if(lastFocus)lastFocus.focus();}
    items.forEach(function(it,i){it.addEventListener('click',function(){open(i);});});
    lb.querySelector('.lb-close').addEventListener('click',close);
    lb.querySelector('.lb-prev').addEventListener('click',function(){show(idx-1);});
    lb.querySelector('.lb-next').addEventListener('click',function(){show(idx+1);});
    lb.addEventListener('click',function(e){if(e.target===lb)close();});
    document.addEventListener('keydown',function(e){
      if(lb.hasAttribute('hidden'))return;
      if(e.key==='Escape')close();
      if(e.key==='ArrowLeft')show(idx-1);
      if(e.key==='ArrowRight')show(idx+1);
    });
  }
})();

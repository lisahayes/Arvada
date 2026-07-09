(function(){
  /* ── Desktop dropdown: hover+focus-within handled by CSS; JS for click on touch ── */
  document.querySelectorAll('.has-dropdown > a').forEach(function(a){
    a.addEventListener('click', function(e){
      var li = a.parentElement;
      var isOpen = li.classList.contains('open');
      document.querySelectorAll('.has-dropdown.open').forEach(function(o){ o.classList.remove('open'); });
      if(!isOpen){ li.classList.add('open'); e.preventDefault(); }
    });
  });
  document.addEventListener('click', function(e){
    if(!e.target.closest('.has-dropdown')){
      document.querySelectorAll('.has-dropdown.open').forEach(function(o){ o.classList.remove('open'); });
    }
  });

  /* ── Mobile drawer ── */
  var toggle  = document.getElementById('mob-toggle');
  var drawer  = document.getElementById('mob-drawer');
  var overlay = document.getElementById('mob-overlay');
  var closeBtn= document.getElementById('drawer-close');

  function openDrawer(){
    drawer.hidden = false;
    overlay.classList.add('active');
    toggle.setAttribute('aria-expanded','true');
    document.documentElement.style.overflow = 'hidden';
    drawer.querySelector('a, button').focus();
  }
  function closeDrawer(){
    drawer.hidden = true;
    overlay.classList.remove('active');
    toggle.setAttribute('aria-expanded','false');
    document.documentElement.style.overflow = '';
    toggle.focus();
  }
  if(toggle){ toggle.addEventListener('click', openDrawer); }
  if(closeBtn){ closeBtn.addEventListener('click', closeDrawer); }
  if(overlay){ overlay.addEventListener('click', closeDrawer); }
  document.addEventListener('keydown', function(e){
    if(e.key==='Escape' && !drawer.hidden){ closeDrawer(); }
  });
})();

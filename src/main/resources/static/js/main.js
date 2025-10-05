// Minimal JS for wireframe interactivity
document.addEventListener('DOMContentLoaded', function(){
  // Mobile nav toggle for Tailwind navbar
  try{
    var navToggle = document.getElementById('nav-toggle');
    var navMenu = document.getElementById('nav-menu');
    if(navToggle && navMenu){
      navToggle.addEventListener('click', function(){
        var isHidden = navMenu.classList.contains('hidden');
        if(isHidden){
          navMenu.classList.remove('hidden');
          navToggle.setAttribute('aria-expanded','true');
        }else{
          navMenu.classList.add('hidden');
          navToggle.setAttribute('aria-expanded','false');
        }
      });
      // close mobile menu when a nav link is clicked
      Array.from(navMenu.querySelectorAll('a')).forEach(function(a){
        a.addEventListener('click', function(){
          navMenu.classList.add('hidden');
          navToggle.setAttribute('aria-expanded','false');
        });
      });
    }
  }catch(e){/* ignore */}
  // placeholder for future interactivity

  // CSS load detection: check body background to confirm main.css applied
  try{
    // First check if a stylesheet with "main.css" is actually loaded (works even if gradient backgrounds compute as transparent)
    var sheets = Array.from(document.styleSheets).map(function(s){ return s.href }).filter(Boolean);
    var mainCssLoaded = sheets.some(function(h){ return h.indexOf('main.css') !== -1; });
    if(mainCssLoaded){
      console.log('main.css detected by main.js');
    }
    if(!mainCssLoaded){
      var bodyBg = window.getComputedStyle(document.body).backgroundColor || '';
      // If body background is white or transparent it's likely CSS didn't load
      var isPlain = bodyBg === 'rgba(0, 0, 0, 0)' || bodyBg === 'transparent' || bodyBg === 'rgb(255, 255, 255)' || bodyBg === '';
      if(isPlain){
        var banner = document.createElement('div');
        banner.style.background = '#ffdddd';
        banner.style.color = '#800';
        banner.style.padding = '10px';
        banner.style.textAlign = 'center';
        banner.style.fontWeight = '600';
        banner.style.position = 'fixed';
        banner.style.top = '0';
        banner.style.left = '0';
        banner.style.right = '0';
        banner.style.zIndex = '9999';
        banner.textContent = 'CSS not detected. If you opened a directory URL, open a specific HTML file (e.g. index.html). Check DevTools → Network for ../static/css/main.css (404?).';
        document.documentElement.appendChild(banner);
        document.body.style.paddingTop = '48px';
      }
    }
  }catch(e){
    // ignore detection errors
  }
});

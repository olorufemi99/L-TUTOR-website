(function(){
  'use strict';
  var KEY='ltutor-install-dismissed-until';
  var deferredPrompt=null;
  var banner=null;
  var isStandalone=function(){
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      (window.navigator && window.navigator.standalone===true) ||
      (document.referrer && document.referrer.indexOf('android-app://')===0);
  };
  var isNative=function(){return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());};
  var dismissed=function(){try{return Number(localStorage.getItem(KEY)||0)>Date.now();}catch(e){return false;}};
  function hide(){if(banner){banner.classList.remove('lt-visible');window.setTimeout(function(){if(banner&&banner.parentNode)banner.parentNode.removeChild(banner);banner=null;},350);}}
  function dismiss(){try{localStorage.setItem(KEY,String(Date.now()+7*24*60*60*1000));}catch(e){}hide();}
  function create(){
    if(banner||isStandalone()||isNative()||dismissed())return;
    banner=document.createElement('aside');banner.id='ltInstallBanner';banner.setAttribute('role','region');banner.setAttribute('aria-label','Install L-TUTOR app');
    banner.innerHTML='<img class="lt-install-icon" src="/images/icon-192.png" alt="L-TUTOR app icon"><div class="lt-install-copy"><strong class="lt-install-title">Get the L-TUTOR App</strong><span class="lt-install-subtitle">Install for quicker access and a full-screen experience.</span></div><button class="lt-install-action" type="button">INSTALL</button><button class="lt-install-close" type="button" aria-label="Dismiss installation banner">×</button>';
    document.body.appendChild(banner);
    banner.querySelector('.lt-install-close').addEventListener('click',dismiss);
    banner.querySelector('.lt-install-action').addEventListener('click',install);
    requestAnimationFrame(function(){requestAnimationFrame(function(){if(banner)banner.classList.add('lt-visible');});});
  }
  async function install(){
    if(deferredPrompt){
      deferredPrompt.prompt();
      try{await deferredPrompt.userChoice;}catch(e){}
      deferredPrompt=null;hide();return;
    }
    var ua=navigator.userAgent||'';
    var ios=/iphone|ipad|ipod/i.test(ua);
    var message=ios?'To install L-TUTOR on iPhone: tap the Share button in Safari, then choose “Add to Home Screen”.':'To install L-TUTOR, open your browser menu and choose “Install app” or “Add to Home screen”. If the option is unavailable, update your browser and try again.';
    window.alert(message);
  }
  window.addEventListener('beforeinstallprompt',function(event){event.preventDefault();deferredPrompt=event;});
  window.addEventListener('appinstalled',function(){hide();try{localStorage.removeItem(KEY);}catch(e){}});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){if(!isStandalone()&&!isNative()&&!dismissed())window.setTimeout(create,1400);});
  else if(!isStandalone()&&!isNative()&&!dismissed())window.setTimeout(create,1400);
})();

/* L-TUTOR reusable logged-in account avatar/menu
   Works on desktop headers and the generated mobile header. */
(function(){
  'use strict';
  const SELECTOR = '[data-lt-account-mount]';
  let currentUser = null;
  let currentData = {};
  let listenersBound = false;

  function esc(v){return String(v||'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));}

  async function readProfile(user){
    let data={};
    try{
      if(window.db && user) {
        const s=await db.collection('students').doc(user.uid).get();
        if(s.exists) data=s.data()||{};
      }
    }catch(e){console.warn('Account profile read:',e);}
    return data;
  }

  function roleFor(data){
    return (data.isAdmin===true || ['admin','administrator'].includes(String(data.role||'').toLowerCase())) ? 'Administrator' : 'Student';
  }

  function profileUrl(role){return role==='Administrator' ? '#' : 'profile.html';}
  function settingsUrl(role){return role==='Administrator' ? '#' : 'settings.html';}

  function renderMount(mount){
    if(!mount || !currentUser) return;
    const data=currentData||{};
    const role=roleFor(data);
    let photo=data.passport||data.adminPhoto||currentUser.photoURL||'';
    const name=data.fullname||currentUser.displayName||String(currentUser.email||'').split('@')[0]||'Account';
    if(!photo && role==='Administrator' && data.adminPhoto) photo=data.adminPhoto;

    mount.innerHTML=`<div class="lt-account">
      <button type="button" class="lt-account-btn" aria-label="Open account menu" aria-expanded="false">
        ${photo?`<img src="${esc(photo)}" alt="Profile">`:'<i class="fa-solid fa-user lt-default-icon" aria-hidden="true"></i>'}
        <span class="lt-online-dot" aria-label="Online"></span>
      </button>
      <div class="lt-account-menu" aria-hidden="true">
        <div class="lt-account-user"><strong>${esc(name)}</strong><span>${esc(currentUser.email)} · ${role}</span></div>
        <a href="${profileUrl(role)}" data-account-action="profile"><i class="fa-solid fa-user"></i> Profile</a>
        <a href="${settingsUrl(role)}" data-account-action="settings"><i class="fa-solid fa-gear"></i> Settings</a>
        <button type="button" class="lt-menu-logout"><i class="fa-solid fa-right-from-bracket"></i> Logout</button>
      </div>
    </div>`;

    const root=mount.querySelector('.lt-account');
    const btn=mount.querySelector('.lt-account-btn');
    const menu=mount.querySelector('.lt-account-menu');
    if(!root||!btn||!menu) return;

    btn.addEventListener('click',e=>{
      e.stopPropagation();
      document.querySelectorAll('.lt-account-menu.open').forEach(other=>{if(other!==menu) other.classList.remove('open');});
      const open=menu.classList.toggle('open');
      menu.setAttribute('aria-hidden',String(!open));
      btn.setAttribute('aria-expanded',String(open));
    });

    mount.querySelector('[data-account-action="profile"]')?.addEventListener('click',e=>{
      if(role==='Administrator'){
        e.preventDefault();
        document.querySelector('.menu-item[data-page="settings"]')?.click();
        menu.classList.remove('open');
      }
    });
    mount.querySelector('[data-account-action="settings"]')?.addEventListener('click',e=>{
      if(role==='Administrator'){
        e.preventDefault();
        document.querySelector('.menu-item[data-page="settings"]')?.click();
        menu.classList.remove('open');
      }
    });
    mount.querySelector('.lt-menu-logout')?.addEventListener('click',async()=>{
      try{
        if(window.auth) await auth.signOut();
      }finally{
        window.location.href='login.html';
      }
    });
  }

  function renderAll(){
    document.querySelectorAll(SELECTOR+', #ltAccountMount').forEach(renderMount);
  }

  async function init(){
    if(!window.auth || !window.db) return;
    if(!listenersBound){
      listenersBound=true;
      window.auth.onAuthStateChanged(async user=>{
        currentUser=user;
        if(!user){document.querySelectorAll(SELECTOR+', #ltAccountMount').forEach(m=>m.innerHTML='');return;}
        currentData=await readProfile(user);
        renderAll();
      });
      document.addEventListener('click',e=>{
        if(!e.target.closest('.lt-account')){
          document.querySelectorAll('.lt-account-menu.open').forEach(menu=>menu.classList.remove('open'));
          document.querySelectorAll('.lt-account-btn[aria-expanded="true"]').forEach(btn=>btn.setAttribute('aria-expanded','false'));
        }
      });
    }
    if(currentUser) renderAll();
  }

  window.LTAccountMenuRefresh=renderAll;
  window.LTAccountMenuInit=init;
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();

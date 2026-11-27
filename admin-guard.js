// L-TUTOR administrator access guard
(function(){
  const PERMANENT_ADMIN='olorufemi99@gmail.com';
  if(!window.auth||!window.db)return;
  auth.onAuthStateChanged(async function(user){
    if(!user){window.location.replace('login.html');return;}
    try{
      if(String(user.email||'').toLowerCase()===PERMANENT_ADMIN.toLowerCase())return;
      const snap=await db.collection('students').doc(user.uid).get();
      const s=snap.exists?snap.data()||{}:{};
      const ok=s.isAdmin===true||['admin','administrator'].includes(String(s.role||'').toLowerCase());
      if(!ok){await auth.signOut();window.location.replace('login.html');}
    }catch(e){console.error('Admin guard:',e);await auth.signOut();window.location.replace('login.html');}
  });
})();

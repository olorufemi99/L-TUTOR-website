/* L-TUTOR six-digit email verification
 * Email delivery uses EmailJS because the site is static. Replace the three
 * values below with your EmailJS Service ID, Template ID and Public Key.
 * Never put a private/server API key here.
 */
window.LT_EMAIL_VERIFICATION = {
  serviceId: "YOUR_EMAILJS_SERVICE_ID",
  templateId: "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
  expiryMs: 10 * 60 * 1000
};

(function(){
  function configured(){
    const c=window.LT_EMAIL_VERIFICATION;
    return c && !Object.values(c).some(v=>String(v).startsWith('YOUR_EMAILJS_'));
  }
  function code(){return String(Math.floor(100000+Math.random()*900000));}
  function openModal(email, mode, done){
    const modal=document.getElementById('emailVerificationModal');
    if(!modal)return;
    modal.classList.add('open'); modal.setAttribute('aria-hidden','false');
    document.getElementById('verificationEmail').textContent=email;
    document.getElementById('verificationCode').value='';
    document.getElementById('verificationStatus').textContent='';
    modal.dataset.mode=mode||'registration';
    modal._done=done;
    setTimeout(()=>document.getElementById('verificationCode').focus(),80);
  }
  function closeModal(){const m=document.getElementById('emailVerificationModal');if(m){m.classList.remove('open');m.setAttribute('aria-hidden','true');}}
  async function sendCode(email, mode){
    if(!configured()) throw new Error('Six-digit email verification is not configured yet. Add the EmailJS Service ID, Template ID and Public Key in email-verification.js.');
    const c=window.LT_EMAIL_VERIFICATION; const otp=code();
    sessionStorage.setItem('ltOtp',JSON.stringify({email,otp,mode,expires:Date.now()+c.expiryMs}));
    await emailjs.send(c.serviceId,c.templateId,{to_email:email,email:email,verification_code:otp,code:otp,purpose:mode==='password-reset'?'password reset':'account verification'});
    return otp;
  }
  window.startEmailVerification=async function(email,mode,done){
    try{
      await sendCode(email,mode); openModal(email,mode,done);
      return true;
    }catch(e){console.error(e); if(window.showError)showError(e.message); else alert(e.message); return false;}
  };
  window.verifyEnteredEmailCode=function(){
    const email=document.getElementById('verificationEmail')?.textContent?.trim();
    const entered=document.getElementById('verificationCode')?.value?.replace(/\D/g,'');
    const saved=JSON.parse(sessionStorage.getItem('ltOtp')||'null');
    const status=document.getElementById('verificationStatus');
    if(!/^\d{6}$/.test(entered)){status.textContent='Enter the complete 6-digit code.';return;}
    if(!saved || saved.email!==email || Date.now()>saved.expires){status.textContent='This code has expired. Request a new code.';return;}
    if(saved.otp!==entered){status.textContent='Incorrect verification code.';return;}
    sessionStorage.removeItem('ltOtp'); closeModal(); if(typeof document.getElementById('emailVerificationModal')._done==='function')document.getElementById('emailVerificationModal')._done();
  };
  window.resendEmailVerificationCode=async function(){
    const email=document.getElementById('verificationEmail')?.textContent?.trim();
    const mode=document.getElementById('emailVerificationModal')?.dataset.mode||'registration';
    const status=document.getElementById('verificationStatus');
    try{await sendCode(email,mode);status.textContent='A new code has been sent.';}catch(e){status.textContent=e.message;}
  };
  document.addEventListener('DOMContentLoaded',function(){
    const verify=document.getElementById('verifyCodeBtn'),resend=document.getElementById('resendCodeBtn'),close=document.getElementById('closeVerification');
    if(verify)verify.addEventListener('click',window.verifyEnteredEmailCode);
    if(resend)resend.addEventListener('click',window.resendEmailVerificationCode);
    if(close)close.addEventListener('click',closeModal);
  });
})();

// Initialize EmailJS with the public browser key when configured.
if(window.LT_EMAIL_VERIFICATION && !String(window.LT_EMAIL_VERIFICATION.publicKey).startsWith('YOUR_EMAILJS_') && window.emailjs){
  try{ emailjs.init({publicKey:window.LT_EMAIL_VERIFICATION.publicKey}); }catch(e){console.warn('EmailJS init:',e); }
}

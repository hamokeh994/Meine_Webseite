/* ===== p70 · the site moved to karriere-navigator.github.io =====
   On the old address: visitors without saved data are sent on at once.
   Visitors with saved data stay and see a notice first, because the browser
   keeps saved data per address. */
const KN_NEW_URL = 'https://karriere-navigator.github.io/';
(function(){
  if(location.hostname!=='hamokeh994.github.io') return;
  let signedIn = false, data = true;
  try{ signedIn = !!AUTH; data = hasLocalData(); }catch(e){}
  if(!signedIn && !data){ location.replace(KN_NEW_URL); return; }
  const box = document.createElement('div');
  box.id = 'movedNote'; box.className = 'note warn'; box.setAttribute('data-noi18n','1'); box.setAttribute('role','status');
  box.style.cssText = 'margin:12px 14px 0';
  function draw(){
    const t = {
      ar:['انتقل الموقع إلى عنوان جديد:','بياناتك محفوظة هنا على هذا العنوان القديم. لتجدها هناك: سجّل الدخول هنا من «حسابي»، ثم سجّل الدخول في العنوان الجديد بالبريد نفسه.','افتح العنوان الجديد'],
      de:['Die Website hat eine neue Adresse:','Deine Daten sind hier unter der alten Adresse gespeichert. So nimmst du sie mit: Melde dich hier unter „Konto“ an und danach auf der neuen Adresse mit derselben E-Mail.','Neue Adresse öffnen'],
      en:['The site has a new address:','Your data is saved here at the old address. To take it with you: sign in here under “Account”, then sign in at the new address with the same email.','Open the new address'] }[LANG] || [];
    box.dir = LANG==='ar' ? 'rtl' : 'ltr';
    box.innerHTML = '<div><b>'+t[0]+'</b> <span class="de">karriere-navigator.github.io</span><p class="small" style="margin:6px 0 10px">'+t[1]+'</p><a class="btn sm" href="'+KN_NEW_URL+'">'+t[2]+'</a></div>';
  }
  draw();
  const bar = document.querySelector('header.topbar'); if(bar) bar.after(box);
  const _sl = setLang; setLang = function(){ const r = _sl.apply(this, arguments); draw(); return r; };
})();

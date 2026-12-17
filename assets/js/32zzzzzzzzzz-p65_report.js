/* ===== p65 · «بلّغ عن معلومة غلط» — report a wrong or outdated piece of information =====
   A small bar at the end of every information page (above the footer).
   It opens the person's own e-mail program with a ready message to the address in the Impressum.
   Nothing is sent automatically and no outside service is used. ===== */
const RP_SKIP = ['home','home_old','flow','other','onb','assess','results','profile','dashboard','achievements','roadmap','tracker',
                 'cv','tailor','pro','impressum','datenschutz','legal','bedingungen','kuendigen'];
function rpTitle(){
  const t = document.querySelector('#app h1');
  return t ? t.textContent.replace(/\s+/g,' ').trim() : CURRENT;
}
function rpMail(){
  const title = rpTitle();
  const subj = 'Fehler melden: ' + title;
  const body = ufT(
    'الصفحة: '+title+' ('+CURRENT+')\n\nما المعلومة الخاطئة أو القديمة؟\n\n\nما الصحيح؟ ومن أين عرفته؟ (رابط إن وُجد)\n\n',
    'Seite: '+title+' ('+CURRENT+')\n\nWas ist falsch oder veraltet?\n\n\nWas ist richtig? Woher weißt du das? (Link, wenn möglich)\n\n',
    'Page: '+title+' ('+CURRENT+')\n\nWhat is wrong or outdated?\n\n\nWhat is correct? How do you know? (link if possible)\n\n');
  return 'mailto:'+IMPRINT.email+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body);
}
function rpOpen(){
  openSheet('<h3 style="margin-bottom:6px">'+ufT('بلّغ عن معلومة غلط','Fehler melden','Report a mistake')+'</h3>'+
    '<p class="small muted" style="margin-bottom:14px">'+ufT('يفتح برنامج الإيميل عندك برسالة جاهزة فيها اسم هذه الصفحة. اكتب ما الخطأ، وإن كنت تعرف: ما الصحيح ومصدره.','Dein E-Mail-Programm öffnet sich mit einer fertigen Nachricht und dem Namen dieser Seite. Schreib, was falsch ist, und wenn du es weißt: was richtig ist und woher.','Your e-mail app opens with a ready message and the name of this page. Write what is wrong and, if you know, what is correct and where it comes from.')+'</p>'+
    '<div class="stack">'+
      '<a class="btn green" href="'+esc(rpMail())+'" onclick="setTimeout(closeSheet,300)">'+ic('mailic',16)+' '+ufT('افتح الإيميل','E-Mail öffnen','Open e-mail')+'</a>'+
      '<button class="btn ghost" onclick="copyText(IMPRINT.email, ufT(\'تم نسخ عنوان الإيميل\',\'E-Mail-Adresse kopiert\',\'E-mail address copied\'))">'+ufT('لا يفتح شيء؟ انسخ عنوان الإيميل','Öffnet sich nichts? Adresse kopieren','Nothing opens? Copy the address')+'</button>'+
      '<p class="tiny muted">'+ufT('لا نرسل شيئًا تلقائيًا. أنت من يرسل الرسالة، ونستعمل عنوانك فقط للرد عليك.','Wir senden nichts automatisch. Du schickst die Nachricht selbst; deine Adresse nutzen wir nur für die Antwort.','We send nothing automatically. You send the message yourself; we only use your address to reply.')+'</p>'+
    '</div>');
}
function rpBar(){
  if(RP_SKIP.indexOf(CURRENT)>=0) return '';
  return '<div class="wrap noprint"><div class="rpbar">'+
    '<div class="rptxt">'+ic('alert',18)+'<div><b>'+ufT('رأيت معلومة خاطئة أو قديمة؟','Etwas falsch oder veraltet?','Spotted something wrong or outdated?')+'</b>'+
    '<span class="small muted">'+ufT('أخبرنا لنصحّحها. القوانين والمبالغ تتغيّر، وملاحظتك تساعد غيرك.','Sag uns Bescheid, dann korrigieren wir es. Regeln und Beträge ändern sich – dein Hinweis hilft anderen.','Tell us and we’ll fix it. Rules and amounts change – your note helps others.')+'</span></div></div>'+
    '<button class="btn soft sm" onclick="rpOpen()">'+ufT('بلّغ عن معلومة غلط','Fehler melden','Report a mistake')+'</button>'+
  '</div></div>';
}
(function(){
  if(typeof appFooter!=='function') return;
  const _f = appFooter;
  appFooter = function(){ return rpBar() + _f.apply(this, arguments); };
})();

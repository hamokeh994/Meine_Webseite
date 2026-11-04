/* ===== p38_grant_mail.js ===== */
/* زر «ابعت إيميل للمؤسسة» في بطاقات المنح: رسالة ألمانية جاهزة، والمستخدم يغيّر اسمه فقط.
   العناوين أدناه أُخذت من المواقع الرسمية للمؤسسات (فُحصت يدويًا). لا نضع أي بريد غير موثّق:
   المؤسسة التي لا تنشر بريدًا عامًا يُفتح لها رابط التواصل الرسمي مع نسخ الرسالة. */
const GRANT_MAIL = {
  'Heinrich-Böll-Stiftung':               { mail:'studienwerk@boell.de' },
  'Friedrich-Naumann-Stiftung':           { mail:'stipendien-bewerbung@freiheit.org' },
  'Evangelisches Studienwerk Villigst':   { mail:'info@evstudienwerk.de' },
  'Deutschlandstipendium':                { mail:'deutschlandstipendium@stifterverband.de' },
  'Avicenna-Studienwerk':                 { mail:'info@avicenna-studienwerk.de' },
  'Cusanuswerk':                          { mail:'info@cusanuswerk.de' },
  'Stiftung der deutschen Wirtschaft (sdw)': { page:'https://www.sdw.org/kontakt/' },
  'Rosa-Luxemburg-Stiftung':              { page:'https://www.rosalux.de/kontakt' },
  'Studienstiftung des deutschen Volkes': { page:'https://www.studienstiftung.de/kontakt' }
};
let GMI = null;
function gmBody(g, name){
  const n = (name||'').trim() || '[Ihr Name]';
  const lv = (S.a && S.a.lang && S.a.lang.de && S.a.lang.de!=='unknown') ? S.a.lang.de : '';
  return 'Sehr geehrte Damen und Herren,\n\n'+
    'mein Name ist '+n+'. Ich interessiere mich für eine Förderung durch '+g.de+' und habe dazu einige Fragen:\n\n'+
    '- Gehöre ich zum Kreis der förderfähigen Bewerberinnen und Bewerber (Herkunftsland, Aufenthaltsstatus, Studienfach)?\n'+
    '- Welche Bewerbungsfristen gelten aktuell?\n'+
    '- Welche Unterlagen muss ich einreichen?\n\n'+
    (lv?'Mein Deutschniveau ist '+lv+'. ':'')+'Gerne sende ich Ihnen meinen Lebenslauf und meine Zeugnisse zu.\n\n'+
    'Vielen Dank für Ihre Zeit.\nMit freundlichen Grüßen\n'+n;
}
function gmOpen(i){
  const g = GRANTS[i]; if(!g) return; GMI = i;
  const c = GRANT_MAIL[g.de] || {};
  const name = userName();
  openSheet('<h3>إيميل إلى '+esc(g.ar)+'</h3>'+
    '<p class="small muted" style="margin:6px 0 10px">الرسالة جاهزة بالألمانية. <b>غيّر اسمك فقط</b> ثم أرسلها.'+(c.mail?'':' هذه المؤسسة لا تنشر بريدًا عامًا للتقديم، فانسخ الرسالة وأرسلها من صفحة التواصل الرسمية.')+'</p>'+
    '<div class="field"><label>اسمك الكامل</label><input class="inp" id="gmName" value="'+esc(name)+'" placeholder="Vor- und Nachname" oninput="gmUpd()"></div>'+
    (c.mail?'<p class="small" style="margin-top:8px">إلى: <b dir="ltr">'+esc(c.mail)+'</b></p>':'')+
    '<pre id="gmPre" style="white-space:pre-wrap; direction:ltr; text-align:left; font-family:var(--font-lat); font-size:.82rem; line-height:1.7; background:var(--surface-3); border:1px solid var(--border); border-radius:12px; padding:14px; margin-top:10px">'+esc(gmBody(g,name))+'</pre>'+
    '<div class="row" style="margin-top:14px; flex-wrap:wrap">'+
      (c.mail?'<a class="btn" id="gmSend" href="mailto:'+esc(c.mail)+'?subject='+encodeURIComponent('Anfrage zur Förderung')+'&body='+encodeURIComponent(gmBody(g,name))+'">'+ic('mailic',15)+' افتح بريدي وأرسل</a>'
        : '<a class="btn" href="'+esc(c.page||g.link)+'" target="_blank" rel="noopener noreferrer">افتح صفحة التواصل الرسمية '+ic('ext',13)+'</a>')+
      '<button class="btn soft" onclick="copyText(gmBody(GRANTS[GMI],document.getElementById(\'gmName\').value),\'تم نسخ الرسالة\')">انسخ الرسالة</button>'+
      '<button class="btn ghost" onclick="closeSheet()">إغلاق</button></div>');
}
function gmUpd(){
  const g = GRANTS[GMI], n = document.getElementById('gmName').value, c = GRANT_MAIL[g.de] || {};
  document.getElementById('gmPre').textContent = gmBody(g,n);
  const a = document.getElementById('gmSend');
  if(a) a.href = 'mailto:'+c.mail+'?subject='+encodeURIComponent('Anfrage zur Förderung')+'&body='+encodeURIComponent(gmBody(g,n));
}
(function(){
  const _c = grantCard;
  grantCard = function(s, cond){
    const h = _c(s, cond), i = GRANTS.indexOf(s);
    if(i<0 || !GRANT_MAIL[s.de]) return h;
    const c = GRANT_MAIL[s.de];
    return h.replace('</div></article>', '<button class="btn soft sm" onclick="gmOpen('+i+')">'+ic('mailic',13)+' '+(c.mail?'ابعت إيميل للمؤسسة':'جهّز رسالة للمؤسسة')+'</button></div></article>');
  };
})();

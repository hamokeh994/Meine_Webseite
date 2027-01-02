/* ===== p67 · temporary notice: DAAD systems and Hochschulkompass are offline (checked 24.12.2026) =====
   DAAD: cyber attack on 17.12.2026, web sites and the application system switched off over the turn of the year; deadlines up to 10.01. will be extended
   (daad-interim.de/de/, «Stand 21.12.2026»). Hochschulkompass: switched off because of a security gap, expected back at the end of January 2027 (hochschulkompass.de).
   The notice hides itself after OUT_UNTIL, so nobody keeps reading old news. ===== */
const OUT_UNTIL = new Date('2027-02-15T00:00:00');
const OUT_DAAD_URL = 'https://www.daad-interim.de/de/';
function outageNote(){
  if(new Date() >= OUT_UNTIL) return '';
  const T = ufT;
  return '<details class="acc warn" id="outageNote"><summary>'+ic('alert',18)+'<span>'+T('موقعا DAAD وHochschulkompass متوقفان مؤقتًا','DAAD und Hochschulkompass sind vorübergehend offline','DAAD and Hochschulkompass are temporarily offline')+'</span></summary><div class="body"><p class="small muted">'+T('آخر فحص: 24.12.2026','Stand: 24.12.2026','Last checked: 24.12.2026')+'</p>'+
    '<ul class="ticks" style="margin-top:6px">'+
    '<li>'+T('<b>DAAD</b> (قاعدة المنح وبحث الدراسات): تعرّض لهجوم إلكتروني يوم 17.12، وأُطفئت مواقعه وأنظمته حتى بعد رأس السنة. <b>لا يمكن تقديم طلبات منح عبره حاليًا</b>، والمواعيد التي تنتهي حتى 10 يناير سيتم تمديدها.',
      '<b>DAAD</b> (Stipendiendatenbank und Studiengangsuche): Am 17.12. gab es einen Cyberangriff, Webseiten und Systeme sind über den Jahreswechsel abgeschaltet. <b>Bewerbungen für Stipendien sind derzeit nicht möglich</b>; Fristen bis zum 10. Januar werden verlängert.',
      '<b>DAAD</b> (scholarship database and course search): it was hit by a cyber attack on 17 December, and its websites and systems stay offline over the New Year. <b>Scholarship applications cannot be submitted at the moment</b>; deadlines up to 10 January will be extended.')+'</li>'+
    '<li>'+T('<b>Hochschulkompass</b> (بحث الجامعات والتخصصات): متوقف بسبب ثغرة أمنية، ومن المتوقع عودته نهاية يناير 2027.',
      '<b>Hochschulkompass</b> (Hochschul- und Studiengangsuche): wegen einer Sicherheitslücke abgeschaltet, voraussichtlich Ende Januar 2027 wieder erreichbar.',
      '<b>Hochschulkompass</b> (university and course search): switched off because of a security gap, expected back at the end of January 2027.')+'</li>'+
    '</ul><p class="small" style="margin-top:6px">'+T('إذا لم يفتح رابط لهذين الموقعين فالسبب هو هذا، وليس خطأ عندك. المعلومات الرسمية عن DAAD تُنشر على:','Wenn ein Link zu diesen beiden Seiten nicht öffnet, liegt es daran und nicht an dir. Offizielle Infos zum DAAD:','If a link to these two sites does not open, this is the reason, not a mistake on your side. Official DAAD updates:')+
    ' <a class="linkbtn" href="'+OUT_DAAD_URL+'" target="_blank" rel="noopener noreferrer">daad-interim.de '+ic('ext',11)+'</a></p></div></details>';
}
(function(){
  ['grants','abroadUni','studium','dualstudium','wege','uniFile','sources','career'].forEach(function(k){
    const f = SCREENS[k]; if(typeof f!=='function') return;
    SCREENS[k] = function(){
      let h = f.apply(this, arguments);
      const n = outageNote(); if(!n || typeof h!=='string') return h;
      /* right under the page title block (pageHead ends with </h1> … </div></div>); otherwise at the top of the first wrap */
      const a = h.indexOf('</h1>');
      if(a>=0){ const b = h.indexOf('</div></div>', a); if(b>=0){ const e = b+12; return h.slice(0,e)+'<div class="wrap" style="padding-bottom:4px">'+n+'</div>'+h.slice(e); } }
      const i = h.indexOf('<div class="wrap'); if(i<0) return h;
      const j = h.indexOf('>', i);
      return h.slice(0, j+1) + n + h.slice(j+1);
    };
  });
})();

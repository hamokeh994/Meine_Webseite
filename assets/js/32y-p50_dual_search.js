/* ===== p50 · "البحث عن دراسة مزدوجة" box on the Duales Studium page (links given by the user; each opened and returned HTTP 200 on 2026-12-05) ===== */
const DUAL_SRC = [
  ['AusbildungPlus','https://www.bibb.de/ausbildungplus/de/','برامج الدراسة المزدوجة.','BIBB'],
  ['Hochschulkompass','https://www.hochschulkompass.de','دليل الجامعات والتخصصات.','HRK'],
  ['ausbildung.de','https://www.ausbildung.de/berufe/duales-studium-logistik/','شواغر duales Studium باللوجستيك.','ausbildung.de'],
  ['AUBI-plus','https://www.aubi-plus.de/aktuelle-duale-studienplaetze/','محرك بحث عن أماكن الدراسة المزدوجة.','AUBI-plus']
];
(function(){
  const orig = SCREENS.dualstudium;
  SCREENS.dualstudium = function(){
    let h = orig.apply(this, arguments);
    /* place the box right after the "Wie starte ich ein Duales Studium?" card */
    const h3 = h.indexOf('Wie starte ich ein Duales Studium?');
    const endMark = '</p></div>';
    const k = h3<0 ? -1 : h.indexOf(endMark, h3);
    if(k<0) return h;
    const at = k + endMark.length;
    const box = '<div class="card pad-lg dualsearch" id="dualSearch"><h2 style="margin-bottom:6px">'+ic('search',20)+' البحث عن دراسة مزدوجة</h2>'+
      '<p class="small muted" style="margin-bottom:12px">أربعة مصادر لإيجاد برامج وأماكن الدراسة المزدوجة (Duales Studium). كل زر يفتح الموقع في تبويب جديد.</p>'+
      '<div class="stack">'+DUAL_SRC.map(s=>
        '<a class="taskrow" href="'+esc(s[1])+'" target="_blank" rel="noopener noreferrer"><span><b>'+esc(s[0])+'</b><span class="sub">'+esc(s[2])+'</span></span>'+ic('ext',16)+'</a>').join('')+'</div>'+
      '<p class="tiny muted" style="margin-top:10px">المواقع تتغير باستمرار؛ تأكد من شروط كل برنامج وموعد التقديم عند الجهة نفسها.</p></div>';
    return h.slice(0,at) + box + h.slice(at);
  };
})();

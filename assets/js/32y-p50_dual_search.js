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
    const marker = '<div class="wrap stack-lg" style="padding-bottom:30px">';
    const k = h.indexOf(marker);
    if(k<0) return h;
    const box = '<div class="card pad-lg dualsearch" id="dualSearch"><h2 style="margin-bottom:6px">'+ic('search',20)+' البحث عن دراسة مزدوجة</h2>'+
      '<p class="small muted" style="margin-bottom:12px">أربعة مصادر لإيجاد برامج وأماكن الدراسة المزدوجة (Duales Studium). كل زر يفتح الموقع في تبويب جديد.</p>'+
      '<div class="stack">'+DUAL_SRC.map(s=>
        '<a class="taskrow" href="'+esc(s[1])+'" target="_blank" rel="noopener noreferrer"><span><b>'+esc(s[0])+'</b><span class="sub">'+esc(s[2])+'</span></span>'+ic('ext',16)+'</a>').join('')+'</div>'+
      '<p class="tiny muted" style="margin-top:10px">المواقع تتغير باستمرار؛ تأكد من شروط كل برنامج وموعد التقديم عند الجهة نفسها.</p></div>';
    return h.slice(0,k+marker.length) + box + h.slice(k+marker.length);
  };
})();

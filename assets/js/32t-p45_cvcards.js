/* ===== p45 · Phase 5a — CV section as three cards (build first, then tailor, then analyze). All old tabs/functions stay. ===== */
(function(){
  const CARDS = [
    ['build','doc','إنشاء سيرة ذاتية','Lebenslauf erstellen','ابنِ سيرتك خطوة خطوة بقالب جاهز، ونزّلها Word أو PDF.','ابدأ الإنشاء'],
    ['match','bolt','تخصيص سيرتي الذاتية لوظيفة','Lebenslauf an eine Stelle anpassen','الصق إعلان الوظيفة ليُظهر لك ما ينقص سيرتك وكيف تخصصها.','خصّص سيرتي'],
    ['analyze','search','تحليل سيرتي الذاتية','Lebenslauf analysieren','ارفع سيرتك الحالية لنقيّمها ونعطيك ملاحظات عملية.','حلّل سيرتي']
  ];
  CVTAB = 'build';                                   // the most important option is the default
  function cvCards(){
    return '<div class="wrap"><div class="cvcards" role="tablist" aria-label="خيارات ملف التقديم">'+
      CARDS.map((c,i)=>'<button class="cvcard'+(CVTAB===c[0]?' on':'')+'" role="tab" aria-selected="'+(CVTAB===c[0])+'" onclick="cvPick(\''+c[0]+'\')">'+
        '<span class="cvno">'+(i+1)+'</span><span class="cvic">'+ic(c[1],26)+'</span>'+
        '<b>'+esc(c[2])+'</b><span class="de tiny">'+esc(c[3])+'</span>'+
        '<span class="small muted">'+esc(c[4])+'</span>'+
        '<span class="btn '+(CVTAB===c[0]?'':'soft ')+'sm cvgo">'+esc(c[5])+'</span></button>').join('')+
    '</div></div>';
  }
  window.cvPick = function(id){ CVTAB = id; rerender(); setTimeout(function(){ const e=document.getElementById('cvContent'); if(e) e.scrollIntoView({behavior:'smooth',block:'start'}); },60); };
  const orig = SCREENS.cv, after = SCREENS.cv.after;
  SCREENS.cv = function(){
    let h = orig.apply(this, arguments);
    /* replace the old tab strip with the cards; keep an anchor for the content */
    h = h.replace(/<div class="wrap"><div class="tabs" style="margin-bottom:18px">[\s\S]*?<\/div><\/div>/, cvCards());
    h = h.replace('<div class="wrap stack-lg" style="padding-bottom:30px">', '<div id="cvContent"></div><div class="wrap stack-lg" style="padding-bottom:30px">');
    return h;
  };
  SCREENS.cv.after = after;
})();

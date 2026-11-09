/* ===== p47 · Phase 5c — kununu at the top of the salary comparison ===== */
(function(){
  const orig = SCREENS.gehalt;
  SCREENS.gehalt = function(){
    let h = orig.apply(this, arguments);
    const marker = '<div class="wrap stack-lg" style="padding-bottom:30px">';
    const k = h.indexOf(marker);
    if(k<0) return h;
    const box = '<div class="card pad-lg kununu"><div class="row" style="align-items:flex-start; gap:14px; flex-wrap:nowrap">'+
      '<span class="kn-ic">'+ic('heart',26)+'</span><div style="min-width:0">'+
      '<div class="eyebrow">Empfehlung · نصيحة قبل أي تقديم</div>'+
      '<h2 style="margin:4px 0 8px">kununu — اعرف الشركة قبل أن تتقدّم</h2>'+
      '<p style="line-height:2">نصيحتي لك: قبل أن تقدّم على أي وظيفة أو توافق على عرض عمل، افتح <b>kununu</b> وابحث عن اسم الشركة. هناك تجد:</p>'+
      '<ul class="ticks" style="margin-top:6px">'+
        '<li>تقييمات الموظفين للشركات.</li>'+
        '<li>تجارب الأشخاص الذين يعملون فيها حاليًا.</li>'+
        '<li>آراء الموظفين السابقين.</li>'+
        '<li>الرواتب التي يشاركها الموظفون.</li>'+
        '<li>بيئة العمل ورضا الموظفين عن الشركة.</li>'+
        '<li>تقييم الإدارة وظروف العمل.</li></ul>'+
      '<p style="line-height:2; margin-top:10px">قراءة تجارب الناس تساعدك على تكوين صورة واقعية عن الشركة قبل أن تقرر التقديم أو تقبل العرض.</p>'+
      '<div class="note warn" style="margin-top:10px">'+ic('alert',16)+'<div><b>انتبه:</b> التقييمات <b>آراء وتجارب يشاركها الموظفون</b> وليست كلها مؤكدة أو موثّقة بالكامل. اقرأ عدة تقييمات، وقارن بينها، ولا تعتمد على تقييم واحد.</div></div>'+
      '<div class="row" style="margin-top:14px"><a class="btn lg" href="https://www.kununu.com/" target="_blank" rel="noopener noreferrer">'+ic('ext',16)+' افتح kununu واكتشف تقييمات الشركة</a></div>'+
      '</div></div></div>';
    return h.slice(0,k+marker.length) + box + h.slice(k+marker.length);
  };
})();

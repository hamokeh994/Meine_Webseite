/* ===== p46 · Phase 5b — richer German texts for "CV + cover letter from a job ad" (local engine) =====
   Rules: nothing is invented. We only (a) lengthen the user's own task phrases into complete, neutral sentences,
   (b) build a fuller profile summary from the facts already entered, (c) add a fit paragraph only when ad keywords
   really match the user's data. If the data is too thin we ask the user for more (notesAr). */
(function(){
  if(typeof tlLocal!=='function') return;
  const SUFFIX = ['im täglichen Arbeitsablauf', 'nach betrieblichen Vorgaben', 'im Rahmen meiner täglichen Aufgaben', 'unter Beachtung der geltenden Vorgaben'];
  const words = s => (s.trim().match(/[A-Za-zÄÖÜäöüß\-]+/g)||[]).length;
  function enrichBullet(x, i){
    let t = String(x||'').trim().replace(/[.;]+$/,'');
    if(!t) return t;
    if(t.length >= 75 || words(t) >= 8) return t + '.';                 // already a full description
    if(/[.!?]$/.test(t)) return t;
    if(/\s[a-zäöüß]+en$/.test(t)) return t + '.';                        // ends with an infinitive ("Wareneingang prüfen"): keep as is
    return t + ' ' + SUFFIX[i % SUFFIX.length] + '.';
  }
  const _orig = tlLocal;
  tlLocal = function(){
    const r = _orig.apply(this, arguments);
    try{
      const cv = r.cv, exps = cv.experience || [];
      const thin = [];
      exps.forEach(e=>{
        const before = e.bullets.length;
        e.bullets = e.bullets.map((b,i)=>enrichBullet(b, i));
        if(before && before < 3) thin.push(e.role||e.company||'');
      });
      /* profile summary: 2–3 complete sentences built only from entered facts */
      const top = exps[0];
      if(top && top.role){
        const pos = r.positionTitle || top.role;
        const tasks = top.bullets.slice(0,3).map(x=>x.replace(/ (im täglichen Arbeitsablauf|nach betrieblichen Vorgaben|im Rahmen meiner täglichen Aufgaben|unter Beachtung der geltenden Vorgaben)\.?$/,'').replace(/\.$/,''));
        let s = (pos.toLowerCase()===top.role.toLowerCase() ? 'Praktische Berufserfahrung als '+top.role : pos+' mit praktischer Berufserfahrung als '+top.role)+(top.company?' bei '+top.company:'')+'.';
        if(tasks.length) s += ' Erfahrung in den Bereichen '+tlListDe(tasks)+'.';
        const ks = (cv.skills||[]).slice(0,3);
        if(ks.length) s += ' Kenntnisse: '+tlListDe(ks)+'.';
        if((cv.languages||[]).length) s += ' Sprachen: '+tlListDe(cv.languages.slice(0,3))+'.';
        cv.summary = s;
      }
      /* letter: a fit paragraph only if the ad really overlaps with what the user entered */
      const used = (r.keywords && r.keywords.used) || [];
      if(used.filter(k=>k.length>=6).length && r.letter && r.letter.body){
        const paras = r.letter.body.split('\n\n');
        const strip = x=>x.replace(/ (im täglichen Arbeitsablauf|nach betrieblichen Vorgaben|im Rahmen meiner täglichen Aufgaben|unter Beachtung der geltenden Vorgaben)\.?$/,'').replace(/\.$/,'');
        const lowUsed = used.map(k=>k.toLowerCase());
        const phrases = exps.reduce((a,e)=>a.concat(e.bullets.map(strip)),[]).filter(x=>lowUsed.some(k=>x.toLowerCase().indexOf(k.slice(0,Math.max(5,Math.floor(k.length*.7))))>=0)).filter((x,i,a)=>a.indexOf(x)===i).slice(0,3);
        const what = phrases.length ? phrases : used.filter(k=>k.length>=6).slice(0,3).map(k=>k.charAt(0).toUpperCase()+k.slice(1));
        const fit = 'Die Anforderungen Ihrer Stellenanzeige, insbesondere '+tlListDe(what)+', decken sich mit meiner bisherigen praktischen Erfahrung. '+
          'Ich arbeite mich gerne in neue Abläufe ein und möchte meine Kenntnisse in Ihrem Unternehmen einbringen und weiter ausbauen.';
        if(paras.length>=2) paras.splice(paras.length-1, 0, fit);
        r.letter.body = paras.join('\n\n');
      }
      if(thin.length) r.notesAr = (r.notesAr||[]).concat('وصف بعض وظائفك قصير ('+thin.slice(0,3).join('، ')+'). كلما كتبت 3–5 مهام حقيقية لكل وظيفة (ماذا فعلت، بأي أدوات، وما النتيجة) صار وصفها أطول وأقوى — دون أن نضيف شيئًا لم تفعله.');
      if(!exps.length || exps.every(e=>!e.bullets.length)) r.notesAr = (r.notesAr||[]).concat('المعلومات غير كافية لنص غني: أضف خبراتك ومهامك أولًا. لا نكتب خبرات أو شهادات لم تذكرها.');
    }catch(e){ console.error('tailor_rich', e); }
    return r;
  };
})();

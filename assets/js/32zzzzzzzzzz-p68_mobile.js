/* ===== p68 · phone first =====
   1) the phone's own back button / back swipe goes one step back inside the site (it used to leave the site)
   2) steps (arrival, way to Germany, study path): on phones the details open right under the tapped step
   3) tables with 3+ columns become cards on phones: every cell gets the name of its column */

/* ---------- 1) browser history ---------- */
(function(){
  const SID = String(Date.now());
  let pos = 0, skip = false;
  const st = i => ({ kn:SID, i:i });
  try{ history.scrollRestoration = 'manual'; history.replaceState(st(0),''); }catch(e){ return; }
  const _go = go, _back = back;
  go = function(){
    const top = NAVSTACK[NAVSTACK.length-1];
    const r = _go.apply(this, arguments);
    if(NAVSTACK[NAVSTACK.length-1] !== top){ pos++; try{ history.pushState(st(pos),''); }catch(e){} }
    return r;
  };
  back = function(){
    if(pos<1){ _back(); return; }
    const was = pos; history.back();
    setTimeout(()=>{ if(pos===was){ pos--; _back(); } }, 350);      // some embedded views never report the step back
  };
  window.addEventListener('popstate', function(e){
    if(skip){ skip = false; return; }
    const s = e.state;
    if(!s || s.kn!==SID) return;                                   // an entry from before a reload
    if(s.i>pos){ skip = true; history.go(pos-s.i); return; }       // «forward» has no saved page
    if(document.querySelector('#sheetRoot .sheet')){ closeSheet(); history.pushState(st(pos),''); return; }
    while(pos>s.i){ pos--; _back(); }
  });
})();

/* ---------- 2) + 3) after every paint ---------- */
function mobSteps(app){
  const d = app.querySelector('.arrdetail'), on = app.querySelector('.arrline .arrnode.on');
  if(d && on && window.matchMedia(on.parentNode.classList.contains('abrline') ? '(max-width:900px)' : '(max-width:700px)').matches) on.after(d);
}
function mobTables(root){
  root.querySelectorAll('table:not([data-cols])').forEach(t=>{
    if(t.closest('.cvpaper,.cvt,.ufpaper,.pdf')) return;
    const r0 = t.rows[0]; if(!r0) return;
    const ths = [...r0.cells]; t.setAttribute('data-cols', ths.length);
    if(ths.length<3 || !ths.every(c=>c.tagName==='TH')) return;
    t.classList.add('tcards');
    [...t.rows].slice(1).forEach(r=>[...r.cells].forEach((c,i)=>{ const l = ths[i] && [...ths[i].childNodes].map(x=>x.textContent.trim()).filter(Boolean).join(' '); if(l) c.setAttribute('data-l', l); }));
  });
}
(function(){
  const _paint = paint;
  paint = function(){
    const r = _paint.apply(this, arguments);
    const app = document.getElementById('app');
    mobSteps(app); mobTables(app);
    return r;
  };
  const app = document.getElementById('app'); let t = 0;
  new MutationObserver(()=>{ clearTimeout(t); t = setTimeout(()=>mobTables(app),60); }).observe(app, { childList:true, subtree:true });
})();

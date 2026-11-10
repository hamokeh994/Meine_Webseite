/* ===== p49 · normalizes Arabic text inside elements that were styled for Latin (letter-spacing, uppercase, LTR numerals) ===== */
(function(){
  const AR = /[؀-ۿ]/;
  const SEL = '.eyebrow,.hintline,.nba .k,.achk,.wm-k,.tag,.num,.bftop span,.stat span,.mono,.pill,.badge-demo';
  function fix(root){
    (root||document).querySelectorAll(SEL).forEach(el=>{
      if(el.classList.contains('arx')) return;
      if(AR.test(el.textContent||'')) el.classList.add('arx');
    });
  }
  let t = null;
  const mo = new MutationObserver(()=>{ if(t) return; t = requestAnimationFrame(()=>{ t=null; fix(); }); });
  function start(){ fix(); mo.observe(document.body,{ childList:true, subtree:true }); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* ===== p66 · Word files in the page language =====
   The older Word exports were written in Arabic only. In German or English, each Word button now builds the file
   from the matching print version (the same content as the PDF), after it has been translated like the page.
   Arabic keeps the original Word files. Lebenslauf, Anschreiben and Motivationsschreiben are German by design and are not touched.
   The file name stays the one the original export would use. ===== */
const DXL_PAIRS = {
  pfDocx:'pfPrint', ivOldDocx:'ivOldPrint', downloadRoadmapDocx:'printRoadmap', langDocx:'langPrint', srcDocx:'srcPrint', kbDocx:'kbPrint',
  volDocx:'volPrint', permDocx:'permPrint', grantsDocxAll:'grantsPrintAll', glDocx:'glPrint', dlLegalDocx:'printLegal',
  bfDocxOne:'bfPrintOne', bfDocxList:'bfPrintList', bfDocxCmp:'bfPrintCmp', bfSelDocx:'bfSelPrint', ivDocx:'ivPrint', ghDocx:'ghPrint',
  dsDocxCheck:'dsPrintCheck', dsDocx:'dsPrint', umDocx:'umPrint', qeDocx:'qePrint', eqDocx:'eqPrint', wbDocx:'wbPrint', wgDocx:'wgPrint',
  stDocx:'stPrint', ehDocx:'ehPrint', dlDocx:'dlPrint'
};
const DXL_BLOCK = {DIV:1,SECTION:1,ARTICLE:1,HEADER:1,FOOTER:1,P:1,UL:1,OL:1,LI:1,TABLE:1,THEAD:1,TBODY:1,TR:1,H1:1,H2:1,H3:1,H4:1,H5:1,BLOCKQUOTE:1};
function dxlText(n){ return String(n.textContent||'').replace(/\s+/g,' ').trim(); }
/* print HTML → Word paragraphs */
function dxlParas(root){
  const P = [];
  const push = (t,o) => { t = String(t).replace(/\s+/g,' ').trim(); if(t) P.push(wp(Object.assign({ t:t, sz:10.5, after:40 }, o||{}))); };
  const style = el => {
    const tag = el.tagName, c = el.classList;
    if(tag==='H1') return { b:true, sz:17, after:60 };
    if(tag==='H2') return { b:true, sz:12.5, rule:true, before:160, after:60 };
    if(tag==='H3'||tag==='H4') return { b:true, sz:11, before:100, after:30 };
    if(c.contains('meta')) return { sz:9.5, color:'555555', after:30 };
    return {};
  };
  const walk = (el, ind, num) => {
    if(el.nodeType!==1) return;
    const tag = el.tagName, c = el.classList;
    if(c.contains('wm') || c.contains('docfoot') || c.contains('noprint') || tag==='SVG' || tag==='SCRIPT' || tag==='STYLE') return;
    if(tag==='TABLE'){
      el.querySelectorAll('tr').forEach(tr=>{ const cells = Array.from(tr.children).map(dxlText).filter(Boolean); if(cells.length) push(cells.join('  —  '), { ind:true, after:20, b:tr.parentElement.tagName==='THEAD' }); });
      return;
    }
    if(tag==='UL'||tag==='OL'){ let i = 0; Array.from(el.children).forEach(li=>{ i++; walk(li, true, tag==='OL' ? i+'. ' : '•  '); }); return; }
    const kids = Array.from(el.childNodes);
    const hasBlock = kids.some(k=>k.nodeType===1 && DXL_BLOCK[k.tagName]);
    if(!hasBlock){
      const chk = c.contains('chk') ? (c.contains('done') ? '☑  ' : '☐  ') : '';
      push((num||'')+chk+dxlText(el), Object.assign(ind ? { ind:true, after:20 } : {}, style(el)));
      return;
    }
    // mixed: text runs between block children become their own paragraphs
    let run = '', first = true;
    const flush = () => { if(run.trim()){ push((first&&num?num:'')+run, Object.assign(ind ? { ind:true, after:20 } : {}, style(el), (el.tagName==='DIV'&&first)?{ b:true }:{})); first = false; } run = ''; };
    kids.forEach(k=>{
      if(k.nodeType===3) run += k.nodeValue;
      else if(k.nodeType===1 && !DXL_BLOCK[k.tagName]){ if(!k.classList.contains('wm')) run += ' '+k.textContent+' '; }
      else { flush(); walk(k, ind, null); }
    });
    flush();
  };
  walk(root, false, null);
  return P;
}
async function dxlBuild(printName, docxName, args){
  // 1) the file name the original export would use
  let name = 'Datei.docx';
  const _sf = saveFile;
  saveFile = async function(n){ name = n; };
  try{ await window['__dxl_'+docxName].apply(null, args); }catch(e){} finally{ saveFile = _sf; }
  // 2) the print version, translated
  let html = '';
  const _pb = printBlock;
  printBlock = function(h){ html = h; };
  try{ window[printName].apply(null, args); }finally{ printBlock = _pb; }
  if(!html){ return window['__dxl_'+docxName].apply(null, args); }
  const box = document.createElement('div');
  box.setAttribute('aria-hidden','true'); box.style.cssText = 'position:absolute;left:-99999px;top:0;width:800px';
  box.innerHTML = html; document.body.appendChild(box);
  try{
    i18nApply(box);
    const paras = dxlParas(box);
    await saveFile(name, docxBlob(paras), box.innerText);
  } finally { box.remove(); }
}
(function(){
  Object.keys(DXL_PAIRS).forEach(d=>{
    const orig = window[d], p = DXL_PAIRS[d];
    if(typeof orig!=='function' || typeof window[p]!=='function') return;
    window['__dxl_'+d] = orig;
    window[d] = function(){
      const args = Array.from(arguments);
      if(typeof LANG==='undefined' || LANG==='ar') return orig.apply(this, args);
      return dxlBuild(p, d, args);
    };
  });
})();

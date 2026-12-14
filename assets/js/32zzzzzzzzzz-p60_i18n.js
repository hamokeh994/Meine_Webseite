/* ===== p60 · Language switch: عربي / Deutsch / English =====
   The pages are still written in Arabic. After every render, Arabic text "units" are looked up
   in I18N (key = Arabic text with inline child elements written as [k]…[/k] or [k/]) and replaced.
   Inline children (links, <b>, German terms, icons) are kept from the original, so links and icons still work.
   Pages that are not translated yet show a short note.  Data: I18N_DE / I18N_EN in p61. */
var LANG = (function(){ try{ const l = localStorage.getItem('kn_lang'); return (l==='de'||l==='en') ? l : 'ar'; }catch(e){ return 'ar'; } })();
var I18N_MISS = {};
const I18N_SCREENS = ['home','flow','other','abroad','abroadUni','visa','inPapers','arrival'];
const I18N_INLINE = {B:1,STRONG:1,I:1,EM:1,SPAN:1,A:1,SVG:1,BR:1,SMALL:1,CODE:1,SUP:1,SUB:1,BDI:1,U:1,MARK:1,KBD:1,LABEL:1};
const I18N_AR = /[؀-ۿ]/;
function i18nDict(){ return LANG==='de' ? (window.I18N_DE||{}) : LANG==='en' ? (window.I18N_EN||{}) : null; }
function i18nNorm(s){ return String(s).replace(/\s+/g,' ').trim(); }
function i18nDeepInline(el){ for(const c of el.children){ if(!I18N_INLINE[c.tagName.toUpperCase()]) return false; if(c.tagName.toUpperCase()!=='SVG' && !i18nDeepInline(c)) return false; } return true; }
function i18nKey(el){
  let k = '', n = 0;
  el.childNodes.forEach(c=>{
    if(c.nodeType===3) k += c.nodeValue;
    else if(c.nodeType===1){
      const t = c.tagName.toUpperCase();
      const txt = i18nNorm(c.textContent);
      if(t==='SVG' || t==='BR' || !txt) k += '['+n+'/]'; else if(!I18N_AR.test(txt)) k += '['+n+']*[/'+n+']'; else k += '['+n+']'+txt+'[/'+n+']';
      n++;
    }
  });
  return i18nNorm(k);
}
function i18nBuild(el, tpl){
  const kids = Array.from(el.children);
  const frag = document.createDocumentFragment();
  const re = /\[(\d+)\/\]|\[(\d+)\]([\s\S]*?)\[\/\2\]/g;
  let last = 0, m;
  while((m = re.exec(tpl))){
    if(m.index>last) frag.appendChild(document.createTextNode(tpl.slice(last, m.index)));
    const i = +(m[1]!==undefined ? m[1] : m[2]); const src = kids[i];
    if(src){
      if(m[1]!==undefined) frag.appendChild(src.cloneNode(true));
      else {
        const inner = m[3];
        if(inner==='*' || i18nNorm(src.textContent)===i18nNorm(inner)) frag.appendChild(src.cloneNode(true));
        else { const c = src.cloneNode(false); if(/\[\d+[\]\/]/.test(inner)) c.innerHTML=''; c.textContent = inner; frag.appendChild(c); }
      }
    }
    last = re.lastIndex;
  }
  if(last<tpl.length) frag.appendChild(document.createTextNode(tpl.slice(last)));
  el.textContent = ''; el.appendChild(frag);
}
function i18nAttr(el, d){
  ['aria-label','placeholder','title'].forEach(a=>{
    const v = el.getAttribute && el.getAttribute(a);
    if(v && I18N_AR.test(v)){ const t = d[i18nNorm(v)]; if(t) el.setAttribute(a,t); else I18N_MISS[i18nNorm(v)] = 1; }
  });
}
function i18nWalk(el, d){
  if(el.nodeType!==1) return;
  const tag = el.tagName.toUpperCase();
  if(tag==='SCRIPT'||tag==='STYLE'||tag==='SVG'||tag==='TEXTAREA'||el.hasAttribute('data-noi18n')) return;
  i18nAttr(el, d);
  if(tag==='OPTION'){ const k=i18nNorm(el.textContent); if(I18N_AR.test(k)){ if(d[k]) el.textContent=d[k]; else I18N_MISS[k]=1; } return; }
  if(tag==='INPUT'){ return; }
  let direct = false;
  el.childNodes.forEach(c=>{ if(c.nodeType===3 && I18N_AR.test(c.nodeValue)) direct = true; });
  if(direct && i18nDeepInline(el)){
    const k = i18nKey(el);
    if(d[k]!==undefined){ i18nBuild(el, d[k]); return; }
    I18N_MISS[k] = 1;
    Array.from(el.children).forEach(c=>i18nWalk(c,d));
    return;
  }
  el.childNodes.forEach(c=>{
    if(c.nodeType===3 && I18N_AR.test(c.nodeValue)){
      const k = i18nNorm(c.nodeValue);
      if(d[k]!==undefined) c.nodeValue = ' '+d[k]+' '; else I18N_MISS[k] = 1;
    }
  });
  Array.from(el.children).forEach(c=>i18nWalk(c,d));
}
function i18nApply(root){ const d = i18nDict(); if(!d || !root) return; i18nWalk(root, d); }

function i18nDir(){
  const rtl = LANG==='ar';
  document.documentElement.setAttribute('lang', LANG); document.documentElement.setAttribute('dir', rtl?'rtl':'ltr');
  const cw = document.querySelector('.colwrap'); if(cw){ cw.setAttribute('dir', rtl?'rtl':'ltr'); cw.setAttribute('lang', LANG); }
  document.body.classList.toggle('ltr', !rtl);
}
function setLang(l){
  LANG = (l==='de'||l==='en') ? l : 'ar';
  try{ localStorage.setItem('kn_lang', LANG); }catch(e){}
  i18nDir(); i18nTopbar(); rerender();
}
function i18nTopbar(){
  const bar = document.querySelector('.topbar'); if(!bar) return;
  let sw = document.getElementById('langSw');
  if(!sw){
    sw = document.createElement('div'); sw.id = 'langSw'; sw.className = 'langsw'; sw.setAttribute('role','group'); sw.setAttribute('data-noi18n','1');
    const sb = document.getElementById('searchBtn'); bar.insertBefore(sw, sb || null);
  }
  sw.setAttribute('aria-label', LANG==='de'?'Sprache':LANG==='en'?'Language':'اللغة');
  sw.innerHTML = [['ar','ع','العربية'],['de','DE','Deutsch'],['en','EN','English']].map(x=>
    '<button class="'+(LANG===x[0]?'on':'')+'" aria-pressed="'+(LANG===x[0])+'" title="'+x[2]+'" lang="'+x[0]+'" onclick="setLang(\''+x[0]+'\')">'+x[1]+'</button>').join('');
  const lab = { de:['Zurück','Startseite','Mein Konto','Suche'], en:['Back','Home','My account','Search'], ar:['رجوع','الرئيسية','حسابي','بحث'] }[LANG];
  const bb = document.querySelector('#backBtn span'); if(bb) bb.textContent = lab[0];
  const hb = document.querySelector('#homeBtn span'); if(hb) hb.textContent = lab[1];
  const pl = document.getElementById('profileLabel'); if(pl && LANG!=='ar') pl.textContent = lab[2];
  const se = document.getElementById('searchBtn'); if(se) se.setAttribute('aria-label', lab[3]);
}
function i18nPageNote(){
  if(LANG==='ar' || I18N_SCREENS.indexOf(CURRENT)>=0) return '';
  return '<div class="wrap" dir="ltr" lang="'+LANG+'" style="padding-top:14px; direction:ltr; text-align:left"><div class="note info i18nnote" data-noi18n="1">'+ic('info',16)+'<div>'+
    (LANG==='de' ? 'Diese Seite gibt es im Moment nur auf Arabisch. Wir übersetzen sie bald.' : 'This page is only in Arabic for now. We will translate it soon.')+
    ' <button class="linkbtn" onclick="go(\'home\')">'+(LANG==='de'?'Zur Startseite':'Go to home')+'</button></div></div></div>';
}
(function(){
  const _paint = paint;
  paint = function(){
    _paint.apply(this, arguments);
    i18nTopbar();
    if(LANG==='ar') return;
    const app = document.getElementById('app');
    const note = i18nPageNote();
    if(note && app.firstElementChild){
      const pg = app.firstElementChild; pg.setAttribute('dir','rtl'); pg.setAttribute('lang','ar'); pg.style.direction='rtl'; pg.style.textAlign='right';
      pg.insertAdjacentHTML('afterbegin', note);
    }
    if(I18N_SCREENS.indexOf(CURRENT)>=0) i18nApply(app);
    else { const f = app.querySelector('.appfoot, footer'); if(f) i18nApply(f); }
  };
  const _os = openSheet;
  openSheet = function(){ const r = _os.apply(this, arguments); if(LANG!=='ar') i18nApply(document.getElementById('sheetRoot')); return r; };
  /* achievement pop-ups are Arabic-only for now: in DE/EN they are recorded silently */
  if(typeof achCelebrate==='function'){ const _a=achCelebrate; achCelebrate=function(){ if(LANG==='ar') return _a.apply(this,arguments); }; }
  if(typeof achCelebrateBig==='function'){ const _b=achCelebrateBig; achCelebrateBig=function(){ if(LANG==='ar') return _b.apply(this,arguments); }; }
  i18nDir();
})();

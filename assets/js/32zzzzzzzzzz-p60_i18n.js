/* ===== p60 · Language switch: عربي / Deutsch / English =====
   The pages are still written in Arabic. After every render, Arabic text "units" are looked up
   in I18N (key = Arabic text with inline child elements written as [k]…[/k] or [k/]) and replaced.
   Inline children (links, <b>, German terms, icons) are kept from the original, so links and icons still work.
   Everything inside #app, sheets, toasts and pop-ups is translated.  Data: I18N_DE / I18N_EN in p61. */
var LANG = (function(){ try{ const l = localStorage.getItem('kn_lang'); return (l==='de'||l==='en') ? l : 'ar'; }catch(e){ return 'ar'; } })();
var I18N_MISS = {};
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
function i18nGenKey(el){
  let k = '', n = 0;
  el.childNodes.forEach(c=>{
    if(c.nodeType===3) k += c.nodeValue;
    else if(c.nodeType===1){ const t = c.tagName.toUpperCase(); const txt = i18nNorm(c.textContent); k += (t==='SVG'||t==='BR'||!txt) ? '['+n+'/]' : '['+n+']*[/'+n+']'; n++; }
  });
  return i18nNorm(k);
}
/* numbers: "باقي 3 سؤال" is looked up as "باقي # سؤال" and the numbers are put back */
const I18N_NUM = /\d+(?:[.,]\d+)?/g;
function i18nNumForm(k){
  const toks = []; let f = k.replace(/\[\/?\d+\/?\]/g, m=>{ toks.push(m); return '\u0001'; });
  const nums = f.match(I18N_NUM) || []; f = f.replace(I18N_NUM, '#');
  let i = 0; f = f.replace(/\u0001/g, ()=>toks[i++]);
  return { f:f, nums:nums };
}
function i18nNum(k, d){
  if(!/\d/.test(k.replace(/\[\/?\d+\/?\]/g,''))) return undefined;
  const r = i18nNumForm(k); const t = d[r.f];
  if(t===undefined) return undefined;
  let i = 0;
  return t.replace(/#/g, ()=>{ const n = r.nums[i++]; return n===undefined ? '#' : (LANG==='de' ? n.replace(/^(\d+)\.(\d+)$/,'$1,$2') : n); });
}
function i18nMiss(k){ if(/\d/.test(k.replace(/\[\/?\d+\/?\]/g,''))) k = i18nNumForm(k).f; I18N_MISS[k] = 1; }
/* mixed text such as "إيميل إلى Volunta" or a German letter with one Arabic name: each Arabic part is looked up on its own */
const I18N_RUN = /[\u0600-\u06FF]+(?:[\s\u060C\u061F]+[\u0600-\u06FF]+)*/g;
function i18nRuns(k, d){
  if(!/[A-Za-zÄÖÜäöüß]{3}/.test(k.replace(/\[\/?\d+\/?\]/g,''))) return undefined;
  const runs = k.match(I18N_RUN); if(!runs || runs.length>3) return undefined;
  for(const r of runs){ if(d[r]===undefined) return undefined; }
  return k.replace(I18N_RUN, r=>d[r]);
}
function i18nLook(k, d){ if(d[k]!==undefined) return d[k]; const n = i18nNum(k, d); return n!==undefined ? n : i18nRuns(k, d); }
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
    if(v && I18N_AR.test(v)){ const t = i18nLook(i18nNorm(v), d); if(t) el.setAttribute(a,t); else i18nMiss(i18nNorm(v)); }
  });
}
function i18nWalk(el, d){
  if(el.nodeType!==1) return;
  const tag = el.tagName.toUpperCase();
  if(tag==='SCRIPT'||tag==='STYLE'||el.hasAttribute('data-noi18n')) return;
  i18nAttr(el, d);
  if(tag==='SVG'||tag==='TEXTAREA') return;
  if(tag==='OPTION'){ const k=i18nNorm(el.textContent); if(I18N_AR.test(k)){ const t=i18nLook(k,d); if(t!==undefined) el.textContent=t; else i18nMiss(k); } return; }
  if(tag==='INPUT'){ return; }
  let direct = false;
  el.childNodes.forEach(c=>{ if(c.nodeType===3 && I18N_AR.test(c.nodeValue)) direct = true; });
  if(direct && i18nDeepInline(el)){
    const k = i18nKey(el);
    let t = i18nLook(k, d);
    if(t!==undefined){ i18nBuild(el, t); return; }
    const g = i18nGenKey(el);
    if(g!==k){ t = i18nLook(g, d); if(t!==undefined){ i18nBuild(el, t); Array.from(el.children).forEach(c=>i18nWalk(c,d)); return; } }
    if(el.children.length && Array.from(el.children).some(c=>I18N_AR.test(c.textContent))) { i18nMiss(g); Array.from(el.children).forEach(c=>i18nWalk(c,d)); return; }
    if(!(k.indexOf('[')>=0 && I18N_PH.de && Object.keys(I18N_PH.de).some(p=>k.indexOf(p)>=0))) i18nMiss(k);
    Array.from(el.children).forEach(c=>i18nWalk(c,d));
    return;
  }
  el.childNodes.forEach(c=>{
    if(c.nodeType===3 && I18N_AR.test(c.nodeValue)){
      const k = i18nNorm(c.nodeValue);
      const t = i18nLook(k, d); if(t!==undefined) c.nodeValue = ' '+t+' '; else if(!Object.keys(I18N_PH.de).some(p=>k.indexOf(p)>=0)) i18nMiss(k);
    }
  });
  Array.from(el.children).forEach(c=>i18nWalk(c,d));
}
const I18N_PH = { de:{'[أكمل هذا الجزء بنفسك]':'[Bitte selbst ergänzen]','[الاسم]':'[Name]','[التاريخ]':'[Datum]','[المدينة]':'[Ort]','[الهاتف · البريد]':'[Telefon · E-Mail]'},
                  en:{'[أكمل هذا الجزء بنفسك]':'[Fill in this part yourself]','[الاسم]':'[Name]','[التاريخ]':'[Date]','[المدينة]':'[City]','[الهاتف · البريد]':'[Phone · Email]'} };
function i18nPh(str){ const m = I18N_PH[LANG]; if(!m) return str; for(const k in m) str = str.split(k).join(m[k]); return str; }
function i18nPhWalk(root){
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
  while((n = w.nextNode())) if(n.nodeValue.indexOf('[')>=0 && I18N_AR.test(n.nodeValue)) n.nodeValue = i18nPh(n.nodeValue);
  root.querySelectorAll('textarea').forEach(t=>{ if(I18N_AR.test(t.value)) t.value = i18nPh(t.value); });
}
function i18nApply(root){ const d = i18nDict(); if(!d || !root) return; i18nWalk(root, d); i18nPhWalk(root); }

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
  sw.innerHTML = [['ar','AR','العربية'],['de','DE','Deutsch'],['en','EN','English']].map(x=>
    '<button class="'+(LANG===x[0]?'on':'')+'" aria-pressed="'+(LANG===x[0])+'" title="'+x[2]+'" lang="'+x[0]+'" onclick="setLang(\''+x[0]+'\')">'+x[1]+'</button>').join('');
  const lab = { de:['Zurück','Startseite','Mein Konto','Suche'], en:['Back','Home','My account','Search'], ar:['رجوع','الرئيسية','حسابي','بحث'] }[LANG];
  const bb = document.querySelector('#backBtn span'); if(bb) bb.textContent = lab[0];
  const hb = document.querySelector('#homeBtn span'); if(hb) hb.textContent = lab[1];
  const pl = document.getElementById('profileLabel'); if(pl && LANG!=='ar') pl.textContent = lab[2];
  const se = document.getElementById('searchBtn'); if(se) se.setAttribute('aria-label', lab[3]);
}
(function(){
  const _paint = paint;
  paint = function(){
    _paint.apply(this, arguments);
    i18nTopbar();
    if(LANG==='ar') return;
    i18nApply(document.getElementById('app'));
    ['sidenav','tabbar'].forEach(id=>{ const n = document.getElementById(id); if(n) i18nApply(n); });
  };
  const _os = openSheet;
  openSheet = function(){ const r = _os.apply(this, arguments); if(LANG!=='ar') i18nApply(document.getElementById('sheetRoot')); return r; };
  const _t = toast;
  /* messages with a number or a file name inside */
  const TP = [
    [/^باقي (\d+) سؤال في هذه الخطوة$/, n=>'Noch '+n+' Fragen in diesem Schritt', n=>n+' questions left in this step'],
    [/^تم حفظ الملف: (.*)$/, f=>'Datei gespeichert: '+f, f=>'File saved: '+f],
    [/^جارٍ (?:التنزيل|تنزيل): (.*)$/, f=>'Wird heruntergeladen: '+f, f=>'Downloading: '+f],
    [/^تم التحليل — قرأنا (.*)$/, h=>'Analyse fertig — gelesen: '+tr(h), h=>'Analysis done — read: '+tr(h)],
    [/^أُضيفت إلى المقارنة \((\d+)\)$/, n=>'Zum Vergleich hinzugefügt ('+n+')', n=>'Added to comparison ('+n+')'],
    [/^حدث خطأ: (.*)$/, e=>'Ein Fehler ist passiert: '+e, e=>'An error happened: '+e],
    [/^تم نسخ (\d+) (?:مصطلحًا|عنصرًا)$/, n=>n+' Einträge kopiert', n=>n+' items copied']
  ];
  toast = function(msg){
    const d = i18nDict();
    if(d){ const k = i18nNorm(msg); const t0 = i18nLook(k, d);
      if(t0!==undefined) msg = t0;
      else { const m = TP.find(x=>x[0].test(k)); if(m){ const a = k.match(m[0]); msg = (LANG==='de'?m[1]:m[2])(a[1]); } else if(I18N_AR.test(k)) i18nMiss(k); } }
    return _t.call(this, msg); };
  /* achievement pop-ups: rebuilt in the chosen language */
  function tr(x){ const d = i18nDict(); const k = i18nNorm(x||''); return (d && d[k]!==undefined) ? d[k] : x; }
  const W = { de:{nl:'Neues Level: ',na:'Neuer Erfolg',more:n=>' · und '+n+' weitere',pts:' Punkte',mine:'Meine Erfolge',close:'Schließen',
                  rk:'Moment „Ich bin bereit“',sk:'Eine ganze Etappe geschafft',rh:'Du bist bereit für die Bewerbung!',sh:'Glückwunsch — ',ropen:n=>' · und '+n+' weitere Erfolge freigeschaltet',rgo:'Bewerbung starten',sgo:'Weiter mit meinem Plan',x:'Schließen'},
            en:{nl:'New level: ',na:'New achievement',more:n=>' · and '+n+' more',pts:' points',mine:'My achievements',close:'Close',
                  rk:'“I’m ready” moment',sk:'You finished a whole stage',rh:'You are ready to apply!',sh:'Congratulations — ',ropen:n=>' · and you unlocked '+n+' more',rgo:'Start applying',sgo:'Continue my plan',x:'Close'} };
  if(typeof achCelebrate==='function'){ const _a=achCelebrate; achCelebrate=function(list, newLevel){
    const r=_a.apply(this,arguments); if(LANG==='ar') return r;
    const e=document.getElementById('achPop'), w=W[LANG]; if(!e) return r;
    const a=list[0], extra=list.length-1, pts=list.reduce((n,x)=>n+x.pts,0);
    e.setAttribute('dir','ltr'); e.setAttribute('lang',LANG);
    const k=e.querySelector('.achk'); if(k) k.textContent = newLevel ? w.nl+tr(newLevel.t) : w.na;
    const b=e.querySelector('.achtx b'); if(b) b.textContent = tr(a.t);
    const dd=e.querySelector('.achd'); if(dd) dd.innerHTML = esc(tr(a.d))+(extra>0?esc(w.more(extra)):'')+' · <span class="num">+'+pts+'</span>'+w.pts;
    const g=e.querySelector('.achgo'); if(g) g.textContent = w.mine;
    const x=e.querySelector('.achx'); if(x) x.setAttribute('aria-label', w.close);
    return r; }; }
  if(typeof achCelebrateBig==='function'){ const _b=achCelebrateBig; achCelebrateBig=function(a, extra){
    const r=_b.apply(this,arguments); if(LANG==='ar') return r;
    const e=document.getElementById('achBig'), w=W[LANG]; if(!e) return r;
    const ready = a.kind==='ready';
    e.setAttribute('dir','ltr'); e.setAttribute('lang',LANG); e.setAttribute('aria-label', tr(a.t));
    const k=e.querySelector('.achk'); if(k) k.textContent = ready ? w.rk : w.sk;
    const h=e.querySelector('h2'); if(h) h.textContent = ready ? w.rh : w.sh+tr(a.t);
    const ps=e.querySelectorAll('p'); if(ps[0]) ps[0].textContent = tr(a.d)+'.';
    if(ps[1]) ps[1].innerHTML = '<span class="num">+'+a.pts+'</span>'+w.pts+(extra>0?esc(w.ropen(extra)):'');
    const bs=e.querySelectorAll('.btn'); if(bs[0]) bs[0].textContent = ready ? w.rgo : w.sgo; if(bs[1]) bs[1].textContent = w.x;
    return r; }; }
  /* parts of a page that update without a full redraw (filters, quiz, results…) are translated as soon as they change */
  let busy = false;
  const obs = new MutationObserver(muts=>{
    if(LANG==='ar' || busy) return;
    const roots = new Set();
    muts.forEach(m=>{
      let t = m.type==='characterData' ? m.target.parentElement : m.target;
      if(t && t.nodeType===1 && !t.closest('[data-noi18n],textarea,script,style,[contenteditable]')) roots.add(t);
    });
    if(!roots.size) return;
    busy = true;
    try{ roots.forEach(r=>{ if(r.isConnected) i18nApply(r.parentElement && r.parentElement!==document.documentElement ? r.parentElement : r); }); }
    finally{ obs.takeRecords(); busy = false; }
  });
  obs.observe(document.body, { childList:true, subtree:true, characterData:true });
  i18nDir();
})();

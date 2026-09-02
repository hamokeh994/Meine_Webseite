/* ===== p5_core.js ===== */
/* ================= الحالة والتخزين ================= */
const LS_KEY = 'kn_state_v1';
const DEFAULT_STATE = {
  onb:{ loc:null, goal:null, done:false },
  a:{ basics:{}, lang:{}, traits:{}, cond:{} },
  assessDone:false,
  cv:{ text:'', fileName:'', analysis:null, b:null, tpl:'ats' },
  jd:'',
  apps:[],
  checks:{},
  interview:{},
  pinned:[]
};
let S = load(); ensure();

function load(){
  try{
    const raw = localStorage.getItem(LS_KEY);
    if(!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
    const p = JSON.parse(raw);
    return Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), p);
  }catch(e){ return JSON.parse(JSON.stringify(DEFAULT_STATE)); }
}
function ensure(){
  S.a = S.a || {};
  ['basics','lang','traits','cond','docs'].forEach(k=>{ if(!S.a[k]) S.a[k]={}; });
  S.cv = S.cv || {}; S.apps = S.apps || []; S.checks = S.checks || {}; S.interview = S.interview || {};
}
function save(){ try{ localStorage.setItem(LS_KEY, JSON.stringify(S)); }catch(e){} }
function resetAll(){ S = JSON.parse(JSON.stringify(DEFAULT_STATE)); save(); go('home'); toast('تم مسح كل بياناتك من هذا المتصفح'); }

/* ================= أدوات ================= */
const $ = s => document.querySelector(s);
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function js(s){ return String(s==null?'':s).replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/\r?\n/g,'\\n').replace(/"/g,'&quot;').replace(/</g,'\\x3C'); }
function de(s){ return '<span class="de">'+esc(s)+'</span>'; }
function num(s){ return '<span class="num">'+esc(s)+'</span>'; }
function byId(id){ return CAREERS.find(c=>c.id===id); }
function fieldName(id){ const f = FIELDS.find(x=>x.id===id); return f?f.ar:''; }
function fieldDe(id){ const f = FIELDS.find(x=>x.id===id); return f?f.de:''; }

function toast(msg){
  let t = document.getElementById('toast');
  if(!t){ t = document.createElement('div'); t.id='toast'; document.body.appendChild(t);
    t.style.cssText='position:fixed;bottom:calc(var(--nav-h) + 18px);inset-inline:0;margin:auto;width:max-content;max-width:88%;background:#2e6417;color:#fff;padding:11px 18px;border-radius:11px;z-index:99;font-size:.9rem;box-shadow:var(--sh3);text-align:center';
  }
  t.textContent = msg; t.style.opacity='1';
  clearTimeout(t._t); t._t = setTimeout(()=>{ t.style.opacity='0'; }, 2600);
}
async function copyText(txt, msg){
  try{ await navigator.clipboard.writeText(txt); toast(msg||'تم النسخ'); }
  catch(e){
    const ta=document.createElement('textarea'); ta.value=txt; ta.style.position='fixed'; ta.style.opacity='0';
    document.body.appendChild(ta); ta.select();
    try{ document.execCommand('copy'); toast(msg||'تم النسخ'); }catch(e2){ toast('انسخ يدويًا من الحقل'); }
    ta.remove();
  }
}
function openSheet(html){
  const r = $('#sheetRoot');
  r.innerHTML = '<div class="sheet-bg" onclick="if(event.target===this)closeSheet()"><div class="sheet fadein" role="dialog" aria-modal="true"><div class="handle"></div>'+html+'</div></div>';
  document.body.style.overflow='hidden';
}
function closeSheet(){ $('#sheetRoot').innerHTML=''; document.body.style.overflow=''; }

const ICONS = {
  home:'<path d="M4 10.5L12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2.1 5.4-5.4 2.1 2.1-5.4z"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.4-4.4"/>',
  cap:'<path d="M12 4l9 4.6-9 4.6-9-4.6z"/><path d="M6.5 10.8V16c0 1.4 2.5 2.6 5.5 2.6s5.5-1.2 5.5-2.6v-5.2"/>',
  doc:'<path d="M14 3H7a1.5 1.5 0 0 0-1.5 1.5v15A1.5 1.5 0 0 0 7 21h10a1.5 1.5 0 0 0 1.5-1.5V7.5z"/><path d="M14 3v4.5h4.5"/><path d="M8.5 13h7M8.5 16.5h5"/>',
  mail:'<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',
  list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  map:'<path d="M9 4.5L3.5 7v13L9 17.5l6 3 5.5-2.5v-13L15 7.5z"/><path d="M9 4.5v13M15 7.5v13"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3.5 9.5h17M3.5 14.5h17M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18"/>',
  book:'<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H12v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H12v16h6.5a1.5 1.5 0 0 0 1.5-1.5z"/>',
  link:'<path d="M10 13.5a3.5 3.5 0 0 0 5 0l3-3a3.5 3.5 0 0 0-5-5l-1.2 1.2"/><path d="M14 10.5a3.5 3.5 0 0 0-5 0l-3 3a3.5 3.5 0 0 0 5 5l1.2-1.2"/>',
  user:'<circle cx="12" cy="8" r="3.4"/><path d="M4.5 20c1.2-3.6 4-5.4 7.5-5.4S18.3 16.4 19.5 20"/>',
  lang:'<path d="M4 6h9M8.5 4v2c0 4-2 7-4.5 8.5"/><path d="M6.5 10.5c1.5 2.5 3.5 4 6 4.8"/><path d="M12.5 20l4-9 4 9M14 17h5"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  arrow:'<path d="M14 6l-6 6 6 6"/>',
  ext:'<path d="M14 4h6v6"/><path d="M20 4l-8.5 8.5"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.6"/>',
  alert:'<path d="M12 4l9 15.5H3z"/><path d="M12 10v4M12 16.6v.5"/>',
  bolt:'<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>',
  more:'<circle cx="6" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18" cy="12" r="1.4"/>',
  grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/>',
  heart:'<path d="M12 20s-7-4.5-7-9.2A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.8C19 15.5 12 20 12 20z"/>',
  shield:'<path d="M12 3l7.5 3v6c0 4.2-3 7.7-7.5 9-4.5-1.3-7.5-4.8-7.5-9V6z"/><path d="M9 12l2 2 4-4"/>',
  download:'<path d="M12 4v10M8 11l4 4 4-4"/><path d="M5 19h14"/>',
  mailic:'<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
  moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  award:'<circle cx="12" cy="9" r="5.2"/><path d="M8.5 13.5L7 21l5-2.5L17 21l-1.5-7.5"/>',
  words:'<path d="M4 7h16M4 12h10M4 17h13"/>'
};
function ic(name, size, sw){
  return '<svg width="'+(size||18)+'" height="'+(size||18)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||1.9)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICONS[name]||'')+'</svg>';
}

/* ================= التنقل ================= */
let NAV = [
  { id:'home',       ar:'الرئيسية',        icon:'home',    grp:'ابدأ' },
  { id:'dashboard',  ar:'لوحتي',           icon:'grid',    grp:'ابدأ' },
  { id:'assess',     ar:'اكتشف مهنتك',     icon:'compass', grp:'ابدأ' },
  { id:'roadmap',    ar:'خطتي',            icon:'map',     grp:'ابدأ' },
  { id:'berufe',     ar:'المهن والتدريب',  icon:'grid',    grp:'ابحث عن فرصة' },
  { id:'jobs',       ar:'البحث عن وظيفة',  icon:'search',  grp:'ابحث عن فرصة' },
  { id:'plattformen',ar:'منصات البحث',     icon:'globe',   grp:'ابحث عن فرصة' },
  { id:'ausbildung', ar:'Ausbildung',      icon:'cap',     grp:'ابحث عن فرصة' },
  { id:'studium',    ar:'Studium',         icon:'cap',     grp:'ابحث عن فرصة' },
  { id:'volunteer',  ar:'التطوع',          icon:'heart',   grp:'ابحث عن فرصة' },
  { id:'grants',     ar:'المنح',           icon:'award',   grp:'ابحث عن فرصة' },
  { id:'cv',         ar:'السيرة الذاتية',  icon:'doc',     grp:'جهّز ملفك' },
  { id:'bewerbung',  ar:'Bewerbung',       icon:'mail',    grp:'جهّز ملفك' },
  { id:'interview',  ar:'المقابلة',        icon:'mic',     grp:'جهّز ملفك' },
  { id:'ivbank',     ar:'بنك أسئلة المقابلات', icon:'words', grp:'جهّز ملفك' },
  { id:'gehalt',     ar:'مقارنة الرواتب',  icon:'award',   grp:'جهّز ملفك' },
  { id:'tracker',    ar:'طلباتي',          icon:'list',    grp:'جهّز ملفك' },
  { id:'permits',    ar:'الإقامة والتأشيرات', icon:'shield', grp:'اعرف أكثر' },
  { id:'glossary',   ar:'المعجم المهني',    icon:'book',    grp:'اعرف أكثر' },
  { id:'language',   ar:'الألمانية المهنية', icon:'lang',  grp:'اعرف أكثر' },
  { id:'abroad',     ar:'طريقك إلى ألمانيا', icon:'globe', grp:'اعرف أكثر' },
  { id:'kb',         ar:'دليل Ausbildung', icon:'book',    grp:'اعرف أكثر' },
  { id:'sources',    ar:'المصادر الرسمية', icon:'link',    grp:'اعرف أكثر' },
  { id:'legal',      ar:'حقوق النشر والاستخدام', icon:'shield', grp:'اعرف أكثر' },
  { id:'impressum',  ar:'Impressum · بيانات الناشر', icon:'info', grp:'اعرف أكثر' },
  { id:'datenschutz',ar:'Datenschutz · حماية البيانات', icon:'shield', grp:'اعرف أكثر' }
];
const TABS = [
  { id:'home', ar:'الرئيسية', icon:'home' },
  { id:'assess', ar:'اكتشف', icon:'compass' },
  { id:'jobs', ar:'ابحث', icon:'search' },
  { id:'cv', ar:'CV', icon:'doc' },
  { id:'more', ar:'المزيد', icon:'more' }
];

let CURRENT = 'home', CURRENT_ARG = null, NAVSTACK = [];
function renderNav(){
  let last='', h='';
  NAV.forEach(n=>{
    if(n.grp!==last){ h += '<div class="grp">'+esc(n.grp)+'</div>'; last=n.grp; }
    h += '<button class="'+(CURRENT===n.id?'on':'')+'" onclick="go(\''+n.id+'\')">'+ic(n.icon,17)+'<span>'+esc(n.ar)+'</span></button>';
  });
  $('#sidenav').innerHTML = h;
  $('#tabbar').innerHTML = TABS.map(t=>
    '<button class="'+(CURRENT===t.id?'on':'')+'" onclick="'+(t.id==='more'?'moreSheet()':'go(\''+t.id+'\')')+'">'+ic(t.icon,20)+'<span>'+esc(t.ar)+'</span></button>'
  ).join('');
}
function moreSheet(){
  const items = NAV.filter(n=>!['home','assess','jobs','cv'].includes(n.id));
  openSheet('<h3 style="margin-bottom:14px">كل الأقسام</h3><div class="grid c2">'+
    items.map(n=>'<button class="tile" onclick="closeSheet();go(\''+n.id+'\')"><span class="ic">'+ic(n.icon,18)+'</span><span><b>'+esc(n.ar)+'</b></span></button>').join('')+
    '</div><button class="btn ghost block" style="margin-top:14px" onclick="closeSheet()">إغلاق</button>');
}

const SCREENS = {};
function paint(){
  const app = $('#app');
  app.innerHTML = '<div class="fadein">'+SCREENS[CURRENT](CURRENT_ARG)+
    (typeof appFooter==='function' ? appFooter() : '')+'</div>';
  if(SCREENS[CURRENT].after) SCREENS[CURRENT].after(CURRENT_ARG);
  const p = $('#profileLabel');
  if(p) p.textContent = S.assessDone ? 'ملفي' : 'حسابي';
  updateBack();
}
function go(id, arg, opts){
  opts = opts || {};
  if(!SCREENS[id]){ id='home'; arg=null; }
  const same = (id===CURRENT && String(arg)===String(CURRENT_ARG));
  if(!opts.noPush && !same){
    NAVSTACK.push({ id:CURRENT, arg:CURRENT_ARG, y:window.scrollY });
    if(NAVSTACK.length>40) NAVSTACK.shift();
  }
  const y = opts.keepScroll ? window.scrollY : 0;
  CURRENT = id; CURRENT_ARG = (arg===undefined?null:arg);
  renderNav(); paint();
  window.scrollTo({ top:y, behavior:'instant' });
  save();
}
/* إعادة رسم الشاشة الحالية دون فقدان مكان القراءة ودون إضافة خطوة في سجل الرجوع */
function rerender(){ go(CURRENT, CURRENT_ARG, { keepScroll:true, noPush:true }); }
function back(){
  const p = NAVSTACK.pop();
  if(!p){ go('home',null,{noPush:true}); return; }
  CURRENT = p.id; CURRENT_ARG = p.arg;
  renderNav(); paint();
  window.scrollTo({ top:p.y||0, behavior:'instant' });
  save();
}
function updateBack(){
  const b = document.getElementById('backBtn');
  if(b) b.style.display = NAVSTACK.length ? 'inline-flex' : 'none';
}

/* ================= رأس الصفحة الداخلي ================= */
function pageHead(title, sub, eyebrow){
  return '<div class="section" style="padding-bottom:8px"><div class="wrap">'+
    (eyebrow?'<div class="eyebrow">'+esc(eyebrow)+'</div>':'')+
    '<h1 style="margin-top:6px">'+title+'</h1>'+
    (sub?'<p class="muted" style="margin-top:10px; max-width:34em; line-height:1.85">'+sub+'</p>':'')+
    '</div></div>';
}
function srcTag(name, url, extra){
  return '<div class="srcline">'+ic('link',12)+'<span>المصدر: '+esc(name)+'</span><span class="dot-s"></span><span>آخر تحقق: '+num(CHECKED)+'</span>'+(extra?'<span class="dot-s"></span><span>'+esc(extra)+'</span>':'')+'</div>';
}

/* ================= محرك المطابقة ================= */
function langIdx(v){ if(!v || v==='unknown') return 1; const i = LANGS.indexOf(v); return i<0?1:i; }
function eduIdx(v){ const order=['none','haupt','mittel','abitur','bachelor']; const i=order.indexOf(v); return i<0?0:i; }
const NEED_LICENSE = ['bkf','notfall'];

function matchAll(){
  const t = S.a.traits || {};
  const uLang = langIdx(S.a.lang.de);
  const uEdu = eduIdx(S.a.basics.edu);
  const goal = S.onb.goal || 'unknown';
  const speed = (S.a.cond && S.a.cond.speed) || 'balance';
  const shift = (S.a.cond && S.a.cond.shift) || 'some';
  const lic = (S.a.cond && S.a.cond.lic) || 'no';

  return CAREERS.map(c=>{
    /* 1) الميول */
    let wSum=0, sSum=0;
    Object.keys(c.t).forEach(k=>{
      const w = c.t[k]; if(!w) return;
      const u = (t[k]==null? 1.5 : t[k]);
      wSum += w; sSum += w * (1 - Math.abs(u - c.t[k])/3);
    });
    const fTrait = wSum? sSum/wSum : .5;

    /* 2) اللغة */
    const gapL = langIdx(c.lang) - uLang;
    const fLang = gapL<=0?1 : gapL===1?.62 : gapL===2?.34 : .15;

    /* 3) التعليم */
    const gapE = eduIdx(c.edu) - uEdu;
    const fEdu = gapE<=0?1 : gapE===1?.6 : .28;

    /* 4) المسار */
    let fPath = .85;
    if(goal==='ausbildung') fPath = c.p.includes('ausbildung')?1:.35;
    else if(goal==='dual')  fPath = c.p.includes('dual')?1 : c.p.includes('ausbildung')?.6 : .3;
    else if(goal==='studium') fPath = c.p.includes('studium')?1:.3;
    else if(goal==='job')   fPath = (c.p.includes('quer')||c.p.includes('weiter'))?1 : c.spd===3?.8 : c.spd===2?.6:.3;
    else if(goal==='change') fPath = (c.p.includes('quer')||c.p.includes('weiter'))?1:.8;

    /* 5) سرعة الدخول */
    const spdMap = { fast:{3:1,2:.7,1:.35}, balance:{3:.85,2:1,1:.5}, long:{3:.6,2:.85,1:1} };
    const fSpeed = spdMap[speed][c.spd];

    /* 6) الظروف */
    let fCond = 1;
    if(c.shift){ if(shift==='no') fCond -= .45; else if(shift==='some') fCond -= .15; }
    if(NEED_LICENSE.includes(c.id) && lic==='no') fCond -= .35;
    fCond = Math.max(.2, fCond);

    const total = .38*fTrait + .17*fLang + .11*fEdu + .20*fPath + .08*fSpeed + .06*fCond;
    /* منحنى يوسّع الفروق بين النتائج بدل أن تتكدّس كلها فوق 90 */
    let score = Math.round(100*Math.pow(total, 1.9));
    score = Math.max(10, Math.min(96, score));

    /* الأسباب */
    const why=[], gaps=[];
    Object.keys(c.t).sort((a,b)=>c.t[b]-c.t[a]).forEach(k=>{
      if(why.length>=3) return;
      if(c.t[k]>=2 && (t[k]!=null && t[k]>=2)) why.push(TRAIT_LABELS[k]);
    });
    if(gapL>0) gaps.push({k:'lang', txt:'اللغة: المهنة تحتاج عمليًا '+c.lang+' وأنت الآن '+(S.a.lang.de==='unknown'?'غير محدد':(S.a.lang.de||'A2'))});
    if(gapE>0) gaps.push({k:'edu', txt:'التعليم: المدخل الشائع يحتاج '+(EDUS.find(e=>e.id===c.edu)||{}).ar});
    if(c.shift && shift==='no') gaps.push({k:'shift', txt:'المهنة غالبًا بشفتات وأنت تفضّل دوامًا ثابتًا'});
    if(goal==='job' && !c.p.includes('quer') && !c.p.includes('weiter'))
      gaps.push({k:'path', txt:'المدخل الأساسي لهذه المهنة هو '+(c.p.includes('studium')?'الدراسة':'التدريب المهني (Ausbildung)')+' وليس التوظيف المباشر — يمكن البدء كمساعد (Helfer) ثم التأهيل'});
    if(NEED_LICENSE.includes(c.id) && lic==='no') gaps.push({k:'lic', txt:'تحتاج رخصة قيادة'});

    return { c, score, f:{trait:fTrait, lang:fLang, edu:fEdu, path:fPath, speed:fSpeed, cond:fCond}, why, gaps };
  }).sort((a,b)=> b.score-a.score);
}

/* ================= روابط البحث الحقيقية ================= */
function baUrl(o){
  const p = new URLSearchParams();
  if(o.was) p.set('was', o.was);
  if(o.wo) p.set('wo', o.wo);
  if(o.umkreis) p.set('umkreis', o.umkreis);
  if(o.art) p.set('angebotsart', o.art);
  if(o.zeit && o.zeit.length) p.set('arbeitszeit', o.zeit.join(','));
  return 'https://www.arbeitsagentur.de/jobsuche/suche?' + p.toString();
}
function userOrt(){ return (S.a.basics.plz || S.a.basics.city || '').trim(); }

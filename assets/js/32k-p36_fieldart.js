/* رسوم المجالات المهنية: أيقونة كبيرة وبانر في أعلى صفحة كل مهنة.
   كلها رسومات SVG مرسومة هنا (ليست شعارات جهات) فلا مشكلة ترخيص. */
const FA_GLYPH = {
  box:'<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  truck:'<path d="M2 6h11v10H2zM13 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/>',
  train:'<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8 21l2-4M16 21l-2-4"/><circle cx="9" cy="14" r=".8"/><circle cx="15" cy="14" r=".8"/>',
  factory:'<path d="M3 21V10l6 4V10l6 4V6h3v15z"/><path d="M7 21v-3M12 21v-3M17 21v-3"/>',
  gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/>',
  arm:'<path d="M4 21h8M8 21v-6l5-5"/><circle cx="14.5" cy="8.5" r="2"/><path d="M16 7l4-3M16.5 10l4 2"/>',
  bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  code:'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
  case:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M12 12h2M16 12h0M8 16h2M12 16h2M16 16h0"/>',
  bank:'<path d="M3 9l9-5 9 5zM5 9v8M9.5 9v8M14.5 9v8M19 9v8M3 20h18"/>',
  mega:'<path d="M4 10v4h3l8 4V6L7 10zM18 9a4 4 0 0 1 0 6"/>',
  heart:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/><path d="M8 11h2l1.5-2 2 4 1-2h1.5"/>',
  cross:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/>',
  people:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3 20c.5-4 3-6 6-6s5.5 2 6 6M15.5 14.3c3 0 4.9 1.8 5.5 5.2"/>',
  cart:'<path d="M3 4h3l2.5 11h10l2-8H7"/><circle cx="10" cy="19" r="1.6"/><circle cx="17" cy="19" r="1.6"/>',
  chef:'<path d="M7 14a4 4 0 0 1-1-7.7A4 4 0 0 1 12 4a4 4 0 0 1 6 2.3A4 4 0 0 1 17 14z"/><path d="M7 14v6h10v-6M7 17h10"/>',
  helmet:'<path d="M4 16a8 8 0 0 1 16 0z"/><path d="M2 16h20v3H2zM12 8v-3M9 9l-.5-2.5M15 9l.5-2.5"/>',
  hammer:'<path d="M14 4l6 6-3 1-2-2-8 11-3-3 11-8-2-2z"/>',
  car:'<path d="M4 15l1.5-5A2 2 0 0 1 7.4 8.5h9.2a2 2 0 0 1 1.9 1.5L20 15v3h-3v-2H7v2H4z"/><circle cx="7.5" cy="13" r=".8"/><circle cx="16.5" cy="13" r=".8"/>',
  flask:'<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2.2h12.4a1.5 1.5 0 0 0 1.3-2.2L14 9V3"/><path d="M7.5 15h9"/>',
  leaf:'<path d="M5 19c0-8 5-13 15-14 0 10-5 15-13 15"/><path d="M5 19l8-8"/>',
  pen:'<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M14 6l4 4"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  broom:'<path d="M14 3l-4 8M8 11h8l1 4H7zM8 15l-1 6M12 15v6M16 15l1 6"/>',
  house:'<path d="M3 11l9-8 9 8M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
  plane:'<path d="M2 14l20-8-6 14-4-5z"/><path d="M12 15l-1 5"/>',
  scissors:'<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8 7.5L20 18M8 16.5L20 6"/>',
  paw:'<circle cx="7" cy="10" r="1.8"/><circle cx="11" cy="6.5" r="1.8"/><circle cx="16" cy="7.5" r="1.8"/><circle cx="19" cy="12" r="1.8"/><path d="M8 18c0-3 2.5-5 4.5-5s4.5 2 4 5c-.4 2-2 2-4 2s-4.5.5-4.5-2z"/>',
  scale:'<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0zM19 7l-3 7a3.5 3.5 0 0 0 6 0z"/>'
};
/* مجال → [رسم، لون] */
const FA_MAP = {
  /* مجالات قاعدة المهن (BF_FIELDS) */
  log:['box','var(--color-petrol)'], sped:['truck','var(--color-petrol)'], bahn:['train','var(--color-petrol)'], ind:['factory','var(--color-petrol)'], mb:['gear','var(--color-petrol)'],
  mech:['arm','var(--color-petrol)'], et:['bolt','var(--color-petrol)'], it:['code','var(--color-petrol)'], kfm:['case','var(--color-petrol)'], fin:['calc','var(--color-petrol)'],
  bank:['bank','var(--color-petrol)'], mark:['mega','var(--color-petrol)'], pfl:['heart','var(--color-petrol)'], med:['cross','var(--color-petrol)'], soz:['people','var(--color-petrol)'],
  han:['cart','var(--color-petrol)'], gas:['chef','var(--color-petrol)'], bau:['helmet','var(--color-petrol)'], hw:['hammer','var(--color-petrol)'], auto:['car','var(--color-petrol)'],
  chem:['flask','var(--color-petrol)'], umw:['leaf','var(--color-petrol)'], agr:['paw','var(--color-petrol)'], mdn:['pen','var(--color-petrol)'], recht:['scale','var(--color-petrol)'],
  sich:['shield','var(--color-petrol)'], rein:['broom','var(--color-petrol)'], imm:['house','var(--color-petrol)'], tour:['plane','var(--color-petrol)'], beau:['scissors','var(--color-petrol)'],
  /* مجالات دليل المهن (FIELDS) */
  health:['heart','var(--color-petrol)'], eng:['gear','var(--color-petrol)'], biz:['case','var(--color-petrol)'], handwerk:['hammer','var(--color-petrol)'], social:['people','var(--color-petrol)'],
  hosp:['chef','var(--color-petrol)'], retail:['cart','var(--color-petrol)'], sci:['flask','var(--color-petrol)'], env:['leaf','var(--color-petrol)'], media:['pen','var(--color-petrol)'], public:['shield','var(--color-petrol)']
};
function faSvg(id, size, sw){
  const g = (FA_MAP[id]||['case'])[0];
  return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||1.7)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+FA_GLYPH[g]+'</svg>';
}
function faBanner(fid, ar, de, sub){
  const m = FA_MAP[fid]; if(!m) return '';
  return '<div class="faban" style="--c:'+m[1]+'"><span class="faic">'+faSvg(fid,46,1.5)+'</span>'+
    '<span class="fatx"><b>'+esc(ar)+'</b>'+(de?'<span class="de">'+esc(de)+'</span>':'')+(sub?'<span class="fasub">'+esc(sub)+'</span>':'')+'</span>'+
    '<span class="fawm" aria-hidden="true">'+faSvg(fid,150,1.1)+'</span></div>';
}
/* إدراج البانر في أول .wrap داخل الشاشة */
function faInject(html, banner){
  const k = '<div class="wrap stack-lg"';
  const i = html.indexOf(k); if(i<0 || !banner) return html;
  const j = html.indexOf('>', i)+1;
  return html.slice(0,j)+banner+html.slice(j);
}
(function(){
  const b = SCREENS.beruf;
  SCREENS.beruf = function(id){
    const h = b(id), x = bfById(id); if(!x) return h;
    const f = bfField(x.f)||{};
    return faInject(h, faBanner(x.f, f.ar, f.de, 'المجال المهني'));
  };
  const c = SCREENS.career;
  SCREENS.career = function(id){
    const h = c(id), x = byId(id) || CAREERS[0];
    return faInject(h, (function(f){ return faBanner(x.f, f.ar, f.de, 'المجال المهني'); })(FIELDS.find(f=>f.id===x.f)||{}));
  };
})();

/* شارات الجهات: أحرف أولى بلون ثابت لكل جهة (ليست شعارات رسمية) */
const OB_COLORS = ['var(--green)'];
const OB_OVERRIDE = { 'bundesagentur':'BA', 'make it in germany':'MiG', 'الصليب الأحمر':'DRK', 'linkedin':'in', 'stepstone':'SS' };
function obInitials(name){
  let n = String(name||'').split(/\s[—–-]\s|[:(]/)[0].trim();
  const low = n.toLowerCase();
  for(const k in OB_OVERRIDE) if(low.indexOf(k)===0) return OB_OVERRIDE[k];
  const w = n.split(/[\s-]+/).filter(x=>x && !/^(für|fuer|der|die|das|und|des|dem|in|im|zur|am|an|of|the|e\.?v\.?|gmbh|ggmbh)$/i.test(x));
  if(/[\u0600-\u06FF]/.test(w[0]||'')) return w[0].replace(/^ال/,'').slice(0,2);
  if(!w.length) return '•';
  if(/^[A-ZÄÖÜ]{2,5}$/.test(w[0].replace(/[^A-Za-zÄÖÜ]/g,''))) return w[0].replace(/[^A-Za-zÄÖÜ]/g,'');
  if(w.length===1) return w[0].slice(0,2).toUpperCase();
  return w.slice(0,3).map(x=>x.charAt(0).toUpperCase()).join('');
}
function obBadge(name, size){
  const t = obInitials(name); let h = 0;
  for(let i=0;i<t.length+String(name).length;i++) h = (h*31 + String(name).charCodeAt(i%String(name).length||0))>>>0;
  const c = OB_COLORS[h % OB_COLORS.length];
  return '<span class="obadge'+(t.length>3?' s':'')+'" style="--c:'+c+(size?';--s:'+size+'px':'')+'" aria-hidden="true">'+esc(t)+'</span>';
}

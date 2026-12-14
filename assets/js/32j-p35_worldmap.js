/* ===== p35_worldmap.js ===== */
/* ================= خريطة الفروقات — «اشعر بالمسافة» =================
   خريطة العالم التفاعلية: اختر بلدك → يرسم خط طيران حتى برلين، وتشوف (وتحس) الفرق:
   المسافة، وقت الطيران، فرق التوقيت بساعتين حيّتين، الطقس، وأين الشمس الآن.
   + وضع «تحدَّ نفسك» للعب: وين البلد على الخريطة؟
   البيانات: world-atlas / Natural Earth (ملكية عامة) — الأشكال محسوبة مسبقًا في 32i-p34_worldmap_data.js.
   كل الألوان من متغيّرات نظام التصميم. تقديرات المناخ والزمن تقريبية للإحساس فقط. */

/* وجهة: برلين */
const WM_BERLIN = { lat:52.52, lon:13.40, tz:'Europe/Berlin', jan:0, jul:19 };

/* بلدان معروفة: [منطقة زمنية، العاصمة، خط عرض، خط طول، متوسط يناير °م، متوسط يوليو °م] */
const WM_ORIGINS = {
  SY:['Asia/Damascus','دمشق',33.51,36.29,7,27],      IQ:['Asia/Baghdad','بغداد',33.31,44.37,10,35],
  LB:['Asia/Beirut','بيروت',33.89,35.50,14,27],       JO:['Asia/Amman','عمّان',31.95,35.93,8,25],
  PS:['Asia/Hebron','رام الله',31.90,35.20,8,24],     EG:['Africa/Cairo','القاهرة',30.04,31.24,14,29],
  SA:['Asia/Riyadh','الرياض',24.71,46.68,15,35],      AE:['Asia/Dubai','أبوظبي',24.45,54.38,19,35],
  KW:['Asia/Kuwait','الكويت',29.38,47.99,13,37],      QA:['Asia/Qatar','الدوحة',25.29,51.53,18,36],
  BH:['Asia/Bahrain','المنامة',26.23,50.59,18,35],    OM:['Asia/Muscat','مسقط',23.59,58.41,20,34],
  YE:['Asia/Aden','صنعاء',15.37,44.19,13,22],         LY:['Africa/Tripoli','طرابلس',32.89,13.19,12,27],
  TN:['Africa/Tunis','تونس',36.81,10.18,11,27],       DZ:['Africa/Algiers','الجزائر',36.75,3.06,12,27],
  MA:['Africa/Casablanca','الرباط',34.02,-6.84,12,23],MR:['Africa/Nouakchott','نواكشوط',18.08,-15.98,24,29],
  SD:['Africa/Khartoum','الخرطوم',15.50,32.56,23,33], SO:['Africa/Mogadishu','مقديشو',2.05,45.32,27,26],
  ER:['Africa/Asmara','أسمرة',15.34,38.93,14,18],     ET:['Africa/Addis_Ababa','أديس أبابا',9.03,38.74,16,16],
  KE:['Africa/Nairobi','نيروبي',-1.29,36.82,18,15],   NG:['Africa/Lagos','أبوجا',9.08,7.40,25,24],
  GH:['Africa/Accra','أكرا',5.60,-0.19,27,26],        CM:['Africa/Douala','ياوندي',3.85,11.50,24,24],
  ZA:['Africa/Johannesburg','بريتوريا',-25.75,28.19,21,11],
  TR:['Europe/Istanbul','أنقرة',39.93,32.86,0,23],    IR:['Asia/Tehran','طهران',35.69,51.39,4,30],
  AF:['Asia/Kabul','كابول',34.53,69.17,-2,25],        PK:['Asia/Karachi','إسلام آباد',33.68,73.05,11,32],
  IN:['Asia/Kolkata','نيودلهي',28.61,77.21,14,33],    BD:['Asia/Dhaka','دكا',23.81,90.41,19,29],
  UA:['Europe/Kyiv','كييف',50.45,30.52,-3,21],        RU:['Europe/Moscow','موسكو',55.76,37.62,-6,19],
  AL:['Europe/Tirane','تيرانا',41.33,19.82,6,25],     RS:['Europe/Belgrade','بلغراد',44.82,20.46,1,23],
  GE:['Asia/Tbilisi','تبليسي',41.72,44.79,1,24],      ES:['Europe/Madrid','مدريد',40.42,-3.70,6,25],
  PH:['Asia/Manila','مانيلا',14.60,120.98,27,28],     VN:['Asia/Ho_Chi_Minh','هانوي',21.03,105.85,17,29],
  ID:['Asia/Jakarta','جاكرتا',-6.21,106.85,27,27],    CN:['Asia/Shanghai','بكين',39.90,116.40,-3,27],
  JP:['Asia/Tokyo','طوكيو',35.68,139.69,5,26],        BR:['America/Sao_Paulo','برازيليا',-15.79,-47.88,22,20],
  MX:['America/Mexico_City','مكسيكو سيتي',19.43,-99.13,14,17], US:['America/New_York','واشنطن',38.91,-77.04,1,26],
  AU:['Australia/Sydney','كانبرا',-35.28,149.13,21,6]
};
/* اختصارات سريعة تحت الخريطة */
const WM_QUICK = ['SY','IQ','LB','JO','PS','EG','SA','TR','SD','YE','MA','DZ','TN','LY','IR','AF','UA'];
/* بلدان وضع اللعبة (كبيرة نسبيًا ليسهل الضغط عليها) */
const WM_GAME_POOL = ['SA','IQ','SY','JO','EG','TR','IR','AF','PK','IN','CN','RU','UA','FR','ES','IT','PL','GB','MA','DZ','TN','LY','SD',
  'ET','SO','YE','OM','KE','NG','ZA','BR','AR','MX','US','CA','AU','ID','KZ','GR','SE','NO','FI','CO','PE','CD','TZ','MR','ML','NE','TD'];
const WM_MONTHS = ['كانون الثاني','شباط','آذار','نيسان','أيار','حزيران','تموز','آب','أيلول','تشرين الأول','تشرين الثاني','كانون الأول'];
const WM_MUC_KM = 504; /* برلين ↔ ميونخ جوًا، للمقارنة */

const WM_REDUCED = (function(){ try{ return matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(e){ return false; } })();
const WM = {
  mode:'explore', origin:null, offH:0, month:new Date().getMonth()+1,
  vb:null, raf:0, planeRaf:0, tick:0, nightTick:0, drag:null, moved:false,
  game:null, best:0
};
try{ WM.best = +localStorage.getItem('kn_wm_best')||0; }catch(e){}

/* ---------- أسماء ---------- */
let wmDN = {};
try{ wmDN.ar = new Intl.DisplayNames(['ar'],{type:'region'}); wmDN.de = new Intl.DisplayNames(['de'],{type:'region'}); wmDN.en = new Intl.DisplayNames(['en'],{type:'region'}); }catch(e){}
function wmName(c, l){
  /* the "main" name follows the language chosen in the top bar */
  if(l==='ar' && typeof LANG!=='undefined' && LANG!=='ar') l = LANG;
  if(l==='ar' && c==='PS') return 'فلسطين';
  try{ return (wmDN[l] && wmDN[l].of(c)) || c; }catch(e){ return c; }
}

/* ---------- إسقاط Natural Earth (نفس المستخدم في توليد الأشكال) ---------- */
function wmP(lon, lat){
  const l = lon*Math.PI/180, p = lat*Math.PI/180, p2 = p*p, p4 = p2*p2;
  const x = l*(0.8707-0.131979*p2+p4*(-0.013791+p4*(0.003971*p2-0.001529*p4)));
  const y = p*(1.007226+p2*(0.015085+p4*(-0.044475+0.028874*p2-0.005916*p4)));
  return [(x+WM_VIEW.xm)*WM_VIEW.k, (WM_VIEW.ym-y)*WM_VIEW.k];
}
function wmPoly(pts){ return 'M'+pts.map(q=>{ const a = wmP(q[0],q[1]); return a[0].toFixed(1)+' '+a[1].toFixed(1); }).join('L')+'Z'; }

/* ---------- جغرافيا ---------- */
function wmOriginInfo(c){
  const o = WM_ORIGINS[c];
  if(o) return { code:c, tz:o[0], cap:o[1], lat:o[2], lon:o[3], jan:o[4], jul:o[5], known:true };
  const ll = WM_CENTER[c]; if(!ll) return null;
  return { code:c, tz:null, cap:'', lat:ll[0], lon:ll[1], jan:null, jul:null, known:false, off:Math.round(ll[1]/15)*60 };
}
function wmGC(a, b, n){
  const r = Math.PI/180, la1=a.lat*r, lo1=a.lon*r, la2=b.lat*r, lo2=b.lon*r;
  const d = 2*Math.asin(Math.sqrt(Math.pow(Math.sin((la2-la1)/2),2)+Math.cos(la1)*Math.cos(la2)*Math.pow(Math.sin((lo2-lo1)/2),2)));
  const pts = [];
  for(let i=0;i<=n;i++){
    const f = i/n, A = Math.sin((1-f)*d)/Math.sin(d), B = Math.sin(f*d)/Math.sin(d);
    const x = A*Math.cos(la1)*Math.cos(lo1)+B*Math.cos(la2)*Math.cos(lo2);
    const y = A*Math.cos(la1)*Math.sin(lo1)+B*Math.cos(la2)*Math.sin(lo2);
    const z = A*Math.sin(la1)+B*Math.sin(la2);
    pts.push([Math.atan2(y,x)/r, Math.atan2(z,Math.sqrt(x*x+y*y))/r]);
  }
  return { pts:pts, km:d*6371 };
}

/* ---------- زمن ---------- */
function wmLocal(info, ms){
  if(info.tz){
    try{
      const f = new Intl.DateTimeFormat('en-GB',{timeZone:info.tz,hour12:false,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'});
      const p = {}; f.formatToParts(new Date(ms)).forEach(x=>{ p[x.type]=x.value; });
      const h = (+p.hour)%24, m = +p.minute;
      const asUtc = Date.UTC(+p.year,+p.month-1,+p.day,h,m);
      return { h:h, m:m, day:p.year+p.month+p.day, off:Math.round((asUtc-Math.floor(ms/60000)*60000)/60000) };
    }catch(e){}
  }
  const off = info.off||0, d = new Date(ms+off*60000);
  return { h:d.getUTCHours(), m:d.getUTCMinutes(), day:''+d.getUTCFullYear()+d.getUTCMonth()+d.getUTCDate(), off:off };
}
function wmHM(t){ return (t.h<10?'0':'')+t.h+':'+(t.m<10?'0':'')+t.m; }
function wmDur(min){
  const h = Math.floor(min/60), m = Math.round(min%60);
  const hs = h===0?'':h===1?'ساعة':h===2?'ساعتان':h<=10?h+' ساعات':h+' ساعة';
  return hs + (m ? (h?' و ':'')+m+' دقيقة' : '');
}
function wmSun(ms){
  const d = new Date(ms);
  const doy = (Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())-Date.UTC(d.getUTCFullYear(),0,0))/864e5;
  const h = d.getUTCHours()+d.getUTCMinutes()/60;
  return { decl:-23.44*Math.cos(2*Math.PI/365*(doy+10))*Math.PI/180, lon:(12-h)*15 };
}
function wmNightPath(ms){
  const s = wmSun(ms); let decl = s.decl; if(Math.abs(decl)<0.01) decl = 0.01;
  const pts = [];
  for(let lon=-180;lon<=180;lon+=3){
    const H = (lon-s.lon)*Math.PI/180;
    pts.push([lon, Math.atan(-Math.cos(H)/Math.tan(decl))*180/Math.PI]);
  }
  const pole = decl>0 ? -90 : 90;
  const edge = (lon, from, to)=>{ const out=[], n=Math.max(1,Math.ceil(Math.abs(to-from)/5)); for(let i=1;i<=n;i++) out.push([lon, from+(to-from)*i/n]); return out; };
  const last = pts[pts.length-1], first = pts[0];
  return wmPoly(pts.concat(edge(180,last[1],pole), edge(-180,pole,first[1])));
}
function wmNowMs(){ return Date.now()+WM.offH*3600e3; }

/* ---------- مناخ ---------- */
function wmTemp(info, month){
  if(info.jan==null) return null;
  const mean = (info.jan+info.jul)/2, amp = (info.jul-info.jan)/2;
  return Math.round(mean-amp*Math.cos(2*Math.PI*(month-1)/12));
}
function wmAdvice(t){
  return t<=2 ? 'جاكيت شتوي، قبعة وقفازات' : t<=10 ? 'جاكيت دافي وشال' : t<=17 ? 'جاكيت خفيف أو سترة' : t<=24 ? 'لبس مريح وبلوزة خفيفة' : 'صيف! لبس خفيف وماي';
}
function wmDiffText(d){
  const a = Math.abs(d);
  if(a<3) return 'الجو قريب جدًا من جو بلدك';
  return d<0 ? 'برلين '+(a>=15?'أبرد بكتير ('+a+'°)':a>=8?'أبرد بـ '+a+'°':'أبرد قليلًا بـ '+a+'°') : 'برلين '+(a>=8?'أدفأ بـ '+a+'°':'أدفأ قليلًا بـ '+a+'°');
}

/* ---------- رسم ---------- */
const WM_SUN = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></svg>';
const WM_MOON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 019.5 4 8.5 8.5 0 1020 14.5z"/></svg>';
function wmDayIc(h){ return (h>=6 && h<19) ? WM_SUN : WM_MOON; }

function wmOutline(){
  const L = [], R = [];
  for(let la=83; la>=-58; la-=3){ L.push([-180,la]); R.push([180,la]); }
  return wmPoly(L.concat(R.reverse()));
}

SCREENS.worldmap = function(){
  const v = WM_VIEW;
  let h = pageHead('اشعر بالفرق بين بلدك وألمانيا','اضغط على بلدك على الخريطة، وشوف خط الطيران حتى برلين: المسافة، فرق الساعة، الطقس، وأين الشمس الآن. وجرّب «سفرة» لتحسب وقت السفر جوًا وبرًا وبحرًا بين أي بلدين، أو العب «تحدَّ نفسك».','Weltkarte · Unterschiede spüren');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px" id="wm">';

  /* تبويب الوضع */
  h += '<div class="wm-modes" role="tablist" aria-label="وضع الخريطة">'+
    '<button role="tab" id="wmTabE" class="wm-mode on" onclick="wmMode(\'explore\')">'+ic('compass',16)+'<span>استكشف</span></button>'+
    '<button role="tab" id="wmTabT" class="wm-mode" onclick="wmMode(\'travel\')">'+ic('plane',16)+'<span>سفرة: جو · بر · بحر</span></button>'+
    '<button role="tab" id="wmTabG" class="wm-mode" onclick="wmMode(\'game\')">'+ic('award',16)+'<span>تحدَّ نفسك</span></button></div>';

  /* بطاقة الخريطة */
  h += '<div class="wm-card"><div class="wm-map" id="wmMap">'+
    '<svg id="wmSvg" viewBox="0 0 '+v.w+' '+v.h.toFixed(1)+'" role="img" aria-label="خريطة العالم التفاعلية" preserveAspectRatio="xMidYMid meet">'+
      '<defs><linearGradient id="wmSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--wm-sea1)"/><stop offset="1" style="stop-color:var(--wm-sea2)"/></linearGradient></defs>'+
      '<path class="wm-sea" d="'+wmOutline()+'"/>'+
      '<g id="wmLand">'+WM_COUNTRIES.map((c,i)=>
        '<path class="wm-c'+(c[0]==='276'?' wm-de':'')+(c[1]?'':' wm-x')+'" data-c="'+c[1]+'" d="'+c[3]+'"/>').join('')+'</g>'+
      '<path id="wmNight" class="wm-night" d=""/>'+
      '<g id="wmHi" pointer-events="none"><path class="wm-c wm-de wm-hi" d="'+(WM_COUNTRIES.find(c=>c[0]==='276')||[])[3]+'"/></g>'+
      '<g id="wmRoute" pointer-events="none"></g>'+
      '<g id="wmTrip" pointer-events="none"></g>'+
    '</svg>'+
    '<div class="wm-tip" id="wmTip" role="status" aria-live="polite" hidden></div>'+
    '<div class="wm-zoom">'+
      '<button class="wm-zb" onclick="wmZoom(.6)" aria-label="تكبير">+</button>'+
      '<button class="wm-zb" onclick="wmZoom(1.6)" aria-label="تصغير">−</button>'+
      '<button class="wm-zb" onclick="wmFit()" aria-label="كل العالم">'+ic('globe',16)+'</button></div>'+
    '<div class="wm-legend"><span><i class="lg-de"></i>ألمانيا</span><span><i class="lg-or"></i>بلدك</span><span><i class="lg-nt"></i>الليل الآن</span></div>'+
  '</div></div>';

  /* لوحة التحكم + الإحصاءات (تتبدّل حسب الوضع) */
  h += '<div id="wmBody"></div>';
  h += '<p class="small muted" style="line-height:1.8">'+ic('info',14)+' الأرقام للإحساس فقط: المسافة بخط مستقيم على سطح الكرة، ووقت الطيران تقدير بدون توقف، ودرجات الحرارة متوسطات عاصمة كل بلد. للتفاصيل الرسمية حول القدوم افتح <button class="linkbtn" onclick="go(\'abroad\')">طريقك إلى ألمانيا</button>.</p>';
  h += '</div>';
  return h;
};
SCREENS.worldmap.after = function(){
  WM.mode = 'explore'; WM.game = null;
  if(typeof TR!=='undefined'){ cancelAnimationFrame(TR.raf); TR.race = null; }
  WM.vb = { x:0, y:0, w:WM_VIEW.w };
  let saved = null; try{ saved = localStorage.getItem('kn_wm_origin'); }catch(e){}
  WM.origin = (saved && wmOriginInfo(saved)) ? saved : null;
  wmBind(); wmApplyVB(); wmBody(); wmNight(); wmDrawRoute(false);
  clearInterval(WM.tick); clearInterval(WM.nightTick);
  WM.tick = setInterval(function(){
    if(!document.getElementById('wmSvg')){ clearInterval(WM.tick); clearInterval(WM.nightTick); cancelAnimationFrame(WM.planeRaf); return; }
    wmClocks();
  }, 1000);
  WM.nightTick = setInterval(wmNight, 60000);
};

/* ---------- عرض / تحريك الكاميرا ---------- */
function wmApplyVB(){
  const s = document.getElementById('wmSvg'); if(!s) return;
  const w = WM.vb.w, h = w*WM_VIEW.h/WM_VIEW.w;
  s.setAttribute('viewBox', WM.vb.x.toFixed(1)+' '+WM.vb.y.toFixed(1)+' '+w.toFixed(1)+' '+h.toFixed(1));
  s.style.setProperty('--wms', (w/WM_VIEW.w).toFixed(3));
  wmScaleMarks();
  if(typeof trScale==='function') trScale();
}
function wmClamp(){
  const v = WM.vb, h = v.w*WM_VIEW.h/WM_VIEW.w;
  v.w = Math.max(110, Math.min(WM_VIEW.w, v.w));
  v.x = Math.max(0, Math.min(WM_VIEW.w-v.w, v.x));
  v.y = Math.max(0, Math.min(WM_VIEW.h-h, v.y));
}
function wmTo(x, y, w){
  cancelAnimationFrame(WM.raf);
  const from = { x:WM.vb.x, y:WM.vb.y, w:WM.vb.w }, to = { x:x, y:y, w:w };
  const set = t=>{ WM.vb = { x:from.x+(to.x-from.x)*t, y:from.y+(to.y-from.y)*t, w:from.w+(to.w-from.w)*t }; wmClamp(); wmApplyVB(); };
  if(WM_REDUCED){ set(1); return; }
  const t0 = performance.now();
  (function f(t){ const p = Math.min(1,(t-t0)/650), e = 1-Math.pow(1-p,3); set(e); if(p<1) WM.raf = requestAnimationFrame(f); })(t0);
}
function wmZoom(f, cx, cy){
  const v = WM.vb, h = v.w*WM_VIEW.h/WM_VIEW.w;
  const mx = cx==null ? v.x+v.w/2 : cx, my = cy==null ? v.y+h/2 : cy;
  const nw = Math.max(110, Math.min(WM_VIEW.w, v.w*f)), k = nw/v.w;
  wmTo(mx-(mx-v.x)*k, my-(my-v.y)*k, nw);
}
function wmFit(){ wmTo(0,0,WM_VIEW.w); }
function wmFocus(a, b){
  const p = wmP(a.lon,a.lat), q = wmP(b.lon,b.lat);
  const minx = Math.min(p[0],q[0]), maxx = Math.max(p[0],q[0]), miny = Math.min(p[1],q[1]), maxy = Math.max(p[1],q[1]);
  const asp = WM_VIEW.h/WM_VIEW.w;
  let w = Math.max((maxx-minx)*1.7, (maxy-miny)*1.9/asp, 260); w = Math.min(w, WM_VIEW.w);
  const h = w*asp;
  wmTo((minx+maxx)/2-w/2, (miny+maxy)/2-h/2, w);
}

/* ---------- تفاعل الخريطة ---------- */
function wmBind(){
  const svg = document.getElementById('wmSvg'), tip = document.getElementById('wmTip'), box = document.getElementById('wmMap');
  const show = (e, t)=>{
    const r = box.getBoundingClientRect();
    tip.innerHTML = t; tip.hidden = false;
    let x = e.clientX-r.left+14, y = e.clientY-r.top-34;
    x = Math.max(6, Math.min(r.width-tip.offsetWidth-6, x)); y = Math.max(6, y);
    tip.style.left = x+'px'; tip.style.top = y+'px';
  };
  svg.addEventListener('pointermove', e=>{
    if(WM.drag){
      const dx = e.clientX-WM.drag.x, dy = e.clientY-WM.drag.y;
      if(Math.abs(dx)+Math.abs(dy)>4) WM.moved = true;
      if(WM.moved){
        const r = svg.getBoundingClientRect(), k = WM.vb.w/r.width;
        WM.vb.x = WM.drag.vx-dx*k; WM.vb.y = WM.drag.vy-dy*k; wmClamp(); wmApplyVB(); tip.hidden = true; return;
      }
    }
    const p = e.target.closest && e.target.closest('path.wm-c');
    if(!p || !p.dataset.c){ tip.hidden = true; return; }
    const c = p.dataset.c;
    show(e, WM.mode==='travel' ? '<b>'+esc(wmName(c,'ar'))+'</b> <span class="de tiny">'+esc(wmName(c,'de'))+'</span>'+trTip(c)
      : c==='DE' ? '<b>ألمانيا</b> <span class="de tiny">Deutschland</span> · وجهتك' : '<b>'+esc(wmName(c,'ar'))+'</b> <span class="de tiny">'+esc(wmName(c,'de'))+'</span>');
  });
  svg.addEventListener('pointerleave', ()=>{ tip.hidden = true; });
  svg.addEventListener('pointerdown', e=>{
    WM.moved = false;
    if(e.pointerType==='mouse' && e.button===0) WM.drag = { x:e.clientX, y:e.clientY, vx:WM.vb.x, vy:WM.vb.y };
  });
  const up = e=>{
    const moved = WM.moved; WM.drag = null;
    if(moved) return;
    const p = e.target.closest && e.target.closest('path.wm-c');
    if(p && p.dataset.c) wmCountry(p.dataset.c, p);
  };
  svg.addEventListener('pointerup', up);
  window.addEventListener('pointerup', ()=>{ WM.drag = null; });
  svg.addEventListener('wheel', e=>{
    if(!(e.ctrlKey||e.metaKey)) return;
    e.preventDefault();
    const r = svg.getBoundingClientRect();
    wmZoom(e.deltaY>0?1.15:.87, WM.vb.x+(e.clientX-r.left)/r.width*WM.vb.w, WM.vb.y+(e.clientY-r.top)/r.width*WM.vb.w);
  }, { passive:false });
}
function wmCountry(c, el){
  if(WM.mode==='game') return wmGuess(c);
  if(WM.mode==='travel') return trPick(c);
  if(c==='DE'){ wmHint('هذي ألمانيا — وجهتك! اختر بلدك لتشوف الفرق.'); return; }
  wmSetOrigin(c);
}
function wmHint(t){ const b = document.getElementById('wmHint'); if(b){ b.textContent = t; b.classList.add('pop'); setTimeout(()=>b.classList.remove('pop'), 900); } }

/* ---------- المسار ---------- */
function wmScaleMarks(){
  const s = +(document.getElementById('wmSvg')||{style:{getPropertyValue:()=>1}}).style.getPropertyValue('--wms')||1;
  document.querySelectorAll('#wmRoute [data-at]').forEach(g=>{
    const a = g.dataset.at.split(',');
    g.setAttribute('transform','translate('+a[0]+' '+a[1]+') scale('+Math.max(.28,s).toFixed(3)+')');
  });
  const arc = document.getElementById('wmArc'); if(arc) arc.style.strokeWidth = (3*Math.max(.35,s)).toFixed(2);
  const bg = document.getElementById('wmArcBg'); if(bg) bg.style.strokeWidth = (1.6*Math.max(.35,s)).toFixed(2);
}
function wmDrawRoute(animate){
  const g = document.getElementById('wmRoute'); if(!g) return;
  cancelAnimationFrame(WM.planeRaf);
  document.querySelectorAll('.wm-c.on').forEach(e=>e.classList.remove('on'));
  document.querySelectorAll('#wmHi .wm-org').forEach(e=>e.remove());
  if(!WM.origin){ g.innerHTML = ''; return; }
  const o = wmOriginInfo(WM.origin); if(!o) return;
  const p = document.querySelector('.wm-c[data-c="'+WM.origin+'"]'); if(p){
    p.classList.add('on');
    const hi = document.getElementById('wmHi'), cl = document.createElementNS('http://www.w3.org/2000/svg','path');
    cl.setAttribute('d', p.getAttribute('d')); cl.setAttribute('class','wm-c on wm-hi wm-org'); hi.appendChild(cl);
  }
  const gc = wmGC(o, WM_BERLIN, 90);
  let d = '', prev = null;
  gc.pts.forEach(q=>{ const a = wmP(q[0],q[1]); d += (prev===null || Math.abs(a[0]-prev)>WM_VIEW.w/2 ? 'M' : 'L')+a[0].toFixed(1)+' '+a[1].toFixed(1); prev = a[0]; });
  const A = wmP(o.lon,o.lat), B = wmP(WM_BERLIN.lon,WM_BERLIN.lat);
  g.innerHTML =
    '<path id="wmArcBg" class="wm-arc-bg" d="'+d+'"/><path id="wmArc" class="wm-arc" d="'+d+'"/>'+
    '<g data-at="'+A[0].toFixed(1)+','+A[1].toFixed(1)+'"><circle class="wm-ring" r="9"/><circle class="wm-dot-o" r="5"/>'+
      (o.cap?'<text class="wm-lbl" y="-12" text-anchor="middle">'+esc(o.cap)+'</text>':'')+'</g>'+
    '<g data-at="'+B[0].toFixed(1)+','+B[1].toFixed(1)+'"><circle class="wm-ring wm-ring-de" r="9"/><circle class="wm-dot-de" r="5.5"/>'+
      '<text class="wm-lbl wm-lbl-de" y="-12" text-anchor="middle">Berlin</text></g>'+
    '<g id="wmPlane"><path class="wm-plane" d="M-8 -5L9 0L-8 5L-4.5 0Z"/></g>';
  wmScaleMarks();
  const arc = document.getElementById('wmArc'), plane = document.getElementById('wmPlane'), L = arc.getTotalLength();
  const place = t=>{
    const s = +(document.getElementById('wmSvg').style.getPropertyValue('--wms'))||1;
    const a = arc.getPointAtLength(L*t), b = arc.getPointAtLength(Math.min(L, L*t+2));
    const ang = Math.atan2(b.y-a.y, b.x-a.x)*180/Math.PI;
    plane.setAttribute('transform','translate('+a.x.toFixed(1)+' '+a.y.toFixed(1)+') rotate('+ang.toFixed(1)+') scale('+Math.max(.3,s).toFixed(3)+')');
    arc.style.strokeDasharray = L; arc.style.strokeDashoffset = L*(1-t);
  };
  if(WM_REDUCED){ place(1); plane.style.display = 'none'; return; }
  const dur = 2200, t0 = performance.now();
  (function f(t){
    if(!document.getElementById('wmPlane')) return;
    const p = ((t-t0)%(dur+2600))/dur;
    if(p<=1){ const e = p<.5 ? 2*p*p : 1-Math.pow(-2*p+2,2)/2; place(e); plane.style.opacity = 1; }
    else { place(1); plane.style.opacity = 0; }
    WM.planeRaf = requestAnimationFrame(f);
  })(t0);
}

function wmNight(){
  const n = document.getElementById('wmNight'); if(!n) return;
  n.setAttribute('d', wmNightPath(wmNowMs()));
}

/* ---------- اختيار بلد ---------- */
function wmSetOrigin(c){
  const o = wmOriginInfo(c); if(!o) return;
  WM.origin = c;
  try{ localStorage.setItem('kn_wm_origin', c); }catch(e){}
  wmBody(true); wmDrawRoute(true); wmFocus(o, WM_BERLIN);
}
function wmRandom(){
  const pool = Object.keys(WM_ORIGINS).filter(c=>c!==WM.origin);
  wmSetOrigin(pool[Math.floor(Math.random()*pool.length)]);
}
function wmSearch(v){
  v = (v||'').trim(); if(!v) return;
  const all = Object.keys(WM_ORIGINS).concat(WM_COUNTRIES.map(c=>c[1]).filter(Boolean));
  const hit = all.find(c=>wmName(c,'ar')===v) || all.find(c=>wmName(c,'ar').indexOf(v)>=0) || all.find(c=>wmName(c,'de').toLowerCase().indexOf(v.toLowerCase())===0);
  if(hit && hit!=='DE') wmSetOrigin(hit);
  else wmHint(hit==='DE' ? 'ألمانيا هي الوجهة — اختر بلدًا آخر.' : 'ما لقيت هالبلد، جرّب اسمًا آخر.');
}
function wmHour(v){ WM.offH = +v; wmNight(); wmStats(false); const l = document.getElementById('wmHourL'); if(l) l.textContent = WM.offH ? 'بعد '+WM.offH+' ساعة' : 'الآن'; }
function wmMonthSet(v){ WM.month = +v; wmStats(false); const l = document.getElementById('wmMonthL'); if(l) l.textContent = WM_MONTHS[WM.month-1]; }

/* ---------- الجسم (استكشاف / لعبة) ---------- */
function wmMode(m){
  const prev = WM.mode; WM.mode = m;
  [['E','explore'],['T','travel'],['G','game']].forEach(x=>{
    const t = document.getElementById('wmTab'+x[0]); t.classList.toggle('on', m===x[1]); t.setAttribute('aria-selected', m===x[1]);
  });
  document.querySelectorAll('.wm-c.ok,.wm-c.bad').forEach(e=>e.classList.remove('ok','bad'));
  if(prev==='travel') trStop();
  const route = document.getElementById('wmRoute'); if(route) route.style.display = m==='explore' ? '' : 'none';
  if(m==='explore'){ WM.game = null; wmBody(); wmDrawRoute(false); wmFit(); return; }
  document.querySelectorAll('.wm-org').forEach(e=>e.remove()); document.querySelectorAll('.wm-c.on').forEach(e=>e.classList.remove('on'));
  cancelAnimationFrame(WM.planeRaf);
  if(m==='game'){ wmGameStart(); wmFit(); }
  else { WM.game = null; trStart(); trBody(); }
}
function wmBody(animate){
  const b = document.getElementById('wmBody'); if(!b) return;
  if(WM.mode==='game'){ b.innerHTML = wmGameHtml(); return; }
  if(WM.mode==='travel'){ trBody(); return; }
  const quick = WM_QUICK.map(c=>'<button class="chip'+(WM.origin===c?' on':'')+'" onclick="wmSetOrigin(\''+c+'\')">'+esc(wmName(c,'ar'))+'</button>').join('');
  const opts = Object.keys(WM_ORIGINS).concat(WM_COUNTRIES.map(c=>c[1]).filter(c=>c && !WM_ORIGINS[c])).filter(c=>c!=='DE')
    .map(c=>'<option value="'+esc(wmName(c,'ar'))+'">').join('');
  b.innerHTML =
    '<div class="card wm-pick"><div class="wm-pick-h"><h3>من أين بدك تبدأ؟</h3>'+
      '<button class="btn soft sm" onclick="wmRandom()">'+ic('compass',15)+' فاجئني</button></div>'+
      '<div class="wm-search"><input class="inp" list="wmList" placeholder="اكتب اسم بلدك…" aria-label="ابحث عن بلد" onchange="wmSearch(this.value); this.value=\'\'"><datalist id="wmList">'+opts+'</datalist></div>'+
      '<div class="wm-chips">'+quick+'</div>'+
      '<p class="small muted wm-hint" id="wmHint" aria-live="polite">أو اضغط على بلدك مباشرة على الخريطة.</p></div>'+
    '<div id="wmStats"></div>'+
    '<div class="card wm-time"><div class="wm-sl"><label for="wmH">'+ic('compass',15)+' آلة الزمن <span class="muted tiny">حرّك الوقت وشوف الشمس تنتقل</span></label>'+
      '<input type="range" id="wmH" min="0" max="24" step="1" value="'+WM.offH+'" oninput="wmHour(this.value)"><b id="wmHourL" class="wm-sv">'+(WM.offH?'بعد '+WM.offH+' ساعة':'الآن')+'</b></div>'+
      '<div class="wm-sl"><label for="wmM">'+ic('globe',15)+' شهر السنة <span class="muted tiny">لتحس بالطقس</span></label>'+
      '<input type="range" id="wmM" min="1" max="12" step="1" value="'+WM.month+'" oninput="wmMonthSet(this.value)"><b id="wmMonthL" class="wm-sv">'+WM_MONTHS[WM.month-1]+'</b></div></div>';
  wmStats(animate);
}

/* ---------- بطاقات الفرق ---------- */
function wmStats(animate){
  const box = document.getElementById('wmStats'); if(!box) return;
  if(!WM.origin){
    box.innerHTML = '<div class="card wm-empty">'+ic('globe',26)+'<div><b>اختر بلدك لتبدأ الرحلة</b><p class="muted small">راح ترسم الخريطة خط طيران حتى برلين وتعطيك أربع بطاقات: المسافة، الزمن، الساعة، والطقس.</p></div></div>';
    return;
  }
  const o = wmOriginInfo(WM.origin), gc = wmGC(o, WM_BERLIN, 4), km = Math.round(gc.km);
  const flight = Math.round((gc.km/830*60+40)/5)*5;
  const now = wmNowMs(), lo = wmLocal(o, now), lb = wmLocal(WM_BERLIN, now);
  const diff = lb.off-lo.off;
  const arr = wmLocal(WM_BERLIN, now+flight*60000);
  const dayWord = arr.day===lb.day ? 'اليوم' : 'بكرا';
  const times = km/WM_MUC_KM;
  const nameAr = wmName(WM.origin,'ar');
  let tTxt = '';
  const to = wmTemp(o, WM.month), tb = wmTemp(WM_BERLIN, WM.month);
  if(to==null){ tTxt = '<p class="muted small">ما عندنا بيانات مناخ لهالبلد بعد. برلين الآن بحدود <b class="de">'+tb+'°</b>.</p>'; }
  else {
    const pos = t=>Math.max(2,Math.min(98,(t+10)/55*100)).toFixed(1);
    tTxt = '<div class="wm-temps"><div><span class="tiny muted">'+esc(o.cap||nameAr)+'</span><b class="de wm-tv">'+to+'°</b></div>'+
      '<div><span class="tiny muted">Berlin</span><b class="de wm-tv wm-tv-de">'+tb+'°</b></div></div>'+
      '<div class="wm-gauge" aria-hidden="true"><i class="g-o" style="inset-inline-start:'+pos(to)+'%"></i><i class="g-b" style="inset-inline-start:'+pos(tb)+'%"></i></div>'+
      '<p class="small" style="margin-top:8px"><b>'+wmDiffText(tb-to)+'</b> في '+WM_MONTHS[WM.month-1]+'. '+wmAdvice(tb)+'.</p>';
  }
  const dtxt = diff===0 ? 'نفس التوقيت' : 'برلين '+(diff>0?'متقدّمة':'متأخرة')+' عنك بـ '+wmDur(Math.abs(diff));
  box.innerHTML =
    '<div class="card wm-route"><span class="wm-badge de">'+esc(WM.origin)+' <i></i> DE</span>'+
      '<h3>'+esc(o.cap?o.cap+' · ':'')+esc(nameAr)+' <span class="muted">←</span> برلين</h3></div>'+
    '<div class="wm-grid">'+
      '<div class="card wm-t"><div class="wm-k">المسافة جوًا</div><div class="wm-v"><b class="de" id="wmKm" data-to="'+km+'">'+(animate?0:wmN(km))+'</b><span class="de tiny"> km</span></div>'+
        '<p class="small muted">يعني تقريبًا <b>'+(times<10?times.toFixed(1):Math.round(times))+'</b> مرّة المسافة بين برلين وميونخ.</p></div>'+
      '<div class="card wm-t"><div class="wm-k">وقت الطيران</div><div class="wm-v wm-v-s"><b>'+wmDur(flight)+'</b></div>'+
        '<p class="small muted">لو طلعت '+(WM.offH?'بعد '+WM.offH+' ساعة':'الآن')+' بتهبط ببرلين الساعة <b class="de">'+wmHM(arr)+'</b> ('+dayWord+'، '+((arr.h>=6&&arr.h<19)?'والشمس طالعة':'والجو ليل')+').</p></div>'+
      '<div class="card wm-t"><div class="wm-k">الساعة الآن</div>'+
        '<div class="wm-clocks"><div><span class="tiny muted">'+esc(o.cap||nameAr)+'</span><b class="de wm-clk" id="wmCo">'+wmHM(lo)+'</b><span id="wmIo" class="wm-di">'+wmDayIc(lo.h)+'</span></div>'+
        '<div><span class="tiny muted">Berlin</span><b class="de wm-clk wm-clk-de" id="wmCb">'+wmHM(lb)+'</b><span id="wmIb" class="wm-di">'+wmDayIc(lb.h)+'</span></div></div>'+
        '<p class="small muted">'+dtxt+(o.known?'':' <span class="tiny">(تقدير)</span>')+'.</p></div>'+
      '<div class="card wm-t"><div class="wm-k">الطقس</div>'+tTxt+'</div>'+
    '</div>'+
    '<div class="wm-cta"><button class="btn" onclick="go(\'abroad\')">'+ic('globe',16)+' كيف أصل إلى ألمانيا؟</button>'+
      '<button class="btn ghost" onclick="go(\'permits\')">'+ic('shield',16)+' الإقامة والتأشيرات</button></div>';
  if(animate && !WM_REDUCED){
    const e = document.getElementById('wmKm'), t0 = performance.now();
    (function f(t){ const p = Math.min(1,(t-t0)/900), k = 1-Math.pow(1-p,3); if(!document.getElementById('wmKm')) return; e.textContent = wmN(Math.round(km*k)); if(p<1) requestAnimationFrame(f); })(t0);
  } else { const e = document.getElementById('wmKm'); if(e) e.textContent = wmN(km); }
}
function wmN(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
function wmClocks(){
  if(WM.mode!=='explore' || !WM.origin) return;
  const o = wmOriginInfo(WM.origin), now = wmNowMs(), lo = wmLocal(o, now), lb = wmLocal(WM_BERLIN, now);
  const set = (id, v, html)=>{ const e = document.getElementById(id); if(e){ if(html) e.innerHTML = v; else e.textContent = v; } };
  set('wmCo', wmHM(lo)); set('wmCb', wmHM(lb)); set('wmIo', wmDayIc(lo.h), 1); set('wmIb', wmDayIc(lb.h), 1);
}

/* ---------- وضع اللعبة ---------- */
function wmGameStart(){
  const inMap = new Set(WM_COUNTRIES.map(c=>c[1]));
  const pool = WM_GAME_POOL.filter(c=>inMap.has(c));
  for(let i=pool.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); const t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
  WM.game = { q:pool.slice(0,8), i:0, score:0, streak:0, answered:false, last:'' };
  wmBody();
}
function wmGameHtml(){
  const g = WM.game; if(!g) return '';
  if(g.i>=g.q.length){
    const s = g.score, n = g.q.length, newBest = s>WM.best;
    if(newBest){ WM.best = s; try{ localStorage.setItem('kn_wm_best', s); }catch(e){} }
    const msg = s===n ? 'ممتاز! بتعرف الخريطة متل حرفي.' : s>=6 ? 'شغل حلو! جغرافيتك قوية.' : s>=4 ? 'مو بطّال — بس في مجال للتحسّن.' : 'ولا يهمك، كل مرة بتتعلّم أكتر.';
    return '<div class="card wm-end"><div class="wm-score"><b class="de">'+s+'</b><span class="de">/'+n+'</span></div><h3>'+msg+'</h3>'+
      '<p class="muted small">'+(newBest&&s>0?'رقم قياسي جديد على هذا الجهاز!':'أفضل نتيجة لك: '+WM.best+'/'+n)+'</p>'+
      '<div class="wm-cta" style="justify-content:center"><button class="btn" onclick="wmGameStart()">العب مرة ثانية</button>'+
      '<button class="btn ghost" onclick="wmMode(\'explore\')">'+ic('compass',16)+' ارجع للاستكشاف</button></div></div>';
  }
  const c = g.q[g.i];
  return '<div class="card wm-game"><div class="wm-gh"><span class="wm-q">السؤال <b class="de">'+(g.i+1)+'/'+g.q.length+'</b></span>'+
      '<span class="wm-q">النقاط <b class="de">'+g.score+'</b></span>'+(g.streak>=2?'<span class="wm-streak">'+g.streak+' متتالية</span>':'')+'</div>'+
    '<h2 class="wm-ask">وين <span>'+esc(wmName(c,'ar'))+'</span> على الخريطة؟</h2>'+
    '<p class="muted small de" style="text-align:left">'+esc(wmName(c,'de'))+'</p>'+
    '<div class="wm-fb" id="wmFb" aria-live="polite">'+(g.answered?g.last:'اضغط على البلد على الخريطة. تقدر تكبّر لتصل لدول صغيرة.')+'</div>'+
    (g.answered?'<button class="btn" onclick="wmNext()">'+(g.i+1>=g.q.length?'شوف نتيجتك':'السؤال التالي')+'</button>':'')+'</div>';
}
function wmGuess(c){
  const g = WM.game; if(!g || g.answered || g.i>=g.q.length) return;
  const ans = g.q[g.i], pa = document.querySelector('.wm-c[data-c="'+ans+'"]'), pc = document.querySelector('.wm-c[data-c="'+c+'"]');
  g.answered = true;
  if(c===ans){
    g.score++; g.streak++; g.last = '<b class="ok">صح!</b> هذي '+esc(wmName(ans,'ar'))+'.';
    if(pa) pa.classList.add('ok');
  } else {
    g.streak = 0; g.last = '<b class="no">لا</b> — هذي '+esc(wmName(c,'ar'))+'. الصح مظلّل بالأخضر.';
    if(pc) pc.classList.add('bad'); if(pa) pa.classList.add('ok');
    const ll = WM_CENTER[ans]; if(ll){ const p = wmP(ll[1],ll[0]), w = Math.min(WM.vb.w, 480); wmTo(p[0]-w/2, p[1]-w*WM_VIEW.h/WM_VIEW.w/2, w); }
  }
  wmBody();
}
function wmNext(){
  const g = WM.game; if(!g) return;
  document.querySelectorAll('.wm-c.ok,.wm-c.bad').forEach(e=>e.classList.remove('ok','bad'));
  g.i++; g.answered = false; g.last = '';
  wmBody(); wmFit();
}

/* ---------- التسجيل في القائمة ---------- */
(function(){
  if(typeof NAV==='undefined' || NAV.some(n=>n.id==='worldmap')) return;
  const i = NAV.findIndex(n=>n.id==='abroad');
  NAV.splice(i<0?NAV.length:i+1, 0, { id:'worldmap', ar:'خريطة الفروقات', icon:'globe', grp:'اعرف أكثر' });
})();
if(typeof PLAIN!=='undefined' && !PLAIN.worldmap) PLAIN.worldmap = ['خريطة الفروقات','اضغط على بلدك وشوف المسافة والساعة والطقس حتى برلين، واحسب وقت السفر جوًا وبرًا وبحرًا بين أي بلدين، والعب تحدّي الخريطة.'];

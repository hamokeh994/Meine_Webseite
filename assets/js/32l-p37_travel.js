/* ===== p37_travel.js ===== */
/* ================= «سفرة» — وقت السفر بين أي بلدين: جوًا، برًا، بحرًا =================
   وضع ثالث على خريطة الفروقات: اضغط بلد الانطلاق فتتلوّن الخريطة بحسب الزمن إلى كل بلد،
   ثم اضغط الوجهة لترى المسارات الثلاثة وتتسابق المركبات عليها بنفس سرعاتها النسبية.
   البيانات: 32k-p36_travel_data.js. كل رقم محسوب بنموذج مبني على مراجع منشورة (انظر قسم «المراجع» في الواجهة)
   وليس جدول رحلات حيًّا — للإحساس بالفرق، لا للحجز. */

Object.assign(ICONS, {
  plane:'<path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  ship:'<path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.4 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.9 5.3 2.8 7.8"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 10v4M12 2v3"/>',
  swap:'<path d="M7 4v14M7 18l-3-3M7 18l3-3M17 20V6M17 6l-3 3M17 6l3 3"/>'
});

/* ---------- ثوابت النموذج (المراجع في الواجهة) ---------- */
const TR_CIRC = 1.25;                 /* معامل تعرّج الطرق مقابل الخط المستقيم */
const TR_PORT_MIN = 120;              /* صعود/إجراءات الميناء للمسافر */
const TR_CAR_KMH = 80;                /* متوسط سرعة قيادة فعلية على طرق مختلطة */
const TR_SHIPS = { pax:{ kn:21, ar:'سفينة ركاب / عبّارة', short:'ركاب ٢١ عقدة' }, cargo:{ kn:14, ar:'سفينة شحن حاويات', short:'شحن ١٤ عقدة' } };
const TR_BUCKETS = {
  air:  [60,120,240,360,540,720,960],
  land: [180,480,1440,2880,5760,10080,20160],
  sea:  [1440,2880,5760,10080,20160,30240,43200]
};
const TR_RAMP = { air:['#FFEBB0','#A86A00'], land:['#A6F2C8','#12683B'], sea:['#D4F3FF','#2478C8'] };
const TR_NAME = { air:'جوًا', land:'برًا', sea:'بحرًا' };
const TR_PRESETS = [['SY','DE'],['DE','SY'],['TR','DE'],['EG','SA'],['MA','ES'],['IN','DE'],['JP','US'],['BR','ZA'],['AU','GB'],['LB','TR']];

const TR = { a:null, b:null, ship:'pax', airport:false, layer:'air', res:null, times:null, raf:0, race:null };

/* ---------- أدوات ---------- */
function trKm(p, q){
  const r = Math.PI/180, la1 = p[0]*r, la2 = q[0]*r, dl = (q[1]-p[1])*r, dp = la2-la1;
  const h = Math.sin(dp/2)*Math.sin(dp/2) + Math.cos(la1)*Math.cos(la2)*Math.sin(dl/2)*Math.sin(dl/2);
  return 2*6371*Math.asin(Math.sqrt(h));
}
function trLL(c){ const p = WM_CAP[c]; return p ? { lat:p[0], lon:p[1] } : null; }
function trDays(d){ return d===1 ? 'يوم' : d===2 ? 'يومان' : d<=10 ? d+' أيام' : d+' يومًا'; }
function trDur(min){
  min = Math.max(1, Math.round(min));
  if(min < 60) return min+' د';
  let h = Math.round(min/60);
  if(min < 48*60){
    const H = Math.floor(min/60), m = Math.round(min-H*60);
    return m===60 ? (H+1)+' س' : H+' س'+(m ? ' و '+m+' د' : '');
  }
  let d = Math.floor(h/24), H = h-d*24;
  if(d >= 60) return 'حوالي '+Math.round(d/30)+' أشهر';
  return trDays(d)+(H ? ' و '+H+' س' : '');
}
function trN(n){ return wmN(Math.round(n)); }
function trNorm(s){
  return String(s||'').trim().toLowerCase().replace(/[ً-ْـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/^ال/,'');
}
let trIdx = null;
function trFind(v){
  if(!trIdx) trIdx = Object.keys(WM_CAP).map(c=>({ c:c, ar:trNorm(wmName(c,'ar')), de:String(wmName(c,'de')).toLowerCase(), en:c.toLowerCase() }));
  const q = trNorm(v); if(!q) return null;
  const hit = trIdx.find(x=>x.ar===q) || trIdx.find(x=>x.de===q) || trIdx.find(x=>x.ar.indexOf(q)===0) || trIdx.find(x=>x.de.indexOf(q)===0) || trIdx.find(x=>x.ar.indexOf(q)>=0);
  return hit ? hit.c : null;
}

/* ---------- الجو ---------- */
function trAir(a, b){
  const A = WM_CAP[a], B = WM_CAP[b]; if(!A || !B) return null;
  const km = trKm(A, B);
  const v = km<800 ? 650 : km<3000 ? 770 : km<7000 ? 830 : 870;     /* سرعة فعّالة تشمل الصعود والهبوط */
  let min = 30 + km*1.04/v*60;                                       /* +30 د تاكسي/إقلاع/اقتراب، +4% امتداد المسار */
  const stop = km > 12500; if(stop) min += 150;
  return { km:km, min:min, stop:stop };
}

/* ---------- البر ---------- */
/* شبكة: عاصمة كل بلد + نقاط عبور حدودية (مأخوذة من الحدود المشتركة في أشكال الخريطة)؛ داخل كل بلد تتّصل كل النقاط ببعضها
   بمسافة الخط المستقيم × معامل التعرّج. زمن الحدود يُضاف عند كل نقطة عبور. */
let TRL = null;
function trLandInit(){
  if(TRL) return TRL;
  const sch = new Set(WM_SCHENGEN), nodes = {}, byC = {}, adj = {};
  const put = (c, id)=>{ (byC[c] = byC[c]||[]).push(id); };
  Object.keys(WM_CAP).forEach(c=>{ nodes['c:'+c] = { lat:WM_CAP[c][0], lon:WM_CAP[c][1], pen:0 }; put(c, 'c:'+c); });
  const border = (a, b, pts, x)=>{
    const pen = ((sch.has(a) && sch.has(b)) ? 0 : 1)+x;
    for(let i=0;i<pts.length;i+=2){ const id = 'b:'+a+b+':'+(i/2); nodes[id] = { lat:pts[i], lon:pts[i+1], pen:pen, pair:[a,b] }; put(a, id); put(b, id); }
  };
  Object.keys(WM_BRD).forEach(k=>{ const a = k.slice(0,2), b = k.slice(2); if(WM_CAP[a] && WM_CAP[b]) border(a, b, WM_BRD[k], 0); });
  WM_LAND_X.forEach(x=>border(x[0], x[1], [x[2], x[3]], x[4]));
  Object.keys(byC).forEach(c=>{
    const L = byC[c];
    for(let i=0;i<L.length;i++) for(let j=i+1;j<L.length;j++){
      const p = nodes[L[i]], q = nodes[L[j]], km = trKm([p.lat, p.lon], [q.lat, q.lon])*TR_CIRC;
      (adj[L[i]] = adj[L[i]]||[]).push([L[j], km]); (adj[L[j]] = adj[L[j]]||[]).push([L[i], km]);
    }
  });
  return (TRL = { nodes:nodes, adj:adj });
}
function trLandFrom(src){
  const G = trLandInit(), best = {}, done = {};
  best['c:'+src] = { w:0, km:0, bh:0, prev:null };
  for(;;){
    let u = null, uw = 1e18;
    for(const k in best) if(!done[k] && best[k].w < uw){ u = k; uw = best[k].w; }
    if(u === null) break;
    done[u] = 1;
    (G.adj[u] || []).forEach(e=>{
      const v = e[0]; if(done[v]) return;
      const pen = G.nodes[v].pen, w = uw + e[1]/TR_CAR_KMH + pen;
      if(!best[v] || w < best[v].w) best[v] = { w:w, km:best[u].km+e[1], bh:best[u].bh+pen, prev:u };
    });
  }
  return best;
}
function trLandChain(best, c){
  const G = trLandInit(), ids = [];
  for(let x = 'c:'+c; x; x = best[x].prev) ids.push(x);
  ids.reverse();
  let cur = ids[0].slice(2); const chain = [cur];
  ids.forEach(id=>{
    const n = G.nodes[id]; if(!n.pair) return;
    const nx = n.pair[0]===cur ? n.pair[1] : n.pair[1]===cur ? n.pair[0] : null;
    if(nx){ cur = nx; chain.push(cur); }
  });
  return { ids:ids, chain:chain, pts:ids.map(id=>[G.nodes[id].lat, G.nodes[id].lon]), marks:ids.filter(id=>G.nodes[id].pair).map(id=>[G.nodes[id].lat, G.nodes[id].lon]) };
}
function trLandTime(r){
  const drive = r.km/TR_CAR_KMH;
  const breaks = Math.floor(drive/4.5)*0.75;                /* لائحة 561/2006: استراحة 45 د بعد 4.5 س */
  const days = Math.max(1, Math.ceil(drive/9)), nights = days-1;   /* حد 9 س قيادة يوميًا، 11 س راحة */
  return { drive:drive, nights:nights, min:(drive+breaks+nights*11+r.bh)*60 };
}

/* ---------- البحر ---------- */
let TRS = null;
function trSeaInit(){
  if(TRS) return TRS;
  const g = {};
  WM_SEA_E.forEach(e=>{
    (g[e[0]] = g[e[0]]||[]).push([e[1], e[2], e[3]||0]);
    (g[e[1]] = g[e[1]]||[]).push([e[0], e[2], e[3]||0]);
  });
  return (TRS = g);
}
function trSeaFrom(a, kmh){
  const g = trSeaInit(), src = WM_SEA_C[a]; if(!src) return null;
  const best = {}, done = {};
  src.forEach(n=>{ best[n] = { w:0, km:0, prev:null }; });
  for(;;){
    let u = null, uw = 1e18;
    for(const k in best) if(!done[k] && best[k].w < uw){ u = k; uw = best[k].w; }
    if(u === null) break;
    done[u] = 1;
    (g[u] || []).forEach(e=>{
      if(done[e[0]]) return;
      const w = uw + (e[2] ? e[2] : e[1]/kmh);
      if(!best[e[0]] || w < best[e[0]].w) best[e[0]] = { w:w, km:best[u].km+e[1], prev:u };
    });
  }
  return best;
}
function trSeaTo(best, c){
  const ns = WM_SEA_C[c]; if(!best || !ns) return null;
  let r = null;
  ns.forEach(n=>{ const x = best[n]; if(x && (!r || x.w < r.w)) r = { n:n, w:x.w, km:x.km }; });
  if(!r) return null;
  r.w = Math.max(r.w, 1); r.km = Math.max(r.km, 40);
  return r;
}
function trSeaPath(best, n){ const out = []; for(let x = n; x; x = best[x].prev) out.push(x); return out.reverse(); }

/* ---------- حساب مسار كامل ---------- */
function trCompute(){
  TR.res = null;
  const a = TR.a, b = TR.b; if(!a || !b) return;
  const res = {}, kmh = TR_SHIPS[TR.ship].kn*1.852;
  const air = trAir(a, b);
  res.gc = air.km;
  res.air = { ok:true, min:air.min+(TR.airport ? 240 : 0), km:air.km, stop:air.stop };
  const LB = trLandFrom(a), L = LB['c:'+b];
  if(L){
    const t = trLandTime(L), ch = trLandChain(LB, b);
    res.land = { ok:true, min:t.min, km:L.km, drive:t.drive, nights:t.nights, chain:ch.chain, pts:ch.pts, marks:ch.marks };
  } else res.land = { ok:false, why:'ما في طريق بري متاح بين البلدين — بينهم بحر أو حدود مغلقة أو جزيرة.' };
  const S = trSeaFrom(a, kmh), T = S && trSeaTo(S, b);
  if(T){
    const path = trSeaPath(S, T.n), via = [];
    path.forEach(n=>{ const l = WM_SEA_N[n][2]; if(l && via.indexOf(l)<0) via.push(l); });
    res.sea = { ok:true, min:T.w*60+TR_PORT_MIN, km:T.km, path:path, via:via };
  } else {
    const no = [a, b].filter(c=>!WM_SEA_C[c]).map(c=>wmName(c,'ar'));
    res.sea = { ok:false, why:no.length ? 'ما في طريق بحري: '+no.join(' و ')+' بلا ساحل.' : 'ما لقينا ممرًا بحريًا بين البلدين.' };
  }
  TR.res = res;
}

/* ---------- أزمنة من بلد الانطلاق إلى كل البلدان (للتلوين) ---------- */
function trTimes(layer){
  const a = TR.a, out = {}; if(!a) return out;
  const codes = Object.keys(WM_CAP).filter(c=>c!==a);
  if(layer==='air'){ codes.forEach(c=>{ out[c] = trAir(a, c).min+(TR.airport ? 240 : 0); }); }
  else if(layer==='land'){
    const L = trLandFrom(a);
    codes.forEach(c=>{ if(L['c:'+c]) out[c] = trLandTime(L['c:'+c]).min; });
  } else if(layer==='sea'){
    const S = trSeaFrom(a, TR_SHIPS[TR.ship].kn*1.852);
    if(S) codes.forEach(c=>{ const t = trSeaTo(S, c); if(t) out[c] = t.w*60+TR_PORT_MIN; });
  }
  return out;
}
function trHex(h){ return [1,3,5].map(i=>parseInt(h.slice(i,i+2),16)); }
function trRamp(layer){
  const a = trHex(TR_RAMP[layer][0]), b = trHex(TR_RAMP[layer][1]), n = TR_BUCKETS[layer].length+1, out = [];
  for(let i=0;i<n;i++){ const f = i/(n-1); out.push('rgb('+a.map((v,j)=>Math.round(v+(b[j]-v)*f)).join(',')+')'); }
  return out;
}
function trBucket(layer, min){ const t = TR_BUCKETS[layer]; let i = 0; while(i<t.length && min>t[i]) i++; return i; }

function trHeat(){
  const svg = document.getElementById('wmSvg'); if(!svg) return;
  const paths = document.querySelectorAll('#wmLand .wm-c');
  paths.forEach(p=>{ p.style.fill = ''; p.classList.remove('wm-na','tA','tB'); });
  svg.classList.toggle('wm-heat', !!(TR.a && TR.layer!=='none'));
  TR.times = null;
  if(TR.a && TR.layer!=='none'){
    const times = trTimes(TR.layer), ramp = trRamp(TR.layer);
    TR.times = times;
    paths.forEach(p=>{
      const c = p.dataset.c; if(!c || c===TR.a) return;
      if(times[c]==null) p.classList.add('wm-na');
      else p.style.fill = ramp[trBucket(TR.layer, times[c])];
    });
  }
  paths.forEach(p=>{ if(p.dataset.c===TR.a) p.classList.add('tA'); else if(p.dataset.c===TR.b) p.classList.add('tB'); });
}

/* ---------- رسم المسارات على الخريطة ---------- */
function trD(pts){
  let d = '', prev = null;
  pts.forEach(q=>{
    const a = wmP(q[1], q[0]);
    d += (prev===null || Math.abs(a[0]-prev) > WM_VIEW.w/2 ? 'M' : 'L')+a[0].toFixed(1)+' '+a[1].toFixed(1);
    prev = a[0];
  });
  return d;
}
function trSeg(p, q){ /* نقاط الدائرة العظمى بين [lat,lon] و[lat,lon] */
  const km = trKm(p, q), n = Math.max(2, Math.ceil(km/180));
  return wmGC({ lat:p[0], lon:p[1] }, { lat:q[0], lon:q[1] }, n).pts.map(x=>[x[1], x[0]]);
}
function trSvg(tag, cls, attrs){ return '<'+tag+' class="'+cls+'" '+(attrs||'')+'/>'; }
function trMark(c, cls, label){
  const A = wmP(WM_CAP[c][1], WM_CAP[c][0]);
  return '<g data-at="'+A[0].toFixed(1)+','+A[1].toFixed(1)+'"><circle class="wm-ring '+cls+'" r="9"/><circle class="tr-dot '+cls+'" r="5.5"/>'+
    '<text class="wm-lbl" y="-12" text-anchor="middle">'+esc(label)+'</text></g>';
}
function trDrawRoutes(){
  const g = document.getElementById('wmTrip'); if(!g) return;
  cancelAnimationFrame(TR.raf);
  const r = TR.res;
  if(!r){ g.innerHTML = ''; return; }
  const A = WM_CAP[TR.a], B = WM_CAP[TR.b];
  let h = '';
  /* بحر */
  if(r.sea.ok){
    let pts = [A].concat(r.sea.path.map(n=>WM_SEA_N[n])).concat([B]), line = [];
    for(let i=0;i<pts.length-1;i++) line = line.concat(trSeg(pts[i], pts[i+1]));
    const d = trD(line);
    h += '<g class="tr-l tr-sea" data-m="sea"><path class="tr-cas" d="'+d+'"/><path class="tr-ln" id="trPsea" d="'+d+'"/></g>';
  }
  /* بر */
  if(r.land.ok){
    const d = trD(r.land.pts);
    h += '<g class="tr-l tr-land" data-m="land"><path class="tr-cas" d="'+d+'"/><path class="tr-ln" id="trPland" d="'+d+'"/></g>';
    h += r.land.marks.map(m=>{ const p = wmP(m[1], m[0]); return '<g data-at="'+p[0].toFixed(1)+','+p[1].toFixed(1)+'"><circle class="tr-mid" r="2.6"/></g>'; }).join('');
  }
  /* جو */
  const dA = trD(trSeg(A, B));
  h += '<g class="tr-l tr-air" data-m="air"><path class="tr-cas" d="'+dA+'"/><path class="tr-ln" id="trPair" d="'+dA+'"/></g>';
  h += trMark(TR.a, 'tr-a', wmName(TR.a,'ar'))+trMark(TR.b, 'tr-b', wmName(TR.b,'ar'));
  /* المركبات */
  h += ['sea','land','air'].filter(m=>r[m].ok).map(m=>
    '<g id="trV'+m+'" class="tr-v tr-v-'+m+'" style="display:none"><circle r="8.5"/><g fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(-6.2 -6.2) scale(.52)">'+ICONS[m==='air'?'plane':m==='land'?'car':'ship']+'</g></g>').join('');
  g.innerHTML = h;
  trScale();
}
function trScale(){
  const svg = document.getElementById('wmSvg'), g = document.getElementById('wmTrip'); if(!svg || !g) return;
  const s = Math.max(.28, +svg.style.getPropertyValue('--wms') || 1);
  g.querySelectorAll('[data-at]').forEach(e=>{ const a = e.dataset.at.split(','); e.setAttribute('transform','translate('+a[0]+' '+a[1]+') scale('+s.toFixed(3)+')'); });
  if(TR.race) trRaceFrame(TR.race.last);
}
function trFocus(){
  if(TR.a && TR.b) wmFocus(trLL(TR.a), trLL(TR.b));
  else if(TR.a){ const p = wmP(WM_CAP[TR.a][1], WM_CAP[TR.a][0]); wmTo(p[0]-WM_VIEW.w*.275, p[1]-WM_VIEW.h*.275, WM_VIEW.w*.55); }
  else wmFit();
}

/* ---------- السباق ---------- */
function trPlace(m, p){
  const path = document.getElementById('trP'+m), v = document.getElementById('trV'+m), svg = document.getElementById('wmSvg');
  if(!path || !v) return;
  const s = Math.max(.28, +svg.style.getPropertyValue('--wms') || 1), L = path.getTotalLength(), pt = path.getPointAtLength(L*Math.max(0, Math.min(1, p)));
  v.style.display = '';
  v.setAttribute('transform','translate('+pt.x.toFixed(1)+' '+pt.y.toFixed(1)+') scale('+s.toFixed(3)+')');
}
function trRaceFrame(el){
  const r = TR.res; if(!r) return;
  const ms = ['air','land','sea'].filter(m=>r[m].ok);
  ms.forEach(m=>{
    const p = Math.min(1, el/r[m].min);
    trPlace(m, p);
    const bar = document.getElementById('trB'+m), row = document.getElementById('trR'+m);
    if(bar) bar.style.width = (p*100).toFixed(2)+'%';
    if(row) row.classList.toggle('done', p>=1);
  });
  const c = document.getElementById('trClock'); if(c) c.textContent = trDur(Math.min(el, Math.max.apply(null, ms.map(m=>r[m].min))));
}
function trRace(){
  const r = TR.res, svg = document.getElementById('wmSvg'); if(!r || !svg) return;
  cancelAnimationFrame(TR.raf);
  const ms = ['air','land','sea'].filter(m=>r[m].ok), maxMin = Math.max.apply(null, ms.map(m=>r[m].min));
  if(WM_REDUCED){ TR.race = { last:maxMin }; trRaceFrame(maxMin); return; }
  const T = 13000, t0 = performance.now();
  TR.race = { last:0 };
  (function f(t){
    if(!document.getElementById('wmTrip')) return;
    const p = Math.min(1, (t-t0)/T), e = p, el = e*maxMin;
    TR.race.last = el; trRaceFrame(el);
    if(p<1) TR.raf = requestAnimationFrame(f);
  })(t0);
}

/* ---------- الاختيار ---------- */
function trPick(c){
  if(!WM_CAP[c]){ wmHint('هالمنطقة ما عندنا بيانات لها.'); return; }
  if(!TR.a){ TR.a = c; TR.b = null; }
  else if(c===TR.a){ TR.a = null; TR.b = null; }
  else TR.b = c;
  trRender(true);
}
function trSet(which, v){
  const c = trFind(v);
  if(!c){ wmHint('ما لقيت هالبلد، جرّب اسمًا آخر.'); trSync(); return; }
  if(which==='a'){ TR.a = c; if(TR.b===c) TR.b = null; }
  else { if(c===TR.a){ wmHint('الوجهة نفس بلد الانطلاق.'); trSync(); return; } TR.b = c; if(!TR.a){ wmHint('اختر بلد الانطلاق أولًا.'); TR.b = null; trSync(); return; } }
  trRender(true);
}
function trSwap(){ const t = TR.a; TR.a = TR.b; TR.b = t; trRender(true); }
function trClear(){ TR.a = null; TR.b = null; trRender(true); }
function trPreset(i){ TR.a = TR_PRESETS[i][0]; TR.b = TR_PRESETS[i][1]; trRender(true); }
function trRandom(){
  const cs = Object.keys(WM_CAP); let a, b;
  a = cs[Math.floor(Math.random()*cs.length)];
  do { b = cs[Math.floor(Math.random()*cs.length)]; } while(b===a);
  TR.a = a; TR.b = b; trRender(true);
}
function trLayer(l){ TR.layer = l; trRender(false, true); }
function trShip(s){ TR.ship = s; trRender(false, true); }
function trAirport(on){ TR.airport = !!on; trRender(false, true); }
function trHi(m){ const g = document.getElementById('wmTrip'); if(g){ if(m) g.setAttribute('data-hi', m); else g.removeAttribute('data-hi'); } }

/* ---------- الواجهة ---------- */
function trSync(){
  const ia = document.getElementById('trA'), ib = document.getElementById('trB');
  if(ia) ia.value = TR.a ? wmName(TR.a,'ar') : '';
  if(ib) ib.value = TR.b ? wmName(TR.b,'ar') : '';
}
function trRender(focus, keepView){
  if(!document.getElementById('trOut')) return;
  trCompute();
  trHeat(); trDrawRoutes(); trSync();
  document.getElementById('trOut').innerHTML = trOutHtml();
  document.querySelectorAll('.tr-lay').forEach(b=>{ const on = b.dataset.l===TR.layer; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  document.querySelectorAll('.tr-shipb').forEach(b=>{ const on = b.dataset.s===TR.ship; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  const ap = document.getElementById('trAp'); if(ap) ap.checked = TR.airport;
  const sc = document.getElementById('trScale'); if(sc) sc.innerHTML = trScaleHtml();
  const hint = document.getElementById('wmHint');
  if(hint) hint.textContent = !TR.a ? 'اضغط على بلد الانطلاق على الخريطة (أو اكتبه فوق).' : !TR.b ? 'ممتاز! الخريطة تلوّنت حسب الزمن من '+wmName(TR.a,'ar')+'. الآن اضغط على الوجهة.' : 'غيّر الوجهة بالضغط على بلد ثاني، أو اضغط على بلد الانطلاق مرة ثانية لتبدأ من جديد.';
  if(!keepView) trFocus();
  if(TR.res) trRace();
}
function trScaleHtml(){
  if(!TR.a || TR.layer==='none') return '';
  const t = TR_BUCKETS[TR.layer], ramp = trRamp(TR.layer), lab = i=> i===0 ? 'حتى '+trDur(t[0]) : i<t.length ? 'حتى '+trDur(t[i]) : 'أكثر من '+trDur(t[t.length-1]);
  return '<div class="tr-scale" role="img" aria-label="مفتاح ألوان الزمن">'+ramp.map((c,i)=>'<span><i style="background:'+c+'"></i>'+lab(i)+'</span>').join('')+'<span><i class="tr-na"></i>غير متاح</span></div>';
}
function trHtml(){
  const names = Object.keys(WM_CAP).map(c=>'<option value="'+esc(wmName(c,'ar'))+'">').join('');
  const pre = TR_PRESETS.map((p,i)=>'<button class="chip" onclick="trPreset('+i+')">'+esc(wmName(p[0],'ar'))+' ← '+esc(wmName(p[1],'ar'))+'</button>').join('');
  const lay = [['air','plane','جوًا'],['land','car','برًا'],['sea','ship','بحرًا'],['none','globe','بدون']].map(x=>
    '<button class="tr-lay tr-lay-'+x[0]+'" data-l="'+x[0]+'" aria-pressed="false" onclick="trLayer(\''+x[0]+'\')">'+ic(x[1],15)+'<span>'+x[2]+'</span></button>').join('');
  const ships = Object.keys(TR_SHIPS).map(k=>'<button class="tr-shipb" data-s="'+k+'" aria-pressed="false" onclick="trShip(\''+k+'\')">'+TR_SHIPS[k].short+'</button>').join('');
  return '<div class="card tr-pick"><div class="wm-pick-h"><h3>من أين إلى أين؟</h3>'+
      '<span class="tr-acts"><button class="btn soft sm" onclick="trRandom()">'+ic('compass',15)+' فاجئني</button>'+
      '<button class="btn ghost sm" onclick="trClear()">مسح</button></span></div>'+
    '<div class="tr-fields"><label class="tr-f"><span>من</span><input id="trA" class="inp" list="trList" placeholder="بلد الانطلاق…" aria-label="بلد الانطلاق" onchange="trSet(\'a\',this.value)"></label>'+
      '<button class="tr-swap" onclick="trSwap()" aria-label="بدّل الانطلاق والوجهة">'+ic('swap',18)+'</button>'+
      '<label class="tr-f"><span>إلى</span><input id="trB" class="inp" list="trList" placeholder="الوجهة…" aria-label="الوجهة" onchange="trSet(\'b\',this.value)"></label>'+
      '<datalist id="trList">'+names+'</datalist></div>'+
    '<div class="wm-chips">'+pre+'</div>'+
    '<p class="small muted wm-hint" id="wmHint" aria-live="polite"></p>'+
    '<div class="tr-opts"><div class="tr-og"><span class="tiny muted">ألوان الخريطة</span><div class="tr-seg">'+lay+'</div></div>'+
      '<div class="tr-og"><span class="tiny muted">نوع السفينة</span><div class="tr-seg">'+ships+'</div></div>'+
      '<label class="tr-chk"><input type="checkbox" id="trAp" onchange="trAirport(this.checked)"> أضف وقت المطار (+٤ ساعات)</label></div>'+
    '<div id="trScale"></div></div>'+
    '<div id="trOut"></div>';
}
function trModeCard(m, r, fast, slowX){
  const ico = m==='air' ? 'plane' : m==='land' ? 'car' : 'ship', x = r[m];
  let h = '<div class="card tr-m tr-m-'+m+'" data-m="'+m+'" tabindex="0" onmouseenter="trHi(\''+m+'\')" onmouseleave="trHi()" onfocus="trHi(\''+m+'\')" onblur="trHi()">'+
    '<div class="tr-mh"><span class="tr-mi">'+ic(ico,20)+'</span><b>'+TR_NAME[m]+'</b>'+(x.ok && fast===m ? '<span class="tr-fast">الأسرع</span>' : '')+'</div>';
  if(!x.ok) return h+'<p class="tr-no">'+esc(x.why)+'</p></div>';
  h += '<div class="tr-time">'+trDur(x.min)+'</div>';
  if(x.ok && fast!==m && slowX[m]) h += '<div class="tr-x">أبطأ من الأسرع بـ <b>'+(slowX[m]<10 ? slowX[m].toFixed(1).replace('.0','') : Math.round(slowX[m]))+'</b> '+(slowX[m]<3 ? 'مرة تقريبًا' : 'أضعاف')+'</div>';
  if(m==='air'){
    h += '<p class="small muted"><b class="de">'+trN(x.km)+'</b> كم بخط مستقيم. '+(x.stop ? 'المسافة طويلة جدًا: حسبنا توقفًا واحدًا (+٢.٥ س).' : 'رحلة مباشرة تقريبًا.')+(TR.airport ? ' محسوب معها وقت المطار.' : '')+'</p>';
  } else if(m==='land'){
    const mid = x.chain.slice(1,-1).map(c=>wmName(c,'ar'));
    h += '<p class="small muted"><b class="de">'+trN(x.km)+'</b> كم بالسيارة، قيادة صافية <b>'+trDur(x.drive*60)+'</b>'+(x.nights ? ' + <b>'+x.nights+'</b> '+(x.nights===1?'ليلة':'ليالي')+' راحة' : '')+'.</p>'+
      (mid.length ? '<p class="small muted">عبر: '+mid.map(esc).join(' ← ')+'</p>' : '<p class="small muted">حدود مشتركة مباشرة.</p>');
  } else {
    h += '<p class="small muted"><b class="de">'+trN(x.km)+'</b> كم بحرًا، '+TR_SHIPS[TR.ship].ar+' بـ <b class="de">'+TR_SHIPS[TR.ship].kn+'</b> عقدة.</p>'+
      (x.via.length ? '<p class="small muted">يمرّ بـ: '+x.via.map(esc).join(' · ')+'</p>' : '');
  }
  return h+'</div>';
}
function trOutHtml(){
  if(!TR.a) return '<div class="card wm-empty">'+ic('globe',26)+'<div><b>اضغط بلد الانطلاق لتبدأ</b><p class="muted small">راح تتلوّن الخريطة كلها حسب الزمن من هالبلد إلى كل بلد في العالم — جوًا أو برًا أو بحرًا. بعدها اختر الوجهة وشاهد السباق.</p></div></div>';
  if(!TR.b) return '<div class="card wm-empty">'+ic('compass',26)+'<div><b>من '+esc(wmName(TR.a,'ar'))+' إلى أين؟</b><p class="muted small">اضغط على أي بلد على الخريطة، أو غيّر لون الخريطة بين جوًا وبرًا وبحرًا وشوف كيف يتغيّر العالم.</p></div></div>';
  const r = TR.res, ms = ['air','land','sea'].filter(m=>r[m].ok);
  const fast = ms.reduce((a, m)=> (!a || r[m].min < r[a].min) ? m : a, null), slowX = {};
  ms.forEach(m=>{ slowX[m] = r[m].min/r[fast].min; });
  const maxMin = Math.max.apply(null, ms.map(m=>r[m].min));
  let h = '<div class="card wm-route"><span class="wm-badge de">'+esc(TR.a)+' <i></i> '+esc(TR.b)+'</span><h3>'+esc(wmName(TR.a,'ar'))+' <span class="muted">←</span> '+esc(wmName(TR.b,'ar'))+'</h3>'+
    '<span class="tr-gc">'+trN(r.gc)+' كم بخط مستقيم</span></div>';
  h += '<div class="tr-modes">'+['air','land','sea'].map(m=>trModeCard(m, r, fast, slowX)).join('')+'</div>';
  /* السباق */
  h += '<div class="card tr-race"><div class="wm-pick-h"><h3>السباق: مين يوصل أول؟</h3><button class="btn sm" onclick="trRace()">'+ic('compass',15)+' أعد السباق</button></div>'+
    '<div class="tr-clock"><span class="tiny muted">الوقت المنقضي في الرحلة</span><b id="trClock">0 د</b></div>'+
    '<div class="tr-bars">'+['air','land','sea'].map(m=>{
      const x = r[m], ico = m==='air' ? 'plane' : m==='land' ? 'car' : 'ship';
      return '<div class="tr-row tr-row-'+m+(x.ok?'':' off')+'" id="trR'+m+'"><span class="tr-rl">'+ic(ico,16)+' '+TR_NAME[m]+'</span>'+
        '<div class="tr-track"><i id="trB'+m+'" style="width:0"></i></div><b class="tr-rt">'+(x.ok ? trDur(x.min) : '—')+'</b></div>';
    }).join('')+'</div>'+
    '<p class="tiny muted">كل شريط بنفس المقياس: الشريط الأطول = الوقت الأطول. السباق على الخريطة مسرَّع بنسبة واحدة للثلاثة.</p></div>';
  /* حسّ الفرق */
  const f = [];
  if(r.air.ok && r.sea.ok){ const k = r.sea.min/r.air.min; f.push('بالوقت اللي بتحتاجه السفينة للوصول، الطيارة بتقدر تعمل هالمسافة '+(k>=2 ? '<b>'+Math.floor(k)+'</b> '+(k<11 ? 'مرات' : 'مرة') : 'تقريبًا مرة واحدة')+'.'); }
  if(r.air.ok){ const mv = r.air.min/120; if(mv>=1.5) f.push('رحلة الطيارة بتساوي تقريبًا '+(Math.round(mv)===2 ? '<b>فيلمين</b>' : '<b>'+Math.round(mv)+'</b> أفلام')+' متتالية (ساعتان للفيلم).'); else f.push('رحلة الطيارة أقصر من فيلم واحد.'); }
  if(r.land.ok && r.land.nights>0) f.push('بالسيارة بدك تنام <b class="de">'+r.land.nights+'</b> '+(r.land.nights===1?'ليلة':'ليالي')+' بالطريق إذا التزمت بحد القيادة اليومي (٩ ساعات).');
  const wk = r.land.ok ? r.land.km : r.gc*TR_CIRC, wd = Math.round(wk/40);
  f.push('ولو مشيت على قدميك (٤٠ كم باليوم) '+(r.land.ok ? '' : '— لو كان في طريق — ')+'بتحتاج '+(wd>=60 ? 'حوالي <b class="de">'+Math.round(wd/30)+'</b> أشهر' : '<b class="de">'+trDays(Math.max(1,wd))+'</b>')+'.');
  h += '<div class="card tr-feel"><h3>حسّ الفرق</h3><ul>'+f.map(x=>'<li>'+x+'</li>').join('')+'</ul></div>';
  h += trRefsHtml();
  return h;
}
function trRefsHtml(){
  const a = (u,t)=>'<a href="'+u+'" target="_blank" rel="noopener noreferrer">'+t+'</a>';
  return '<details class="card tr-refs"><summary>كيف حسبنا؟ المراجع والافتراضات</summary><ul class="small">'+
    '<li><b>المسافة الجوية:</b> معادلة هافرساين بين العاصمتين (أو المدينة الرئيسية)، بنصف قطر أرضي ٦٣٧١ كم.</li>'+
    '<li><b>جوًا:</b> سرعة فعّالة ٦٥٠–٨٧٠ كم/س حسب طول الرحلة (الطائرات النفاثة تحلّق قرابة ماخ ٠٫٧٨–٠٫٨٥)، +٣٠ دقيقة للإقلاع والهبوط، و+٤٪ امتداد للمسار عن الخط المستقيم (متوسط الامتداد الأفقي في أجواء أوروبا يدور حول ٢٫٨٪ حسب أهداف '+a('https://www.eurocontrol.int/sites/default/files/2025-07/eurocontrol-ernip-airac-2502.pdf','EUROCONTROL')+'). فوق ١٢٬٥٠٠ كم نضيف توقفًا واحدًا (٢٫٥ ساعة).</li>'+
    '<li><b>برًا:</b> معامل تعرّج ١٫٢٥ (الطريق أطول من الخط المستقيم بنحو ربع؛ وسيط دراسة أوروبية حديثة '+a('https://link.springer.com/article/10.1007/s11067-026-09729-y','Springer')+'، وتتراوح القيم بين ١٫١٥ و١٫٧٦)، بمتوسط ٨٠ كم/س. الراحة حسب '+a('https://www.legislation.gov.uk/eur/2006/561/chapter/II/adopted','لائحة الاتحاد الأوروبي ٥٦١/٢٠٠٦')+': استراحة ٤٥ د بعد ٤٫٥ س قيادة، حد أقصى ٩ س قيادة يوميًا، وراحة ١١ ساعة. حدود خارج منطقة شنغن: +ساعة لكل حدود. عبّارة أو نفق: المانش (+ساعة)، مضيق جبل طارق (+٢ س)، تالين–هلسنكي (+٣ س). المسار يمر عبر العواصم المتجاورة.</li>'+
    '<li><b>بحرًا:</b> ٢١ عقدة لسفن الركاب (النطاق المعتاد ٢٠–٢٤)، ١٤ عقدة لسفن الحاويات (متوسط خدمة)؛ العقدة = ١٫٨٥٢ كم/س. عبور قناة السويس ≈ ١٤ ساعة وقناة بنما ≈ ١٠ ساعات. المسار شبكة ممرات بحرية مبسّطة عبر المضائق الرئيسية (جبل طارق، باب المندب، هرمز، ملقا، البوسفور…)؛ المسافات من ميناء لميناء بدون الوصول من العاصمة.</li>'+
    '<li><b>لا يحسب:</b> التأشيرات، العقوبات، إغلاق الحدود أو المجال الجوي، الطقس، الانتظار في المطارات والموانئ، وعدم وجود رحلات أو خطوط فعلية بين كل بلدين. هي تقديرات للإحساس بالفرق، وليست جدول سفر. للتخطيط الفعلي تحقّق من شركات الطيران والجهات الرسمية.</li>'+
    '</ul></details>';
}

/* ---------- ربط الوضع بالخريطة ---------- */
function trTip(c){
  if(WM.mode!=='travel' || !TR.a || c===TR.a || !WM_CAP[c]) return '';
  const layer = TR.layer==='none' ? 'air' : TR.layer;
  let t = TR.times && TR.layer!=='none' ? TR.times[c] : (layer==='air' ? trAir(TR.a, c).min : null);
  return ' <span class="tr-tp">· '+TR_NAME[layer]+' '+(t==null ? 'غير متاح' : trDur(t))+'</span>';
}
function trStart(){
  const svg = document.getElementById('wmSvg'), lg = document.querySelector('.wm-legend'); if(!svg) return;
  svg.classList.add('wm-travel');
  if(lg){ if(lg.dataset.o===undefined) lg.dataset.o = lg.innerHTML; lg.innerHTML = '<span><i class="lg-air"></i>جو</span><span><i class="lg-land"></i>بر</span><span><i class="lg-sea"></i>بحر</span>'; }
}
function trStop(){
  cancelAnimationFrame(TR.raf); TR.race = null;
  const svg = document.getElementById('wmSvg'), lg = document.querySelector('.wm-legend'); if(!svg) return;
  svg.classList.remove('wm-travel','wm-heat');
  document.querySelectorAll('#wmLand .wm-c').forEach(p=>{ p.style.fill = ''; p.classList.remove('wm-na','tA','tB'); });
  const g = document.getElementById('wmTrip'); if(g) g.innerHTML = '';
  if(lg && lg.dataset.o!==undefined) lg.innerHTML = lg.dataset.o;
}
function trBody(){
  const b = document.getElementById('wmBody'); if(!b) return;
  b.innerHTML = trHtml();
  trRender(true);
}

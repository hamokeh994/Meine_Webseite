/* ===== p33_sidebar.js ===== */
/* ================= القائمة الجانبية المنظّمة =================
   - بطاقة تقدّمك في الأعلى (المستوى، النسبة، الخطوة التالية).
   - بحث سريع داخل الأقسام.
   - مجموعات قابلة للطي: المجموعة التي أنت فيها مفتوحة، وما فتحته يبقى مفتوحًا (يُحفظ على هذا الجهاز فقط).
   - علامة ✓ على كل قسم أنجزته، وعدّاد «٢/٥» على كل مجموعة. */

const NAV_GROUP_IC = {
  'أين تعيش؟':'map', 'ابدأ من هنا':'compass', 'المهن والتأهيل':'cap', 'التقديم والمقابلة':'doc',
  'العمل والراتب':'search', 'اللغة والمصطلحات':'lang', 'الحياة في ألمانيا':'home', 'مراجع ومعلومات':'book'
};

/* ما يُعدّ «منجزًا» من كل قسم — الأقسام غير المذكورة معلوماتية بلا علامة */
function itemDone(id){
  const n = o => Object.keys(o||{}).filter(k=>o[k]).length;
  switch(id){
    case 'res_de': case 'res_eu': case 'res_outside': return S.status===id.replace('res_','');
    case 'onb': return !!S.onb.done;
    case 'assess': return !!S.assessDone;
    case 'dashboard': return !!S.assessDone;
    case 'berufe': return !!(S.bf && n(S.bf.saved));
    case 'cv': return !!S.cv.analysis || !!(S.cv.b && S.cv.b.name);
    case 'bewerbung': return !!(S.bw && S.bw.firma);
    case 'interview': return Object.keys(S.interview||{}).length>=3;
    case 'ivbank': return !!(S.iv && n(S.iv.pick));
    case 'tracker': return S.apps.length>=1;
    case 'glossary': return !!(S.gl && n(S.gl.known)>=10);
    case 'language': return !!(S.a.lang && S.a.lang.de && S.a.lang.de!=='unknown');
    case 'abroad': return !!(S.checks && S.checks.anabin);
    case 'roadmap': try{ return rmProgress().pct>=50; }catch(e){ return false; }
    default: return null;
  }
}

let NAVQ = '';
let NAVOPEN = (function(){ try{ return JSON.parse(localStorage.getItem('kn_navopen'))||{}; }catch(e){ return {}; } })();
function navSaveOpen(){ try{ localStorage.setItem('kn_navopen', JSON.stringify(NAVOPEN)); }catch(e){} }

function navGroups(){
  const g = [];
  NAV.forEach(n=>{
    let x = g.find(y=>y.name===n.grp);
    if(!x){ x = { name:n.grp, items:[] }; g.push(x); }
    x.items.push(n);
  });
  return g;
}
function navToggle(i){
  const g = navGroups()[i]; if(!g) return;
  const active = (NAV.find(n=>n.id===CURRENT)||{}).grp===g.name;
  const isOpen = (g.name in NAVOPEN) ? NAVOPEN[g.name] : active;
  NAVOPEN[g.name] = !isOpen; navSaveOpen();
  const el = document.getElementById('navList'); if(el) el.innerHTML = navListHtml();
}
function navFilter(v){ NAVQ = v; const el = document.getElementById('navList'); if(el) el.innerHTML = navListHtml(); }

function navListHtml(){
  const q = NAVQ.trim().toLowerCase();
  const activeGrp = (NAV.find(n=>n.id===CURRENT)||{}).grp;
  let h = '';
  let shown = 0;
  navGroups().forEach((g,i)=>{
    const items = q ? g.items.filter(n=>(n.ar+' '+n.id+' '+((typeof PLAIN!=='undefined'&&PLAIN[n.id])?PLAIN[n.id].join(' '):'')).toLowerCase().indexOf(q)>=0) : g.items;
    if(!items.length) return;
    shown += items.length;
    const open = q ? true : ((g.name in NAVOPEN) ? NAVOPEN[g.name] : g.name===activeGrp);
    const trk = g.items.filter(n=>itemDone(n.id)!==null), dn = trk.filter(n=>itemDone(n.id)).length;
    const cnt = trk.length ? (dn===trk.length ? '<span class="nvcnt full">✓</span>' : '<span class="nvcnt num">'+dn+'/'+trk.length+'</span>') : '<span class="nvcnt num">'+g.items.length+'</span>';
    h += '<div class="nvgrp'+(open?' open':'')+(g.name===activeGrp?' cur':'')+'">'+
      '<button class="nvh" aria-expanded="'+open+'" onclick="navToggle('+i+')">'+
        '<span class="nvgic">'+ic(NAV_GROUP_IC[g.name]||'grid',16)+'</span>'+
        '<span class="nvgt">'+esc(g.name)+'</span>'+cnt+'<span class="chev"></span></button>'+
      '<div class="nvbody">'+items.map(n=>{
        const d = itemDone(n.id);
        return '<button class="nvi'+(CURRENT===n.id?' on':'')+'" onclick="go(\''+n.id+'\')"'+(CURRENT===n.id?' aria-current="page"':'')+'>'+
          '<span class="nvic">'+ic(n.icon,15)+'</span><span class="nvt">'+esc(n.ar)+'</span>'+
          (d?'<span class="nvdone" title="أنجزت هذا القسم">'+ic('check',12,3)+'</span>':'')+'</button>';
      }).join('')+'</div></div>';
  });
  if(!shown) h = '<p class="small muted" style="padding:14px 8px">ما لقينا قسمًا بهالكلمة.</p>';
  return h;
}

function sidebarProgressHtml(){
  const p = progressInfo();
  return '<button class="sbcard" onclick="go(\'achievements\')" aria-label="إنجازاتي">'+
    miniRing(p.pct,52)+
    '<span class="sbinfo"><b>'+esc(p.level.t)+'</b>'+
    '<span class="sbsub"><span class="num">'+p.count+'</span> / <span class="num">'+p.total+'</span> إنجازًا'+
      (p.streak>=2?' · <span class="sbstreak">'+ic('bolt',11)+'<span class="num">'+p.streak+'</span> أيام</span>':'')+'</span></span>'+
    '<span class="chev sbchev"></span></button>'+
    (p.next?'<button class="sbnext" onclick="go(\''+p.next.go+'\')">'+ic('arrow',13)+'<span>التالي: '+esc(p.next.t)+'</span></button>':'');
}

function renderSidebar(){
  const el = document.getElementById('sidenav'); if(!el) return;
  const hadFocus = document.activeElement && document.activeElement.id==='navq';
  const list = document.getElementById('navList');
  const scroll = list ? list.scrollTop : 0;
  el.innerHTML = '<div class="sbtop">'+sidebarProgressHtml()+
    '<label class="sbsearch">'+ic('search',15)+'<input id="navq" type="search" autocomplete="off" placeholder="ابحث في الأقسام…" value="'+esc(NAVQ)+'" oninput="navFilter(this.value)" aria-label="ابحث في الأقسام"></label></div>'+
    '<nav id="navList" class="nvlist" aria-label="الأقسام">'+navListHtml()+'</nav>';
  const nl = document.getElementById('navList');
  if(nl){
    nl.scrollTop = scroll;
    const on = nl.querySelector('.nvi.on');
    if(on && !NAVQ){ const r = on.getBoundingClientRect(), b = nl.getBoundingClientRect(); if(r.top<b.top||r.bottom>b.bottom) on.scrollIntoView({block:'nearest'}); }
  }
  if(hadFocus){ const i = document.getElementById('navq'); if(i){ i.focus(); i.setSelectionRange(i.value.length,i.value.length); } }
}

function renderNav(){
  renderSidebar();
  const tb = document.getElementById('tabbar');
  if(tb) tb.innerHTML = TABS.map(t=>{ const on = t.on.indexOf(CURRENT)>=0;
    return '<button class="'+(on?'on':'')+'"'+(on?' aria-current="page"':'')+' onclick="'+t.act+'">'+ic(t.icon,22)+'<span>'+esc(t[typeof LANG==='string'?LANG:'ar']||t.ar)+'</span></button>'; }).join('');
}

/* «المزيد» على الجوال: نفس التجميع، بلا بطاقات مكرّرة */
function moreSheet(){
  const p = progressInfo();
  let h = '<h3 style="margin-bottom:12px">كل الأقسام</h3>'+
    '<button class="sbcard" style="margin-bottom:6px" onclick="closeSheet();go(\'achievements\')">'+miniRing(p.pct,52)+
    '<span class="sbinfo"><b>'+esc(p.level.t)+'</b><span class="sbsub"><span class="num">'+p.count+'</span> / <span class="num">'+p.total+'</span> إنجازًا</span></span><span class="chev sbchev"></span></button>';
  navGroups().forEach(g=>{
    h += '<div class="mgrp"><span class="mgic">'+ic(NAV_GROUP_IC[g.name]||'grid',14)+'</span>'+esc(g.name)+'</div><div class="grid c2">'+
      g.items.map(n=>'<button class="tile" onclick="closeSheet();go(\''+n.id+'\')"><span class="ic">'+ic(n.icon,18)+'</span><span><b>'+esc(n.ar)+'</b></span>'+
        (itemDone(n.id)?'<span class="nvdone" style="margin-inline-start:auto">'+ic('check',12,3)+'</span>':'')+'</button>').join('')+'</div>';
  });
  h += '<button class="btn ghost block" style="margin-top:14px" onclick="closeSheet()">إغلاق</button>';
  openSheet(h);
}

/* بطاقة التقدّم في الصفحة الرئيسية — قبل بطاقة «الخطوة التالية» */
(function(){
  const _home = SCREENS.home;
  SCREENS.home = function(a){
    const h = _home(a);
    const mark = '<div class="nba ';
    const i = h.indexOf(mark);
    return i<0 ? h : h.slice(0,i) + progressCard() + h.slice(i);
  };
})();

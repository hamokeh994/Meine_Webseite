/* ===== p52 · Guided home: one question at a time =====
   1) «وين عايش؟»  جوّا ألمانيا / برّا ألمانيا
   2) «بشو حابب أساعدك؟»  شغل / تدريب مهني / دراسة
   3) the goal page: only the options of that goal + the options of that situation.
   Everything else (sections, sidebar, journey card ...) is hidden — not deleted — so we can place it later.
   To bring the sidebar back: set SIDEBAR_VISIBLE = true. */
const SIDEBAR_VISIBLE = false;
const TABBAR_VISIBLE = false;   // bottom bar on phones (home / plan / search / more) — hidden: the guided flow + top bar are enough
(function(){ if(!TABBAR_VISIBLE){ const st=document.createElement('style'); st.textContent='.tabbar{display:none !important} :root{--nav-h:0px}'; document.head.appendChild(st); } })();
(function(){
  if(!SIDEBAR_VISIBLE){
    const st = document.createElement('style');
    st.textContent = '.sidenav{display:none !important} .colwrap{display:block !important}';
    document.head.appendChild(st);
  }
})();

const FLOW_GOALS = {
  work:  { ar:'شغل', icon:'search', sub:'البحث عن وظيفة', de:'Arbeit',
           opts:[['jobs','search','ابحث عن وظيفة','البحث الرسمي ومنصات الإعلانات'],
                 ['cv','doc','جهّز ملف التقديم — شغل','سيرة ذاتية ورسالة تقديم لوظيفة'],
                 ['interview','mic','أتدرّب على المقابلة','أسئلة وأجوبة وتمرين']] },
  aus:   { ar:'تدريب مهني', icon:'cap', sub:'Ausbildung', de:'Ausbildung',
           opts:[['ausbildung','search','ابحث عن تدريب مهني (Ausbildung)','شرح، المهن، أماكن التدريب'],
                 ['cv','doc','جهّز ملف التقديم — تدريب مهني','سيرة ذاتية ورسالة تقديم لمكان تدريب'],
                 ['interview','mic','أتدرّب على المقابلة','أسئلة وأجوبة وتمرين']] },
  study: { ar:'دراسة', icon:'cap', sub:'دراسة جامعية', de:'Studium',
           opts:[['studium','search','ابحث عن دراسة جامعية','جامعات، تخصصات، ANABIN و ZAB'],
                 ['cv','doc','جهّز ملف التقديم — دراسة','سيرة ذاتية ورسالة تحفيزية للجامعة']] }
};
const FLOW_IN  = [['permits','shield','الإقامة والأوراق','أنواع الإقامة ودليل المقيمين بألمانيا'],['arrival','home','بعد الوصول: التسجيل والسكن','Anmeldung، بنك، تأمين صحي، سكن']];
const FLOW_OUT = [['abroad','globe','طريقك إلى ألمانيا','8 خطوات من القرار إلى الوصول'],['visa','shield','أنواع التأشيرات','شروط كل تأشيرة وروابطها الرسمية'],['@papers','doc','جهّز أوراق الفيزا','قائمة أوراقك مع شريط التقدّم']];

function flowLoc(){ return S.status==='de' ? 'in' : (S.status ? 'out' : null); }
function flowSetLoc(v){ S.status = v==='in' ? 'de' : 'outside'; save(); rerender(); }
function flowChangeLoc(){ S.status = null; save(); rerender(); }
function flowOpen(id){
  if(id==='@papers'){ go('abroad'); setTimeout(function(){ const e=document.getElementById('pclBox'); if(e) e.scrollIntoView({behavior:'smooth',block:'start'}); },150); return; }
  go(id);
}
function flowGoal(g){ S.flow = { goal:g }; save(); go('flow', g); }

function flowTile(o){
  return '<button class="tasktile flowtile" onclick="flowOpen(\''+o[0]+'\')"><span class="tic">'+ic(o[1],26)+'</span><b>'+esc(o[2])+'</b><span class="small muted">'+esc(o[3])+'</span></button>';
}
SCREENS.home = function(){
  const loc = flowLoc();
  let h = '<div class="wrap flowwrap">';
  if(!loc){
    h += '<div class="flowq"><span class="flowstep">1</span><h1>وين عايش حاليًا؟</h1><p class="muted">نحدّد لك الخيارات الصحيحة حسب مكانك.</p></div>'+
      '<div class="flowbtns two">'+
        '<button class="flowbig" onclick="flowSetLoc(\'in\')"><span class="fic">'+ic('home',34)+'</span><b>جوّا ألمانيا</b><span class="small muted">أعيش في ألمانيا الآن</span></button>'+
        '<button class="flowbig" onclick="flowSetLoc(\'out\')"><span class="fic">'+ic('globe',34)+'</span><b>برّا ألمانيا</b><span class="small muted">أعيش خارج ألمانيا</span></button>'+
      '</div>';
  } else {
    h += '<div class="flowloc"><span>'+ic(loc==='in'?'home':'globe',16)+' أنت <b>'+(loc==='in'?'جوّا':'برّا')+' ألمانيا</b></span><button class="linkbtn" onclick="flowChangeLoc()">غيّر</button></div>'+
      '<div class="flowq"><span class="flowstep">2</span><h1>بشو حابب أساعدك؟</h1><p class="muted">اختر هدفك وبنفتح لك الخيارات المناسبة.</p></div>'+
      '<div class="flowbtns three">'+Object.keys(FLOW_GOALS).map(k=>{ const g=FLOW_GOALS[k];
        return '<button class="flowbig" onclick="flowGoal(\''+k+'\')"><span class="fic">'+ic(g.icon,34)+'</span><b>'+esc(g.ar)+'</b><span class="small muted">'+esc(g.sub)+'</span></button>'; }).join('')+'</div>';
  }
  return h + '</div>';
};
SCREENS.flow = function(g){
  const goal = FLOW_GOALS[g] || FLOW_GOALS[(S.flow||{}).goal] || FLOW_GOALS.work;
  const loc = flowLoc() || 'in';
  let h = pageHead(goal.ar, goal.sub, goal.de);
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  h += '<div><h2 style="margin-bottom:16px">ماذا تريد أن تفعل؟</h2><div class="taskgrid">'+goal.opts.map(flowTile).join('')+'</div></div>';
  h += '<div><h2 style="margin-bottom:16px">'+(loc==='in'?'خاص بمن يعيش في ألمانيا':'خاص بمن يعيش خارج ألمانيا')+'</h2><div class="taskgrid">'+(loc==='in'?FLOW_IN:FLOW_OUT).map(flowTile).join('')+'</div></div>';
  h += '<div class="row"><button class="btn ghost" onclick="go(\'home\')">'+ic('home',16)+' غيّر هدفي أو وضعي</button></div>';
  return h + '</div>';
};

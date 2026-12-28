/* ميزانية البيت: البيانات بـ localStorage على الجهاز، سجل لكل سنة. المشاركة الاختيارية بـ sync.js (مشفّرة).
   ممنوع نحط أرقام حقيقية بهالملف: الموقع عام. الأرقام بتجي من ملف نسخة احتياطية. */
(()=>{
const KEY=y=>'hausbudget-'+y,EMPTY=()=>({set:null,items:[],months:{},goals:[],yearly:[]});
/* D: كل السنوات المحفوظة، S: السنة المفتوحة Y */
const D={};let Y=2027,S=EMPTY();
/* صندوق الطوارئ: كم شهر أساسيات لازم يغطي، وبكم شهر بدنا نعبيه */
const DEF={fmon:3,fin:12};
const $=i=>document.getElementById(i),T=[['أساسيات','a',50],['رغبات وتبرعات','b',30],['توفير','c',20]],cls=t=>(T.find(x=>x[0]===t)||T[0])[1];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
/* العملة: الرمز وطريقة كتابة الأرقام بس، المبالغ ما بتتحول */
const CUR={EUR:['يورو','€','de-DE'],USD:['دولار أمريكي','$','en-US'],SEK:['كرون سويدي','kr','sv-SE'],SYP:['ليرة سورية','ل.س','en-US']},cur=()=>CUR[S.set?.cur]||CUR.EUR,sym=()=>cur()[1];
const NF={},nf=(d,g)=>({format:v=>{const l=cur()[2];return(NF[l+d+g]||=new Intl.NumberFormat(l,{maximumFractionDigits:d,useGrouping:g})).format(v)}}),f0=nf(0,true),f1=nf(1,true),f2=nf(2,false);
const R=(a,b)=>b>0?a/b:0;
/* المبلغ مع الرمز. الليرة: الرقم أول وبعده الرمز متل الكتابة العربية */
const amt=(v,f=f0)=>{const n=f.format(f===f0?Math.round(v)||0:v);return sym()==='ل.س'?`\u2067\u2066${n}\u2069 ل.س\u2069`:`${n} ${sym()}`};
const big=v=>{const t=amt(v);return`<div class="big n" style="--n:${t.replace(/[\u2066-\u2069]/g,'').length}">${t}</div>`};
const E=v=>`<span class="n">${amt(v)}</span>`,pc=v=>(Math.round(v*100)||0)+'%',P=v=>`<span class="n">${pc(v)}</span>`,V=v=>v==null||v===''?'':f2.format(v);
const ui={v:'year',m:1,add:null};
const nowK=()=>{const n=new Date;return(n.getFullYear()-Y)*12+n.getMonth()+1};
/* أول ما يبلش شهر جديد منفتح دغري عليه، إذا سنته موجودة */
let seen=0;const toNow=()=>{const n=new Date,y=n.getFullYear(),a=y*12+n.getMonth();if(a===seen)return;seen=a;if(D[y]){Y=y;S=D[y];ui.v='month';ui.m=n.getMonth()+1;ui.add=null}};
const years=()=>Object.keys(D).map(Number).sort((a,b)=>a-b);
const openYear=y=>{Y=y;S=D[y];const k=nowK();ui.m=k>=1&&k<=12?k:1;ui.add=null};
let undo=null,tm;
/* الفاصلة والنقطة: إذا التنين موجودين، الأخيرة هي الكسر. وحدة لحالها مع 3 أرقام وراها: حسب العملة */
const num=s=>{s=s.trim().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g,',').replace(/ل\.س|kr|[€$\s٬\u200e\u200f]/gi,'');if(!s)return null;
const c=s.lastIndexOf(','),p=s.lastIndexOf('.'),g=cur()[2]==='en-US'?',':'.',only=c<0?'.':',';let d;
if(c>=0&&p>=0)d=c>p?',':'.';else d=s.split(only).length>2||(only===g&&/^\d{1,3}[.,]\d{3}$/.test(s))?'':only;
if(d!==','&&c>=0&&!/^\d{1,3}(,\d{3})+(\.|$)/.test(s)||d!=='.'&&p>=0&&!/^\d{1,3}(\.\d{3})+(,|$)/.test(s))return NaN;
s=s.replace(/[.,]/g,(m,i)=>m===d&&i===Math.max(c,p)?'.':'');const n=Number(s);return isFinite(n)&&n>=0?n:NaN};
const st=t=>{$('st').textContent=t},cp=o=>JSON.parse(JSON.stringify(o||{}));

/* ---------- التخزين ---------- */
const keep=y=>{try{localStorage.setItem(KEY(y),JSON.stringify(D[y]));return true}catch(e){st('ما انحفظ، ذاكرة المتصفح مسكّرة أو مليانة');return false}};
const save=()=>{D[Y]=S;if(keep(Y)){st('محفوظ');Sync.touch()}};
const pick=()=>{if(!D[Y])Y=years().pop()||Math.max(2027,new Date().getFullYear());S=D[Y]||EMPTY()};
const setAll=ys=>{for(const y of years())if(!ys[y]){delete D[y];localStorage.removeItem(KEY(y))}for(const y in ys){D[y]=ys[y];keep(y)}pick()};
/* تنظيف أي بيانات جاية من ملف أو من التخزين. بيرجع null إذا مو ميزانية */
const clean=o=>{
if(!o||typeof o!=='object'||!o.set||typeof o.set!=='object'||!Array.isArray(o.items))return null;
const n=v=>typeof v==='number'&&isFinite(v)&&v>=0?v:null,t=v=>typeof v==='string'?v.slice(0,200):'',ok=/^[\w-]{1,40}$/,D=/^\d{4}-\d{2}-\d{2}$/;
const list=(a,f)=>{const ids=new Set;return(Array.isArray(a)?a:[]).filter(x=>x&&typeof x.id==='string'&&ok.test(x.id)&&!ids.has(x.id)&&ids.add(x.id)).map(x=>({id:x.id,name:t(x.name),order:n(x.order)??0,...f(x)})).sort((a,b)=>a.order-b.order)};
const nums=x=>Object.fromEntries(Object.entries(x&&typeof x==='object'?x:{}).filter(([k,v])=>ok.test(k)&&n(v)!=null));
const mk=v=>Number.isInteger(v)&&v>=1&&v<=12?v:1,months={};for(let k=1;k<=12;k++){const m=o.months&&o.months['m'+k];if(m)months['m'+k]={actual:nums(m.actual),income:nums(m.income),part:Object.fromEntries(Object.keys(m.part&&typeof m.part==='object'?m.part:{}).filter(i=>ok.test(i)).map(i=>[i,true]))}}
return{set:{me:n(o.set.me)??0,wife:n(o.set.wife)??0,fund:n(o.set.fund)??0,cur:CUR[o.set.cur]?o.set.cur:'EUR',n1:t(o.set.n1),n2:t(o.set.n2),fmon:n(o.set.fmon)||DEF.fmon,fin:n(o.set.fin)||DEF.fin},
items:list(o.items,x=>({de:t(x.de),type:T.some(y=>y[0]===x.type)?x.type:T[0][0],amount:n(x.amount)??0})),
yearly:list(o.yearly,x=>({type:T.some(y=>y[0]===x.type)?x.type:T[0][0],amount:n(x.amount)??0,month:mk(x.month),from:mk(x.from),have:n(x.have)??0})),
goals:list(o.goals,x=>({target:n(x.target),start:n(x.start)??0,date:D.test(x.date)?x.date:'',log:(Array.isArray(x.log)?x.log:[]).filter(l=>l&&D.test(l.d)&&n(l.v)!=null).map((l,j)=>({i:ok.test(l.i)?l.i:'o'+j,d:l.d,v:l.v}))})),months}};
const cleanYears=src=>{const out={};for(const y in src&&typeof src==='object'?src:{})if(/^20\d\d$/.test(y)){const c=clean(src[y]);if(c)out[y]=c}return Object.keys(out).length?out:null};
const load=()=>{for(const y of years())delete D[y];for(const k of Object.keys(localStorage)){const m=/^hausbudget-(20\d\d)$/.exec(k);if(m)try{const c=clean(JSON.parse(localStorage.getItem(k)));if(c)D[m[1]]=c}catch(e){}}pick();return!!S.set};
/* خطة السنة الجاية: نفس البنود، الأهداف اللي ما خلصت مع اللي انجمع إلها، والسنوي مع اللي تخبّى بعد آخر دفعة */
const carry=()=>({set:cp(S.set),items:cp(S.items),months:{},yearly:S.yearly.map(y=>{let have=0;for(let k=1;k<=12;k++)if(k>y.month)have+=yAt(y,k);return{...y,from:1,have:Math.min(y.amount,Math.round(have*100)/100)}}),
goals:S.goals.map(g=>[g,goal(g).have]).filter(([g,h])=>!(g.target>0&&h>=g.target)).map(([g,h])=>({...cp(g),start:Math.round(h*100)/100,log:[]}))});
const fresh=()=>({set:{me:0,wife:0,fund:0,...DEF},months:{},goals:[],yearly:[],items:[['الإيجار','Miete',0],['الكهربا','Strom',0],['المي','Wasser',0],['الأكل','Essen',0],['إنترنت وموبايل','Internet und Handy',0],['المواصلات','Mobilität',0],['التأمينات','Versicherungen',0],['مصروف الجيب','Taschengeld',1],['السفر','Urlaub',1],['التبرعات','Spenden',1],['استثمار','Sparen und ETF',2]].map(([name,de,t],i)=>({id:'i'+(i+1),name,de,type:T[t][0],amount:0,order:i+1}))});
const today=()=>{const n=new Date;return[n.getFullYear(),String(n.getMonth()+1).padStart(2,'0'),String(n.getDate()).padStart(2,'0')].join('-')};
/* آخر نسخة احتياطية. أول استعمال بينحسب كبداية العد */
const BK='hausbudget-2027-backup',bkGet=()=>{try{return JSON.parse(localStorage.getItem(BK))}catch(e){return null}},bkSet=done=>{try{localStorage.setItem(BK,JSON.stringify({at:Date.now(),done}))}catch(e){}};
const remind=()=>{const b=bkGet();if(!b||!(b.at>0)){bkSet(false);return''}const n=Math.floor((Date.now()-b.at)/864e5);return n<30?'':`<div class="note"><span>${b.done?`آخر نسخة احتياطية من <span class="n">${n}</span> يوم.`:'صار أكتر من شهر وما حفظت نسخة احتياطية.'}</span><button data-do="export">احفظ نسخة</button></div>`};
const yearEnd=()=>nowK()>=12&&!D[Y+1]?`<div class="note"><span>سنة ${Y} عم تخلص. انقل خطتك لـ ${Y+1}.</span><button data-do="carry">انقلها</button></div>`:'';
/* على الموبايل منفتح نافذة المشاركة، وغير هيك تنزيل عادي. false: المستخدم سكّرها */
const give=async f=>{
if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return true}catch(e){if(e.name==='AbortError')return false}}
const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);return true};
const exportFile=async()=>{
if(await give(new File([JSON.stringify({app:'hausbudget',version:2,years:D},null,1)],`budget-${today()}.json`,{type:'application/json'}))){bkSet(true);draw()}};
const swap=(ys,msg)=>{const old=cp(D),had=!!S.set,y=Y;setAll({...D,...ys});if(!ys[Y])openYear(+Object.keys(ys)[0]);Sync.touch();draw();if(had)toast(msg,()=>{setAll(old);openYear(y);Sync.touch()})};

/* ---------- الحساب ---------- */
const mon=k=>S.months['m'+k]||{};
/* الأهداف بتنحسب مع الأساسيات. الشهر اللي راح: اللي انحط فعلاً. من هالشهر للموعد: القسط اللازم */
const ym=d=>{const[y,m]=d.split('-').map(Number);return y*12+m-1};
const goal=g=>{const n=new Date,c=Math.max(n.getFullYear()*12+n.getMonth(),Y*12),log=g.log||[],sum=f=>log.reduce((s,l)=>s+(f(ym(l.d))?l.v:0),0);
const have=(g.start||0)+sum(()=>true),on=g.target>0&&!!g.date,N=on?Math.max(1,ym(g.date)-c+1):0,due=on?Math.max(0,g.target-(g.start||0)-sum(i=>i<c)):0,need=on?due/N:0,cur=Math.max(need,sum(i=>i===c)),next=N>1?Math.max(0,due-cur)/(N-1):0;
return{g,have,on,need,dep:k=>sum(i=>i===Y*12+k-1),at:k=>{const i=Y*12+k-1;return i<c?sum(j=>j===i):i===c?cur:i<c+N?next:0}}};
/* مصروف بيجي مرة بالسنة: من شهر تسجيله (from) لموعده بنقسمه عالأشهر الباقية، وبعد الدفع منخبي للسنة الجاية */
const yAt=(y,k)=>{const{amount:a,month:m,from:f,have:h}=y;return k<f?0:f>m?a/(13-f+m):k<=m?Math.max(0,a-(h||0))/(m-f+1):a/12};
/* العكس: المبلغ بالسنة اللي بيعطي حصة v بشهر k */
const yFull=(y,k,v)=>Math.round((y.from>y.month?v*(13-y.from+y.month):k<=y.month?v*(y.month-y.from+1)+(v>0?y.have||0:0):v*12)*100)/100;
const yearlyAt=(k,q)=>S.yearly.reduce((s,y)=>s+(!q||cls(y.type)===q?yAt(y,k):0),0),curK=()=>Math.min(12,Math.max(1,nowK()));
const goalsAt=k=>S.goals.reduce((s,g)=>s+goal(g).at(k),0),goalsNeed=()=>S.goals.reduce((s,g)=>s+goal(g).need,0);
const planSum=()=>{const s=S.set,t={a:0,b:0,c:0};S.items.forEach(i=>t[cls(i.type)]+=i.amount);const base=t.a+S.yearly.reduce((s,y)=>s+(cls(y.type)==='a'?y.amount/12:0),0),g=goalsNeed();t.a+=g;for(const q in t)t[q]+=yearlyAt(curK(),q);const inc=s.me+s.wife;return{t,base,g,inc,left:inc-t.a-t.b-t.c}};
/* اللي انزاد بـ + مصروف لسا ماشي: لحد ما يخلص الشهر منحسب مبلغ الخطة على الأقل */
const spent=(k,q)=>{const m=mon(k),v=(m.actual||{})[q.id];return v==null?q.amount:m.part?.[q.id]&&k>=nowK()?Math.max(v,q.amount):v};
const calc=k=>{const m=mon(k),x=m.actual||{},i=m.income||{},s=S.set;const inc=(i.me??s.me)+(i.wife??s.wife)+(i.extra??0),t={a:0,b:0,c:0};for(const q of S.items)t[cls(q.type)]+=spent(k,q);const g=goalsAt(k);t.a+=g;for(const q in t)t[q]+=yearlyAt(k,q);const out=t.a+t.b+t.c;return{inc,out,left:inc-out,t,g,rec:Object.keys(x).length+Object.keys(i).length}};
const year=()=>{const ms=[];for(let k=1;k<=12;k++)ms.push(calc(k));const z=f=>ms.reduce((q,m)=>q+f(m),0);return{ms,inc:z(m=>m.inc),out:z(m=>m.out),left:z(m=>m.left),g:z(m=>m.g),t:{a:z(m=>m.t.a),b:z(m=>m.t.b),c:z(m=>m.t.c)}}};

/* بيانات السنة المفتوحة لملفات Excel و PDF (export.js) */
const report=()=>{const M=[...Array(12)].map((_,i)=>i+1),K=curK(),s=S.set,p=planSum(),q0=(o,n)=>o.name||n,inc=(id,name,plan)=>({name,plan,m:M.map(k=>mon(k).income?.[id]??null)}),dt=d=>d?d.split('-').reverse().join('.'):'',G=S.goals.map(goal);
return{y:Y,sym:sym(),cur:cur()[0],date:dt(today()),types:T,months:M,money:v=>amt(v),total:{inc:p.inc,t:p.t,left:p.left},year:M.map(k=>{const c=calc(k);return[c.inc,c.t.a,c.t.b,c.t.c,c.left]}),
inc:[inc('me',s.n1?'راتب '+s.n1:'راتبي الصافي',s.me),inc('wife',s.n2?'راتب '+s.n2:'راتب زوجتي',s.wife),inc('extra','دخل إضافي',0)],
rows:[...S.items.map(i=>({name:q0(i,'بند'),q:cls(i.type),plan:i.amount,m:M.map(k=>{const v=spent(k,i);return v===i.amount?null:v})})),...S.yearly.map(o=>({name:q0(o,'مصروف سنوي'),q:cls(o.type),plan:yAt(o,K),m:M.map(k=>yAt(o,k))})),...G.filter(o=>o.need>0||M.some(k=>o.at(k)>0)).map(o=>({name:'هدف: '+q0(o.g,'بدون اسم'),q:'a',plan:o.need,m:M.map(k=>o.at(k))}))],
goals:G.map(o=>({name:q0(o.g,'هدف بدون اسم'),target:o.g.target||0,have:o.have,need:o.need,date:dt(o.g.date)})),yearly:S.yearly.map(o=>({name:q0(o,'مصروف سنوي'),amount:o.amount,month:o.month}))}};
const download=async(t,b)=>{b.disabled=true;let f=null;try{const pdf=t==='pdf';f=new File([await BudgetExport[t](report())],`budget-${Y}.${t}`,{type:pdf?'application/pdf':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}catch(e){toast('ما زبط الملف، جرّب مرة تانية')}b.disabled=false;if(f)await give(f)};
/* ---------- الرسم ---------- */
const ring=(t,g,left,mid,sub)=>{const p=[['g',g],['a',t.a-g],['b',t.b],['c',t.c],['d',Math.max(0,left)]],sum=p.reduce((q,x)=>q+x[1],0)||1,L=2*Math.PI*50,h={g:'#cbb0e6',a:'#8fc3c6',b:'#e88a6d',c:'#e6b95e',d:'#a9cf98'};let o=0;return`<svg viewBox="0 0 130 130" width="150" height="150" role="img" aria-label="توزيع الدخل"><circle cx="65" cy="65" r="50" fill="none" stroke="#ffffff22" stroke-width="20"/>${p.map(([c,v])=>{const l=v/sum*L,r=`<circle cx="65" cy="65" r="50" fill="none" stroke="${h[c]}" stroke-width="20" stroke-dasharray="${Math.max(0,l-1.5)} ${L}" stroke-dashoffset="${-o}" transform="rotate(-90 65 65)"/>`;o+=l;return r}).join('')}<text x="65" y="66" text-anchor="middle" fill="#fff" font-size="21" font-weight="900" direction="ltr">${mid}</text><text x="65" y="82" text-anchor="middle" fill="#fff" font-size="11">${sub}</text></svg>`};
const key=(t,g,left,inc)=>`<div class="key">${[...(g>0?[['أهداف','g',g]]:[]),...T.map(x=>[x[0],x[1],t[x[1]]-(x[1]==='a'?g:0)]),['الباقي','d',left]].map(([n,c,v])=>`<span><i class="${c}"></i>${n} ${E(v)} ${P(R(v,inc))}</span>`).join('')}</div>`;
const rule=(t,g0,left,inc)=>`<div class="card" id="rule"><h2>مقارنة بقاعدة 50 / 30 / 20</h2><div class="bars">${T.map(([n,c,g])=>{const v=R(c==='c'?t.c+left:t[c],inc);return`<div><span>${c==='c'?'توفير مع الباقي':c==='a'&&g0>0?'أساسيات مع الأهداف':n}</span><span class="tr"><i class="${c}" style="width:${Math.max(0,Math.min(100,v*100))}%"></i></span><b>${P(v)}</b></div><p class="mut" style="margin-top:-8px">الهدف ${P(g/100)}</p>`}).join('')}</div></div>`;
const N1=v=>`<span class="n">${f1.format(v)}</span>`;
const fundLow=()=>{const s=S.set;return s.fund<planSum().base*s.fmon-.5};
const fund=()=>{const s=S.set,{base,left}=planSum(),want=base*s.fmon,miss=want-s.fund,per=miss/s.fin,p=Math.min(1,R(s.fund,want));let t;
if(!base)t='عبّي أساسياتك بالخطة لنحسبلك شقد لازم يكون بالصندوق.';
else if(!fundLow())t=`<b class="good">صندوقك كافي.</b> معك ${E(s.fund)}، وبيغطي أساسيات ${N1(s.fund/base)} شهر.`;
else t=`<b class="bad">الصندوق قليل.</b> معك ${E(s.fund)} من ${E(want)}، وناقصك ${E(miss)}.<br>لازم تصمد <b style="font-size:22px">${E(per)}</b> كل شهر لتعبيه خلال ${N1(s.fin)} شهر.<br>${left>=per?`الباقي بخطتك ${E(left)} بالشهر، يعني بيكفي.`:left>0?`بس الباقي بخطتك ${E(left)} بالشهر. إذا حطيته كله بيتعبى خلال ${N1(Math.ceil(miss/left))} شهر. ولتوصل أسرع، وفّر ${E(per-left)} زيادة من الرغبات.`:`بس ما في باقي بخطتك. لازم توفّر ${E(per-left)} بالشهر من بنود تانية.`}`;
return`<section class="card"><h2>صندوق الطوارئ</h2>${base?`<div class="gb" style="margin:12px 0"><i class="${p>=1?'d':'b'}" style="width:${p*100}%"></i></div>`:''}<p>${t}</p></section>`};
const goalName=g=>esc(g.name||'هدف بدون اسم');
/* مربع الأهداف بأول الأساسيات. amt: قديش بينحسب للهدف، note: سطر إضافي */
const goalBox=(amt,note)=>{const L=S.goals.map(goal).filter(o=>amt(o)>0);if(!L.length)return'';return`<div class="gs"><div class="gt"><h3><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/></svg>أهدافك</h3><b>${E(L.reduce((s,o)=>s+amt(o),0))}</b></div>${L.map(o=>{const p=R(o.have,o.g.target);return`<div class="go"><b>${goalName(o.g)}</b><b class="ga">${E(amt(o))}</b><span class="tr"><i class="g" style="width:${Math.min(100,p*100)}%"></i></span><small>معك ${E(o.have)}${o.g.target>0?` من ${E(o.g.target)}`:''}${o.g.date?`، الموعد <span class="n">${esc(o.g.date.split('-').reverse().join('.'))}</span>`:''}${note(o)}</small></div>`}).join('')}<button class="btn" data-v="goals">سجّل مبلغ لهدف</button></div>`};
/* شو انسجل فعلاً بالشهر، مقابل الخطة */
const flow=k=>{const m=mon(k),s=S.set,add=o=>Object.values(o).reduce((a,b)=>a+b,0),G=S.goals.map(goal),ids=new Set(S.items.map(i=>i.id)),inn=add(m.income||{}),ip=s.me+s.wife,out=Object.entries(m.actual||{}).reduce((a,[i,v])=>a+(ids.has(i)?v:0),0)+G.reduce((a,o)=>a+o.dep(k),0),op=S.items.reduce((a,i)=>a+i.amount,0)+goalsAt(k)+yearlyAt(k);
const l=(n,c,v,p)=>`<div class="fl"><b>${n} ${E(v)}</b><span class="mut">من ${E(p)} بالخطة</span><span class="tr"><i class="${c}" style="width:${Math.min(100,R(v,p)*100)}%"></i></span></div>`;
return`<section class="card flow"><h2>شو انسجل بشهر ${k}</h2>${l('دخل','d',inn,ip)}${l('طلع',out>op+.5?'b':'a',out,op)}</section>`};
const yearCard=()=>{const nx=Y+1,ex=D[nx],used=ex&&Object.values(ex.months).some(m=>Object.keys(m.actual||{}).length+Object.keys(m.income||{}).length),L=years().filter(y=>y!==Y);
return`<section class="card"><h2>السنوات</h2><p>${used?`سنة ${nx} بلشت وفيها أرقام، فما بتنبدل من هون.`:`بتنسخ خطتك لسنة ${nx}: الدخل والبنود والمصاريف السنوية، والأهداف اللي ما خلصت مع اللي جمعته. أرقام ${Y} بتضل محفوظة.`}</p><div class="row">${used?'':`<button class="btn" data-do="carry">${ex?`حدّث خطة ${nx} من ${Y}`:`انقل الخطة لسنة ${nx}`}</button>`}${L.map(y=>`<button class="btn ghost" data-do="open" data-y="${y}">افتح ${y}</button>`).join('')}</div></section>`};
const joinBox=()=>`<label for="jc" class="mut">عندك كود من شخص تاني؟</label><div class="add"><input id="jc" autocomplete="off" autocapitalize="characters" spellcheck="false" dir="ltr" placeholder="XXXX-XXXX-…"><button class="btn ghost" data-do="join">ادخل</button></div>`;
const shareCard=()=>{if(!Sync.on)return'';if(!Sync.linked)return`<section class="card share"><h2>خطة مشتركة</h2><p>${Sync.state==='gone'?'<b class="bad">الخطة المشتركة انمسحت من الإنترنت.</b> أرقامك ضلت على هالجهاز.<br>':''}إنت وشخص تاني على نفس الخطة: أي رقم بيسجله واحد بيشوفه التاني. الأرقام بتتشفّر على جهازك قبل ما تطلع عالإنترنت.</p><div class="row"><button class="btn" data-do="share">اعمل خطة مشتركة</button></div>${joinBox()}</section>`;
return`<section class="card share"><h2>خطة مشتركة</h2><p>${Sync.state==='off'?'<b class="bad">ما في اتصال هلق.</b> تعديلاتك محفوظة، وبتنبعت لما يرجع.':Sync.state==='ok'?'<b class="good">شغالة.</b> التعديلات بتوصل للتاني خلال ثواني.':'عم يتصل…'}</p><p>ابعت هالكود للشخص التاني بس. اللي معه الكود بيشوف الخطة وبيعدلها.</p><p class="code" dir="ltr">${Sync.code}</p><div class="row"><button class="btn" data-do="copy">انسخ الكود</button></div>
<div class="f3"><label for="s-n1">اسم صاحب الراتب الأول<input id="s-n1" data-s="set:n1" value="${esc(S.set.n1)}" autocomplete="off"></label><label for="s-n2">اسم صاحب الراتب التاني<input id="s-n2" data-s="set:n2" value="${esc(S.set.n2)}" autocomplete="off"></label></div><div class="row"><button class="btn ghost" data-do="leave">وقف المشاركة على هالجهاز</button><button class="btn ghost" data-do="wipe">امسحها من الإنترنت</button></div></section>`};
const yName=y=>esc(y.name||'مصروف سنوي');
const yRows=(k,q)=>S.yearly.filter(y=>cls(y.type)===q&&yAt(y,k)>0).map(y=>`<div class="it"><div><b>${yName(y)}</b><small>${y.month===k&&k>=y.from?`<b class="bad">موعده هالشهر: ${E(y.amount)}</b>، ادفعه من اللي خبيته`:`سنوي ${E(y.amount)}، موعده شهر ${y.month}`}</small></div><b>خبّي ${E(yAt(y,k))}</b></div>`).join('');
/* الفاتورة السنوية كبند عادي بالخطة. المبلغ هون حصة الشهر، وتعديله بيغير مبلغ السنة */
const yPlan=q=>S.yearly.filter(y=>cls(y.type)===q&&(y.name||y.amount>0)).map(y=>{const id=esc(y.id);return`<div class="pl"><input id="yp-${id}" data-s="yearly:${id}:name" value="${esc(y.name)}" aria-label="اسم البند" placeholder="مصروف سنوي"><input class="m" inputmode="decimal" id="yq-${id}" data-s="yearly:${id}:share" value="${V(Math.round(yAt(y,curK())*100)/100)}" aria-label="المبلغ بالشهر"><select id="yt-${id}" data-s="yearly:${id}:type" aria-label="النوع">${T.map(x=>`<option${x[0]===y.type?' selected':''}>${x[0]}</option>`).join('')}</select><button class="x" data-do="dely" data-id="${id}" aria-label="احذف المصروف السنوي">×</button></div>`}).join('');
/* ملخص شهر: بيطلع لما يخلص الشهر أو بآخر 3 أيام منه */
const summary=k=>{const c=calc(k);if(!c.rec)return'';const w=S.items.filter(q=>cls(q.type)!=='c').map(q=>[q.name,spent(k,q)-q.amount]).sort((a,b)=>b[1]-a[1])[0];
return`<section class="card sum"><h2>ملخص شهر ${k}</h2><p>${c.left>=0?`<b class="good">وفرت ${E(c.left)}</b> فوق التوفير والأهداف اللي بخطتك.`:`<b class="bad">صرفت ${E(-c.left)} أكتر من دخلك.</b>`}</p><p>${w&&w[1]>=.5?`أكتر بند تجاوزته: <b>${esc(w[0]||'بند بدون اسم')}</b> بـ <b class="bad">${E(w[1])}</b>.`:'وما تجاوزت ولا بند.'}</p></section>`};
const sumFor=k=>{const n=nowK(),d=new Date,last=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();return k<n||(k===n&&d.getDate()>last-3)?summary(k):k===n&&k>1&&d.getDate()<=7?summary(k-1):''};
const H={
hello(){return[`<div class="big" style="font-size:clamp(34px,9vw,54px)">أهلا فيك</div><p style="margin-top:8px">ميزانية بيتك لكل السنة: خطة، مصروف فعلي، وأهداف توفير.</p>`,
`<section class="card"><h2>كيف بدك تبلش؟</h2><p>إذا عندك ملف نسخة احتياطية، استورده وبترجع كل أرقامك. وإذا لأ، ابدأ بخطة جاهزة وعبّي أرقامك.</p><div class="row"><button class="btn" data-do="import">استورد نسخة</button><button class="btn ghost" data-do="fresh">ابدأ من جديد</button></div>${Sync.on?`<div class="share" style="margin-top:14px">${joinBox()}</div>`:''}<p class="mut" style="margin-top:14px">أرقامك بتضل على هالجهاز بس${Sync.on?'، إلا إذا عملت خطة مشتركة':'، وما بتنبعت لحدا'}.</p></section>`]},
year(){const y=year(),mx=Math.max(...y.ms.map(m=>Math.max(m.inc,m.out)),1),tot=S.items.map(q=>[q.name,cls(q.type),y.ms.reduce((s,_,i)=>s+spent(i+1,q),0)]).concat(S.goals.map(g=>{const o=goal(g);return['هدف: '+(g.name||'بدون اسم'),'g',y.ms.reduce((s,_,i)=>s+o.at(i+1),0)]}).filter(x=>x[2]>0),S.yearly.map(q=>[q.name||'مصروف سنوي',cls(q.type),y.ms.reduce((s,_,i)=>s+yAt(q,i+1),0)])).sort((a,b)=>b[2]-a[2]),tp=tot[0]?.[2]||1;let acc=S.set.fund;const cum=y.ms.map(m=>acc+=m.left+m.t.c+m.g),cx=Math.max(...cum,1),n=y.ms.filter(m=>m.rec).length;
return[`<div class="hg"><div><p>الباقي بآخر السنة</p>${big(y.left)}<div class="kp"><span>الدخل<b>${E(y.inc)}</b></span><span>المصروف<b>${E(y.out)}</b></span><span>توفير واستثمار<b>${E(y.t.c)}</b></span></div></div>${ring(y.t,y.g,y.left,pc(R(y.t.c+y.left,y.inc)),'بتوفره')}</div>`,
`${fundLow()?fund():''}<section class="card"><h2>كل شهر بشهره</h2><p class="mut">سجلت ${n} من 12 شهر. الأعمدة الفاتحة توقع حسب الخطة. اضغط على شهر لتفتحه.</p><div class="cols">${y.ms.map((m,i)=>`<button data-m="${i+1}" aria-label="شهر ${i+1}، المصروف ${f0.format(m.out)} ${cur()[0]}، الباقي ${f0.format(m.left)} ${cur()[0]}"><i class="${m.rec?'':'fc'}">${[['d',Math.max(0,m.left)],['c',m.t.c],['b',m.t.b],['a',m.t.a-m.g],['g',m.g]].map(([c,v])=>`<s class="${c}" style="height:${v/mx*100}%"></s>`).join('')}</i><span>${i+1}</span></button>`).join('')}</div>${key(y.t,y.g,y.left,y.inc)}</section>
<div class="two"><section class="card"><h2>المدخرات المتراكمة</h2><p class="mut">مع فلوس أهدافك، إذا ما صرفت منها، وبدون أرباح الاستثمار</p><div class="bars">${cum.map((v,i)=>`<div><span>شهر ${i+1}</span><span class="tr"><i class="c" style="width:${Math.max(0,v/cx*100)}%"></i></span>${E(v)}</div>`).join('')}</div></section>
<section class="card"><h2>أكبر البنود بالسنة</h2><div class="bars">${tot.slice(0,12).map(([n,c,v])=>`<div><span>${esc(n)}</span><span class="tr"><i class="${c}" style="width:${v/tp*100}%"></i></span>${E(v)}</div>`).join('')}</div></section></div>${rule(y.t,y.g,y.left,y.inc)}`]},
month(){const k=ui.m,m=mon(k),c=calc(k),x=m.actual||{},inc=m.income||{},row=(id,name,plan,val,g,good)=>{const e=val??plan,over=e>plan+.005;return`<div class="it"><label for="${id}"><b>${esc(name)}</b><small>المخطط ${E(plan)}${val!=null&&Math.abs(val-plan)>.004?` <span class="${over===good?'good':'bad'}">${over?'زيادة':'أقل بـ'} ${E(Math.abs(val-plan))}</span>`:''}</small></label><input class="m" id="${id}" data-s="${g}" inputmode="decimal" autocomplete="off" placeholder="${V(plan)}" value="${V(val)}">${plan>0?`<span class="tr"><i class="${over&&!good?'b':good?'d':'a'}" style="width:${Math.min(100,e/plan*100)}%"></i></span>`:''}</div>`};
const item=(q,good)=>{const id=esc(q.id),plan=q.amount,val=x[q.id],past=k<nowK(),d=plan-(val??0),open=ui.add===q.id;
const t=val==null&&past?`محسوب متل الخطة ${E(plan)}`:d<-.004?`<b class="${good?'good':'bad'}">${good?'زيادة':'تجاوزت بـ'} ${E(-d)}</b>${plan>0?` عن ${E(plan)}`:''}`:plan>0?`ضل <b>${E(d)}</b> من ${E(plan)}`:'بدون مبلغ بالخطة',e=val??(past?plan:0);
return`<div class="it pls"><label for="a-${id}"><b>${esc(q.name)}</b><small>${t}</small></label><input class="m" id="a-${id}" data-s="act:${id}" inputmode="decimal" autocomplete="off" placeholder="${V(plan)}" value="${V(val)}"><button class="plus" data-do="more" data-id="${id}" aria-expanded="${open}" aria-label="زيد مبلغ على ${esc(q.name)}">${open?'×':'+'}</button>${open?`<div class="add"><input class="m" id="ad-${id}" inputmode="decimal" autocomplete="off" aria-label="المبلغ اللي بدك تزيده على ${esc(q.name)}" placeholder="كم صرفت؟"><button class="btn" data-do="plus" data-id="${id}">زيد</button></div>`:''}${plan>0?`<span class="tr"><i class="${d<-.004&&!good?'b':good?'d':'a'}" style="width:${Math.min(100,e/plan*100)}%"></i></span>`:''}</div>`};
return[`<div class="chips">${[...Array(12)].map((_,i)=>`<button data-m="${i+1}" class="${calc(i+1).rec?'rec':''}" aria-pressed="${i+1===k}" aria-label="شهر ${i+1}">${i+1}</button>`).join('')}</div><div class="hg"><div><p>الباقي بشهر ${k}</p>${big(c.left)}<div class="kp"><span>الدخل<b>${E(c.inc)}</b></span><span>المصروف<b>${E(c.out)}</b></span></div></div>${ring(c.t,c.g,c.left,pc(R(c.out,c.inc)),'من الدخل طالع')}</div>`,
`${sumFor(k)}${flow(k)}<p>اضغط + كل ما صرفت، أو اكتب المجموع بالخانة. الخانة الفاضية بتنحسب متل الخطة، واللي بتزيده بـ + بيضل محجوز إله مبلغ الخطة لآخر الشهر.</p>
<div class="two" style="align-items:start"><section class="sec"><header class="d"><h2>الدخل</h2><b>${E(c.inc)}</b></header>${row('i-me',S.set.n1?'راتب '+S.set.n1:'راتبي الصافي',S.set.me,inc.me,'inc:me',true)}${row('i-wife',S.set.n2?'راتب '+S.set.n2:'راتب زوجتي',S.set.wife,inc.wife,'inc:wife',true)}${row('i-extra','دخل إضافي',0,inc.extra,'inc:extra',true)}</section>
${T.map(([n,q])=>`<section class="sec"><header class="${q}"><h2>${n}</h2><b>${E(c.t[q])}</b></header>${q==='a'?goalBox(o=>o.at(k),o=>o.dep(k)>0?`<br>حطيت ${E(o.dep(k))} بهالشهر`:''):''}${S.items.filter(i=>cls(i.type)===q).map(i=>item(i,q==='c')).join('')+yRows(k,q)||'<p class="it mut">ما في بنود</p>'}</section>`).join('')}</div>
${rule(c.t,c.g,c.left,c.inc)}<div><button class="btn ghost" data-do="clear">امسح أرقام شهر ${k}</button></div>`]},
goals(){const G=S.goals.map(g=>{const o=goal(g),p=g.target>0?o.have/g.target:0;return{...o,p,rest:Math.max(0,(g.target||0)-o.have)}}),done=G.filter(x=>x.p>=1).length,sum=goalsNeed(),free=planSum().left;
return[`<p>مجموع اللي معك لأهدافك</p>${big(G.reduce((s,x)=>s+x.have,0))}<div class="kp"><span>أهداف<b>${G.length}</b></span><span>وصلتها<b>${done}</b></span><span>لازم بالشهر<b>${E(sum)}</b></span><span>الباقي بعد الأهداف<b>${E(free)}</b></span></div>`,
`<p>كل هدف إله مبلغ وموعد بينحسب قسطه مع الأساسيات، بكل الأشهر لحد الموعد. إذا عندك بند بالخطة لنفس الهدف، احذفه حتى ما ينحسب مرتين.${free<0?`<br><b class="bad">الدخل ما بيكفي للخطة مع الأهداف، ناقصك ${E(-free)} بالشهر.</b> أخّر موعد هدف أو قلل من الرغبات.`:''}</p>${G.map(({g,have,p,rest,need,on},j)=>{const c=p>=1?'d':['c','a','b'][j%3],id=esc(g.id);return`<section class="card gl"><div class="gh"><input id="gn-${id}" data-s="goal:${id}:name" value="${esc(g.name)}" aria-label="اسم الهدف" placeholder="اسم الهدف"><button class="x" data-do="delg" data-id="${id}" aria-label="احذف الهدف">×</button></div><div class="gb"><i class="${c}" style="width:${Math.min(100,p*100)}%"></i></div><p><b style="font-size:26px">${g.target>0?P(p):''}</b> ${g.target>0?(p>=1?'وصلت لهدفك':`معك ${E(have)}، وناقصك ${E(rest)}`):'اكتب المبلغ المطلوب لتشوف التقدم'}${p<1&&g.target>0?on?`<br>لازم تحط <b>${E(need)}</b> كل شهر لتوصل بالموعد`:'<br>حط تاريخ حتى ينحسب مع الأساسيات':''}</p>
<div class="f3"><label for="gt-${id}">المبلغ المطلوب<input class="m" inputmode="decimal" id="gt-${id}" data-s="goal:${id}:target" value="${V(g.target)}"></label><label for="gs-${id}">معك من قبل<input class="m" inputmode="decimal" id="gs-${id}" data-s="goal:${id}:start" value="${V(g.start)}"></label><label for="gd-${id}">بدك توصل بتاريخ<input type="date" id="gd-${id}" data-s="goal:${id}:date" value="${esc(g.date||'')}"></label></div>
<div class="add"><input class="m" inputmode="decimal" id="ga-${id}" aria-label="مبلغ جديد للهدف" placeholder="مبلغ جديد"><button class="btn" data-do="dep" data-id="${id}">أضف</button></div>${(g.log||[]).length?`<div class="log">${g.log.map((l,i)=>`<button data-do="dell" data-id="${id}" data-i="${i}" aria-label="احذف هالإيداع">${esc(l.d.split('-').reverse().join('.'))} ${E(l.v)} ×</button>`).join('')}</div>`:''}</section>`}).join('')}<div><button class="btn" data-do="addg">هدف جديد</button></div>`]},
plan(){const s=S.set,{t,g,inc,left}=planSum(),r=(id,n)=>`<div class="it"><label for="s-${id}"><b>${n}</b></label><input class="m" inputmode="decimal" id="s-${id}" data-s="set:${id}" value="${V(s[id])}"></div>`;
const ySec=`<section class="sec"><header class="a"><h2>مصاريف سنوية</h2><b>${E(yearlyAt(curK()))}</b></header><p class="it mut" style="display:block">تأمين أو فاتورة بتجي مرة بالسنة. اكتب الاسم والمبلغ، وبينضاف لحاله للأساسيات فوق بحصة كل شهر. إذا مسجلها كبند كمان، احذف البند حتى ما تنحسب مرتين.</p>
${S.yearly.map(y=>{const id=esc(y.id),k=curK(),a=yAt(y,k);return`<div class="pl"><input id="yn-${id}" data-s="yearly:${id}:name" value="${esc(y.name)}" aria-label="اسم المصروف السنوي" placeholder="مثلاً تأمين السيارة"><input class="m" inputmode="decimal" id="ya-${id}" data-s="yearly:${id}:amount" value="${V(y.amount)}" aria-label="المبلغ بالسنة"><select id="ym-${id}" data-s="yearly:${id}:month" aria-label="شهر الدفع">${[...Array(12)].map((_,i)=>`<option value="${i+1}"${i+1===y.month?' selected':''}>شهر ${i+1}</option>`).join('')}</select><button class="x" data-do="dely" data-id="${id}" aria-label="احذف المصروف السنوي">×</button><p class="yt">${y.amount>0?`خبّي <b>${E(a)}</b> كل شهر${y.month<12&&y.month>=k&&y.month>=y.from&&Math.abs(a-y.amount/12)>.005?` لحد شهر ${y.month}، وبعدها ${E(y.amount/12)} للسنة الجاية`:''}`:'اكتب المبلغ والشهر'}</p></div>`}).join('')}<div class="it" style="grid-template-columns:1fr"><button class="btn ghost" data-do="addy">مصروف سنوي جديد</button></div></section>`;
return[`<div class="hg"><div><p>الباقي بالخطة كل شهر</p>${big(left)}<div class="kp"><span>الدخل<b>${E(inc)}</b></span><span>المصروف<b>${E(inc-left)}</b></span></div></div>${ring(t,g,left,pc(R(inc-left,inc)),'من الدخل طالع')}</div>`,
`<p>أي تعديل هون بيوصل لكل الأشهر، إلا الخانات اللي سجلت فيها رقم فعلي.</p><section class="sec"><header class="d"><h2>الدخل وصندوق الطوارئ</h2></header><div class="it"><label for="s-cur"><b>العملة</b><small>بيتغير الرمز بس، المبالغ ما بتتحول</small></label><select id="s-cur" data-s="set:cur">${Object.entries(CUR).map(([k,c])=>`<option value="${k}"${k===(s.cur||'EUR')?' selected':''}>${c[0]}</option>`).join('')}</select></div>${r('me',s.n1?'راتب '+esc(s.n1):'راتبي الصافي')}${r('wife',s.n2?'راتب '+esc(s.n2):'راتب زوجتي')}${r('fund','صندوق الطوارئ، شو معك هلق')}${r('fmon','كم شهر أساسيات بدك يغطي الصندوق')}${r('fin','خلال كم شهر بدك تعبيه')}</section>${fund()}
${T.map(([n,q])=>`<section class="sec"><header class="${q}"><h2>${n}</h2><b>${E(t[q])}</b></header>${q==='a'?goalBox(o=>o.need,()=>''):''}${S.items.filter(i=>cls(i.type)===q).map(i=>{const id=esc(i.id);return`<div class="pl"><input id="pn-${id}" data-s="item:${id}:name" value="${esc(i.name)}" aria-label="اسم البند" title="${esc(i.de||'')}"><input class="m" inputmode="decimal" id="pa-${id}" data-s="item:${id}:amount" value="${V(i.amount)}" aria-label="المبلغ بالشهر"><select id="pt-${id}" data-s="item:${id}:type" aria-label="النوع">${T.map(x=>`<option${x[0]===i.type?' selected':''}>${x[0]}</option>`).join('')}</select><button class="x" data-do="deli" data-id="${id}" aria-label="احذف البند">×</button></div>`}).join('')}${yPlan(q)}<div class="it" style="grid-template-columns:1fr"><button class="btn ghost" data-do="addi" data-t="${n}">بند جديد</button></div></section>`).join('')}${ySec}${rule(t,g,left,inc)}
<section class="card"><h2>نزّل ميزانية ${Y}</h2><p>Excel لتكمّل عليه بالكمبيوتر، والمجاميع بتنحسب لحالها. وPDF للطباعة أو الإرسال.</p><div class="row"><button class="btn" data-do="xlsx">ملف Excel</button><button class="btn" data-do="pdf">ملف PDF</button></div></section>${shareCard()}${yearCard()}<section class="card"><h2>نسخة احتياطية</h2><p>احفظ نسخة كل فترة، حتى ترجع أرقامك إذا ضاع الموبايل أو تغير.</p><div class="row"><button class="btn" data-do="export">احفظ نسخة</button><button class="btn ghost" data-do="import">استورد نسخة</button></div></section>`]}};
const morph=(a,b)=>{const A=[...a.childNodes],B=[...b.childNodes];B.forEach((n,i)=>{const o=A[i];if(!o)a.append(n);else if(o.nodeName!==n.nodeName||(o.id||'')!==(n.id||''))o.replaceWith(n);else if(o.nodeType===3){if(o.data!==n.data)o.data=n.data}else if(o.nodeType===1){for(const t of[...o.attributes])if(!n.hasAttribute(t.name))o.removeAttribute(t.name);for(const t of n.attributes)if(o.getAttribute(t.name)!==t.value)o.setAttribute(t.name,t.value);morph(o,n);if(o!==document.activeElement){if(o.nodeName==='INPUT'&&!/^(ga|ad)-|^jc$/.test(o.id))o.value=n.getAttribute('value')||'';if(o.nodeName==='SELECT')o.value=n.value}}});A.slice(B.length).forEach(n=>n.remove())};
const put=(el,h)=>{const t=document.createElement('template');t.innerHTML=h;morph(el,t.content)};
const draw=()=>{const v=S.set?ui.v:'hello';document.querySelector('nav').hidden=!S.set;document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));const[h,m]=H[v]();put($('hero'),h);put($('main'),(S.set?remind()+yearEnd():'')+m);$('title').textContent=document.title='ميزانية البيت '+Y};
const toast=(t,f)=>{undo=f;$('undo').hidden=!f;$('toast').firstChild.textContent=t;$('toast').hidden=false;clearTimeout(tm);tm=setTimeout(()=>$('toast').hidden=true,7000)};

/* ---------- الأحداث ---------- */
const setM=(k,m)=>{S.months['m'+k]=m;save()};
$('undo').onclick=()=>{undo&&undo();undo=null;$('toast').hidden=true;draw()};
$('file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let o=null;try{const j=JSON.parse(await f.text());o=cleanYears(j.years||{2027:j})}catch(x){}
if(!o){toast('هالملف مو نسخة من ميزانية البيت');return}bkSet(true);swap(o,'رجعت أرقامك من النسخة')};
document.addEventListener('change',e=>{const el=e.target,s=el.dataset.s;if(!s)return;const[g,id,f]=s.split(':');let v=el.value;
if(el.classList.contains('m')){v=num(v);if(Number.isNaN(v)){el.setAttribute('aria-invalid','true');st('الرقم مو واضح، مثال: 480,50');return}el.removeAttribute('aria-invalid')}
if(g==='act'||g==='inc'){const m=cp(mon(ui.m)),w=g==='act'?'actual':'income';m[w]=m[w]||{};if(v==null)delete m[w][id];else m[w][id]=v;if(g==='act'&&m.part)delete m.part[id];setM(ui.m,m)}
else if(g==='set'&&id==='cur'){for(const y of years()){D[y].set={...D[y].set,cur:v};keep(y)}S=D[Y];save()}
else if(g==='set'){S.set={...S.set,[id]:id==='n1'||id==='n2'?v:v||DEF[id]||0};save()}
else{const o=(g==='item'?S.items:g==='yearly'?S.yearly:S.goals).find(x=>x.id===id);if(!o)return;if(f==='share')o.amount=yFull(o,curK(),v??0);else o[f]=f==='month'?+v:f==='amount'||f==='start'?v??0:v;save()}
setTimeout(draw)});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.nodeName==='INPUT'){if(/^(ga|ad)-/.test(e.target.id))e.target.nextElementSibling.click();else e.target.blur()}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.v){ui.v=d.v;draw();scrollTo(0,0);return}if(d.m){ui.m=+d.m;ui.add=null;if(ui.v!=='month'){ui.v='month';scrollTo(0,0)}draw();return}if(!d.do)return;
const nid=()=>'x'+Date.now().toString(36),drop=(k,t)=>{const i=S[k].findIndex(x=>x.id===d.id),o=S[k][i];if(!o)return;S[k].splice(i,1);save();toast(t,()=>{S[k].splice(i,0,o);save()})};
if(d.do==='xlsx'||d.do==='pdf'){download(d.do,b);return}
if(d.do==='export'){exportFile();return}if(d.do==='import'){$('file').click();return}
if(d.do==='open'){openYear(+d.y);draw();scrollTo(0,0);return}
if(d.do==='carry'){const old=cp(D),y=Y,nx=Y+1;D[nx]=clean(carry());keep(nx);openYear(nx);ui.v='plan';Sync.touch();toast(`خطة ${nx} جاهزة`,()=>{setAll(old);openYear(y);Sync.touch()});scrollTo(0,0)}
if(['share','join','copy','leave','wipe'].includes(d.do)){shareDo(d.do,b);return}
if(d.do==='fresh'){S=fresh();ui.v='plan';save();scrollTo(0,0)}
if(d.do==='more'){ui.add=ui.add===d.id?null:d.id;draw();if(ui.add)$('ad-'+d.id).focus();return}
if(d.do==='plus'){const q=S.items.find(x=>x.id===d.id),i=$('ad-'+d.id),v=num(i.value);if(!q)return;if(!v){i.setAttribute('aria-invalid','true');st('اكتب مبلغ، مثال: 23,50');i.focus();return}
const k=ui.m,old=cp(mon(k)),m=cp(old);m.actual={...m.actual,[q.id]:Math.round(((m.actual||{})[q.id]||0)*100+v*100)/100};m.part={...m.part,[q.id]:true};ui.add=null;setM(k,m);toast(`انضاف ${amt(v,f2)} على ${q.name||'البند'}`,()=>setM(k,old))}
if(d.do==='clear'){const k=ui.m,o=cp(mon(k));setM(k,{});toast('انمسحت أرقام شهر '+k,()=>setM(k,o))}
if(d.do==='delg')drop('goals','انحذف الهدف');if(d.do==='deli')drop('items','انحذف البند من كل الأشهر');
if(d.do==='dely')drop('yearly','انحذف المصروف السنوي');
if(d.do==='addy'){const o={id:nid(),name:'',type:T[0][0],amount:0,month:12,from:curK(),order:Date.now()};S.yearly.push(o);save();draw();$('yn-'+o.id).focus()}
if(d.do==='addg'){const o={id:nid(),name:'',target:null,start:0,date:'',log:[],order:Date.now()};S.goals.push(o);save();draw();$('gn-'+o.id).focus()}
if(d.do==='addi'){const o={id:nid(),name:'',de:'',type:d.t,amount:0,order:Date.now()};S.items.push(o);save();draw();$('pn-'+o.id).focus()}
if(d.do==='dep'||d.do==='dell'){const o=S.goals.find(x=>x.id===d.id);if(!o)return;const old=o.log||[];if(d.do==='dep'){const i=$('ga-'+d.id),v=num(i.value);if(!v){st('اكتب مبلغ أكبر من صفر');i.focus();return}o.log=[...old,{i:nid(),d:today(),v}];i.value=''}else{o.log=old.filter((_,i)=>i!=d.i);toast('انحذف الإيداع',()=>{o.log=old;save()})}save()}
draw()});
const shareDo=async(a,b)=>{const old=cp(D),y=Y;
if(a==='copy'){try{await navigator.clipboard.writeText(Sync.code);toast('انتسخ الكود')}catch(e){toast('ما انتسخ، انسخه بإيدك')}return}
if(a==='leave'){Sync.leave();toast('وقفت المشاركة على هالجهاز، وأرقامك ضلت عندك');draw();return}
if(a==='wipe'&&!confirm('بدك تمسح الخطة المشتركة من الإنترنت؟ بتوقف المشاركة عند الكل، والأرقام بتضل على كل جهاز.'))return;
if(a==='join'&&S.set&&!confirm('الخطة اللي على هالجهاز رح تنبدل بالخطة المشتركة. بدك تكمل؟'))return;
b.disabled=true;
if(a==='share'){if(!await Sync.create())toast('ما قدرت أتصل بالإنترنت، جرّب مرة تانية')}
if(a==='wipe')toast(await Sync.wipe()?'انمسحت من الإنترنت':'ما قدرت أمسحها، جرّب مرة تانية');
if(a==='join'){const r=await Sync.join($('jc').value);if(r==='ok'){const n=new Date().getFullYear();openYear(D[n]?n:years()[0]);ui.v='month';scrollTo(0,0);toast('دخلت على الخطة المشتركة',Object.keys(old).length?()=>{Sync.leave();setAll(old);openYear(y)}:null)}else toast(r==='off'?'ما في اتصال، جرّب مرة تانية':r==='none'?'ما لقيت خطة بهالكود':'الكود مو صحيح')}
b.disabled=false;draw()};
const Sync=window.BudgetSync({get:()=>cp(D),clean:cleanYears,state:()=>draw(),apply:ys=>{$('toast').hidden=true;undo=null;/* نسخة منفصلة: sync.js بيحتفظ بـ ys للمقارنة */setAll(cp(ys));draw()}});
/* نفس الميزانية مفتوحة بتبويب تاني */
document.addEventListener('visibilitychange',()=>{if(!document.hidden){toNow();draw()}});
addEventListener('storage',e=>{if(/^hausbudget-20\d\d$/.test(e.key||'')&&load())draw()});

if(load())st('محفوظ');{const n=new Date().getFullYear(),L=years();if(L.length)openYear(D[n]?n:L.filter(y=>y<n).pop()??L[0])}toNow();draw();
navigator.storage?.persist?.().catch(()=>{});

/* ---------- التثبيت كتطبيق ---------- */
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
if(!matchMedia('(display-mode: standalone)').matches&&!navigator.standalone){
const b=$('install'),h=$('help');let ask=null;b.hidden=false;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;h.hidden=true});
addEventListener('appinstalled',()=>{b.hidden=h.hidden=true});
b.onclick=()=>{if(ask){ask.prompt();ask=null;return}
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
h.textContent=ios?'اضغط زر المشاركة (مربّع طالع منه سهم)، واختار «إضافة إلى الشاشة الرئيسية». افتح التطبيق من الأيقونة واستورد نسختك جوّاه، لأن الآيفون بيفصل بياناته عن Safari.':'افتح قائمة المتصفح واختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية». بـ Safari على الماك: ملف، وبعدها إضافة إلى Dock.';
h.hidden=!h.hidden}}
})();

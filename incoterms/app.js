(function(){
'use strict';
var A=ART,g=A.g,LANGS=['ar','de','en'],CODES=Object.keys(TERMS),MAIN_SEA=['FAS','FOB','CFR','CIF'];
var S={lang:'ar',term:'FCA',stage:0,view:'cost',path:[],quiz:null,play:0,hurt:false};
var ONE=(new URLSearchParams(location.search).get('pdf')||'').toUpperCase();if(!TERMS[ONE])ONE='';
var quiet=matchMedia('(prefers-reduced-motion:reduce)');
function $(s,r){return (r||document).querySelector(s)}
function all(s,r){return [].slice.call((r||document).querySelectorAll(s))}
/* إشارة للإضافات الاختيارية (extras.js). بدون ذلك الملف لا يحدث شيء */
function fire(what,d){document.dispatchEvent(new CustomEvent('inco',{detail:{what:what,S:S,d:d}}))}
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
/* المصطلحات اللاتينية داخل الجمل العربية تبقى من اليسار لليمين */
function tx(s){return s.replace(/(?:(?:EXW|FCA|FAS|FOB|CFR|CIF|CPT|CIP|DAP|DPU|DDP)(?: (?:Port of Shanghai, Incoterms® 2020|Hamburg|Berlin))?|Institute Cargo Clauses(?: [AC])?|Incoterms®?(?: 2020)?)(?![A-Za-z])/g,'<bdi dir="ltr">$&</bdi>')}
function t(){return TXT[S.lang]}
function who(k){return k==='S'?t().seller:t().buyer}
/* من ينظّم المرحلة (Disposition): في هذا المثال هو من يدفعها */
function at3(v,c,i){return v==='risk'?riskAt(c,i):TERMS[c].cost[i]}
function viewT(v){return t()[v==='cost'?'showCost':v==='risk'?'showRisk':'showOrg']}
function pdf(c){return 'pdf/'+S.lang+'/Incoterms'+(c?'-'+c:'')+'.pdf'}
function dl(c,cls){return '<a class="btn '+(cls||'')+'" href="'+pdf(c)+'" download>'+(c?t().dlOne+' <bdi class="c">'+c+'</bdi>'+(S.lang==='ar'?' (PDF)':''):t().dlAll)+'</a>'}
function riskAt(c,i){return i<TERMS[c].risk?'S':'B'}
function svg(vb,c,a){return '<svg viewBox="'+vb+'" aria-hidden="true" focusable="false" '+(a||'')+'>'+c+'</svg>'}
var ICON={prev:svg('0 0 20 20','<path d="M7 3l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'),next:svg('0 0 20 20','<path d="M13 3l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>')};

/* ---------- أجزاء الصفحة ---------- */
function fc(c){return ' f'+TERMS[c].fam}
function pill(c){return '<button type="button" class="pill c'+fc(c)+'" data-term="'+c+'">'+c+'</button>'}
function legend(cls){return '<div class="legend '+(cls||'')+'"><span><i class="S"></i>'+t().seller+'</span><span><i class="B"></i>'+t().buyer+'</span></div>'}
function famPic(f){
  var d=S.lang==='ar'?function(x){return x}:A.flip,p=g(0,0,.42,0,A.parcel(f==='C'?'look':'proud')),c;
  if(f==='E')c=g(66,60,.55,0,A.shop())+g(-86,1,.4,0,A.man({jac:A.Y,arm:1}))+g(-34,36,.6,0,p);
  if(f==='F')c=g(78,60,.5,0,A.shop())+g(-20,60,.58,0,A.truck())+g(6,2,.62,0,p);
  if(f==='C')c=g(0,60,.8,0,A.truck())+g(28,-24,.9,0,p);
  if(f==='D')c=g(-60,60,.72,0,A.house())+g(100,1,.4,0,A.man({jac:A.G,arm:1}))+g(44,38,.55,0,p);
  return svg('-152 -106 304 172',d(c)+A.L('M-148 61H148',A.K,4));
}
function table(view,plain){
  var h='<table><caption class="sr">'+viewT(view)+'</caption><thead><tr><th scope="col"><span class="sr">'+t().term+'</span></th>';
  t().st.forEach(function(s,i){h+='<th scope="col">'+(i+1)+'<span class="sr"> '+s+'</span></th>'});
  h+='</tr></thead><tbody>';
  CODES.forEach(function(c){
    h+='<tr><th scope="row" class="c'+fc(c)+'">'+(plain?c:'<button type="button" class="c" data-go="'+c+'">'+c+'</button>')+'</th>';
    for(var i=0;i<10;i++){var k=at3(view,c,i);h+='<td class="'+k+'">'+(plain?'':'<span class="sr">'+who(k)+'</span>')+'</td>'}
    h+='</tr>'});
  return h+'</tbody></table>';
}
function stops(){return '<ol class="stops">'+t().st.map(function(s){return '<li>'+s+'</li>'}).join('')+'</ol>'}
function hero(){
  return '<svg class="ray" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g opacity=".38">'+A.rays(600,560,A.Y)+'</g></svg>';
}
function heroSea(){
  var d=S.lang==='ar'?function(x){return x}:A.flip;
  return '<svg class="sea" viewBox="-600 -320 1200 320" aria-hidden="true">'
   +d(g(0,-128,.6,0,'<g class="bob">'+A.ship('proud')+g(-52,-184,.6,0,A.parcel('proud'))+'</g>')
  )+A.waves(-3000,3000,-52,70)+d(A.R(300,-66,3000,90,0,'#8b8f86',9)+A.R(-3300,-66,3000,90,0,'#8b8f86',9)
   +'<g class="men">'+g(400,-141,.5,0,A.man({jac:A.G,arm:1}))+g(-400,-141,.5,0,A.flip(A.man({jac:A.Y,hat:'helmet',arm:1})))+'</g>')+'</svg>';}
function contractBox(){
  var x=t(),p=['FCA','Shanghai, Container Terminal','Incoterms® 2020'];
  return '<h2>'+x.wrH+'</h2><p class="wrp">'+tx(x.wrP)+'</p><div class="paper"><div class="line"><small>'+x.wrL+'</small><span class="c"><mark class="m1">'+p[0]+'</mark> <mark class="m2">'+p[1]+'</mark>, <mark class="m3">'+p[2]+'</mark></span></div>'
   +'<ol class="eq">'+p.map(function(c,i){return '<li class="m'+(i+1)+'"><b>'+x.wr[i]+'</b><p>'+x.wrX[i]+'</p></li>'}).join('')+'</ol></div>';
}
function orgBox(){
  var b=t().orgB;
  return '<aside class="note" aria-labelledby="orgH"><div class="nf">'+svg('-140 -105 280 210',A.parcel('look'))+'</div><div><h3 id="orgH">'+b.h+'</h3><p class="nd">'+b.de+'</p><div class="nn"><div class="ny"><h4>'+b.y+'</h4><ul>'+b.yl.map(function(l){return '<li>'+l+'</li>'}).join('')+'</ul></div><div class="no"><h4>'+b.n+'</h4><p>'+tx(b.np)+'</p></div></div><p class="nx">'+b.f+'</p></div></aside>';
}
function page(){
  var x=t(),sea=CODES.filter(function(c){return TERMS[c].sea}),any=CODES.filter(function(c){return !TERMS[c].sea});
  return '<a class="skip" href="#main">'+x.skip+'</a>'
  +'<header class="top"><div class="wrap"><a class="logo" href="#top">'+svg('-140 -105 280 210',A.parcel('proud'))+'<span>'+tx(x.brand)+'</span></a>'
  +'<nav><a href="../import-calculator/">'+x.calc+'</a><div class="lang" role="group" aria-label="'+x.langs+'">'
  +[['ar','ع','العربية'],['de','DE','Deutsch'],['en','EN','English']].map(function(l){return '<button type="button" lang="'+l[0]+'" data-lang="'+l[0]+'" aria-pressed="'+(S.lang===l[0])+'" aria-label="'+l[2]+'">'+l[1]+'</button>'}).join('')+'</div></nav></div></header>'
  +'<main id="main" tabindex="-1">'
  +'<section class="hero" id="top">'+hero()+'<div class="wrap"><h1>'+x.h1+'</h1><p>'+tx(x.lead)+'</p><div class="go"><a class="btn o" href="#trip">'+x.start+'</a><a class="btn" href="#quiz">'+x.toQuiz+'</a></div></div>'+'<div dir="ltr">'+heroSea()+'</div></section>'
  +'<section id="families"><div class="wrap"><div class="head"><h2>'+x.famH+'</h2><p>'+x.famP+'</p></div><div class="fams">'
  +['E','F','C','D'].map(function(f){return '<div class="fam"><div class="pic">'+famPic(f)+'</div><b class="ltr c f'+f+'">'+f+'</b><div class="tx"><h3>'+x.fam[f][0]+'</h3><p>'+x.fam[f][1]+'</p><div class="codes">'+CODES.filter(function(c){return TERMS[c].fam===f}).map(function(c){return '<button type="button" class="pill c'+fc(c)+'" data-go="'+c+'">'+c+'</button>'}).join('')+'</div></div></div>'}).join('')+'</div></div></section>'
  +'<section class="trip" id="trip"><div class="wrap"><div class="head"><h2>'+x.exH+'</h2><p>'+x.exP+'</p></div>'
  +'<div class="pick" role="group" aria-label="'+x.pick+'"><div><h3>'+x.any+'</h3><div class="codes">'+any.map(pill).join('')+'</div></div><div><h3>'+x.sea+'</h3><div class="codes">'+sea.map(pill).join('')+'</div></div></div>'
  +'<div class="stage"><div class="scene" id="scene"></div><div class="track" id="track"></div>'+legend()
  +'<div class="now" id="now" aria-live="polite"></div><div class="ctl"><button type="button" class="btn sq" id="prev" aria-label="'+x.prev+'">'+ICON.prev+'</button><button type="button" class="btn sq" id="next" aria-label="'+x.next+'">'+ICON.next+'</button><button type="button" class="btn y" id="play"></button><button type="button" class="btn o" id="crash">'+x.crash+'</button></div></div>'
  +'<div class="card" id="card"></div><p class="fine">'+x.note+'</p></div></section>'
  +'<section id="table"><div class="wrap"><div class="head"><h2>'+x.allH+'</h2><p>'+x.allP+'</p></div><div class="bar"><div class="seg" role="group"><button type="button" data-view="cost">'+x.showCost+'</button><button type="button" data-view="risk">'+x.showRisk+'</button><button type="button" data-view="org">'+x.showOrg+'</button></div>'+dl('','y')+'</div>'+legend('l2')+'<div class="tb" id="tb"></div>'+stops()+''+orgBox()+'<p class="fine">'+x.note+'</p></div></section>'
  +'<section class="choose" id="choose"><div class="wrap two"><div class="head"><h2>'+x.chH+'</h2><p>'+x.chP+'</p></div><div class="panel" id="wiz" tabindex="-1"></div></div></section>'
  +'<section id="mistakes"><div class="wrap"><div class="head"><h2>'+x.miH+'</h2></div><ul class="mis">'+x.mi.map(function(m){return '<li><b>'+tx(m[0])+'</b><p>'+tx(m[1])+'</p></li>'}).join('')+'</ul>'
  +'<div class="wr">'+contractBox()+'</div></div></section>'
  +'<section class="quiz" id="quiz"><div class="wrap two"><div><div class="head"><h2>'+x.qzH+'</h2><p>'+x.qzP+'</p></div><div class="face" id="face"></div></div><div class="panel" id="qz" tabindex="-1"></div></div></section>'
  +'</main><footer><div class="wrap"><h2>'+x.ftH+'</h2><p class="s">'+tx(x.ft)+'</p><ul class="src">'
  +[['ICC','https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/'],['IHK zu Rostock','https://www.ihk.de/rostock/international/export/arbeitshilfen/incoterms-2020-2645272'],['WKO','https://www.wko.at/service/aussenwirtschaft/Ueberblick-Incoterms-2020.html'],['trade.gov','https://www.trade.gov/know-your-incoterms'],['N. Böing, zum.de','https://www.zum.de/Faecher/kurse/boeing/udb/aussenh/Incoterms2020.pdf']].map(function(l){return '<li><a href="'+l[1]+'" target="_blank" rel="noopener noreferrer"><bdi>'+l[0]+'</bdi></a></li>'}).join('')
  +'</ul><p class="s">'+tx(x.legal)+'</p><div class="ig"><div><h2>'+x.igH+'</h2><p>'+x.igP+'</p><a class="btn" href="https://www.instagram.com/hekmat_logistics/" target="_blank" rel="noopener noreferrer">'+x.igB+'</a><p class="at"><bdi dir="ltr">@hekmat_logistics</bdi></p></div><img src="instagram-qr.svg" width="190" height="190" alt="'+x.igA+'"></div><p class="s">© 2026 <bdi>Hekmat-logistics</bdi></p></div></footer>'
  +'<div class="prt">'+(ONE?sheetOne(ONE):sheetAll())+'</div>';
}

/* ---------- أوراق PDF ----------
   نفس المحتوى يُطبع من المتصفح ويُحوَّل إلى ملفات جاهزة عبر make-pdf.sh (الرابط ‎?pdf=FOB أو ‎?pdf=ALL) */
function sheetHead(h){return '<header class="ph"><div>'+h+'</div><div class="pm">'+svg('-140 -105 280 210',A.parcel('proud'))+'<bdi>Hekmat-logistics</bdi></div></header>'}
function sheetFoot(n){var x=t();return '<p class="pf">'+(n?x.note+' ':'')+tx(x.legal)+' © 2026 <bdi>Hekmat-logistics</bdi></p>'}
function routeSvg(c,a,b){return '<svg class="rt" viewBox="'+Math.min(X(a),X(b))+' 0 '+(b-a)+' '+H+'" aria-hidden="true">'+world(c)+'</svg>'}
function route2(c){return routeSvg(c,-400,1800)+routeSvg(c,1800,4000)}
function sheetOne(c){
  var x=t(),T=TERMS[c],d=x.t[c],row=function(v,l){var h='<tr><th scope="row">'+l+'</th>';for(var i=0;i<10;i++)h+='<td class="'+at3(v,c,i)+'"></td>';return h+'</tr>'};
  return '<section class="sheet one">'+sheetHead('<span class="code c'+fc(c)+'">'+c+'</span><div><h1>'+d[0]+'</h1><p><bdi dir="ltr">'+T.full+'</bdi>'+(S.lang==='en'?'':'<br><bdi dir="ltr">'+T.de+'</bdi>')+'</p><p>'+(T.sea?x.sea:x.any)+'</p></div>')
  +'<p class="big">'+tx(d[1])+'</p><h2>'+x.route+'</h2>'+route2(c)
  +legend()+'<table class="t3"><thead><tr><th></th>'+x.st.map(function(_,i){return '<th>'+(i+1)+'</th>'}).join('')+'</tr></thead><tbody>'+row('cost',x.cost)+row('risk',x.risk)+row('org',x.org)+'</tbody></table>'+stops()
  +'<div class="p2"><div><h2>'+x.use+'</h2><p>'+tx(d[2])+'</p><h2>'+x.write+'</h2><span class="contract c">'+c+' '+T.place+', Incoterms® 2020</span></div><div><h2>'+x.warn+'</h2><p>'+tx(d[3])+'</p><p><b>'+x.facts.ins+':</b> '+x.insT[T.ins||'none']+'</p></div></div>'+sheetFoot(1)+'</section>';
}
function sheetAll(){
  var x=t();
  return '<section class="sheet">'+sheetHead('<div><h1>'+tx(x.title)+'</h1><p>'+x.sheetAll+' ('+tx('Incoterms® 2020')+')</p></div>')
  +'<h2>'+x.famH+'</h2><p>'+x.famP+'</p><div class="fams">'+['E','F','C','D'].map(function(f){return '<div class="fam"><div class="pic">'+famPic(f)+'</div><b class="ltr c f'+f+'">'+f+'</b><div class="tx"><h3>'+x.fam[f][0]+'</h3><p>'+x.fam[f][1]+'</p><div class="codes">'+CODES.filter(function(c){return TERMS[c].fam===f}).map(function(c){return '<span class="pill c'+fc(c)+'">'+c+'</span>'}).join('')+'</div></div></div>'}).join('')+'</div>'
  +'<h2>'+x.route+' ('+tx('FCA')+')</h2>'+route2('FCA')+legend()+sheetFoot()+'</section>'
  +'<section class="sheet"><h1>'+x.allH+'</h1>'+legend()+['cost','risk','org'].map(function(v){return '<h2>'+viewT(v)+'</h2>'+table(v,1)}).join('')+stops()+'<p class="pf">'+tx(x.orgNote)+'</p>'+sheetFoot(1)+'</section>'
  +'<section class="sheet"><h1>'+x.sheetAll+'</h1><ul class="pl">'+CODES.map(function(c){return '<li><b class="c'+fc(c)+'">'+c+'</b><p><strong>'+x.t[c][0]+'.</strong> '+tx(x.t[c][1])+'</p></li>'}).join('')+'</ul><h2>'+x.miH+'</h2><ul class="pm2">'+x.mi.map(function(m){return '<li><b>'+tx(m[0])+'</b> '+tx(m[1])+'</li>'}).join('')+'</ul>'
  +contractBox()+sheetFoot()+'</section>';
}

/* ---------- عالم الرحلة ----------
   المواقع منطقية: 0 عند البائع وتكبر باتجاه المشتري. بالعربية الرحلة من اليمين لليسار. */
var XS=[0,310,580,900,1360,1880,2440,2960,3260,3580],GY=330,H=440,pos=0,cam=0,raf=0;
function X(l){return S.lang==='ar'?-l:l}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function lerp(p){var i=Math.min(8,Math.floor(p));return XS[i]+(XS[i+1]-XS[i])*(p-i)}
function world(code){
  var c=TERMS[code||S.term],st=!!code,ar=S.lang==='ar',d=ar?function(x){return x}:A.flip;
  function at(l,y,s,p){return g(X(l),y,s,0,d(p))}
  var lo=ar?-4100:-500,ground=function(a,b){var x=Math.min(X(a),X(b));return A.R(x,GY,Math.abs(b-a),200,0,'#e3d3ac',9)};
  var fx=c.risk>=10?XS[9]+72:(XS[c.risk-1]+XS[c.risk])/2,fw;
  var lab=t().flag;fw=lab.length*(ar?10.5:10.8)+30;
  if(c.risk===4)fx=1068;
  /* للـ PDF: السماء بلونين، والحد بينهما هو لحظة انتقال الخطر */
  function sky(a,b,f){return '<rect x="'+Math.min(X(a),X(b))+'" y="-20" width="'+Math.abs(b-a)+'" height="480" fill="'+f+'"/>'}
  function veh(id,ls,y,p){return st?ls.map(function(l){return g(X(l),y,1,0,p)}).join(''):'<g id="'+id+'">'+p+'</g>'}
  return (st?sky(-600,fx,'#c4d8d5')+sky(fx,4400,'#f6dfa6'):'<rect id="sky" x="'+lo+'" y="-20" width="4600" height="480" fill="#d3e0dd"/>')
  +[-160,420,1100,1700,2250,2900,3500].map(function(l,i){return at(l,64+(i%3)*22,.8,A.cloud())}).join('')
  +A.waves(Math.min(X(1000),X(2850)),Math.max(X(1000),X(2850)),GY+16,130)
  +veh('shp',[1360,2330],267,'<g class="bob">'+g(0,0,.6,0,d(A.ship('proud',c.sea?'bulk':'')))+'</g>')
  +A.waves(Math.min(X(1040),X(2720)),Math.max(X(1040),X(2720)),GY+36,110)
  +ground(-560,1100)+ground(2670,4300)
  +[-330,150,440,3130,3420,3990].map(function(l,i){return at(l,GY,.9+(i%2)*.25,A.tree())}).join('')
  +at(-150,GY,1.05,A.factory())+at(84,GY-61,.4,A.flip(A.man({jac:A.G,arm:1})))
  +at(640,GY,1,A.barrier())+at(815,GY,1.05,A.customs())
  +at(1000,GY+2,1.3,A.crane())+at(2745,GY+2,1.3,A.flip(A.crane()))
  +at(2905,GY,1.05,A.customs())+at(3055,GY,1,A.barrier())
  +at(3850,GY,1.15,A.house())+at(3712,GY-61,.4,A.man({jac:A.Y,arm:1}))
  +veh('tA',[600],GY,d(A.truck()))+veh('tB',[3260],GY,d(A.truck()))
  +(c.risk===5?g(X(fx),GY+30,1,0,A.C(0,0,26,A.O,9)+A.R(-28,-5,56,10,4,A.W,6)):'')
  +g(X(fx),GY,st?1.55:1,0,A.L('M0 0V'+(st?-128:-215),A.K,8)+g(0,st?84:0,1,0,A.R(-fw/2,-250,fw,44,10,A.O,8)+'<text y="-221" text-anchor="middle" font-family="Cairo" font-weight="800" font-size="19" fill="'+A.W+'" direction="'+(ar?'rtl':'ltr')+'">'+lab+'</text>'))
  +(st?[[0,GY-39],[600,GY-105],[1360,c.sea?172:152],[2330,c.sea?172:152],[3260,GY-105],[3580,GY-39]].map(function(p){return g(X(p[0]),p[1],.41,0,A.parcel('proud'))}).join('')
    +XS.map(function(l,i){return g(X(l),398,1,0,A.C(0,0,29,A.W,8)+'<text y="11" text-anchor="middle" font-family="JetBrains Mono" font-weight="800" font-size="32" fill="'+A.K+'">'+(i+1)+'</text>')}).join('')
   :'<g id="hero"><g id="shk"></g></g>');
}
var viewW=900;
function buildScene(){
  $('#scene').innerHTML='<svg id="sv" role="img" preserveAspectRatio="none"></svg><div class="who" id="who"></div><div class="zone" id="zone" aria-hidden="true"></div>';
  $('#sv').innerHTML=world();measure();
}
function measure(){var b=$('#scene');if(!b)return;viewW=H*b.clientWidth/b.clientHeight;place()}
function py(p){
  /* ارتفاع الطرد: أرض، شاحنة، سفينة، شاحنة، أرض، مع قفزة عند تبديل الوسيلة */
  var sh=TERMS[S.term].sea?172:152,h=[GY-39,GY-105,GY-105,GY-105,sh,sh,sh,GY-105,GY-105,GY-39],i=Math.min(8,Math.floor(p)),f=p-i;
  var hop=(i===0||i===3||i===6||i===8)?Math.sin(f*Math.PI)*70:0;
  return h[i]+(h[i+1]-h[i])*f-hop;
}
function place(){
  var l=lerp(pos),x=X(l),half=viewW/2,a=X(-330),b=X(4040),mn=Math.min(a,b),mx=Math.max(a,b);
  var look=X(l+(viewW>700?0:25));cam=clamp(look,mn+half,mx-half);
  $('#sv').setAttribute('viewBox',(cam-half).toFixed(1)+' 0 '+viewW.toFixed(1)+' '+H);
  function put(id,l2,y){$(id).setAttribute('transform','translate('+X(l2).toFixed(1)+' '+y+')')}
  put('#tA',clamp(l,XS[1],XS[3]),GY);put('#tB',clamp(l,XS[7],3400),GY);put('#shp',clamp(l,XS[4],XS[6]),267);
  zone(l,(x-cam+half)/viewW);
  $('#hero').setAttribute('transform','translate('+x.toFixed(1)+' '+py(pos).toFixed(1)+') scale(.41)');
}
/* لوحة صغيرة تحت الطرد تقول أين هو الآن */
var zoneNow='';
function zone(l,k){
  var z=$('#zone'),i=0,w=$('#scene').clientWidth;while(l>ZONES[i][0])i++;
  if(zoneNow!==S.lang+i||!z.firstChild){zoneNow=S.lang+i;z.innerHTML='<small>'+t().ph[ZONES[i][1]]+'</small><b>'+t().zn[i]+'</b>'}
  var h=z.offsetWidth/2+8;z.style.left=clamp(k*w,h,w-h)+'px';
}
function face(m){$('#shk').innerHTML=A.parcel(m)}
function moveTo(i,done,slow){
  cancelAnimationFrame(raf);
  var from=pos,d=Math.abs(i-from),t0=0,ms=quiet.matches?0:slow?Math.abs(lerp(i)-lerp(from))*7:Math.min(2200,750+d*260);
  if(!ms||!d){pos=i;place();if(done)done();return}
  (function step(ts){if(!t0&&ts)t0=ts;var k=ts?Math.min(1,(ts-t0)/ms):0,e=slow?k:k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;pos=from+(i-from)*e;place();if(k<1)raf=requestAnimationFrame(step);else if(done)done()})(0);
}
function drawTrip(){
  var x=t(),c=S.term,T=TERMS[c],i=S.stage,r=riskAt(c,i),k=T.cost[i];
  $('#sky').setAttribute('fill',r==='S'?'#c4d8d5':'#f6dfa6');
  var w=$('#who');w.className='who '+r;w.textContent=x.riskOn+who(r);
  $('#sv').setAttribute('aria-label',x.st[i]+'. '+x.riskOn+who(r));
  face(S.hurt?(r==='S'||r==='B'?'scared':'proud'):'proud');
  $('#track').innerHTML='<div class="lb" aria-hidden="true"><b></b><span>'+x.cost+'</span><span>'+x.risk+'</span><span>'+x.orgS+'</span></div>'+x.st.map(function(s,j){var a=T.cost[j],b=riskAt(c,j);return '<button type="button" data-stage="'+j+'"'+(j===i?' aria-current="step"':'')+' aria-label="'+(j+1)+'. '+s+'. '+x.cost+': '+who(a)+'. '+x.risk+': '+who(b)+'. '+x.org+': '+who(a)+'"><b>'+(j+1)+'</b><i class="'+a+'"></i><i class="'+b+'"></i><i class="'+a+'"></i></button>'}).join('');
  var v='';
  if(S.hurt){v=r==='S'?x.loseS:(k==='S'?x.loseBpay:x.loseB);if(r==='B'&&T.ins)v+=x.insNote[T.ins];v='<p class="verdict">'+v+'</p>'}
  $('#now').innerHTML='<h3>'+(i+1)+'. '+x.st[i]+'</h3><dl><div><dt>'+x.costOn+'</dt><dd>'+who(k)+'</dd></div><div><dt>'+x.riskOn+'</dt><dd>'+who(r)+'</dd></div><div><dt>'+x.orgOn+'</dt><dd>'+who(at3('org',c,i))+'</dd></div></dl>'+v;
  $('#prev').disabled=i===0;$('#next').disabled=i===9;$('#play').textContent=S.play?x.pause:x.play;
}
function drawCard(){
  var x=t(),c=S.term,T=TERMS[c],d=x.t[c];
  all('[data-term]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.term===c)});
  $('#card').innerHTML='<div><span class="code c'+fc(c)+'">'+c+'</span><p class="full">'+d[0]+'<br><bdi dir="ltr" lang="en">'+T.full+'</bdi>'+(S.lang==='en'?'':'<br><bdi dir="ltr" lang="de">'+T.de+'</bdi>')+'</p><p class="simple">'+tx(d[1])+'</p><h3>'+x.write+'</h3><span class="contract c">'+c+' '+T.place+', Incoterms® 2020</span><p class="dl">'+dl(c,'y')+'</p></div>'
  +'<div><h3>'+x.use+'</h3><p>'+tx(d[2])+'</p><h3>'+x.warn+'</h3><p>'+tx(d[3])+'</p><dl class="facts">'
  +[[x.facts.main,who(T.cost[5])],[x.facts.exp,who(T.cost[3])],[x.facts.imp,who(T.cost[7])],[x.facts.ins,x.insT[T.ins||'none']]].map(function(f){return '<div><dt>'+f[0]+'</dt><dd>'+f[1]+'</dd></div>'}).join('')+'</dl></div>';
}
function stop(){clearTimeout(S.play);S.play=0}
function setStage(i){stop();S.stage=clamp(i,0,9);S.hurt=false;moveTo(S.stage);drawTrip()}
function setTerm(c){stop();S.term=c;S.hurt=false;$('#sv').innerHTML=world();place();drawTrip();drawCard();url();fire('term')}
function play(){
  if(S.play){stop();drawTrip();return}
  if(S.stage===9){S.stage=0;pos=0;place()}
  S.hurt=false;S.play=1;
  (function tick(){drawTrip();moveTo(S.stage,function(){if(!S.play)return;if(S.stage===9){stop();drawTrip();return}S.play=setTimeout(function(){S.stage++;tick()},1300)},1)})();
}
function drawTable(){all('[data-view]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.view===S.view)});$('#tb').innerHTML=table(S.view)}

/* ---------- مساعد الاختيار ---------- */
function drawWiz(focus){
  var x=t(),n=TREE;S.path.forEach(function(i){n=n.o[i][1]});
  var w=$('#wiz'),nav=S.path.length?'<button type="button" class="btn" data-w="back">'+x.back+'</button>':'';
  if(typeof n==='string')w.innerHTML='<h3>'+x.res+' <span class="res c'+fc(n)+'">'+n+'</span>'+x.t[n][0]+'</h3><p>'+tx(x.t[n][1])+'</p><div class="acts"><button type="button" class="btn y" data-go="'+n+'">'+x.see+'</button>'+dl(n)+nav+'<button type="button" class="btn" data-w="again">'+x.again+'</button></div><p class="fine">'+x.chNote+'</p>';
  else w.innerHTML='<h3>'+x.q[n.q]+'</h3><div class="opts">'+n.o.map(function(o,i){return '<button type="button" data-pick="'+i+'">'+((x.a[n.q]&&x.a[n.q][o[0]])||x[o[0]])+'</button>'}).join('')+'</div>'+(nav?'<div class="acts">'+nav+'</div>':'');
  if(focus)w.focus({preventScroll:true});
}
/* ---------- الاختبار ---------- */
function mood(m){$('#face').innerHTML=svg('-150 -115 300 230',A.parcel(m))}
function drawQuiz(focus){
  var x=t(),q=S.quiz,p=$('#qz');
  if(!q){mood('look');p.innerHTML='<div class="opts"><button type="button" data-lv="easy">'+x.easy+'</button><button type="button" data-lv="hard">'+x.hard+'</button></div>'}
  else{
    var Q=x.quiz[q.lv],n=Q.length,dots='<div class="dots" aria-hidden="true">'+Q.map(function(_,i){return '<i class="'+(q.a[i]==null?'':q.a[i]===Q[i][2]?'r':'w')+'"></i>'}).join('')+'</div>';
    if(q.i>=n){
      var s=q.a.filter(function(a,i){return a===Q[i][2]}).length,l=s===n?2:s>=3?1:0;mood(l?'proud':'look');
      p.innerHTML=dots+'<h3>'+x.score+': <span class="c">'+s+'/'+n+'</span></h3><p>'+tx(x.end[l])+'</p><div class="acts"><button type="button" class="btn y" data-lv="'+q.lv+'">'+x.retry+'</button><button type="button" class="btn" data-lv="'+(q.lv==='easy'?'hard':'easy')+'">'+x.other+'</button></div>';
      fire('score',{s:s,n:n});
    }else{
      var k=Q[q.i],a=q.a[q.i],done=a!=null;mood(!done?'look':a===k[2]?'proud':'scared');
      p.innerHTML=dots+'<p>'+x.question+' '+(q.i+1)+' '+x.of+' '+n+'</p><h3>'+tx(k[0])+'</h3><div class="opts">'+k[1].map(function(o,i){return '<button type="button" data-ans="'+i+'"'+(done?' disabled class="'+(i===k[2]?'ok':i===a?'no':'')+'"':'')+'>'+tx(o)+'</button>'}).join('')+'</div>'
       +(done?'<p class="fb" role="status"><b>'+(a===k[2]?x.right:x.wrong)+'</b> '+tx(k[3])+'</p><div class="acts"><button type="button" class="btn y" id="nq">'+(q.i+1<n?x.nextQ:x.finish)+'</button></div>':'');
      if(done){$('#nq').focus({preventScroll:true});return}
    }
  }
  if(focus)p.focus({preventScroll:true});
}
/* ---------- التشغيل ---------- */
function url(){try{history.replaceState(null,'','?lang='+S.lang+'&term='+S.term+location.hash)}catch(e){}}
function render(){
  stop();var h=document.documentElement;h.lang=S.lang;h.dir=S.lang==='ar'?'rtl':'ltr';document.title=t().title;
  $('#page').innerHTML=page();buildScene();drawTrip();drawCard();drawTable();drawWiz();drawQuiz();fire('page');
}
document.addEventListener('click',function(e){
  var b=e.target.closest('button');if(!b)return;var d=b.dataset;
  if(d.lang){var y=scrollY/document.body.scrollHeight;S.lang=d.lang;store('incoterms-lang',S.lang);render();url();document.documentElement.style.scrollBehavior='auto';scrollTo(0,y*document.body.scrollHeight);document.documentElement.style.scrollBehavior='';$('[data-lang="'+S.lang+'"]').focus({preventScroll:true})}
  else if(d.term)setTerm(d.term);
  else if(d.go){setTerm(d.go);setStage(0);$('#trip').scrollIntoView();$('[data-term="'+d.go+'"]').focus({preventScroll:true})}
  else if(d.stage){setStage(+d.stage);$('[data-stage="'+d.stage+'"]').focus({preventScroll:true})}
  else if(d.view){S.view=d.view;drawTable()}
  else if(d.pick){S.path.push(+d.pick);drawWiz(1)}
  else if(d.w){if(d.w==='back')S.path.pop();else S.path=[];drawWiz(1)}
  else if(d.lv){S.quiz={lv:d.lv,i:0,a:[]};drawQuiz(1)}
  else if(d.ans){S.quiz.a[S.quiz.i]=+d.ans;drawQuiz()}
  else if(b.id==='nq'){S.quiz.i++;drawQuiz(1)}
  else if(b.id==='prev')setStage(S.stage-1);
  else if(b.id==='next')setStage(S.stage+1);
  else if(b.id==='play')play();
  else if(b.id==='crash'){stop();moveTo(S.stage);S.hurt=true;drawTrip();var k=$('#shk');k.classList.remove('shake');void k.getBoundingClientRect();k.classList.add('shake')}
});
addEventListener('resize',measure);
var P=new URLSearchParams(location.search),l=P.get('lang')||store('incoterms-lang'),q=(P.get('term')||'').toUpperCase();
if(LANGS.indexOf(l)>=0)S.lang=l;if(TERMS[q])S.term=q;
render();
if(location.hash){var el=document.getElementById(location.hash.slice(1));if(el)el.scrollIntoView()}
})();

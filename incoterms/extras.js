/* الإضافات الاختيارية: مقارنة شرطين، مثال بالأرقام، رحلة بالطائرة أو بالشاحنة، ومشاركة نتيجة الاختبار.
   الملف مستقل: احذف سطري extras.css و extras.js من index.html فتعود الصفحة كما كانت. */
(function(){
'use strict';
var A=ART,g=A.g,CODES=Object.keys(TERMS),S=null;
var E={a:'FCA',b:'FOB',n:'FCA',open:'',mode:'sea',stage:0,play:0,hurt:false,score:null};
var quiet=matchMedia('(prefers-reduced-motion:reduce)');
function $(s,r){return (r||document).querySelector(s)}
function all(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function X3(){return EX[S.lang]}
function t(){return TXT[S.lang]}
function tx(s){return s.replace(/(?:EXW|FCA|FAS|FOB|CFR|CIF|CPT|CIP|DAP|DPU|DDP|Institute Cargo Clauses(?: [AC])?|Incoterms®?(?: 2020)?)(?![A-Za-z])/g,'<bdi dir="ltr">$&</bdi>')}
function who(k){return k==='S'?t().seller:t().buyer}

var EX={
ar:{more:'هل تريد أن تتعمّق أكثر؟',cmp:'قارن بين شرطين',num:'مثال بالأرقام',
 first:'الشرط الأول',second:'الشرط الثاني',mark:'المراحل المختلفة عليها إطار أبيض.',diff:'ما الفرق؟',same:'التوزيع في هذا المثال متطابق. الفرق في المكان الذي يسلّم فيه البائع البضاعة.',
 W:{S:'البائع',B:'المشتري'},sep:'، ',
 dc:function(a,p,b,q){return 'في '+a+' يدفع '+p+'، وفي '+b+' يدفع '+q+'.'},dr:function(a,p,b,q){return 'الخطر في '+a+' على '+p+'، وفي '+b+' على '+q+'.'},
 way:'وسيلة النقل',dw:function(s,o){return s+' للبحر والأنهار فقط. '+o+' لكل وسائل النقل، ومنها الحاويات.'},ins:'التأمين',di:function(a,p,b,q){return 'في '+a+': '+p+'. في '+b+': '+q+'.'},
 numP:'بضاعة قيمتها 10,000 €. بدّل الشرط وشاهد كيف تنتقل التكاليف من طرف إلى آخر.',duty:'جمارك الاستيراد (4% كمثال)',paid:'من يدفع تكاليف الرحلة؟',inv:'فاتورة البائع',invS:'البضاعة، ومعها تكاليف بقيمة ',extra:'يدفع المشتري فوقها بنفسه',total:'ما تكلّفه البضاعة للمشتري في النهاية',idea:'الفكرة:',ideaP:'المجموع يبقى تقريباً نفسه. الشرط لا يجعل الشحن مجانياً، بل يحدد من يدفعه أولاً ومن يرتّبه.',fine:'الأرقام مخترعة للتعليم، وضريبة الاستيراد غير محسوبة. في الواقع يضيف كل طرف ربحه ومخاطره إلى السعر.',
 mode:'وسيلة النقل',sea:'بالبحر',air:'بالطائرة',road:'بالشاحنة',hint:'FAS وFOB وCFR وCIF للبحر والأنهار فقط، لذلك لا يمكن اختيارها هنا.',
 stA:['التغليف في المصنع','التحميل على الشاحنة','النقل إلى المطار','التخليص الجمركي للتصدير','التحميل على الطائرة','النقل الرئيسي بالجو','التفريغ في مطار الوصول','جمارك الاستيراد والضرائب','النقل إلى مستودع المشتري','التفريغ عند المشتري'],
 stR:['التغليف في المصنع','التحميل على الشاحنة','التخليص الجمركي للتصدير','النقل الرئيسي بالشاحنة','عبور الحدود','جمارك الاستيراد والضرائب','النقل إلى مستودع المشتري','التفريغ عند المشتري'],
 znA:['المصنع: تغليف البضاعة','ساحة التحميل: على الشاحنة','نقل بري إلى المطار','دخول مطار الانطلاق','جمارك التصدير','مبنى الشحن: التسليم','التحميل على الطائرة','نقل جوي فوق الغيوم','الهبوط والتفريغ','مبنى الشحن في مطار الوصول','جمارك الاستيراد','الخروج من المطار','نقل بري إلى المشتري','مستودع المشتري: التفريغ'],
 znR:['المصنع: تغليف البضاعة','ساحة التحميل: على الشاحنة','جمارك التصدير','نقل بري دولي','المعبر الحدودي','جمارك الاستيراد','نقل بري إلى المشتري','مستودع المشتري: التفريغ'],
 share:'شارك نتيجتك',go:'مشاركة',save:'تنزيل الصورة',wa:'واتساب',alt:'صورة بنتيجتك في الاختبار',busy:'نجهّز الصورة…',
 im:['نتيجتي في اختبار','Incoterms','وأنت؟ جرّب الاختبار'],msg:function(r){return 'نتيجتي في اختبار Incoterms: '+r+'. وأنت؟ جرّب الاختبار:'}},
de:{more:'Willst du tiefer einsteigen?',cmp:'Zwei Klauseln vergleichen',num:'Beispiel mit Zahlen',
 first:'Erste Klausel',second:'Zweite Klausel',mark:'Stationen mit weißem Rahmen sind unterschiedlich.',diff:'Was ist der Unterschied?',same:'In diesem Beispiel ist die Aufteilung gleich. Der Unterschied liegt im Ort, an dem der Verkäufer die Ware übergibt.',
 W:{S:'der Verkäufer',B:'der Käufer'},sep:', ',
 dc:function(a,p,b,q){return 'Bei '+a+' zahlt '+p+', bei '+b+' '+q+'.'},dr:function(a,p,b,q){return 'Das Risiko trägt bei '+a+' '+p+', bei '+b+' '+q+'.'},
 way:'Transportart',dw:function(s,o){return s+' gilt nur für See und Binnenschiff. '+o+' passt für alle Transportarten, auch für Container.'},ins:'Versicherung',di:function(a,p,b,q){return 'Bei '+a+': '+p+'. Bei '+b+': '+q+'.'},
 numP:'Ware im Wert von 10.000 €. Wechsle die Klausel und sieh, wie die Kosten von einer Seite zur anderen wandern.',duty:'Einfuhrzoll (4 % als Beispiel)',paid:'Wer zahlt die Kosten der Reise?',inv:'Rechnung des Verkäufers',invS:'Ware und Kosten von ',extra:'Zahlt der Käufer zusätzlich selbst',total:'So viel kostet die Ware den Käufer am Ende',idea:'Merke:',ideaP:'Die Summe bleibt ungefähr gleich. Die Klausel macht den Transport nicht kostenlos. Sie legt fest, wer ihn zuerst bezahlt und wer ihn organisiert.',fine:'Die Zahlen sind zum Lernen erfunden, die Einfuhrumsatzsteuer ist nicht enthalten. In der Praxis rechnet jede Seite Gewinn und Risiko in den Preis ein.',
 mode:'Transportart',sea:'Schiff',air:'Flugzeug',road:'LKW',hint:'FAS, FOB, CFR und CIF gelten nur für See und Binnenschiff. Darum sind sie hier nicht wählbar.',
 stA:['Verpacken in der Fabrik','Verladen auf den LKW','Transport zum Flughafen','Ausfuhrabfertigung (Zoll)','Verladen in das Flugzeug','Haupttransport in der Luft','Entladen am Ankunftsflughafen','Einfuhrzoll und Steuern','Transport zum Lager des Käufers','Entladen beim Käufer'],
 stR:['Verpacken in der Fabrik','Verladen auf den LKW','Ausfuhrabfertigung (Zoll)','Haupttransport mit dem LKW','Grenzübertritt','Einfuhrzoll und Steuern','Transport zum Lager des Käufers','Entladen beim Käufer'],
 znA:['Fabrik: Ware verpacken','Ladehof: auf den LKW','Straßentransport zum Flughafen','Einfahrt in den Abgangsflughafen','Ausfuhrzoll','Frachthalle: Übergabe','Verladen in das Flugzeug','Lufttransport über den Wolken','Landung und Entladen','Frachthalle am Ankunftsflughafen','Einfuhrzoll','Ausfahrt aus dem Flughafen','Straßentransport zum Käufer','Lager des Käufers: Entladen'],
 znR:['Fabrik: Ware verpacken','Ladehof: auf den LKW','Ausfuhrzoll','Internationaler Straßentransport','Grenzübergang','Einfuhrzoll','Straßentransport zum Käufer','Lager des Käufers: Entladen'],
 share:'Ergebnis teilen',go:'Teilen',save:'Bild herunterladen',wa:'WhatsApp',alt:'Bild mit deinem Ergebnis',busy:'Bild wird vorbereitet…',
 im:['Mein Ergebnis im Quiz','Incoterms','Und du? Teste dich'],msg:function(r){return 'Mein Ergebnis im Incoterms-Quiz: '+r+'. Und du? Teste dich:'}},
en:{more:'Want to go deeper?',cmp:'Compare two terms',num:'Example with numbers',
 first:'First term',second:'Second term',mark:'Stops with a white frame are different.',diff:'What’s the difference?',same:'In this example the split is the same. The difference is the place where the seller hands over the goods.',
 W:{S:'the seller',B:'the buyer'},sep:', ',
 dc:function(a,p,b,q){return 'Under '+a+', '+p+' pays. Under '+b+', '+q+' pays.'},dr:function(a,p,b,q){return 'The risk is on '+p+' under '+a+' and on '+q+' under '+b+'.'},
 way:'Transport',dw:function(s,o){return s+' is only for sea and inland waterway. '+o+' works for every kind of transport, including containers.'},ins:'Insurance',di:function(a,p,b,q){return 'Under '+a+': '+p+'. Under '+b+': '+q+'.'},
 numP:'Goods worth €10,000. Switch the term and watch the costs move from one side to the other.',duty:'Import duty (4% as an example)',paid:'Who pays the costs of the journey?',inv:'Seller’s invoice',invS:'Goods plus costs of ',extra:'The buyer pays on top',total:'What the goods cost the buyer in the end',idea:'The point:',ideaP:'The total stays about the same. The term doesn’t make shipping free. It settles who pays for it first and who arranges it.',fine:'The numbers are made up for learning, and import VAT isn’t included. In practice each side adds its profit and risk to the price.',
 mode:'Transport',sea:'By sea',air:'By air',road:'By truck',hint:'FAS, FOB, CFR and CIF are only for sea and inland waterway, so you can’t choose them here.',
 stA:['Packing at the factory','Loading the truck','Transport to the airport','Export clearance (customs)','Loading the plane','Main transport by air','Unloading at the arrival airport','Import duty and taxes','Transport to the buyer’s warehouse','Unloading at the buyer’s'],
 stR:['Packing at the factory','Loading the truck','Export clearance (customs)','Main transport by truck','Crossing the border','Import duty and taxes','Transport to the buyer’s warehouse','Unloading at the buyer’s'],
 znA:['Factory: packing the goods','Loading yard: onto the truck','Road transport to the airport','Entering the departure airport','Export customs','Cargo hall: handover','Loading onto the plane','Air transport above the clouds','Landing and unloading','Cargo hall at the arrival airport','Import customs','Leaving the airport','Road transport to the buyer','Buyer’s warehouse: unloading'],
 znR:['Factory: packing the goods','Loading yard: onto the truck','Export customs','International road transport','Border crossing','Import customs','Road transport to the buyer','Buyer’s warehouse: unloading'],
 share:'Share your result',go:'Share',save:'Download image',wa:'WhatsApp',alt:'Image with your result',busy:'Preparing the image…',
 im:['My score in the quiz','Incoterms','What about you? Try it'],msg:function(r){return 'My score in the Incoterms quiz: '+r+'. What about you? Try it:'}}
};

/* ---------- مقارنة شرطين ---------- */
function risk(c,i){return i<TERMS[c].risk?'S':'B'}
function pills(n,cur,off){return '<div class="codes">'+CODES.map(function(c){return '<button type="button" class="pill c f'+TERMS[c].fam+'" data-x="'+n+'" data-v="'+c+'" aria-pressed="'+(c===cur)+'"'+(c===off?' disabled':'')+'>'+c+'</button>'}).join('')+'</div>'}
function cmp(){
  var x=t(),e=X3(),a=E.a,b=E.b,P=TERMS[a],Q=TERMS[b],d=[],seen={},L=[];
  function card(c,o){
    function row(l,f){return '<span>'+l+'</span>'+x.st.map(function(s,i){var k=f(c,i);return '<span class="'+k+(k!==f(o,i)?' df':'')+'"><span class="sr">'+(i+1)+': '+who(k)+'</span></span>'}).join('')}
    return '<div><span class="code c f'+TERMS[c].fam+'">'+c+'</span><p class="simple">'+tx(x.t[c][1])+'</p><div class="ln"><span></span>'+x.st.map(function(_,i){return '<span class="c">'+(i+1)+'</span>'}).join('')+row(x.cost,function(c,i){return TERMS[c].cost[i]})+row(x.risk,risk)+'</div><p class="lab">'+x.use+'</p><p>'+tx(x.t[c][2])+'</p></div>';
  }
  /* المراحل التي تختلف بالطريقة نفسها تُجمع في جملة واحدة */
  x.st.forEach(function(s,i){
    var c=P.cost[i]!==Q.cost[i],r=risk(a,i)!==risk(b,i),k=(c?'c'+P.cost[i]:'')+(r?'r'+risk(a,i):'');if(!k)return;
    if(!seen[k]){seen[k]={n:[],s:(c?e.dc(a,e.W[P.cost[i]],b,e.W[Q.cost[i]])+' ':'')+(r?e.dr(a,e.W[risk(a,i)],b,e.W[risk(b,i)]):'')};L.push(seen[k])}
    seen[k].n.push((i+1)+'. '+s);
  });
  L.forEach(function(o){d.push('<li><b>'+o.n.join(e.sep)+':</b> '+tx(o.s)+'</li>')});
  if(!P.sea!==!Q.sea)d.push('<li><b>'+e.way+':</b> '+tx(e.dw(P.sea?a:b,P.sea?b:a))+'</li>');
  if(P.ins!==Q.ins)d.push('<li><b>'+e.ins+':</b> '+tx(e.di(a,x.insT[P.ins||'none'],b,x.insT[Q.ins||'none']))+'</li>');
  if(!L.length)d.unshift('<li>'+e.same+'</li>');
  return '<h3>'+e.cmp+'</h3><p>'+e.mark+'</p><p class="lab">'+e.first+'</p>'+pills('a',a,b)+'<p class="lab">'+e.second+'</p>'+pills('b',b,a)+'<div class="vs">'+card(a,b)+card(b,a)+'</div><div class="diff"><h3>'+e.diff+'</h3><ul>'+d.join('')+'</ul></div>';
}

/* ---------- مثال بالأرقام (مبالغ مخترعة) ---------- */
var GOODS=10000,COST=[100,50,300,120,200,1500,250,0,400,50],INS=60,DUTY=.04;
function eur(v){return S.lang==='de'?v.toLocaleString('de-DE')+' €':S.lang==='en'?'€'+v.toLocaleString('en-US'):v.toLocaleString('en-US')+' €'}
function num(){
  var x=t(),e=X3(),c=E.n,T=TERMS[c],ins=T.ins?INS:0,s=0,b=0,k=COST.slice(),r='';
  k[7]=Math.round((GOODS+k.slice(0,6).reduce(function(m,v){return m+v},0)+ins)*DUTY);
  function row(l,p,v){if(p==='S')s+=v;else b+=v;return '<tr><td>'+l+'</td><td><span class="tag '+p+'">'+who(p)+'</span></td><td class="n">'+eur(v)+'</td></tr>'}
  k.forEach(function(v,i){r+=row(i===7?e.duty:x.st[i],T.cost[i],v)});
  if(ins)r+=row(e.ins,'S',ins);
  return '<h3>'+e.num+'</h3><p>'+e.numP+'</p>'+pills('n',c)+'<div class="bill"><table><tbody>'+r+'</tbody></table><div><b>'+e.paid+'</b><div class="sb" aria-hidden="true"><i class="S" style="flex:'+s+' 1 0">'+(s>700?who('S'):'')+'</i><i class="B" style="flex:'+b+' 1 0">'+(b>700?who('B'):'')+'</i></div>'
   +'<div class="sum" aria-live="polite"><div style="background:var(--GL)"><span>'+e.inv+'<small>'+e.invS+'<bdi dir="ltr">'+eur(s)+'</bdi></small></span><span class="n">'+eur(GOODS+s)+'</span></div><div style="background:var(--YL)"><span>'+e.extra+'</span><span class="n">'+eur(b)+'</span></div><div class="t"><span>'+e.total+'</span><span class="n">'+eur(GOODS+s+b)+'</span></div></div>'
   +'<p class="idea"><b>'+e.idea+'</b> '+e.ideaP+'</p><p class="fine">'+e.fine+'</p></div></div>';
}
function drawTools(){
  all('[data-x=open]').forEach(function(b){b.setAttribute('aria-expanded',b.dataset.v===E.open)});
  var p=$('#xp');p.hidden=!E.open;p.innerHTML=E.open==='cmp'?cmp():E.open==='num'?num():'';
}

/* ---------- رحلة الطائرة والشاحنة ---------- */
var GY=330,H=440,pos=0,raf=0,viewW=900,zoneNow='';
var M={
 air:{xs:[0,310,580,900,1400,1900,2420,2960,3260,3580],end:4040,map:[0,1,2,3,4,5,6,7,8,9],st:'stA',zn:'znA',place:'Shanghai Pudong Airport',
  z:[[150,0],[440,0],[610,0],[780,0],[960,0],[1200,0],[1560,1],[2260,1],[2590,1],[2830,1],[3000,2],[3110,2],[3440,2],[1e9,2]]},
 road:{xs:[0,310,680,1250,1820,2180,2620,2960],end:3420,map:[0,1,3,5,5,7,8,9],st:'stR',zn:'znR',place:'Shanghai, Seller’s Warehouse',
  z:[[150,0],[480,0],[850,0],[1650,1],[1980,1],[2340,2],[2800,2],[1e9,2]]}
};
function m(){return M[E.mode]}
function X(l){return S.lang==='ar'?-l:l}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
/* بالشاحنة يستلم الناقل البضاعة عند البائع بعد التحميل، فينتقل الخطر في FCA وCPT وCIP بعد المحطة الثانية */
function riskN(){var c=S.term;if(E.mode==='air')return TERMS[c].risk;if(TERMS[c].risk===4)return 2;return m().map.filter(function(i){return i<TERMS[c].risk}).length}
function rk(i){return i<riskN()?'S':'B'}
function ck(i){return TERMS[S.term].cost[m().map[i]]}
function lerp(p){var xs=m().xs,i=Math.min(xs.length-2,Math.floor(p));return xs[i]+(xs[i+1]-xs[i])*(p-i)}
function plane(){
  var f=A.parcel('proud'),eyes=f.slice(f.indexOf('<g transform="translate(0 -72)')).split(A.Y).join(A.W);
  return A.L('M150 -40L226 -124H258L236 -28Z',A.K,6,A.G)+[-120,70].map(function(x){return A.L('M'+x+' 44V74',A.K,9)+A.C(x,78,14,A.K,0)+A.C(x,78,6,A.W,0)}).join('')
   +A.L('M-250 10Q-240 -56 -150 -58H190Q250 -52 262 -24Q200 44 90 50H-160Q-236 48 -250 10Z',A.K,6,A.W)+[40,84,128,172].map(function(x){return A.R(x,-34,22,24,8,'#cfe0dc',7)}).join('')
   +A.L('M-20 20L76 70H128L84 20Z',A.K,6,A.O)+g(-142,4,.6,0,eyes);
}
function tower(){return A.R(-22,-190,44,190,5,A.Q,9)+A.L('M-52 -240H52L38 -186H-38Z',A.K,6,A.G)+A.R(-46,-256,92,18,6,A.K,0)+A.L('M0 -256V-292',A.K,6)}
function hall(){return A.L('M-150 0V-80Q0 -160 150 -80V0Z',A.K,6,A.W)+[-110,-50,10,70].map(function(x){return A.R(x,-62,40,62,4,'#cfe0dc',7)}).join('')}
function world(){
  var ar=S.lang==='ar',d=ar?function(x){return x}:A.flip,o=m(),xs=o.xs,n=riskN(),lab=t().flag,fw=lab.length*(ar?10.5:10.8)+30;
  function at(l,y,s,p){return g(X(l),y,s,0,d(p))}
  function span(a,b,y,h,f){return A.R(Math.min(X(a),X(b)),y,Math.abs(b-a),h,0,f,9)}
  var fx=n>=xs.length?xs[n-1]+72:(xs[n-1]+xs[n])/2,e=xs[xs.length-1],air=E.mode==='air';
  return '<rect id="xsky" x="'+(ar?-4300:-700)+'" y="-20" width="5000" height="480" fill="#d3e0dd"/>'
  +[-160,420,1100,1700,2250,2900,3500].filter(function(l){return l<o.end}).map(function(l,i){return at(l,64+(i%3)*22,.8,A.cloud())}).join('')
  +span(-560,4300,GY,200,'#e3d3ac')
  +(air?A.waves(Math.min(X(1690),X(2130)),Math.max(X(1690),X(2130)),GY+8,110)+[1200,2230].map(function(l){return span(l,l+400,GY+14,12,'#8b8f86')}).join('')
   +[-330,150,440,3130,3420,3990].map(function(l,i){return at(l,GY,.9+(i%2)*.25,A.tree())}).join('')
   +at(640,GY,1,A.barrier())+at(790,GY,1.05,A.customs())+at(1190,GY,1,tower())+at(1030,GY,.85,hall())
   +at(2640,GY,1,tower())+at(2760,GY,.7,hall())+at(2925,GY,1.05,A.customs())+at(3055,GY,1,A.barrier())
   :span(420,2800,GY+14,12,'#8b8f86')+[-330,150,480,930,1080,1330,1480,2020,2420,2560,2800,3380].map(function(l,i){return at(l,GY,.85+(i%3)*.2,A.tree())}).join('')
   +at(770,GY,1.05,A.customs())+at(1760,GY,1.1,A.barrier())+at(1900,GY,1,A.flag(A.O))+at(2270,GY,1.05,A.customs()))
  +at(-150,GY,1.05,A.factory())+at(84,GY-61,.4,A.flip(A.man({jac:A.G,arm:1})))+at(e+270,GY,1.15,A.house())+at(e+132,GY-61,.4,A.man({jac:A.Y,arm:1}))
  +'<g id="xA">'+d(A.truck())+'</g>'+(air?'<g id="xB">'+d(A.truck())+'</g><g id="xP"><g class="bob">'+g(0,0,.8,0,d(plane()))+'</g></g>':'')
  +g(X(fx),GY,1,0,A.L('M0 0V-215',A.K,8)+A.R(-fw/2,-250,fw,44,10,A.O,8)+'<text y="-221" text-anchor="middle" font-family="Cairo" font-weight="800" font-size="19" fill="'+A.W+'" direction="'+(ar?'rtl':'ltr')+'">'+lab+'</text>')
  +'<g id="xh"><g id="xk"></g></g>';
}
function planeY(l){var k=clamp((l-1400)/1020,0,1);return 256-46*Math.pow(Math.sin(k*Math.PI),.7)}
function py(p,l){
  var n=m().xs.length-1,lo=GY-39,tr=GY-105,f=p-Math.floor(p),i=Math.min(n-1,Math.floor(p));if(p>=n)f=1;
  function mix(a,b){return a+(b-a)*f-Math.sin(f*Math.PI)*70}
  if(i===0)return mix(lo,tr);if(i===n-1)return mix(tr,lo);
  if(E.mode==='air'){if(i===3)return mix(tr,planeY(1400)-85);if(p>=4&&p<=6)return planeY(l)-85;if(i===6)return mix(planeY(2420)-85,tr)}
  return tr;
}
function place(){
  var o=m(),xs=o.xs,n=xs.length,l=lerp(pos),x=X(l),half=viewW/2,a=X(-330),b=X(o.end),cam=clamp(X(l+(viewW>700?0:25)),Math.min(a,b)+half,Math.max(a,b)-half);
  $('#xsv').setAttribute('viewBox',(cam-half).toFixed(1)+' 0 '+viewW.toFixed(1)+' '+H);
  function put(id,l2,y){$(id).setAttribute('transform','translate('+X(l2).toFixed(1)+' '+y.toFixed(1)+')')}
  if(E.mode==='air'){put('#xA',clamp(l,xs[1],xs[3]),GY);put('#xB',clamp(l,xs[7],3400),GY);var pl=clamp(l,xs[4],xs[6]);put('#xP',pl,planeY(pl))}
  else put('#xA',clamp(l,xs[1],xs[n-1]-180),GY);
  $('#xh').setAttribute('transform','translate('+x.toFixed(1)+' '+py(pos,l).toFixed(1)+') scale(.41)');
  var z=$('#xz'),i=0,w=$('#xscene').clientWidth;while(l>o.z[i][0])i++;
  var key=S.lang+E.mode+i;if(zoneNow!==key||!z.firstChild){zoneNow=key;z.innerHTML='<small>'+t().ph[o.z[i][1]]+'</small><b>'+X3()[o.zn][i]+'</b>'}
  var h=z.offsetWidth/2+8;z.style.left=clamp((x-cam+half)/viewW*w,h,w-h)+'px';
}
function measure(){var b=$('#xscene');if(!b||!b.clientHeight)return;viewW=H*b.clientWidth/b.clientHeight;place()}
function moveTo(i,done,slow){
  cancelAnimationFrame(raf);
  var from=pos,d=Math.abs(i-from),t0=0,ms=quiet.matches?0:slow?Math.abs(lerp(i)-lerp(from))*7:Math.min(2200,750+d*260);
  if(!ms){pos=i;place();if(done)done();return}
  raf=requestAnimationFrame(function step(ts){if(!$('#xsv'))return;if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/ms),e=slow?k:k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;pos=from+(i-from)*e;place();if(k<1)raf=requestAnimationFrame(step);else if(done)done()});
}
function drawStage(){
  var x=t(),o=m(),st=X3()[o.st],i=E.stage,n=st.length,r=rk(i),k=ck(i),T=TERMS[S.term],v='';
  $('#xsky').setAttribute('fill',r==='S'?'#c4d8d5':'#f6dfa6');
  var w=$('#xw');w.className='who '+r;w.textContent=x.riskOn+who(r);
  $('#xsv').setAttribute('aria-label',st[i]+'. '+x.riskOn+who(r));
  $('#xk').innerHTML=A.parcel(E.hurt?'scared':'proud');
  $('#xt').className='track'+(n===8?' t8':'');
  $('#xt').innerHTML='<div class="lb" aria-hidden="true"><b></b><span>'+x.cost+'</span><span>'+x.risk+'</span><span>'+x.orgS+'</span></div>'+st.map(function(s,j){var a=ck(j),b=rk(j);return '<button type="button" data-x="st" data-v="'+j+'"'+(j===i?' aria-current="step"':'')+' aria-label="'+(j+1)+'. '+s+'. '+x.cost+': '+who(a)+'. '+x.risk+': '+who(b)+'. '+x.org+': '+who(a)+'"><b>'+(j+1)+'</b><i class="'+a+'"></i><i class="'+b+'"></i><i class="'+a+'"></i></button>'}).join('');
  if(E.hurt){v=r==='S'?x.loseS:(k==='S'?x.loseBpay:x.loseB);if(r==='B'&&T.ins)v+=x.insNote[T.ins];v='<p class="verdict">'+v+'</p>'}
  $('#xn').innerHTML='<h3>'+(i+1)+'. '+st[i]+'</h3><dl><div><dt>'+x.costOn+'</dt><dd>'+who(k)+'</dd></div><div><dt>'+x.riskOn+'</dt><dd>'+who(r)+'</dd></div><div><dt>'+x.orgOn+'</dt><dd>'+who(k)+'</dd></div></dl>'+v;
  $('[data-x=prev]').disabled=i===0;$('[data-x=next]').disabled=i===n-1;$('[data-x=play]').textContent=E.play?x.pause:x.play;
}
function halt(){clearTimeout(E.play);E.play=0}
function go(i){halt();E.stage=clamp(i,0,m().xs.length-1);E.hurt=false;moveTo(E.stage);drawStage()}
function play(){
  if(E.play){halt();drawStage();return}
  var last=m().xs.length-1;if(E.stage===last){E.stage=0;pos=0;place()}
  E.hurt=false;E.play=1;
  (function tick(){drawStage();moveTo(E.stage,function(){if(!E.play)return;if(E.stage===last){halt();drawStage();return}E.play=setTimeout(function(){E.stage++;tick()},1300)},1)})();
}
/* مكان التسليم في بطاقة FCA يناسب وسيلة النقل */
function cardPlace(){if(E.mode!=='sea'&&S.term==='FCA')$('#card .contract').textContent='FCA '+m().place+', Incoterms® 2020'}
function drawMode(){
  var sea=E.mode==='sea',x=t(),e=X3(),box=$('#xj');
  halt();cancelAnimationFrame(raf);
  $('#scene').parentNode.classList.toggle('off',!sea);
  all('[data-x=mode]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===E.mode)});
  all('.pick [data-term]').forEach(function(b){b.disabled=!sea&&!!TERMS[b.dataset.term].sea});
  if(sea){box.innerHTML='';return}
  E.stage=0;E.hurt=false;pos=0;zoneNow='';
  var ic=$('#prev').innerHTML,ic2=$('#next').innerHTML;
  box.innerHTML='<p class="xhint">'+tx(e.hint)+'</p><div class="stage"><div class="scene" id="xscene"><svg id="xsv" role="img" preserveAspectRatio="none">'+world()+'</svg><div class="who" id="xw"></div><div class="zone" id="xz" aria-hidden="true"></div></div><div class="track" id="xt"></div><div class="legend"><span><i class="S"></i>'+x.seller+'</span><span><i class="B"></i>'+x.buyer+'</span></div><div class="now" id="xn" aria-live="polite"></div><div class="ctl"><button type="button" class="btn sq" data-x="prev" aria-label="'+x.prev+'">'+ic+'</button><button type="button" class="btn sq" data-x="next" aria-label="'+x.next+'">'+ic2+'</button><button type="button" class="btn y" data-x="play"></button><button type="button" class="btn o" data-x="crash">'+x.crash+'</button></div></div>';
  measure();drawStage();cardPlace();
}
function setMode(v){
  if(S.play)$('#play').click();
  E.mode=v;if(v!=='sea'&&TERMS[S.term].sea)$('[data-term=FCA]').click();
  else if(v==='sea'&&S.term==='FCA')$('[data-term=FCA]').click();
  drawMode();
}

/* ---------- مشاركة النتيجة: صورة بمقاس الستوري ---------- */
var pic=null;
function art(ok){
  return '<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="'+A.Q+'"/><g opacity=".4">'+A.rays(540,980,A.Y)+'</g>'+g(540,1010,1.9,0,A.parcel(ok?'proud':'look'))+A.waves(-40,1140,1230,760)+'</svg>';
}
function makePic(done){
  var s=E.score,e=X3(),im=new Image(),ar=S.lang==='ar';
  im.onload=function(){
    Promise.all([document.fonts.load('900 90px Cairo',e.im[0]),document.fonts.load('900 90px Cairo','Aa'),document.fonts.load('800 90px "JetBrains Mono"','5/5')]).then(function(){
      var c=document.createElement('canvas'),q=c.getContext('2d');c.width=1080;c.height=1920;q.drawImage(im,0,0);q.textAlign='center';
      function w(s,y,z,col,f){q.direction=ar&&!f?'rtl':'ltr';do{q.font=(f?'800 ':'900 ')+z+'px '+(f||'Cairo');z-=4}while(q.measureText(s).width>940);q.fillStyle=col;q.fillText(s,540,y)}
      w(e.im[0],360,78,A.K);w(e.im[1],480,112,A.K);w(s.s+'/'+s.n,700,200,A.O,'"JetBrains Mono"');
      w(e.im[2],1400,80,A.Y);w('Hekmat-logistics',1500,46,A.W);
      c.toBlob(function(b){done(b,c)},'image/png');
    });
  };
  im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(art(s.s>=3));
}
function link(){return location.origin+location.pathname+'?lang='+S.lang}
function openShare(b){
  var e=X3(),box=$('#xs');b.remove();box.className='xs';box.innerHTML='<p role="status">'+e.busy+'</p>';
  makePic(function(blob){
    if(!box.isConnected)return;
    pic=new File([blob],'incoterms-quiz.png',{type:'image/png'});
    var u=URL.createObjectURL(blob),can=navigator.canShare&&navigator.canShare({files:[pic]}),msg=e.msg(E.score.s+'/'+E.score.n)+' '+link();
    box.innerHTML='<img src="'+u+'" width="1080" height="1920" alt="'+e.alt+'"><div class="acts">'+(can?'<button type="button" class="btn y" data-x="share">'+e.go+'</button>':'')+'<a class="btn'+(can?'':' y')+'" href="'+u+'" download="incoterms-quiz.png">'+e.save+'</a><a class="btn" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text='+encodeURIComponent(msg)+'">'+e.wa+'</a></div>';
  });
}

/* ---------- الربط بالصفحة ---------- */
document.addEventListener('inco',function(ev){
  S=ev.detail.S;var w=ev.detail.what,e=X3();
  if(w==='page'){
    var n=$('.note');
    n.insertAdjacentHTML('beforebegin','<div class="xt"><p>'+e.more+'</p><div class="xb"><button type="button" class="btn" data-x="open" data-v="cmp" aria-controls="xp">'+e.cmp+'</button><button type="button" class="btn" data-x="open" data-v="num" aria-controls="xp">'+e.num+'</button></div><div class="xp" id="xp" hidden></div></div>');
    $('.pick').insertAdjacentHTML('beforebegin','<div class="seg xm" role="group" aria-label="'+e.mode+'">'+['sea','air','road'].map(function(k){return '<button type="button" data-x="mode" data-v="'+k+'">'+e[k]+'</button>'}).join('')+'</div>');
    $('#scene').parentNode.insertAdjacentHTML('beforebegin','<div id="xj"></div>');
    drawTools();drawMode();
  }
  else if(w==='term'&&E.mode!=='sea'){
    if(TERMS[S.term].sea){E.mode='sea';drawMode()}
    else if($('#xsv')){halt();E.hurt=false;$('#xsv').innerHTML=world();moveTo(E.stage);place();drawStage();cardPlace()}
  }
  else if(w==='score'){
    E.score=ev.detail.d;
    $('#qz .acts').insertAdjacentHTML('beforeend','<button type="button" class="btn" data-x="pic">'+e.share+'</button>');
    $('#qz').insertAdjacentHTML('beforeend','<div id="xs"></div>');
  }
});
document.addEventListener('click',function(ev){
  var b=ev.target.closest('button[data-x]');if(!b)return;var k=b.dataset.x,v=b.dataset.v;
  if(k==='open'){E.open=E.open===v?'':v;drawTools()}
  else if(k==='a'||k==='b'||k==='n'){E[k]=v;drawTools();$('[data-x='+k+'][data-v='+v+']').focus({preventScroll:true})}
  else if(k==='mode')setMode(v);
  else if(k==='st'){go(+v);$('[data-x=st][data-v="'+v+'"]').focus({preventScroll:true})}
  else if(k==='prev')go(E.stage-1);
  else if(k==='next')go(E.stage+1);
  else if(k==='play')play();
  else if(k==='crash'){halt();moveTo(E.stage);E.hurt=true;drawStage();var h=$('#xk');h.classList.remove('shake');void h.getBoundingClientRect();h.classList.add('shake')}
  else if(k==='pic')openShare(b);
  else if(k==='share')navigator.share({files:[pic],text:X3().msg(E.score.s+'/'+E.score.n)+' '+link()}).catch(function(){});
});
addEventListener('resize',measure);
})();

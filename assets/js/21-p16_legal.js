/* ===== p16_legal.js ===== */
/* ================= الهوية وحقوق النشر وإخلاء المسؤولية =================
   يُستخدَم هذا الملف من كل شاشات الطباعة والتصدير في المنصة.
   استثناء مقصود: السيرة الذاتية ورسالة التقديم تُطبعان بلا علامة مائية ولا Footer،
   لأنهما مستندان شخصيان تُرسلهما إلى صاحب العمل — أي شعار عليهما يضرّك.
*/

const BRAND = {
  name: 'Hekmat-logistics',
  product: 'Karriere Navigator Deutschland',
  productAr: 'دليل المسار المهني في ألمانيا',
  year: new Date().getFullYear()
};

const COPY_DE = '© ' + BRAND.year + ' ' + BRAND.name + '. Alle Inhalte dieser Anwendung sind urheberrechtlich geschützt. ' +
  'Eine Vervielfältigung, Weitergabe, Veröffentlichung, kommerzielle Nutzung oder Erstellung eines vergleichbaren ' +
  'Angebots auf Grundlage der Inhalte dieser Anwendung ist ohne vorherige schriftliche Zustimmung nicht gestattet.';

const COPY_AR = '© ' + BRAND.year + ' ' + BRAND.name + '. جميع محتويات هذا التطبيق محمية بحقوق النشر. ' +
  'لا يُسمح بنسخها أو نقلها أو نشرها أو استخدامها تجاريًا أو بناء منتج مشابه على أساسها دون موافقة خطية مسبقة.';

const DISC_DE = 'Hinweis: Diese Anwendung dient ausschließlich der allgemeinen Information und Orientierung und stellt ' +
  'keine Rechts-, Finanz-, Steuer-, Berufs- oder sonstige Fachberatung dar. Trotz sorgfältiger Aufbereitung kann keine ' +
  'Gewähr für die Vollständigkeit, Richtigkeit oder Aktualität aller Inhalte übernommen werden. Nutzerinnen und Nutzer ' +
  'sind dafür verantwortlich, wichtige Informationen bei den jeweils zuständigen offiziellen Stellen zu überprüfen. ' +
  BRAND.name + ' übernimmt keine Haftung für Entscheidungen oder Folgen, die allein auf Grundlage der Inhalte dieser ' +
  'Anwendung getroffen werden.';

const DISC_AR = 'تنبيه: هذا التطبيق مخصص للمعلومات العامة والتوجيه فقط، وهو ليس استشارة قانونية ولا مالية ولا ضريبية ولا مهنية ' +
  'ملزمة. ورغم العناية في الإعداد، لا يمكن ضمان اكتمال أو صحة أو حداثة كل المحتويات. المستخدم مسؤول عن التحقق من ' +
  'المعلومات المهمة لدى الجهات الرسمية المختصة. ولا يتحمل ' + BRAND.name + ' أي مسؤولية عن قرارات أو نتائج تُتَّخذ ' +
  'استنادًا إلى محتوى هذا التطبيق وحده.';

const COPY_EN = '© ' + BRAND.year + ' ' + BRAND.name + '. All content of this application is protected by copyright. ' +
  'Copying, passing on, publishing, commercial use or building a similar product based on this content is not allowed without prior written consent.';

const DISC_EN = 'Note: This application is for general information and orientation only and is not legal, financial, tax, career or other ' +
  'professional advice. Although prepared with care, we cannot guarantee that all content is complete, correct or up to date. ' +
  'Users are responsible for checking important information with the responsible official bodies. ' + BRAND.name +
  ' accepts no liability for decisions or consequences based only on the content of this application.';

const DISC_SHORT_DE = 'Allgemeine Information, keine Rechts-, Finanz- oder Fachberatung. Angaben ohne Gewähr — bitte bei den zuständigen offiziellen Stellen prüfen.';
const DISC_SHORT_EN = 'General information, not legal, financial or professional advice. No guarantee: please check with the responsible official bodies.';
const DISC_SHORT_AR = 'معلومات عامة وليست استشارة قانونية أو مالية أو مهنية. المعلومات بلا ضمان — تحقّق منها لدى الجهات الرسمية المختصة.';

function deDatum(d){
  d = d || new Date();
  const p = n => (n<10?'0':'')+n;
  return p(d.getDate())+'.'+p(d.getMonth()+1)+'.'+d.getFullYear();
}

/* العلامة المائية: عناصر ثابتة تتكرر على كل صفحة عند الطباعة */
function wmLayer(){
  let cells = '';
  for(let i=0;i<12;i++) cells += '<span>'+BRAND.name+'</span>';
  return '<div class="wm" aria-hidden="true">'+cells+'</div>';
}

function lgL(){ return (typeof LANG!=='undefined' ? LANG : 'ar'); }
function docFooter(sources){
  const L = lgL();
  return '<div class="docfoot" aria-hidden="false">'+
    '<div class="df-brand">'+esc(BRAND.name)+' · '+esc(BRAND.product)+'</div>'+
    '<div class="df-c">'+esc(COPY_DE)+'</div>'+
    '<div class="df-d">'+(L==='ar' ? esc(DISC_SHORT_DE)+' — '+esc(DISC_SHORT_AR) : esc(L==='en'?DISC_SHORT_EN:DISC_SHORT_DE))+'</div>'+
    (sources&&sources.length? '<div class="df-s"><b>'+(L==='en'?'Sources:':'Quellen:')+'</b> '+
      sources.slice(0,3).map(s=>esc(String(s).split(':')[0].split('—')[0].trim())).join(' · ')+
      (sources.length>3? ' · +'+(sources.length-3)+(L==='en'?' — full list at the end of the file':' — vollständige Liste am Dateiende') : '')+'</div>' : '')+
  '</div>';
}

/* آخر صفحة قانونية كاملة داخل كل ملف */
function legalPage(sources){
  const L = lgL();
  if(L!=='ar'){
    const E = L==='en';
    const dt = '<p class="meta">'+(E?'Created on: ':'Erstellt am: ')+esc(deDatum())+'</p>';
    return '<section class="pagebreak legalpage">'+
      '<h2>'+(E?'Legal notices':'Rechtliche Hinweise')+'</h2>'+
      '<div class="box"><h3>'+(E?'Copyright':'Urheberrecht')+'</h3><p>'+esc(E?COPY_EN:COPY_DE)+'</p></div>'+
      '<div class="box"><h3>'+(E?'Disclaimer':'Haftungsausschluss')+'</h3><p>'+esc(E?DISC_EN:DISC_DE)+'</p></div>'+
      (sources&&sources.length?
        '<div class="box"><h3>'+(E?'Sources':'Quellen')+'</h3><ul>'+sources.map(s=>'<li class="de">'+esc(s)+'</li>').join('')+'</ul>'+dt+'</div>' : dt)+
    '</section>';
  }
  return '<section class="pagebreak legalpage">'+
    '<h2>Rechtliche Hinweise · إشعارات قانونية</h2>'+
    '<div class="box"><h3>Urheberrecht · حقوق النشر</h3>'+
      '<p class="de">'+esc(COPY_DE)+'</p>'+
      '<p>'+esc(COPY_AR)+'</p></div>'+
    '<div class="box"><h3>Haftungsausschluss · إخلاء المسؤولية</h3>'+
      '<p class="de">'+esc(DISC_DE)+'</p>'+
      '<p>'+esc(DISC_AR)+'</p></div>'+
    (sources&&sources.length?
      '<div class="box"><h3>Quellen · المصادر</h3><ul>'+sources.map(s=>'<li class="de">'+esc(s)+'</li>').join('')+'</ul>'+
      '<p class="meta">تاريخ إنشاء الملف · Erstellt am: '+esc(deDatum())+'</p></div>'
      : '<p class="meta">تاريخ إنشاء الملف · Erstellt am: '+esc(deDatum())+'</p>')+
  '</section>';
}

/* غلاف موحّد لكل مستند قابل للطباعة */
function docShell(o){
  const src = o.sources||[];
  let h = '<div class="pdf branded" dir="'+(typeof LANG!=='undefined' && LANG!=='ar' ? 'ltr' : 'rtl')+'">';   // German/English files read left to right
  h += wmLayer();
  h += docFooter(src);
  if(o.cover!==false){
    h += '<section class="cover">'+
      '<div class="meta">'+esc(BRAND.name)+' · '+esc(BRAND.product)+'</div>'+
      '<h1>'+esc(o.title)+'</h1>'+
      (o.sub?'<p style="font-size:12pt">'+esc(o.sub)+'</p>':'')+
      '<table style="margin-top:8mm; width:auto">'+
        (o.rows||[]).map(r=>'<tr><td>'+esc(r[0])+'</td><td>'+esc(r[1])+'</td></tr>').join('')+
        '<tr><td>تاريخ الإنشاء</td><td>'+esc(deDatum())+'</td></tr>'+
      '</table>'+
      (lgL()==='ar' ? '<p class="meta" style="margin-top:10mm">'+esc(DISC_SHORT_AR)+'</p>'+
      '<p class="meta de">'+esc(DISC_SHORT_DE)+'</p>' : '<p class="meta" style="margin-top:10mm">'+esc(lgL()==='en'?DISC_SHORT_EN:DISC_SHORT_DE)+'</p>')+
    '</section>';
  } else {
    h += '<section class="docheadline"><div class="meta">'+esc(BRAND.name)+' · '+esc(BRAND.product)+' · '+esc(deDatum())+'</div>'+
      '<h1 style="font-size:18pt">'+esc(o.title)+'</h1>'+
      (o.sub?'<p class="meta">'+esc(o.sub)+'</p>':'')+'</section>';
  }
  h += o.body||'';
  h += legalPage(src);
  h += '</div>';
  return h;
}

/* اطبع مستندًا موحّد الهوية */
function printDoc(o){ printBlock(docShell(o)); }

/* فقرات حقوق النشر داخل ملفات Word */
function legalParas(sources){
  const P = [], L = (typeof LANG!=='undefined' ? LANG : 'ar');
  P.push(wp({ t:'', sz:9, after:200 }));
  if(L==='ar'){
    P.push(wp({ t:'Rechtliche Hinweise · إشعارات قانونية', b:true, sz:11, rule:true, before:180, after:80 }));
    P.push(wp({ t:BRAND.name+' · '+BRAND.product, b:true, sz:9.5, color:'0B2A5B', after:60 }));
    P.push(wp({ t:COPY_DE, sz:8.5, color:'444444', after:50 }));
    P.push(wp({ t:COPY_AR, sz:8.5, color:'444444', after:80 }));
    P.push(wp({ t:DISC_DE, sz:8.5, color:'444444', after:50 }));
    P.push(wp({ t:DISC_AR, sz:8.5, color:'444444', after:80 }));
  } else {
    P.push(wp({ t:L==='en'?'Legal notices':'Rechtliche Hinweise', b:true, sz:11, rule:true, before:180, after:80 }));
    P.push(wp({ t:BRAND.name+' · '+BRAND.product, b:true, sz:9.5, color:'0B2A5B', after:60 }));
    P.push(wp({ t:L==='en'?COPY_EN:COPY_DE, sz:8.5, color:'444444', after:50 }));
    P.push(wp({ t:L==='en'?DISC_EN:DISC_DE, sz:8.5, color:'444444', after:80 }));
  }
  if(sources && sources.length){
    P.push(wp({ t:L==='ar'?'Quellen · المصادر:':(L==='en'?'Sources:':'Quellen:'), b:true, sz:9, after:40 }));
    sources.forEach(s=> P.push(wp({ t:'•  '+s, sz:8.5, color:'444444', ind:true, after:20 })));
  }
  P.push(wp({ t:(L==='ar'?'Erstellt am · تاريخ الإنشاء: ':(L==='en'?'Created on: ':'Erstellt am: '))+deDatum(), sz:8.5, color:'444444', before:60 }));
  return P;
}

/* ترويسة موحّدة لملفات Word */
function docHeadParas(title, sub){
  const P = [];
  P.push(wp({ t:BRAND.name+' · '+BRAND.product, sz:9.5, b:true, color:'0B2A5B', after:30 }));
  P.push(wp({ t:title, b:true, sz:17, after:40 }));
  if(sub) P.push(wp({ t:sub, sz:10.5, color:'444444', after:60 }));
  P.push(wp({ t:deDatum(), sz:9, color:'666666', after:140, rule:true }));
  return P;
}

/* حفظ ملف Word مع الهوية وحقوق النشر تلقائيًا */
async function saveDocx(filename, title, sub, bodyParas, sources, fallbackText){
  const paras = docHeadParas(title, sub).concat(bodyParas, legalParas(sources));
  const L = (typeof LANG!=='undefined' ? LANG : 'ar');
  const txt = (fallbackText!=null? fallbackText : title) + '\n\n' + (L==='ar' ? COPY_DE + '\n' + COPY_AR + '\n\n' + DISC_DE + '\n' + DISC_AR : (L==='en' ? COPY_EN + '\n\n' + DISC_EN : COPY_DE + '\n\n' + DISC_DE));
  await saveFile(filename, docxBlob(paras), txt);
}

/* ================= شاشة: حقوق النشر والاستخدام ================= */
SCREENS.legal = function(){
  let h = pageHead('حقوق النشر والاستخدام','إشعار حقوق النشر وإخلاء المسؤولية الخاصان بهذه المنصة، بالألمانية والعربية.','Recht & Nutzung');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';

  h += '<div class="note warn">'+ic('alert',18)+'<div><b>هذه المنصة أداة مساعدة وتعلّم — وليست جهة رسمية.</b> كل معلومة قانونية أو مالية أو تتعلق بالإقامة والاعتراف بالشهادات يجب أن تُراجَع لدى الجهة الرسمية المختصة قبل أي قرار. الروابط الرسمية موجودة في قسم «المصادر الرسمية».</div></div>';

  h += '<div class="card pad-lg"><h2 style="margin-bottom:6px">'+esc(BRAND.name)+'</h2>'+
    '<p class="small muted">'+esc(BRAND.product)+' — '+esc(BRAND.productAr)+'</p></div>';

  h += '<div class="card pad-lg"><h3>Urheberrecht · حقوق النشر</h3>'+
    '<p class="de small" style="margin-top:10px; line-height:1.9">'+esc(COPY_DE)+'</p>'+
    '<p class="small" style="margin-top:12px; line-height:1.9">'+esc(COPY_AR)+'</p>'+
    '<div class="row" style="margin-top:14px"><button class="btn soft sm" onclick="copyText(\''+js(COPY_DE)+'\',\'تم نسخ نص حقوق النشر\')">انسخ النص الألماني</button></div></div>';

  h += '<div class="card pad-lg"><h3>Haftungsausschluss · إخلاء المسؤولية</h3>'+
    '<p class="de small" style="margin-top:10px; line-height:1.9">'+esc(DISC_DE)+'</p>'+
    '<p class="small" style="margin-top:12px; line-height:1.9">'+esc(DISC_AR)+'</p></div>';

  h += '<div class="card pad-lg"><h3>ماذا يعني هذا عمليًا؟</h3><ul class="ticks" style="margin-top:10px">'+
    '<li>المنصة <b>لا تقدّم استشارة قانونية</b> عن حالتك الشخصية — للاستشارة القانونية راجع محاميًا أو مركز استشارات معتمدًا.</li>'+
    '<li>المنصة <b>لا تقدّم استشارة مالية أو ضريبية</b> — للأرقام الملزمة راجع محاسبًا قانونيًا (Steuerberater).</li>'+
    '<li>المنصة <b>ليست بديلًا عن وكالة العمل أو مكتب الأجانب أو الغرف المهنية</b>.</li>'+
    '<li>القوانين والرواتب وشروط القبول <b>تتغير</b> — تاريخ آخر تحقق مذكور في كل بطاقة مصدر.</li>'+
    '<li>الأرقام المعروضة عن الرواتب تأتي من مصادر خارجية موثوقة ونفتحها لك مباشرة — <b>لا نخترع أي رقم</b>.</li>'+
    '<li>بياناتك (السيرة الذاتية، الإجابات، الملاحظات) <b>تبقى في متصفحك</b> ولا تُرسل إلى أي خادم من داخل المنصة.</li>'+
    '</ul></div>';

  h += '<div class="card pad-lg"><h3>حقوق النشر داخل الملفات التي تنزّلها</h3>'+
    '<p class="small muted" style="margin-top:8px; line-height:1.9">كل ملف PDF أو Word تُنشئه من المنصة يحتوي على اسم '+esc(BRAND.name)+' وعلامة مائية خفيفة في الخلفية و Footer فيه حقوق النشر وإخلاء المسؤولية والمصادر وتاريخ الإنشاء.</p>'+
    '<div class="note info" style="margin-top:12px">'+ic('info',18)+'<div><b>استثناء مقصود:</b> السيرة الذاتية (Lebenslauf) ورسالة التقديم (Anschreiben) تُطبعان <b>بلا علامة مائية وبلا Footer</b>. هذان مستندان شخصيان تُرسلهما إلى صاحب العمل، وأي شعار غريب عليهما يضرّ فرصتك.</div></div>'+
    '<div class="row" style="margin-top:14px"><button class="btn" onclick="printLegal()">'+ic('download',16)+'اطبع الإشعارات القانونية</button>'+
    '<button class="btn soft" onclick="dlLegalDocx()">نزّل كملف Word</button></div></div>';

  h += '<div class="card pad-lg"><h3>محتوى الطرف الثالث</h3>'+
    '<p class="small muted" style="margin-top:8px; line-height:1.9">أسماء المؤسسات والمنصات المذكورة في المنصة (Bundesagentur für Arbeit، IHK، HWK، LinkedIn، XING، kununu، StepStone، Indeed وغيرها) هي علامات تجارية تعود لأصحابها، وتُذكر هنا للإحالة والتعريف فقط. لا توجد أي علاقة رعاية أو شراكة بينها وبين هذه المنصة، ونحن لا ننسخ تصاميمها أو نصوصها — نضع روابط رسمية فقط.</p></div>';

  h += '</div>';
  return h;
};

function legalDocBody(){
  return '<section><h2>Über diese Anwendung · عن هذه المنصة</h2>'+
    '<div class="box"><p class="de">'+esc(BRAND.name)+' — '+esc(BRAND.product)+'</p>'+
    '<p>منصة للمعلومات والتوجيه المهني في ألمانيا: المهن والتدريب المهني، المقابلات، البحث عن عمل، الرواتب، اللغة المهنية، التطوع، والإقامة.</p></div></section>';
}
function printLegal(){ printDoc({ title:'الإشعارات القانونية · Rechtliche Hinweise', sub:BRAND.name+' — '+BRAND.product, body:legalDocBody(), cover:false }); }
async function dlLegalDocx(){
  const P = [];
  P.push(wp({ t:'Über diese Anwendung · عن هذه المنصة', b:true, sz:13, rule:true, after:80 }));
  P.push(wp({ t:BRAND.name+' — '+BRAND.product, sz:11, after:60 }));
  P.push(wp({ t:'منصة للمعلومات والتوجيه المهني في ألمانيا.', sz:10.5, after:100 }));
  await saveDocx('Rechtliche_Hinweise_'+BRAND.name+'.docx', 'Rechtliche Hinweise · الإشعارات القانونية', BRAND.name, P, [], 'Rechtliche Hinweise');
}

/* شريط سفلي داخل التطبيق نفسه */
function appFooter(){
  /* compact: name + ©, one short disclaimer in the page language, links. The full texts stay on the «legal» page. */
  const T = (ar,de,en) => typeof ufT==='function' ? ufT(ar,de,en) : ar;
  return '<footer class="appfoot noprint">'+
    '<div class="wrap">'+
      '<div class="af-top"><span class="af-brand">'+esc(BRAND.name)+'</span>'+
        '<span class="af-c">© '+BRAND.year+' · '+T('جميع الحقوق محفوظة','Alle Rechte vorbehalten','All rights reserved')+'</span></div>'+
      '<p class="af-d">'+T(esc(DISC_SHORT_AR), esc(DISC_SHORT_DE), 'General information, not legal, financial or professional advice. No guarantee: please check with the responsible official bodies.')+'</p>'+
      '<div class="af-links">'+
        '<button class="linkbtn" onclick="go(\'legal\')">'+T('حقوق النشر وإخلاء المسؤولية','Urheberrecht und Haftung','Copyright and disclaimer')+'</button>'+
        '<span class="dot-s"></span>'+
        '<button class="linkbtn" onclick="go(\'impressum\')">Impressum</button>'+
        '<span class="dot-s"></span>'+
        '<button class="linkbtn" onclick="go(\'datenschutz\')">Datenschutz</button>'+
        '<span class="dot-s"></span>'+
        (typeof KN_PAY!=='undefined' && KN_PAY ?
          '<button class="linkbtn" onclick="go(\'bedingungen\')">Nutzungsbedingungen</button><span class="dot-s"></span>'+
          '<button class="linkbtn" onclick="go(\'kuendigen\')">Verträge hier kündigen</button><span class="dot-s"></span>' : '')+
        '<button class="linkbtn" onclick="go(\'sources\')">'+T('المصادر الرسمية','Offizielle Quellen','Official sources')+'</button>'+
      '</div>'+
    '</div>'+
  '</footer>';
}

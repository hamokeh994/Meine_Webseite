/* ===== p44 · Phase 4 — "ابحث عن جامعة": ANABIN/ZAB bar, search engine, subjects in Arabic, regulated vs non-regulated professions ===== */
const UNI_ORIG_STUDIUM = SCREENS.studium;                    // original Studium screen (kept, shown in the last tab)
const UNI_ST = { BW:'بادن-فورتمبيرغ', BY:'بافاريا', BE:'برلين', BB:'براندنبورغ', HB:'بريمن', HH:'هامبورغ', HE:'هسن', MV:'مكلنبورغ-فوربومرن', NI:'ساكسونيا السفلى', NW:'شمال الراين-وستفاليا', RP:'راينلاند-بفالتس', SL:'سارلاند', SN:'ساكسونيا', ST:'ساكسونيا-أنهالت', SH:'شليسفيغ-هولشتاين', TH:'تورينغن' };
const UNI_ST_DE = { BW:'Baden-Württemberg', BY:'Bayern', BE:'Berlin', BB:'Brandenburg', HB:'Bremen', HH:'Hamburg', HE:'Hessen', MV:'Mecklenburg-Vorpommern', NI:'Niedersachsen', NW:'Nordrhein-Westfalen', RP:'Rheinland-Pfalz', SL:'Saarland', SN:'Sachsen', ST:'Sachsen-Anhalt', SH:'Schleswig-Holstein', TH:'Thüringen' };
const UNI_REG = { north:['شمال ألمانيا',['HH','HB','SH','NI','MV']], east:['شرق ألمانيا',['BE','BB','SN','ST','TH']], west:['غرب ألمانيا',['NW','RP','SL']], mid:['وسط ألمانيا',['HE']], south:['جنوب ألمانيا',['BY','BW']] };
const UNI_KIND = { uni:['جامعة حكومية','Staatliche Universität','uk-uni'], hs:['Hochschule / Fachhochschule (HAW)','Hochschule für angewandte Wissenschaften','uk-hs'], privat:['جامعة خاصة','Private Hochschule','uk-priv'] };
const UNI_PRIV_WARN = 'جامعة خاصة – الدراسة برسوم دراسية، وقد تكون التكاليف مرتفعة.';
const UNI_FACH = [
 ['علوم الحاسوب','Informatik','دراسة البرمجة والخوارزميات والأنظمة وقواعد البيانات والذكاء الاصطناعي.','بكالوريوس 6–7 فصول؛ رياضيات قوية؛ غالبًا بالألمانية، وبعض الماجستيرات بالإنجليزية.'],
 ['هندسة الميكانيك','Maschinenbau','تصميم الآلات والمحركات وأنظمة الإنتاج.','بكالوريوس 6–7 فصول؛ رياضيات وفيزياء؛ تدريب عملي (Praktikum) مطلوب غالبًا.'],
 ['الهندسة الكهربائية','Elektrotechnik und Informationstechnik','الدوائر والطاقة والاتصالات والتحكم الآلي.','بكالوريوس 6–7 فصول؛ رياضيات وفيزياء.'],
 ['هندسة الميكاترونيك','Mechatronik','دمج الميكانيك والكهرباء والبرمجة في الأنظمة الذكية والروبوتات.','غالبًا في الجامعات التطبيقية (HAW) والتقنية.'],
 ['الهندسة المدنية','Bauingenieurwesen','تصميم وتنفيذ المباني والجسور والطرق والبنية التحتية.','بكالوريوس 6–7 فصول؛ تدريب عملي.'],
 ['العمارة','Architektur','تصميم المباني والمدن؛ مشاريع تصميم كثيرة.','غالبًا اختبار قبول أو ملف أعمال؛ عدد المقاعد محدود.'],
 ['هندسة الصناعة والاقتصاد','Wirtschaftsingenieurwesen','تجمع الهندسة وإدارة الأعمال.','بكالوريوس 6–7 فصول؛ شائعة في الجامعات التطبيقية.'],
 ['علوم الحاسوب الاقتصادية','Wirtschaftsinformatik','تقنية المعلومات في خدمة الشركات والأعمال.','بكالوريوس 6–7 فصول؛ توازن بين البرمجة والإدارة.'],
 ['إدارة الأعمال','Betriebswirtschaftslehre (BWL)','المحاسبة والتسويق والتمويل والإدارة.','بكالوريوس 6–7 فصول؛ شائع جدًا؛ قبول مقيّد (NC) في بعض الجامعات.'],
 ['الاقتصاد','Volkswirtschaftslehre (VWL)','الاقتصاد الكلي والجزئي والإحصاء والسياسات الاقتصادية.','أكثر نظرية ورياضيات من BWL.'],
 ['الطب البشري','Humanmedizin','دراسة الطب لمزاولة المهنة طبيبًا.','مقيّد بشدة؛ يُقدَّم عبر مؤسسة Hochschulstart؛ يحتاج ألمانية متقدمة؛ مهنة منظّمة.'],
 ['طب الأسنان','Zahnmedizin','دراسة طب الأسنان.','مقيّد بالقبول؛ مهنة منظّمة.'],
 ['الصيدلة','Pharmazie','الأدوية وتركيبها واستعمالها.','غالبًا مقيّد بالقبول؛ تدريب عملي؛ مهنة منظّمة.'],
 ['التمريض والعلوم الصحية','Pflegewissenschaft / Pflege (dual)','قيادة الرعاية التمريضية والبحث فيها؛ كما يوجد تمريض دراسة مزدوجة.','يوجد أيضًا مسار تدريب مهني (Pflegefachmann/-frau) غير جامعي.'],
 ['علم النفس','Psychologie','السلوك البشري والبحث والتشخيص.','قبول مقيّد (NC) شبه دائم؛ الممارسة العلاجية تحتاج ماجستير وتأهيلًا إضافيًا.'],
 ['القانون','Rechtswissenschaft (Jura)','الدراسة الحقوقية للقاضي والمحامي.','يُنهى بالامتحان الحكومي (Staatsexamen)، لا بكالوريوس؛ ألمانية متقدمة جدًا.'],
 ['علوم التربية والتدريس','Lehramt / Erziehungswissenschaft','تأهيل المعلمين للمدارس أو دراسة علوم التربية.','يختلف النظام من ولاية لأخرى؛ مهنة منظّمة.'],
 ['العمل الاجتماعي','Soziale Arbeit','دعم الأفراد والأسر والفئات الضعيفة.','تُدرَّس غالبًا في الجامعات التطبيقية.'],
 ['الفيزياء','Physik','قوانين الطبيعة والمادة والطاقة.','رياضيات كثيفة.'],
 ['الكيمياء','Chemie','المواد والتفاعلات والمخابر.','عملي كثيف في المخابر.'],
 ['الأحياء','Biologie','علوم الحياة والجينات والبيئة.','قبول مقيّد في بعض الجامعات.'],
 ['الرياضيات','Mathematik','الجبر والتحليل والإحصاء.','نظري جدًا؛ تفتح أبوابًا في التقنية والمال.'],
 ['علوم البيانات','Data Science','الإحصاء والبرمجة وتعلم الآلة لتحليل البيانات.','غالبًا ماجستير؛ بعض البرامج بالإنجليزية.'],
 ['التقنية الحيوية','Biotechnologie','التطبيقات الصناعية والطبية للكائنات الحية.','يجمع الأحياء والهندسة.'],
 ['علوم البيئة','Umweltwissenschaften','البيئة والموارد والاستدامة.','متعدد التخصصات.'],
 ['هندسة الطاقة','Energietechnik / Erneuerbare Energien','الطاقة الكهربائية والمتجددة.','مطلوبة في سوق العمل.'],
 ['هندسة المركبات','Fahrzeugtechnik','تصميم وتطوير السيارات وأنظمتها.','شائعة في جنوب ألمانيا.'],
 ['اللوجستيك','Logistik / Supply Chain Management','سلاسل الإمداد والنقل والمخازن.','تتوفر دراسة مزدوجة (dual) كثيرًا.'],
 ['العلوم السياسية','Politikwissenschaft','الأنظمة السياسية والعلاقات الدولية.','قراءة وكتابة كثيرة بالألمانية.'],
 ['الإعلام والاتصال','Medien- und Kommunikationswissenschaft','الإعلام والصحافة والتواصل.','قبول مقيّد غالبًا.'],
 ['الألمانية كلغة أجنبية','Deutsch als Fremdsprache (DaF)','تعليم الألمانية لغير الناطقين بها.','مناسب لمن يريد التدريس.'],
 ['الأدب والدراسات الإسلامية والعربية','Islamwissenschaft / Arabistik','لغة وثقافة وتاريخ العالم العربي والإسلامي.','يوجد في عدد من الجامعات.'],
 ['التاريخ','Geschichte','دراسة التاريخ ومناهج البحث.','نظري.'],
 ['علوم الزراعة','Agrarwissenschaften','الإنتاج الزراعي والحيواني والتقنيات.','متوفر في عدد محدود من الجامعات.'],
 ['علوم الأغذية','Lebensmitteltechnologie','تقنية إنتاج وسلامة الغذاء.','تطبيقي.'],
 ['التصميم','Design (Kommunikations- / Produktdesign)','التصميم الجرافيكي والمنتجات.','غالبًا اختبار قبول وملف أعمال.'],
 ['السياحة والضيافة','Tourismusmanagement / Hospitality','إدارة الفنادق والسياحة.','كثير منها في جامعات خاصة أو تطبيقية.']
];
const UNI_LINKS = { hsk:'https://www.hochschulkompass.de/studium/studiengangsuche.html', hskHome:'https://www.hochschulkompass.de/home.html', ua:'https://www.uni-assist.de/', hs:'https://www.hochschulstart.de/', anabin:'https://anabin.kmk.org/anabin.html', zab:'https://zab.kmk.org/de/zeugnisbewertung', zabAntrag:'https://zab.kmk.org/de/zeugnisbewertung/antrag', zabGeb:'https://zab.kmk.org/de/zeugnisbewertung/gebuehren', zabCheck:'https://zab.kmk.org/de/app/pre-check', zabDab:'https://zab.kmk.org/de/dab', anerk:'https://www.anerkennung-in-deutschland.de/html/de/index.php', fosa:'https://www.ihk-fosa.de/', mig:'https://www.make-it-in-germany.com/de/visum-aufenthalt/anerkennung' };

var UNIT = 'search', UNIF = { st:'all', reg:'all', kind:'all', q:'', fach:'all' }, UNIOPEN = { anabin:false, zab:false };
function uniTab(t){ UNIT = t; rerender(); try{ window.scrollTo(0,0); document.querySelector('.colmain').scrollTo({top:0}); }catch(e){} }
function uniSet(k,v){ UNIF[k] = v; if(k==='reg') UNIF.st='all'; if(k==='st') UNIF.reg='all'; const el=document.getElementById('uniRes'); if(el && k!=='q') rerender(); else if(el) el.innerHTML = uniResHtml(); }
function uniToggle(k){ UNIOPEN[k] = !UNIOPEN[k]; rerender(); }
function uniFiltered(){
  const q = UNIF.q.trim().toLowerCase();
  return UNIS.filter(u=>{
    if(UNIF.st!=='all' && u.st!==UNIF.st) return false;
    if(UNIF.reg!=='all' && UNI_REG[UNIF.reg][1].indexOf(u.st)<0) return false;
    if(UNIF.kind!=='all' && u.kind!==UNIF.kind) return false;
    if(q && (u.name+' '+u.city+' '+UNI_ST_DE[u.st]+' '+UNI_ST[u.st]).toLowerCase().indexOf(q)<0) return false;
    return true;
  });
}
function uniBtn(url,t,primary){ return url? '<a class="btn'+(primary?'':' soft')+' sm" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+t+' '+ic('ext',12)+'</a>' : ''; }
function uniCard(u,i){
  const k = UNI_KIND[u.kind];
  return '<div class="entity unicard '+k[2]+'"><div class="body">'+
    '<div class="bftop"><span class="tag unik '+k[2]+'">'+esc(k[0])+'</span><span class="tag ghost">'+esc(UNI_ST[u.st])+'</span></div>'+
    '<h3 style="margin-top:8px">'+esc(u.name)+'</h3><p class="small muted">'+esc(u.city)+' · <span class="de">'+esc(UNI_ST_DE[u.st])+'</span></p>'+
    (u.kind==='privat'?'<div class="note warn" style="margin-top:10px">'+ic('alert',16)+'<div><b>'+esc(UNI_PRIV_WARN)+'</b></div></div>':'')+
    '<div class="row" style="margin-top:12px; flex-wrap:wrap"><button class="btn sm" onclick="uniOpen('+UNIS.indexOf(u)+')">تفاصيل الجامعة</button>'+uniBtn(u.url,'الموقع الرسمي')+'</div>'+
  '</div></div>';
}
function uniResHtml(){
  const L = uniFiltered();
  const c = {uni:0,hs:0,privat:0}; L.forEach(u=>c[u.kind]++);
  let h = '<p class="small muted" style="margin:2px 0 12px"><b>'+num(L.length)+'</b> نتيجة — '+num(c.uni)+' جامعات حكومية · '+num(c.hs)+' <span class="de">Hochschulen / FH</span> · '+num(c.privat)+' خاصة</p>';
  if(!L.length) return h + '<div class="empty">'+ic('search',28)+'<h3>لا توجد نتائج</h3><p class="small muted">غيّر الولاية أو النوع، أو امسح كلمة البحث.</p><button class="btn" onclick="uniReset()">امسح الفلاتر</button></div>';
  return h + '<div class="grid c2">'+L.map(uniCard).join('')+'</div>';
}
function uniReset(){ UNIF = { st:'all', reg:'all', kind:'all', q:'', fach:'all' }; rerender(); }
function uniOpen(i){
  const u = UNIS[i], k = UNI_KIND[u.kind], priv = u.kind==='privat';
  const row = (a,b)=>'<tr><td>'+a+'</td><td>'+b+'</td></tr>';
  const NA = '<span class="muted">غير متاح — لم نجد رابطًا مؤكدًا</span>';
  const feeTxt = priv ? 'رسوم دراسية — قد تكون مرتفعة. التفاصيل عند الجامعة.' :
    'الجامعات الحكومية الألمانية لا تفرض عمومًا رسومًا دراسية، ويُدفع عادةً <span class="de">Semesterbeitrag</span> (رسم فصلي). بعض الولايات تفرض رسومًا على الطلاب من خارج الاتحاد الأوروبي (مثل بادن-فورتمبيرغ) — تحقق من الصفحة الرسمية.';
  openSheet('<h3>'+esc(u.name)+'</h3>'+
    '<div class="bftop" style="margin-top:6px"><span class="tag unik '+k[2]+'">'+esc(k[0])+'</span><span class="tag ghost">'+esc(UNI_ST[u.st])+'</span></div>'+
    (priv?'<div class="note warn" style="margin-top:10px">'+ic('alert',16)+'<div><b>'+esc(UNI_PRIV_WARN)+'</b></div></div>':'')+
    '<table class="dtable" style="margin-top:12px"><tbody>'+
      row('المدينة / الولاية', esc(u.city)+' — <span class="de">'+esc(UNI_ST_DE[u.st])+'</span> ('+esc(UNI_ST[u.st])+')')+
      row('نوع المؤسسة', esc(k[0])+' — <span class="de">'+esc(k[1])+'</span>')+
      row('التخصصات المتاحة', 'القائمة الكاملة والمحدّثة في صفحة الجامعة: '+(u.prog? uniBtn(u.prog,'صفحة التخصصات',true) : NA)+'<div class="tiny muted" style="margin-top:6px">يمكنك أيضًا البحث في <a href="'+UNI_LINKS.hsk+'" target="_blank" rel="noopener noreferrer">Hochschulkompass</a> (قاعدة المؤتمر الاتحادي للجامعات).</div>')+
      row('شروط القبول', 'عادةً: شهادة ثانوية تؤهل للدراسة الجامعية (<span class="de">HZB</span>) معترف بها — تحقق منها في ANABIN؛ وإثبات اللغة (غالبًا <span class="de">DSH</span> أو <span class="de">TestDaF</span> للبرامج الألمانية)؛ وأحيانًا <span class="de">Studienkolleg</span>. '+(u.adm? uniBtn(u.adm,'صفحة شروط القبول') : '<div class="tiny muted">لا رابط مؤكد لصفحة الشروط الخاصة بهذه الجامعة.</div>'))+
      row('لغة الدراسة', 'تختلف من برنامج لآخر: معظم البكالوريوس بالألمانية، وكثير من الماجستيرات بالإنجليزية. اللغة مذكورة في صفحة كل برنامج.')+
      row('الرسوم الدراسية', feeTxt+(u.fee? '<div style="margin-top:6px">'+uniBtn(u.fee,'صفحة الرسوم / التمويل')+'</div>' : ''))+
      row('الموقع الرسمي', uniBtn(u.url,'افتح الموقع الرسمي',true))+
      row('رابط التقديم والتسجيل', u.apply? uniBtn(u.apply,'التقديم / Bewerbung',true) : NA+'<div class="tiny muted" style="margin-top:4px">بعض الجامعات تستقبل الطلبات الدولية عبر <a href="'+UNI_LINKS.ua+'" target="_blank" rel="noopener noreferrer">uni-assist</a> — تأكد من الجامعة.</div>')+
      row('مواعيد التقديم <span class="de">Bewerbungsfrist</span>', 'تختلف لكل جامعة وبرنامج. عادةً للطلاب الدوليين: نحو 15 يوليو لفصل الشتاء و15 يناير لفصل الصيف — <b>لا نعرض تاريخًا مؤكدًا لهذه الجامعة</b>؛ راجع صفحة التقديم.')+
    '</tbody></table>'+
    '<p class="tiny muted" style="margin-top:10px">روابط هذه الجامعة فُتحت وتم التحقق منها بتاريخ '+UNI_CHECKED+'. الشروط والمواعيد تتغير — تحقق من الموقع الرسمي.</p>'+
    '<div class="row" style="margin-top:12px"><button class="btn ghost" onclick="closeSheet()">إغلاق</button></div>');
}
/* ---------- ANABIN / ZAB strip ---------- */
function uniAnabinZab(){
  const box = (k,title,sub,body)=>'<div class="card unibox'+(UNIOPEN[k]?' open':'')+'"><button class="unihead" onclick="uniToggle(\''+k+'\')" aria-expanded="'+UNIOPEN[k]+'">'+
    '<span><b class="de" style="font-size:1.05rem">'+title+'</b><span class="small muted" style="display:block">'+sub+'</span></span><span class="uniarrow">'+ic('arrow',16)+'</span></button>'+(UNIOPEN[k]?'<div class="unibody">'+body+'</div>':'')+'</div>';
  const anabin = '<p>ANABIN قاعدة بيانات رسمية تديرها المؤسسة الألمانية لتقييم التعليم الأجنبي (<span class="de">ZAB</span> التابعة لمؤتمر وزراء التعليم KMK) وتعرض معلومات عن تقييم المؤهلات التعليمية الأجنبية.</p>'+
    '<h4 style="margin-top:12px">فائدتها</h4><ul class="ticks"><li>تعرف هل جامعتك الأجنبية مصنّفة ومعترف بها.</li><li>تعرف كيف تُصنَّف شهادتك الثانوية أو الجامعية في ألمانيا (هل تؤهل للدراسة؟).</li></ul>'+
    '<h4 style="margin-top:12px">ماذا تعني <span class="de">H+</span> و<span class="de">H+/-</span> و<span class="de">H-</span>؟ (للجامعات)</h4><ul class="ticks"><li><b class="de">H+</b>: المؤسسة مصنّفة كجامعة معترف بها.</li><li><b class="de">H+/-</b>: معترف بها بشروط أو جزئيًا — التفاصيل في ملاحظات السجل.</li><li><b class="de">H-</b>: غير معترف بها.</li></ul>'+
    '<p class="tiny muted">هذا شرح عام؛ صفحة ANABIN الرسمية لا تشرح الرموز في صفحتها الرئيسية، فاقرأ ملاحظات كل سجل وصفحة المساعدة داخل الموقع.</p>'+
    '<h4 style="margin-top:12px">كيف تستخدمها؟</h4><ol class="steps"><li>افتح ANABIN واختر البحث عن «المؤسسات» (<span class="de">Institutionen</span>) أو «المؤهلات» (<span class="de">Abschlüsse</span>).</li><li>اكتب اسم الجامعة أو الدولة والمؤهل.</li><li>اقرأ التصنيف والملاحظات، وخذ لقطة شاشة للنتيجة إن احتجتها.</li></ol>'+
    '<div class="row" style="margin-top:12px">'+uniBtn(UNI_LINKS.anabin,'افتح ANABIN الرسمي',true)+'</div>';
  const zab = '<p>ZAB هي «المركز المركزي للتعليم الأجنبي» التابع لمؤتمر وزراء التعليم (KMK). تصدر <b class="de">Zeugnisbewertung</b>: وثيقة رسمية تحدد مستوى شهادتك الجامعية الأجنبية في النظام الألماني (مثل Bachelor أو Master).</p>'+
    '<h4 style="margin-top:12px">متى تحتاجها؟</h4><ul class="ticks"><li>أمام السلطات والسفارات وأصحاب العمل: تأشيرة، بطاقة زرقاء (<span class="de">Blaue Karte EU</span>)، أو وظيفة في القطاع العام.</li><li>لا تمنحك قبولًا جامعيًا ولا ترخيصًا لممارسة مهنة منظّمة.</li></ul>'+
    '<h4 style="margin-top:12px">الفرق عن الاعتراف المهني</h4><p class="small"><b class="de">Zeugnisbewertung</b> تقول <b>ما مستوى شهادتك</b>. أما <b class="de">Anerkennung</b> (الاعتراف المهني) فتقرر <b>هل تُعادل مؤهلك لمهنة ألمانية محددة</b> وهي جهة أخرى حسب المهنة (انظر تبويب «مهن منظّمة وغير منظّمة»). المركز نفسه يقدّم أيضًا «معلومات عن المؤهل المهني» (<span class="de">DAB</span>) بطلب منفصل.</p>'+
    '<h4 style="margin-top:12px">كيف تقدّم؟</h4><ol class="steps"><li>اعمل «فحص مسبق» (<span class="de">Vorab-Check</span>) فيعطيك قائمة المستندات المطلوبة.</li><li>أنشئ حسابًا على موقع ZAB عبر <span class="de">BundID</span>.</li><li>املأ الطلب إلكترونيًا وارفع المستندات (PDF)، وقد تُطلب ترجمة حسب الفحص.</li><li>ادفع الرسوم عبر الإنترنت.</li></ol>'+
    '<h4 style="margin-top:12px">التكلفة والمدة (حسب موقع ZAB الرسمي)</h4><ul class="ticks"><li>الرسوم: <b>208 يورو</b> للتقييم.</li><li>المدة: <b>3 أشهر</b> تبدأ بعد اكتمال المستندات ودفع الرسوم، وتقل في حالات مثل البطاقة الزرقاء.</li></ul>'+
    '<div class="row" style="margin-top:12px; flex-wrap:wrap">'+uniBtn(UNI_LINKS.zab,'موقع ZAB الرسمي',true)+uniBtn(UNI_LINKS.zabCheck,'الفحص المسبق Vorab-Check')+uniBtn(UNI_LINKS.zabAntrag,'صفحة تقديم الطلب')+uniBtn(UNI_LINKS.zabGeb,'الرسوم')+'</div>';
  return '<div class="unibar"><div style="margin-bottom:8px; font-weight:800">تحقق من شهادتك أولًا</div><div class="grid c2">'+
    box('anabin','ANABIN','هل جامعتي وشهادتي معترف بهما؟',anabin)+box('zab','ZAB','تقييم شهادتي الجامعية — Zeugnisbewertung',zab)+'</div></div>';
}
/* ---------- tabs ---------- */
function uniSearchTab(){
  const stOpts = '<option value="all">كل الولايات</option>'+Object.keys(UNI_ST).sort((a,b)=>UNI_ST[a].localeCompare(UNI_ST[b],'ar')).map(k=>'<option value="'+k+'"'+(UNIF.st===k?' selected':'')+'>'+esc(UNI_ST[k])+' — '+esc(UNI_ST_DE[k])+'</option>').join('');
  const regOpts = '<option value="all">كل ألمانيا</option>'+Object.keys(UNI_REG).map(k=>'<option value="'+k+'"'+(UNIF.reg===k?' selected':'')+'>'+esc(UNI_REG[k][0])+'</option>').join('');
  const fachOpts = '<option value="all">أي تخصص</option>'+UNI_FACH.map((f,i)=>'<option value="'+i+'"'+(String(UNIF.fach)===String(i)?' selected':'')+'>'+esc(f[0])+' — '+esc(f[1])+'</option>').join('');
  let h = '<div class="card pad-lg stack">'+
    '<div class="grid c2">'+
      '<div class="field"><label for="uniSt">الولاية <span class="de tiny">Bundesland</span></label><select class="inp" id="uniSt" onchange="uniSet(\'st\',this.value)">'+stOpts+'</select></div>'+
      '<div class="field"><label for="uniReg">المنطقة التي تريد الدراسة فيها</label><select class="inp" id="uniReg" onchange="uniSet(\'reg\',this.value)">'+regOpts+'</select></div>'+
      '<div class="field"><label for="uniQ">المدينة أو اسم الجامعة</label><input class="inp" id="uniQ" value="'+esc(UNIF.q)+'" placeholder="مثال: Köln أو München أو TU" oninput="uniSet(\'q\',this.value)"></div>'+
      '<div class="field"><label for="uniF">التخصص</label><select class="inp" id="uniF" onchange="uniSet(\'fach\',this.value)">'+fachOpts+'</select></div>'+
    '</div>'+
    '<div><div class="small muted" style="margin-bottom:6px">نوع المؤسسة</div><div class="chiprow">'+
      [['all','الكل'],['uni','جامعات حكومية (<span class="de">Universität</span>)'],['hs','<span class="de">Hochschulen / Fachhochschulen (HAW)</span>'],['privat','جامعات خاصة']].map(x=>'<button class="chip'+(UNIF.kind===x[0]?' on':'')+'" onclick="uniSet(\'kind\',\''+x[0]+'\')">'+x[1]+'</button>').join('')+'</div></div>'+
    '<button class="btn ghost sm" onclick="uniReset()" style="align-self:flex-start">امسح الفلاتر</button></div>';
  if(UNIF.fach!=='all'){
    const f = UNI_FACH[+UNIF.fach];
    h += '<div class="note info">'+ic('info',18)+'<div>اخترت التخصص <b>'+esc(f[0])+'</b> (<span class="de">'+esc(f[1])+'</span>). لا نملك قاعدة موثوقة تربط كل تخصص بكل جامعة، لذلك نعرض كل المؤسسات في المنطقة، وللتأكد من وجود التخصص في جامعة بعينها استعمل <a href="'+UNI_LINKS.hsk+'" target="_blank" rel="noopener noreferrer">Hochschulkompass</a> أو صفحة التخصصات في بطاقة الجامعة.</div></div>';
  }
  h += '<div id="uniRes">'+uniResHtml()+'</div>';
  h += '<div class="note warn">'+ic('alert',18)+'<div>هذه القائمة <b>ليست كاملة</b>؛ تضم '+UNIS.length+' مؤسسة (جامعات وHochschulen وخاصة) في كل الولايات. كل رابط فُتح وتم التحقق منه بتاريخ '+UNI_CHECKED+'. للقائمة الكاملة استخدم <a href="'+UNI_LINKS.hskHome+'" target="_blank" rel="noopener noreferrer">Hochschulkompass</a>.</div></div>';
  return h;
}
function uniFachTab(){
  const q = (UNIF.fq||'').trim().toLowerCase();
  const L = UNI_FACH.filter(f=>!q || (f[0]+' '+f[1]+' '+f[2]).toLowerCase().indexOf(q)>=0);
  return '<div class="note info">'+ic('info',18)+'<div><b>الدراسة بالعربية</b> هنا تعني: أسماء التخصصات وشرحها بالعربية مع <b>الاسم الرسمي الألماني</b> الذي تستعمله الجامعات. أغلب البرامج نفسها تُدرَّس بالألمانية، وبعضها بالإنجليزية.</div></div>'+
    '<div class="field"><label for="uniFq">ابحث عن تخصص</label><input class="inp" id="uniFq" value="'+esc(UNIF.fq||'')+'" placeholder="مثال: طب أو Informatik" oninput="UNIF.fq=this.value; document.getElementById(\'uniFL\').innerHTML=uniFachList()"></div>'+
    '<div id="uniFL">'+uniFachList()+'</div>';
}
function uniFachList(){
  const q = (UNIF.fq||'').trim().toLowerCase();
  const L = UNI_FACH.filter(f=>!q || (f[0]+' '+f[1]+' '+f[2]).toLowerCase().indexOf(q)>=0);
  if(!L.length) return '<div class="empty"><h3>لا يوجد تخصص بهذا الاسم</h3></div>';
  return '<div class="grid c2">'+L.map(f=>'<div class="entity"><div class="body"><h3>'+esc(f[0])+'</h3><p class="de bfde">'+esc(f[1])+'</p>'+
    '<p class="small" style="margin-top:8px; line-height:1.9">'+esc(f[2])+'</p><p class="small muted" style="margin-top:6px"><b>طبيعة الدراسة:</b> '+esc(f[3])+'</p>'+
    '<div class="row" style="margin-top:10px; flex-wrap:wrap"><button class="btn sm" onclick="UNIF.fach=\''+UNI_FACH.indexOf(f)+'\'; uniTab(\'search\')">ابحث عن جامعات</button>'+
    '<button class="btn ghost sm" onclick="copyText(\''+js(f[1])+'\',\'تم نسخ الاسم الألماني\')">انسخ الاسم الألماني</button></div></div></div>').join('')+'</div>';
}
function uniRegTab(){
  const lnk = (u,t)=>'<a class="btn soft sm" href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+t+' '+ic('ext',12)+'</a>';
  return '<div class="card pad-lg"><h3>الفكرة ببساطة</h3><p style="line-height:2">في ألمانيا بعض المهن <b>محمية بالقانون</b> فلا يحق لك ممارستها قبل الحصول على اعتراف أو ترخيص رسمي، وبعضها <b>حرّة</b> فتكفي شهادتك وخبرتك أمام صاحب العمل.</p></div>'+
  '<div class="grid c2">'+
    '<div class="card"><h3>'+ic('shield',16)+' مهن منظّمة <span class="de tiny">Reglementierte Berufe</span></h3>'+
      '<p class="small" style="margin-top:6px; line-height:1.9">مهن يشترط القانون لممارستها اعترافًا أو ترخيصًا رسميًا (<span class="de">Anerkennung</span> / <span class="de">Approbation</span> / <span class="de">Berufserlaubnis</span>).</p>'+
      '<p class="small"><b>أمثلة:</b> الطبيب وطبيب الأسنان والصيدلي، التمريض (<span class="de">Pflegefachperson</span>)، المعلّم، المحامي، المهندس المعماري، المربّي (<span class="de">Erzieher</span>)، وبعض المهن الحِرَفية المنظّمة.</p>'+
      '<p class="small"><b>ماذا تفعل؟</b> قدّم طلب <b>Anerkennung</b> قبل أن تعمل في المهنة. العمل قبل الاعتراف ممنوع في الغالب (قد تعمل بصفة مساعد).</p></div>'+
    '<div class="card"><h3>'+ic('check',16)+' مهن غير منظّمة <span class="de tiny">Nicht reglementierte Berufe</span></h3>'+
      '<p class="small" style="margin-top:6px; line-height:1.9">مهن لا يفرض القانون لها اعترافًا إلزاميًا؛ يمكنك العمل بشهادتك، ويقيّمها صاحب العمل.</p>'+
      '<p class="small"><b>أمثلة:</b> أغلب مهن تقنية المعلومات، وإدارة الأعمال والتسويق والمحاسبة، والمبيعات، وكثير من المهن الإدارية والتقنية.</p>'+
      '<p class="small"><b>ماذا تفعل؟</b> الاعتراف اختياري لكنه مفيد، وقد تطلب جهة أو سفارة <b>Zeugnisbewertung</b> (للجامعي) أو <b>Anerkennung</b> (للمهني) لأغراض التأشيرة أو الراتب.</p></div>'+
  '</div>'+
  '<div class="card pad-lg"><h3>متى أحتاج ماذا؟</h3><table class="dtable"><tbody>'+
    '<tr><td><b class="de">Anerkennung</b></td><td>تريد العمل في مهنة <b>منظّمة</b>؛ أو تريد معادلة مؤهلك المهني رسميًا بمهنة ألمانية (حتى غير المنظّمة) لتحسين فرصك أو لتأشيرة العمل.</td></tr>'+
    '<tr><td><b class="de">Zeugnisbewertung</b> (ZAB)</td><td>تريد إثبات <b>مستوى شهادتك الجامعية</b> أمام جهة (سفارة، صاحب عمل، قطاع عام) دون مهنة منظّمة.</td></tr>'+
    '<tr><td><b class="de">ANABIN</b></td><td>تتحقق مجانًا من تصنيف جامعتك وشهادتك قبل أي طلب.</td></tr>'+
  '</tbody></table></div>'+
  '<div class="card pad-lg"><h3>من أين تبدأ؟ ومن الجهة المسؤولة؟</h3><ol class="steps">'+
    '<li>ابحث عن مهنتك في بوابة «الاعتراف في ألمانيا» (<span class="de">Anerkennung in Deutschland</span>) — تعطيك الجهة المختصة بمهنتك وولايتك.</li>'+
    '<li>المهن المنظّمة الطبية والتعليمية: جهات الولاية (وزارات الصحة والتعليم والمحافظات الصحية).</li>'+
    '<li>المهن التجارية والصناعية (IHK): مركز <span class="de">IHK FOSA</span> هو المختص بتقييم أغلب هذه المؤهلات.</li>'+
    '<li>مهن الحِرَف: الغرفة الحرفية (<span class="de">Handwerkskammer</span>) في منطقتك.</li>'+
    '<li>للمؤهلات الجامعية العامة: <span class="de">ZAB</span> للتقييم (Zeugnisbewertung).</li></ol>'+
    '<div class="row" style="margin-top:12px; flex-wrap:wrap">'+lnk(UNI_LINKS.anerk,'Anerkennung in Deutschland — البوابة الرسمية')+lnk(UNI_LINKS.fosa,'IHK FOSA')+lnk(UNI_LINKS.mig,'Make it in Germany — الاعتراف')+lnk(UNI_LINKS.zab,'ZAB')+lnk(UNI_LINKS.anabin,'ANABIN')+'</div></div>'+
  '<div class="note warn">'+ic('alert',18)+'<div>الأمثلة أعلاه عامة؛ تصنيف مهنتك بالضبط يتغير بحسب الولاية والمهنة. تأكد من البوابة الرسمية، ولا تدفع لأي وسيط مقابل «ضمان الاعتراف».</div></div>';
}
function uniOldTab(){ try{ return ausBody(UNI_ORIG_STUDIUM()); }catch(e){ return ''; } }
function ausBodyU(h){ return typeof ausBody==='function'? ausBody(h) : h; }
SCREENS.studium = function(){
  let h = pageHead('ابحث عن جامعة','Universität finden — ابحث حسب الولاية والمدينة والنوع، وتحقق من شهادتك أولًا.','Universität finden');
  h += '<div class="wrap" style="padding-bottom:4px">'+uniAnabinZab()+'</div>';
  const tabs = [['search','محرك البحث','search'],['fach','الدراسة بالعربية','book'],['reg','مهن منظّمة وغير منظّمة','shield'],['old','بحث رسمي إضافي','link']];
  h += '<div class="wrap" style="padding-bottom:6px"><div class="chiprow ausnav" role="tablist">'+tabs.map(t=>'<button class="chip'+(UNIT===t[0]?' on':'')+'" role="tab" aria-selected="'+(UNIT===t[0])+'" onclick="uniTab(\''+t[0]+'\')">'+ic(t[2],13)+' '+esc(t[1])+'</button>').join('')+'</div></div>';
  h += '<div class="wrap" style="padding-bottom:30px"><div class="stack-lg">'+
    (UNIT==='search'?uniSearchTab():UNIT==='fach'?uniFachTab():UNIT==='reg'?uniRegTab():ausBodyU(UNI_ORIG_STUDIUM()))+'</div></div>';
  return h;
};

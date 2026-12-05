/* ===== p13_grants.js ===== */
/* ================= المنح الجامعية =================
   المحتوى منقول حرفيًا من أداة «منح الدراسة بألمانيا» التي أعدّها المستخدم،
   وأُعيد بناؤه بمكوّنات المنصة وألوان هويتها. لم نضف أي منحة أو مبلغ أو موعد من عندنا. */

const GRANTS = [
  { ar:'منحة DAAD للدراسة', de:'DAAD Studienstipendien',
    level:['ma','phd'], origin:['abroad'], stage:['applying','enrolled'],
    money:'934–1200 € شهريًا + تأمين صحي + بدل سفر',
    fit:'أهم وأشمل منحة بألمانيا. لإلك إذا شهادتك الأولى من بلدك وبدك تكمّل ماجستير أو دكتوراه هون.',
    needs:['شهادة جامعية أولى معترف فيها (بكالوريوس أو ما يعادلها)',
      'ما إلها تقديم موحّد — لازم تدوّر ببرنامج بلدك وتخصصك بقاعدة البيانات',
      'المواعيد بتختلف حسب البرنامج، الأكثر شيوعًا 15 يوليو و31 أكتوبر'],
    link:'https://www.funding-guide.de', linkLabel:'قاعدة بيانات DAAD' },
  { ar:'منحة DAAD التنموية (EPOS)', de:'DAAD EPOS',
    level:['ma'], origin:['abroad'], stage:['applying','enrolled'],
    money:'934 € شهريًا + تأمين + سفر',
    fit:'مصمّمة لحدا عندو خبرة عمل حقيقية ببلدو وبدو ماجستير بمجال تنموي (إدارة، صحة، هندسة، زراعة، لوجستيك).',
    needs:['سنتين خبرة عمل عالأقل بعد الشهادة الأولى',
      'من دولة على قائمة الدول النامية/الناشئة (بتشمل معظم الدول العربية)',
      'التقديم بيروح على الجامعة اللي مقدّم عليها، مو على DAAD مباشرة'],
    link:'https://www.funding-guide.de', linkLabel:'شوف برامج EPOS' },
  { ar:'منحة ألمانيا', de:'Deutschlandstipendium',
    level:['ba','ma'], origin:['abroad','germany'], stage:['enrolled'],
    money:'300 € شهريًا — بتنجمع مع الـBAföG',
    fit:'أسهل وحدة بالقائمة كلها. مفتوحة لكل الجنسيات، وما بتسأل عن دخلك ولا دخل أهلك.',
    needs:['لازم تكون مسجّل (أو مقبول) بجامعة ألمانية محددة',
      'ما في تقديم مركزي — التقديم عبر جامعتك هي',
      'الموعد بيحدّدو كل جامعة لحالها، غالبًا بين إبريل ويوليو'],
    warn:'دوّر على اسم جامعتك + كلمة Deutschlandstipendium لتوصل لصفحة التقديم الصح.',
    link:'https://www.deutschlandstipendium.de', linkLabel:'الموقع الرسمي' },
  { ar:'مؤسسة أفيسينا', de:'Avicenna-Studienwerk',
    level:['ba','ma','phd'], origin:['abroad','germany'], stage:['enrolled'],
    money:'855 € + 300 € بدل دراسة (1550 € للدكتوراه)',
    fit:'المؤسسة الوحيدة بالمنظومة المخصصة للطلاب المسلمين. بتقيّم النشاط المجتمعي متل ما بتقيّم العلامات.',
    needs:['مسجّل بجامعة ألمانية معترف فيها',
      'باقي عندك 4 فصول عالأقل من مدة الدراسة النظامية وقت التقديم',
      'ما بتشترط تكون ناشط بجامع أو ملتزم دينيًا — هاد قرار شخصي وما بيدخل بالتقييم'],
    condOrigin:'notGermany',
    condText:'شرط حاسم: بتشترط جنسية دولة أوروبية أو صفة Bildungsinländer (يعني ثانويتك من ألمانيا أو إقامة بتخوّلك BAföG). إذا شهادتك من برا وما عندك هالصفة، مبدئيًا مش أهل.',
    link:'https://www.avicenna-studienwerk.de/stipendium/', linkLabel:'شروط التقديم' },
  { ar:'مؤسسة هاينريش بول', de:'Heinrich-Böll-Stiftung',
    level:['ba','ma','phd'], origin:['abroad','germany'], stage:['applying','enrolled'],
    money:'منحة شهرية حسب وضعك + 300 € بدل دراسة',
    fit:'أفضل باب مفتوح للعرب. بتشجّع صراحةً اللي درسوا شهادتهم الأولى ببلدهم، وبتعطي أولوية لدول قائمة DAC (بتشمل سوريا ومعظم الدول العربية).',
    needs:['بكالوريوس: التقديم لحد الفصل الثالث كحد أقصى',
      'ماجستير: التقديم قبل بداية الدراسة بنص سنة',
      'موعدين ثابتين بالسنة: 1 مارس و1 سبتمبر',
      'بتطلب تقرير من أستاذ + مرجع عن نشاطك المجتمعي — جهّزهم بدري'],
    warn:'ما فيك تجمعها مع BAföG أو منحة ألمانيا — لازم توقف الأولى قبل ما تبلّش.',
    link:'https://www.boell.de/de/stipendium-studium', linkLabel:'صفحة المنحة' },
  { ar:'مؤسسة كونراد أديناور', de:'Konrad-Adenauer-Stiftung',
    level:['ma','phd'], origin:['abroad'], stage:['applying','enrolled'],
    money:'992 € للماجستير · 1400 € للدكتوراه + بدلات',
    fit:'مخصصة تحديدًا للطلاب الأجانب اللي خلّصوا شهادة ببلدهم وجايين لماجستير أو دكتوراه. توجه محافظ/ديمقراطي مسيحي.',
    needs:['ما بتموّل بكالوريوس — لازم يكون معك شهادة أولى',
      'عمرك ما يتجاوز 30 سنة وقت التقديم',
      'ألماني B2 عالأقل + تقرير من أستاذ جامعي',
      'موعد التقديم من داخل ألمانيا: 15 يوليو الساعة 12 ظهرًا'],
    link:'https://www.kas.de/de/web/begabtenfoerderung-und-kultur/internationale-nachwuchsfoerderung', linkLabel:'برنامج الطلاب الدوليين' },
  { ar:'مؤسسة فريدريش إيبرت', de:'Friedrich-Ebert-Stiftung',
    level:['ba','ma','phd'], origin:['abroad','germany'], stage:['applying','enrolled'],
    money:'حتى 855 € + 300 € بدل دراسة',
    fit:'توجه اشتراكي ديمقراطي. بتركّز على الطلاب من عائلات محدودة الدخل واللي أول جيل بيدخل الجامعة.',
    needs:['أداء أكاديمي فوق المتوسط','نشاط مجتمعي أو سياسي واضح','بتفضّل اللي أهله ما دخلوا جامعة'],
    link:'https://www.fes.de', linkLabel:'موقع المؤسسة' },
  { ar:'مؤسسة فريدريش ناومان', de:'Friedrich-Naumann-Stiftung',
    level:['ba','ma','phd'], origin:['abroad','germany'], stage:['applying','enrolled'],
    money:'حتى 855 € + 300 € بدل دراسة',
    fit:'توجه ليبرالي، وعندها برنامج منفصل ومخصص للاجئين بشروط أوضح وأسهل من المسار العادي.',
    needs:['بيوافق عليها سنة سنة، وبتمدّد لحد نهاية دراستك','أقل مدة تمويل فصلين',
      'برنامج اللاجئين إلو صفحة وشروط منفصلة — افتح الرابط ودوّر عليه'],
    link:'https://www.freiheit.org/de/stipendien-fuer-gefluechtete', linkLabel:'منحة اللاجئين' },
  { ar:'المؤسسة الإنجيلية فيليغست', de:'Evangelisches Studienwerk Villigst',
    level:['ba','ma','phd'], origin:['abroad','germany'], stage:['enrolled'],
    money:'حتى 855 € + 300 € بدل دراسة',
    fit:'عندها برنامج مخصص للطلاب أصحاب تجربة لجوء، ومفتوح لكل الأديان — مش شرط تكون مسيحي.',
    needs:['مقعد دراسي بجامعة ألمانية معترف فيها، دوام كامل',
      'ما تكون تجاوزت الفصل الدراسي الثالث',
      'ما تكون خلّصت شهادة معترف فيها بألمانيا من قبل',
      'المطلوب احترام المعتقدات التانية واستعداد للحوار، مو انتماء ديني'],
    link:'https://www.evstudienwerk.de', linkLabel:'منحة اللاجئين' },
  { ar:'مؤسسة هانس بوكلر', de:'Hans-Böckler-Stiftung',
    level:['ba','ma','phd'], origin:['abroad','germany'], stage:['applying','enrolled'],
    money:'حتى 855 € + 300 € بدل دراسة',
    fit:'مؤسسة النقابات العمالية. الأقرب لحدا اشتغل قبل الجامعة أو جاي من خلفية عمّالية.',
    needs:['بتشترط تكون مؤهّل لـBAföG من حيث المبدأ','بتقدّر الخبرة المهنية والنشاط النقابي'],
    condOrigin:'notGermany',
    condText:'شرط أهلية BAföG بيعني عمليًا إنك بحاجة إقامة مناسبة بألمانيا. إذا لسا برا أو إقامتك ما بتخوّلك BAföG، هاي مش الباب المناسب إلك.',
    link:'https://www.boeckler.de', linkLabel:'موقع المؤسسة' },
  { ar:'مؤسسة هانس زايدل', de:'Hanns-Seidel-Stiftung',
    level:['ba','ma','phd'], origin:['abroad','germany'], stage:['applying','enrolled'],
    money:'حتى 855 € + 300 € بدل دراسة',
    fit:'توجه محافظ، مقرّها بافاريا. منافسة أقل من غيرها لأن حدا قليل بيعرفها.',
    needs:['علامات فوق المتوسط','نشاط مجتمعي','اهتمام بالشأن العام'],
    link:'https://www.hss.de', linkLabel:'موقع المؤسسة' },
  { ar:'مؤسسة روزا لوكسمبورغ', de:'Rosa-Luxemburg-Stiftung',
    level:['ba','ma','phd'], origin:['abroad','germany'], stage:['applying','enrolled'],
    money:'حتى 855 € + 300 € بدل دراسة',
    fit:'توجه يساري. مهتمة بمواضيع الهجرة والعدالة الاجتماعية، فقصة كتير طلاب عرب بتلاقي صدى عندها.',
    needs:['نشاط مجتمعي واضح','اهتمام سياسي/اجتماعي مبرهن'],
    link:'https://www.rosalux.de', linkLabel:'موقع المؤسسة' },
  { ar:'مؤسسة كوزانوس', de:'Cusanuswerk',
    level:['ba','ma','phd'], origin:['abroad','germany'], stage:['enrolled'],
    money:'حتى 855 € + 300 € بدل دراسة',
    fit:'مخصصة للطلاب الكاثوليك.',
    needs:['انتماء كاثوليكي','تفوّق أكاديمي'],
    link:'https://www.cusanuswerk.de', linkLabel:'موقع المؤسسة' },
  { ar:'مؤسسة إرنست لودفيغ إيرليش', de:'ELES-Studienwerk',
    level:['ba','ma','phd'], origin:['abroad','germany'], stage:['enrolled'],
    money:'حتى 855 € + 300 € بدل دراسة',
    fit:'مخصصة للطلاب اليهود.',
    needs:['انتماء يهودي','تفوّق أكاديمي ونشاط مجتمعي'],
    link:'https://www.eles-studienwerk.de', linkLabel:'موقع المؤسسة' },
  { ar:'مؤسسة الاقتصاد الألماني', de:'Stiftung der deutschen Wirtschaft (sdw)',
    level:['ba','ma','phd'], origin:['abroad','germany'], stage:['applying','enrolled'],
    money:'حتى 855 € + 300 € بدل دراسة',
    fit:'مدعومة من شركات ألمانية. الأنسب لتخصصات الاقتصاد والإدارة والهندسة — وبتفتحلك شبكة علاقات بسوق الشغل.',
    needs:['توجه مهني واضح','نشاط مجتمعي','بتقدّر الطموح الريادي'],
    link:'https://www.sdw.org', linkLabel:'موقع المؤسسة' },
  { ar:'مؤسسة الشعب الألماني للموهوبين', de:'Studienstiftung des deutschen Volkes',
    level:['ba','ma','phd'], origin:['abroad','germany'], stage:['enrolled'],
    money:'حتى 855 € + 300 € بدل دراسة',
    fit:'الأكبر والأقدم، ومحايدة تمامًا — بس هي كمان الأصعب: المعايير عالية جدًا والدخول غالبًا بترشيح من أستاذ.',
    needs:['غالبًا بتحتاج ترشيح من أستاذ جامعي أو مدير مدرسة',
      'في مسار ترشيح ذاتي بس المنافسة عليه شرسة',
      'امتحانات ومقابلات اختيار قبل القبول'],
    link:'https://www.studienstiftung.de', linkLabel:'موقع المؤسسة' }
];

const GRANT_DOCS = [
  ['شهادة القيد من الجامعة (Immatrikulationsbescheinigung)','بتاريخ حديث. قرار القبول ما بيعوّضها عند أغلب الجهات.'],
  ['كشف العلامات مع نقاط ECTS','من بوابة جامعتك. طلاب الفصل الأول غالبًا معفيين.'],
  ['الشهادة الأصلية (ثانوية أو بكالوريوس)','نسخة واضحة + الترجمة المحلّفة إذا مو بالألماني أو الإنكليزي.'],
  ['الترجمة المحلّفة للشهادات','من مترجم محلّف بس. اطلب نسخة إضافية من أول مرة.'],
  ['تحويل المعدل للنظام الألماني','بالصيغة البافارية المعدّلة — تحت بهالصفحة.'],
  ['رسالة الدافع','مكتوبة خصيصًا لهالمؤسسة، وملتزمة بالطول المطلوب حرفيًا.'],
  ['السيرة الذاتية بالشكل الألماني','جدولية، مرتبة بالتواريخ، وبتشرح أي فجوة زمنية بسطر.'],
  ['تقرير من أستاذ (Fachgutachten)','اطلبو قبل الموعد بثلاث أسابيع عالأقل.'],
  ['إثبات النشاط المجتمعي','ورقة من الجهة: شو بتعمل، من إيمتى، كم ساعة بالأسبوع.']
];

const GRANT_QS = [
  { q:'شو بتعني إلك كلمة «المسؤولية» (Verantwortung)؟',
    w:'سؤال قيَم كلاسيكي عند مؤسسة الشعب الألماني. بدهن يشوفوا إذا عندك تعريف خاص فيك مو تعريف قاموس.',
    t:'الفخ إنك تعطي تعريف مجرّد وفلسفي. اربطو بموقف حقيقي صار معك وقررت فيه تتحمّل شي كان فيك تتهرّب منو.' },
  { q:'كيف بتتعامل مع الفشل؟',
    w:'بدهن مثال ملموس: شو صار، شو عملت، وشو تغيّر عندك بعدها.',
    t:'الفخ جوابين: إما «ما فشلت» — مرفوض، أو مثال بسيط مصطنع. اختار فشل حقيقي بس انتهى بشي تعلّمتو.' },
  { q:'ليش اخترت هالتخصص وهالمدينة بالذات؟',
    w:'بيسألوه بكل المؤسسات تقريبًا. بدهن قرار واعي، مو صدفة.',
    t:'«لأنو كان الوحيد المتاح» أو «لأنو بيجيب شغل» جواب ضعيف. حتى لو هيدا السبب الحقيقي، ابني عليه: شو اكتشفت بالتخصص بعد ما دخلتو خلّاك تكمّل.' },
  { q:'وين بتشوف حالك بعد 5 أو 10 سنين؟',
    w:'بدهن يشوفوا إذا في خيط بيربط دراستك بنشاطك بمستقبلك.',
    t:'الفخ الطموح المبهم («بدي إنجح»). والفخ التاني خطة صارمة جدًا. الأحسن: اتجاه واضح + اعتراف إنو الطريق ممكن يتغيّر.' },
  { q:'شو آخر كتاب قريتو؟',
    w:'بيقيسوا فضولك خارج تخصصك — وهاد أهم عندهن مما بتتوقع.',
    t:'لا تخترع كتاب. رح يسألوك عنو. وكتاب اختصاصي بحت جواب باهت — كتاب برا مجالك بيفتح حديث أحلى.' },
  { q:'شو الموضوع السياسي أو المجتمعي اللي شاغلك هلق؟',
    w:'شبه مضمون بالمؤسسات الحزبية. بدهن موقف مبني على معرفة.',
    t:'الفخ إنك تحاول تخمّن الموقف اللي بدهن ياه. رأي صادق مع حجة أقوى من رأي متملّق. اقرا أخبار ألمانية بالأسبوع اللي قبل المقابلة.' },
  { q:'اشرحلي جملة من رسالة الدافع تبعك.',
    w:'صار فعليًا مع متقدمين عند هاينريش بول. بدهن يتأكدوا إنك انت كاتب الملف وفاهمو.',
    t:'الفخ الوحيد إنك تكون كتبت شي منمّق ما بتقدر تسندو بمثال. احفظ نسختك واقراها قبل المقابلة بيوم.' },
  { q:'اشرحلي شغلك أو تخصصك وكأني ما بفهم فيه.',
    w:'بيقيسوا قدرتك على التبسيط — وهي مهارة بتقيّمها كل المؤسسات.',
    t:'الفخ إنك تفترض إنو الشخص ما بيفهم فعلاً. صار مع متقدم إنو تبيّن آخر شي إنو الأستاذ من نفس اختصاصو بالضبط. بلّش بسيط وارفع المستوى تدريجيًا حسب تفاعلو.' },
  { q:'نقاط قوتك ونقاط ضعفك؟',
    w:'بدهن وعي ذاتي حقيقي، مو عرض تسويقي.',
    t:'«ضعفي إني كمالي» جواب محروق. اذكر ضعف حقيقي + شو عم تعمل فيه عمليًا.' },
  { q:'ليش عند مؤسستنا بالذات؟',
    w:'هاد السؤال الفاصل. بدهن دليل إنك قرأت عنهن.',
    t:'الفخ إنك تكرر شعارات من صفحتهن الرئيسية. اذكر برنامج أو مشروع محدد إلهن واربطو بشي بتعملو انت.' }
];


/* ================= مواعيد التقديم والتقويم =================
   المواعيد منقولة كما هي من أداة المستخدم. التاريخ يُحسب ديناميكيًا لأقرب سنة قادمة. */
const GRANT_DEADLINES = [
  { id:'boell_mar', org:'مؤسسة هاينريش بول', de:'Heinrich-Böll-Stiftung', m:3, d:1,
    note:'موعد ثابت سنويًا. البوابة بتفتح قبل الموعد بستة أسابيع بس.',
    link:'https://www.boell.de/de/stipendium-studium' },
  { id:'boell_sep', org:'مؤسسة هاينريش بول', de:'Heinrich-Böll-Stiftung', m:9, d:1,
    note:'الموعد التاني بالسنة — نفس شروط الأول.',
    link:'https://www.boell.de/de/stipendium-studium' },
  { id:'kas_jul', org:'مؤسسة كونراد أديناور', de:'Konrad-Adenauer-Stiftung', m:7, d:15, time:'12:00',
    note:'من داخل ألمانيا: الساعة 12:00 ظهرًا — الساعة مو تفصيل، البوابة بتسكّر.',
    link:'https://www.kas.de/de/web/begabtenfoerderung-und-kultur/internationale-nachwuchsfoerderung' },
  { id:'daad_jul', org:'DAAD', de:'DAAD', m:7, d:15,
    note:'الموعد الأكثر شيوعًا — بس بيختلف حسب البرنامج، أكّدو من صفحة برنامجك.',
    link:'https://www.funding-guide.de' },
  { id:'daad_oct', org:'DAAD', de:'DAAD', m:10, d:31,
    note:'الموعد التاني الشائع — نفس الملاحظة: صفحة البرنامج هي المرجع.',
    link:'https://www.funding-guide.de' },
  { id:'ds_check', org:'منحة ألمانيا', de:'Deutschlandstipendium', m:4, d:1, reminder:true,
    note:'ما في موعد موحّد — كل جامعة بتحدد موعدها، غالبًا بين إبريل ويوليو. هاد تذكير تفتح فيه صفحة جامعتك.',
    link:'https://www.deutschlandstipendium.de' }
];
function dlNext(x){
  const now=new Date(), y=now.getFullYear();
  let dt=new Date(y, x.m-1, x.d, x.time?12:9, 0, 0);
  if(dt.getTime() < now.getTime()) dt=new Date(y+1, x.m-1, x.d, x.time?12:9, 0, 0);
  return dt;
}
function dlDays(dt){ return Math.ceil((dt.getTime()-Date.now())/86400000); }
function pad2(n){ return (n<10?'0':'')+n; }
function dlTitle(x){
  return (x.reminder?'تذكير: تحقّق من موعد جامعتك — ':'آخر موعد للتقديم — ')+x.org;
}
function dlDesc(x){
  return dlTitle(x)+'\n\n'+x.note+
    '\n\nنصيحة الدليل: ابدأ تجهيز الملف قبل الموعد بشهرين — التقرير من الأستاذ لحالو بدو أسبوعين لثلاثة، والترجمة المحلّفة بدها أيام.'+
    '\n\nالموقع الرسمي: '+x.link+
    '\nالمواعيد بتتغير سنويًا — الموقع الرسمي هو المرجع الأخير.';
}
function gcalUrl(x){
  const dt=dlNext(x);
  const Y=dt.getFullYear(), M=pad2(dt.getMonth()+1), D=pad2(dt.getDate());
  let dates;
  if(x.time){
    const end=new Date(dt.getTime()+60*60000);
    dates=Y+M+D+'T'+pad2(dt.getHours())+'0000/'+end.getFullYear()+pad2(end.getMonth()+1)+pad2(end.getDate())+'T'+pad2(end.getHours())+'0000';
  } else {
    const nx=new Date(dt.getTime()+86400000);
    dates=Y+M+D+'/'+nx.getFullYear()+pad2(nx.getMonth()+1)+pad2(nx.getDate());
  }
  const p=new URLSearchParams();
  p.set('action','TEMPLATE'); p.set('text',dlTitle(x)); p.set('dates',dates);
  p.set('details',dlDesc(x)); p.set('ctz','Europe/Berlin');
  return 'https://calendar.google.com/calendar/render?'+p.toString();
}
function icsEsc(s){ return String(s).replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\n/g,'\\n'); }
function icsEvent(x){
  const dt=dlNext(x);
  const Y=dt.getFullYear(), M=pad2(dt.getMonth()+1), D=pad2(dt.getDate());
  const now=new Date();
  const stamp=now.getUTCFullYear()+pad2(now.getUTCMonth()+1)+pad2(now.getUTCDate())+'T'+pad2(now.getUTCHours())+pad2(now.getUTCMinutes())+'00Z';
  let start, end;
  if(x.time){
    start='DTSTART:'+Y+M+D+'T'+pad2(dt.getHours())+'0000';
    const e=new Date(dt.getTime()+60*60000);
    end='DTEND:'+e.getFullYear()+pad2(e.getMonth()+1)+pad2(e.getDate())+'T'+pad2(e.getHours())+'0000';
  } else {
    const nx=new Date(dt.getTime()+86400000);
    start='DTSTART;VALUE=DATE:'+Y+M+D;
    end='DTEND;VALUE=DATE:'+nx.getFullYear()+pad2(nx.getMonth()+1)+pad2(nx.getDate());
  }
  return ['BEGIN:VEVENT',
    'UID:kn-'+x.id+'-'+Y+'@karriere-navigator',
    'DTSTAMP:'+stamp, start, end,
    'SUMMARY:'+icsEsc(dlTitle(x)),
    'DESCRIPTION:'+icsEsc(dlDesc(x)),
    'URL:'+x.link,
    'BEGIN:VALARM','TRIGGER:-P60D','ACTION:DISPLAY',
    'DESCRIPTION:'+icsEsc('ابدأ تجهيز ملف '+x.org+' من اليوم — باقي شهرين على الموعد'),
    'END:VALARM',
    'BEGIN:VALARM','TRIGGER:-P14D','ACTION:DISPLAY',
    'DESCRIPTION:'+icsEsc('باقي أسبوعين على موعد '+x.org+' — راجع الملف كامل'),
    'END:VALARM',
    'END:VEVENT'].join('\r\n');
}
function icsText(list){
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Karriere Navigator Deutschland//Stipendien//AR',
    'CALSCALE:GREGORIAN','METHOD:PUBLISH']
    .concat(list.map(icsEvent))
    .concat(['END:VCALENDAR']).join('\r\n');
}
async function dlIcs(id){
  const list = id==='all' ? GRANT_DEADLINES : GRANT_DEADLINES.filter(x=>x.id===id);
  if(!list.length) return;
  const text=icsText(list);
  const name = (id==='all'?'Stipendien_Fristen':'Frist_'+id)+'.ics';
  const blob=new Blob([text],{type:'text/calendar;charset=utf-8'});
  try{
    if(window.claude && typeof window.claude.use==='function'){
      const d=await window.claude.use('downloads');
      if(d){
        try{ await d.save({filename:name, data:blob}); toast('انحفظ الملف — افتحو ليضاف على تقويمك'); return; }
        catch(err){
          const c=err&&err.code;
          if(c==='declined'){ toast('أُلغي الحفظ'); return; }
          if(c==='rejected_extension'||c==='extension_not_enabled'){
            toast('تنزيل ملفات التقويم مو مفعّل بهالعرض — استعمل زر «تقويم Google»'); return;
          }
        }
      }
    }
  }catch(e){}
  try{
    const url=URL.createObjectURL(blob), a=document.createElement('a');
    a.href=url; a.download=name; a.style.display='none';
    document.body.appendChild(a); a.click();
    setTimeout(()=>{ URL.revokeObjectURL(url); a.remove(); },1500);
    toast('جارٍ تنزيل: '+name);
  }catch(e){ toast('تعذّر التنزيل هنا — استعمل زر «تقويم Google»'); }
}
function deadlineBlock(){
  const AR_M=['يناير','فبراير','مارس','إبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  return '<div class="card pad-lg"><div class="row" style="justify-content:space-between; margin-bottom:var(--s2)">'+
    '<h3>حطّ المواعيد بتقويمك</h3>'+
    '<button class="btn soft sm" onclick="dlIcs(\'all\')">'+ic('download',14)+' كل المواعيد</button></div>'+
    '<p class="small muted">كل موعد بينضاف مع تنبيهين: واحد قبلو بشهرين (وقت تبلّش التجهيز) وواحد قبلو بأسبوعين.</p>'+
    '<div class="stack" style="margin-top:var(--s4); gap:var(--s3)">'+
    GRANT_DEADLINES.map(x=>{
      const dt=dlNext(x), days=dlDays(dt);
      return '<div class="dl">'+
        '<div class="dl-date"><b class="num">'+dt.getDate()+'</b><span>'+AR_M[dt.getMonth()]+'</span><i class="num">'+dt.getFullYear()+'</i></div>'+
        '<div class="dl-main"><b>'+esc(x.org)+(x.time?' <span class="num tiny">'+esc(x.time)+'</span>':'')+'</b>'+
        '<span class="de tiny">'+esc(x.de)+'</span>'+
        '<p class="small muted" style="margin-top:4px">'+esc(x.note)+'</p>'+
        '<div class="row" style="margin-top:var(--s2)">'+
          '<span class="pill '+(days<=60?'amber':'')+'">باقي '+num(days)+' يوم</span>'+
          (x.reminder?'<span class="pill outline">تذكير مو موعد رسمي</span>':'')+
        '</div>'+
        '<div class="row" style="margin-top:var(--s3)">'+
          '<a class="btn sm" href="'+esc(gcalUrl(x))+'" target="_blank" rel="noopener noreferrer">تقويم Google '+ic('ext',13)+'</a>'+
          '<button class="btn ghost sm" onclick="dlIcs(\''+x.id+'\')">'+ic('download',13)+' ملف .ics</button>'+
          '<a class="btn ghost sm" href="'+esc(x.link)+'" target="_blank" rel="noopener noreferrer">الموقع الرسمي '+ic('ext',13)+'</a>'+
        '</div></div></div>';
    }).join('')+
    '</div>'+
    '<div class="note warn" style="margin-top:var(--s4)">'+ic('alert',17)+'<div>المواعيد فوق منقولة من دليلك وبتتغيّر من سنة لسنة. التاريخ اللي بينضاف لتقويمك هو أقرب تكرار جاي — أكّدو من الموقع الرسمي قبل ما تعتمد عليه. وزر «ملف .ics» بيشتغل لما تفتح الصفحة كملف على جهازك؛ داخل العرض المنشور استعمل زر تقويم Google.</div></div></div>';
}

/* ---------- الحالة ---------- */
let GSTAGE = 1, GTAB = 'd1';
const GF = { level:'ba', origin:'abroad', stage:'applying' };
const GOPEN = {};
const GQ = [
  { id:'level',  n:1, q:'شو بدك تدرس؟',            o:[['ba','بكالوريوس'],['ma','ماجستير'],['phd','دكتوراه']] },
  { id:'origin', n:2, q:'آخر شهادة معك من وين؟',    o:[['abroad','من خارج ألمانيا'],['germany','من ألمانيا']] },
  { id:'stage',  n:3, q:'وينك هلق من الجامعة؟',     o:[['applying','لسا عم دوّر / بقدّم'],['enrolled','مسجّل فعليًا']] }
];
function gSet(el,k,v){
  GF[k]=v; save();
  el.parentElement.querySelectorAll('button').forEach(b=>{ b.classList.remove('on'); b.setAttribute('aria-pressed','false'); });
  el.classList.add('on'); el.setAttribute('aria-pressed','true');
  const box=document.getElementById('gResults');
  if(box) box.innerHTML = grantsResultsHtml();
}
function gStage(n){ GSTAGE=n; GTAB='d1'; rerender(); window.scrollTo({top:0,behavior:'smooth'}); }
function gTab(id){ GTAB=id; rerender(); }
function gToggle(i){ GOPEN[i]=!GOPEN[i]; const el=document.getElementById('qc'+i); if(el) el.classList.toggle('open'); }

/* ---------- الشاشة ---------- */
SCREENS.grants = function(){
  let h = pageHead('منح الدراسة في ألمانيا — من الاختيار إلى القبول',
    'أداة من جزأين: الأول يحدد لك ما المنح التي تستطيع فعلًا التقديم عليها، والثاني يجهّزك للملف والمقابلة بتجارب ناس قدّموا قبلك.',
    'Stipendien');
  h += '<div class="wrap stack-lg" style="padding-bottom:var(--s6)">';
  h += printBar('grantsPrintAll()','grantsDocxAll()','اطبع دليل المنح / احفظ PDF');
  h += '<div class="grid c2">'+
    gStageCard(1,'SCHRITT 01','شو المنح المناسبة إلي؟','ثلاث ضغطات وبتشوف نتيجتك')+
    gStageCard(2,'SCHRITT 02','كيف بجهّز ملفي؟','الأوراق، رسالة الدافع، المقابلة')+
  '</div>';
  h += (GSTAGE===1 ? gView1() : gView2());
  h += '<div class="note info">'+ic('info',18)+'<div>كل المنح هنا مجانية التقديم بالكامل — أي جهة تطلب رسومًا مقابل «ضمان» منحة هي نصب. المعلومات مجمّعة من صفحات المؤسسات الرسمية ومن تقارير تجارب متقدمين منشورة. الشروط والمواعيد تتغيّر سنويًا، والموقع الرسمي هو المرجع الأخير دائمًا.</div></div>';
  h += '</div>';
  return h;
};
function gStageCard(n,eyebrow,title,sub){
  const on = GSTAGE===n;
  return '<button class="tile'+(on?' on':'')+'" onclick="gStage('+n+')" aria-pressed="'+on+'">'+
    '<span class="ic'+(on?'':' t')+'">'+num(String(n).padStart(2,'0'))+'</span>'+
    '<span style="flex:1"><span class="eyebrow">'+esc(eyebrow)+'</span>'+
    '<b style="font-size:1.06rem; margin-top:3px">'+esc(title)+'</b>'+
    '<span class="sub">'+esc(sub)+'</span></span></button>';
}

/* ================= الجزء الأول: أي منحة تناسبك ================= */
function gView1(){
  let h = '<div class="card pad-lg stack">'+
    GQ.map(q=>'<div class="field"><div class="qlab"><span class="qnum">'+q.n+'</span>'+esc(q.q)+'</div>'+
      '<div class="row">'+q.o.map(o=>'<button class="chip '+(GF[q.id]===o[0]?'on':'')+'" aria-pressed="'+(GF[q.id]===o[0])+'" onclick="gSet(this,\''+q.id+'\',\''+o[0]+'\')">'+esc(o[1])+'</button>').join('')+'</div></div>').join('')+
  '</div>';
  h += '<div id="gResults">'+grantsResultsHtml()+'</div>';
  h += '<div class="nba"><span style="flex:none;margin-top:2px">'+ic('bolt',20)+'</span><div style="flex:1">'+
    '<div class="k">الخطوة التالية</div><b>لقيت المنحة المناسبة؟ هلق الجزء الصعب.</b>'+
    '<p>الملف والمقابلة هنن اللي بيقرروا — مو القائمة.</p>'+
    '<button class="btn" onclick="gStage(2)">جهّز ملفك خطوة خطوة</button></div></div>';
  return h;
}
function grantsResultsHtml(){
  const fits=[], conds=[]; let hidden=0;
  GRANTS.forEach(s=>{
    const ok = s.level.includes(GF.level) && s.origin.includes(GF.origin) && s.stage.includes(GF.stage);
    if(!ok){ hidden++; return; }
    if(s.condOrigin==='notGermany' && GF.origin!=='germany') conds.push(s); else fits.push(s);
  });
  let h = '<div class="tally"><b class="num">'+fits.length+'</b><span>'+(fits.length===1?'منحة مناسبة لوضعك':'منح مناسبة لوضعك')+'</span></div>';
  if(!fits.length && !conds.length){
    h += '<div class="state">'+ic('search',22)+'<b>ما في منحة بتطابق هالتركيبة بالضبط</b>'+
      '<p>جرّب تغيّر «وينك هلق من الجامعة» — معظم المنح بتشترط تكون مسجّل.</p></div>';
  } else {
    if(fits.length) h += '<h2 class="grouptitle">فيك تقدّم عليها</h2><div class="grid c2">'+fits.map(s=>grantCard(s,false)).join('')+'</div>';
    if(conds.length) h += '<h2 class="grouptitle">فيها شرط لازم تتأكد منو</h2><div class="grid c2">'+conds.map(s=>grantCard(s,true)).join('')+'</div>';
  }
  if(hidden) h += '<p class="tiny" style="text-align:center; margin-top:var(--s4)">خبّينا '+hidden+' منحة ما بتناسب وضعك الحالي.</p>';
  return h;
}
function grantCard(s, cond){
  return '<article class="entity grant'+(cond?' cond':'')+'"><div class="body">'+
    '<span class="stamp">'+(cond?'بشروط':'مناسبة إلك')+'</span>'+
    '<div class="orgrow">'+obBadge(s.de)+'<h3>'+esc(s.ar)+'</h3></div>'+
    '<div class="de tiny" style="margin-top:2px">'+esc(s.de)+'</div>'+
    '<p class="small" style="margin-top:var(--s3)">'+esc(s.fit)+'</p>'+
    '<div class="money">'+esc(s.money)+'</div>'+
    (cond?'<p class="warnline">'+esc(s.condText)+'</p>':'')+
    (s.warn?'<p class="warnline">'+esc(s.warn)+'</p>':'')+
    '<details class="acc" style="margin-top:var(--s3); border:0"><summary style="padding:10px 0; color:var(--primary)">شو بتحتاج للتقديم</summary>'+
      '<div class="body" style="padding:0 0 6px"><ul class="ticks">'+s.needs.map(n=>'<li>'+esc(n)+'</li>').join('')+'</ul></div></details>'+
  '</div><div class="foot">'+
    '<a class="btn sm" href="'+esc(s.link)+'" target="_blank" rel="noopener noreferrer">'+esc(s.linkLabel)+' '+ic('ext',13)+'</a>'+
  '</div></article>';
}

/* ================= الجزء الثاني: تجهيز الملف ================= */
const GRANT_TABS = [
  { id:'d1', ar:'كيف بتشتغل اللجنة' },
  { id:'d2', ar:'الأوراق' },
  { id:'d3', ar:'رسالة الدافع' },
  { id:'d4', ar:'التقرير والنشاط' },
  { id:'d5', ar:'المقابلة' },
  { id:'d6', ar:'أخطاء بتسقّط' }
];
function gView2(){
  let h = '<div class="tabs">'+GRANT_TABS.map(t=>
    '<button class="'+(GTAB===t.id?'on':'')+'" onclick="gTab(\''+t.id+'\')">'+esc(t.ar)+'</button>').join('')+'</div>';
  h += '<div class="stack">'+({ d1:gP1, d2:gP2, d3:gP3, d4:gP4, d5:gP5, d6:gP6 }[GTAB]||gP1)()+'</div>';
  return h;
}
function gh2(t){ return '<h2 class="grouptitle">'+esc(t)+'</h2>'; }

function gP1(){
  return gh2('الطريق من الأول للآخر')+
  '<p class="lede" style="font-size:.98rem">معظم المؤسسات الكبيرة بتشتغل بثلاث مراحل، وكل مرحلة بتصفّي جزء كبير من المتقدمين. اللي بيفشلوا غالبًا مو لأنهم أضعف — لأنهم ما فهموا إن كل مرحلة بتقيس شي مختلف.</p>'+
  '<div class="card pad-lg"><div class="steps">'+
    gStep(1,'الفرز الورقي','~4 weeks','موظفين من المؤسسة بيقرأوا ملفك. هون العلامات ورسالة الدافع والتقرير هنن كل شي — ما في حدا رح يشوف وجهك. عند هاينريش بول مثلاً موظفين اتنين من قسمين مختلفين لازم يوافقوا لتعبر.')+
    gStep(2,'جلسة مع أستاذ معتمد (Vertrauensdozent)','~60 min','أستاذ جامعي متعاون مع المؤسسة، غالبًا بمدينتك أو قريب منها، بيقعد معك ساعة تقريبًا. بيكتب بعدها تقرير بيرشّحك أو لأ. أغلب الناس ما بيعرفوا إن هالمرحلة موجودة أصلاً وبيفاجأوا فيها.')+
    gStep(3,'يوم أو ورشة الاختيار','1–2 days','مقابلات فردية + نقاش جماعي، وأحيانًا عرض تقديمي. عند بعض المؤسسات بتوصلك النتيجة اليوم التاني مباشرة. عند مؤسسة الشعب الألماني هاد بيصير بسمنار عطلة نهاية أسبوع كامل بنُزُل شبابي.')+
  '</div></div>'+
  '<div class="note good">'+ic('info',18)+'<div><b>ملاحظة من تجربة حقيقية:</b> واحد وصل للورشة النهائية عند هاينريش بول وانرفض. سبب الرفض يلي كتبو بنفسو: ضل ساكت بالنقاش الجماعي وما تدخّل بالنقاط الحاسمة. بس بنفس الوقت — مين بيسيطر على النقاش وما بيخلي حدا يحكي كمان بيترك انطباع سيء. المطلوب توازن: تدخّل بمكان حاسم، وارجع افتح مجال لغيرك.</div></div>'+
  '<div class="card pad-lg"><h3 style="margin-bottom:var(--s3)">مواعيد لازم تكون بجيبتك</h3><ul class="ticks">'+
    '<li><b>هاينريش بول:</b> موعدين ثابتين بالسنة — 1 مارس و1 سبتمبر. البوابة بتفتح قبل الموعد بستة أسابيع بس.</li>'+
    '<li><b>كونراد أديناور (من داخل ألمانيا):</b> 15 يوليو الساعة 12:00 ظهرًا — الساعة مو تفصيل، البوابة بتسكّر.</li>'+
    '<li><b>منحة ألمانيا:</b> بتختلف حسب الجامعة، غالبًا بين إبريل ويوليو.</li>'+
    '<li><b>DAAD:</b> حسب البرنامج، الأكثر شيوعًا 15 يوليو و31 أكتوبر.</li></ul>'+
    '<p class="small" style="margin-top:var(--s3)">القاعدة العملية: بلّش تجهيز الملف <b>قبل الموعد بشهرين</b>، لأن التقرير من الأستاذ لحالو بدو أسبوعين لثلاثة، والترجمة المحلّفة بدها أيام.</p></div>'+
  deadlineBlock();
}
function gStep(n,t,when,d){
  return '<div class="step"><span class="dot">'+n+'</span><div><h4>'+esc(t)+' <span class="num tiny">'+esc(when)+'</span></h4>'+
    '<p class="small muted" style="margin-top:4px">'+esc(d)+'</p></div></div>';
}
function gP2(){
  const done = GRANT_DOCS.filter((d,i)=>S.checks['g_doc'+i]).length;
  const pct = Math.round(done/GRANT_DOCS.length*100);
  return gh2('الأوراق — شطّب وانت ماشي')+
  '<p class="lede" style="font-size:.98rem">هي القائمة العامة اللي بتغطي معظم المؤسسات. كل مؤسسة بتزيد أو بتنقّص شوي، بس هالتسعة هنن العمود الفقري.</p>'+
  '<div class="card pad-lg"><div class="row" style="justify-content:space-between; margin-bottom:var(--s2)">'+
    '<b>ملفك</b><span class="num" style="font-weight:600">'+done+' / '+GRANT_DOCS.length+' · '+pct+'%</span></div>'+
    '<div class="prog"><i style="width:'+pct+'%"></i></div>'+
    '<div style="margin-top:var(--s3)">'+GRANT_DOCS.map((d,i)=>
      '<label class="check '+(S.checks['g_doc'+i]?'done':'')+'">'+
      '<input type="checkbox" '+(S.checks['g_doc'+i]?'checked':'')+' onchange="S.checks[\'g_doc'+i+'\']=this.checked;save();rerender()">'+
      '<span>'+esc(d[0])+'<i style="display:block; font-style:normal; font-size:.84rem; color:var(--text-muted); line-height:1.6">'+esc(d[1])+'</i></span></label>').join('')+
    '</div></div>'+
  '<div class="card pad-lg"><h3>حوّل معدلك للنظام الألماني قبل ما يسألوك</h3>'+
    '<p class="small muted" style="margin-top:var(--s2)">الجامعات والمؤسسات بتستخدم «الصيغة البافارية المعدّلة» لتحويل المعدلات الأجنبية. بتطلع نتيجة من 1.0 (الأحسن) لـ4.0 (أدنى نجاح). حطّ أرقامك وشوف وين بتوقف — هيك بتعرف إذا فعلاً «فوق المتوسط» متل ما بتطلب المؤسسات.</p>'+
    '<div class="calc">'+
      '<div class="field"><label for="nmax">أعلى علامة ممكنة</label><input class="inp num" id="nmax" type="number" step="any" value="100" oninput="calcGrade()"></div>'+
      '<div class="field"><label for="nmin">أدنى علامة نجاح</label><input class="inp num" id="nmin" type="number" step="any" value="50" oninput="calcGrade()"></div>'+
      '<div class="field"><label for="nd">معدلك</label><input class="inp num" id="nd" type="number" step="any" value="85" oninput="calcGrade()"></div>'+
    '</div>'+
    '<span class="calcout" id="gradeout">—</span>'+
    '<p class="tiny" style="margin-top:var(--s3)">النتيجة تقريبية للاسترشاد فقط؛ الجامعة هي اللي بتحسبها رسميًا. الصيغة: <span class="num">X = 1 + 3 × (Nmax − Nd) ÷ (Nmax − Nmin)</span></p></div>'+
  '<div class="note warn">'+ic('alert',18)+'<div><b>الترجمة: وين بيوقع الناس</b><ul class="ticks warn" style="margin-top:var(--s2)">'+
    '<li>الترجمة لازم تكون من <b>مترجم محلّف (vereidigter / ermächtigter Übersetzer)</b> — ترجمتك انت أو ترجمة مكتب عادي ما بتنقبل.</li>'+
    '<li>التكلفة بتبدأ من حوالي 35–80 يورو للصفحة الواحدة. <b>ما تترجم كل شي</b> — بس الشهادة النهائية وكشف العلامات. باقي الشهادات ترجمها بس إذا انطلبت منك.</li>'+
    '<li>الترجمة <b>مش نفسها الاعتراف بالشهادة</b>. الترجمة بتخلّي ورقتك مقروءة، والاعتراف بيقيّم قيمتها بألمانيا. اسأل الجهة أي وحدة بدها.</li>'+
    '<li>خود <b>أكتر من نسخة أصلية</b> من الترجمة من أول مرة — نسخة إضافية بتكلّف حوالي 10 يورو، بس طلبها بعدين بيعني معاملة جديدة.</li></ul></div></div>'+
  '<div class="card pad-lg"><h3>بأي لغة بكتب؟</h3><p class="small muted" style="margin-top:var(--s2)">القاعدة عند المؤسسات الألمانية: <b>الملف كلو بالألماني</b>. الاستثناء إنو التقارير والترجمات ممكن تكون بالإنكليزي. مثلاً هاينريش بول: الملف بالألماني، بس التوصيات وترجمة الشهادات مقبولة بالإنكليزي، ولطلاب الدكتوراه الملخص لازم ألماني والبحث نفسو ممكن إنكليزي. برامج DAAD الدولية غالبًا بالإنكليزي — اقرا صفحة برنامجك.</p></div>';
}
function calcGrade(){
  const g=id=>parseFloat((document.getElementById(id)||{}).value);
  const mx=g('nmax'), mn=g('nmin'), nd=g('nd'), out=document.getElementById('gradeout');
  if(!out) return;
  if([mx,mn,nd].some(isNaN) || mx===mn){ out.textContent='—'; return; }
  let x = 1 + 3*(mx-nd)/(mx-mn);
  if(x<1) x=1;
  if(x>4){ out.textContent='unter 4,0 — nicht bestanden'; return; }
  out.textContent='≈ '+x.toFixed(1).replace('.',',')+' im deutschen System';
}
function gCmp(badTag,bad,goodTag,good){
  return '<div class="cmp"><div class="bad"><span class="tag">'+esc(badTag)+'</span>'+esc(bad)+'</div>'+
    '<div class="good"><span class="tag">'+esc(goodTag)+'</span>'+esc(good)+'</div></div>';
}
function gP3(){
  return gh2('رسالة الدافع — أهم ورقة بالملف')+
  '<p class="lede" style="font-size:.98rem">برشّح الوظيفة العادية، رسالة الدافع «صفحة ثالثة» إضافية. بالمنح، هي <b>القطعة الأساسية</b> اللي بيتقرر عليها إذا ملفك بيعبر المرحلة الأولى أصلاً. وأغلب الناس بيكتبوها غلط بنفس الطريقة تمامًا.</p>'+
  '<h3>الخطأ الأول: نسخة موسّعة عن السيرة الذاتية</h3>'+
  gCmp('GENERIC','«عملت تدريب بشركة X، ودرست فصل بالخارج، وكنت عضو بفريق طلابي.» — هاد سرد. اللي عم يقرا شافو أصلاً بالسيرة الذاتية وبينسى الجملة بعد ثانيتين.',
       'SPECIFIC','«بالتدريب اكتشفت إنو المشكلة الحقيقية مو نقص المعلومات، هي إنو حدا ما بيترجمها للناس. من وقتها وأنا عم إشتغل على هالنقطة، ولهيك اخترت هالتخصص.» — هون في خط سردي وشخصية.')+
  '<h3>الخطأ التاني: نص واحد لعشرين مؤسسة</h3>'+
  gCmp('GENERIC','«بتقدّم على هالمنحة لأني بحتاج تمويل لدراستي وبهتم كتير بتخصصي.» — هالجملة بتنطبق على أي حدا وأي مؤسسة، ومعناها عمليًا صفر.',
       'SPECIFIC','«بتقدّم عند هالمؤسسة تحديدًا لأن اشتغالها على [موضوع فعلي من موقعها] بيتقاطع مع [مشروعك/نشاطك]، والمنحة رح تخليني أوسّع هالشغل بدل ما ضلّ مقسوم بين الدراسة والشغل.»')+
  '<div class="note warn">'+ic('alert',18)+'<div><b>لا تخلّي المحور «أنا بحتاج مصاري»:</b> هاد من أكتر الأخطاء تكرارًا. اللجنة بتعرف إنك بحاجة — بس هي مو جمعية خيرية، هي عم تستثمر. اقلب الجملة: <b>ليش دعمي ربح للمؤسسة وللمجتمع؟</b> بدل «بحتاج المنحة لأدرس»، خليها «المنحة رح تفكّني من شغل الـMinijob وتخليني أعطي وقت أكتر لـ[نشاط ملموس]».</div></div>'+
  '<div class="card pad-lg"><h3 style="margin-bottom:var(--s3)">تفاصيل صغيرة بتفرق</h3><ul class="ticks">'+
    '<li>اكتب اسم الشخص المسؤول إذا معروف، مو «Sehr geehrte Damen und Herren». وتأكد من كتابة الاسم واللقب صح — الغلطة بالسطر الأول بتترك أثر.</li>'+
    '<li>غلطة إملائية وحدة بورقة بتقول للجنة إنك ما راجعت — وهاد أسوأ من ضعف اللغة نفسو. خلّي حدا ألماني يقرأها.</li>'+
    '<li>التزم بالطول المطلوب حرفيًا. إذا قالوا 500 كلمة، 500 كلمة. إذا صفحة ونص، ما تعمل تلاتة.</li>'+
    '<li>ما تعمل حالك كامل. اللجان بتشوف مئات الملفات المصقولة وبتميّز المبالغة بسرعة — شوية «حواف» حقيقية بتقنع أكتر من صورة مثالية.</li>'+
    '<li><b>احفظ نسخة من كل شي كتبتو.</b> بالمقابلة رح يسألوك عن جملة محددة من رسالتك ويطلبوا منك تشرحها — صار هاد فعليًا مع متقدمين عند بول.</li></ul></div>';
}
function gP4(){
  return gh2('التقرير من الأستاذ (Gutachten)')+
  '<p class="lede" style="font-size:.98rem">هاد مو تفصيل إداري — هاد شخص عندو ثقل بيضمنك قدام المؤسسة. وبدون تقرير قوي، أحسن العلامات ما بتنفع.</p>'+
  '<div class="card pad-lg"><h3 style="margin-bottom:var(--s3)">كيف تطلبو صح</h3><ul class="ticks">'+
    '<li><b>اختار حدا بيعرفك فعليًا</b> — أستاذ حضرتلو مادتين وحكيت معو، أحسن من أستاذ مشهور ما بيعرف وجهك.</li>'+
    '<li><b>اطلب قبل الموعد بثلاث أسابيع عالأقل.</b> بعض الأقسام بتقول صراحةً إنها بتحتاج أسبوعين لتلاتة.</li>'+
    '<li><b>ابعتلو الشغل جاهز:</b> سيرتك الذاتية، كشف علاماتك، رسالة الدافع، رابط المؤسسة، والموعد النهائي واضح بالإيميل. وإذا المؤسسة عندها نموذج جاهز (متل كونراد أديناور و DAAD) نزّلو وابعتو معهم.</li>'+
    '<li><b>لو قال «اكتبو انت وأنا بوقّع»</b> — هاد شي طبيعي وبيصير كتير. اكتبو بأمثلة ملموسة مو مدح فاضي، ونهّيه بجملة توصية صريحة، وخلّي حدا يراجع لغتو قبل ما توريه ياه.</li></ul></div>'+
  gh2('النشاط المجتمعي — شو بينحسب فعليًا')+
  '<p class="lede" style="font-size:.98rem">هاي النقطة اللي بتقصف أغلب المتقدمين العرب، لأنهم بيفكروا إنو ما عندهم شي. غالبًا عندهم — بس مو موثّق.</p>'+
  gCmp('DOESN’T COUNT','ساعدت مرة بفعالية. تطوّعت أسبوعين. عملت شي من سنين وما إلو أي إثبات. شي مدفوع الأجر.',
       'COUNTS','نشاط منتظم (أسبوعي أو شهري)، مستمر (من ضمن آخر سنة لثلاث سنوات)، غير مدفوع، وعندو ورقة تثبتو.')+
  '<div class="note good">'+ic('check',18)+'<div><b>أشياء بتعملها وما بتعرف إنها بتنحسب</b><ul class="ticks" style="margin-top:var(--s2)">'+
    '<li>مرافقة ناس عالدوائر الرسمية والترجمة إلهم (Behördengänge) — هاد مذكور حرفيًا كمثال معتمد.</li>'+
    '<li>تدريس أو مساعدة طلاب أصغر منك بالمواد أو باللغة.</li>'+
    '<li>نشاط بالمسجد أو الجمعية أو النادي الرياضي — تنظيم، تدريب، إدارة مجموعة.</li>'+
    '<li>شغل بمجلس الطلاب أو الـFachschaft بالجامعة.</li>'+
    '<li>رعاية فرد من العيلة أو تربية أولاد — كتير برامج بتحسبها ظرف بيرفع فرصتك مو بينقّصها.</li></ul>'+
    '<p class="small" style="margin-top:var(--s2)"><b>الحركة العملية:</b> اطلب من الجمعية أو المسجد أو النادي ورقة قصيرة فيها: شو بتعمل، من إيمتى، وكم ساعة بالأسبوع. ورقة بنص صفحة بتحوّل «نشاط» لـ«نشاط موثّق».</p></div></div>'+
  '<div class="card pad-lg"><h3>قصتك مو نقطة ضعف</h3><p class="small muted" style="margin-top:var(--s2)">منحة ألمانيا مثلاً بتحسب صراحةً «تجاوز عقبات بالمسار التعليمي» كنقطة إضافية، وبتذكر الهجرة والنزوح كمثال. مؤسسة فريدريش إيبرت وهاينريش بول بتشجعوا صراحةً أول جيل بالعيلة بيدخل الجامعة. يعني: قطع الدراسة، تعلّم لغة من الصفر، الشغل مع الدراسة — كلها بتنكتب، مو بتنخبّى. بس اكتبها <b>كمسار تجاوزتو</b>، مو كشكوى.</p></div>';
}
function gP5(){
  return gh2('المقابلة — أسئلة حقيقية انسألت')+
  '<p class="lede" style="font-size:.98rem">هي أسئلة موثّقة من تقارير متقدمين حقيقيين. اضغط على أي سؤال لتشوف شو بدن يسمعوا فعليًا — ووين الفخ.</p>'+
  '<div class="grid c2">'+GRANT_QS.map((x,i)=>
    '<button class="qc'+(GOPEN[i]?' open':'')+'" id="qc'+i+'" onclick="gToggle('+i+')">'+
      '<span class="qq">'+esc(x.q)+'</span>'+
      '<span class="hintline num">TAP TO OPEN</span>'+
      '<span class="ans"><p><b>شو بدهن يسمعوا</b>'+esc(x.w)+'</p>'+
      '<p class="trap"><b>الفخ</b>'+esc(x.t)+'</p></span></button>').join('')+'</div>'+
  '<div class="note good">'+ic('check',18)+'<div><b>ثلاث قواعد بتفرق أكتر من أي جواب</b><ul class="ticks" style="margin-top:var(--s2)">'+
    '<li><b>مو مطلوب منك تكون خبير بكل موضوع.</b> المطلوب يكون عندك رأي وتقدر تدافع عنو بحجة. هالجملة بتتكرر بكل تقارير الناجحين.</li>'+
    '<li><b>حضّر أسئلتك انت.</b> بآخر المقابلة رح يسألوك «عندك أسئلة؟» — و«لأ» جواب سيء. اسأل عن برنامج المؤسسة أو عن تجربة الشخص نفسو («انت كنت منحوي كمان، صح؟ شو أكتر شي استفدتو؟»). <b>وتجنّب تسأل عن المصاري.</b></li>'+
    '<li><b>الناس اللي قبالك بدهن ياك تنجح.</b> هنن مو محققين. أغلب من نجحوا بيقولوا إنهم طلعوا من المقابلة حاسين إنهم ما قدموا كفاية — وانقبلوا.</li></ul></div></div>'+
  '<div class="card pad-lg"><h3>إذا في نقاش جماعي</h3><p class="small muted" style="margin-top:var(--s2)">بيراقبوا شي واحد أساسي: كيف بتتعامل مع ناس بتختلف معك. تدخّل مبكر ولو بجملة، اربط كلامك بكلام غيرك («عم إبني على اللي قالتو…»)، واسحب حدا ساكت للنقاش — هالحركة الأخيرة بتحسب إلك مو عليك. لا تسكت طول الوقت، ولا تاخد كل المساحة.</p></div>';
}
function gP6(){
  return gh2('أخطاء بتسقّط الملف')+
  '<div class="note bad">'+ic('alert',18)+'<div><ul class="ticks bad">'+
    '<li><b>ملف ناقص أو متأخر ولو بدقيقة.</b> الأخطاء الشكلية من أكتر أسباب الرفض، ومعظم الجامعات بترفض الملفات الناقصة تلقائيًا بدون ما تراجعها.</li>'+
    '<li><b>التقديم على مؤسسة ما بتناسبك.</b> إذا ما فيك تشرح بجملتين ليش هي بالذات، لجنة الفرز رح تشوف هاد فورًا.</li>'+
    '<li><b>ازدواج التمويل.</b> ما فيك تاخد منحتين للهدف نفسو. مثلاً منحة ألمانيا ما بتنجمع مع منحة تانية بقيمة 30 يورو أو أكتر شهريًا، وهاينريش بول بتطلب توقّف الـBAföG قبل ما تبلّش.</li>'+
    '<li><b>الطلب باليد أو على ورق.</b> كل المؤسسات تقريبًا صارت أونلاين بس، والملفات الورقية بترجع.</li>'+
    '<li><b>التقديم من الموبايل.</b> بوابات DAAD وأغلب المؤسسات بتقول حرفيًا إن استعمال الموبايل محدود — استعمل كمبيوتر، خصوصًا آخر يوم.</li>'+
    '<li><b>تفوّت شرط عدد الفصول.</b> كتير مؤسسات بتشترط يبقالك 4 فصول عالأقل، وفيليغست بتشترط ما تكون تجاوزت الفصل التالت. هالشرط بيمشي مع الوقت — كل فصل بيمر بيقفل بابك.</li></ul></div></div>'+
  '<div class="card pad-lg"><h3>الرفض مو نهاية الطريق</h3><p class="small muted" style="margin-top:var(--s2)">أغلب المؤسسات بتسمحلك تعيد التقديم بعد الرفض — هاينريش بول بتطلب بس تذكر بملفك إنك قدّمت قبل. وناس كتير أخدوا المنحة بالمحاولة التانية بعد ما فهموا وين ضعفوا. والاستراتيجية الأذكى: قدّم على <b>أكتر من مؤسسة</b> بنفس الموسم — مو نفس النص، بس نفس الملف الأساسي معدّل لكل جهة.</p></div>';
}
SCREENS.grants.after = function(){ if(GSTAGE===2 && GTAB==='d2') calcGrade(); };

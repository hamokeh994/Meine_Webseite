/* ===== p3_careers.js ===== */
/* ================= قاعدة المعرفة: المجالات والمهن =================
   ملاحظة صدق: أسماء المهن الألمانية هنا هي مهن تدريب/دراسة معترف بها رسميًا في ألمانيا.
   أرقام الرواتب تظهر فقط عندما يكون لها مصدر (دليل التدريب المهني)، وما عدا ذلك تُترك فارغة
   ويُحال المستخدم إلى المصدر الرسمي. لا توجد أي وظائف أو شركات أو روابط مُختلَقة. */

const FIELDS = [
  { id:'it',      ar:'تقنية المعلومات والرقمنة', de:'IT & Digital' },
  { id:'health',  ar:'الرعاية الصحية والتمريض',  de:'Gesundheit & Pflege' },
  { id:'eng',     ar:'الهندسة والتقنية الصناعية', de:'Technik & Ingenieurwesen' },
  { id:'log',     ar:'اللوجستيات والنقل',        de:'Logistik & Verkehr' },
  { id:'biz',     ar:'الأعمال والإدارة والمال',   de:'Wirtschaft & Verwaltung' },
  { id:'handwerk',ar:'الحرف والمهن الفنية',      de:'Handwerk' },
  { id:'social',  ar:'التعليم والعمل الاجتماعي',  de:'Soziales & Erziehung' },
  { id:'hosp',    ar:'الفندقة والضيافة',         de:'Hotel & Gastronomie' },
  { id:'retail',  ar:'التجارة والبيع',           de:'Handel & Verkauf' },
  { id:'sci',     ar:'العلوم والمختبرات',        de:'Naturwissenschaft & Labor' },
  { id:'env',     ar:'الزراعة والبيئة',          de:'Agrar & Umwelt' },
  { id:'media',   ar:'الإعلام والتصميم',         de:'Medien & Gestaltung' },
  { id:'public',  ar:'القطاع العام والأمن',      de:'Öffentlicher Dienst & Sicherheit' }
];

const LANGS = ['A1','A2','B1','B2','C1'];
const EDUS  = [
  { id:'none',   ar:'بدون شهادة / تعليم أساسي' },
  { id:'haupt',  ar:'شهادة تعليم أساسي (Hauptschulabschluss)' },
  { id:'mittel', ar:'شهادة ثانوية متوسطة (Mittlere Reife)' },
  { id:'abitur', ar:'شهادة ثانوية عامة / بكالوريا (Abitur)' },
  { id:'bachelor', ar:'شهادة جامعية (Bachelor فأعلى)' }
];

/* المهن. t = سمات المهنة (0–3). spd = سرعة الوصول لسوق العمل (3 = الأسرع).
   p = المسارات الممكنة. lang = الحد الأدنى العملي للغة. edu = الحد الأدنى الشائع. */
const CAREERS = [
/* ---------------- IT ---------------- */
{id:'fi_ae', ar:'أخصائي معلوماتية — تطوير تطبيقات', de:'Fachinformatiker/in Anwendungsentwicklung', f:'it', p:['ausbildung','dual'],
 t:{tech:3,comp:3,det:3,crea:2,num:2,ppl:1}, lang:'B2', edu:'mittel', spd:2, shift:0, dur:'3 سنوات', pay:'1.125 €',
 desc:'تبرمج وتطوّر برامج وتطبيقات داخل شركة، وتتعلم التحليل والاختبار والتوثيق.',
 learn:['لغات برمجة وقواعد بيانات','تحليل متطلبات العميل وتصميم الحل','اختبار البرمجيات والتوثيق'],
 req:['تفكير منطقي وصبر على حل المشاكل','رياضيات جيدة','ألمانية تكفي لفهم الشروحات التقنية'],
 search:'Fachinformatiker Anwendungsentwicklung', study:'Informatik'},

{id:'fi_si', ar:'أخصائي معلوماتية — تكامل الأنظمة', de:'Fachinformatiker/in Systemintegration', f:'it', p:['ausbildung','dual'],
 t:{tech:3,comp:3,det:3,ppl:2,cust:2,hand:1}, lang:'B2', edu:'mittel', spd:2, shift:0, dur:'3 سنوات', pay:'1.125 €',
 desc:'تركّب وتدير الشبكات والسيرفرات وأنظمة التشغيل، وتدعم المستخدمين داخل الشركة.',
 learn:['الشبكات وأنظمة التشغيل','السيرفرات والتخزين والنسخ الاحتياطي','دعم المستخدمين وحل الأعطال'],
 req:['اهتمام بالعتاد والشبكات','تنظيم ودقة','تواصل مع زملاء غير تقنيين'],
 search:'Fachinformatiker Systemintegration', study:'Informatik'},

{id:'fi_dp', ar:'أخصائي معلوماتية — تحليل البيانات', de:'Fachinformatiker/in Daten- und Prozessanalyse', f:'it', p:['ausbildung','dual'],
 t:{tech:3,comp:3,num:3,det:3,crea:1}, lang:'B2', edu:'mittel', spd:2, shift:0, dur:'3 سنوات', pay:'1.125 €',
 desc:'تحلّل بيانات الشركة وتحوّلها إلى تقارير وقرارات، وتحسّن العمليات رقميًا.',
 learn:['قواعد البيانات ولغة SQL','تحليل العمليات وتصور البيانات','حماية البيانات (Datenschutz)'],
 req:['قوة في الأرقام والمنطق','دقة عالية','فضول تحليلي'],
 search:'Fachinformatiker Daten- und Prozessanalyse', study:'Data Science'},

{id:'it_sk', ar:'موظف مبيعات أنظمة تقنية', de:'IT-Systemkaufmann/-frau', f:'it', p:['ausbildung'],
 t:{tech:2,comp:3,cust:3,ppl:3,num:2,det:2}, lang:'B2', edu:'mittel', spd:2, shift:0, dur:'3 سنوات', pay:'1.093 €',
 desc:'تجمع بين التقنية والبيع: تقدّم حلول IT للعملاء وتحسب العروض وتدير المشاريع الصغيرة.',
 learn:['تحليل احتياج العميل وإعداد العروض','أساسيات الأنظمة والشبكات','الحساب التجاري وإدارة المشاريع'],
 req:['ألمانية جيدة للتواصل مع العملاء','ميل للبيع والتفاوض','فهم تقني أساسي'],
 search:'IT-Systemkaufmann', study:'Wirtschaftsinformatik'},

{id:'st_inf', ar:'دراسة علوم الحاسوب', de:'Studium Informatik (B.Sc.)', f:'it', p:['studium','dual'],
 t:{tech:3,comp:3,num:3,det:3,crea:2}, lang:'B2', edu:'abitur', spd:1, shift:0, dur:'3–4 سنوات', pay:null,
 desc:'مسار أكاديمي يفتح وظائف التطوير والبيانات والذكاء الاصطناعي والأمن السيبراني.',
 learn:['خوارزميات وهياكل بيانات','رياضيات وهندسة برمجيات','تخصص لاحق: بيانات، أمن، أنظمة'],
 req:['شهادة ثانوية معترف بها (تحقّق عبر anabin)','رياضيات قوية','ألمانية B2–C1 أو برنامج بالإنجليزية'],
 search:'Informatik', study:'Informatik'},

{id:'cyber', ar:'أمن المعلومات', de:'IT-Sicherheit / Cybersecurity', f:'it', p:['studium','quer','weiter'],
 t:{tech:3,comp:3,det:3,num:2}, lang:'B2', edu:'bachelor', spd:1, shift:0, dur:'مسار دراسة أو تخصص بعد خبرة IT', pay:null,
 desc:'حماية الأنظمة والشبكات. غالبًا يُدخل إليه بعد Ausbildung في IT أو دراسة جامعية + شهادات تخصصية.',
 learn:['تأمين الشبكات وتحليل الاختراقات','إدارة المخاطر والامتثال','مراقبة الأنظمة (SOC)'],
 req:['خبرة أو دراسة في IT أولًا','إنجليزية تقنية جيدة','تعلم مستمر'],
 search:'IT-Sicherheit', study:'IT-Sicherheit'},

/* ---------------- Health ---------------- */
{id:'pflege', ar:'ممرض/ة مؤهل', de:'Pflegefachmann/-frau', f:'health', p:['ausbildung'],
 t:{care:3,ppl:3,det:3,phys:3,tech:1,cust:2}, lang:'B2', edu:'mittel', spd:3, shift:1, dur:'3 سنوات', pay:'1.325 €',
 desc:'أعلى راتب تدريب بين المهن في الجدول، وطلب كبير جدًا في سوق العمل الألماني.',
 learn:['رعاية المرضى وقياس المؤشرات الحيوية','إعطاء الأدوية والتوثيق','التعامل مع الحالات الطارئة'],
 req:['ألمانية B2 مطلوبة عمليًا للتواصل مع المرضى','تحمّل الشفتات والعمل البدني','تعاطف وصبر'],
 search:'Pflegefachmann', study:'Pflege'},

{id:'pflegeass', ar:'مساعد تمريض', de:'Pflegefachassistent/in', f:'health', p:['ausbildung'],
 t:{care:3,ppl:3,phys:3,det:2}, lang:'B1', edu:'haupt', spd:3, shift:1, dur:'سنة – سنتان', pay:'1.075 €',
 desc:'مدخل أسرع إلى مجال التمريض، ويمكن البناء عليه لاحقًا نحو Pflegefachmann.',
 learn:['العناية الأساسية بالمرضى','مرافقة المسنين ودعم الحياة اليومية','أساسيات التوثيق'],
 req:['ألمانية B1 كحد أدنى','لياقة بدنية','استعداد للشفتات'],
 search:'Pflegefachassistent', study:null},

{id:'mfa', ar:'مساعد/ة طبيب في العيادة', de:'Medizinische/r Fachangestellte/r (MFA)', f:'health', p:['ausbildung'],
 t:{care:3,ppl:3,det:3,comp:2,cust:3}, lang:'B2', edu:'mittel', spd:3, shift:0, dur:'3 سنوات', pay:'1.000 €',
 desc:'العمل في العيادات والمستوصفات: استقبال المرضى، مساعدة الطبيب، وإدارة الملفات.',
 learn:['سحب الدم والإسعافات والتحاليل البسيطة','إدارة المواعيد وملفات المرضى','الفوترة مع شركات التأمين'],
 req:['ألمانية جيدة (تواصل يومي مع المرضى)','دقة وسرية','مظهر ومهنية في التعامل'],
 search:'Medizinische Fachangestellte', study:null},

{id:'zfa', ar:'مساعد/ة طبيب أسنان', de:'Zahnmedizinische/r Fachangestellte/r (ZFA)', f:'health', p:['ausbildung'],
 t:{care:3,ppl:3,det:3,hand:2,cust:3}, lang:'B1', edu:'haupt', spd:3, shift:0, dur:'3 سنوات', pay:null,
 desc:'مساعدة طبيب الأسنان أثناء العلاج، وتحضير الأدوات، وتنظيم العيادة.',
 learn:['مساعدة العلاج وتعقيم الأدوات','الأشعة والوقاية','إدارة المواعيد والفوترة'],
 req:['دقة يدوية','تحمّل رؤية العلاجات','ألمانية للتعامل مع المرضى'],
 search:'Zahnmedizinische Fachangestellte', study:null},

{id:'kfm_gw', ar:'موظف إداري في القطاع الصحي', de:'Kaufmann/-frau im Gesundheitswesen', f:'health', p:['ausbildung','dual'],
 t:{comp:3,num:3,det:3,ppl:2,cust:2}, lang:'B2', edu:'mittel', spd:2, shift:0, dur:'3 سنوات', pay:'1.113 €',
 desc:'الجانب الإداري والمالي للمستشفيات وشركات التأمين الصحي — مكتبي بالكامل.',
 learn:['محاسبة وفوترة خدمات صحية','قانون التأمين الصحي','تنظيم العمليات الإدارية'],
 req:['قوة في الأرقام','ألمانية كتابية جيدة','تنظيم'],
 search:'Kaufmann im Gesundheitswesen', study:'Gesundheitsmanagement'},

{id:'physio', ar:'أخصائي علاج طبيعي', de:'Physiotherapeut/in', f:'health', p:['ausbildung','studium'],
 t:{care:3,ppl:3,phys:3,hand:3,det:2}, lang:'B2', edu:'mittel', spd:2, shift:0, dur:'3 سنوات (تدريب مدرسي)', pay:null,
 desc:'تدريب مدرسي (schulische Ausbildung) — غالبًا بدون راتب وأحيانًا برسوم، فتأكد من التمويل مسبقًا.',
 learn:['التشريح والحركة','تقنيات العلاج اليدوي','بناء خطة علاج للمريض'],
 req:['لياقة بدنية','تواصل قوي','تأكد من الاعتراف بالشهادة قبل البدء'],
 search:'Physiotherapeut', study:'Physiotherapie'},

{id:'ergo', ar:'أخصائي علاج وظيفي', de:'Ergotherapeut/in', f:'health', p:['ausbildung','studium'],
 t:{care:3,ppl:3,crea:2,det:2,hand:2}, lang:'B2', edu:'mittel', spd:2, shift:0, dur:'3 سنوات (تدريب مدرسي)', pay:null,
 desc:'مساعدة الناس على استعادة قدرتهم على أداء الأنشطة اليومية بعد المرض أو الإصابة.',
 learn:['تقييم القدرات الوظيفية','تمارين وأنشطة علاجية','العمل مع الأطفال أو كبار السن'],
 req:['صبر وإبداع في التمارين','ألمانية جيدة','تدريب مدرسي — تحقق من الرسوم'],
 search:'Ergotherapeut', study:'Ergotherapie'},

{id:'notfall', ar:'مسعف طوارئ', de:'Notfallsanitäter/in', f:'health', p:['ausbildung'],
 t:{care:3,phys:3,det:3,ppl:3,tech:2}, lang:'B2', edu:'mittel', spd:2, shift:1, dur:'3 سنوات', pay:null,
 desc:'العمل في سيارات الإسعاف والتعامل مع الحالات الحرجة — يتطلب رخصة قيادة وأعصابًا هادئة.',
 learn:['الإنعاش والإسعاف المتقدم','قيادة سيارة الإسعاف','التنسيق مع المستشفيات'],
 req:['رخصة قيادة','لياقة بدنية عالية','ألمانية سريعة وواضحة تحت الضغط'],
 search:'Notfallsanitäter', study:null},

/* ---------------- Engineering ---------------- */
{id:'mechatronik', ar:'فني ميكاترونيك', de:'Mechatroniker/in', f:'eng', p:['ausbildung','dual'],
 t:{tech:3,hand:3,det:3,num:2,phys:2}, lang:'B1', edu:'mittel', spd:2, shift:1, dur:'3.5 سنوات', pay:null,
 desc:'مزيج ميكانيك + كهرباء + برمجة تحكّم: تركيب وصيانة الآلات والأنظمة الآلية.',
 learn:['الميكانيك والكهرباء والتحكم','برمجة أنظمة PLC','قراءة المخططات الفنية'],
 req:['فهم تقني عملي','دقة في القياس','استعداد لبيئة مصنع'],
 search:'Mechatroniker', study:'Mechatronik'},

{id:'industriemech', ar:'ميكانيكي صناعي', de:'Industriemechaniker/in', f:'eng', p:['ausbildung'],
 t:{hand:3,tech:3,det:3,phys:3}, lang:'B1', edu:'mittel', spd:2, shift:1, dur:'3.5 سنوات', pay:null,
 desc:'تصنيع وصيانة أجزاء وآلات صناعية داخل المصانع.',
 learn:['الخراطة والتشكيل واللحام','صيانة الآلات ومنع الأعطال','قراءة الرسومات الهندسية'],
 req:['عمل يدوي دقيق','تحمّل الوقوف والضجيج','التزام بالسلامة'],
 search:'Industriemechaniker', study:'Maschinenbau'},

{id:'elektro_bt', ar:'كهربائي أنظمة تشغيل', de:'Elektroniker/in für Betriebstechnik', f:'eng', p:['ausbildung'],
 t:{tech:3,hand:3,det:3,phys:2,num:2}, lang:'B1', edu:'mittel', spd:2, shift:1, dur:'3.5 سنوات', pay:null,
 desc:'تركيب وصيانة أنظمة الكهرباء والتحكم في المنشآت الصناعية — طلب مرتفع ومستقر.',
 learn:['الدوائر الكهربائية وأنظمة التحكم','السلامة الكهربائية والفحص','التشخيص وإصلاح الأعطال'],
 req:['انضباط شديد بقواعد السلامة','رؤية ألوان سليمة','عمل ضمن فريق'],
 search:'Elektroniker für Betriebstechnik', study:'Elektrotechnik'},

{id:'kfz', ar:'ميكاترونيك السيارات', de:'Kfz-Mechatroniker/in', f:'eng', p:['ausbildung'],
 t:{tech:3,hand:3,det:2,phys:3,cust:2}, lang:'B1', edu:'haupt', spd:2, shift:0, dur:'3.5 سنوات', pay:null,
 desc:'تشخيص وإصلاح السيارات بما فيها الأنظمة الكهربائية والهجينة والكهربائية.',
 learn:['أنظمة المحرك والفرامل','التشخيص الإلكتروني','السيارات الكهربائية (Hochvolt)'],
 req:['شغف بالسيارات','عمل بدني','دقة في التشخيص'],
 search:'Kfz-Mechatroniker', study:'Fahrzeugtechnik'},

{id:'zerspanung', ar:'فني تشغيل معادن CNC', de:'Zerspanungsmechaniker/in', f:'eng', p:['ausbildung'],
 t:{hand:3,tech:3,det:3,num:2,phys:2}, lang:'B1', edu:'mittel', spd:2, shift:1, dur:'3.5 سنوات', pay:null,
 desc:'تشغيل ماكينات CNC لإنتاج قطع معدنية بدقة عالية.',
 learn:['برمجة وتشغيل ماكينات CNC','القياس والتحقق من الجودة','قراءة الرسم الفني'],
 req:['دقة في أجزاء من الملّيمتر','صبر','عمل بالشفتات غالبًا'],
 search:'Zerspanungsmechaniker', study:null},

{id:'tpd', ar:'مصمم منتجات تقني (رسم هندسي)', de:'Technische/r Produktdesigner/in', f:'eng', p:['ausbildung'],
 t:{tech:3,comp:3,det:3,crea:2,num:2}, lang:'B2', edu:'mittel', spd:2, shift:0, dur:'3.5 سنوات', pay:null,
 desc:'تحويل الأفكار الهندسية إلى نماذج ورسومات ثلاثية الأبعاد على الكمبيوتر (CAD).',
 learn:['برامج CAD ثلاثية الأبعاد','معايير الرسم الفني','خصائص المواد'],
 req:['تصور مكاني قوي','دقة','عمل مكتبي طويل على الشاشة'],
 search:'Technischer Produktdesigner', study:'Maschinenbau'},

{id:'st_maschbau', ar:'دراسة الهندسة الميكانيكية', de:'Studium Maschinenbau (B.Eng.)', f:'eng', p:['studium','dual'],
 t:{tech:3,num:3,det:3,crea:2}, lang:'B2', edu:'abitur', spd:1, shift:0, dur:'3–4 سنوات', pay:null,
 desc:'مسار أكاديمي كلاسيكي في ألمانيا مع فرص واسعة في الصناعة.',
 learn:['رياضيات وفيزياء هندسية','التصميم والمواد','الديناميكا الحرارية والتحكم'],
 req:['ثانوية معترف بها (anabin)','رياضيات قوية','ألمانية B2–C1'],
 search:'Maschinenbau', study:'Maschinenbau'},

/* ---------------- Logistics ---------------- */
{id:'lagerlogistik', ar:'أخصائي لوجستيات المخازن', de:'Fachkraft für Lagerlogistik', f:'log', p:['ausbildung'],
 t:{det:3,phys:3,comp:2,num:2,hand:2,ppl:2}, lang:'B1', edu:'haupt', spd:3, shift:1, dur:'3 سنوات', pay:'1.028 €',
 desc:'استلام وتخزين وشحن البضائع، وتخطيط مساحات المستودع وتحسين العمليات.',
 learn:['أنظمة إدارة المخزون','قيادة الرافعة (Stapler)','تخطيط الشحن والتغليف'],
 req:['لياقة بدنية','دقة في الأرقام والجرد','استعداد للشفتات'],
 search:'Fachkraft für Lagerlogistik', study:'Logistik'},

{id:'fachlagerist', ar:'أمين مستودع', de:'Fachlagerist/in', f:'log', p:['ausbildung'],
 t:{det:3,phys:3,hand:2,num:2}, lang:'A2', edu:'haupt', spd:3, shift:1, dur:'سنتان', pay:'975 €',
 desc:'مدخل سريع (سنتان) إلى اللوجستيات، ويمكن إكماله لسنة ثالثة نحو Fachkraft für Lagerlogistik.',
 learn:['الاستلام والفحص والتخزين','التغليف والشحن','أساسيات أنظمة المخزون'],
 req:['عمل بدني منتظم','التزام بالمواعيد','ألمانية أساسية للتعليمات'],
 search:'Fachlagerist', study:null},

{id:'spedition', ar:'موظف شحن وخدمات لوجستية', de:'Kaufmann/-frau für Spedition und Logistikdienstleistung', f:'log', p:['ausbildung','dual'],
 t:{comp:3,num:3,det:3,ppl:3,cust:3}, lang:'B2', edu:'mittel', spd:2, shift:0, dur:'3 سنوات', pay:'1.102 €',
 desc:'تنظيم النقل الدولي: الحجز مع الناقلين، الجمارك، التسعير، والتواصل مع العملاء.',
 learn:['النقل البري والبحري والجوي','المستندات الجمركية والتأمين','حساب التكاليف والعروض'],
 req:['ألمانية وإنجليزية جيدة','تحمّل الضغط والمواعيد','قوة تفاوض'],
 search:'Kaufmann für Spedition und Logistikdienstleistung', study:'Logistikmanagement'},

{id:'bkf', ar:'سائق مهني (شاحنات/حافلات)', de:'Berufskraftfahrer/in', f:'log', p:['ausbildung','quer'],
 t:{det:3,phys:2,tech:2,out:2}, lang:'B1', edu:'haupt', spd:3, shift:1, dur:'3 سنوات (أو تأهيل مسرّع للمهنيين)', pay:null,
 desc:'مهنة عليها طلب مرتفع. تحتاج رخصة C/CE وشهادة التأهيل المهني (Berufskraftfahrerqualifikation).',
 learn:['قيادة آمنة وتأمين الحمولة','قوانين وقت القيادة والراحة','الصيانة الأساسية والمستندات'],
 req:['رخصة قيادة مناسبة + فحص طبي','تحمّل السفر والغياب','ألمانية للتعليمات والمستندات'],
 search:'Berufskraftfahrer', study:null},

{id:'disponent', ar:'منسّق نقل (Disponent)', de:'Disponent/in Transport & Logistik', f:'log', p:['quer','weiter'],
 t:{comp:3,num:3,det:3,ppl:3,cust:2}, lang:'B2', edu:'mittel', spd:2, shift:0, dur:'تغيير المهنة بعد خبرة أو Ausbildung لوجستي', pay:null,
 desc:'تخطيط الجولات وتوزيع الشاحنات والسائقين — مدخل شائع لأصحاب خبرة اللوجستيات القادمين من الخارج.',
 learn:['تخطيط الجولات وبرامج TMS','إدارة السائقين والوقت','حل المشاكل اللحظية'],
 req:['خبرة سابقة في النقل عادةً','ألمانية B2 للتواصل السريع','هدوء تحت الضغط'],
 search:'Disponent Logistik', study:'Logistikmanagement'},

/* ---------------- Business ---------------- */
{id:'buero', ar:'موظف إدارة مكتبية', de:'Kaufmann/-frau für Büromanagement', f:'biz', p:['ausbildung','dual'],
 t:{comp:3,det:3,num:2,ppl:2,cust:2}, lang:'B2', edu:'mittel', spd:2, shift:0, dur:'3 سنوات', pay:null,
 desc:'المهنة الإدارية الأوسع انتشارًا: تنظيم، مراسلات، فواتير، وتنسيق داخل أي قطاع.',
 learn:['المراسلات التجارية بالألمانية','المحاسبة الأساسية و Excel','تنظيم المواعيد والمشتريات'],
 req:['ألمانية كتابية جيدة (مهم جدًا)','تنظيم ودقة','سرعة على الكمبيوتر'],
 search:'Kaufmann für Büromanagement', study:'BWL'},

{id:'industriekfm', ar:'موظف تجاري صناعي', de:'Industriekaufmann/-frau', f:'biz', p:['ausbildung','dual'],
 t:{comp:3,num:3,det:3,ppl:2,cust:2}, lang:'B2', edu:'mittel', spd:2, shift:0, dur:'3 سنوات', pay:null,
 desc:'العمل التجاري داخل شركة صناعية: مشتريات، مبيعات، محاسبة، وموارد بشرية.',
 learn:['المشتريات وسلسلة التوريد','التكاليف والمحاسبة','المبيعات والتسويق'],
 req:['رياضيات جيدة','ألمانية B2 فما فوق','تفكير تجاري'],
 search:'Industriekaufmann', study:'BWL'},

{id:'personal', ar:'موظف موارد بشرية', de:'Personaldienstleistungskaufmann/-frau', f:'biz', p:['ausbildung'],
 t:{ppl:3,comp:3,cust:3,det:2,num:2}, lang:'B2', edu:'mittel', spd:2, shift:0, dur:'3 سنوات', pay:null,
 desc:'التوظيف واختيار المرشحين وإدارة شؤون الموظفين وعقود العمل.',
 learn:['اختيار المرشحين وإجراء المقابلات','قانون العمل الأساسي','حساب الرواتب'],
 req:['ألمانية قوية جدًا (تواصل يومي)','لباقة وحسّ بشري','سرية'],
 search:'Personaldienstleistungskaufmann', study:'Personalmanagement'},

{id:'bank', ar:'موظف بنك', de:'Bankkaufmann/-frau', f:'biz', p:['ausbildung','dual'],
 t:{num:3,comp:3,cust:3,det:3,ppl:3}, lang:'B2', edu:'abitur', spd:2, shift:0, dur:'2.5–3 سنوات', pay:null,
 desc:'استشارة العملاء في الحسابات والقروض والاستثمار — مهنة مطلوبة لكن منافستها عالية.',
 learn:['المنتجات المالية والقروض','استشارة العملاء','تحليل المخاطر'],
 req:['ألمانية ممتازة','مظهر ومهنية عالية','قوة في الأرقام'],
 search:'Bankkaufmann', study:'BWL Banking'},

{id:'steuer', ar:'مساعد محاسب ضرائب', de:'Steuerfachangestellte/r', f:'biz', p:['ausbildung'],
 t:{num:3,det:3,comp:3,ppl:1}, lang:'B2', edu:'mittel', spd:2, shift:0, dur:'3 سنوات', pay:null,
 desc:'إعداد الحسابات والإقرارات الضريبية داخل مكاتب المحاسبة — طلب مرتفع ومسار ترقٍّ واضح.',
 learn:['المحاسبة المالية والرواتب','قانون الضرائب','برامج مثل DATEV'],
 req:['حب الأرقام والقوانين','دقة عالية','ألمانية قانونية/كتابية'],
 search:'Steuerfachangestellte', study:'BWL Steuern'},

{id:'versicherung', ar:'موظف تأمين ومال', de:'Kaufmann/-frau für Versicherungen und Finanzanlagen', f:'biz', p:['ausbildung','dual'],
 t:{num:3,cust:3,ppl:3,det:3,comp:3}, lang:'B2', edu:'mittel', spd:2, shift:0, dur:'3 سنوات', pay:null,
 desc:'بيع واستشارة التأمينات ومعالجة المطالبات.',
 learn:['أنواع التأمين والمخاطر','استشارة العملاء','معالجة المطالبات'],
 req:['ألمانية قوية','ثقة في التواصل','دقة'],
 search:'Kaufmann für Versicherungen', study:'Versicherungswirtschaft'},

{id:'st_bwl', ar:'دراسة إدارة الأعمال', de:'Studium BWL (B.A.)', f:'biz', p:['studium','dual'],
 t:{num:3,comp:3,ppl:2,det:2,cust:2}, lang:'B2', edu:'abitur', spd:1, shift:0, dur:'3–4 سنوات', pay:null,
 desc:'الأوسع انتشارًا وأكثرها مرونة، لكن المنافسة عالية — التخصص والتدريب العملي يصنعان الفرق.',
 learn:['محاسبة وتمويل','تسويق وإدارة','اقتصاد وإحصاء'],
 req:['ثانوية معترف بها (anabin)','ألمانية B2–C1 أو برنامج إنجليزي','تنظيم ذاتي'],
 search:'Betriebswirtschaft', study:'Betriebswirtschaftslehre'},

/* ---------------- Handwerk ---------------- */
{id:'elektro_geb', ar:'كهربائي مبانٍ وطاقة', de:'Elektroniker/in für Energie- und Gebäudetechnik', f:'handwerk', p:['ausbildung'],
 t:{hand:3,tech:3,det:3,phys:3,cust:2,out:1}, lang:'B1', edu:'haupt', spd:3, shift:0, dur:'3.5 سنوات', pay:null,
 desc:'تمديدات كهربائية وأنظمة ذكية وألواح شمسية — طلب كبير جدًا ومسار واضح نحو Meister.',
 learn:['التمديدات وأنظمة الأمان','التقنية الذكية والطاقة الشمسية','الفحص والقياس'],
 req:['عمل في مواقع بناء أحيانًا','التزام صارم بالسلامة','رؤية ألوان سليمة'],
 search:'Elektroniker für Energie- und Gebäudetechnik', study:'Elektrotechnik'},

{id:'shk', ar:'فني تدفئة وتكييف وصحي', de:'Anlagenmechaniker/in SHK', f:'handwerk', p:['ausbildung'],
 t:{hand:3,tech:3,phys:3,det:2,cust:2,out:1}, lang:'B1', edu:'haupt', spd:3, shift:0, dur:'3.5 سنوات', pay:null,
 desc:'من أكثر المهن طلبًا في ألمانيا (المضخات الحرارية والتدفئة الحديثة).',
 learn:['تركيب التدفئة والمياه','المضخات الحرارية والطاقة المتجددة','الصيانة وإصلاح الأعطال'],
 req:['لياقة بدنية','عمل عند الزبائن (تواصل)','رخصة قيادة مفيدة'],
 search:'Anlagenmechaniker SHK', study:'Versorgungstechnik'},

{id:'tischler', ar:'نجار', de:'Tischler/in', f:'handwerk', p:['ausbildung'],
 t:{hand:3,crea:3,det:3,phys:3}, lang:'B1', edu:'haupt', spd:3, shift:0, dur:'3 سنوات', pay:null,
 desc:'تصنيع وتركيب الأثاث والأبواب والمطابخ من الخشب.',
 learn:['ماكينات النجارة والقياس','التصميم والتنفيذ','تركيب لدى الزبائن'],
 req:['حس جمالي ودقة','عمل بدني','سلامة مع الماكينات'],
 search:'Tischler', study:null},

{id:'maler', ar:'دهّان ومزخرف', de:'Maler/in und Lackierer/in', f:'handwerk', p:['ausbildung'],
 t:{hand:3,crea:2,phys:3,det:2,out:2}, lang:'A2', edu:'haupt', spd:3, shift:0, dur:'3 سنوات', pay:null,
 desc:'دهان وعزل وترميم الأسطح داخل وخارج المباني — من أسهل المداخل لمن ألمانيته ما زالت في البداية.',
 learn:['تحضير الأسطح والدهان','العزل الحراري','الترميم والديكور'],
 req:['عمل على السقالات','تحمّل الطقس','دقة في التشطيب'],
 search:'Maler und Lackierer', study:null},

{id:'metallbauer', ar:'حدّاد/فني إنشاءات معدنية', de:'Metallbauer/in', f:'handwerk', p:['ausbildung'],
 t:{hand:3,tech:3,phys:3,det:2,out:2}, lang:'B1', edu:'haupt', spd:3, shift:0, dur:'3.5 سنوات', pay:null,
 desc:'تصنيع وتركيب الأبواب والدرابزين والهياكل المعدنية واللحام.',
 learn:['اللحام والقص والتشكيل','قراءة المخططات','التركيب في الموقع'],
 req:['قوة بدنية','دقة','عمل في الورشة والموقع'],
 search:'Metallbauer', study:null},

/* ---------------- Social / Education ---------------- */
{id:'erzieher', ar:'مربّي أطفال', de:'Erzieher/in', f:'social', p:['ausbildung'],
 t:{ppl:3,care:3,crea:3,det:2,phys:2}, lang:'B2', edu:'mittel', spd:2, shift:0, dur:'3–5 سنوات (تدريب مدرسي)', pay:null,
 desc:'طلب كبير في الحضانات والمدارس. غالبًا تدريب مدرسي، وبعض الولايات توفر صيغًا مدفوعة (praxisintegriert).',
 learn:['علم نفس الطفل والتربية','تخطيط الأنشطة','العمل مع الأهل والفريق'],
 req:['ألمانية B2 على الأقل (مطلوبة فعليًا)','صبر وطاقة','سجل عدلي نظيف'],
 search:'Erzieher', study:'Soziale Arbeit'},

{id:'sozialass', ar:'مساعد اجتماعي', de:'Sozialassistent/in', f:'social', p:['ausbildung'],
 t:{ppl:3,care:3,det:2,crea:2}, lang:'B1', edu:'haupt', spd:2, shift:0, dur:'سنتان (تدريب مدرسي)', pay:null,
 desc:'مدخل إلى المجال الاجتماعي، وغالبًا خطوة تمهيدية نحو Erzieher.',
 learn:['رعاية ودعم الأشخاص','أساسيات التربية','التوثيق والتنظيم'],
 req:['تعاطف','ألمانية جيدة','استعداد لإكمال المسار لاحقًا'],
 search:'Sozialassistent', study:'Soziale Arbeit'},

{id:'hep', ar:'مربّي رعاية ذوي الاحتياجات', de:'Heilerziehungspfleger/in', f:'social', p:['ausbildung'],
 t:{care:3,ppl:3,phys:2,det:2,crea:2}, lang:'B2', edu:'mittel', spd:2, shift:1, dur:'3 سنوات', pay:null,
 desc:'مرافقة ودعم الأشخاص ذوي الإعاقة في حياتهم اليومية والعمل.',
 learn:['أساليب الدعم والتأهيل','التمريض الأساسي','تخطيط الدعم الفردي'],
 req:['صبر عالٍ','قوة نفسية','شفتات أحيانًا'],
 search:'Heilerziehungspfleger', study:'Heilpädagogik'},

{id:'st_sozial', ar:'دراسة العمل الاجتماعي', de:'Studium Soziale Arbeit (B.A.)', f:'social', p:['studium','dual'],
 t:{ppl:3,care:3,det:2,comp:2}, lang:'C1', edu:'abitur', spd:1, shift:0, dur:'3–4 سنوات', pay:null,
 desc:'مسار يتطلب لغة قوية جدًا لأن العمل قائم على التواصل والقانون الاجتماعي.',
 learn:['القانون الاجتماعي','علم النفس والتربية','الاستشارة وإدارة الحالات'],
 req:['ألمانية C1 عمليًا','ثانوية معترف بها','تعاطف ومهارة تواصل'],
 search:'Soziale Arbeit', study:'Soziale Arbeit'},

/* ---------------- Hospitality ---------------- */
{id:'koch', ar:'طاهٍ', de:'Koch/Köchin', f:'hosp', p:['ausbildung'],
 t:{hand:3,crea:3,phys:3,det:3,ppl:2}, lang:'A2', edu:'haupt', spd:3, shift:1, dur:'3 سنوات', pay:null,
 desc:'من أسرع المهن قبولًا لمن ألمانيته متوسطة، لكن ساعات العمل مسائية ونهاية الأسبوع.',
 learn:['تقنيات الطهي والمطبخ','التخطيط والشراء','النظافة والسلامة الغذائية (HACCP)'],
 req:['تحمّل الوقوف والحرارة','سرعة تحت الضغط','عمل مسائي وعطل'],
 search:'Koch', study:null},

{id:'hotelfach', ar:'موظف فندقي', de:'Hotelfachmann/-frau', f:'hosp', p:['ausbildung'],
 t:{cust:3,ppl:3,det:3,phys:2,comp:2}, lang:'B1', edu:'mittel', spd:3, shift:1, dur:'3 سنوات', pay:null,
 desc:'استقبال ونزلاء وتنظيم أقسام الفندق — مفيد جدًا لمن يجيد لغات متعددة.',
 learn:['الاستقبال والحجوزات','خدمة الضيوف والمطعم','التنظيم والحسابات'],
 req:['مظهر ولباقة','لغات (العربية والإنجليزية ميزة)','شفتات وعطل'],
 search:'Hotelfachmann', study:'Tourismusmanagement'},

{id:'veranstaltung', ar:'موظف تنظيم فعاليات', de:'Veranstaltungskaufmann/-frau', f:'hosp', p:['ausbildung','dual'],
 t:{crea:3,ppl:3,det:3,comp:3,num:2,cust:3}, lang:'B2', edu:'mittel', spd:2, shift:0, dur:'3 سنوات', pay:null,
 desc:'تخطيط وتنفيذ المؤتمرات والمعارض والفعاليات.',
 learn:['تخطيط الفعاليات والميزانيات','التسويق والرعاة','التنسيق مع الموردين'],
 req:['ألمانية قوية','تنظيم تحت ضغط','مرونة في المواعيد'],
 search:'Veranstaltungskaufmann', study:'Eventmanagement'},

/* ---------------- Retail ---------------- */
{id:'einzelhandel', ar:'موظف تجارة تجزئة', de:'Kaufmann/-frau im Einzelhandel', f:'retail', p:['ausbildung'],
 t:{cust:3,ppl:3,num:2,det:2,phys:2,comp:2}, lang:'B1', edu:'haupt', spd:3, shift:1, dur:'3 سنوات', pay:'1.030 €',
 desc:'البيع وإدارة البضائع في المتاجر الكبرى — مدخل واسع ومتاح في كل مدينة.',
 learn:['استشارة الزبون والبيع','إدارة المخزون والطلبات','الحساب والكاشير'],
 req:['ألمانية للتعامل اليومي','وقوف طويل','عمل أيام السبت'],
 search:'Kaufmann im Einzelhandel', study:'Handelsmanagement'},

{id:'verkaeufer', ar:'بائع', de:'Verkäufer/in', f:'retail', p:['ausbildung'],
 t:{cust:3,ppl:3,phys:2,num:2}, lang:'A2', edu:'haupt', spd:3, shift:1, dur:'سنتان', pay:'925 €',
 desc:'أقصر مسار (سنتان) ويمكن إكماله سنة ثالثة ليصبح Kaufmann im Einzelhandel.',
 learn:['البيع وخدمة الزبائن','ترتيب البضاعة','الكاشير'],
 req:['ألمانية أساسية تكفي للبداية','ودّ في التعامل','وقوف طويل'],
 search:'Verkäufer Einzelhandel', study:null},

{id:'ecommerce', ar:'موظف تجارة إلكترونية', de:'Kaufmann/-frau im E-Commerce', f:'retail', p:['ausbildung','dual'],
 t:{comp:3,num:3,crea:2,det:3,cust:2,tech:2}, lang:'B2', edu:'mittel', spd:2, shift:0, dur:'3 سنوات', pay:'1.058 €',
 desc:'إدارة المتاجر الإلكترونية: المنتجات، التسويق الرقمي، وتحليل المبيعات.',
 learn:['إدارة المتجر الإلكتروني والمنتجات','التسويق الرقمي وتحليل البيانات','خدمة العملاء أونلاين'],
 req:['ألمانية كتابية جيدة','ميل رقمي وتحليلي','دقة'],
 search:'Kaufmann im E-Commerce', study:'E-Commerce'},

{id:'grosshandel', ar:'موظف تجارة جملة وتصدير', de:'Kaufmann/-frau für Groß- und Außenhandelsmanagement', f:'retail', p:['ausbildung','dual'],
 t:{num:3,comp:3,cust:3,ppl:2,det:3}, lang:'B2', edu:'mittel', spd:2, shift:0, dur:'3 سنوات', pay:'1.097 €',
 desc:'الشراء والبيع بالجملة والاستيراد والتصدير — مفيد جدًا لمن لديه لغات وخبرة تجارية سابقة.',
 learn:['التفاوض والشراء','التجارة الدولية والجمارك','الحساب التجاري'],
 req:['ألمانية + إنجليزية','حس تجاري','دقة في العقود'],
 search:'Kaufmann für Groß- und Außenhandelsmanagement', study:'Außenhandel'},

/* ---------------- Science ---------------- */
{id:'chemielab', ar:'فني مختبر كيميائي', de:'Chemielaborant/in', f:'sci', p:['ausbildung'],
 t:{det:3,tech:3,num:3,hand:2,comp:2}, lang:'B2', edu:'mittel', spd:2, shift:1, dur:'3.5 سنوات', pay:null,
 desc:'إجراء التحاليل والتجارب في مختبرات الصناعة والدواء.',
 learn:['التحاليل الكيميائية والأجهزة','التوثيق العلمي','السلامة المخبرية'],
 req:['كيمياء ورياضيات جيدة','دقة شديدة','ألمانية علمية'],
 search:'Chemielaborant', study:'Chemie'},

{id:'biolab', ar:'فني مختبر أحياء', de:'Biologielaborant/in', f:'sci', p:['ausbildung'],
 t:{det:3,tech:3,num:2,hand:2}, lang:'B2', edu:'mittel', spd:2, shift:0, dur:'3.5 سنوات', pay:null,
 desc:'العمل في مختبرات البحث الطبي والبيولوجي.',
 learn:['زراعة الخلايا والتحاليل','الأجهزة المخبرية','تسجيل النتائج'],
 req:['صبر ودقة','أحياء وكيمياء','ألمانية علمية'],
 search:'Biologielaborant', study:'Biologie'},

/* ---------------- Environment ---------------- */
{id:'gaertner', ar:'بستاني / تنسيق حدائق', de:'Gärtner/in (Garten- und Landschaftsbau)', f:'env', p:['ausbildung'],
 t:{out:3,phys:3,hand:3,crea:2,det:2}, lang:'A2', edu:'haupt', spd:3, shift:0, dur:'3 سنوات', pay:null,
 desc:'العمل في الهواء الطلق وبناء وصيانة الحدائق — متطلب اللغة فيه أخف نسبيًا.',
 learn:['زراعة النباتات والعناية بها','بناء المسارات والأسوار','استخدام الآلات'],
 req:['العمل بكل الأحوال الجوية','قوة بدنية','رخصة قيادة مفيدة'],
 search:'Gärtner Garten- und Landschaftsbau', study:null},

{id:'landwirt', ar:'مزارع', de:'Landwirt/in', f:'env', p:['ausbildung'],
 t:{out:3,phys:3,tech:2,hand:3,det:2}, lang:'B1', edu:'haupt', spd:3, shift:1, dur:'3 سنوات', pay:null,
 desc:'إدارة المحاصيل والحيوانات والآلات الزراعية.',
 learn:['المحاصيل وتربية الحيوانات','الآلات الزراعية','إدارة المزرعة'],
 req:['ساعات غير منتظمة','عمل بدني','حياة في الريف غالبًا'],
 search:'Landwirt', study:'Agrarwissenschaft'},

{id:'umwelt', ar:'فني تقنيات معالجة المياه', de:'Umwelttechnologe/-login für Abwasserbewirtschaftung', f:'env', p:['ausbildung'],
 t:{tech:3,det:3,out:2,hand:2,num:2}, lang:'B1', edu:'mittel', spd:2, shift:1, dur:'3 سنوات', pay:null,
 desc:'تشغيل محطات معالجة المياه — قطاع عام مستقر ومطلوب.',
 learn:['عمليات المعالجة والتحاليل','صيانة المضخات والأنظمة','حماية البيئة'],
 req:['فهم تقني','استعداد للعمل الميداني','دقة'],
 search:'Umwelttechnologe Abwasserbewirtschaftung', study:'Umwelttechnik'},

/* ---------------- Media ---------------- */
{id:'mediengest', ar:'مصمم وسائط رقمية ومطبوعة', de:'Mediengestalter/in Digital und Print', f:'media', p:['ausbildung','dual'],
 t:{crea:3,comp:3,det:3,tech:2,cust:2}, lang:'B2', edu:'mittel', spd:2, shift:0, dur:'3 سنوات', pay:null,
 desc:'تصميم المواد المرئية للطباعة والويب داخل وكالات أو أقسام تسويق.',
 learn:['برامج التصميم والتيبوغرافيا','التصميم للطباعة والويب','التعامل مع طلب العميل'],
 req:['ملف أعمال (Portfolio) مهم جدًا','حس بصري','ألمانية للتواصل مع العملاء'],
 search:'Mediengestalter Digital und Print', study:'Kommunikationsdesign'},

{id:'marketing', ar:'موظف تسويق واتصال', de:'Kaufmann/-frau für Marketingkommunikation', f:'media', p:['ausbildung','dual'],
 t:{crea:3,ppl:3,comp:3,num:2,cust:3}, lang:'C1', edu:'abitur', spd:2, shift:0, dur:'3 سنوات', pay:null,
 desc:'تخطيط الحملات الإعلانية والمحتوى — مهنة لغوية بامتياز، تحتاج ألمانية قوية جدًا.',
 learn:['تخطيط الحملات والميزانيات','كتابة المحتوى والإعلان','قياس النتائج'],
 req:['ألمانية C1 عمليًا (الكتابة جوهر المهنة)','إبداع','حس تجاري'],
 search:'Kaufmann für Marketingkommunikation', study:'Marketing'},

/* ---------------- Public ---------------- */
{id:'verwaltung', ar:'موظف إدارة حكومية', de:'Verwaltungsfachangestellte/r', f:'public', p:['ausbildung','dual'],
 t:{comp:3,det:3,ppl:2,num:2,cust:2}, lang:'C1', edu:'mittel', spd:2, shift:0, dur:'3 سنوات', pay:null,
 desc:'العمل في البلديات والدوائر الرسمية — وظيفة مستقرة جدًا لكن اللغة والإجراءات صارمة.',
 learn:['القانون الإداري','معالجة معاملات المواطنين','الميزانيات العامة'],
 req:['ألمانية عالية جدًا (نصوص قانونية)','بعض الجهات تشترط إقامة/جنسية محددة — تحقّق','دقة والتزام'],
 search:'Verwaltungsfachangestellte', study:'Public Management'},

{id:'security', ar:'أخصائي حماية وأمن', de:'Fachkraft für Schutz und Sicherheit', f:'public', p:['ausbildung','quer'],
 t:{det:3,phys:3,ppl:2,tech:2,out:2}, lang:'B1', edu:'haupt', spd:3, shift:1, dur:'3 سنوات', pay:null,
 desc:'حماية المنشآت والفعاليات. يوجد أيضًا مدخل أسرع عبر شهادة §34a IHK للعمل كحارس أمن.',
 learn:['القانون والصلاحيات','تقنيات المراقبة','التعامل مع المواقف الحرجة'],
 req:['سجل عدلي نظيف (شرط أساسي)','شفتات ليلية','هدوء وضبط نفس'],
 search:'Fachkraft für Schutz und Sicherheit', study:'Sicherheitsmanagement'}
];

const TRAIT_LABELS = {
  tech:'الميل التقني', comp:'العمل على الكمبيوتر', num:'الأرقام والتحليل', ppl:'العمل مع الناس',
  care:'الرعاية ومساعدة الآخرين', cust:'التعامل مع الزبائن', crea:'الإبداع والتصميم',
  hand:'العمل اليدوي', phys:'العمل البدني', det:'الدقة والتنظيم', out:'العمل في الهواء الطلق'
};

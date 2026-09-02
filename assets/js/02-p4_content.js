/* ===== p4_content.js ===== */
/* ================= أسئلة التشخيص ================= */
const SCALE_LABELS = ['أبدًا','قليلًا','كثيرًا','جدًا'];

const ASSESS = [
  { id:'basics', key:'about', title:'عنك', sub:'نبدأ بأربعة أسئلة سريعة. لا نطلب بريدك ولا أي بيانات اتصال.',
    why:'نستخدمها لتجهيز البحث بمدينتك ولتقدير المسارات المتاحة لعمرك.', qs:[
    {id:'name', k:'text', q:'ما اسمك؟ (اختياري — للترحيب فقط)', ph:'أحمد', opt:true},
    {id:'age', k:'choice', q:'كم عمرك؟', o:[['u18','أقل من 18'],['18_24','18 – 24'],['25_34','25 – 34'],['35_44','35 – 44'],['45p','45 فأكثر']]},
    {id:'city', k:'text', q:'في أي مدينة تريد العمل أو التدريب؟', ph:'مثال: Hamburg', opt:true},
    {id:'plz', k:'text', q:'الرمز البريدي (PLZ) إن عرفته', ph:'مثال: 20095', opt:true}
  ]},
  { id:'basics', key:'edu', title:'التعليم والخبرة', sub:'ما الذي تحمله معك اليوم؟',
    why:'التعليم والخبرة يحددان أي المسارات مفتوح أمامك مباشرة وأيها يحتاج خطوة إضافية.', qs:[
    {id:'edu', k:'choice', q:'أعلى شهادة حصلت عليها؟', o:[['none','بدون شهادة رسمية'],['haupt','تعليم أساسي / إعدادي'],['mittel','ثانوية متوسطة'],['abitur','ثانوية عامة / بكالوريا'],['bachelor','شهادة جامعية']]},
    {id:'recog', k:'choice', q:'هل شهادتك معترف بها في ألمانيا؟', o:[['yes','نعم، تحققت وهي معترف بها'],['no','لا، أو غير معادَلة بعد'],['unknown','لا أعرف — لم أتحقق']]},
    {id:'exp', k:'choice', q:'كم سنة خبرة عمل لديك (بأي مجال)؟', o:[['0','بدون خبرة'],['1_2','سنة – سنتان'],['3_5','3 – 5 سنوات'],['6p','أكثر من 5 سنوات']]},
    {id:'prev', k:'text', q:'ما مجال عملك أو دراستك السابق؟', ph:'مثال: محاسبة، تمريض، برمجة…', opt:true}
  ]},
  { id:'lang', key:'lang', title:'اللغة الألمانية', sub:'أصدق إجابة هنا تعطيك أدق خطة.',
    why:'اللغة هي العامل الأول الذي يقرر أي الأبواب مفتوحة أمامك الآن وأيها بعد ستة أشهر.', qs:[
    {id:'de', k:'choice', q:'ما مستواك في الألمانية؟', o:[['A1','A1 — بداية'],['A2','A2 — أساسي'],['B1','B1 — متوسط'],['B2','B2 — متوسط متقدم'],['C1','C1 فأعلى'],['unknown','لا أعرف مستواي']]},
    {id:'cert', k:'choice', q:'هل معك شهادة لغة معتمدة؟', o:[['yes','نعم (Goethe / telc / ÖSD / TestDaF)'],['soon','مسجّل في امتحان قريبًا'],['no','لا']]},
    {id:'en', k:'choice', q:'وبالإنجليزية؟', o:[['low','ضعيف'],['mid','متوسط'],['high','جيد جدًا']]},
    {id:'learn', k:'choice', q:'هل أنت مستعد لتطوير لغتك خلال الأشهر القادمة؟', o:[['yes','نعم، بجدية'],['maybe','ربما، حسب الوقت'],['no','لا أستطيع حاليًا']]}
  ]},
  { id:'traits', key:'interests', title:'ميولك', sub:'ستة أسئلة قصيرة — أجب بصدق لا بما تظنه «الجواب الصحيح».',
    why:'النتيجة تُبنى على هذه الإجابات مباشرة، ونعرض لك كيف حُسبت.', qs:[
    {id:'tech', k:'scale', q:'تحب أن تفهم كيف تعمل الأجهزة والأنظمة التقنية؟'},
    {id:'comp', k:'scale', q:'مرتاح في العمل على الكمبيوتر لساعات طويلة؟'},
    {id:'num',  k:'scale', q:'تحب الأرقام والحسابات والجداول؟'},
    {id:'ppl',  k:'scale', q:'تحب العمل وسط الناس والتواصل المستمر؟'},
    {id:'care', k:'scale', q:'عندك صبر لرعاية الناس ومساعدتهم (مرضى، كبار سن، أطفال)؟'},
    {id:'cust', k:'scale', q:'مرتاح في التعامل مع زبائن وحل مشاكلهم؟'}
  ]},
  { id:'traits', key:'style', title:'طريقة عملك', sub:'خمسة أسئلة أخرى وننتهي من هذا الجزء.',
    why:'هذه الأسئلة تفصل بين المهن المكتبية والعملية والميدانية.', qs:[
    {id:'crea', k:'scale', q:'تحب التصميم والأفكار والأشياء التي فيها ذوق؟'},
    {id:'hand', k:'scale', q:'تحب العمل بيديك (تركيب، تصليح، بناء)؟'},
    {id:'phys', k:'scale', q:'العمل البدني والوقوف الطويل مناسب لك؟'},
    {id:'det',  k:'scale', q:'تهتم بالتفاصيل الصغيرة والترتيب والدقة؟'},
    {id:'out',  k:'scale', q:'تحب العمل خارج المكتب (مواقع، طبيعة، طقس متغير)؟'}
  ]},
  { id:'cond', key:'goal', title:'هدفك وظروفك', sub:'هذه الإجابات تعدّل ترتيب النتائج النهائي.',
    why:'مهنة ممتازة في غير ظرفك المناسب تبقى خيارًا سيئًا — لذلك نسأل.', qs:[
    {id:'speed', k:'choice', q:'ما الأهم لك الآن؟', o:[['fast','أدخل سوق العمل بأسرع وقت'],['balance','توازن: تدريب 2–3 سنوات براتب'],['long','مستعد لمسار طويل (دراسة) مقابل فرص أعلى']]},
    {id:'shift', k:'choice', q:'هل تقبل العمل بشفتات أو ليلًا أو في العطل؟', o:[['yes','نعم، لا مشكلة'],['some','أحيانًا'],['no','أفضّل دوامًا ثابتًا']]},
    {id:'move', k:'choice', q:'هل أنت مستعد للانتقال إلى مدينة أخرى داخل ألمانيا؟', o:[['yes','نعم'],['maybe','ربما لمدينة قريبة'],['no','لا، أريد البقاء في مدينتي']]},
    {id:'lic', k:'choice', q:'هل لديك رخصة قيادة؟', o:[['yes','نعم'],['soon','سأحصل عليها قريبًا'],['no','لا']]}
  ]},
  { id:'docs', key:'docs', title:'أوراقك وجاهزيتك', sub:'آخر خطوة قبل خطتك — هذه الإجابات تصنع نسبة جاهزيتك.',
    why:'أغلب الرفض سببه ملف ناقص، لا شخص غير مؤهل. نريد أن نعرف أين أنت من الملف.', qs:[
    {id:'cv', k:'choice', q:'هل لديك سيرة ذاتية بالألمانية (Lebenslauf)؟', o:[['yes','نعم وجاهزة'],['old','لدي قديمة تحتاج تحديثًا'],['no','لا، لم أبدأ بعد']]},
    {id:'certs', k:'choice', q:'شهاداتك مترجمة ومصدّقة؟', o:[['yes','نعم كلها'],['some','بعضها'],['no','لا']]},
    {id:'anabin', k:'choice', q:'هل تحققت من شهادتك في anabin؟', o:[['yes','نعم'],['no','لا'],['na','لا ينطبق — شهادتي ألمانية']]},
    {id:'profile', k:'choice', q:'هل لديك ملف مهني على LinkedIn أو XING؟', o:[['yes','نعم ومحدَّث'],['weak','موجود لكنه ضعيف'],['no','لا']]},
    {id:'permit', k:'choice', q:'ما وضعك القانوني الحالي؟', o:[['de_ok','لدي إقامة سارية في ألمانيا'],['de_wait','في ألمانيا وإقامتي قيد المعالجة'],['out','خارج ألمانيا ولم أبدأ بالتأشيرة'],['out_started','خارج ألمانيا وبدأت إجراءات التأشيرة']]}
  ]}
];
const WIZARD_TOTAL = ASSESS.length + 1;   /* +1 للخطوة الأخيرة: خطتك */

/* ================= المصادر الرسمية =================
   كل رابط هنا تم فتحه والتحقق منه بتاريخ 23.08.2026 */
const CHECKED = '23.08.2026';
const SOURCES = [
  { id:'ba_job', name:'Bundesagentur für Arbeit — Jobsuche', ar:'وكالة العمل الاتحادية — البحث عن وظائف',
    url:'https://www.arbeitsagentur.de/jobsuche/', deep:true,
    note:'أكبر قاعدة وظائف رسمية في ألمانيا. البحث فيها يدعم الرابط المباشر بالمهنة والمدينة ونصف القطر ونوع العرض.' },
  { id:'ba_ausb', name:'Bundesagentur für Arbeit — Ausbildung', ar:'وكالة العمل — صفحة التدريب المهني',
    url:'https://www.arbeitsagentur.de/bildung/ausbildung', deep:false,
    note:'شرح رسمي شامل عن التدريب المهني، أنواعه، والدعم المالي.' },
  { id:'ausbildungde', name:'Ausbildung.de', ar:'أوسبيلدونغ دوت دي',
    url:'https://www.ausbildung.de/suche/', deep:false,
    note:'أكبر موقع متخصص بأماكن التدريب، مع صفحات شرح لكل مهنة وتقييمات الشركات.' },
  { id:'hk', name:'Hochschulkompass', ar:'دليل الجامعات الرسمي (مؤتمر رؤساء الجامعات)',
    url:'https://www.hochschulkompass.de/studium/studiengangsuche.html', deep:false,
    note:'البحث الرسمي عن التخصصات الجامعية في كل ألمانيا. البحث داخلي — تُدخل التخصص في الموقع.' },
  { id:'ba_stud', name:'Bundesagentur für Arbeit — Studiensuche', ar:'وكالة العمل — البحث عن دراسة',
    url:'https://web.arbeitsagentur.de/studiensuche/', deep:false,
    note:'بحث رسمي بديل عن البرامج الجامعية مع معلومات عن الوظائف بعد التخرج.' },
  { id:'mig', name:'Make it in Germany', ar:'البوابة الرسمية للقادمين من الخارج',
    url:'https://www.make-it-in-germany.com/', deep:false,
    note:'بوابة الحكومة الألمانية للمهنيين الأجانب: التأشيرة، الاعتراف بالشهادات، العمل. متاحة بالألمانية والإنجليزية والفرنسية والإسبانية (لا توجد نسخة عربية حاليًا — تم التحقق في '+CHECKED+').' },
  { id:'anabin', name:'anabin (KMK)', ar:'قاعدة بيانات الاعتراف بالشهادات الأجنبية',
    url:'https://anabin.kmk.org/anabin.html', deep:false,
    note:'للتحقق إن كانت شهادتك أو جامعتك معترفًا بها في ألمانيا. الخطوة الأولى لأي شخص قادم من الخارج.' },
  { id:'bibb', name:'BIBB', ar:'المعهد الاتحادي للتعليم المهني',
    url:'https://www.bibb.de/', deep:false,
    note:'الجهة المرجعية لقوائم مهن التدريب وأنظمتها وإحصاءاتها.' },
  { id:'ihk', name:'IHK', ar:'غرف الصناعة والتجارة',
    url:'https://www.ihk.de/', deep:false,
    note:'قوائم الشركات المعتمدة للتدريب في منطقتك، والامتحانات، والاستشارة المجانية.' },
  { id:'eures', name:'EURES', ar:'بوابة الوظائف الأوروبية',
    url:'https://europa.eu/eures/portal/jv-se/home', deep:false,
    note:'وظائف في ألمانيا وأوروبا للباحثين من دول الاتحاد ودول أخرى.' },
  { id:'now', name:'Weiterbildungssuche (mein NOW)', ar:'البحث عن دورات التأهيل والتطوير',
    url:'https://mein-now.de/weiterbildungssuche', deep:false,
    note:'دورات Weiterbildung معتمدة، كثير منها ممول من وكالة العمل.' },
  { id:'bab', name:'Berufsausbildungsbeihilfe (BAB)', ar:'إعانة التدريب المهني',
    url:'https://www.arbeitsagentur.de/', deep:false,
    note:'دعم مالي شهري غير مسترد أثناء التدريب لمن يسكن مستقلًا. يُقدَّم عبر وكالة العمل قبل بدء التدريب.' },
  { id:'wg', name:'WG-Gesucht', ar:'البحث عن سكن مشترك',
    url:'https://www.wg-gesucht.de/', deep:false,
    note:'المنصة الأشهر للسكن المشترك (WG) — الخيار الأنسب لميزانية المتدرب.' }
];

/* ================= الألمانية المهنية ================= */
const VOCAB = {
  bewerbung:{ ar:'لغة التقديم (تصلح للجميع)', w:[
    ['die Bewerbung','طلب التقديم'],['der Lebenslauf','السيرة الذاتية'],['das Anschreiben','رسالة التقديم'],
    ['das Zeugnis','الشهادة'],['die Berufserfahrung','الخبرة المهنية'],['die Kenntnisse','المعارف/المهارات'],
    ['die Stellenanzeige','إعلان الوظيفة'],['das Vorstellungsgespräch','مقابلة العمل'],
    ['der Ausbildungsvertrag','عقد التدريب'],['die Probezeit','فترة التجربة'],
    ['die Kündigungsfrist','مهلة إنهاء العقد'],['das Arbeitszeugnis','شهادة خبرة من صاحب العمل']]},
  it:{ ar:'تقنية المعلومات', w:[
    ['die Anwendungsentwicklung','تطوير التطبيقات'],['die Systemintegration','تكامل الأنظمة'],
    ['die Schnittstelle','الواجهة البرمجية'],['die Datenbank','قاعدة البيانات'],['der Fehler / der Bug','الخطأ البرمجي'],
    ['die Anforderung','المتطلب'],['der Datenschutz','حماية البيانات'],['das Netzwerk','الشبكة'],
    ['die Störung','العطل'],['der Server','الخادم'],['die Dokumentation','التوثيق'],['das Ticket','طلب الدعم']]},
  health:{ ar:'الرعاية الصحية', w:[
    ['der Patient / die Patientin','المريض/ة'],['die Pflege','الرعاية'],['die Schicht','الشفت'],
    ['die Übergabe','تسليم الوردية'],['die Medikamente','الأدوية'],['der Blutdruck','ضغط الدم'],
    ['die Dokumentation','التوثيق'],['der Verband','الضماد'],['die Hygiene','النظافة والتعقيم'],
    ['die Visite','جولة الطبيب'],['der Notfall','الحالة الطارئة'],['die Mobilisation','مساعدة المريض على الحركة']]},
  log:{ ar:'اللوجستيات', w:[
    ['das Lager','المستودع'],['die Ware','البضاعة'],['der Wareneingang','استلام البضائع'],
    ['der Warenausgang','إخراج البضائع'],['die Lieferung','التسليم/الشحنة'],['der Lieferschein','إشعار التسليم'],
    ['der Stapler','الرافعة الشوكية'],['die Kommissionierung','تجهيز الطلبات'],['die Palette','البالة'],
    ['die Inventur','الجرد'],['die Spedition','شركة الشحن'],['der Zoll','الجمارك']]},
  handel:{ ar:'التجارة والبيع', w:[
    ['der Kunde / die Kundin','الزبون/ة'],['die Beratung','الاستشارة'],['die Kasse','الكاشير'],
    ['die Reklamation','الشكوى/الإرجاع'],['das Sortiment','تشكيلة المنتجات'],['der Umsatz','المبيعات'],
    ['der Rabatt','الخصم'],['die Bestellung','الطلبية'],['der Bestand','المخزون'],['die Rechnung','الفاتورة']]},
  buero:{ ar:'العمل المكتبي', w:[
    ['der Termin','الموعد'],['die Besprechung','الاجتماع'],['die Rechnung','الفاتورة'],
    ['die Buchhaltung','المحاسبة'],['das Angebot','العرض'],['die Frist','المهلة النهائية'],
    ['die Ablage','الأرشفة'],['der Vorgesetzte','المسؤول المباشر'],['die Abteilung','القسم'],['die Zusage','الموافقة']]},
  handwerk:{ ar:'الحرف والمهن الفنية', w:[
    ['die Baustelle','ورشة/موقع البناء'],['das Werkzeug','العدة'],['die Montage','التركيب'],
    ['die Wartung','الصيانة'],['die Reparatur','التصليح'],['die Sicherheit','السلامة'],
    ['der Meister','المعلّم المؤهل (ماستر حرفي)'],['die Leitung','الأنبوب/الخط'],['der Schaltplan','مخطط الدارة'],
    ['die Abnahme','الاستلام والفحص النهائي']]},
  gastro:{ ar:'المطاعم والفنادق', w:[
    ['der Gast','الضيف'],['die Bestellung','الطلب'],['die Speisekarte','قائمة الطعام'],
    ['die Rezeption','الاستقبال'],['die Reservierung','الحجز'],['die Küche','المطبخ'],
    ['die Hygienevorschrift','قواعد النظافة'],['der Service','الخدمة'],['die Schicht','الشفت']]}
};

/* ================= أسئلة المقابلة ================= */
const INTERVIEW = {
  general:[
    {de:'Erzählen Sie etwas über sich.', ar:'احكِ لي عن نفسك.', want:'دقيقة إلى دقيقتين: من أنت مهنيًا، ماذا تعلمت، ولماذا هذه المهنة. ليس سيرة حياة كاملة.'},
    {de:'Warum haben Sie sich bei uns beworben?', ar:'لماذا قدّمت عندنا تحديدًا؟', want:'شيء محدد عن الشركة (منتجها، حجمها، مكانها، تدريبها) — لا جملة عامة تصلح لأي شركة.'},
    {de:'Warum möchten Sie diesen Beruf lernen?', ar:'لماذا تريد تعلّم هذه المهنة؟', want:'ربط بين ميولك وشيء فعلته فعلًا (تجربة، دورة، عمل سابق).'},
    {de:'Was sind Ihre Stärken und Schwächen?', ar:'ما نقاط قوتك وضعفك؟', want:'قوة واحدة مع مثال، وضعف حقيقي مع ما تفعله لتحسينه.'},
    {de:'Wie ist Ihr Deutsch? Wie verbessern Sie es?', ar:'كيف مستواك بالألمانية وكيف تطوّره؟', want:'كن صادقًا في المستوى، واذكر خطة ملموسة (كورس، شريك لغة، ساعات أسبوعية).'},
    {de:'Wo sehen Sie sich in fünf Jahren?', ar:'أين ترى نفسك بعد خمس سنوات؟', want:'داخل نفس المجال: إنهاء التدريب، تخصص، أو مسؤولية أكبر داخل الشركة.'},
    {de:'Wie gehen Sie mit Stress um?', ar:'كيف تتعامل مع الضغط؟', want:'موقف واقعي + كيف رتّبت الأولويات + النتيجة.'},
    {de:'Haben Sie Fragen an uns?', ar:'هل لديك أسئلة لنا؟', want:'اسأل دائمًا: سير التدريب، الفريق، ما الذي يجعل متدربًا ناجحًا عندهم.'}
  ],
  it:[
    {de:'Welche Programmiersprachen oder Systeme kennen Sie?', ar:'ما اللغات أو الأنظمة التي تعرفها؟', want:'اذكر ما جرّبته فعلًا ومستواك فيه بصدق، مع مثال مشروع صغير.'},
    {de:'Beschreiben Sie ein Problem, das Sie technisch gelöst haben.', ar:'صف مشكلة تقنية حللتها.', want:'المشكلة → ما جرّبته → الحل → ما تعلمته.'},
    {de:'Wie erklären Sie einem Kunden ein technisches Problem?', ar:'كيف تشرح مشكلة تقنية لزبون غير تقني؟', want:'بلغة بسيطة وبدون مصطلحات، مع خطوة تالية واضحة.'}
  ],
  health:[
    {de:'Warum möchten Sie mit Menschen arbeiten?', ar:'لماذا تريد العمل مع الناس؟', want:'دافع شخصي حقيقي + إدراك أن العمل فيه جهد بدني ونفسي.'},
    {de:'Wie gehen Sie mit einem unfreundlichen Patienten um?', ar:'كيف تتصرف مع مريض عصبي؟', want:'هدوء، إصغاء، عدم أخذ الأمر شخصيًا، وإبلاغ الفريق عند الحاجة.'},
    {de:'Sind Schichtdienste für Sie in Ordnung?', ar:'هل الشفتات مناسبة لك؟', want:'إجابة صادقة — الكذب هنا يظهر خلال أول شهر.'}
  ],
  log:[
    {de:'Was ist für Sie im Lager am wichtigsten?', ar:'ما الأهم في العمل داخل المستودع؟', want:'الدقة والسلامة والالتزام بالوقت — واذكر مثالًا.'},
    {de:'Wie behalten Sie bei vielen Aufgaben den Überblick?', ar:'كيف تنظّم نفسك عند تعدد المهام؟', want:'نظام أولويات ملموس (قوائم، تسلسل، تأكيد مع المسؤول).'},
    {de:'Können Sie körperlich anstrengend arbeiten?', ar:'هل تتحمل العمل البدني؟', want:'نعم مع مثال من عمل سابق.'}
  ],
  biz:[
    {de:'Wie organisieren Sie Ihren Arbeitstag?', ar:'كيف تنظّم يوم عملك؟', want:'أدوات وطريقة ملموسة، وليس كلامًا عامًا.'},
    {de:'Wie gehen Sie mit einem Fehler in einer Rechnung um?', ar:'ماذا تفعل عند اكتشاف خطأ في فاتورة؟', want:'الإبلاغ فورًا، التصحيح الموثّق، ومنع تكراره.'},
    {de:'Wie sicher sind Sie in Excel?', ar:'ما مستواك في Excel؟', want:'مستوى صادق + مثال على ما أنجزته به.'}
  ],
  handwerk:[
    {de:'Haben Sie handwerkliche Erfahrung?', ar:'هل لديك خبرة يدوية؟', want:'أي خبرة حقيقية حتى لو غير رسمية — مع وصف ما نفّذته.'},
    {de:'Wie wichtig ist Ihnen Arbeitssicherheit?', ar:'ما أهمية السلامة المهنية عندك؟', want:'أساسية دائمًا — ومثال على التزامك بها.'},
    {de:'Stört Sie früh aufstehen und Arbeit bei Wetter?', ar:'هل يزعجك الاستيقاظ باكرًا والعمل في كل الأجواء؟', want:'إجابة صادقة وواقعية.'}
  ],
  retail:[
    {de:'Wie beraten Sie einen unentschlossenen Kunden?', ar:'كيف تنصح زبونًا متردّدًا؟', want:'أسئلة لفهم حاجته، ثم اقتراحان بحد أقصى، ثم قرار مريح له.'},
    {de:'Wie reagieren Sie auf eine Reklamation?', ar:'كيف تتعامل مع شكوى؟', want:'إصغاء، اعتذار عن الإزعاج، حل ضمن صلاحياتك، وتصعيد عند اللزوم.'}
  ],
  hosp:[
    {de:'Was bedeutet für Sie guter Service?', ar:'ما معنى الخدمة الجيدة عندك؟', want:'الانتباه للتفاصيل وتوقّع حاجة الضيف قبل أن يطلب.'},
    {de:'Arbeiten Sie gern am Wochenende?', ar:'هل تقبل العمل في العطل؟', want:'صراحة — هذا جوهر المهنة.'}
  ]
};

/* ================= قاعدة المعرفة (من الدليل المرفق) ================= */
const KB_SRC = 'دليل التدريب المهني في ألمانيا — Ausbildung Handbuch (الملف الذي رفعتَه، تاريخه 22.06.2026)';
const KB = [
  { id:'was', t:'ما هو التدريب المهني (Ausbildung)؟', body:`
    <p>نظام مزدوج (<span class="de">duales System</span>): تعمل في شركة حقيقية وتدرس في مدرسة مهنية بنفس الوقت، وتتقاضى راتبًا من اليوم الأول.</p>
    <div class="grid c4" style="margin-top:14px">
      <div class="card tint"><b class="num">B1</b><div class="tiny">الحد الأدنى المطلوب عادةً بالألمانية</div></div>
      <div class="card tint"><b class="num">3,5</b><div class="tiny">أقصى مدة للتدريب (سنوات)</div></div>
      <div class="card tint"><b class="num">750 €+</b><div class="tiny">راتب شهري وسطي للمتدرب</div></div>
      <div class="card tint"><b class="num">325+</b><div class="tiny">تخصص معترف به رسميًا</div></div>
    </div>
    <ul class="ticks" style="margin-top:14px">
      <li>3–4 أيام أسبوعيًا في الشركة (تعلّم عملي)</li>
      <li>1–2 يوم أسبوعيًا في المدرسة المهنية (<span class="de">Berufsschule</span>)</li>
      <li>في النهاية: امتحان أمام غرفة الصناعة والتجارة (IHK) أو غرفة الحرف (HWK)</li>
    </ul>` },
  { id:'pro', t:'إيجابيات التدريب المهني', body:`
    <ul class="ticks">
      <li><b>العمل قبل التخرج:</b> تكتسب خبرة عملية من اليوم الأول.</li>
      <li><b>راتب شهري:</b> يختلف حسب التخصص والشركة، ويتراوح غالبًا بين 724 و1.200 يورو أو أكثر.</li>
      <li><b>مدة أقصر من الجامعة:</b> 2,5 إلى 3,5 سنوات.</li>
      <li><b>تأمين صحي وضمان اجتماعي كامل</b> أثناء التدريب.</li>
      <li><b>إقامة قانونية مستقرة</b> طوال فترة التدريب.</li>
      <li><b>فرص توظيف مرتفعة:</b> كثير من الشركات توظّف متدربيها مباشرة (75–80% داخل الشركة نفسها).</li>
      <li><b>الدراسة في المدرسة المهنية مجانية.</b></li>
      <li><b>شهادة معترف بها</b> في ألمانيا وعدد من دول الاتحاد الأوروبي.</li>
      <li><b>تطور لاحق:</b> Meister أو Fachwirt أو دراسة متخصصة، وأحيانًا الالتحاق بالجامعة.</li>
    </ul>
    <div class="note info" style="margin-top:14px"><div><b>أرقام من الدليل:</b> متوسط راتب الخريج 2.500–3.500 يورو شهريًا؛ ومعدل بطالة خريجي الأوسبيلدونغ من الأدنى في أوروبا (أقل من 5%). الرواتب تختلف بحسب التخصص والمنطقة وسنة الإحصاء.</div></div>` },
  { id:'con', t:'سلبيات يجب معرفتها قبل القرار', body:`
    <ul class="ticks warn">
      <li>ليس للجميع — بعض الأشخاص يناسبهم المسار الأكاديمي أكثر.</li>
      <li>الراتب أثناء التدريب أقل من راتب الموظف المؤهل، وقد يبدأ من حوالي 724 يورو في بعض التخصصات.</li>
      <li>بيروقراطية وأوراق: ترجمة الوثائق، تقديم الطلبات، مراسلات رسمية.</li>
      <li>الاندماج قد يكون صعبًا في البداية بسبب اللغة أو بيئة العمل.</li>
      <li>بعض التخصصات غير متوفرة في مدينتك وتتطلب الانتقال.</li>
      <li>التزام طويل الأمد: قطع العقد دون سبب قد يؤثر على سجلك المهني.</li>
      <li>في حالات محدودة قد تُكلَّف بمهام لا علاقة لها بالتدريب — لذلك اختر الشركة بعناية.</li>
    </ul>` },
  { id:'vs', t:'التدريب المهني مقابل الدراسة الجامعية', body:`
    <div class="tablewrap"><table>
      <tr><th>الميزة</th><th>Ausbildung</th><th>Studium</th></tr>
      <tr><td>المدة</td><td>2,5 – 3,5 سنوات</td><td>3 – 4 سنوات (بكالوريوس)</td></tr>
      <tr><td>أسلوب التعلّم</td><td>عملي في الشركة + مدرسة مهنية</td><td>نظري وأكاديمي ومحاضرات</td></tr>
      <tr><td>الوضع المالي</td><td>راتب شهري (غالبًا 724 يورو فأكثر)، بلا رسوم دراسية</td><td>رسوم فصلية غالبًا 300–400 يورو + تكاليف المعيشة</td></tr>
      <tr><td>دخول سوق العمل</td><td>أسرع، وغالبًا توظيف مباشر من شركة التدريب</td><td>أطول، لكنه يفتح وظائف متخصصة وإدارية</td></tr>
      <tr><td>الشهادة</td><td>شهادة مهنية معترف بها (مثل Geselle في الحرف)</td><td>بكالوريوس، ماجستير، دكتوراه</td></tr>
    </table></div>
    <p class="small muted" style="margin-top:12px">من أصل 100 شخص بدأ: 87 يكملون الأوسبيلدونغ مقابل 72 يكملون البكالوريوس (بيانات BIBB وZDH كما وردت في الدليل).</p>` },
  { id:'docs', t:'الوثائق الأساسية للتقديم', body:`
    <div class="tablewrap"><table>
      <tr><th>الوثيقة</th><th>الأهمية</th><th>ملاحظة</th></tr>
      <tr><td>شهادة الثانوية / البكالوريا</td><td><span class="pill red">ضروري</span></td><td>أصلية + ترجمة محلفة، مصدّقة رسميًا من السفارة الألمانية</td></tr>
      <tr><td>جواز سفر ساري</td><td><span class="pill red">ضروري</span></td><td>يفضل صلاحية 6 أشهر بعد تاريخ السفر المتوقع</td></tr>
      <tr><td>كشف علامات (Notenspiegel)</td><td><span class="pill red">ضروري</span></td><td>تحقق من الاعتراف عبر anabin.kmk.org</td></tr>
      <tr><td>شهادة لغة ألمانية معتمدة</td><td><span class="pill red">ضروري</span></td><td>Goethe B1/B2 أو TestDaF أو ÖSD حسب التخصص</td></tr>
      <tr><td>سيرة ذاتية بالألمانية (Lebenslauf)</td><td><span class="pill red">ضروري</span></td><td>مختلفة عن العربية: مرتبة زمنيًا وبدون أخطاء لغوية</td></tr>
      <tr><td>رسالة تحفيز (Motivationsschreiben)</td><td><span class="pill red">ضروري</span></td><td>مخصصة لكل شركة وليست نصًا عامًا</td></tr>
      <tr><td>سجل عدلي (غير محكوم)</td><td><span class="pill amber">مهم</span></td><td>مطلوب خصوصًا في الرعاية الصحية ومهن الأطفال والأمن</td></tr>
      <tr><td>صورة احترافية (Bewerbungsfoto)</td><td><span class="pill amber">مهم</span></td><td>ليست إلزامية لكنها تعطي انطباعًا أفضل في كثير من المجالات</td></tr>
      <tr><td>شهادات ودورات إضافية</td><td><span class="pill amber">مهم</span></td><td>حوّلها إلى PDF وأرفقها إذا كانت مرتبطة بالتخصص</td></tr>
    </table></div>
    <div class="note warn" style="margin-top:14px"><div><b>نصيحة من الدليل:</b> إذا تُرجمت أوراقك أو صُدّقت وكانت مربوطة (مخروزة) مع بعضها، لا تفكّها لتصويرها — فكّ الأوراق قد يلغي اعتمادها. صوّرها كما هي.</div></div>` },
  { id:'find', t:'كيف تبحث عن Ausbildung وتحصل عليها', body:`
    <ol class="stack" style="padding-inline-start:20px; font-size:.94rem">
      <li><b>حدّد التخصص الذي يناسبك</b> — ابدأ من ميولك وقدراتك، وليس من الإعلان المتاح.</li>
      <li><b>ابحث في البوابات الرسمية</b> — وكالة العمل الاتحادية أولًا (مجانية وشاملة وفيها فلتر لكل منطقة).</li>
      <li><b>استخدم Ausbildung.de</b> — مئات الآلاف من الإعلانات مع فلاتر بالمنطقة والتخصص وتاريخ البدء.</li>
      <li><b>راسل الشركات مباشرة (Initiativbewerbung)</b> — لا تنتظر الإعلان؛ كثير من الأماكن تُملأ بهذه الطريقة.</li>
      <li><b>راجع IHK أو HWK في منطقتك</b> — عندهم قوائم الشركات المعتمدة للتدريب، ويمكن الاتصال بهم والسؤال.</li>
      <li><b>جهّز ملف تقديم كامل</b> — CV بالألمانية، رسالة تحفيز، شهادات مترجمة، ومستوى لغوي موثّق.</li>
    </ol>
    <div class="note info" style="margin-top:14px"><div><b>التوقيت مهم جدًا:</b> معظم أماكن التدريب تبدأ في فبراير/أغسطس. التقديم المثالي بين نوفمبر ومايو. الشركات الكبيرة تفتح التقديم أبكر، وتوجد أماكن متأخرة يبدأ التقديم لها من يونيو إلى ديسمبر.</div></div>
    <div class="note good" style="margin-top:10px"><div><b>نصائح البحث:</b> استخدم أكثر من موقع (نفس الشركة قد تنشر إعلانها في مكان واحد فقط) · فعّل التنبيهات البريدية · Xing وLinkedIn مفيدان خصوصًا للشركات الكبيرة · مجموعات فيسبوك العربية المتخصصة بالتدريب في ألمانيا.</div></div>` },
  { id:'strategy', t:'استراتيجية التقديم', body:`
    <ul class="ticks">
      <li><b>قدّم إلى 40 شركة على الأقل</b> — المعدل المناسب 35–40 طلبًا للحصول على مقابلات كافية.</li>
      <li><b>لا ترسل نفس الطلب للجميع</b> — افهم ماذا تعمل الشركة ومن هم عملاؤها، وعدّل الرسالة.</li>
      <li><b>تابع مع قسم HR</b> بعد 5–7 أيام بسؤال مهني عن حالة الطلب.</li>
      <li><b>اسأل عن سكن المتدربين</b> — بعض الشركات توفره وهذا يقلل التكاليف كثيرًا.</li>
      <li><b>اطلب تغذية راجعة عند الرفض</b> — بعض الشركات ترد وتعطيك ملاحظات مفيدة.</li>
      <li><b>تدرب على المقابلة بالألمانية</b> قبل أن تدخلها فعلًا.</li>
      <li><b>تعلّم مصطلحات تخصصك</b> — مستوى B1 العام وحده لا يكفي داخل المهنة.</li>
    </ul>` },
  { id:'visa', t:'تأشيرة التدريب المهني — الشروط', body:`
    <p>ثلاثة شروط أساسية تطلبها السفارات الألمانية:</p>
    <ol class="stack" style="padding-inline-start:20px; font-size:.94rem; margin-top:10px">
      <li><b>مكان تدريب مؤكد</b> — إثبات قبول رسمي من شركة أو مؤسسة تعليمية في ألمانيا.</li>
      <li><b>إثبات اللغة</b> — المستوى المطلوب عمومًا B1 وفق الإطار الأوروبي (GER). الاستثناء: إذا فحصت المؤسسة التعليمية لغتك وأصدرت قبولًا مباشرًا، أو عند وجود كورس لغة تحضيري مشروط قبل بدء التدريب.</li>
      <li><b>تأمين تكاليف المعيشة</b> — يختلف المبلغ بحسب نوع التدريب.</li>
    </ol>
    <div class="tablewrap" style="margin-top:14px"><table>
      <tr><th>نوع التدريب</th><th>المبلغ الشهري المطلوب (2026)</th><th>طرق الإثبات</th></tr>
      <tr><td>التدريب المدرسي (Schulisch)</td><td class="num">959 € صافي كحد أدنى</td><td>حساب بنكي مغلق (Sperrkonto)، كفالة خماسية (Verpflichtungserklärung)، أو منحة رسمية</td></tr>
      <tr><td>التدريب العملي (Betrieblich)</td><td class="num">1.048 € إجمالي أو 822 € صافي</td><td>عقد التدريب نفسه؛ وإذا كان الراتب أقل تُسدّ الفجوة بحساب مغلق أو كفالة</td></tr>
    </table></div>
    <div class="note warn" style="margin-top:14px"><div><b>هذه أرقام وشروط تتغير.</b> وردت في الدليل المرفق لعام 2026 — تحقّق منها دائمًا في موقع السفارة الألمانية في بلدك وفي Make it in Germany قبل الاعتماد عليها. هذه المنصة لا تقدّم استشارة قانونية.</div></div>
    <div class="note info" style="margin-top:10px"><div><b>ملاحظة:</b> السفارة تحصل داخليًا على موافقة وكالة العمل الاتحادية (BA) للتأكد من مطابقة شروط عملك مع المتدربين المحليين — إجراء داخلي لا يتطلب منك تدخلًا.</div></div>
    <p class="small" style="margin-top:12px"><b>أثناء التدريب:</b> إقامة قانونية تغطي كامل الفترة · يُسمح بعمل جانبي مستقل عن التدريب لتحسين الدخل · يمكن حضور كورس لغة تحضيري قبل بدء التدريب الفعلي.</p>` },
  { id:'after', t:'بعد التخرج: العمل والإقامة', body:`
    <ul class="ticks">
      <li><b>مرحلة البحث عن عمل:</b> عند التخرج بنجاح يحق لك البقاء داخل ألمانيا حتى 18 شهرًا للبحث عن وظيفة تناسب مؤهلاتك — <span class="de">§ 20 Abs. 1 Nr. 3 AufenthG</span>. يُقدَّم الطلب لدى دائرة الأجانب قبل انتهاء إقامة التدريب.</li>
      <li><b>خريجو مساعدي الرعاية والتمريض:</b> إقامة بحث عن عمل 12 شهرًا قابلة للتمديد 6 أشهر، مع مرونة في ممارسة أي نشاط اقتصادي خلال البحث — <span class="de">§ 19c Abs. 1 AufenthG</span> بالارتباط مع <span class="de">§ 22a BeschV</span>.</li>
      <li><b>الإقامة الدائمة (Niederlassungserlaubnis):</b> يمكن الحصول عليها بعد سنتين فقط (24 شهرًا) من العمل الفعلي بعد إتمام التدريب، بشرط استيفاء الشروط العامة — <span class="de">§ 18c Abs. 1 S. 2 AufenthG</span>.</li>
    </ul>
    <div class="note warn" style="margin-top:14px"><div>مواد القانون أعلاه منقولة من الدليل المرفق. القوانين تتغير — راجع دائرة الأجانب المحلية أو مصدرًا رسميًا قبل أي قرار.</div></div>` },
  { id:'money', t:'الدعم المالي أثناء التدريب', body:`
    <ul class="ticks">
      <li><b>إعانة التدريب المهني (BAB):</b> دعم شهري غير مسترد من وكالة العمل لمن يعيش في شقة مستقلة ولا يكفيه راتبه. إذا رُفض الطلب يمكن التقديم على إعانة السكن (Wohngeld).</li>
      <li><b>إعانة الأطفال (Kindergeld):</b> تستمر أثناء التدريب حتى سن 25 بشروط معينة، ويمكن أحيانًا تحويلها لك مباشرة.</li>
      <li><b>دعم تكاليف البحث عن تدريب (Vermittlungsbudget):</b> يشمل تكاليف ملفات التقديم والوثائق والترجمة والتصديق وتكاليف السفر للمقابلات وتكاليف الانتقال.</li>
      <li><b>منحة التنقل (Mobilitätszuschuss):</b> خلال السنة الأولى لتمويل رحلتين لزيارة العائلة، بشرط أن يبعد مكان التدريب مسافة ساعة على الأقل.</li>
      <li><b>القرض الطلابي التنموي (Schüler-BAföG):</b> خاص بالتدريب المهني المدرسي.</li>
    </ul>
    <div class="note bad" style="margin-top:14px"><div><b>شرط مهم جدًا:</b> يجب تقديم الطلب والموافقة عليه من المستشار المهني <b>قبل</b> دفع أي مبلغ — لا تعويض بأثر رجعي.</div></div>` },
  { id:'arrive', t:'أول خطوات الوصول إلى ألمانيا', body:`
    <ol class="stack" style="padding-inline-start:20px; font-size:.94rem">
      <li><b>تسجيل السكن (Anmeldung)</b> في البلدية (Bürgeramt) بعد استئجار السكن — ورقة التسجيل مطلوبة في أغلب المعاملات.</li>
      <li><b>فتح حساب بنكي</b> — تحتاج عادةً جواز السفر وورقة التسجيل. اختر بنكًا بدون رسوم شهرية.</li>
      <li><b>التأمين الصحي</b> — إلزامي؛ إذا كنت تعمل يسجّلك صاحب العمل غالبًا.</li>
      <li><b>الرقم الضريبي (Steuer-ID)</b> — يصلك بالبريد بعد تسجيل السكن، وهو ضروري للعمل.</li>
      <li><b>تصريح الإقامة</b> — إذا كنت من خارج الاتحاد الأوروبي، لاستخراجه أو تجديده.</li>
      <li><b>عقود الكهرباء والإنترنت والهاتف</b> — لا توقّع أول عرض؛ قارن أولًا عبر مواقع المقارنة.</li>
      <li><b>بعد الحصول على عمل</b> — أعطِ صاحب العمل رقم الحساب البنكي والرقم الضريبي ومعلومات التأمين الصحي.</li>
    </ol>
    <p class="small muted" style="margin-top:10px">الترتيب الأفضل: سكن ← تسجيل سكن ← حساب بنكي ← تأمين صحي ← رقم ضريبي ← إقامة (إن لزم) ← مقارنة عقود الإنترنت والكهرباء.</p>` },
  { id:'housing', t:'السكن', body:`
    <ul class="ticks">
      <li><b>سكن مؤسسة Azubiwerk:</b> غرف مجهزة مخصصة للمتدربين، بأسعار معقولة جدًا مقارنة بالسوق. مؤسسة Azubiwerk المذكورة في الدليل تعمل في هامبورغ فقط. قدّم مبكرًا — قبل بدء التدريب بستة أشهر على الأقل، لأن الضغط عليها كبير.</li>
      <li><b>السكن المشترك (WG):</b> تستأجر غرفة خاصة وتتشارك المطبخ والحمام. أرخص، وتتقاسم الفواتير، وتمارس الألمانية يوميًا مع رفقائك. المنصة الأشهر: WG-Gesucht.</li>
    </ul>
    <p class="small muted" style="margin-top:10px">الخلاصة من الدليل: ركّز بحثك على هذين الخيارين لأنهما الأنسب لميزانية المتدرب.</p>` }
];

/* ================= معجم تحليل الـCV ================= */
const CV_SECTIONS = [
  { id:'contact', ar:'بيانات التواصل', de:'Persönliche Daten / Kontakt', keys:['persönliche daten','kontakt','angaben zur person','personal','بيانات'] },
  { id:'exp',     ar:'الخبرة المهنية',  de:'Berufserfahrung',  keys:['berufserfahrung','berufliche erfahrung','praxiserfahrung','work experience','erfahrung','praktikum','beschäftigung'] },
  { id:'edu',     ar:'التعليم',        de:'Ausbildung / Schulbildung', keys:['ausbildung','schulbildung','bildung','studium','education','schule','abschluss'] },
  { id:'skills',  ar:'المهارات',       de:'Kenntnisse / Fähigkeiten', keys:['kenntnisse','fähigkeiten','fahigkeiten','skills','edv','it-kenntnisse','qualifikationen'] },
  { id:'lang',    ar:'اللغات',         de:'Sprachkenntnisse', keys:['sprachen','sprachkenntnisse','languages'] }
];
const ATS_RISK_WORDS = ['tabelle','textbox','wordart'];
const DE_COMMON = ['und','der','die','das','mit','für','bei','von','im','als','ich','ein','eine','zu','auf','ausbildung','erfahrung','kenntnisse','sprachen','deutsch'];
const JD_STOP = new Set(('und oder der die das den dem des ein eine einer eines einem einen mit für fur von vom bei im in an auf aus als zu zum zur ist sind war wird werden wir sie du er es ihr ihre unser unsere dein deine sich nicht auch noch nur schon sowie bzw ca etc unserem unseren unserer am dass dann durch über uber nach vor bis zwischen ohne gegen um je pro per the and for with you your our are will have has this that job stelle stellen bewerbung bewerber bewerberin arbeit team unternehmen firma gmbh ag co kg mbh position aufgaben profil bieten suchen suchst freuen freuen wir uns senden bewerbe bewerben mehr sehr gut gute guter gerne wichtig neue neuen neues jahre jahren monat monate woche stunden haben hast habe vorteil idealerweise wuenschenswert wünschenswert abgeschlossene abgeschlossenes mindestens gehoert gehört zudem dabei damit dafür dafuer bereits immer alle allen jeder jedes viel viele').split(/\s+/));

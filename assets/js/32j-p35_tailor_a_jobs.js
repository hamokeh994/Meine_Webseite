/* ===== p35_tailor_a_jobs.js ===== */
/* مهن إضافية لأداة «سيرة ورسالة من إعلان». لكل مهنة: مهام شائعة + مهارات/كلمات مناسبة.
   تظهر فقط حين يختار الشخص مهنته. الصيغة: [عربي, ألماني]. اختر ما ينطبق عليك فعلًا. */
const TL_JOBS_X = (function(){
  const J = (id,ar,de,cat,tasks,skills)=>({ id:id, ar:ar, de:de, cat:cat, tasks:tasks, skills:skills });
  return [
  /* ---- لوجستيك ونقل ---- */
  J('stapler','سائق رافعة شوكية','Staplerfahrer','لوجستيك ونقل',[
    ['قيادة رافعة شوكية وناقلة منصّات','Bedienung von Gabelstaplern und Hubwagen'],['تحميل وتفريغ الشاحنات','Be- und Entladen von LKW'],['نقل البضائع داخل المستودع','Transport von Waren innerhalb des Lagers'],
    ['تخزين البضائع في الرفوف العالية','Einlagern von Waren in Hochregalen'],['فحص الرافعة يوميًا','Tägliche Kontrolle des Staplers'],['العمل بنظام مسح الباركود','Arbeit mit Scannern und Lagerverwaltungssystem']],
    [['رخصة رافعة شوكية','Staplerschein'],['الالتزام بقواعد السلامة','Einhaltung der Arbeitssicherheit'],['العمل بنظام الورديات','Schichtbereitschaft']]),
  J('lkw','سائق شاحنة','LKW-Fahrer','لوجستيك ونقل',[
    ['قيادة شاحنة لمسافات طويلة','Fernverkehr mit dem LKW'],['توزيع البضائع محليًا','Nahverkehr und Warenverteilung'],['تأمين الحمولة','Ladungssicherung'],
    ['مسك سجل ساعات القيادة','Führen der Fahrtenschreiber-Aufzeichnungen'],['فحص الشاحنة قبل الرحلة','Fahrzeugkontrolle vor Fahrtantritt'],['تسليم البضائع والمستندات','Übergabe von Waren und Lieferpapieren']],
    [['رخصة شاحنة C/CE','Führerschein Klasse C/CE'],['شهادة المؤهل المهني للسائق','Berufskraftfahrer-Qualifikation (Code 95)'],['الاعتمادية','Zuverlässigkeit']]),
  J('kurier','ساعي توصيل','Kurierfahrer','لوجستيك ونقل',[
    ['توصيل الطرود للزبائن','Zustellung von Paketen an Kunden'],['تخطيط مسار التسليم','Planung der Zustellroute'],['مسح الطرود وتسجيل التسليم','Scannen von Paketen und Zustellnachweis'],
    ['التعامل مع الزبائن بلطف','Freundlicher Umgang mit Kunden'],['تحميل المركبة وترتيبها','Beladen und Ordnen des Fahrzeugs']],
    [['رخصة قيادة','Führerschein Klasse B'],['معرفة جيدة بالمنطقة','Gute Ortskenntnisse'],['الالتزام بالمواعيد','Pünktlichkeit']]),
  J('post','موزّع بريد','Briefzusteller','لوجستيك ونقل',[
    ['توزيع الرسائل والطرود','Zustellung von Briefen und Paketen'],['ترتيب البريد حسب المسار','Sortieren der Sendungen nach Zustellbezirk'],['العمل في الطقس المختلف','Arbeiten bei jeder Witterung'],['تسليم المراسلات المسجّلة','Zustellung von Einschreiben gegen Unterschrift']],
    [['اللياقة البدنية','Körperliche Fitness'],['الدقة','Sorgfältige Arbeitsweise']]),
  J('lagerlogistik','موظف لوجستيك','Fachkraft für Lagerlogistik','لوجستيك ونقل',[
    ['استلام وفحص البضائع','Warenannahme und Qualitätskontrolle'],['تجهيز الطلبات وفق الأوامر','Kommissionierung nach Auftrag'],['إدارة المخزون','Bestandsführung und Lagerverwaltung'],
    ['إعداد مستندات الشحن','Erstellen von Versandpapieren'],['استخدام نظام SAP أو WMS','Arbeit mit SAP und Lagerverwaltungssystemen'],['تخطيط الشحنات','Disposition von Sendungen']],
    [['SAP','SAP-Kenntnisse'],['رخصة رافعة شوكية','Staplerschein'],['التنظيم','Organisationsfähigkeit']]),
  /* ---- مطاعم وضيافة ---- */
  J('koch','طباخ','Koch','مطاعم وضيافة',[
    ['تحضير الأطباق الرئيسية','Zubereitung von Hauptgerichten'],['إعداد القوائم والوصفات','Erstellen von Speiseplänen und Rezepturen'],['التحكم بالجودة والمقادير','Qualitäts- und Mengenkontrolle'],
    ['طلب المواد الغذائية وإدارة المخزون','Warenbestellung und Lagerhaltung'],['الالتزام بنظام HACCP للنظافة','Einhaltung der HACCP-Richtlinien'],['قيادة فريق المطبخ','Anleitung von Küchenhilfen'],['الطبخ للمناسبات والولائم','Catering und Veranstaltungsküche']],
    [['خبرة بالمطبخ العربي والدولي','Erfahrung in der orientalischen und internationalen Küche'],['العمل تحت الضغط','Belastbarkeit'],['شهادة النظافة الغذائية','Belehrung nach Infektionsschutzgesetz']]),
  J('baecker','خبّاز','Bäcker','مطاعم وضيافة',[
    ['تحضير العجين','Herstellung von Teigen'],['خبز الخبز والمعجنات','Backen von Brot und Backwaren'],['تشغيل أفران الخبز','Bedienung von Backöfen'],
    ['تزيين وعرض المنتجات','Dekorieren und Präsentieren von Backwaren'],['العمل في ساعات الصباح الباكر','Arbeiten in den frühen Morgenstunden']],
    [['الدقة','Sorgfältige Arbeitsweise'],['النظافة','Hygienebewusstsein']]),
  J('metzger','جزّار','Fleischer','مطاعم وضيافة',[
    ['تقطيع اللحوم','Zerlegen von Fleisch'],['تتبيل وتجهيز اللحوم','Zubereitung und Würzen von Fleischwaren'],['البيع وخدمة الزبائن','Verkauf und Kundenberatung'],
    ['الالتزام بقواعد النظافة والتبريد','Einhaltung von Hygiene- und Kühlvorschriften'],['استخدام آلات التقطيع','Bedienung von Schneidemaschinen']],
    [['معرفة باللحوم الحلال','Kenntnisse in Halal-Fleischverarbeitung'],['النظافة','Hygienebewusstsein']]),
  J('barista','باريستا / مقهى','Barista','مطاعم وضيافة',[
    ['تحضير القهوة والمشروبات','Zubereitung von Kaffee und Getränken'],['خدمة الزبائن','Bedienung und Beratung von Gästen'],['العمل على الصندوق','Kassieren'],
    ['تنظيف آلة القهوة والمكان','Reinigung der Kaffeemaschine und des Arbeitsplatzes'],['طلب المواد','Bestellung von Waren']],
    [['خدمة الزبائن','Kundenorientierung'],['العمل السريع','Schnelle Auffassungsgabe']]),
  J('hotel','موظف فندق / استقبال','Hotelfachkraft','مطاعم وضيافة',[
    ['استقبال الضيوف وتسجيلهم','Empfang und Check-in von Gästen'],['إدارة الحجوزات','Verwaltung von Reservierungen'],['الإجابة على الهاتف والبريد','Telefon- und E-Mail-Korrespondenz'],
    ['إعداد الفواتير والدفع','Rechnungsstellung und Zahlungsabwicklung'],['التعامل مع شكاوى الضيوف','Bearbeitung von Gästebeschwerden'],['خدمة الغرف والإفطار','Service im Frühstücksbereich']],
    [['اللغة الإنجليزية','Englischkenntnisse'],['اللباقة','Freundliches Auftreten'],['برنامج حجوزات','Erfahrung mit Hotelsoftware']]),
  J('zimmer','عامل غرف فندق','Zimmerservice','مطاعم وضيافة',[
    ['تنظيف وترتيب الغرف','Reinigung und Herrichtung der Gästezimmer'],['تغيير المفارش','Wechseln der Bettwäsche'],['تنظيف دورات المياه','Reinigung der Badezimmer'],
    ['تعبئة المستلزمات','Auffüllen von Zimmerutensilien'],['العمل ضمن جدول زمني','Arbeiten nach Zeitplan']],
    [['السرعة والدقة','Schnelles und sorgfältiges Arbeiten'],['الاعتمادية','Zuverlässigkeit']]),
  J('spueler','عامل غسيل أطباق','Spüler','مطاعم وضيافة',[
    ['غسل الأطباق والأدوات','Spülen von Geschirr und Besteck'],['تشغيل غسالة الصحون','Bedienung der Spülmaschine'],['تنظيف المطبخ','Reinigung der Küche'],['ترتيب المخزن','Ordnen des Lagers']],
    [['القدرة على التحمل','Belastbarkeit'],['العمل ضمن فريق','Teamfähigkeit']]),
  /* ---- بناء وحرف ---- */
  J('maurer','بنّاء / طوبار','Maurer','بناء وحرف',[
    ['بناء الجدران بالطوب','Mauern von Wänden'],['خلط الملاط والخرسانة','Mischen von Mörtel und Beton'],['قراءة المخططات','Lesen von Bauplänen'],
    ['أعمال اللياسة','Putzarbeiten'],['صب الخرسانة','Betonierarbeiten'],['القياس والتسوية','Messen und Nivellieren']],
    [['اللياقة البدنية','Körperliche Belastbarkeit'],['العمل في الخارج','Arbeiten im Freien']]),
  J('maler','دهّان','Maler und Lackierer','بناء وحرف',[
    ['دهان الجدران والأسقف','Streichen von Wänden und Decken'],['تجهيز الأسطح','Vorbereitung der Untergründe'],['وضع ورق الجدران','Tapezierarbeiten'],
    ['أعمال الجبس والترميم','Spachtel- und Ausbesserungsarbeiten'],['دهان الأبواب والنوافذ','Lackieren von Türen und Fenstern']],
    [['الدقة','Sorgfältige Arbeitsweise'],['الذوق في الألوان','Gespür für Farben']]),
  J('fliesen','فنّي بلاط','Fliesenleger','بناء وحرف',[
    ['تركيب بلاط الأرض والجدران','Verlegen von Boden- und Wandfliesen'],['تحضير الأرضية','Vorbereitung des Untergrunds'],['قص البلاط وتفصيله','Zuschneiden von Fliesen'],
    ['أعمال العزل المائي','Abdichtungsarbeiten'],['أعمال الترميم','Ausbesserung und Sanierung']],
    [['الدقة','Sorgfältige Arbeitsweise'],['الصبر','Geduld']]),
  J('install','سبّاك / تدفئة','Anlagenmechaniker (SHK)','بناء وحرف',[
    ['تركيب أنابيب المياه والصرف','Installation von Wasser- und Abwasserleitungen'],['تركيب أنظمة التدفئة','Montage von Heizungsanlagen'],['إصلاح التسريبات','Reparatur von Leckagen'],
    ['تركيب الأدوات الصحية','Einbau von Sanitäranlagen'],['صيانة الأجهزة','Wartung von Anlagen']],
    [['فهم المخططات','Lesen technischer Zeichnungen'],['العمل المستقل','Selbstständiges Arbeiten']]),
  J('schweisser','لحّام','Schweißer','بناء وحرف',[
    ['اللحام بأنواعه (MIG/MAG/WIG)','Schweißen (MIG/MAG/WIG)'],['قراءة المخططات الفنية','Lesen von technischen Zeichnungen'],['تجهيز القطع المعدنية','Vorbereitung von Metallteilen'],
    ['فحص جودة اللحام','Prüfung der Schweißnähte'],['تشغيل آلات القص','Bedienung von Trennmaschinen']],
    [['شهادة لحام','Schweißerzertifikat'],['الدقة','Sorgfältige Arbeitsweise']]),
  J('tischler','نجّار','Tischler','بناء وحرف',[
    ['تصنيع الأثاث والأبواب','Herstellung von Möbeln und Türen'],['قياس وتقطيع الخشب','Messen und Zuschneiden von Holz'],['تركيب الأبواب والنوافذ','Einbau von Türen und Fenstern'],
    ['تشغيل آلات النجارة','Bedienung von Holzbearbeitungsmaschinen'],['صنفرة وطلاء','Schleifen und Lackieren']],
    [['الدقة','Sorgfältige Arbeitsweise'],['الإبداع الحِرفي','Handwerkliches Geschick']]),
  J('schlosser','حدّاد / معادن','Metallbauer','بناء وحرف',[
    ['تصنيع هياكل معدنية','Fertigung von Metallkonstruktionen'],['قص وثني المعادن','Schneiden und Biegen von Metall'],['تركيب البوابات والدرابزين','Montage von Toren und Geländern'],
    ['اللحام والتجميع','Schweißen und Montieren'],['قراءة المخططات','Lesen technischer Zeichnungen']],
    [['اللياقة البدنية','Körperliche Belastbarkeit'],['الدقة','Sorgfältige Arbeitsweise']]),
  J('dach','عامل أسطح / بناء جاف','Trockenbauer','بناء وحرف',[
    ['تركيب ألواح الجبس','Montage von Gipskartonplatten'],['بناء جدران وأسقف جافة','Errichten von Trennwänden und Decken'],['عزل حراري وصوتي','Dämmarbeiten'],['القياس والتسوية','Messen und Nivellieren']],
    [['العمل ضمن فريق','Teamfähigkeit'],['الدقة','Sorgfältige Arbeitsweise']]),
  J('hausmeister','حارس مبنى / صيانة','Hausmeister','بناء وحرف',[
    ['صيانة المبنى والإصلاحات الصغيرة','Instandhaltung und kleine Reparaturen'],['تنظيف الممرات والساحات','Reinigung von Treppenhäusern und Außenanlagen'],['العناية بالحديقة','Gartenpflege'],
    ['إزالة الثلوج','Winterdienst'],['متابعة الأعطال','Meldung und Behebung von Störungen']],
    [['العمل المستقل','Selbstständiges Arbeiten'],['المهارة اليدوية','Handwerkliches Geschick']]),
  J('monteur','فنّي تركيب','Monteur','بناء وحرف',[
    ['تركيب الأجهزة والمعدات','Montage von Anlagen und Geräten'],['قراءة المخططات','Lesen von Montageplänen'],['الصيانة والإصلاح','Wartung und Reparatur'],['السفر للعمل في المواقع','Einsätze bei Kunden vor Ort']],
    [['رخصة قيادة','Führerschein Klasse B'],['المرونة','Flexibilität']]),
  J('gaertner','بستاني','Gärtner','بناء وحرف',[
    ['العناية بالنباتات والحدائق','Pflege von Pflanzen und Grünanlagen'],['قص العشب والتشذيب','Rasenmähen und Heckenschnitt'],['زراعة الأشجار والزهور','Pflanzen von Bäumen und Blumen'],
    ['تشغيل أدوات الحدائق','Bedienung von Gartengeräten'],['أعمال التبليط الخارجي','Pflasterarbeiten']],
    [['اللياقة البدنية','Körperliche Fitness'],['العمل في الخارج','Arbeiten im Freien']]),
  /* ---- صحة ورعاية ---- */
  J('altenpflege','مرافق/ممرّض رعاية مسنين','Altenpfleger','صحة ورعاية',[
    ['العناية الشخصية بالمسنين','Grundpflege älterer Menschen'],['إعطاء الأدوية حسب الوصفة','Medikamentengabe nach ärztlicher Anordnung'],['توثيق حالة الرعاية','Pflegedokumentation'],
    ['مرافقة الأنشطة اليومية','Begleitung im Alltag'],['التعامل مع الخرف','Betreuung von Menschen mit Demenz'],['العمل بنظام الورديات','Schichtdienst']],
    [['الصبر والتعاطف','Einfühlungsvermögen'],['إسعافات أولية','Erste-Hilfe-Kurs']]),
  J('krankenpfleger','ممرّض','Gesundheits- und Krankenpfleger','صحة ورعاية',[
    ['رعاية المرضى','Pflege und Betreuung von Patienten'],['قياس العلامات الحيوية','Messen von Vitalzeichen'],['إعطاء الحقن والأدوية','Verabreichen von Injektionen und Medikamenten'],
    ['تضميد الجروح','Wundversorgung'],['التعاون مع الأطباء','Zusammenarbeit mit Ärzten'],['التوثيق الطبي','Pflegedokumentation']],
    [['العمل تحت الضغط','Belastbarkeit'],['العمل ضمن فريق','Teamfähigkeit']]),
  J('arzthelfer','مساعد طبيب','Medizinische Fachangestellte','صحة ورعاية',[
    ['استقبال المرضى وتسجيلهم','Patientenaufnahme und Anmeldung'],['إدارة المواعيد','Terminvergabe'],['مساعدة الطبيب في الفحوص','Assistenz bei Untersuchungen'],
    ['أخذ عينات الدم','Blutentnahmen'],['إعداد الفواتير','Abrechnung von Leistungen'],['تعقيم الأدوات','Sterilisation von Instrumenten']],
    [['الدقة','Sorgfältige Arbeitsweise'],['الرعاية والتعاطف','Einfühlungsvermögen']]),
  J('kita','مربّية / رعاية أطفال','Kinderbetreuer','صحة ورعاية',[
    ['رعاية الأطفال ومرافقتهم','Betreuung und Begleitung von Kindern'],['تنظيم الأنشطة واللعب','Planung von Spiel- und Bastelangeboten'],['دعم تعلّم الأطفال','Förderung der kindlichen Entwicklung'],
    ['التواصل مع الأهل','Elterngespräche'],['مراعاة سلامة الأطفال','Beachtung der Aufsichtspflicht']],
    [['الصبر','Geduld'],['الإبداع','Kreativität'],['إسعافات أولية للأطفال','Erste-Hilfe-Kurs am Kind']]),
  J('apotheke','مساعد صيدلي','Pharmazeutisch-kaufmännische Angestellte','صحة ورعاية',[
    ['تقديم الأدوية للزبائن','Abgabe von Arzneimitteln'],['إدارة مخزون الأدوية','Verwaltung des Arzneimittelbestands'],['استقبال الوصفات','Bearbeitung von Rezepten'],['خدمة الزبائن','Kundenberatung']],
    [['الدقة','Sorgfältige Arbeitsweise'],['المسؤولية','Verantwortungsbewusstsein']]),
  J('arzt','طبيب','Arzt','صحة ورعاية',[
    ['فحص المرضى وتشخيصهم','Untersuchung und Diagnostik von Patienten'],['وضع خطط العلاج','Erstellung von Behandlungsplänen'],['العمل في العيادة أو المستشفى','Tätigkeit in Klinik und Praxis'],
    ['التوثيق الطبي','Ärztliche Dokumentation'],['العمل ضمن فريق طبي','Zusammenarbeit im interdisziplinären Team']],
    [['اعتراف بالشهادة (Approbation)','Approbation'],['إتقان اللغة المهنية','Fachsprachprüfung']]),
  /* ---- تجارة وبيع ---- */
  J('kasse','كاشير','Kassierer','تجارة وبيع',[
    ['العمل على الصندوق','Bedienen der Kasse'],['استلام الدفع نقدًا وببطاقة','Entgegennahme von Bar- und Kartenzahlungen'],['إغلاق الصندوق يوميًا','Kassenabschluss'],
    ['خدمة الزبائن','Kundenservice'],['تعبئة الرفوف','Auffüllen von Regalen']],
    [['السرعة والدقة','Schnelles und genaues Arbeiten'],['اللطف مع الزبائن','Freundliches Auftreten']]),
  J('regal','عامل رفوف / سوبرماركت','Regalauffüller','تجارة وبيع',[
    ['تعبئة الرفوف بالبضائع','Auffüllen von Regalen'],['تسعير البضائع','Preisauszeichnung'],['مراقبة تواريخ الصلاحية','Kontrolle von Mindesthaltbarkeitsdaten'],
    ['استلام البضائع','Warenannahme'],['الحفاظ على ترتيب المحل','Ordnung im Verkaufsraum']],
    [['اللياقة البدنية','Körperliche Fitness'],['العمل ضمن فريق','Teamfähigkeit']]),
  J('callcenter','خدمة عملاء / مركز اتصال','Kundenbetreuer','تجارة وبيع',[
    ['الرد على مكالمات الزبائن','Annahme von Kundenanrufen'],['حل المشكلات والشكاوى','Bearbeitung von Anfragen und Beschwerden'],['إدخال البيانات في النظام','Datenerfassung im CRM-System'],
    ['كتابة البريد الإلكتروني للزبائن','Beantwortung von E-Mails'],['شرح المنتجات','Beratung zu Produkten und Dienstleistungen']],
    [['مهارات التواصل','Kommunikationsfähigkeit'],['الصبر','Geduld'],['اللغة الإنجليزية','Englischkenntnisse']]),
  J('handel','تاجر / مبيعات','Kaufmann im Einzelhandel','تجارة وبيع',[
    ['البيع وتقديم المشورة','Verkauf und Kundenberatung'],['إدارة المخزون والطلبات','Warenwirtschaft und Bestellwesen'],['عرض المنتجات','Warenpräsentation'],
    ['إدارة الصندوق','Kassenführung'],['تحقيق أهداف المبيعات','Erreichen von Verkaufszielen']],
    [['مهارات البيع','Verkaufstalent'],['خدمة الزبائن','Kundenorientierung']]),
  /* ---- مكاتب وإدارة ---- */
  J('rezeption','موظف استقبال','Empfangsmitarbeiter','مكاتب وإدارة',[
    ['استقبال الزوار','Empfang von Besuchern'],['الرد على الهاتف وتحويل المكالمات','Telefonzentrale und Weiterleiten von Anrufen'],['إدارة البريد والمواعيد','Post- und Terminverwaltung'],
    ['حجز قاعات الاجتماعات','Organisation von Besprechungsräumen']],
    [['اللباقة','Freundliches Auftreten'],['برامج أوفيس','MS Office']]),
  J('buchhaltung','محاسب','Buchhalter','مكاتب وإدارة',[
    ['مسك الدفاتر','Führung der laufenden Buchhaltung'],['تسجيل الفواتير والمدفوعات','Verbuchen von Rechnungen und Zahlungen'],['تسوية الحسابات','Kontenabstimmung'],
    ['إعداد التقارير المالية','Erstellung von Auswertungen'],['إعداد الضرائب (UStVA)','Vorbereitung der Umsatzsteuer-Voranmeldung'],['استخدام DATEV','Arbeit mit DATEV']],
    [['إكسل','Excel-Kenntnisse'],['الدقة','Sorgfältige Arbeitsweise'],['DATEV','DATEV-Kenntnisse']]),
  J('verwaltung','موظف إدارة','Verwaltungsfachangestellter','مكاتب وإدارة',[
    ['معالجة الطلبات والمراسلات','Bearbeitung von Anträgen und Schriftverkehr'],['إدارة الملفات','Aktenführung'],['الاتصال بالجهات','Kommunikation mit Behörden und Kunden'],['إدخال البيانات','Dateneingabe']],
    [['التنظيم','Organisationsfähigkeit'],['الدقة','Sorgfältige Arbeitsweise']]),
  /* ---- تقنية ---- */
  J('itsupport','دعم تقني / IT','IT-Support','تقنية وتصميم',[
    ['حل مشكلات الحواسيب والشبكات','Behebung von Hard- und Softwareproblemen'],['إعداد الحواسيب والحسابات','Einrichtung von Arbeitsplätzen und Benutzerkonten'],['دعم المستخدمين','Benutzersupport'],
    ['توثيق الأعطال','Dokumentation von Störungen'],['تثبيت البرامج','Installation von Software']],
    [['Windows','Windows-Kenntnisse'],['الشبكات','Netzwerkkenntnisse']]),
  J('entwickler','مطوّر برمجيات','Softwareentwickler','تقنية وتصميم',[
    ['تطوير تطبيقات وبرمجيات','Entwicklung von Softwareanwendungen'],['كتابة الاختبارات وإصلاح الأخطاء','Testen und Fehlerbehebung'],['العمل بمنهجية Scrum','Arbeiten nach Scrum'],
    ['استخدام Git','Versionsverwaltung mit Git'],['العمل مع قواعد البيانات','Arbeit mit Datenbanken']],
    [['JavaScript','JavaScript'],['Python','Python'],['SQL','SQL']]),
  J('grafik','مصمّم جرافيك','Grafikdesigner','تقنية وتصميم',[
    ['تصميم الشعارات والمطبوعات','Gestaltung von Logos und Printmedien'],['تصميم محتوى وسائل التواصل','Gestaltung von Social-Media-Inhalten'],['تعديل الصور','Bildbearbeitung'],
    ['العمل مع الزبائن','Abstimmung mit Kunden']],
    [['Photoshop','Adobe Photoshop'],['Illustrator','Adobe Illustrator'],['الإبداع','Kreativität']]),
  /* ---- تعليم ---- */
  J('lehrer','معلّم','Lehrer','تعليم وترجمة',[
    ['التدريس وإعداد الدروس','Unterrichten und Unterrichtsvorbereitung'],['تقييم الطلاب','Bewertung von Schülerleistungen'],['التواصل مع الأهل','Elternarbeit'],
    ['إدارة الصف','Klassenführung'],['دعم الطلاب الفرديّ','Individuelle Förderung']],
    [['الصبر','Geduld'],['مهارات التواصل','Kommunikationsfähigkeit']]),
  J('nachhilfe','مدرّس خصوصي','Nachhilfelehrer','تعليم وترجمة',[
    ['تدريس مواد دراسية فردية','Einzelunterricht in Schulfächern'],['مساعدة في الواجبات','Hausaufgabenhilfe'],['التحضير للامتحانات','Prüfungsvorbereitung']],
    [['الصبر','Geduld'],['الشرح الواضح','Verständliche Erklärung']]),
  J('dolmetscher','مترجم / ترجمان','Dolmetscher und Übersetzer','تعليم وترجمة',[
    ['الترجمة الفورية في المواعيد','Dolmetschen bei Terminen'],['ترجمة المستندات','Übersetzung von Dokumenten'],['مرافقة اللاجئين إلى الجهات','Begleitung bei Behördengängen'],
    ['الحفاظ على السرية','Wahrung der Vertraulichkeit']],
    [['العربية والألمانية','Arabisch und Deutsch'],['السرية','Verschwiegenheit']]),
  /* ---- خدمات ---- */
  J('sicherheit','حارس أمن','Sicherheitsmitarbeiter','خدمات وجمال',[
    ['مراقبة المباني والمداخل','Objektschutz und Zutrittskontrolle'],['الدوريات','Kontrollgänge'],['كتابة التقارير','Verfassen von Berichten'],
    ['التعامل مع الحوادث','Reaktion auf Vorfälle'],['العمل بالورديات الليلية','Nachtschichten']],
    [['شهادة §34a','Sachkundeprüfung nach §34a GewO'],['الاعتمادية','Zuverlässigkeit']]),
  J('friseur','حلاّق / كوافير','Friseur','خدمات وجمال',[
    ['قص وتصفيف الشعر','Haare schneiden und stylen'],['صبغ الشعر','Haare färben'],['استشارة الزبائن','Kundenberatung'],['العناية باللحية','Bartpflege'],['تنظيف المحل','Reinigung des Arbeitsplatzes']],
    [['الإبداع','Kreativität'],['خدمة الزبائن','Kundenorientierung']]),
  J('schneider','خيّاط','Schneider','خدمات وجمال',[
    ['تفصيل الملابس وخياطتها','Anfertigung und Näharbeiten von Kleidung'],['تعديل الملابس','Änderungsarbeiten'],['أخذ المقاسات','Maßnehmen'],['العمل على ماكينة الخياطة','Arbeit mit Nähmaschinen']],
    [['الدقة','Sorgfältige Arbeitsweise'],['المهارة اليدوية','Handwerkliches Geschick']]),
  J('haushalt','عاملة منزل / رعاية منزلية','Haushaltshilfe','خدمات وجمال',[
    ['تنظيف المنزل','Reinigung des Haushalts'],['غسل وكيّ الملابس','Wäschepflege und Bügeln'],['تحضير الوجبات','Zubereitung von Mahlzeiten'],['التسوّق','Einkäufe erledigen']],
    [['الأمانة','Vertrauenswürdigkeit'],['الاعتمادية','Zuverlässigkeit']]),
  /* ---- صناعة وإنتاج ---- */
  J('produktion','عامل إنتاج / مصنع','Produktionshelfer','صناعة وإنتاج',[
    ['العمل على خط الإنتاج','Arbeit an der Produktionslinie'],['تشغيل الآلات','Bedienung von Maschinen'],['تعبئة وتغليف المنتجات','Verpacken von Produkten'],
    ['مراقبة الجودة','Qualitätskontrolle'],['الالتزام بتعليمات السلامة','Einhaltung der Sicherheitsvorschriften'],['العمل بنظام الورديات','Schichtarbeit']],
    [['الدقة','Sorgfältige Arbeitsweise'],['العمل بالورديات','Schichtbereitschaft']]),
  J('maschine','مشغّل آلات','Maschinenbediener','صناعة وإنتاج',[
    ['تشغيل آلات CNC','Bedienung von CNC-Maschinen'],['ضبط الآلات','Einrichten von Maschinen'],['فحص القطع المنتَجة','Prüfen der gefertigten Teile'],['صيانة بسيطة للآلات','Einfache Wartungsarbeiten']],
    [['قراءة المخططات','Lesen technischer Zeichnungen'],['الدقة','Sorgfältige Arbeitsweise']]),
  J('ingenieur','مهندس','Ingenieur','صناعة وإنتاج',[
    ['تصميم وتخطيط المشاريع','Planung und Konstruktion von Projekten'],['العمل بـ AutoCAD','Arbeit mit AutoCAD'],['إدارة المشاريع','Projektmanagement'],
    ['متابعة التنفيذ في الموقع','Bauleitung und Überwachung vor Ort'],['إعداد التقارير الفنية','Erstellung technischer Dokumentationen']],
    [['AutoCAD','AutoCAD'],['إدارة المشاريع','Projektmanagement'],['التحليل','Analytisches Denken']]),
  /* ---- زراعة ---- */
  J('landwirt','عامل زراعة','Landwirtschaftshelfer','زراعة',[
    ['الحصاد وجني المحاصيل','Ernte von Feldfrüchten'],['العناية بالحيوانات','Tierpflege'],['تشغيل الجرارات','Bedienung von Traktoren'],['العمل الموسمي','Saisonarbeit']],
    [['اللياقة البدنية','Körperliche Belastbarkeit'],['العمل في الخارج','Arbeiten im Freien']])
  ];
})();

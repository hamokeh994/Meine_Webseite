/* ===== p24_saetze.js ===== */
/* ================= Nützliche Sätze — جمل ألمانية عملية جاهزة للاستخدام =================
   جمل حقيقية تُقال فعلًا في هذه المواقف. مع الترجمة ومتى تُستخدم.
   قابلة للاختيار بـ ✓ والطباعة أو التصدير إلى Word.
*/

const SATZ_CATS = [
  { id:'bew',   ar:'التقديم على العمل',        de:'Bewerbung' },
  { id:'vg',    ar:'مقابلة العمل',             de:'Vorstellungsgespräch' },
  { id:'aus',   ar:'التدريب المهني والمدرسة',  de:'Ausbildung & Berufsschule' },
  { id:'wb',    ar:'التأهيل والدورات',         de:'Weiterbildung' },
  { id:'arb',   ar:'في العمل',                 de:'Am Arbeitsplatz' },
  { id:'tel',   ar:'المكالمات الهاتفية',       de:'Telefon' },
  { id:'mail',  ar:'البريد الإلكتروني',        de:'E-Mail' },
  { id:'amt',   ar:'الدوائر الرسمية',          de:'Behörde' },
  { id:'term',  ar:'المواعيد',                 de:'Termine' },
  { id:'wohn',  ar:'السكن والـWG',             de:'Wohnung & WG' },
  { id:'arzt',  ar:'الطبيب والصحة',            de:'Arzt & Gesundheit' },
  { id:'konf',  ar:'الخلافات والمواقف الصعبة', de:'Konflikte' },
  { id:'frag',  ar:'طرح الأسئلة والاستيضاح',   de:'Fragen stellen' },
  { id:'hoef',  ar:'اللباقة والتواصل المهذّب', de:'Höfliche Kommunikation' }
];

/* [الجملة بالألمانية, الترجمة, متى تستخدمها] */
const SAETZE = {
bew:[
 ['Sehr geehrte Damen und Herren,','السادة المحترمون،','بداية رسمية عندما لا تعرف اسم المسؤول.'],
 ['Sehr geehrte Frau Müller, sehr geehrter Herr Schmidt,','السيدة مولر المحترمة، السيد شميت المحترم،','عندما تعرف الاسم — وهو دائمًا أفضل.'],
 ['hiermit bewerbe ich mich um die ausgeschriebene Stelle als …','أتقدّم بهذا لشغل الوظيفة المعلنة كـ…','الجملة الافتتاحية الكلاسيكية في رسالة التقديم.'],
 ['mit großem Interesse habe ich Ihre Stellenanzeige gelesen.','قرأت إعلان وظيفتكم باهتمام كبير.','افتتاحية أدفأ قليلًا من الكلاسيكية.'],
 ['Ich bewerbe mich um einen Ausbildungsplatz als … ab August 2026.','أتقدّم للحصول على مكان تدريب مهني كـ… ابتداءً من آب 2026.','عند التقديم على Ausbildung — اذكر تاريخ البدء دائمًا.'],
 ['Über eine Einladung zu einem persönlichen Gespräch würde ich mich sehr freuen.','يسعدني جدًا تلقّي دعوة لمقابلة شخصية.','جملة الختام المعتادة في رسالة التقديم.'],
 ['Für Rückfragen stehe ich Ihnen jederzeit gerne zur Verfügung.','أنا تحت تصرفكم في أي وقت لأي استفسار.','قبل التحية الختامية.'],
 ['Mit freundlichen Grüßen','مع أطيب التحيات','التحية الختامية الرسمية — بلا فاصلة بعدها.'],
 ['Anbei finden Sie meinen Lebenslauf und meine Zeugnisse.','تجدون مرفقًا سيرتي الذاتية وشهاداتي.','عند إرسال المرفقات.'],
 ['Ich habe bereits Erfahrung im Bereich … gesammelt.','جمعت بالفعل خبرة في مجال…','لربط خبرتك بالوظيفة.'],
 ['Ich bin ab sofort verfügbar.','أنا متاح فورًا.','عندما تستطيع البدء مباشرة.'],
 ['Meine Kündigungsfrist beträgt vier Wochen zum Monatsende.','مهلة إنهاء عقدي أربعة أسابيع حتى نهاية الشهر.','عندما تكون على رأس عمل.'],
 ['Ich möchte mich initiativ bei Ihnen bewerben.','أرغب في التقدّم لديكم بمبادرة ذاتية.','عندما لا توجد وظيفة معلنة — Initiativbewerbung.'],
 ['Gerne würde ich ein Praktikum in Ihrem Betrieb absolvieren.','يسعدني أن أنجز تدريبًا عمليًا في شركتكم.','طلب Praktikum.'],
 ['Vielen Dank für Ihre Zeit und Ihr Interesse.','شكرًا جزيلًا على وقتكم واهتمامكم.','ختام مهذّب لأي رسالة.']
],
vg:[
 ['Guten Tag, mein Name ist … Ich habe einen Termin bei Frau/Herrn …','مرحبًا، اسمي… لدي موعد مع السيدة/السيد…','عند وصولك إلى الاستقبال.'],
 ['Vielen Dank für die Einladung.','شكرًا على الدعوة.','أول جملة بعد الجلوس.'],
 ['Entschuldigung, könnten Sie das bitte wiederholen?','عذرًا، هل يمكنكم إعادة ذلك من فضلكم؟','عندما لا تفهم — اطلب الإعادة، لا تخمّن.'],
 ['Könnten Sie bitte etwas langsamer sprechen?','هل يمكنكم التحدث ببطء أكثر قليلًا؟','طلب مشروع تمامًا ولا يقلّل من فرصتك.'],
 ['Habe ich das richtig verstanden, dass …?','هل فهمت صحيحًا أن…؟','للتأكد من فهم مهمة أو شرط.'],
 ['Darf ich kurz nachfragen?','هل لي أن أستوضح باختصار؟','قبل طرح سؤال أثناء الحديث.'],
 ['Das ist eine gute Frage. Lassen Sie mich kurz überlegen.','سؤال جيد. دعوني أفكر لحظة.','لكسب ثانيتين بدل الصمت المحرج.'],
 ['In meiner letzten Stelle war ich verantwortlich für …','في وظيفتي الأخيرة كنت مسؤولًا عن…','لبدء وصف خبرة.'],
 ['Ein Beispiel dafür ist …','مثال على ذلك هو…','بعد أي ادّعاء — المثال يجعله مصدَّقًا.'],
 ['Ich lerne schnell und frage nach, wenn ich etwas nicht verstehe.','أتعلّم بسرعة وأسأل عندما لا أفهم شيئًا.','جملة قوية جدًا للمبتدئين.'],
 ['Ich bin bereit, im Schichtdienst zu arbeiten.','أنا مستعد للعمل بنظام الورديات.','إن كان هذا صحيحًا فعلًا.'],
 ['Wie sieht die Einarbeitung in den ersten Wochen aus?','كيف يبدو التأهيل في الأسابيع الأولى؟','أفضل سؤال تطرحه في النهاية.'],
 ['Wann kann ich mit einer Rückmeldung rechnen?','متى يمكنني توقّع رد؟','اسأله دائمًا قبل المغادرة.'],
 ['Vielen Dank für das Gespräch. Ich freue mich auf Ihre Rückmeldung.','شكرًا على المقابلة. أتطلّع إلى ردكم.','جملة الوداع.']
],
aus:[
 ['Ich mache eine Ausbildung als … im zweiten Lehrjahr.','أنا في تدريب مهني كـ… في السنة الثانية.','تعريف نفسك مهنيًا.'],
 ['Könnten Sie mir das bitte noch einmal zeigen?','هل يمكنكم أن تروني ذلك مرة أخرى من فضلكم؟','في أول أسابيع العمل — سؤال طبيعي تمامًا.'],
 ['Ich habe das Berichtsheft für diese Woche ausgefüllt.','ملأت دفتر التقارير لهذا الأسبوع.','Berichtsheft إلزامي — لا تهمله.'],
 ['Ich habe morgen Berufsschule.','لدي غدًا مدرسة مهنية.','تذكير الشركة بيوم المدرسة.'],
 ['Ich verstehe die Aufgabe noch nicht ganz. Können Sie es mir bitte erklären?','لم أفهم المهمة تمامًا بعد. هل يمكنكم شرحها لي؟','أهم جملة يقولها متدرب جديد.'],
 ['Ich wiederhole kurz, was ich verstanden habe: …','أُعيد باختصار ما فهمته: …','تقنية ممتازة تمنع نصف الأخطاء.'],
 ['Mir ist ein Fehler passiert. Ich melde es sofort.','حدث خطأ مني. أبلغ عنه فورًا.','الإبلاغ الفوري يحميك — الإخفاء يدمّرك.'],
 ['Wann ist die Zwischenprüfung?','متى الامتحان الوسيط؟','سؤال تنظيمي مهم.'],
 ['Ich möchte mich auf die Abschlussprüfung vorbereiten.','أريد التحضير للامتحان النهائي.','لطلب دعم أو وقت.'],
 ['Wer ist mein Ausbilder / meine Ausbilderin?','من هو مسؤول تدريبي؟','اعرف هذا في اليوم الأول.'],
 ['Ich bin heute leider krank und kann nicht kommen.','أنا مريض اليوم للأسف ولا أستطيع الحضور.','اتصل قبل بدء الدوام — لا ترسل رسالة فقط.'],
 ['Ich bringe die Krankmeldung morgen mit.','سأحضر الإجازة المرضية غدًا.','التزام ضروري.']
],
wb:[
 ['Ich interessiere mich für eine Weiterbildung im Bereich …','أنا مهتم بتأهيل في مجال…','بداية أي استفسار.'],
 ['Welche Voraussetzungen muss ich dafür erfüllen?','ما الشروط التي يجب أن أستوفيها لذلك؟','أهم سؤال قبل التسجيل.'],
 ['Wie lange dauert die Weiterbildung?','كم تستغرق مدة التأهيل؟','اسأل بالأرقام.'],
 ['Welchen Abschluss erhalte ich am Ende?','أي شهادة أحصل عليها في النهاية؟','السؤال الذي يحدد قيمة الدورة.'],
 ['Welche Stelle nimmt die Prüfung ab?','أي جهة تجري الامتحان؟','IHK؟ HWK؟ أم الجهة نفسها؟ فرق كبير.'],
 ['Ist die Weiterbildung förderfähig?','هل التأهيل مؤهل للدعم؟','سؤال التمويل الأساسي.'],
 ['Kann ich die Weiterbildung berufsbegleitend machen?','هل يمكنني إنجاز التأهيل بالتوازي مع العمل؟','مهم إن كنت تعمل.'],
 ['Ich möchte einen Termin zur Beratung vereinbaren.','أرغب في حجز موعد للاستشارة.','لدى وكالة العمل أو الغرفة.'],
 ['Übernimmt mein Arbeitgeber die Kosten?','هل يتحمّل صاحب عملي التكاليف؟','اسأل قبل أن تدفع من جيبك.'],
 ['Gibt es einen Bildungsgutschein für diese Maßnahme?','هل توجد قسيمة تعليمية لهذا البرنامج؟','مصطلح رسمي — استخدمه كما هو.']
],
arb:[
 ['Guten Morgen! Wie geht es Ihnen?','صباح الخير! كيف حالكم؟','تحية الصباح المعتادة.'],
 ['Was soll ich als Nächstes machen?','ماذا أفعل بعد ذلك؟','عندما تنهي مهمة.'],
 ['Ich bin fertig. Gibt es noch etwas zu tun?','انتهيت. هل هناك شيء آخر؟','يترك انطباعًا ممتازًا.'],
 ['Können Sie mir bitte kurz helfen?','هل يمكنكم مساعدتي قليلًا من فضلكم؟','طلب مساعدة مهذّب.'],
 ['Ich brauche dafür noch etwa zwanzig Minuten.','أحتاج لذلك نحو عشرين دقيقة إضافية.','تقدير الوقت بصراحة.'],
 ['Das schaffe ich heute leider nicht mehr.','لن أستطيع إنجاز ذلك اليوم للأسف.','قلها مبكرًا لا في آخر دقيقة.'],
 ['Könnten wir das gemeinsam durchgehen?','هل يمكننا مراجعة ذلك معًا؟','عندما تحتاج تأكيدًا.'],
 ['Ich habe eine Frage zur Sicherheit.','لدي سؤال عن السلامة.','في مسائل السلامة اسأل دائمًا — مرتين إن لزم.'],
 ['Wo finde ich die Schutzausrüstung?','أين أجد معدات الحماية؟','سؤال أساسي في اليوم الأول.'],
 ['Ich habe die Übergabe an die nächste Schicht gemacht.','أنجزت التسليم للوردية التالية.','في العمل بالورديات.'],
 ['Darf ich heute eine Stunde früher gehen? Ich habe einen Termin.','هل يمكنني المغادرة قبل ساعة اليوم؟ لدي موعد.','اطلب مسبقًا لا في اللحظة الأخيرة.'],
 ['Ich möchte Urlaub beantragen für die Woche vom …','أرغب في تقديم طلب إجازة للأسبوع من…','صيغة طلب الإجازة.'],
 ['Vielen Dank für Ihre Hilfe!','شكرًا جزيلًا على مساعدتكم!','قلها كثيرًا — تُبنى بها العلاقات.']
],
tel:[
 ['Guten Tag, mein Name ist … Ich rufe wegen … an.','مرحبًا، اسمي… أتصل بخصوص…','افتتاحية كل مكالمة — اذكر السبب فورًا.'],
 ['Spreche ich mit Frau/Herrn …?','هل أتحدث مع السيدة/السيد…؟','للتأكد من الشخص.'],
 ['Könnten Sie mich bitte mit … verbinden?','هل يمكنكم تحويلي إلى… من فضلكم؟','طلب التحويل.'],
 ['Entschuldigung, ich habe Sie nicht verstanden.','عذرًا، لم أفهمكم.','قلها بلا حرج.'],
 ['Könnten Sie das bitte buchstabieren?','هل يمكنكم تهجئة ذلك من فضلكم؟','للأسماء والعناوين — وفّر عليك أخطاء كثيرة.'],
 ['Einen Moment bitte, ich schreibe das auf.','لحظة من فضلكم، أدوّن ذلك.','خذ وقتك في الكتابة.'],
 ['Wann kann ich Sie am besten erreichen?','متى يمكنني الوصول إليكم على أفضل وجه؟','لتحديد وقت اتصال.'],
 ['Ich rufe später noch einmal an.','سأتصل مرة أخرى لاحقًا.','عند انشغال الطرف الآخر.'],
 ['Können Sie mir das bitte per E-Mail schicken?','هل يمكنكم إرسال ذلك لي بالبريد الإلكتروني؟','اطلب التوثيق كتابةً دائمًا.'],
 ['Vielen Dank für Ihre Auskunft. Auf Wiederhören.','شكرًا على المعلومات. إلى اللقاء.','ختام المكالمة.']
],
mail:[
 ['Betreff: Bewerbung als … — Ihr Stellenangebot vom …','الموضوع: تقديم لوظيفة… — إعلانكم بتاريخ…','سطر الموضوع يحدد إن كانت الرسالة ستُفتح.'],
 ['Betreff: Terminanfrage','الموضوع: طلب موعد','موضوع قصير وواضح.'],
 ['Vielen Dank für Ihre Nachricht.','شكرًا على رسالتكم.','بداية أي رد.'],
 ['Ich beziehe mich auf unser Telefonat vom …','أشير إلى مكالمتنا الهاتفية بتاريخ…','لربط الرسالة بمحادثة سابقة.'],
 ['Wie besprochen sende ich Ihnen …','كما اتفقنا أرسل لكم…','لتوثيق ما اتُّفق عليه.'],
 ['Könnten Sie mir bitte mitteilen, ob …','هل يمكنكم إبلاغي إن كان…','صيغة سؤال مهذّبة جدًا.'],
 ['Ich würde mich über eine kurze Rückmeldung freuen.','يسعدني تلقّي رد قصير.','لطلب رد بلا إلحاح.'],
 ['Bei Fragen können Sie mich gerne unter … erreichen.','عند وجود أسئلة يمكنكم الوصول إليّ على…','قبل التوقيع.'],
 ['Anbei sende ich Ihnen die gewünschten Unterlagen.','أرسل لكم مرفقًا الوثائق المطلوبة.','عند إرفاق ملفات.'],
 ['Entschuldigen Sie die späte Rückmeldung.','أعتذر عن الرد المتأخر.','بصدق وبلا مبالغة.'],
 ['Mit freundlichen Grüßen','مع أطيب التحيات','الختام الرسمي.'],
 ['Viele Grüße','تحياتي','ختام أقل رسمية بين الزملاء.']
],
amt:[
 ['Guten Tag, ich habe einen Termin um … Uhr.','مرحبًا، لدي موعد الساعة…','عند الوصول للدائرة.'],
 ['Ich möchte einen Antrag stellen.','أرغب في تقديم طلب.','الجملة المفتاحية في كل دائرة.'],
 ['Welche Unterlagen brauche ich dafür?','ما الوثائق التي أحتاجها لذلك؟','اسأل قبل أن تأتي — يوفر عليك زيارة كاملة.'],
 ['Können Sie mir bitte helfen, das Formular auszufüllen?','هل يمكنكم مساعدتي في ملء الاستمارة؟','طلب مشروع تمامًا.'],
 ['Ich verstehe dieses Schreiben nicht ganz. Können Sie es mir erklären?','لا أفهم هذا الخطاب تمامًا. هل يمكنكم شرحه لي؟','عند استلام قرار إداري غامض.'],
 ['Bis wann muss ich das einreichen?','حتى متى يجب أن أقدّم ذلك؟','المهل (Fristen) حاسمة — اسأل دائمًا.'],
 ['Kann ich eine Bestätigung bekommen?','هل يمكنني الحصول على تأكيد؟','خذ إثباتًا على كل تسليم.'],
 ['Ich möchte gegen diesen Bescheid Widerspruch einlegen.','أرغب في تقديم اعتراض على هذا القرار.','صيغة الاعتراض الرسمية — انتبه للمهلة المذكورة في القرار.'],
 ['An wen kann ich mich damit wenden?','إلى من يمكنني التوجّه بهذا؟','عندما تكون في المكان الخطأ.'],
 ['Gibt es einen Dolmetscher oder eine Beratungsstelle?','هل يوجد مترجم أو مركز استشارة؟','سؤال مشروع في كثير من الدوائر.'],
 ['Ich habe die Unterlagen bereits eingereicht am …','قدّمت الوثائق بالفعل بتاريخ…','عند تكرار الطلب منك.']
],
term:[
 ['Ich möchte einen Termin vereinbaren.','أرغب في حجز موعد.','الجملة الأساسية.'],
 ['Haben Sie einen Termin in der nächsten Woche frei?','هل لديكم موعد شاغر الأسبوع القادم؟','لتحديد إطار زمني.'],
 ['Passt Ihnen Dienstag um zehn Uhr?','هل يناسبكم الثلاثاء الساعة العاشرة؟','اقتراح موعد محدد.'],
 ['Leider kann ich den Termin nicht wahrnehmen.','للأسف لا أستطيع حضور الموعد.','صيغة الاعتذار الرسمية.'],
 ['Könnten wir den Termin verschieben?','هل يمكننا تأجيل الموعد؟','اطلب التأجيل مبكرًا.'],
 ['Ich bestätige den Termin am … um … Uhr.','أؤكد الموعد يوم… الساعة…','التأكيد كتابةً يمنع سوء الفهم.'],
 ['Ich werde etwa zehn Minuten später kommen.','سأتأخر نحو عشر دقائق.','أبلغ قبل الموعد لا بعده.'],
 ['Wo genau findet der Termin statt?','أين يقع الموعد بالضبط؟','اسأل عن الطابق والغرفة أيضًا.']
],
wohn:[
 ['Ich interessiere mich für das Zimmer in Ihrer WG.','أنا مهتم بالغرفة في سكنكم المشترك.','أول جملة في رسالة WG.'],
 ['Ist das Zimmer noch frei?','هل الغرفة ما زالت متاحة؟','السؤال الأول دائمًا.'],
 ['Wie hoch ist die Warmmiete?','كم الإيجار شاملًا التكاليف؟','Warmmiete = الإيجار + التكاليف. اسأل عنها لا عن Kaltmiete فقط.'],
 ['Sind die Nebenkosten inklusive?','هل التكاليف الإضافية مشمولة؟','الفرق قد يكون كبيرًا.'],
 ['Wie hoch ist die Kaution?','كم قيمة التأمين؟','قانونيًا لا تتجاوز ثلاثة أشهر من Kaltmiete.'],
 ['Kann ich die Wohnung besichtigen?','هل يمكنني معاينة الشقة؟','لا توقّع ولا تدفع قبل المعاينة أبدًا.'],
 ['Wann kann ich einziehen?','متى أستطيع الانتقال؟','لتحديد التاريخ.'],
 ['Brauchen Sie eine SCHUFA-Auskunft?','هل تحتاجون تقرير SCHUFA؟','وثيقة شائعة الطلب في السوق الألماني.'],
 ['Ich kann Ihnen eine Verdienstbescheinigung schicken.','أستطيع أن أرسل لكم إفادة دخل.','لتقوية طلبك.'],
 ['Bekomme ich eine Wohnungsgeberbestätigung?','هل أحصل على إفادة المؤجّر؟','ضرورية لتسجيل السكن (Anmeldung).'],
 ['Ich möchte mich anmelden.','أرغب في تسجيل سكني.','في دائرة تسجيل السكان.'],
 ['Gibt es einen Mietvertrag?','هل يوجد عقد إيجار؟','لا تسكن بلا عقد مكتوب.']
],
arzt:[
 ['Ich möchte einen Termin beim Arzt vereinbaren.','أرغب في حجز موعد عند الطبيب.','الجملة الأساسية.'],
 ['Ich habe seit drei Tagen Schmerzen.','أشعر بألم منذ ثلاثة أيام.','مع تحديد المدة دائمًا.'],
 ['Wo genau tut es weh? — Hier.','أين يؤلم بالضبط؟ — هنا.','سؤال الطبيب المعتاد وجوابه.'],
 ['Ich nehme regelmäßig folgende Medikamente: …','أتناول بانتظام الأدوية التالية: …','مهم جدًا — اكتبها معك.'],
 ['Ich bin allergisch gegen …','لدي حساسية من…','معلومة قد تنقذ حياتك — قلها دائمًا.'],
 ['Brauche ich eine Krankmeldung für meinen Arbeitgeber?','هل أحتاج إجازة مرضية لصاحب عملي؟','اطلبها في الزيارة نفسها.'],
 ['Können Sie mir das bitte auf Deutsch einfach erklären?','هل يمكنكم شرح ذلك لي بألمانية بسيطة؟','طلب مشروع تمامًا.'],
 ['Brauche ich eine Überweisung zum Facharzt?','هل أحتاج إحالة إلى طبيب مختص؟','في كثير من الحالات نعم.'],
 ['Wo ist die nächste Apotheke?','أين أقرب صيدلية؟','سؤال عملي.'],
 ['Ich habe meine Versichertenkarte dabei.','معي بطاقة التأمين.','تُطلب في كل زيارة.']
],
konf:[
 ['Können wir kurz unter vier Augen sprechen?','هل يمكننا التحدث قليلًا على انفراد؟','أهم جملة عند بداية خلاف — لا تناقش أمام الجميع.'],
 ['Ich sehe das anders. Darf ich erklären warum?','أرى الأمر بشكل مختلف. هل لي أن أشرح لماذا؟','اعتراض مهني ومحترم.'],
 ['Ich glaube, es gibt hier ein Missverständnis.','أعتقد أن هناك سوء فهم هنا.','تخفّف التوتر فورًا.'],
 ['Das war nicht meine Absicht. Entschuldigung.','لم تكن تلك نيّتي. أعتذر.','اعتذار واضح بلا مبالغة.'],
 ['Können wir gemeinsam eine Lösung finden?','هل يمكننا إيجاد حل معًا؟','تحوّل النقاش من اللوم إلى الحل.'],
 ['Ich möchte das gerne klären, bevor es größer wird.','أود توضيح هذا قبل أن يكبر.','نضج مهني واضح.'],
 ['Ich brauche kurz Zeit, um darüber nachzudenken.','أحتاج وقتًا قصيرًا للتفكير في ذلك.','بدل رد متسرّع.'],
 ['Bitte sprechen Sie nicht so mit mir.','أرجو ألا تتحدثوا معي هكذا.','حدّ واضح ومحترم عند تجاوز الأدب.'],
 ['Können wir das mit dem Vorgesetzten besprechen?','هل يمكننا مناقشة ذلك مع المسؤول؟','عندما لا يُحلّ الأمر ثنائيًا.'],
 ['Ich möchte das schriftlich festhalten.','أرغب في توثيق ذلك كتابةً.','في المسائل المهمة.']
],
frag:[
 ['Entschuldigung, darf ich etwas fragen?','عذرًا، هل لي أن أسأل شيئًا؟','افتتاحية مهذّبة.'],
 ['Was bedeutet das genau?','ماذا يعني ذلك بالضبط؟','لا تخجل — السؤال أرخص من الخطأ.'],
 ['Wie schreibt man das?','كيف يُكتب ذلك؟','لتدوين مصطلح جديد.'],
 ['Können Sie mir ein Beispiel geben?','هل يمكنكم إعطائي مثالًا؟','أسرع طريقة لفهم مفهوم.'],
 ['Habe ich das richtig gemacht?','هل فعلت ذلك بشكل صحيح؟','اطلب التغذية الراجعة مبكرًا.'],
 ['Gibt es etwas, das ich besser machen kann?','هل هناك شيء أستطيع تحسينه؟','سؤال يترك انطباعًا ممتازًا.'],
 ['Ich bin mir nicht sicher. Können Sie das bestätigen?','لست متأكدًا. هل يمكنكم التأكيد؟','أفضل من التخمين بكثير.'],
 ['An wen wende ich mich, wenn ich eine Frage habe?','إلى من أتوجّه عندما يكون لدي سؤال؟','اسألها في يومك الأول.']
],
hoef:[
 ['Entschuldigen Sie bitte die Störung.','عذرًا على الإزعاج.','قبل مقاطعة شخص مشغول.'],
 ['Hätten Sie kurz Zeit für mich?','هل لديكم وقت قصير لي؟','طلب لطيف للانتباه.'],
 ['Das ist sehr nett von Ihnen.','هذا لطف كبير منكم.','بعد أي مساعدة.'],
 ['Ich weiß Ihre Hilfe wirklich zu schätzen.','أقدّر مساعدتكم حقًا.','شكر أعمق.'],
 ['Kein Problem, gerne.','لا مشكلة، بكل سرور.','رد على شكر.'],
 ['Darf ich Ihnen helfen?','هل لي أن أساعدكم؟','عرض المساعدة.'],
 ['Ich melde mich, sobald ich Bescheid weiß.','سأتواصل معكم حالما أعرف.','التزام واضح.'],
 ['Schönen Feierabend!','أمسية طيبة بعد العمل!','تحية نهاية الدوام — تُقال يوميًا.'],
 ['Ich wünsche Ihnen ein schönes Wochenende.','أتمنى لكم عطلة نهاية أسبوع سعيدة.','يوم الجمعة.'],
 ['Alles Gute und viel Erfolg!','كل الخير وبالتوفيق!','عند الوداع.']
]
};

const SATZ_TOTAL = Object.keys(SAETZE).reduce((n,k)=>n+SAETZE[k].length,0);
const SATZ_SRC = ['المحتوى اللغوي أصلي من '+ (typeof BRAND!=='undefined'? BRAND.name : 'Hekmat-logistics') +' — صيغ ألمانية معتادة في الاستخدام اليومي والمهني.'];

function stState(){ if(!S.st) S.st = { pick:{} }; if(!S.st.pick) S.st.pick={}; return S.st; }
function stKey(c,i){ return c+'_'+i; }
let STCAT='all', STQ='', STONLY=false;

function stAll(){
  const out = [];
  Object.keys(SAETZE).forEach(c=> SAETZE[c].forEach((s,i)=> out.push({ c:c, i:i, de:s[0], ar:s[1], wann:s[2], k:stKey(c,i) })));
  return out;
}
function stMatch(s){
  if(STCAT!=='all' && s.c!==STCAT) return false;
  if(STONLY && !stState().pick[s.k]) return false;
  const q = STQ.trim().toLowerCase();
  if(!q) return true;
  return (s.de+' '+s.ar+' '+s.wann).toLowerCase().indexOf(q)>=0;
}
function stCatName(id){ const c=SATZ_CATS.find(x=>x.id===id); return c||{ar:'—',de:''}; }

SCREENS.saetze = function(){
  const st = stState(), picked = Object.keys(st.pick).filter(k=>st.pick[k]).length;
  let h = pageHead('Nützliche Sätze — جمل ألمانية جاهزة','جمل حقيقية تُقال فعلًا في هذه المواقف، مع الترجمة ومتى تستخدمها. ضع ✓ على ما يهمّك واطبعه في ورقة واحدة تحملها معك.','Nützliche Sätze');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';

  h += '<div class="statrow">'+
    '<div class="stat"><b>'+num(SATZ_TOTAL)+'</b><span>جملة</span></div>'+
    '<div class="stat"><b>'+num(SATZ_CATS.length)+'</b><span>موقفًا</span></div>'+
    '<div class="stat"><b>'+num(picked)+'</b><span>مختارة</span></div>'+
  '</div>';

  h += '<div class="card pad-lg">'+
    '<div class="field"><label for="stq">ابحث في الجمل</label>'+
    '<input class="inp" id="stq" value="'+esc(STQ)+'" placeholder="مثال: Termin أو موعد أو Kaution" oninput="stSearch(this.value)"></div>'+
    '<div class="chiprow" style="margin-top:14px">'+
      '<button class="chip'+(STCAT==='all'?' on':'')+'" onclick="stCat(\'all\')">كل المواقف ('+SATZ_TOTAL+')</button>'+
      SATZ_CATS.map(c=>'<button class="chip'+(STCAT===c.id?' on':'')+'" onclick="stCat(\''+c.id+'\')">'+esc(c.ar)+' ('+SAETZE[c.id].length+')</button>').join('')+
    '</div>'+
    '<div class="chiprow" style="margin-top:10px">'+
      '<button class="chip sm'+(STONLY?' on':'')+'" onclick="stOnly()">'+ic('check',12)+' المختارة فقط</button>'+
      '<button class="chip sm" onclick="stPickAll(true)">حدّد كل الظاهر</button>'+
      '<button class="chip sm" onclick="stPickAll(false)">ألغِ التحديد</button>'+
    '</div>'+
  '</div>';

  h += '<div class="card pad"><div class="row" style="flex-wrap:wrap">'+
    '<button class="btn sm" onclick="stPrint(true)">'+ic('download',15)+'اطبع المختار ('+picked+')</button>'+
    '<button class="btn soft sm" onclick="stPrint(false)">اطبع الظاهر</button>'+
    '<button class="btn soft sm" onclick="stDocx(true)">نزّل المختار كـWord</button>'+
    '<button class="btn ghost sm" onclick="stDocx(false)">الظاهر كـWord</button>'+
    '</div><p class="tiny muted" style="margin-top:8px">إن لم تحدد شيئًا، تُطبَع الجمل الظاهرة حسب الفلتر الحالي.</p></div>';

  h += '<div id="stResults">'+stListHtml()+'</div>';
  h += '</div>';
  return h;
};

function stListHtml(){
  const list = stAll().filter(stMatch), st = stState();
  if(!list.length) return '<div class="empty">'+ic('search',28)+'<h3>لا توجد جملة مطابقة</h3><p class="small muted">جرّب كلمة أقصر أو أزل الفلاتر.</p><button class="btn soft sm" style="margin-top:12px" onclick="stReset()">أعد الضبط</button></div>';
  const groups = {};
  list.forEach(s=> (groups[s.c] = groups[s.c]||[]).push(s));
  let h = '<p class="small muted" style="margin:2px 0 12px">'+num(list.length)+' جملة</p>';
  SATZ_CATS.forEach(c=>{
    if(!groups[c.id]) return;
    h += '<div class="card pad-lg" style="margin-bottom:var(--s4)">'+
      '<div class="row" style="justify-content:space-between; align-items:flex-start">'+
        '<h3>'+esc(c.ar)+' <span class="de tiny" style="color:var(--text-muted)">'+esc(c.de)+'</span></h3>'+
        '<button class="btn ghost sm" onclick="stPickCat(\''+c.id+'\')">حدّد القسم</button></div>'+
      '<div class="stack" style="margin-top:12px">'+groups[c.id].map(s=>
        '<div class="satz'+(st.pick[s.k]?' picked':'')+'">'+
          '<button class="ivmark'+(st.pick[s.k]?' on':'')+'" onclick="stPick(\''+s.k+'\',this)" aria-label="اختر">'+(st.pick[s.k]?'&#10003;':'')+'</button>'+
          '<div class="satz-b">'+
            '<div class="de satz-de">'+esc(s.de)+'</div>'+
            '<div class="satz-ar">'+esc(s.ar)+'</div>'+
            '<div class="satz-w">'+ic('info',12)+' '+esc(s.wann)+'</div>'+
          '</div>'+
          '<button class="btn ghost sm satz-cp" onclick="copyText(\''+js(s.de)+'\',\'تم نسخ الجملة\')" title="انسخ">'+ic('doc',14)+'</button>'+
        '</div>').join('')+
      '</div></div>';
  });
  return h;
}
function stRefresh(){ const el=document.getElementById('stResults'); if(el) el.innerHTML=stListHtml(); else rerender(); }
function stSearch(v){ STQ=v; stRefresh(); }
function stCat(c){ STCAT=c; rerender(); }
function stOnly(){ STONLY=!STONLY; rerender(); }
function stReset(){ STQ=''; STCAT='all'; STONLY=false; rerender(); }
function stPick(k, el){
  const st=stState(); st.pick[k]=!st.pick[k]; save();
  if(el){ el.classList.toggle('on', !!st.pick[k]); el.innerHTML = st.pick[k]?'&#10003;':'';
    const c=el.closest('.satz'); if(c) c.classList.toggle('picked', !!st.pick[k]); }
}
function stPickAll(v){
  const st=stState();
  stAll().filter(stMatch).forEach(s=>{ if(v) st.pick[s.k]=true; else delete st.pick[s.k]; });
  save(); rerender(); toast(v?'حُدِّد كل الظاهر':'أُلغي التحديد');
}
function stPickCat(c){
  const st=stState();
  SAETZE[c].forEach((s,i)=> st.pick[stKey(c,i)]=true);
  save(); rerender(); toast('حُدِّد القسم');
}
function stSet(onlyPicked){
  const st = stState();
  const list = stAll().filter(s=> onlyPicked ? st.pick[s.k] : stMatch(s));
  return list;
}
function stPrint(onlyPicked){
  let list = stSet(onlyPicked);
  if(onlyPicked && !list.length){ toast('لم تختر أي جملة — سنطبع الظاهر'); list = stSet(false); }
  if(!list.length){ toast('لا توجد جمل للطباعة'); return; }
  const groups = {};
  list.forEach(s=> (groups[s.c]=groups[s.c]||[]).push(s));
  let body = '';
  SATZ_CATS.forEach(c=>{
    if(!groups[c.id]) return;
    body += '<section><h2>'+esc(c.ar)+' — '+esc(c.de)+'</h2><table>'+
      '<tr><th>Deutsch</th><th>العربية</th><th>متى تستخدمها</th></tr>'+
      groups[c.id].map(s=>'<tr><td class="de">'+esc(s.de)+'</td><td>'+esc(s.ar)+'</td><td>'+esc(s.wann)+'</td></tr>').join('')+
      '</table></section>';
  });
  printDoc({ title:'Nützliche Sätze — جمل ألمانية جاهزة', sub:'جمل عملية للعمل والدوائر والسكن والحياة اليومية',
    rows:[['عدد الجمل', String(list.length)],['النطاق', onlyPicked?'الجمل التي اخترتها':'الجمل الظاهرة']], body:body, sources:SATZ_SRC });
}
async function stDocx(onlyPicked){
  let list = stSet(onlyPicked);
  if(onlyPicked && !list.length){ toast('لم تختر أي جملة — سننزّل الظاهر'); list = stSet(false); }
  if(!list.length){ toast('لا توجد جمل'); return; }
  const groups = {}; list.forEach(s=> (groups[s.c]=groups[s.c]||[]).push(s));
  const P=[];
  SATZ_CATS.forEach(c=>{
    if(!groups[c.id]) return;
    P.push(wp({ t:c.ar+' — '+c.de, b:true, sz:12.5, rule:true, before:150, after:60 }));
    groups[c.id].forEach(s=>{
      P.push(wp({ t:s.de, b:true, sz:11, before:50, after:18 }));
      P.push(wp({ t:s.ar, sz:10.5, after:14 }));
      P.push(wp({ t:'متى: '+s.wann, sz:9.5, color:'444444', after:30 }));
    });
  });
  await saveDocx('Nuetzliche_Saetze.docx','Nützliche Sätze — جمل ألمانية جاهزة', list.length+' جملة', P, SATZ_SRC, 'Nützliche Sätze');
}

/* ===== p62 · «جهّز ملف الجامعة» — application file for university students =====
   Replaces the job page «جهّز ملف التقديم» for the goal «دراسة جامعية».
   Four parts: papers checklist · motivation letter · CV · my universities (deadlines, status, uni-assist fees).
   Every text is written directly in three languages: ufT(ar, de, en).
   Sources (read 2026-12-16): uni-assist.de — Educational certificates & translations, Language certificates, Other documents,
   Uploading documents, Pay and submit, Standard procedure, VPD, Info country by country; DAAD; RWTH Aachen (Master International);
   TUM (Glossary of Documents); letter guides of Uni Frankfurt, TU Darmstadt, Uni Duisburg-Essen. ===== */
const UF_DATE = '16.12.2026';
const UA = 'https://www.uni-assist.de/en/how-to-apply/';
const UFL = {
  cert: UA+'plan-your-application/educational-certificates-translations/',
  lang: UA+'plan-your-application/language-certificates/',
  other: UA+'plan-your-application/other-documents/',
  vpd: UA+'plan-your-application/vpd/',
  dosv: UA+'plan-your-application/hochschulstart-dosv/',
  std: UA+'plan-your-application/standard-procedure/',
  pay: UA+'apply-online/pay-submit/',
  upl: UA+'apply-online/uploading-documents/',
  land: 'https://www.uni-assist.de/en/tools/info-country-by-country/',
  my: 'https://my.uni-assist.de/',
  rwth: 'https://www.rwth-aachen.de/cms/root/studium/vor-dem-studium/bewerbung-um-einen-studienplatz/master-bewerbung/~dqml/bewerbung-master-internationale/?lidx=1',
  tum: 'https://www.tum.de/en/studies/application/glossary-of-documents/',
  daadApp: 'https://www.daad.de/en/studying-in-germany/requirements/application-process/',
  ffm: 'https://www.uni-frankfurt.de/137449349/Guideline_to_motivation_Letter.pdf',
  tud: 'https://www.owl.tu-darmstadt.de/media/owl/responsive_design/owl_anleitungen_pdf/0062_Motivationsschreiben_2020-02.pdf',
  ude: 'https://www.uni-due.de/imperia/md/content/abz/career/international/motivationsschreiben'
};
function ufT(ar,de,en){ return LANG==='de' ? de : LANG==='en' ? en : ar; }
var UFTAB = 'papers';
function ufS(){ if(!S.uniFile) S.uniFile = {}; const u = S.uniFile; u.done = u.done||{}; u.extra = u.extra||{}; u.m = u.m||{}; return u; }
function ufLvl(){ return uniOpt().lvl; }
function ufCountry(){ const u = ufS(); return u.country || (uniOpt().syr ? 'sy' : ''); }
function ufSet(k,v){ ufS()[k] = v; save(); rerender(); }
function ufSetLvl(v){ S.uniPath = Object.assign({}, S.uniPath||{}, { lvl:v }); save(); rerender(); }
function ufTab(t){ UFTAB = t; rerender(); }

/* ---------- 1) papers ---------- */
const UF_COUNTRY = [
  ['sy','سوريا','Syrien','Syria'],['iq','العراق','Irak','Iraq'],['lb','لبنان','Libanon','Lebanon'],['jo','الأردن','Jordanien','Jordan'],
  ['ps','فلسطين','Palästina','Palestine'],['eg','مصر','Ägypten','Egypt'],['ye','اليمن','Jemen','Yemen'],['ly','ليبيا','Libyen','Libya'],
  ['tn','تونس','Tunesien','Tunisia'],['dz','الجزائر','Algerien','Algeria'],['ma','المغرب','Marokko','Morocco'],['tr','تركيا','Türkei','Turkey'],
  ['de','ألمانيا','Deutschland','Germany'],['xx','بلد آخر','Anderes Land','Another country']
];
/* special rules per country — shortened from uni-assist «Info country by country» */
function ufCountryRules(c, ma){
  const R = {
    sy: [ufT('شهادة المعهد التقني (سنتين) وحدها لا تسمح لك بالدراسة في ألمانيا، حتى عن طريق السنة التحضيرية.','Ein zweijähriges technisches Diplom allein reicht nicht für ein Studium in Deutschland, auch nicht über das Studienkolleg.','A two-year technical diploma alone does not let you study in Germany, not even through a Studienkolleg.')],
    iq: [ufT('شهادة ثانوية من مدرسة خاصة في إقليم كردستان (ليست بالمنهاج الأمريكي): تحتاج معها شهادة معادلة من وزارة التعليم العالي في الإقليم.','Schulabschluss einer Privatschule in Kurdistan (kein US-Lehrplan): Du brauchst zusätzlich eine Gleichwertigkeits-Bescheinigung vom Hochschulministerium der Region Kurdistan.','School diploma from a private school in Kurdistan (not a US curriculum): you also need a certificate of equivalence from the Ministry of Higher Education of the Region of Kurdistan.')],
    lb: [ufT('شهادة من مدرسة خاصة (High School): تحتاج معها شهادة السنة الأولى الجامعية (Freshman) من جامعة معترف بها ومعادلة من وزارة التربية اللبنانية. بدون سنة Freshman تحتاج البكالوريا اللبنانية.','Abschluss einer Privatschule (High School): Du brauchst zusätzlich das Zeugnis über ein „Freshman Year“ an einer anerkannten Universität und eine Gleichwertigkeits-Bescheinigung vom libanesischen Bildungsministerium. Ohne Freshman Year brauchst du das Baccalauréat Libanais.','Private school diploma (High School): you also need a certificate for a Freshman Year at an accredited university and an equivalence certificate from the Lebanese Ministry of Education. Without a Freshman Year you need the Baccalauréat Libanais.'),
         ufT('إذا لم تستطع تقديم امتحانات البكالوريا سنة 2025/2026 بسبب الأوضاع: كشف علامات آخر ثلاث سنوات + إفادة من وزارة التربية أنك أنهيت الصف الثالث الثانوي.','Konntest du 2025/26 wegen der Lage im Land keine Abschlussprüfung machen: Noten der letzten drei Schuljahre + Bescheinigung vom Bildungsministerium, dass du das dritte Jahr beendet hast.','If you could not take the final exams in 2025/26 because of the situation: grades of the last three school years + a certificate from the Ministry of Education that you completed the third year.')],
    jo: [ufT('شهادة من مدرسة خاصة (ليست بالمنهاج الأمريكي): شهادات وعلامات الصفوف 10 إلى 12 + معادلة من وزارة التعليم العالي الأردنية + المنهاج من المدرسة.','Abschluss einer Privatschule (kein US-Lehrplan): Zeugnisse und Noten der Klassen 10 bis 12 + Gleichwertigkeits-Bescheinigung vom jordanischen Hochschulministerium + Lehrplan der Schule.','Private school diploma (not a US curriculum): certificates and grades of grades 10 to 12 + equivalence certificate from the Jordanian Ministry of Higher Education + the school curriculum.'),
         ufT('إذا معك دبلوم كلية مجتمع: أرفق الشهادة الثانوية أيضًا.','Bei einem Community-College-Diplom: auch das Schulzeugnis beilegen.','With a Community College diploma: add your school leaving certificate too.')],
    ps: [ufT('شهادة من مدرسة أزهرية: تحتاج معها إثباتًا رسميًا أنها تسمح لك بالدراسة في جامعة فلسطينية، أو معادلة بالثانوية الفلسطينية.','Abschluss einer Al-Azhar-Schule: Du brauchst zusätzlich einen offiziellen Nachweis, dass du damit in Palästina studieren darfst, oder eine Gleichwertigkeit mit dem palästinensischen Abschluss.','Al-Azhar school certificate: you also need official proof that it lets you study at a Palestinian university, or an equivalence with the Palestinian certificate.')],
    eg: [ufT('دبلوم ثانوي من مدرسة خاصة (High School Diploma): إذا تحققت شروط المواد، سنة جامعية ناجحة تسمح بالسنة التحضيرية (Studienkolleg)، وسنتان تسمحان بالبكالوريوس في نفس المجال.','High School Diploma einer Privatschule: Wenn die Fächer passen, reicht ein erfolgreiches Studienjahr für das Studienkolleg und zwei Jahre für den Bachelor im gleichen Fachbereich.','High School Diploma from a private school: if your subjects meet the rules, one successful year at university lets you enter the Studienkolleg, two years a Bachelor in the same field.'),
         ufT('شهادة أزهرية: الشهادة الثانوية + أي أوراق من جامعة مصرية (قيد أو مواد). يُفحص الملف عند ZAB.','Al-Azhar-Schule: Schulzeugnis + Unterlagen von einer ägyptischen Universität, falls vorhanden. Die ZAB prüft das.','Al-Azhar school: school certificate + any papers from an Egyptian university. The ZAB checks them.'),
         ufT('جامعة خاصة: تأكد أن الجامعة والبرنامج معتمدان في موقع المجلس الأعلى للجامعات. إن لم تجدهما أو تخرّجت قبل أكثر من 5 سنوات: تحتاج معادلة من وزارة التعليم العالي.','Private Universität: Prüfe beim Supreme Council of Universities, ob Uni und Studiengang anerkannt sind. Wenn nicht zu finden oder Abschluss älter als 5 Jahre: Gleichwertigkeits-Bescheinigung vom Hochschulministerium.','Private university: check with the Supreme Council of Universities that the university and programme are accredited. If you cannot find them, or you graduated more than 5 years ago: equivalence certificate from the Ministry of Higher Education.')],
    ye: [ufT('شهادات من 2015 وما بعد من مؤسسات خارج سيطرة الحكومة في عدن: يجب تصديقها من الوزارة المختصة في عدن، أو من السفارة اليمنية في برلين.','Zeugnisse ab 2015 von Einrichtungen, die nicht unter der Regierung in Aden stehen: Das zuständige Ministerium in Aden oder die jemenitische Botschaft in Berlin muss sie beglaubigen.','Certificates from 2015 onwards from institutions not under the government in Aden: they must be certified by the responsible ministry in Aden or by the Yemeni embassy in Berlin.'),
         ufT('شهادة بلغتين لكن اسمك وتاريخ ميلادك بالعربية فقط: تحتاج ترجمة محلّفة.','Zweisprachiges Zeugnis, aber Name und Geburtsdatum nur auf Arabisch: Du brauchst trotzdem eine beglaubigte Übersetzung.','Bilingual certificate, but your name and date of birth only in Arabic: you still need a certified translation.')],
    ly: [ufT('إذا معك الدبلوم العالي: أرفق شهادة الدبلوم والشهادة الثانوية معًا.','Mit Higher National Diploma (Diplom Aali): Diplom und Schulzeugnis zusammen einreichen.','With a Higher National Diploma (Diplom Aali): submit the diploma and your school certificate together.')],
    tn: [ufT('إذا كانت البكالوريا صادرة بالألمانية أو الإنجليزية: أرفق النسخة الأصلية العربية أيضًا.','Ist dein Baccalauréat auf Deutsch oder Englisch ausgestellt: auch das arabische Original einreichen.','If your Baccalauréat was issued in German or English: also submit the Arabic original.'),
         ufT('شهادة من جامعة خاصة: تحتاج معادلة من وزارة التعليم العالي التونسية.','Abschluss einer privaten Universität: Gleichwertigkeits-Bescheinigung vom tunesischen Hochschulministerium.','Degree from a private university: equivalence certificate from the Tunisian Ministry of Higher Education.')],
    dz: [ufT('أرفق كشف علامات البكالوريا (Relevé de Notes).','Notenübersicht der Baccalauréat-Prüfung (Relevé de Notes) beilegen.','Add the grades of your Baccalauréat (Relevé de Notes).'),
         ufT('البكالوريا وحدها لا تكفي للقبول المباشر، لكنها تسمح بالسنة التحضيرية (Studienkolleg).','Das Baccalauréat allein reicht nicht für den direkten Zugang, aber für das Studienkolleg.','The Baccalauréat alone is not enough for direct admission, but it lets you enter the Studienkolleg.')],
    ma: [ufT('أرفق كشف علامات البكالوريا (Relevé de Notes).','Notenübersicht des Baccalauréat (Relevé de Notes) beilegen.','Add the grades of your Baccalauréat (Relevé de Notes).'),
         ufT('البكالوريا وحدها لا تكفي للقبول المباشر، لكنها تسمح بالسنة التحضيرية (Studienkolleg).','Das Baccalauréat allein reicht nicht für den direkten Zugang, aber für das Studienkolleg.','The Baccalauréat alone is not enough for direct admission, but it lets you enter the Studienkolleg.'),
         ufT('الإجازة المهنية (Licence Professionnelle) وحدها لا تكفي للماستر.','Eine Licence Professionnelle allein reicht nicht für den Master.','A Licence Professionnelle alone is not enough for a Master.')],
    tr: [ufT('مع شهادة الثانوية (Lise Diploması): نتيجة القبول الجامعي (YKS/ÖSYM — Yerleştirme Sonuçları) التي يظهر فيها مقعدك الجامعي.','Zur Lise Diploması: Ergebnis der Studienplatz-Vergabe (YKS/ÖSYM — Yerleştirme Sonuçları) mit deinem Studienplatz.','With the Lise Diploması: the placement result (YKS/ÖSYM — Yerleştirme Sonuçları) that shows your university place.'),
         ufT('إذا دخلت الجامعة عن طريق امتحان الأجانب (YÖS): نتيجة الامتحان + القبول أو القيد الجامعي + كتاب من الجامعة يبيّن على أي أساس قُبلت + تأكيد بالحد الأدنى للعلامة في سنة قبولك.','Zugang über die Ausländer-Prüfung (YÖS): Ergebnis + Zulassung oder Immatrikulation + Schreiben der Uni, worauf deine Zulassung beruht + Bestätigung der Mindestpunktzahl in deinem Zulassungsjahr.','Entry through the exam for foreigners (YÖS): result + admission or enrolment + a letter from the university stating the basis of your admission + confirmation of the minimum score in your admission year.'),
         ufT('الترجمة من تركيا: يجب أن يكون على الختم عبارة «yeminli tercüman» بالتركية.','Übersetzungen aus der Türkei: Auf dem Stempel muss auf Türkisch „yeminli tercüman“ stehen.','Translations from Turkey: the stamp must include “yeminli tercüman” in Turkish.')],
    de: [ufT('شهادتك الألمانية لا تحتاج ترجمة. كثير من الجامعات تستقبل طلبك مباشرة من بوابتها — اسأل الجامعة إن كنت تحتاج uni-assist وإن كانت تطلب إثبات لغة.','Dein deutsches Zeugnis brauchst du nicht übersetzen. Viele Hochschulen nehmen deine Bewerbung direkt über ihr Portal an. Frag die Hochschule, ob du uni-assist oder einen Sprachnachweis brauchst.','Your German certificate needs no translation. Many universities take your application directly in their portal. Ask the university if you need uni-assist or proof of language.')],
    xx: [ufT('ابحث عن بلدك في قائمة uni-assist: بعض البلدان لها شروط خاصة.','Such dein Land in der Liste von uni-assist: Für manche Länder gibt es eigene Regeln.','Look up your country in the uni-assist list: some countries have their own rules.')]
  };
  return R[c] || [];
}
/* [id, title, German term, how/what, link] */
function ufMust(){
  const ma = ufLvl()==='ma', en = ufS().lang==='en', de = ufCountry()==='de', L = [];
  if(ma) L.push(['deg',ufT('شهادة البكالوريوس','Bachelor-Zeugnis','Bachelor’s degree certificate'),'Abschlusszeugnis',
      ufT('كاملة بكل صفحاتها، ومعها ملحق الشهادة (Diploma Supplement) إن وُجد. إن لم تتخرّج بعد: اسأل الجامعة إن كانت تقبل التقديم قبل التخرج.','Vollständig, mit allen Seiten und Diploma Supplement, falls vorhanden. Noch kein Abschluss? Frag die Hochschule, ob du dich schon vorher bewerben kannst.','Complete, with all pages and the Diploma Supplement if you have one. Not finished yet? Ask the university if you can apply before graduation.'),UFL.cert],
    ['tor',ufT('كشف علامات الجامعة — كل المواد','Notenübersicht der Uni — alle Fächer','University transcript — all subjects'),'Transcript of Records',
      ufT('صادر رسميًا من جامعتك، فيه كل المواد والعلامات لكل السنوات.','Offiziell von deiner Uni, mit allen Fächern und Noten aus allen Jahren.','Issued officially by your university, with all subjects and grades of all years.'),UFL.cert],
    ['grade',ufT('سلّم العلامات في جامعتك','Notensystem deiner Uni','Grading system of your university'),'Notensystem',
      ufT('غالبًا مكتوب على كشف العلامات. إن لم يكن: ورقة رسمية أو رابط من موقع جامعتك يبيّن أعلى علامة وعلامة النجاح للتخرج. رابط ANABIN أو ويكيبيديا لا يُقبل.','Steht oft schon auf der Notenübersicht. Wenn nicht: offizielles PDF oder Link deiner Uni mit bester Note und Mindestnote für den Abschluss. Links zu anabin oder Wikipedia reichen nicht.','Often printed on the transcript. If not: an official PDF or link from your university with the best grade and the pass mark for the degree. Links to anabin or Wikipedia are not accepted.'),UFL.cert]);
  L.push(['school',ufT('الشهادة الثانوية مع كشف العلامات','Schulzeugnis mit Notenübersicht','School leaving certificate with grades'),'Schulabschlusszeugnis',
      ma ? ufT('uni-assist تطلب كل شهاداتك بدءًا من الثانوية، حتى للماستر.','uni-assist möchte alle Zeugnisse ab dem Schulabschluss, auch für den Master.','uni-assist asks for all certificates starting with school, also for a Master.')
         : ufT('الشهادة التي تسمح لك بدخول الجامعة في بلدك، كاملة مع كل المواد والعلامات. يجب أن يكون عليها ختم وتوقيع أو رمز تحقق.','Das Zeugnis, mit dem du in deinem Land studieren darfst, vollständig mit allen Fächern und Noten. Mit Stempel und Unterschrift oder Prüfcode.','The certificate that lets you study in your own country, complete with all subjects and grades. It needs a stamp and signature or a verification code.'),UFL.cert]);
  if(!de) L.push(['trans',ufT('ترجمة محلّفة للشهادات والعلامات','Beglaubigte Übersetzung der Zeugnisse und Noten','Certified translation of certificates and grades'),'Beglaubigte Übersetzung',
      ufT('إلى الألمانية أو الإنجليزية، من مترجم محلّف. ترجمة المكاتب العادية لا تُقبل. ارفع الأصل والترجمة معًا. إذا كانت شهادتك صادرة أصلًا بالألمانية أو الإنجليزية فلا تحتاج ترجمة في الغالب.','Ins Deutsche oder Englische, von vereidigten Übersetzern. Normale Übersetzungsbüros ohne Beglaubigung werden nicht akzeptiert. Original und Übersetzung zusammen hochladen. Ist dein Zeugnis schon auf Deutsch oder Englisch, brauchst du meist keine.','Into German or English, by a sworn translator. Uncertified translations are not accepted. Upload the original and the translation together. If your certificate is already in German or English, you usually do not need one.'),UFL.cert]);
  if(!de || en) L.push(['lang', en ? ufT('شهادة لغة إنجليزية','Englisch-Nachweis','Proof of English') : ufT('شهادة لغة ألمانية','Deutsch-Nachweis','Proof of German'), en ? 'IELTS · TOEFL' : 'DSH · TestDaF · Goethe · DSD',
      en ? ufT('IELTS أو TOEFL بالدرجة التي يطلبها البرنامج. إذا درست الجامعة بالإنجليزية فقد تكفي ورقة رسمية من جامعتك — اسأل الجامعة. بعض البرامج الإنجليزية تطلب ألمانية أيضًا.','IELTS oder TOEFL mit der Punktzahl, die der Studiengang verlangt. Hast du schon auf Englisch studiert, reicht manchmal eine Bestätigung deiner Uni. Manche englischen Studiengänge verlangen auch Deutsch.','IELTS or TOEFL with the score the programme asks for. If you already studied in English, an official letter from your university may be enough. Some English programmes also ask for German.')
         : ufT('DSH وTestDaF وشهادات Goethe وDSD معترف بها عند كل الجامعات، لكن المستوى المطلوب يختلف. ورقة «أنا مسجّل في دورة» لا تكفي في الغالب.','DSH, TestDaF, Goethe-Zertifikate und DSD erkennen alle Hochschulen an, aber das Niveau ist verschieden. Eine Kurs-Anmeldung reicht meistens nicht.','DSH, TestDaF, Goethe certificates and DSD are accepted by all universities, but the level differs. Proof that you joined a course is usually not enough.'),UFL.lang]);
  L.push(['pass',ufT('صورة جواز السفر','Kopie vom Reisepass','Copy of your passport'),'Reisepass-Kopie',ufT('صفحة الصورة والبيانات فقط.','Nur die Seite mit Foto und Daten.','Only the page with your photo and data.'),UFL.other]);
  if(ma) L.push(['cv',ufT('السيرة الذاتية','Lebenslauf','CV'),'Lebenslauf',ufT('كثير من برامج الماستر تطلبها. التفاصيل في تبويب «السيرة».','Viele Master-Studiengänge verlangen ihn. Mehr dazu im Tab „Lebenslauf“.','Many Master programmes ask for it. More in the “CV” tab.'),UFL.other]);
  return L;
}
function ufMay(){
  const ma = ufLvl()==='ma', L = [];
  L.push(['mot',ufT('رسالة التحفيز','Motivationsschreiben','Letter of motivation'),'Motivationsschreiben',ufT('لماذا هذا التخصص وهذه الجامعة. نساعدك بكتابتها في تبويب «رسالة التحفيز».','Warum dieses Fach und diese Hochschule. Hilfe im Tab „Motivationsschreiben“.','Why this subject and this university. Get help in the “Motivation letter” tab.'),UFL.other]);
  if(!ma) L.push(['cv',ufT('السيرة الذاتية','Lebenslauf','CV'),'Lebenslauf',ufT('بدون أي فترة فارغة. التفاصيل في تبويب «السيرة».','Ohne Lücken. Mehr dazu im Tab „Lebenslauf“.','Without any gaps. More in the “CV” tab.'),UFL.other]);
  if(ma) L.push(['mod',ufT('وصف المواد التي درستها','Modulbeschreibungen','Module descriptions'),'Modulhandbuch',ufT('ملف يشرح محتوى كل مادة. تطلبه مثلًا TUM وRWTH Aachen لمقارنة دراستك بالماستر. اطلبه من كليتك مبكرًا.','Beschreibt den Inhalt jedes Fachs. Zum Beispiel TUM und RWTH Aachen verlangen das. Frag früh bei deiner Fakultät danach.','Describes the content of each subject. TUM and RWTH Aachen, for example, ask for it. Ask your faculty early.'),UFL.tum],
    ['rec',ufT('رسائل توصية','Empfehlungsschreiben','Letters of recommendation'),'Empfehlungsschreiben',ufT('من أساتذة درّسوك. اطلبها قبل الموعد بأسابيع.','Von Dozenten, die dich unterrichtet haben. Frag einige Wochen vorher.','From professors who taught you. Ask some weeks before.'),UFL.other],
    ['gmat','GMAT / GRE','GMAT / GRE',ufT('لبعض برامج الاقتصاد وإدارة الأعمال.','Für manche Studiengänge in Wirtschaft.','For some economics and business programmes.'),UFL.other]);
  else L.push(['uni0',ufT('كشف علامات من جامعتك السابقة','Noten aus deinem bisherigen Studium','Transcript of earlier university studies'),'Transcript of Records',ufT('إذا درست في جامعة من قبل، حتى لو لم تتخرّج. معه سلّم العلامات.','Wenn du schon studiert hast, auch ohne Abschluss. Dazu das Notensystem.','If you already studied, even without a degree. Add the grading system.'),UFL.cert],
    ['entr',ufT('نتيجة امتحان دخول الجامعة في بلدك','Uni-Aufnahmeprüfung in deinem Land','University entrance exam in your country'),'Hochschulaufnahmeprüfung',ufT('إذا كان في بلدك امتحان قبول ونجحت به.','Falls es in deinem Land eine gibt und du sie bestanden hast.','If your country has one and you passed it.'),UFL.cert],
    ['tas','TestAS','TestAS',ufT('امتحان قدرات للطلاب الدوليين. بعض الجامعات تطلبه.','Studierfähigkeitstest für internationale Bewerber. Manche Hochschulen verlangen ihn.','Aptitude test for international applicants. Some universities ask for it.'),UFL.other]);
  L.push(['vpd',ufT('وثيقة VPD من uni-assist','VPD von uni-assist','VPD from uni-assist'),'Vorprüfungsdokumentation',ufT('بعض الجامعات تطلبها ثم تقدّم عندها مباشرة. تأخذ 4 إلى 6 أسابيع وصالحة سنة.','Manche Hochschulen verlangen sie; danach bewirbst du dich direkt dort. Dauert 4–6 Wochen, gilt ein Jahr.','Some universities ask for it; then you apply directly to them. Takes 4–6 weeks, valid for one year.'),UFL.vpd],
    ['work',ufT('شهادات تدريب عملي أو عمل','Praktikums- oder Arbeitszeugnisse','Internship or work certificates'),'Praktikumsnachweis',ufT('إذا طلبها البرنامج. مع ترجمة محلّفة إن لم تكن بالألمانية أو الإنجليزية.','Wenn der Studiengang sie verlangt. Mit beglaubigter Übersetzung, falls nicht auf Deutsch oder Englisch.','If the programme asks for them. With a certified translation if not in German or English.'),UFL.other],
    ['art',ufT('ملف أعمال أو امتحان موهبة','Mappe oder Eignungsprüfung','Portfolio or aptitude test'),'Mappe · Eignungsprüfung',ufT('للفنون والتصميم والعمارة. الموعد غالبًا قبل موعد التقديم.','Für Kunst, Design und Architektur. Der Termin ist oft vor der Bewerbungsfrist.','For art, design and architecture. It often takes place before the application deadline.'),UFL.other],
    ['photo',ufT('صورة شخصية','Foto','Photo'),'Foto',ufT('بعض الجامعات فقط.','Nur bei manchen Hochschulen.','Only some universities.'),UFL.other],
    ['name',ufT('إثبات تغيير الاسم','Nachweis über Namensänderung','Proof of name change'),'Namensänderung',ufT('إذا كان اسمك في الشهادة غير اسمك في الجواز، مثلًا بعد الزواج.','Wenn der Name im Zeugnis anders ist als im Pass, zum Beispiel nach einer Heirat.','If the name on your certificate differs from your passport, for example after marriage.'),UFL.other],
    ['exm',ufT('شهادة قيد أو خروج من جامعة ألمانية','Immatrikulations- oder Exmatrikulationsbescheinigung','Enrolment or de-registration certificate'),'Exmatrikulation',ufT('فقط إذا درست أو تدرس الآن في جامعة ألمانية.','Nur wenn du schon in Deutschland studierst oder studiert hast.','Only if you study or studied at a German university.'),UFL.other],
    ['copy',ufT('نسخ مصدّقة على الورق','Beglaubigte Kopien auf Papier','Certified copies on paper'),'Beglaubigte Kopien',ufT('التقديم في uni-assist إلكتروني: صور سكان (PDF) تكفي. لكن بعض الجامعات تطلب نسخًا مصدّقة، عند التقديم أو عند التسجيل بعد القبول.','Bei uni-assist lädst du Scans (PDF) hoch. Manche Hochschulen wollen aber beglaubigte Kopien, bei der Bewerbung oder bei der Einschreibung nach der Zusage.','With uni-assist you upload scans (PDF). Some universities still want certified copies, when you apply or when you enrol after admission.'),UFL.daadApp]);
  return L;
}
function ufTerm(r){ return r[2]!==r[1] && (LANG!=='de' || r[0]==='lang'); }   // German term next to the title (not needed on the German page)
function ufKey(id){ return ufLvl()+'_'+id; }
function ufList(){ const x = ufS().extra; return ufMust().concat(ufMay().filter(r=>x[ufKey(r[0])])); }
function ufCount(){ const L = ufList(), d = ufS().done; return [L.filter(r=>d[ufKey(r[0])]).length, L.length]; }
function ufTog(id,el){ ufS().done[ufKey(id)] = !!el.checked; save(); el.closest('.ufrow').classList.toggle('done',!!el.checked); ufBar(); }
function ufExtra(id,on){ const u = ufS(); u.extra[ufKey(id)] = on; if(!on) delete u.done[ufKey(id)]; save(); rerender(); }
function ufCntHtml(){ const c = ufCount(); return ufT('<b class="num">'+c[0]+'</b> من <b class="num">'+c[1]+'</b> جاهزة','<b class="num">'+c[0]+'</b> von <b class="num">'+c[1]+'</b> fertig','<b class="num">'+c[0]+'</b> of <b class="num">'+c[1]+'</b> ready'); }
function ufBar(){ const c = ufCount(), p = c[1]?Math.round(c[0]*100/c[1]):0, a = document.getElementById('ufCnt'), b = document.getElementById('ufBarI'); if(a) a.innerHTML = ufCntHtml(); if(b){ b.style.width = p+'%'; b.parentElement.setAttribute('aria-valuenow',p); } }
function ufSrc(u){ return '<a class="linkbtn" href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+ufT('المصدر','Quelle','Source')+' '+ic('ext',11)+'</a>'; }
function ufRow(r){
  const on = !!ufS().done[ufKey(r[0])], ex = !!ufS().extra[ufKey(r[0])] && !ufMust().some(x=>x[0]===r[0]);
  return '<div class="ufrow'+(on?' done':'')+'"><input type="checkbox" id="uf_'+r[0]+'" '+(on?'checked ':'')+'onchange="ufTog(\''+r[0]+'\',this)">'+
    '<div><label for="uf_'+r[0]+'"><b>'+r[1]+'</b>'+(ufTerm(r)?' <span class="de small muted" dir="ltr">'+r[2]+'</span>':'')+'</label><p class="small">'+r[3]+'</p>'+
    '<div class="row" style="gap:14px">'+ufSrc(r[4])+(ex?'<button class="linkbtn" onclick="ufExtra(\''+r[0]+'\',false)">'+ufT('لا تطلبه جامعتي','Brauche ich nicht','Not needed')+'</button>':'')+'</div></div></div>';
}
function ufSeg(val,cur,lbl,fn){ return '<button class="useg'+(val===cur?' on':'')+'" aria-pressed="'+(val===cur)+'" onclick="'+fn+'">'+lbl+'</button>'; }
function ufPapers(){
  const u = ufS(), c = ufCountry(), n = ufCount(), p = n[1]?Math.round(n[0]*100/n[1]):0, ln = u.lang==='en'?'en':'de';
  let h = '<div class="card pad-lg"><div class="ufopts">'+
    '<div><span class="small muted">'+ufT('ماذا تريد أن تدرس؟','Was möchtest du studieren?','What do you want to study?')+'</span><div class="usegs">'+ufSeg('ba',ufLvl(),ufT('بكالوريوس','Bachelor','Bachelor'),"ufSetLvl('ba')")+ufSeg('ma',ufLvl(),ufT('ماستر','Master','Master'),"ufSetLvl('ma')")+'</div></div>'+
    '<div><span class="small muted">'+ufT('لغة الدراسة','Sprache des Studiums','Language of study')+'</span><div class="usegs">'+ufSeg('de',ln,ufT('ألمانية','Deutsch','German'),"ufSet('lang','de')")+ufSeg('en',ln,ufT('إنجليزية','Englisch','English'),"ufSet('lang','en')")+'</div></div>'+
    '<div class="field"><label for="ufLand">'+ufT('من أي بلد شهادتك؟','Aus welchem Land ist dein Zeugnis?','Which country is your certificate from?')+'</label><select class="inp" id="ufLand" onchange="ufSet(\'country\',this.value)"><option value="">'+ufT('اختر البلد','Land wählen','Choose a country')+'</option>'+
      UF_COUNTRY.map(x=>'<option value="'+x[0]+'"'+(x[0]===c?' selected':'')+'>'+ufT(x[1],x[2],x[3])+'</option>').join('')+'</select></div></div></div>';
  if(c){
    const cn = UF_COUNTRY.find(x=>x[0]===c);
    h += '<div class="note warn">'+ic('alert',18)+'<div><b>'+(c==='xx'?ufT('شروط حسب البلد','Regeln nach Land','Rules by country'):ufT('خاص بالشهادات من '+cn[1],'Besonders bei Zeugnissen aus: '+cn[2],'Special for certificates from '+cn[3]))+'</b>'+uLi(ufCountryRules(c))+
      (c==='de'?'':'<a class="linkbtn" href="'+UFL.land+(c==='xx'?'':'details-country/country/'+c+'/')+'" target="_blank" rel="noopener noreferrer">'+ufT('المصدر: صفحة البلد عند uni-assist','Quelle: Länderseite von uni-assist','Source: uni-assist country page')+' '+ic('ext',11)+'</a>')+'</div></div>';
  }
  if(ufLvl()==='ba' && c!=='de') h += '<div class="note info">'+ic('info',18)+'<div>'+ufT('<b>قبل كل شيء:</b> تأكد أن شهادتك تسمح بالدخول المباشر، أو أنك تحتاج سنة تحضيرية (Studienkolleg). ','<b>Zuerst:</b> Prüfe, ob dein Zeugnis für den direkten Zugang reicht oder ob du ein Studienkolleg brauchst. ','<b>First:</b> check if your certificate allows direct admission or if you need a Studienkolleg. ')+
    '<a href="'+UL.zul+'" target="_blank" rel="noopener noreferrer">'+ufT('افحص شهادتك عند DAAD','Zeugnis beim DAAD prüfen','Check your certificate at DAAD')+'</a></div></div>';
  h += '<div class="card pad-lg" id="ufBox"><div class="row" style="justify-content:space-between; flex-wrap:wrap"><h2>'+ufT('أوراقك','Deine Unterlagen','Your papers')+'</h2><span class="small" id="ufCnt">'+ufCntHtml()+'</span></div>'+
    '<div class="pbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+p+'"><i id="ufBarI" style="width:'+p+'%"></i></div>'+
    '<p class="small muted" style="margin-bottom:12px">'+ufT('هذه الأوراق تُطلب في أغلب الحالات. ضع علامة ✓ على كل ورقة صارت جاهزة.','Diese Unterlagen brauchst du fast immer. Hake ab, was fertig ist.','You need these papers in most cases. Tick what is ready.')+'</p>'+
    ufList().map(ufRow).join('')+
    '<div class="row" style="margin-top:14px; flex-wrap:wrap"><button class="btn sm" onclick="ufPrint()">'+ic('download',15)+' '+ufT('اطبع قائمتي / احفظها PDF','Liste drucken / als PDF speichern','Print my list / save as PDF')+'</button></div></div>';
  const rest = ufMay().filter(r=>!u.extra[ufKey(r[0])]);
  if(rest.length) h += '<div class="card pad-lg"><h2>'+ufT('هل تطلب جامعتك شيئًا إضافيًا؟','Verlangt deine Hochschule noch mehr?','Does your university ask for more?')+'</h2><p class="small muted" style="margin:6px 0 12px">'+ufT('هذه الأوراق ليست مطلوبة دائمًا. افتح صفحة البرنامج، واضغط «أضف» على ما تجده هناك.','Das brauchst du nicht immer. Schau auf die Seite des Studiengangs und füge hinzu, was dort steht.','You do not always need these. Open the programme page and add what you find there.')+'</p>'+
    rest.map(r=>'<div class="ufmay"><div><b>'+r[1]+'</b>'+(ufTerm(r)?' <span class="de small muted" dir="ltr">'+r[2]+'</span>':'')+'<p class="small muted">'+r[3]+'</p></div><button class="btn ghost sm" onclick="ufExtra(\''+r[0]+'\',true)" aria-label="'+esc(ufT('أضف','Hinzufügen','Add')+': '+r[1])+'">+ '+ufT('أضف','Hinzufügen','Add')+'</button></div>').join('')+'</div>';
  h += '<details class="acc"><summary>'+ufT('قبل ما ترسل: فحص سريع','Vor dem Absenden: kurzer Check','Before you send: quick check')+'</summary><div class="body">'+uLi([
    ufT('كل ورقة ملف PDF كامل وواضح، بدون صفحة ناقصة.','Jedes Dokument ist ein vollständiges, gut lesbares PDF.','Every document is a complete, clearly readable PDF.'),
    ufT('الشهادات عليها ختم وتوقيع، أو رمز تحقق.','Die Zeugnisse haben Stempel und Unterschrift oder einen Prüfcode.','The certificates have a stamp and signature or a verification code.'),
    ufT('الأصل والترجمة مرفوعان معًا.','Original und Übersetzung sind beide hochgeladen.','The original and the translation are both uploaded.'),
    ufT('الاسم مكتوب بنفس الشكل في الجواز والترجمات والطلب.','Dein Name ist in Pass, Übersetzungen und Antrag gleich geschrieben.','Your name is spelled the same in your passport, translations and application.'),
    ufT('في uni-assist ترفع كل ورقة مرة واحدة فقط، حتى لو قدّمت على أكثر من جامعة.','Bei uni-assist lädst du jedes Dokument nur einmal hoch, auch bei mehreren Hochschulen.','With uni-assist you upload each document only once, even for several universities.'),
    ufT('الرسوم مدفوعة والطلب مُرسل فعلًا: بدون دفع لا يبدأ الفحص.','Gebühr bezahlt und Antrag wirklich abgeschickt: Ohne Zahlung wird nichts geprüft.','Fee paid and application really submitted: without payment nothing is checked.')])+
    '<div class="row" style="margin-top:8px; flex-wrap:wrap">'+abrBtn(UFL.upl,ufT('شروط رفع الملفات','Hinweise zum Hochladen','Upload rules'))+abrBtn(UFL.my,'My assist')+'</div></div></details>';
  h += '<details class="acc"><summary>'+ufT('أين أقدّم؟ uni-assist أو الجامعة أو hochschulstart','Wo bewerbe ich mich? uni-assist, Hochschule oder hochschulstart','Where do I apply? uni-assist, university or hochschulstart')+'</summary><div class="body">'+uLi([
    ufT('<b>uni-assist:</b> تفحص أوراقك وترسلها للجامعة. الفحص يأخذ 4 إلى 6 أسابيع.','<b>uni-assist:</b> prüft deine Unterlagen und leitet sie weiter. Das dauert 4 bis 6 Wochen.','<b>uni-assist:</b> checks your papers and forwards them. This takes 4 to 6 weeks.'),
    ufT('<b>بوابة الجامعة:</b> تقدّم مباشرة في موقع الجامعة.','<b>Portal der Hochschule:</b> Du bewirbst dich direkt auf der Website.','<b>University portal:</b> you apply directly on the university website.'),
    ufT('<b>hochschulstart:</b> لبعض تخصصات البكالوريوس المطلوبة ذات المقاعد المحدودة (NC). تحتاج تسجيلًا إضافيًا هناك.','<b>hochschulstart:</b> für beliebte Bachelor-Fächer mit begrenzten Plätzen (NC). Dort musst du dich zusätzlich registrieren.','<b>hochschulstart:</b> for popular Bachelor subjects with limited places (NC). You need an extra registration there.'),
    ufT('صفحة البرنامج على موقع الجامعة تقول لك أي طريق ينطبق عليك.','Auf der Seite des Studiengangs steht, welcher Weg für dich gilt.','The programme page tells you which way applies to you.')])+
    '<div class="row" style="margin-top:8px; flex-wrap:wrap">'+abrBtn(UFL.std,'uni-assist')+abrBtn(UFL.dosv,'hochschulstart')+'</div></div></details>';
  return h;
}
function ufPrint(){
  const L = ufList(), c = ufCount(), d = ufS().done, rtl = LANG==='ar', x = [ufLvl()==='ma'?ufT('ماستر','Master','Master'):ufT('بكالوريوس','Bachelor','Bachelor')], cn = UF_COUNTRY.find(y=>y[0]===ufCountry());
  if(cn) x.push(ufT(cn[1],cn[2],cn[3]));
  printDoc({ cover:false, title:ufT('أوراق التقديم على الجامعة','Unterlagen für die Uni-Bewerbung','Papers for your university application'), sub:x.join(' · ')+' — '+c[0]+' / '+c[1],
    body:'<section dir="'+(rtl?'rtl':'ltr')+'"><table><thead><tr><th class="no">✓</th><th>'+ufT('الورقة','Dokument','Document')+'</th><th>'+ufT('انتبه','Hinweis','Note')+'</th></tr></thead><tbody>'+L.map(r=>'<tr><td class="no">'+(d[ufKey(r[0])]?'☑':'☐')+'</td><td><b>'+r[1]+'</b>'+(ufTerm(r)?'<br><span class="de">'+r[2]+'</span>':'')+'</td><td>'+r[3]+'</td></tr>').join('')+'</tbody></table></section>',
    sources:['uni-assist.de ('+UF_DATE+')','daad.de'] });
}

/* ---------- 2) motivation letter ---------- */
const UF_Q = [
  { k:'why', h:['1. لماذا هذا التخصص؟','1. Warum dieses Fach?','1. Why this subject?'],
    t:['ابدأ بشيء حقيقي: مادة، مشروع، أو موقف جعلك تهتم بهذا المجال. لا تبدأ بجملة عامة مثل «منذ طفولتي أحلم…».','Fang mit etwas Echtem an: ein Schulfach, ein Projekt oder ein Erlebnis. Keine Standardsätze wie „Schon als Kind träumte ich …“.','Start with something real: a school subject, a project or an experience. No standard lines like “Since childhood I have dreamed …”.'],
    de:['Mein Interesse an … ist entstanden, als …','Besonders interessiert mich an diesem Fach, dass …'], en:['My interest in … began when …','What interests me most about this subject is …'] },
  { k:'back', h:['2. ماذا تعلّمت حتى الآن؟','2. Was hast du schon gelernt?','2. What have you learned so far?'],
    t:['اربط مواد أو مشاريع أو عملًا بهذا التخصص. مثال واحد مفصّل أقوى من خمس جمل عامة. لا تكرّر السيرة الذاتية. للماستر: اذكر موضوع مشروع التخرج.','Verbinde Fächer, Projekte oder Arbeit mit dem Studium. Ein genaues Beispiel ist besser als fünf allgemeine Sätze. Nicht den Lebenslauf wiederholen. Für den Master: Thema der Abschlussarbeit nennen.','Connect subjects, projects or work with the programme. One detailed example beats five general sentences. Do not repeat your CV. For a Master: name your thesis topic.'],
    de:['Während meiner Schulzeit / meines Studiums habe ich mich mit … beschäftigt.','In meinem Projekt zum Thema … habe ich gelernt, …','In meiner Abschlussarbeit habe ich … untersucht.'], en:['During my time at school / university I worked on …','In my project on … I learned how to …','In my thesis I examined …'] },
  { k:'here', h:['3. لماذا هذه الجامعة بالذات؟','3. Warum genau diese Hochschule?','3. Why this university?'],
    t:['أهم فقرة. افتح صفحة البرنامج واذكر مادة أو مجال بحث أو مختبرًا موجودًا فعلًا هناك. إذا كانت الفقرة تصلح لأي جامعة، فهي ضعيفة.','Der wichtigste Absatz. Öffne die Seite des Studiengangs und nenne ein Modul, einen Schwerpunkt oder ein Labor, das es dort wirklich gibt. Passt der Absatz zu jeder Uni, ist er zu schwach.','The most important paragraph. Open the programme page and name a module, focus area or lab that really exists there. If the paragraph fits any university, it is too weak.'],
    de:['An Ihrem Studiengang überzeugt mich besonders das Modul „…“, weil …','Der Schwerpunkt … passt zu meinem Ziel, …'], en:['I am especially interested in the module “…” because …','The focus on … fits my goal to …'] },
  { k:'goal', h:['4. ماذا تريد أن تفعل بعدها؟','4. Was möchtest du danach machen?','4. What do you want to do afterwards?'],
    t:['هدف واضح وواقعي، وكيف يساعدك هذا البرنامج للوصول إليه. لا تكتب أن السبب هو الراتب أو سهولة إيجاد عمل: دليل جامعة دارمشتات ينصح بعدم ذكر ذلك أبدًا.','Ein klares, realistisches Ziel und wie das Studium dabei hilft. Nenne nicht Geld oder gute Jobchancen als Grund. Davon rät auch die TU Darmstadt ab.','A clear, realistic goal and how the programme helps you reach it. Do not give money or good job chances as your reason. TU Darmstadt advises against it too.'],
    de:['Nach dem Studium möchte ich im Bereich … arbeiten und …','Dafür möchte ich vor allem … vertiefen.'], en:['After my studies I would like to work in the field of … and …','For this I want to deepen my knowledge of …'] },
  { k:'give', h:['5. ماذا تضيف أنت؟','5. Was bringst du mit?','5. What do you bring?'],
    t:['صفة أو خبرة مع دليل: لغات، عمل جماعي، تطوّع، مشروع بنيته بنفسك. ثم جملة ختام قصيرة.','Eine Stärke mit Beweis: Sprachen, Teamarbeit, Ehrenamt, ein eigenes Projekt. Dann ein kurzer Schlusssatz.','One strength with proof: languages, teamwork, volunteering, your own project. Then a short closing sentence.'],
    de:['Durch … bringe ich Erfahrung in … mit.','Gern bringe ich … in Ihre Hochschule ein.','Über eine Zusage freue ich mich sehr.'], en:['Through … I bring experience in …','I would be glad to contribute … to your university.','I would be very happy to be admitted.'] }
];
function ufMlang(){ const u = ufS(); return u.m.lang || (u.lang==='en'?'en':'de'); }
function ufMset(k,v){ ufS().m[k] = v; save(); ufMprev(); }
function ufMname(){ const m = ufS().m; return m.name!==undefined ? m.name : ((S.cv&&S.cv.b&&S.cv.b.name)||''); }
function ufStart(k,i){ const el = document.getElementById('ufm_'+k); if(!el) return; const q = UF_Q.find(x=>x.k===k), s = q[ufMlang()][i]; el.value = (el.value.trim()? el.value.replace(/\s+$/,'')+' ' : '')+s; ufMset(k,el.value); el.focus(); }
function ufLetter(){
  const m = ufS().m, de = ufMlang()==='de', ma = ufLvl()==='ma', nm = ufMname();
  const prog = m.prog || (de?'[Studiengang]':'[course of study]'), uni = m.uni || (de?'[Hochschule]':'[university]');
  return { subj: (de?'Motivationsschreiben — ':'Letter of Motivation — ')+prog+' ('+(ma?'Master':'Bachelor')+'), '+uni,
    head: [nm || (de?'[Vorname Nachname]':'[First name Last name]'), m.mail || ((S.cv&&S.cv.b&&S.cv.b.email)||'')].filter(Boolean),
    date: de ? new Date().toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric'}) : new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}),
    hi: de?'Sehr geehrte Damen und Herren,':'Dear Sir or Madam,',
    ps: UF_Q.map(q=>String(m[q.k]||'').trim()).filter(Boolean),
    bye: de?'Mit freundlichen Grüßen':'Yours faithfully', name: nm || (de?'[Vorname Nachname]':'[First name Last name]') };
}
function ufLetterText(){ const l = ufLetter(); return l.head.join('\n')+'\n'+l.date+'\n\n'+l.subj+'\n\n'+l.hi+'\n\n'+l.ps.join('\n\n')+'\n\n'+l.bye+'\n'+l.name; }
function ufWords(){ return ufLetter().ps.join(' ').split(/\s+/).filter(x=>/[A-Za-zÀ-ÿ0-9]/.test(x)).length; }
function ufMprevHtml(){
  const l = ufLetter(), m = ufS().m, w = ufWords(), all = l.ps.join(' '), filled = UF_Q.filter(q=>String(m[q.k]||'').trim()).length;
  const ck = (ok,t)=>'<li class="'+(ok?'ok':'no')+'">'+ic(ok?'check':'alert',14)+'<span>'+t+'</span></li>';
  return '<div class="ufpaper" dir="ltr" data-noi18n="1">'+l.head.map(x=>'<div>'+esc(x)+'</div>').join('')+'<div style="margin-bottom:14px">'+esc(l.date)+'</div><p><b>'+esc(l.subj)+'</b></p><p>'+esc(l.hi)+'</p>'+
    (l.ps.length? l.ps.map(p=>'<p style="white-space:pre-wrap">'+esc(p)+'</p>').join('') : '<p class="muted">…</p>')+'<p>'+esc(l.bye)+'<br>'+esc(l.name)+'</p></div>'+
    '<ul class="ufck">'+
      ck(!!(m.uni&&m.prog), ufT('اسم الجامعة والبرنامج بالخط العريض في الأعلى (uni-assist تطلب ذلك)','Hochschule und Studiengang stehen fett oben (verlangt uni-assist)','University and course in bold at the top (uni-assist requires this)'))+
      ck(filled===UF_Q.length, ufT('الفقرات الخمس مكتوبة: '+filled+' من 5','Alle fünf Absätze geschrieben: '+filled+' von 5','All five paragraphs written: '+filled+' of 5'))+
      ck(w>=300&&w<=1000, ufT('عدد الكلمات: '+w+' — الهدف من 300 إلى 500، وللماستر حتى 1000 إن سمحت الجامعة','Wörter: '+w+' — Ziel: 300 bis 500, im Master bis 1000, wenn die Hochschule das erlaubt','Words: '+w+' — aim for 300 to 500, up to 1000 for a Master if the university allows it'))+
      ck(!!all && all.indexOf('…')<0, ufT('لا توجد نقاط «…» لم تكملها','Keine offenen Stellen „…“ mehr','No unfinished “…” left'))+
      (/[؀-ۿ]/.test(all+(m.uni||'')+(m.prog||'')+ufMname()) ? ck(false, ufT('يوجد نص عربي — الرسالة يجب أن تكون كلها بالألمانية أو الإنجليزية','Es gibt noch arabischen Text. Der Brief muss ganz auf Deutsch oder Englisch sein','There is still Arabic text. The letter must be fully in German or English')) : '')+'</ul>';
}
function ufMprev(){ const p = document.getElementById('ufPrev'); if(p) p.innerHTML = ufMprevHtml(); }
function ufMot(){
  const m = ufS().m, ml = ufMlang();
  let h = '<div class="note info">'+ic('info',18)+'<div>'+ufT('هذه ليست رسالة تقديم لوظيفة. هنا تشرح <b>لماذا هذا التخصص وهذه الجامعة</b>. اكتب بكلامك أنت، ونحن نرتّب الرسالة. <b>إذا أعطتك الجامعة أسئلة أو طولًا محددًا، فالتزم بها هي.</b>','Das ist kein Anschreiben für einen Job. Du erklärst, <b>warum dieses Fach und diese Hochschule</b>. Schreib mit deinen eigenen Worten, wir ordnen den Brief. <b>Gibt die Hochschule Fragen oder eine Länge vor, gilt das.</b>','This is not a cover letter for a job. You explain <b>why this subject and this university</b>. Write in your own words, we arrange the letter. <b>If the university gives questions or a length, follow those.</b>')+'</div></div>';
  h += '<div class="card pad-lg stack"><div><span class="small muted">'+ufT('لغة الرسالة','Sprache des Briefs','Language of the letter')+'</span><br><div class="usegs" style="margin-top:6px">'+ufSeg('de',ml,ufT('ألمانية','Deutsch','German'),"ufS().m.lang='de';save();rerender()")+ufSeg('en',ml,ufT('إنجليزية','Englisch','English'),"ufS().m.lang='en';save();rerender()")+'</div></div>'+
    '<div class="grid c2">'+[
      ['uni',ufT('اسم الجامعة','Hochschule','University'),'Universität Leipzig',m.uni||''],['prog',ufT('اسم البرنامج كما هو مكتوب على الموقع','Studiengang (genau wie auf der Website)','Course of study (exactly as on the website)'),'Informatik',m.prog||''],
      ['name',ufT('اسمك كما في الجواز','Dein Name wie im Pass','Your name as in your passport'),ufT('بالأحرف اللاتينية','Vorname Nachname','First name Last name'),ufMname()],['mail',ufT('البريد الإلكتروني','E-Mail','Email'),'name@mail.com',m.mail||((S.cv&&S.cv.b&&S.cv.b.email)||'')]
    ].map(f=>'<div class="field"><label for="ufm_'+f[0]+'">'+f[1]+'</label><input class="inp" id="ufm_'+f[0]+'" dir="auto" '+(f[0]==='uni'?'list="ufUnis" ':'')+'value="'+esc(f[3])+'" placeholder="'+esc(f[2])+'" oninput="ufMset(\''+f[0]+'\',this.value)"></div>').join('')+'</div>'+ufUniList()+'</div>';
  const li = LANG==='de'?1:LANG==='en'?2:0;
  h += UF_Q.map(q=>'<div class="card pad-lg"><h3>'+q.h[li]+'</h3><p class="small" style="line-height:1.9; margin:6px 0 10px">'+q.t[li]+'</p>'+
    '<div class="small muted">'+ufT('جمل للبداية — اضغط لإضافتها ثم أكمل مكان «…»:','Satzanfänge — antippen und „…“ ergänzen:','Sentence starters — tap to add, then complete “…”:')+'</div><div class="ufst" dir="ltr">'+q[ml].map((s,i)=>'<button class="chip sm" lang="'+ml+'" onclick="ufStart(\''+q.k+'\','+i+')">'+esc(s)+'</button>').join('')+'</div>'+
    '<textarea class="inp" id="ufm_'+q.k+'" dir="auto" style="min-height:110px; width:100%" aria-label="'+esc(q.h[li])+'" placeholder="'+esc(ml==='de'?ufT('اكتب هنا بالألمانية','Hier auf Deutsch schreiben','Write here in German'):ufT('اكتب هنا بالإنجليزية','Hier auf Englisch schreiben','Write here in English'))+'" oninput="ufMset(\''+q.k+'\',this.value)">'+esc(m[q.k]||'')+'</textarea></div>').join('');
  h += '<div class="card pad-lg"><h2 style="margin-bottom:10px">'+ufT('رسالتك','Dein Brief','Your letter')+'</h2><div id="ufPrev">'+ufMprevHtml()+'</div>'+
    '<div class="row" style="margin-top:14px; flex-wrap:wrap"><button class="btn sm" onclick="ufDocx()">'+ic('download',15)+' '+ufT('نزّلها Word','Als Word laden','Download Word')+'</button>'+
      '<button class="btn soft sm" onclick="ufMprint()">'+ic('doc',14)+' '+ufT('اطبع / احفظ PDF','Drucken / als PDF speichern','Print / save as PDF')+'</button>'+
      '<button class="btn ghost sm" onclick="copyText(ufLetterText(),ufT(\'تم نسخ الرسالة\',\'Brief kopiert\',\'Letter copied\'))">'+ufT('انسخ النص','Text kopieren','Copy text')+'</button></div>'+
    '<p class="small muted" style="margin-top:10px">'+ufT('اكتب رسالة مختلفة لكل جامعة: غيّر اسم الجامعة والفقرة 3. ودع شخصًا يتقن اللغة يقرأها قبل الإرسال.','Schreib für jede Hochschule einen eigenen Brief: Name und Absatz 3 ändern. Lass ihn vorher von jemandem lesen, der die Sprache gut kann.','Write a separate letter for each university: change the name and paragraph 3. Let someone who knows the language well read it first.')+'</p></div>';
  h += '<details class="acc"><summary>'+ufT('أدلة كتابة من جامعات ألمانية','Schreib-Anleitungen deutscher Hochschulen','Writing guides from German universities')+'</summary><div class="body"><div class="row" style="flex-wrap:wrap">'+abrBtn(UFL.tud,'TU Darmstadt (PDF)')+abrBtn(UFL.ffm,'Goethe-Universität Frankfurt (PDF)')+abrBtn(UFL.ude,'Universität Duisburg-Essen (PDF)')+abrBtn(UFL.other,'uni-assist')+'</div></div></details>';
  return h;
}
function ufUniList(){ return '<datalist id="ufUnis">'+UNIS.map(u=>'<option value="'+esc(u.name)+'"></option>').join('')+'</datalist>'; }
function ufMok(){ if(ufLetter().ps.length) return true; toast(ufT('اكتب فقرة واحدة على الأقل أولًا','Schreib zuerst mindestens einen Absatz','Write at least one paragraph first')); return false; }
async function ufDocx(){
  if(!ufMok()) return;
  const l = ufLetter(), P = l.head.map(x=>wp({t:x,after:0})).concat([wp({t:l.date,before:60,after:280}), wp({t:l.subj,b:true,sz:12,after:220}), wp({t:l.hi,after:160})],
    l.ps.map(p=>wp({t:p.replace(/\s*\n\s*/g,' '),after:160})), [wp({t:l.bye,before:120,after:240}), wp({t:l.name})]);
  await saveFile('Motivationsschreiben_'+safeName(ufS().m.uni,'Uni')+'.docx', docxBlob(P), ufLetterText());
}
function ufMprint(){ if(!ufMok()) return; const l = ufLetter();
  printBlock('<div class="cvpaper" dir="ltr" data-noi18n="1" style="text-align:left; line-height:1.6">'+l.head.map(x=>'<div>'+esc(x)+'</div>').join('')+'<div>'+esc(l.date)+'</div><p style="margin:24px 0 16px"><b>'+esc(l.subj)+'</b></p><p>'+esc(l.hi)+'</p>'+l.ps.map(p=>'<p style="margin:12px 0; white-space:pre-wrap">'+esc(p)+'</p>').join('')+'<p style="margin-top:20px">'+esc(l.bye)+'<br><br>'+esc(l.name)+'</p></div>', {plain:true}); }

/* ---------- 3) CV ---------- */
function ufCv(){
  return '<div class="card pad-lg"><h2>'+ufT('السيرة الذاتية للجامعة','Lebenslauf für die Hochschule','CV for the university')+'</h2><p style="line-height:2; margin:8px 0">'+ufT('تختلف قليلًا عن سيرة العمل. انتبه لهذه النقاط:','Er ist etwas anders als der Lebenslauf für einen Job. Achte auf diese Punkte:','It is a little different from a CV for a job. Pay attention to these points:')+'</p>'+uLi([
    ufT('<b>بدون فراغات:</b> بعض الجامعات تريد كل الفترات، من أول مدرسة حتى تاريخ التقديم.','<b>Keine Lücken:</b> Manche Hochschulen wollen alle Zeiten sehen, von der ersten Schule bis heute.','<b>No gaps:</b> some universities want every period, from your first school until today.'),
    ufT('إذا لم تدرس أو تعمل في فترة، اكتبها هكذا: ','Hast du eine Zeit lang nicht studiert oder gearbeitet, schreib: ','If you did not study or work for a time, write: ')+'<b class="de" dir="ltr">'+(ufMlang()==='en'?'no special activities / no studies':'keine besonderen Tätigkeiten / kein Studium')+'</b>',
    ufT('الدراسة أولًا، ثم المشاريع والتدريب العملي، ثم العمل واللغات والبرامج.','Zuerst Schule und Studium, dann Projekte und Praktika, dann Arbeit, Sprachen und Computer-Kenntnisse.','Education first, then projects and internships, then work, languages and computer skills.'),
    ufT('التواريخ بالشهر والسنة، ويجب أن تطابق شهاداتك.','Daten mit Monat und Jahr. Sie müssen zu deinen Zeugnissen passen.','Dates with month and year. They must match your certificates.'),
    ufT('لغة السيرة هي لغة الدراسة: ألمانية أو إنجليزية، إلا إذا طلبت الجامعة غير ذلك.','Schreib ihn in der Sprache des Studiums, außer die Hochschule sagt etwas anderes.','Write it in the language of the programme unless the university says otherwise.')])+
    '<div class="row" style="margin-top:14px; flex-wrap:wrap"><button class="btn" onclick="go(\'cv\')">'+ic('doc',16)+' '+ufT('افتح صانع السيرة الذاتية','Lebenslauf erstellen','Open the CV builder')+'</button>'+abrBtn(UFL.other,ufT('المصدر: uni-assist','Quelle: uni-assist','Source: uni-assist'))+'</div></div>';
}

/* ---------- 4) my universities ---------- */
const UF_ST = [['prep','أجهّز الأوراق','Unterlagen vorbereiten','Preparing papers','blue'],['sent','أرسلت الطلب','Abgeschickt','Sent','teal'],['miss','أوراق ناقصة','Unterlagen fehlen','Papers missing','amber'],['wait','أنتظر القرار','Warte auf Entscheidung','Waiting for decision','teal'],['cond','قبول مشروط','Zusage mit Bedingung','Conditional admission','green'],['yes','قبول','Zusage','Admitted','green'],['no','رفض','Absage','Rejected','red']];
const UF_VIA = [['ua','uni-assist','uni-assist','uni-assist'],['portal','بوابة الجامعة','Portal der Hochschule','University portal'],['dosv','hochschulstart','hochschulstart','hochschulstart']];
function ufApps(){ if(!S.uniApps) S.uniApps = []; return S.uniApps; }
function ufSems(){ const d = new Date(), y = d.getFullYear(), m = d.getMonth(), L = []; let ws = m>=6 ? false : true, yy = m>=6 ? y+1 : y; /* Jul–Dec: next is summer y+1; Jan–Jun: winter y */
  if(m===0) { L.push('ss'+y); }
  for(let i=0;i<4;i++){ if(ws){ L.push('ws'+yy); yy++; ws=false; } else { L.push('ss'+yy); ws=true; } } if(m>=6 && m<8) L.unshift('ws'+y); return L; }
function ufSemN(s){ const y = +String(s).slice(2); if(!y) return ''; const r = y+'/'+String(y+1).slice(2); return s[0]==='w' ? ufT('شتوي '+r,'Wintersemester '+r,'Winter '+r) : ufT('صيفي '+y,'Sommersemester '+y,'Summer '+y); }
function ufDays(d){ if(!d) return null; const a = d.split('-').map(Number), t = new Date(); return Math.round((Date.UTC(a[0],a[1]-1,a[2])-Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()))/864e5); }
function ufDl(a){
  const n = ufDays(a.dl); if(n===null) return ['warn',ufT('لم تكتب آخر موعد. ابحث عنه في صفحة البرنامج.','Keine Frist eingetragen. Such sie auf der Seite des Studiengangs.','No deadline entered. Find it on the programme page.')];
  if(a.st!=='prep' && a.st!=='miss') return null;
  if(n<0) return ['bad',ufT('فات الموعد.','Die Frist ist vorbei.','The deadline has passed.')];
  if(n===0) return ['bad',ufT('اليوم آخر يوم!','Heute ist der letzte Tag!','Today is the last day!')];
  const d = ufT('باقي <b class="num">'+n+'</b> يومًا.','Noch <b class="num">'+n+'</b> '+(n===1?'Tag.':'Tage.'),'<b class="num">'+n+'</b> '+(n===1?'day left.':'days left.'));
  if(a.via==='ua' && n<56) return [n<=14?'bad':'warn', d+' '+ufT('uni-assist تنصح بالإرسال قبل 8 أسابيع من الموعد، فأرسل بأسرع ما يمكن.','uni-assist empfiehlt 8 Wochen vor der Frist. Schick alles so schnell wie möglich.','uni-assist recommends 8 weeks before the deadline. Send everything as soon as you can.')];
  return [n<=14?'bad':n<=42?'warn':'good', d];
}
function ufFees(){ const g = {}; ufApps().filter(a=>a.via==='ua').forEach(a=>{ g[a.sem] = (g[a.sem]||0)+1; }); return Object.keys(g).map(s=>[s,g[s],75+30*(g[s]-1)]); }
function ufTrack(){
  const A = ufApps();
  let h = '<div class="row" style="justify-content:space-between; flex-wrap:wrap"><h2>'+ufT('الجامعات التي أقدّم عليها','Hochschulen, bei denen ich mich bewerbe','Universities I apply to')+'</h2><button class="btn sm" onclick="ufForm(-1)">'+ic('plus',15)+' '+ufT('أضف جامعة','Hochschule hinzufügen','Add a university')+'</button></div>';
  if(!A.length) h += '<div class="card empty">'+ufT('لا توجد جامعات بعد. أضف كل جامعة مع آخر موعد، ونذكّرك هنا كم يومًا بقي.','Noch keine Hochschule. Trag jede mit Frist ein, dann siehst du hier, wie viele Tage bleiben.','No universities yet. Add each one with its deadline and see here how many days are left.')+'<br><button class="linkbtn" style="margin-top:10px" onclick="go(\'studium\')">'+ufT('ابحث عن جامعة','Hochschule suchen','Find a university')+'</button></div>';
  else h += A.map((a,i)=>[a,i]).sort((x,y)=>(x[0].dl||'9999').localeCompare(y[0].dl||'9999')).map(([a,i])=>{
    const s = UF_ST.find(x=>x[0]===a.st)||UF_ST[0], v = UF_VIA.find(x=>x[0]===a.via)||UF_VIA[1], d = ufDl(a), href = /^https?:\/\//i.test(a.link||'') ? a.link : '';
    return '<div class="card"><div class="row" style="justify-content:space-between; align-items:flex-start"><div style="min-width:0"><b dir="auto">'+esc(a.uni)+'</b><div class="small muted" dir="auto">'+esc(a.prog||'')+'</div></div><span class="pill '+s[4]+'">'+ufT(s[1],s[2],s[3])+'</span></div>'+
      '<div class="row" style="margin-top:8px; flex-wrap:wrap"><span class="pill">'+(a.lvl==='ma'?ufT('ماستر','Master','Master'):ufT('بكالوريوس','Bachelor','Bachelor'))+'</span><span class="pill">'+ufSemN(a.sem)+'</span><span class="pill">'+ufT(v[1],v[2],v[3])+'</span>'+(a.dl?'<span class="pill">'+ufT('آخر موعد','Frist','Deadline')+': <span class="num" dir="ltr">'+esc(a.dl.split('-').reverse().join('.'))+'</span></span>':'')+'</div>'+
      (d?'<div class="note '+d[0]+'" style="margin-top:10px">'+ic(d[0]==='good'?'check':'alert',16)+'<div>'+d[1]+'</div></div>':'')+(a.note?'<p class="small muted" dir="auto" style="margin-top:8px">'+esc(a.note)+'</p>':'')+
      '<div class="row" style="margin-top:12px; flex-wrap:wrap"><select class="inp" style="max-width:220px" aria-label="'+esc(ufT('الحالة','Status','Status'))+'" onchange="ufApps()['+i+'].st=this.value;save();rerender()">'+UF_ST.map(x=>'<option value="'+x[0]+'"'+(x[0]===a.st?' selected':'')+'>'+ufT(x[1],x[2],x[3])+'</option>').join('')+'</select>'+
      (href?abrBtn(href,ufT('صفحة البرنامج','Studiengang','Programme page')):'')+(ufCalOk(a)?'<button class="btn soft sm" onclick="ufCal('+i+')">'+ic('cal',14)+' '+ufT('احفظ الموعد بالتقويم','Frist in den Kalender','Save to calendar')+'</button>':'')+'<button class="btn ghost sm" onclick="ufForm('+i+')">'+ufT('تعديل','Bearbeiten','Edit')+'</button><button class="btn ghost sm" onclick="ufDel('+i+')">'+ufT('حذف','Löschen','Delete')+'</button></div></div>'; }).join('');
  if(A.filter(ufCalOk).length>1) h += '<button class="btn ghost block" onclick="ufCalSave(-1)">'+ic('cal',16)+' '+ufT('احفظ كل المواعيد في التقويم (iPhone / Outlook)','Alle Fristen in den Kalender (iPhone / Outlook)','Save all deadlines to calendar (iPhone / Outlook)')+'</button>';
  const F = ufFees();
  h += '<div class="card tint flat"><h3>'+ufT('رسوم uni-assist','Gebühren bei uni-assist','uni-assist fees')+'</h3><p class="small" style="margin:6px 0; line-height:1.9">'+ufT('75 € لأول برنامج في الفصل، و30 € لكل برنامج إضافي في نفس الفصل.','75 € für den ersten Studiengang im Semester, 30 € für jeden weiteren im gleichen Semester.','€75 for the first course in a semester, €30 for each extra course in the same semester.')+'</p>'+
    F.map(f=>'<p><b>'+ufSemN(f[0])+':</b> '+ufT('عدد البرامج','Studiengänge','Courses')+' <span class="num">'+f[1]+'</span> = <b class="num" dir="ltr">'+f[2]+' €</b></p>').join('')+ufSrc(UFL.pay)+'</div>';
  h += '<details class="acc"><summary>'+ufT('متى أقدّم؟','Wann bewerbe ich mich?','When do I apply?')+'</summary><div class="body">'+uLi([
    ufT('كثير من الجامعات: حتى 15 يوليو للفصل الشتوي و15 يناير للفصل الصيفي. برامج كثيرة مواعيدها أبكر، خصوصًا الماستر والطلاب الدوليين.','Viele Hochschulen: bis 15. Juli für das Wintersemester, bis 15. Januar für das Sommersemester. Viele Studiengänge haben frühere Fristen, vor allem im Master und für internationale Bewerber.','Many universities: until 15 July for winter and 15 January for summer. Many programmes have earlier deadlines, especially Master programmes and international applicants.'),
    ufT('الموعد الصحيح دائمًا في صفحة البرنامج نفسه.','Die richtige Frist steht immer auf der Seite des Studiengangs.','The correct deadline is always on the programme page.'),
    ufT('عن طريق uni-assist: أرسل قبل 8 أسابيع على الأقل حتى يبقى وقت إذا نقصت ورقة.','Über uni-assist: mindestens 8 Wochen vorher abschicken, damit Zeit bleibt, falls etwas fehlt.','Through uni-assist: send at least 8 weeks before, so there is time if something is missing.')])+'<div class="row" style="margin-top:8px; flex-wrap:wrap">'+abrBtn(UL.daad,'DAAD')+abrBtn(UFL.std,'uni-assist')+'</div></div></details>';
  return h;
}
function ufForm(i){
  const a = i>=0 ? ufApps()[i] : { lvl:ufLvl(), st:'prep', via:'ua', sem:ufSems()[0] }, sems = ufSems(); if(a.sem && sems.indexOf(a.sem)<0) sems.unshift(a.sem);
  const f = (id,l,x)=>'<div class="field"><label for="ufa_'+id+'">'+l+'</label>'+x+'</div>';
  const inp = (id,ph,t,v)=>'<input class="inp" id="ufa_'+id+'" '+(t?'type="'+t+'"':'dir="auto"')+(id==='uni'?' list="ufUnis"':'')+' value="'+esc(v||'')+'" placeholder="'+esc(ph)+'">';
  const sel = (id,o,v)=>'<select class="inp" id="ufa_'+id+'">'+o.map(x=>'<option value="'+x[0]+'"'+(x[0]===v?' selected':'')+'>'+x[1]+'</option>').join('')+'</select>';
  openSheet('<h3 style="margin-bottom:14px">'+(i>=0?ufT('تعديل','Bearbeiten','Edit'):ufT('أضف جامعة','Hochschule hinzufügen','Add a university'))+'</h3><div class="stack">'+ufUniList()+
    f('uni',ufT('الجامعة','Hochschule','University'),inp('uni','Universität Leipzig','',a.uni))+f('prog',ufT('البرنامج / التخصص','Studiengang','Course of study'),inp('prog','Informatik','',a.prog))+
    f('lvl',ufT('المرحلة','Abschluss','Degree'),sel('lvl',[['ba',ufT('بكالوريوس','Bachelor','Bachelor')],['ma',ufT('ماستر','Master','Master')]],a.lvl))+f('sem',ufT('الفصل','Semester','Semester'),sel('sem',sems.map(s=>[s,ufSemN(s)]),a.sem))+
    f('via',ufT('طريقة التقديم','Bewerbung über','Apply through'),sel('via',UF_VIA.map(v=>[v[0],ufT(v[1],v[2],v[3])]),a.via))+f('dl',ufT('آخر موعد (من صفحة البرنامج)','Frist (von der Seite des Studiengangs)','Deadline (from the programme page)'),inp('dl','','date',a.dl))+
    f('st',ufT('الحالة','Status','Status'),sel('st',UF_ST.map(s=>[s[0],ufT(s[1],s[2],s[3])]),a.st))+f('link',ufT('رابط البرنامج (اختياري)','Link (freiwillig)','Link (optional)'),inp('link','https://…','url',a.link))+
    f('note',ufT('ملاحظات','Notizen','Notes'),'<textarea class="inp" id="ufa_note" dir="auto" style="min-height:70px" placeholder="'+esc(ufT('رقم الطلب، ورقة ناقصة، اسم الموظف…','Bewerbernummer, fehlendes Dokument …','Application number, missing paper …'))+'">'+esc(a.note||'')+'</textarea>')+
    '<button class="btn block" onclick="ufSaveApp('+i+')">'+ufT('احفظ','Speichern','Save')+'</button><button class="btn ghost block" onclick="closeSheet()">'+ufT('إلغاء','Abbrechen','Cancel')+'</button></div>');
}
function ufSaveApp(i){
  const v = id=>((document.getElementById('ufa_'+id)||{}).value||'').trim();
  if(!v('uni')){ toast(ufT('اكتب اسم الجامعة','Trag die Hochschule ein','Enter the university')); return; }
  let link = v('link'); if(link && !/^https?:\/\//i.test(link)) link = 'https://'+link;
  const o = { uni:v('uni'), prog:v('prog'), lvl:v('lvl'), sem:v('sem'), via:v('via'), dl:v('dl'), st:v('st'), link, note:v('note') };
  if(i>=0 && ufApps()[i].id) o.id = ufApps()[i].id;   // keeps the calendar entry the same after editing
  if(i>=0) ufApps()[i] = o; else ufApps().push(o);
  save(); closeSheet(); rerender(); toast(ufT('تم الحفظ','Gespeichert','Saved'));
}
function ufDel(i){ if(!confirm(ufT('حذف هذه الجامعة من القائمة؟','Diese Hochschule aus der Liste löschen?','Delete this university from the list?'))) return; ufApps().splice(i,1); save(); rerender(); }

/* ---------- deadline -> calendar (.ics file for iPhone / Outlook / Samsung, or Google Calendar link) ---------- */
ICONS.cal = ICONS.cal || '<rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3.5v4M16 3.5v4"/>';
function ufCalOk(a){ return !!a.dl && ufDays(a.dl)>=0 && a.st!=='no' && a.st!=='yes'; }
function ufCalData(a){
  const v = UF_VIA.find(x=>x[0]===a.via)||UF_VIA[1], day = a.dl.replace(/-/g,''), n = a.dl.split('-').map(Number), e = new Date(Date.UTC(n[0],n[1]-1,n[2]+1));
  const D = [a.prog, ufSemN(a.sem), ufT('التقديم عن طريق: ','Bewerbung über: ','Apply through: ')+ufT(v[1],v[2],v[3])];
  if(a.via==='ua') D.push(ufT('uni-assist تنصح بالإرسال قبل 8 أسابيع من الموعد.','uni-assist empfiehlt, 8 Wochen vor der Frist abzuschicken.','uni-assist recommends sending 8 weeks before the deadline.'));
  if(a.link) D.push(a.link);
  D.push(ufT('تأكد من الموعد في صفحة البرنامج.','Prüfe die Frist auf der Seite des Studiengangs.','Check the deadline on the programme page.'));
  return { t: ufT('آخر موعد للتقديم: ','Bewerbungsfrist: ','Application deadline: ')+a.uni, d: D.filter(Boolean).join('\n'), s: day, e: e.toISOString().slice(0,10).replace(/-/g,'') };
}
/* iCalendar lines may have at most 75 bytes: longer lines are folded (Arabic letters count as 2 bytes) */
function ufFold(l){ const enc = new TextEncoder(); let out = '', n = 0; for(const c of l){ const b = enc.encode(c).length; if(n+b>73){ out += '\r\n '; n = 1; } out += c; n += b; } return out; }
function ufIcs(list){
  const x = t=>String(t).replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n'), stamp = new Date().toISOString().replace(/[-:]|\.\d+/g,'');
  const al = (tr,t)=>['BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:'+tr,'DESCRIPTION:'+x(t),'END:VALARM'];
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Karriere Navigator//Uni//DE','CALSCALE:GREGORIAN','METHOD:PUBLISH'].concat(...list.map(a=>{ const c = ufCalData(a);
    return ['BEGIN:VEVENT','UID:kn-uni-'+a.id+'@karriere-navigator','DTSTAMP:'+stamp,'SEQUENCE:'+Math.floor(Date.now()/1000),'DTSTART;VALUE=DATE:'+c.s,'DTEND;VALUE=DATE:'+c.e,'SUMMARY:'+x(c.t),'DESCRIPTION:'+x(c.d),'TRANSP:TRANSPARENT'].concat(
      al('-P13DT15H',ufT('باقي أسبوعان — ','Noch 2 Wochen — ','2 weeks left — ')+c.t), al('-P1DT15H',ufT('باقي يومان — ','Noch 2 Tage — ','2 days left — ')+c.t), ['END:VEVENT']); }),['END:VCALENDAR']).map(ufFold).join('\r\n')+'\r\n';
}
function ufGcal(a){ const c = ufCalData(a); return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(c.t)+'&dates='+c.s+'/'+c.e+'&details='+encodeURIComponent(c.d); }
async function ufCalSave(i){
  const A = ufApps(), L = i<0 ? A.filter(ufCalOk) : [A[i]]; if(!L.length) return;
  L.forEach(a=>{ if(!a.id) a.id = Date.now().toString(36)+Math.random().toString(36).slice(2,7); }); save();
  const t = ufIcs(L); closeSheet();
  if(await saveFile((i<0?'Uni_Fristen':'Frist_'+safeName(L[0].uni,'Uni'))+'.ics', new Blob([t],{type:'text/calendar;charset=utf-8'}), t)) toast(ufT('افتح الملف ليُضاف الموعد إلى تقويمك','Öffne die Datei, dann steht die Frist im Kalender','Open the file to add the deadline to your calendar'));
}
function ufCal(i){
  const a = ufApps()[i]; if(!a || !a.dl) return;
  openSheet('<h3 style="margin-bottom:6px">'+ufT('احفظ الموعد في التقويم','Frist im Kalender speichern','Save the deadline to your calendar')+'</h3><p class="small muted" style="margin-bottom:14px"><span dir="auto">'+esc(a.uni)+'</span> · <span class="num" dir="ltr">'+esc(a.dl.split('-').reverse().join('.'))+'</span></p><div class="stack">'+
    '<button class="btn block" onclick="ufCalSave('+i+')">'+ic('cal',16)+' '+ufT('تقويم iPhone أو Outlook أو غيره','iPhone, Outlook und andere Kalender','iPhone, Outlook and other calendars')+'</button>'+
    '<p class="small muted">'+ufT('ينزل ملف صغير. افتحه واضغط «إضافة». فيه تذكير قبل أسبوعين وقبل يومين.','Es wird eine kleine Datei geladen. Öffne sie und tippe auf „Hinzufügen“. Erinnerung 2 Wochen und 2 Tage vorher.','A small file is downloaded. Open it and tap “Add”. Reminders 2 weeks and 2 days before.')+'</p>'+
    '<a class="btn soft block" href="'+esc(ufGcal(a))+'" target="_blank" rel="noopener noreferrer" onclick="setTimeout(closeSheet,300)">'+ic('ext',15)+' Google '+ufT('تقويم (Android)','Kalender (Android)','Calendar (Android)')+'</a>'+
    '<p class="small muted">'+ufT('يفتح تقويم Google والموعد جاهز. اضغط «حفظ»، واختر وقت التذكير بنفسك هناك.','Öffnet den Google Kalender mit fertigem Eintrag. Tippe auf „Speichern“ und stell die Erinnerung dort selbst ein.','Opens Google Calendar with the entry ready. Tap “Save” and set the reminder there yourself.')+'</p>'+
    '<p class="small muted">'+ufT('إذا غيّرت الموعد هنا لاحقًا، احفظه في التقويم مرة ثانية.','Änderst du die Frist hier später, speichere sie noch einmal im Kalender.','If you change the deadline here later, save it to your calendar again.')+'</p>'+
    '<button class="btn ghost block" onclick="closeSheet()">'+ufT('إلغاء','Abbrechen','Cancel')+'</button></div>');
}

/* ---------- page ---------- */
SCREENS.uniFile = function(){
  let h = pageHead(ufT('جهّز ملف الجامعة','Bewerbung für die Uni vorbereiten','Prepare your university application'), ufT('أوراقك، رسالة التحفيز، السيرة، ومواعيد الجامعات — في مكان واحد.','Unterlagen, Motivationsschreiben, Lebenslauf und Fristen an einem Ort.','Papers, motivation letter, CV and deadlines in one place.'), 'Bewerbung fürs Studium');
  h += '<div class="wrap"><div class="flowtop">'+flowBackBtn('goalBack()')+'</div></div>';
  const tabs = [['papers','list',ufT('الأوراق','Unterlagen','Papers')],['mot','mail',ufT('رسالة التحفيز','Motivationsschreiben','Motivation letter')],['cv','doc',ufT('السيرة','Lebenslauf','CV')],['track','cap',ufT('جامعاتي','Meine Hochschulen','My universities')]];
  h += '<div class="wrap" style="padding-bottom:6px"><div class="chiprow ausnav" role="tablist">'+tabs.map(t=>'<button class="chip'+(UFTAB===t[0]?' on':'')+'" role="tab" aria-selected="'+(UFTAB===t[0])+'" onclick="ufTab(\''+t[0]+'\')">'+ic(t[1],13)+' '+t[2]+(t[0]==='track'&&ufApps().length?' ('+ufApps().length+')':'')+'</button>').join('')+'</div></div>';
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">'+(UFTAB==='mot'?ufMot():UFTAB==='cv'?ufCv():UFTAB==='track'?ufTrack():ufPapers())+
    '<p class="small muted">'+ufT('المعلومات من uni-assist وDAAD وجامعات ألمانية، آخر فحص '+UF_DATE+'. كل جامعة لها شروطها: القائمة النهائية هي التي في صفحة البرنامج. ما تكتبه هنا محفوظ في متصفحك.','Quellen: uni-assist, DAAD und deutsche Hochschulen, geprüft am '+UF_DATE+'. Jede Hochschule hat eigene Regeln: Es gilt die Liste auf der Seite des Studiengangs. Deine Eingaben sind in deinem Browser gespeichert.','Sources: uni-assist, DAAD and German universities, checked on '+UF_DATE+'. Each university has its own rules: the list on the programme page counts. What you enter is saved in your browser.')+'</p></div>';
  return h;
};
if(typeof PLAIN!=='undefined') PLAIN.uniFile = ['جهّز ملف الجامعة','أوراق التقديم، رسالة التحفيز، السيرة، ومواعيد الجامعات.','جامعة أوراق رسالة تحفيز motivationsschreiben uni-assist unterlagen bewerbung studium master bachelor'];

/* the study goal opens this page instead of the job page */
(function(){
  const g = FLOW_GOALS.study;
  g.opts = g.opts.map(o=> (o[0]==='apply'||o[0]==='cv') ? ['uniFile','doc','جهّز ملف الجامعة','قائمة أوراقك، رسالة التحفيز، السيرة، ومواعيد الجامعات'] : o);
  const _apply = SCREENS.apply;
  SCREENS.apply = function(){ return (S.flow||{}).goal==='study' ? SCREENS.uniFile() : _apply.apply(this, arguments); };
  /* texts above that go through the normal dictionary */
  Object.assign(window.I18N_DE, { 'جهّز ملف الجامعة':'Uni-Bewerbung vorbereiten', 'قائمة أوراقك، رسالة التحفيز، السيرة، ومواعيد الجامعات':'Unterlagen, Motivationsschreiben, Lebenslauf und Fristen', 'أوراق التقديم، رسالة التحفيز، السيرة، ومواعيد الجامعات.':'Unterlagen, Motivationsschreiben, Lebenslauf und Fristen.',
    'الترجمة يجب أن تكون من مترجم محلّف. الترجمة العادية بدون ختم المترجم المحلّف لا تُقبل.':'Die Übersetzung muss von vereidigten Übersetzern sein. Einfache Übersetzungen werden nicht akzeptiert.' });
  Object.assign(window.I18N_EN, { 'جهّز ملف الجامعة':'Prepare your university application', 'قائمة أوراقك، رسالة التحفيز، السيرة، ومواعيد الجامعات':'Papers, motivation letter, CV and deadlines', 'أوراق التقديم، رسالة التحفيز، السيرة، ومواعيد الجامعات.':'Papers, motivation letter, CV and deadlines.',
    'الترجمة يجب أن تكون من مترجم محلّف. الترجمة العادية بدون ختم المترجم المحلّف لا تُقبل.':'The translation must be from a sworn translator. Ordinary translations are not accepted.' });
})();

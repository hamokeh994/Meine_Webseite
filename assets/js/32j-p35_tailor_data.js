/* ===== p35_tailor_data.js ===== */
/* بيانات أداة «سيرة ورسالة من إعلان»: وظائف ومهام جاهزة، أسئلة نعم/لا، وقاموس عربي ← ألماني.
   الألمانية هنا جمل شائعة في السير الذاتية؛ الشخص هو من يختار ما ينطبق عليه فقط. */

const TL_JOBS0 = [
  { id:'lager', ar:'عامل مستودع', de:'Lagerhelfer', tasks:[
    ['استلام البضائع وفحصها','Wareneingang prüfen'], ['تجهيز الطلبات','Kommissionierung von Waren'], ['تغليف البضائع','Verpackung von Waren'],
    ['تحميل وتفريغ الشاحنات','Be- und Entladen von LKW'], ['قيادة رافعة شوكية','Bedienung von Gabelstaplern'], ['جرد المخزون','Durchführung von Inventuren'],
    ['ترتيب البضائع على الرفوف','Einlagern und Sortieren von Waren']], skills:[['رخصة رافعة شوكية','Staplerschein'],['العمل ضمن فريق','Teamfähigkeit']] },
  { id:'fahrer', ar:'سائق / توصيل', de:'Kraftfahrer', tasks:[
    ['توصيل البضائع للعملاء','Auslieferung von Waren an Kunden'], ['تخطيط المسارات','Planung von Fahrtrouten'], ['تحميل وتأمين الحمولة','Be- und Entladen und Ladungssicherung'],
    ['فحص المركبة يوميًا','Tägliche Kontrolle des Fahrzeugs'], ['تسليم المستندات والفواتير','Übergabe von Lieferscheinen und Dokumenten']], skills:[['رخصة قيادة','Führerschein Klasse B'],['الالتزام بالمواعيد','Pünktlichkeit']] },
  { id:'kueche', ar:'مساعد مطبخ / طباخ', de:'Küchenhilfe', tasks:[
    ['تحضير الخضار واللحوم','Vorbereitung von Gemüse, Fleisch und Beilagen'], ['طبخ الوجبات','Zubereitung von Speisen'], ['الالتزام بقواعد النظافة','Einhaltung der Hygienevorschriften'],
    ['تنظيف المطبخ والأدوات','Reinigung der Küche und der Arbeitsgeräte'], ['استلام البضائع وتخزينها','Annahme und Lagerung von Waren']], skills:[['شهادة النظافة الغذائية','Belehrung nach Infektionsschutzgesetz'],['العمل تحت الضغط','Belastbarkeit']] },
  { id:'reinigung', ar:'عامل تنظيف', de:'Reinigungskraft', tasks:[
    ['تنظيف المكاتب والغرف','Reinigung von Büros und Räumen'], ['تنظيف دورات المياه','Reinigung von Sanitäranlagen'], ['تشغيل آلات التنظيف','Bedienung von Reinigungsmaschinen'],
    ['إخراج النفايات وفرزها','Entsorgung und Trennung von Abfällen'], ['تعبئة مواد التنظيف','Auffüllen von Reinigungsmitteln']], skills:[['الدقة والاعتمادية','Zuverlässigkeit'],['الاستقلالية','Selbstständiges Arbeiten']] },
  { id:'verkauf', ar:'بائع', de:'Verkäufer', tasks:[
    ['خدمة الزبائن وتقديم النصح','Kundenberatung und Verkauf'], ['العمل على الصندوق','Kassieren und Bedienen der Kasse'], ['ترتيب وعرض البضائع','Warenpräsentation und Regalpflege'],
    ['استلام البضائع','Warenannahme und Preisauszeichnung'], ['التعامل مع الشكاوى','Bearbeitung von Reklamationen']], skills:[['التعامل مع الزبائن','Kundenorientierung'],['الصندوق','Kassenerfahrung']] },
  { id:'bau', ar:'عامل بناء', de:'Bauhelfer', tasks:[
    ['مساعدة في أعمال البناء','Unterstützung bei Bauarbeiten'], ['خلط الإسمنت والملاط','Mischen von Mörtel und Beton'], ['تجهيز الموقع وتنظيفه','Vorbereitung und Reinigung der Baustelle'],
    ['نقل المواد','Transport von Baumaterialien'], ['أعمال الدهان','Streicharbeiten'], ['تركيب بلاط','Verlegen von Fliesen']], skills:[['القوة البدنية','Körperliche Belastbarkeit'],['العمل ضمن فريق','Teamfähigkeit']] },
  { id:'pflege', ar:'مساعد تمريض', de:'Pflegehelfer', tasks:[
    ['مساعدة المرضى في الحياة اليومية','Unterstützung bei der Grundpflege'], ['مساعدة في الأكل والحركة','Hilfe bei Mahlzeiten und Mobilität'], ['قياس العلامات الحيوية','Messen von Vitalwerten'],
    ['توثيق الرعاية','Dokumentation der Pflege'], ['رعاية كبار السن','Betreuung älterer Menschen']], skills:[['التعاطف والصبر','Einfühlungsvermögen'],['الإسعافات الأولية','Erste-Hilfe-Kenntnisse']] },
  { id:'service', ar:'نادل / خدمة مطعم', de:'Servicekraft', tasks:[
    ['استقبال الضيوف','Empfang und Betreuung von Gästen'], ['أخذ الطلبات وتقديم الطعام','Aufnahme von Bestellungen und Servieren von Speisen'], ['العمل على الصندوق','Kassieren'],
    ['تجهيز الطاولات','Eindecken und Abräumen von Tischen'], ['تحضير المشروبات','Zubereitung von Getränken']], skills:[['التعامل مع الزبائن','Kundenorientierung'],['المرونة في الدوام','Flexibilität bei Arbeitszeiten']] },
  { id:'elektro', ar:'كهربائي', de:'Elektriker', tasks:[
    ['تمديد الكابلات','Verlegen von Kabeln und Leitungen'], ['تركيب مفاتيح وأضواء','Installation von Schaltern, Steckdosen und Leuchten'], ['فحص وصيانة التمديدات','Prüfung und Wartung von elektrischen Anlagen'],
    ['قراءة المخططات الكهربائية','Lesen von Schaltplänen'], ['تحديد الأعطال وإصلاحها','Fehlersuche und Reparatur']], skills:[['السلامة الكهربائية','Kenntnisse der Elektrosicherheit']] },
  { id:'kfz', ar:'ميكانيكي سيارات', de:'KFZ-Mechaniker', tasks:[
    ['فحص المركبات وتشخيص الأعطال','Fahrzeugdiagnose und Fehlersuche'], ['تغيير الزيت والإطارات','Öl- und Reifenwechsel'], ['إصلاح الفرامل والمحرك','Reparatur von Bremsen und Motoren'],
    ['صيانة دورية','Durchführung von Wartungsarbeiten'], ['استخدام أجهزة التشخيص','Arbeit mit Diagnosegeräten']], skills:[['الدقة','Sorgfältige Arbeitsweise']] },
  { id:'buero', ar:'موظف مكتب', de:'Bürokraft', tasks:[
    ['الرد على الهاتف والبريد','Telefon- und E-Mail-Korrespondenz'], ['إدخال البيانات','Dateneingabe und Datenpflege'], ['إدارة المواعيد','Terminplanung und Terminkoordination'],
    ['إعداد الفواتير','Erstellen von Rechnungen'], ['الأرشفة وتنظيم الملفات','Ablage und Archivierung von Dokumenten']], skills:[['برامج أوفيس','MS Office'],['التنظيم','Organisationsfähigkeit']] }
];

const TL_CAT0 = { lager:'لوجستيك ونقل', fahrer:'لوجستيك ونقل', kueche:'مطاعم وضيافة', reinigung:'خدمات وجمال', verkauf:'تجارة وبيع', bau:'بناء وحرف', pflege:'صحة ورعاية', service:'مطاعم وضيافة', elektro:'بناء وحرف', kfz:'بناء وحرف', buero:'مكاتب وإدارة' };
TL_JOBS0.forEach(j=>{ j.cat = TL_CAT0[j.id]; });
const TL_JOBS = TL_JOBS0.concat(typeof TL_JOBS_X!=='undefined' ? TL_JOBS_X : []);
const TL_CATS = TL_JOBS.map(j=>j.cat).filter((c,i,a)=>a.indexOf(c)===i);

/* أسئلة سريعة: «نعم» تضيف المهارة للسيرة والجملة للرسالة */
const TL_QA = [
  { id:'fs',   ar:'عندي رخصة قيادة (B)',            skill:'Führerschein Klasse B',            line:'Ich besitze den Führerschein Klasse B.' },
  { id:'auto', ar:'عندي سيارة خاصة',                 skill:'',                                 line:'Ich verfüge über ein eigenes Fahrzeug.' },
  { id:'stap', ar:'عندي رخصة رافعة شوكية',          skill:'Staplerschein',                    line:'Ich besitze einen Staplerschein.' },
  { id:'eh',   ar:'عندي شهادة إسعافات أولية',       skill:'Erste-Hilfe-Kurs',                 line:'' },
  { id:'ms',   ar:'أجيد برامج أوفيس (Word/Excel)',   skill:'MS Office',                        line:'' },
  { id:'schi', ar:'أقبل العمل بنظام الورديات',      skill:'Schichtbereitschaft',              line:'Ich bin zur Schichtarbeit bereit.' },
  { id:'wo',   ar:'أقبل العمل في عطلة نهاية الأسبوع', skill:'',                               line:'Wochenendarbeit ist für mich kein Problem.' },
  { id:'team', ar:'أحب العمل ضمن فريق',             skill:'Teamfähigkeit',                    line:'' },
  { id:'zuv',  ar:'ملتزم بالمواعيد ويُعتمد عليّ',   skill:'Zuverlässigkeit',                  line:'' },
  { id:'lern', ar:'أتعلم بسرعة',                     skill:'Lernbereitschaft',                 line:'' },
  { id:'sofort', ar:'أستطيع البدء فورًا',            skill:'',                                 line:'Ich stehe Ihnen ab sofort zur Verfügung.' },
  { id:'voll', ar:'أبحث عن دوام كامل',               skill:'',                                 line:'Ich suche eine Vollzeitstelle.' },
  { id:'aus',  ar:'أرغب بتدريب مهني (Ausbildung)',   skill:'',                                 line:'Ich möchte mich beruflich weiterentwickeln und freue mich über Weiterbildungsmöglichkeiten.' }
];

/* قاموس عربي ← ألماني. يُبحث عن أطول عبارة تطابق السطر. غير المترجَم يبقى ويُنبَّه عليه. */
const TL_DICT = (function(){
  const d = {
    'عامل مستودع':'Lagerhelfer','مستودع':'Lager','سائق':'Fahrer','طباخ':'Koch','مساعد مطبخ':'Küchenhilfe','عامل تنظيف':'Reinigungskraft',
    'بائع':'Verkäufer','عامل بناء':'Bauhelfer','مساعد تمريض':'Pflegehelfer','نادل':'Kellner','كهربائي':'Elektriker','ميكانيكي':'Mechaniker',
    'ميكانيكي سيارات':'KFZ-Mechaniker','موظف مكتب':'Bürokraft','نجار':'Tischler','حداد':'Schlosser','لحام':'Schweißer','دهان':'Maler','سباك':'Installateur',
    'حلاق':'Friseur','خياط':'Schneider','محاسب':'Buchhalter','مهندس':'Ingenieur','معلم':'Lehrer','ممرض':'Krankenpfleger','طبيب':'Arzt','صيدلاني':'Apotheker',
    'خدمة العملاء':'Kundenservice','العمل ضمن فريق':'Teamfähigkeit','العمل في فريق':'Teamfähigkeit','العمل الجماعي':'Teamfähigkeit','الالتزام بالمواعيد':'Pünktlichkeit',
    'الاعتمادية':'Zuverlässigkeit','الموثوقية':'Zuverlässigkeit','المرونة':'Flexibilität','تحمل الضغط':'Belastbarkeit','العمل تحت الضغط':'Belastbarkeit',
    'التواصل':'Kommunikationsfähigkeit','مهارات التواصل':'Kommunikationsfähigkeit','التنظيم':'Organisationsfähigkeit','الدقة':'Sorgfältige Arbeitsweise',
    'الاستقلالية':'Selbstständiges Arbeiten','التعلم السريع':'Lernbereitschaft','أتعلم بسرعة':'Lernbereitschaft','القوة البدنية':'Körperliche Belastbarkeit',
    'رخصة قيادة':'Führerschein Klasse B','رخصة سيارة':'Führerschein Klasse B','رخصة رافعة شوكية':'Staplerschein','رافعة شوكية':'Gabelstapler',
    'أوفيس':'MS Office','وورد':'Word','إكسل':'Excel','اكسل':'Excel','كمبيوتر':'Computerkenntnisse','إسعافات أولية':'Erste-Hilfe-Kurs',
    'نظافة':'Hygiene','تنظيف':'Reinigung','تحميل':'Beladen','تفريغ':'Entladen','تغليف':'Verpackung','جرد':'Inventur','كاشير':'Kassenerfahrung','صندوق':'Kasse',
    'تركيب بلاط':'Verlegen von Fliesen','دهان جدران':'Streicharbeiten','أعمال دهان':'Streicharbeiten','أعمال بناء':'Bauarbeiten','لحام معادن':'Schweißarbeiten',
    'رعاية كبار السن':'Betreuung älterer Menschen','خدمة الزبائن':'Kundenberatung und Verkauf','تحضير الطعام':'Zubereitung von Speisen','طبخ':'Zubereitung von Speisen'
  };
  TL_QA.forEach(q=>{ d[q.ar] = q.line || q.skill; });
  d['أستطيع البدء فورًا'] = 'Ich stehe Ihnen ab sofort zur Verfügung.'; d['أستطيع البدء فورا'] = d['أستطيع البدء فورًا'];
  TL_JOBS.forEach(j=>{ d[j.ar] = j.de; j.tasks.concat(j.skills).forEach(p=>{ d[p[0]] = p[1]; }); });
  return d;
})();
const TL_LANG = { 'عربي':'Arabisch','العربية':'Arabisch','عربية':'Arabisch','ألماني':'Deutsch','ألمانية':'Deutsch','الألمانية':'Deutsch','إنجليزي':'Englisch','إنجليزية':'Englisch','الإنجليزية':'Englisch',
  'انجليزي':'Englisch','انجليزية':'Englisch','تركي':'Türkisch','تركية':'Türkisch','كردي':'Kurdisch','كردية':'Kurdisch','فرنسي':'Französisch','فرنسية':'Französisch',
  'لغة أم':'Muttersprache','اللغة الأم':'Muttersprache','لغة الأم':'Muttersprache','طلاقة':'fließend','بطلاقة':'fließend','جيد':'gute Kenntnisse','متوسط':'Grundkenntnisse','مبتدئ':'Grundkenntnisse' };

/* يترجم سطرًا عربيًا؛ يعيد null إن لم يعرفه. السطر غير العربي يُعاد كما هو. */
function tlTr(line){
  const t = line.trim();
  if(!/[؀-ۿ]/.test(t)) return t;
  const keys = Object.keys(TL_DICT).sort((a,b)=>b.length-a.length);
  if(TL_DICT[t]) return TL_DICT[t];
  const k = keys.find(x=>t.indexOf(x)>=0 && x.length>=t.length*0.6);
  return k ? TL_DICT[k] : null;
}
/* لغات: «عربي – لغة أم» ← «Arabisch – Muttersprache» (مع إبقاء A1–C2) */
function tlTrLang(line){
  if(!/[؀-ۿ]/.test(line)) return line.trim();
  let out = line, keys = Object.keys(TL_LANG).sort((a,b)=>b.length-a.length);
  keys.forEach(k=>{ out = out.split(k).join(TL_LANG[k]); });
  return /[؀-ۿ]/.test(out) ? null : out.replace(/\s*[-–]\s*/,' – ').trim();
}

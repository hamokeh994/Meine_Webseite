/* ===== p27_impressum.js ===== */
/* ================= Impressum + Datenschutzerklärung =================
   شاشتان قانونيتان مطلوبتان في ألمانيا:
   - impressum   : بيانات الناشر حسب § 5 DDG و § 18 Abs. 2 MStV
   - datenschutz : إعلان حماية البيانات حسب اللائحة الأوروبية (DSGVO)
   المشروع خاص وغير تجاري. الاستضافة على GitHub Pages. الخطوط مستضافة محليًا.
*/

const IMPRINT = {
  name:    'Hekmat Alroh',
  street:  'Öjendorfer Damm 20',
  city:    '22043 Hamburg',
  country: 'Deutschland',
  email:   'Hamokeh94@gmail.com',
  phone:   '0157 86390546',
  phoneIntl: '+49 157 86390546',
  updated: 'September 2026'
};

/* ================= شاشة: Impressum ================= */
SCREENS.impressum = function(){
  const I = IMPRINT;
  let h = pageHead(
    'Impressum <span class="muted" style="font-size:.62em">· بيانات الناشر</span>',
    'البيانات الإلزامية لمزوّد هذا الموقع حسب § 5 DDG (قانون الخدمات الرقمية الألماني) و § 18 Abs. 2 MStV.',
    'Recht'
  );
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';

  h += '<div class="note info">'+ic('info',18)+'<div>هذا الموقع مشروع <b>شخصي غير تجاري</b> لأغراض المعلومات والتعلّم. لا يوجد سجل تجاري ولا رقم ضريبة قيمة مضافة.</div></div>';

  h += '<div class="card pad-lg"><h3>Angaben gemäß § 5 DDG · بيانات المزوّد</h3>'+
    '<p class="de" style="margin-top:12px; line-height:2">'+
      I.name+'<br>'+
      I.street+'<br>'+
      I.city+'<br>'+
      I.country+
    '</p></div>';

  h += '<div class="card pad-lg"><h3>Kontakt · التواصل</h3>'+
    '<p class="de" style="margin-top:12px; line-height:2">'+
      'Telefon: <a href="tel:'+I.phoneIntl.replace(/\s/g,'')+'">'+I.phone+'</a><br>'+
      'E-Mail: <a href="mailto:'+I.email+'">'+I.email+'</a>'+
    '</p>'+
    '<p class="small muted" style="margin-top:10px; line-height:1.9">أسرع وسيلة تواصل إلكترونية هي البريد الإلكتروني أعلاه.</p></div>';

  h += '<div class="card pad-lg"><h3>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV<br><span class="small muted">المسؤول عن المحتوى</span></h3>'+
    '<p class="de" style="margin-top:12px; line-height:2">'+
      I.name+'<br>'+I.street+'<br>'+I.city+
    '</p></div>';

  h += '<div class="card pad-lg"><h3>Verbraucherstreitbeilegung · تسوية المنازعات</h3>'+
    '<p class="de small" style="margin-top:10px; line-height:1.9">Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>'+
    '<p class="small" style="margin-top:12px; line-height:1.9">لسنا ملزمين ولا مستعدين للمشاركة في إجراءات تسوية النزاعات أمام هيئة تحكيم استهلاكية.</p></div>';

  h += '<div class="card pad-lg"><h3>Haftung für Inhalte · المسؤولية عن المحتوى</h3>'+
    '<p class="de small" style="margin-top:10px; line-height:1.9">Die Inhalte dieses Angebots wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte kann jedoch keine Gewähr übernommen werden. Als Diensteanbieter bin ich für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich; nach §§ 7 ff. DDG bin ich jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen.</p>'+
    '<p class="small" style="margin-top:12px; line-height:1.9">أُعِدّ المحتوى بعناية، لكن لا ضمان لصحته أو اكتماله أو حداثته. تفاصيل إخلاء المسؤولية الكاملة في قسم «حقوق النشر والاستخدام».</p>'+
    '<div class="row" style="margin-top:14px"><button class="btn soft sm" onclick="go(\'legal\')">إلى إخلاء المسؤولية الكامل</button></div></div>';

  h += '<div class="card pad-lg"><h3>Haftung für Links · المسؤولية عن الروابط</h3>'+
    '<p class="de small" style="margin-top:10px; line-height:1.9">Dieses Angebot enthält Links zu externen Websites Dritter (u. a. offizielle Stellen). Auf deren Inhalte habe ich keinen Einfluss und übernehme dafür keine Gewähr. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter verantwortlich. Bei Bekanntwerden von Rechtsverletzungen werden solche Links umgehend entfernt.</p>'+
    '<p class="small" style="margin-top:12px; line-height:1.9">يحتوي الموقع على روابط لمواقع خارجية (جهات رسمية وغيرها) لا نتحكم في محتواها، والمسؤولية عنها تقع على مزوّديها.</p></div>';

  h += '<div class="card pad-lg"><h3>Urheberrecht · حقوق النشر</h3>'+
    '<p class="de small" style="margin-top:10px; line-height:1.9">Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Beiträge Dritter sind als solche gekennzeichnet. Genannte Marken- und Institutionsnamen sind Eigentum ihrer jeweiligen Inhaber und werden nur zur Referenz genannt.</p></div>';

  h += '<p class="small muted" style="margin-top:6px">Stand · تاريخ التحديث: '+I.updated+'</p>';

  h += '</div>';
  return h;
};

/* ================= شاشة: Datenschutzerklärung ================= */
SCREENS.datenschutz = function(){
  const I = IMPRINT;
  let h = pageHead(
    'Datenschutzerklärung <span class="muted" style="font-size:.62em">· حماية البيانات</span>',
    'كيف يعالج هذا الموقع البيانات الشخصية حسب اللائحة الأوروبية العامة لحماية البيانات (DSGVO).',
    'Recht'
  );
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';

  h += '<div class="note info">'+ic('shield',18)+'<div><b>باختصار:</b> لا نستخدم كوكيز، ولا أدوات تحليل أو تتبّع، ولا نماذج تواصل. كل ما تُدخله (الملف، الإجابات، السيرة الذاتية) يبقى <b>داخل متصفحك فقط</b> ولا يُرسَل إلى أي خادم. الخطوط مُستضافة على نفس الموقع، فلا اتصال بخوادم Google.</div></div>';

  h += '<div class="card pad-lg"><h3>1 · Verantwortlicher · المسؤول عن المعالجة</h3>'+
    '<p class="de" style="margin-top:12px; line-height:2">'+
      I.name+'<br>'+I.street+'<br>'+I.city+'<br>'+I.country+'<br>'+
      'E-Mail: <a href="mailto:'+I.email+'">'+I.email+'</a><br>'+
      'Telefon: <a href="tel:'+I.phoneIntl.replace(/\s/g,'')+'">'+I.phone+'</a>'+
    '</p>'+
    '<p class="small muted" style="margin-top:10px; line-height:1.9">هذا مشروع خاص غير تجاري، ولا يوجد التزام قانوني بتعيين مسؤول حماية بيانات (Datenschutzbeauftragter).</p></div>';

  h += '<div class="card pad-lg"><h3>2 · Hosting auf GitHub Pages · الاستضافة</h3>'+
    '<p class="de small" style="margin-top:10px; line-height:1.9">Diese Website wird bei GitHub Pages gehostet, einem Dienst der GitHub Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. Beim Aufruf der Seiten erhebt GitHub in Server-Logfiles automatisch Zugriffsdaten, darunter die IP-Adresse des anfragenden Geräts, Datum und Uhrzeit des Zugriffs, die aufgerufene Datei sowie Browser- und Betriebssystem-Informationen. Dies ist technisch erforderlich, um die Website auszuliefern und ihre Sicherheit und Stabilität zu gewährleisten.</p>'+
    '<p class="de small" style="margin-top:10px; line-height:1.9">Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer sicheren und zuverlässigen Bereitstellung des Angebots). Eine Übermittlung in die USA findet statt; GitHub bzw. der Mutterkonzern Microsoft ist unter dem EU-US Data Privacy Framework zertifiziert, ergänzend gelten die Standardvertragsklauseln der EU-Kommission. Einzelheiten: GitHub Privacy Statement (docs.github.com).</p>'+
    '<p class="small" style="margin-top:12px; line-height:1.9">الموقع مستضاف لدى GitHub Pages (شركة GitHub في الولايات المتحدة). عند فتح الصفحة يسجّل الخادم تلقائيًا بيانات وصول (منها عنوان IP والوقت ونوع المتصفح) لأغراض تشغيل الموقع وأمنه فقط. الأساس القانوني: المصلحة المشروعة (المادة 6/1/و). تنطبق ضمانات النقل إلى الولايات المتحدة (Data Privacy Framework والبنود التعاقدية النموذجية).</p></div>';

  h += '<div class="card pad-lg"><h3>3 · Schriftarten (Web Fonts) · الخطوط</h3>'+
    '<p class="de small" style="margin-top:10px; line-height:1.9">Zur einheitlichen Darstellung verwendet diese Website die Schriftarten „Cairo" und „JetBrains Mono". Die Schrift-Dateien sind lokal auf dem Server dieser Website gespeichert und werden ausschließlich von dort geladen. Es wird dabei keine Verbindung zu Servern von Google oder anderen Dritten aufgebaut; es werden keine Daten an Dritte übertragen.</p>'+
    '<p class="small" style="margin-top:12px; line-height:1.9">الخطوط محفوظة على نفس خادم الموقع وتُحمَّل منه مباشرة — لا اتصال بخوادم Google ولا إرسال لأي بيانات.</p></div>';

  h += '<div class="card pad-lg"><h3>4 · Lokale Speicherung im Browser (localStorage)<br><span class="small muted">التخزين المحلي في المتصفح</span></h3>'+
    '<p class="de small" style="margin-top:10px; line-height:1.9">Die Anwendung speichert deine Eingaben – etwa dein Profil, deine Antworten im Fragebogen, deinen Lebenslauf, dein Anschreiben, Notizen und die Fortschritts-/Ansichts-Einstellungen – im lokalen Speicher (localStorage) deines Browsers. Diese Daten verbleiben ausschließlich auf deinem Gerät, werden nicht an mich oder an Dritte übertragen und dienen allein dazu, dass deine Eingaben beim nächsten Besuch erhalten bleiben. Es werden keine Cookies gesetzt.</p>'+
    '<p class="de small" style="margin-top:10px; line-height:1.9">Die Speicherung ist für die von dir aktiv genutzten Funktionen unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG); die Verarbeitung stützt sich auf Art. 6 Abs. 1 lit. b und lit. f DSGVO. Du kannst diese Daten jederzeit löschen: über die Zurücksetzen-Funktion in der Anwendung oder indem du die Websitedaten in den Einstellungen deines Browsers entfernst.</p>'+
    '<p class="small" style="margin-top:12px; line-height:1.9">يحفظ التطبيق بياناتك (الملف، الإجابات، السيرة الذاتية، الملاحظات، الإعدادات) في مساحة التخزين المحلية للمتصفح على جهازك فقط. لا تُرسَل إلى أي جهة، وليست كوكيز. يمكنك حذفها في أي وقت من خلال زر إعادة الضبط داخل التطبيق أو بمسح بيانات الموقع من إعدادات المتصفح.</p></div>';

  h += '<div class="card pad-lg"><h3>5 · Keine weiteren Verarbeitungen · ما لا نفعله</h3>'+
    '<ul class="ticks" style="margin-top:10px">'+
      '<li>لا نستخدم أدوات تحليل أو إحصاء (مثل Google Analytics).</li>'+
      '<li>لا يوجد تتبّع، ولا ملفات تعريف إعلانية، ولا إضافات لوسائل التواصل الاجتماعي.</li>'+
      '<li>لا يوجد نموذج تواصل ولا تسجيل حساب على الموقع؛ التواصل يتم عبر البريد الإلكتروني الذي تختاره أنت.</li>'+
      '<li>لا نُنشئ ملفات تعريف للمستخدمين ولا نتخذ قرارات آلية.</li>'+
    '</ul>'+
    '<p class="de small" style="margin-top:12px; line-height:1.9">Wenn du mich per E-Mail kontaktierst, werden deine Angaben zur Bearbeitung der Anfrage bei meinem E-Mail-Anbieter verarbeitet (Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO) und gelöscht, sobald sie nicht mehr benötigt werden.</p></div>';

  h += '<div class="card pad-lg"><h3>6 · Externe Links · الروابط الخارجية</h3>'+
    '<p class="de small" style="margin-top:10px; line-height:1.9">Beim Anklicken von Links zu externen Seiten (z. B. Bundesagentur für Arbeit, IHK, HWK, Jobbörsen) gelten die Datenschutzbestimmungen der jeweiligen Anbieter. Auf deren Datenverarbeitung habe ich keinen Einfluss.</p>'+
    '<p class="small" style="margin-top:12px; line-height:1.9">عند فتح رابط خارجي تنطبق سياسة الخصوصية الخاصة بذلك الموقع.</p></div>';

  h += '<div class="card pad-lg"><h3>7 · Deine Rechte · حقوقك</h3>'+
    '<p class="de small" style="margin-top:10px; line-height:1.9">Dir stehen nach der DSGVO folgende Rechte zu: Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) sowie Widerspruch gegen die Verarbeitung (Art. 21). Eine erteilte Einwilligung kannst du jederzeit mit Wirkung für die Zukunft widerrufen (Art. 7 Abs. 3).</p>'+
    '<p class="small" style="margin-top:12px; line-height:1.9">لك الحق في: الاطلاع، والتصحيح، والحذف، وتقييد المعالجة، ونقل البيانات، والاعتراض على المعالجة، وسحب أي موافقة في أي وقت. للتواصل بشأن هذه الحقوق استخدم البريد الإلكتروني في القسم 1.</p></div>';

  h += '<div class="card pad-lg"><h3>8 · Beschwerderecht · حق تقديم شكوى</h3>'+
    '<p class="de small" style="margin-top:10px; line-height:1.9">Du hast das Recht, dich bei einer Datenschutz-Aufsichtsbehörde zu beschweren. Für den Verantwortlichen zuständig ist:</p>'+
    '<p class="de small" style="margin-top:10px; line-height:2">Der Hamburgische Beauftragte für Datenschutz und Informationsfreiheit<br>Ludwig-Erhard-Straße 22, 20459 Hamburg<br><a href="https://datenschutz-hamburg.de" target="_blank" rel="noopener noreferrer">datenschutz-hamburg.de</a></p>'+
    '<p class="small" style="margin-top:12px; line-height:1.9">يمكنك تقديم شكوى إلى هيئة الرقابة على حماية البيانات، والهيئة المختصة هي مفوض حماية البيانات في هامبورغ (العنوان أعلاه).</p></div>';

  h += '<div class="card pad-lg"><h3>9 · Änderungen · تعديلات هذا الإعلان</h3>'+
    '<p class="small muted" style="margin-top:8px; line-height:1.9">قد يُحدَّث هذا الإعلان عند تغيّر الموقع أو المتطلبات القانونية. النسخة السارية هي المنشورة هنا.</p>'+
    '<p class="small muted" style="margin-top:8px">Stand · تاريخ التحديث: '+I.updated+'</p></div>';

  h += '</div>';
  return h;
};

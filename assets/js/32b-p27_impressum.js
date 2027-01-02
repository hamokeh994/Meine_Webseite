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
  /* أدخل هنا بند ضريبة المبيعات إن وُجد، مثل: «Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.» أو رقم USt-IdNr. */
  vatNote: '',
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

  h += KN_PAY
    ? '<div class="note info">'+ic('info',18)+'<div>يقدّم هذا الموقع معلومات مجانية واشتراكًا مدفوعًا اختياريًا (Pro). الدفع والفوترة عبر Lemon Squeezy.</div></div>'+
      (I.vatNote ? '<div class="card pad-lg"><h3>Umsatzsteuer · ضريبة المبيعات</h3><p class="de small" style="margin-top:10px; line-height:1.9">'+esc(I.vatNote)+'</p></div>' : '')
    : '<div class="note info">'+ic('info',18)+'<div>هذا الموقع مشروع <b>شخصي غير تجاري</b> لأغراض المعلومات والتعلّم. لا يوجد سجل تجاري ولا رقم ضريبة قيمة مضافة.</div></div>';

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

  h += '<div class="note info">'+ic('shield',18)+'<div><b>باختصار:</b> لا نستخدم كوكيز، ولا أدوات تحليل أو تتبّع. '+
    (ACC_ON ? 'بدون حساب: كل ما تُدخله يبقى <b>داخل متصفحك فقط</b>. إن أنشأت حسابًا اختياريًا تُحفظ نسخة من بياناتك لدى مزوّد الاستضافة السحابية Supabase (البند 4أ). ' : 'كل ما تُدخله (الملف، الإجابات، السيرة الذاتية) يبقى <b>داخل متصفحك فقط</b> ولا يُرسَل إلى أي خادم. ')+
    'الخطوط مُستضافة على نفس الموقع، فلا اتصال بخوادم Google.</div></div>';

  h += '<div class="card pad-lg"><h3>1 · Verantwortlicher · المسؤول عن المعالجة</h3>'+
    '<p class="de" style="margin-top:12px; line-height:2">'+
      I.name+'<br>'+I.street+'<br>'+I.city+'<br>'+I.country+'<br>'+
      'E-Mail: <a href="mailto:'+I.email+'">'+I.email+'</a><br>'+
      'Telefon: <a href="tel:'+I.phoneIntl.replace(/\s/g,'')+'">'+I.phone+'</a>'+
    '</p>'+
    (KN_PAY ? '' : '<p class="small muted" style="margin-top:10px; line-height:1.9">هذا مشروع خاص غير تجاري، ولا يوجد التزام قانوني بتعيين مسؤول حماية بيانات (Datenschutzbeauftragter).</p>')+'</div>';

  h += '<div class="card pad-lg"><h3>2 · Hosting auf GitHub Pages · الاستضافة</h3>'+
    '<p class="de small" style="margin-top:10px; line-height:1.9">Diese Website wird bei GitHub Pages gehostet, einem Dienst der GitHub Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. Beim Aufruf der Seiten erhebt GitHub in Server-Logfiles automatisch Zugriffsdaten, darunter die IP-Adresse des anfragenden Geräts, Datum und Uhrzeit des Zugriffs, die aufgerufene Datei sowie Browser- und Betriebssystem-Informationen. Dies ist technisch erforderlich, um die Website auszuliefern und ihre Sicherheit und Stabilität zu gewährleisten.</p>'+
    '<p class="de small" style="margin-top:10px; line-height:1.9">Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer sicheren und zuverlässigen Bereitstellung des Angebots). Eine Übermittlung in die USA findet statt; GitHub bzw. der Mutterkonzern Microsoft ist unter dem EU-US Data Privacy Framework zertifiziert, ergänzend gelten die Standardvertragsklauseln der EU-Kommission. Einzelheiten: GitHub Privacy Statement (docs.github.com).</p>'+
    '<p class="small" style="margin-top:12px; line-height:1.9">الموقع مستضاف لدى GitHub Pages (شركة GitHub في الولايات المتحدة). عند فتح الصفحة يسجّل الخادم تلقائيًا بيانات وصول (منها عنوان IP والوقت ونوع المتصفح) لأغراض تشغيل الموقع وأمنه فقط. الأساس القانوني: المصلحة المشروعة (المادة 6/1/و). تنطبق ضمانات النقل إلى الولايات المتحدة (Data Privacy Framework والبنود التعاقدية النموذجية).</p></div>';

  h += '<div class="card pad-lg"><h3>3 · Schriftarten (Web Fonts) · الخطوط</h3>'+
    '<p class="de small" style="margin-top:10px; line-height:1.9">Zur einheitlichen Darstellung verwendet diese Website die Schriftarten „Cairo" und „JetBrains Mono". Die Schrift-Dateien sind lokal auf dem Server dieser Website gespeichert und werden ausschließlich von dort geladen. Es wird dabei keine Verbindung zu Servern von Google oder anderen Dritten aufgebaut; es werden keine Daten an Dritte übertragen.</p>'+
    '<p class="small" style="margin-top:12px; line-height:1.9">الخطوط محفوظة على نفس خادم الموقع وتُحمَّل منه مباشرة — لا اتصال بخوادم Google ولا إرسال لأي بيانات.</p></div>';

  h += '<div class="card pad-lg"><h3>4 · Lokale Speicherung im Browser (localStorage)<br><span class="small muted">التخزين المحلي في المتصفح</span></h3>'+
    '<p class="de small" style="margin-top:10px; line-height:1.9">Die Anwendung speichert deine Eingaben – etwa dein Profil, deine Antworten im Fragebogen, deinen Lebenslauf, dein Anschreiben, Notizen und die Fortschritts-/Ansichts-Einstellungen – im lokalen Speicher (localStorage) deines Browsers. Ohne Nutzerkonto verbleiben diese Daten ausschließlich auf deinem Gerät und werden nicht an mich oder an Dritte übertragen (mit Nutzerkonto: siehe 4a). Sie dienen allein dazu, dass deine Eingaben beim nächsten Besuch erhalten bleiben. Es werden keine Cookies gesetzt.</p>'+
    '<p class="de small" style="margin-top:10px; line-height:1.9">Die Speicherung ist für die von dir aktiv genutzten Funktionen unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG); die Verarbeitung stützt sich auf Art. 6 Abs. 1 lit. b und lit. f DSGVO. Du kannst diese Daten jederzeit löschen: über die Zurücksetzen-Funktion in der Anwendung oder indem du die Websitedaten in den Einstellungen deines Browsers entfernst.</p>'+
    '<p class="small" style="margin-top:12px; line-height:1.9">يحفظ التطبيق بياناتك (الملف، الإجابات، السيرة الذاتية، الملاحظات، الإعدادات) في مساحة التخزين المحلية للمتصفح على جهازك. بدون حساب لا تُرسَل إلى أي جهة (مع حساب: انظر 4أ)، وليست كوكيز. يمكنك حذفها في أي وقت من خلال زر إعادة الضبط داخل التطبيق أو بمسح بيانات الموقع من إعدادات المتصفح.</p></div>';

  if(ACC_ON){
    h += '<div class="card pad-lg"><h3>4a · Optionales Nutzerkonto · الحساب الاختياري</h3>'+
      '<p class="de small" style="margin-top:10px; line-height:1.9"><b>Zweck:</b> Wenn du dich freiwillig mit deiner E-Mail-Adresse anmeldest, speichern wir eine Kopie deiner Eingaben (Profil, Fragebogen-Antworten, Lebenslauf, Anschreiben, Notizen, Einstellungen), damit du sie auf mehreren Geräten nutzen kannst und bei einem Gerätewechsel nicht verlierst. Die Anmeldung erfolgt ohne Passwort über einen einmaligen Code bzw. Link, den wir an deine E-Mail-Adresse senden. Ein Bewerbungsfoto wird nicht im Konto gespeichert, sondern bleibt auf deinem Gerät.</p>'+
      '<p class="de small" style="margin-top:10px; line-height:1.9"><b>Verarbeitete Daten:</b> E-Mail-Adresse, technische Anmeldedaten (Zeitpunkt, Sitzungskennung) sowie der von dir gespeicherte Datenbestand. <b>Rechtsgrundlage:</b> Art. 6 Abs. 1 lit. b DSGVO (Bereitstellung des von dir gewählten Kontos); für das Speichern der Anmeldesitzung im Browser § 25 Abs. 2 Nr. 2 TDDDG.</p>'+
      '<p class="de small" style="margin-top:10px; line-height:1.9"><b>Auftragsverarbeiter:</b> Supabase, Inc. (Datenbank und Authentifizierung; Speicherort Frankfurt am Main) und Brevo (Versand der Anmelde-E-Mail; verarbeitet wird dafür deine E-Mail-Adresse). Mit den Anbietern bestehen Auftragsverarbeitungsverträge (Art. 28 DSGVO). Soweit eine Übermittlung in die USA nicht ausgeschlossen werden kann, stützt sie sich auf das EU-US Data Privacy Framework bzw. Standardvertragsklauseln.</p>'+
      '<p class="de small" style="margin-top:10px; line-height:1.9"><b>Speicherdauer und Löschung:</b> bis du die Daten löschst. In der Anwendung (Bereich „Mein Konto“) kannst du dein Konto mit allen dort gespeicherten Daten jederzeit selbst endgültig löschen.</p>'+
      '<p class="small" style="margin-top:12px; line-height:1.9">إن أنشأت حسابًا اختياريًا بالبريد الإلكتروني نحفظ نسخة من بياناتك لدى Supabase (الخادم في فرانكفورت) لمزامنتها بين أجهزتك. الدخول برمز نرسله إلى بريدك عبر خدمة Brevo، بلا كلمة سر. صورة السيرة الذاتية تبقى على جهازك. تستطيع حذف حسابك وكل بياناته بنفسك في أي وقت من صفحة «حسابي».</p></div>';
  }

  if(KN_PAY){
    h += '<div class="card pad-lg"><h3>4b · Zahlungsabwicklung (Pro) · الدفع</h3>'+
      '<p class="de small" style="margin-top:10px; line-height:1.9">Beim Kauf des optionalen Abonnements „Pro" wirst du auf die Bestellseite von Lemon Squeezy weitergeleitet. Lemon Squeezy tritt als Verkäufer (Merchant of Record) auf, verarbeitet Zahlungs- und Rechnungsdaten in eigener Verantwortung und stellt die Rechnung aus; es gilt dessen Datenschutzerklärung. Wir erhalten von Lemon Squeezy lediglich Statusinformationen zu deinem Abonnement (z. B. aktiv/gekündigt, Laufzeitende, Kunden- und Abonnement-Kennung) und speichern sie zusammen mit deinem Konto, um Pro-Funktionen freizuschalten (Art. 6 Abs. 1 lit. b DSGVO). Wir erhalten keine Zahlungsdaten wie Karten- oder Kontonummern.</p>'+
      '<p class="small" style="margin-top:12px; line-height:1.9">عند شراء اشتراك Pro يُحوَّل المستخدم إلى صفحة Lemon Squeezy التي تتولى الدفع والفوترة بمسؤوليتها وفق سياسة خصوصيتها. نستلم منها حالة الاشتراك فقط (فعّال/ملغى، تاريخ الانتهاء، معرّفات) ونحفظها مع حسابك لتفعيل Pro، ولا نستلم أي بيانات بطاقة أو حساب بنكي.</p></div>';
  }

  if(KN_AI){
    h += '<div class="card pad-lg"><h3>4c · KI-gestützte Bewerbungsunterlagen · الكتابة بالذكاء الاصطناعي</h3>'+
      '<p class="de small" style="margin-top:10px; line-height:1.9">Wenn du die optionale Funktion „Mit KI schreiben" nutzt und ausdrücklich zustimmst, senden wir den von dir eingefügten Text der Stellenanzeige sowie deine Angaben zu Berufserfahrung, Ausbildung, Kenntnissen und Sprachen (nicht: Name, Adresse, Telefonnummer, E-Mail-Adresse, Geburtsdatum) über eine Serverfunktion an einen KI-Dienstleister (Anthropic), der daraus einen Entwurf für Lebenslauf und Anschreiben erzeugt. Rechtsgrundlage: Einwilligung, Art. 6 Abs. 1 lit. a DSGVO; du kannst sie jederzeit widerrufen, indem du die Funktion nicht mehr nutzt. Der Anbieter verarbeitet die Daten in unserem Auftrag; eine Übermittlung in die USA kann stattfinden (Standardvertragsklauseln bzw. EU-US Data Privacy Framework). Wir speichern die erzeugten Entwürfe nur in deinem Browser bzw. in deinem Konto. Zur Missbrauchs- und Kostenkontrolle speichern wir die Anzahl deiner Anfragen pro Tag, nicht den Inhalt.</p>'+
      '<p class="small" style="margin-top:12px; line-height:1.9">عند استخدامك ميزة الكتابة بالذكاء الاصطناعي وموافقتك الصريحة، يُرسَل نص الإعلان وخبراتك وتعليمك ومهاراتك ولغاتك (دون اسمك وعنوانك وهاتفك وبريدك وتاريخ ميلادك) إلى مزوّد خدمة ذكاء اصطناعي لإنشاء مسودة. الأساس القانوني: موافقتك، ولا نخزّن المحتوى لدينا بل عدد الطلبات اليومي فقط. راجع المسودة دائمًا قبل الإرسال.</p></div>';
  }

  h += '<div class="card pad-lg"><h3>5 · Keine weiteren Verarbeitungen · ما لا نفعله</h3>'+
    '<ul class="ticks" style="margin-top:10px">'+
      '<li>لا نستخدم أدوات تحليل أو إحصاء (مثل Google Analytics).</li>'+
      '<li>لا يوجد تتبّع، ولا ملفات تعريف إعلانية، ولا إضافات لوسائل التواصل الاجتماعي.</li>'+
      (ACC_ON ? '<li>لا يوجد نموذج تواصل؛ التواصل يتم عبر البريد الإلكتروني الذي تختاره أنت. الحساب اختياري تمامًا.</li>' : '<li>لا يوجد نموذج تواصل ولا تسجيل حساب على الموقع؛ التواصل يتم عبر البريد الإلكتروني الذي تختاره أنت.</li>')+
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

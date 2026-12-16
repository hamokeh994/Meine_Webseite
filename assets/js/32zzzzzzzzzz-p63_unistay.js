/* ===== p63 · «الإقامة والأوراق للطلاب» — residence and papers for university students =====
   Goal «دراسة جامعية» only; the pages for work and Ausbildung stay as they are.
   Inside Germany: the text changes with the residence status. Outside: it changes with the admission you have.
   Every text is written directly in three languages: ufT(ar, de, en).
   Sources (read 2026-12-16): AufenthG §§ 2, 4a, 5, 6, 9, 10, 12a, 16b, 17, 18c, 20, 21, 24, 25, 51, 81, 82; AufenthV §§ 39, 41, 45, 46, 52;
   BAföG §§ 8, 61; SGB II § 7; SGB V §§ 5, 8; BMG § 17; StAG § 10; BMI notice BAnz AT 31.08.2026 B1 (amounts for 2027);
   Migrationsamt Bremen, Ausländerbehörde Karlsruhe, Hamburg, LEA Berlin (Bundesportal); Chancen NRW (Fiktionsbescheinigung);
   Auswärtiges Amt (Sperrkonto, Remonstration); Visastelle Beirut II (Merkblatt Studium, Jan. 2026); DAAD; BAMF; asyl.net;
   Deutsches Studierendenwerk (brochure May 2026); BayVGH 29.09.2025. ===== */
const US_G = 'https://www.gesetze-im-internet.de/', US_A = US_G+'aufenthg_2004/__';
const USL = {
  p16b:US_A+'16b.html', p17:US_A+'17.html', p20:US_A+'20.html', p81:US_A+'81.html', p82:US_A+'82.html', p12a:US_A+'12a.html', p18c:US_A+'18c.html', p9:US_A+'9.html', p21:US_A+'21.html',
  p51:US_A+'51.html', p10:US_A+'10.html', p4a:US_A+'4a.html', p5:US_A+'5.html',
  v39:US_G+'aufenthv/__39.html', v41:US_G+'aufenthv/__41.html', v45:US_G+'aufenthv/__45.html', v46:US_G+'aufenthv/__46.html', v52:US_G+'aufenthv/__52.html',
  b8:US_G+'baf_g/__8.html', b61:US_G+'baf_g/__61.html', sgb2:US_G+'sgb_2/__7.html', sgb5:US_G+'sgb_5/__5.html', sgb58:US_G+'sgb_5/__8.html', bmg:US_G+'bmg/__17.html', stag:US_G+'stag/__10.html',
  bmi:'https://bundesanzeiger.de/pub/publication/rcu95YOitFNtByLRPOj/content/rcu95YOitFNtByLRPOj/BAnz%20AT%2031.08.2026%20B1.pdf?inline=',
  bremen:'https://www.service.bremen.de/dienstleistungen/verlaengerung-der-aufenthaltserlaubnis-zum-studium-beantragen-211059',
  karls:'https://web1.karlsruhe.de/service/Buergerdienste/leistung.php?id=6004471',
  hamburg:'https://www.hamburg.de/service/info/111087838/n0/',
  berlin:'https://service.berlin.de/dienstleistung/305244/',
  nrw:'https://www.mkjfgfi.nrw/fiktionsbescheinigung',
  vgh:'https://www.gesetze-bayern.de/Content/Document/Y-300-Z-BECKRS-B-2025-N-27967',
  sperr:'https://www.auswaertiges-amt.de/en/sperrkonto-388600',
  remon:'https://www.auswaertiges-amt.de/de/newsroom/2724844-2724844',
  asylRem:'https://www.asyl.net/view/abschaffung-des-remonstrationsverfahrens-gegen-ablehnungen-von-visa',
  asylStud:'https://www.asyl.net/themen/bildung-und-arbeit/zugang-zu-bildung/studium',
  bamf:'https://www.bamf.de/EN/Themen/MigrationAufenthalt/ZuwandererDrittstaaten/Bildung/Studium/studium-node.html',
  navi:'https://bamf-navi.bamf.de/', bafDig:'https://www.bafoeg-digital.de',
  dsw:'https://www.studierendenwerke.de/fileadmin/user_upload/260506DSW_SFS-Frings-Kinder_de_final_WEB_UA.pdf'
};
var USVIEW = null;   // 'in' | 'out' — null: follow the answer from the home page
function usS(){ if(!S.uniStay) S.uniStay = {}; const u = S.uniStay; u.done = u.done||{}; return u; }
function usView(){ return USVIEW || flowLoc() || 'in'; }
function usSetView(v){ USVIEW = v; rerender(); }
function usSet(k,v){ usS()[k] = v; save(); rerender(); }
const usA = (u,t) => '<a class="linkbtn" href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+t+' '+ic('ext',11)+'</a>';
const usSrc = a => '<p class="small ussrc"><span class="muted">'+ufT('المصدر:','Quelle:','Source:')+'</span> '+a.map(x=>usA(x[0],'<span dir="ltr">'+x[1]+'</span>')).join(' ')+'</p>';
const usAcc = (id,t,html) => '<details class="acc" id="us_'+id+'"><summary>'+t+'</summary><div class="body">'+html+'</div></details>';
const usTab = rows => '<table class="dtable" style="margin-top:8px"><tbody>'+rows.map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>').join('')+'</tbody></table>';
const usP = t => '<p>'+t+'</p>';

/* ---------- inside: status ---------- */
function usStatus(){ return [
  ['stud', ufT('إقامة دراسة','Aufenthaltserlaubnis zum Studium','Study residence permit'), '§ 16b'],
  ['visa', ufT('وصلت حديثًا بتأشيرة دراسة','Neu hier mit Studienvisum','Just arrived with a study visa'), '§ 16b'],
  ['appl', ufT('إقامة للتقديم على الدراسة','Aufenthalt zur Studienbewerbung','Permit to apply for studies'), '§ 17'],
  ['prot', ufT('لجوء أو حماية (أيضًا أوكرانيا)','Flucht / Schutz (auch Ukraine)','Refugee / protection (also Ukraine)'), '§§ 23, 24, 25'],
  ['othr', ufT('إقامة عائلية أو عمل أو دائمة','Familie, Arbeit oder unbefristet','Family, work or permanent'), ''],
  ['asyl', ufT('طلب لجوء قيد الدراسة أو Duldung','Asylverfahren oder Duldung','Asylum procedure or Duldung'), ''],
  ['tour', ufT('فيزا زيارة (شنغن)','Besuchsvisum (Schengen)','Visit visa (Schengen)'), '§ 6']
]; }
function usWhat(st){
  const R = {
   stud:{ kind:'good', t:ufT('يمكنك الدراسة والعمل، ضمن حدود','Du darfst studieren und begrenzt arbeiten','You may study, and work within limits'), l:[
     ufT('إقامتك تُعطى عادة لسنتين، ثم تُمدَّد ما دمت لم تنهِ الدراسة ويمكنك إنهاؤها في مدة معقولة.','Die Erlaubnis gilt in der Regel zwei Jahre. Sie wird verlängert, solange du noch nicht fertig bist und das Studium in angemessener Zeit schaffen kannst.','The permit is usually valid for two years. It is extended as long as you have not finished and can still finish in a reasonable time.'),
     ufT('قدّم طلب التمديد <b>قبل</b> أن تنتهي الإقامة، والأفضل قبل 8 أسابيع.','Stell den Antrag auf Verlängerung, <b>bevor</b> die Erlaubnis abläuft, am besten 8 Wochen vorher.','Apply for the extension <b>before</b> the permit runs out, ideally 8 weeks earlier.'),
     ufT('العمل: حتى 140 يوم عمل في السنة.','Arbeit: bis zu 140 Arbeitstage im Jahr.','Work: up to 140 working days a year.')], s:[[USL.p16b,'§ 16b AufenthG'],[USL.bremen,'Migrationsamt Bremen']] },
   visa:{ kind:'info', t:ufT('حوّل التأشيرة إلى إقامة قبل أن تنتهي','Beantrage die Aufenthaltserlaubnis, bevor das Visum abläuft','Apply for the residence permit before your visa runs out'), l:[
     ufT('سجّل عنوانك خلال أسبوعين من دخولك السكن.','Melde deine Wohnung innerhalb von zwei Wochen nach dem Einzug an.','Register your address within two weeks of moving in.'),
     ufT('سجّل في الجامعة ورتّب التأمين الصحي.','Schreib dich an der Hochschule ein und kläre die Krankenversicherung.','Enrol at the university and arrange health insurance.'),
     ufT('اطلب الإقامة من دائرة الأجانب (<span class="de" dir="ltr">Ausländerbehörde</span>) في مدينتك قبل تاريخ انتهاء التأشيرة.','Beantrage die Aufenthaltserlaubnis bei der Ausländerbehörde deiner Stadt, bevor das Visum abläuft.','Apply for the residence permit at the foreigners office (<span class="de">Ausländerbehörde</span>) in your city before the visa runs out.')], s:[[USL.bmg,'§ 17 BMG'],[USL.p81,'§ 81 AufenthG']] },
   appl:{ kind:'warn', t:ufT('معك 9 أشهر كحد أقصى لتجد مكانًا','Du hast höchstens 9 Monate, um einen Platz zu finden','You have 9 months at most to find a place'), l:[
     ufT('إذا حصلت على قبول: اطلب إقامة الدراسة (§ 16b) هنا في ألمانيا. لا تحتاج أن ترجع إلى بلدك.','Mit einer Zulassung beantragst du die Erlaubnis zum Studium (§ 16b) direkt hier. Du musst nicht ausreisen.','Once admitted, apply for the study permit (§ 16b) here in Germany. You do not have to leave.'),
     ufT('التحويل ممكن أيضًا إلى تدريب مهني (§ 16a)، وإلى أنواع قليلة أخرى فقط.','Möglich ist auch der Wechsel in eine Berufsausbildung (§ 16a), sonst nur in wenigen Fällen.','You can also change to vocational training (§ 16a), otherwise only in a few cases.'),
     ufT('العمل: حتى 20 ساعة في الأسبوع.','Arbeit: bis zu 20 Stunden pro Woche.','Work: up to 20 hours a week.')], s:[[USL.p17,'§ 17 AufenthG']] },
   prot:{ kind:'good', t:ufT('يمكنك الدراسة بإقامتك الحالية','Du kannst mit deiner jetzigen Erlaubnis studieren','You can study with your current permit'), l:[
     ufT('لا تحتاج إلى إذن من دائرة الأجانب للدراسة، ولا إلى إقامة دراسة. تحتاج فقط أن تحقق شروط الجامعة.','Du brauchst keine Erlaubnis der Ausländerbehörde und keine Studien-Aufenthaltserlaubnis. Du musst nur die Bedingungen der Hochschule erfüllen.','You need no permission from the foreigners office and no study permit. You only have to meet the university’s requirements.'),
     ufT('<b>لا تبدّل</b> إقامة الحماية بإقامة دراسة قبل أن تسأل مركز استشارة. قد تخسر حقوقًا مثل البافوغ.','<b>Wechsle nicht</b> von der Schutz-Erlaubnis zur Studien-Erlaubnis, ohne vorher eine Beratung zu fragen. Du könntest Rechte wie BAföG verlieren.','<b>Do not switch</b> from your protection permit to a study permit before asking an advice centre. You could lose rights such as BAföG.'),
     ufT('قاعدة 140 يوم عمل هي لإقامة الدراسة، وليست لك. اقرأ على بطاقتك أو الورقة الملحقة: «Erwerbstätigkeit erlaubt» يعني أن العمل مسموح.','Die 140-Tage-Regel gilt für die Studien-Erlaubnis, nicht für dich. Lies auf deiner Karte oder dem Zusatzblatt: „Erwerbstätigkeit erlaubt“ heißt, du darfst arbeiten.','The 140-day rule is for study permits, not for you. Check your card or the extra sheet: “Erwerbstätigkeit erlaubt” means you may work.')], s:[[USL.asylStud,'asyl.net'],[USL.p4a,'§ 4a AufenthG']] },
   othr:{ kind:'good', t:ufT('غالبًا لا تحتاج إلى إقامة دراسة','Meist brauchst du keine Studien-Erlaubnis','You usually do not need a study permit'), l:[
     ufT('<b>إقامة عائلية أو دائمة:</b> يمكنك الدراسة بإقامتك كما هي.','<b>Familie oder unbefristet:</b> Du kannst mit deiner Erlaubnis studieren.','<b>Family or permanent:</b> you can study with the permit you have.'),
     ufT('<b>إقامة عمل أو تدريب مهني:</b> إقامتك مرتبطة بهذا العمل أو التدريب. الدراسة بجانبه ممكنة ما دام مستمرًا.','<b>Arbeit oder Ausbildung:</b> Deine Erlaubnis hängt an diesem Job oder dieser Ausbildung. Ein Studium nebenbei geht, solange du weitermachst.','<b>Work or training:</b> your permit depends on that job or training. Studying on the side works as long as you continue it.'),
     ufT('إذا أردت ترك العمل أو التدريب لتدرس بدوام كامل: اطلب إقامة الدراسة (§ 16b) <b>أولًا</b>، وإقامتك ما زالت سارية. هذا ممكن من داخل ألمانيا.','Willst du Job oder Ausbildung aufgeben und Vollzeit studieren: Beantrage <b>zuerst</b> die Studien-Erlaubnis (§ 16b), solange deine Erlaubnis gilt. Das geht in Deutschland.','If you want to give up the job or training and study full-time: apply for the study permit (§ 16b) <b>first</b>, while your permit is still valid. This can be done in Germany.')], s:[[USL.v39,'§ 39 AufenthV'],[USL.p4a,'§ 4a AufenthG'],[USL.asylStud,'asyl.net']] },
   asyl:{ kind:'warn', t:ufT('الدراسة ممكنة غالبًا، لكن اسأل قبل أي خطوة','Ein Studium ist meist möglich, aber lass dich vorher beraten','Studying is often possible, but get advice first'), l:[
     ufT('القبول تقرره الجامعة حسب شهاداتك ولغتك، وليس حسب نوع ورقتك فقط. اسأل مكتب الطلاب الدوليين في الجامعة.','Über die Zulassung entscheidet die Hochschule nach Zeugnissen und Sprache, nicht allein nach deinem Papier. Frag das International Office.','The university decides on admission by your certificates and language, not only by your paper. Ask the International Office.'),
     ufT('<b>لا تسحب طلب اللجوء</b> لتطلب إقامة دراسة قبل أن تتكلم مع محامٍ أو مركز استشارة. القانون يضع حدودًا كبيرة على إعطاء إقامة أثناء طلب اللجوء أو بعد رفضه أو سحبه.','<b>Zieh deinen Asylantrag nicht zurück</b>, um eine Studien-Erlaubnis zu beantragen, bevor du mit einer Anwältin, einem Anwalt oder einer Beratung gesprochen hast. Während des Asylverfahrens und nach Ablehnung oder Rücknahme gibt es nur eingeschränkt eine Aufenthaltserlaubnis.','<b>Do not withdraw your asylum application</b> to apply for a study permit before talking to a lawyer or an advice centre. During the procedure, and after a refusal or withdrawal, permits are only given in limited cases.'),
     ufT('العمل يحتاج إلى إذن من دائرة الأجانب. اقرأ ما هو مكتوب على ورقتك.','Für Arbeit brauchst du eine Erlaubnis der Behörde. Lies, was auf deinem Papier steht.','You need permission from the authority to work. Read what your paper says.')], s:[[USL.p10,'§ 10 AufenthG'],[USL.p4a,'§ 4a AufenthG'],[USL.asylStud,'asyl.net']] },
   tour:{ kind:'bad', t:ufT('لا يمكن تحويل فيزا الزيارة إلى إقامة دراسة','Ein Besuchsvisum wird nicht zur Studien-Erlaubnis','A visit visa cannot become a study permit'), l:[
     ufT('يجب أن تطلب تأشيرة الدراسة من السفارة الألمانية في البلد الذي تعيش فيه.','Du musst das Studienvisum bei der deutschen Botschaft in dem Land beantragen, in dem du lebst.','You have to apply for the study visa at the German embassy in the country where you live.'),
     ufT('تقديم طلب هنا لا يمدّد فيزا الشنغن. إذا بقيت بعد انتهائها فإقامتك غير قانونية.','Ein Antrag hier verlängert das Schengen-Visum nicht. Bleibst du danach, ist dein Aufenthalt nicht erlaubt.','Applying here does not extend a Schengen visa. Staying on after it ends is not allowed.'),
     ufT('فيزا الزيارة لا تسمح بالعمل.','Mit einem Besuchsvisum darfst du nicht arbeiten.','A visit visa does not allow you to work.'),
     ufT('استثناء: مواطنو بعض الدول (مثل أمريكا وكندا وبريطانيا واليابان) يدخلون بلا فيزا ويطلبون الإقامة هنا خلال 90 يومًا.','Ausnahme: Staatsangehörige einiger Länder (z. B. USA, Kanada, Großbritannien, Japan) reisen ohne Visum ein und beantragen die Erlaubnis hier innerhalb von 90 Tagen.','Exception: citizens of some countries (e.g. USA, Canada, UK, Japan) enter without a visa and apply for the permit here within 90 days.')], s:[[USL.v39,'§ 39 AufenthV'],[USL.p81,'§ 81 AufenthG'],[USL.v41,'§ 41 AufenthV']] }
  };
  return R[st];
}

/* ---------- topics ---------- */
function usRenew(st){
  const first = st==='visa', sw = st==='appl';
  return '<ol class="usteps">'+[
    first||sw ? ufT('اجمع الأوراق من القائمة فوق.','Sammle die Unterlagen aus der Liste oben.','Collect the papers from the list above.') : ufT('اجمع الأوراق من القائمة فوق، ومعها إثبات أنك تتقدم في الدراسة.','Sammle die Unterlagen aus der Liste oben, auch den Nachweis, dass du im Studium vorankommst.','Collect the papers from the list above, including proof that you are making progress.'),
    ufT('ابحث في موقع دائرة الأجانب في مدينتك: هل الطلب أونلاين أم بالإيميل أم بموعد؟ كل مدينة لها طريقتها.','Schau auf der Seite deiner Ausländerbehörde: online, per E-Mail oder mit Termin? Jede Stadt macht es anders.','Check your foreigners office’s website: online, by e-mail or with an appointment? Every city does it differently.'),
    ufT('قدّم <b>الطلب نفسه</b> قبل انتهاء الإقامة. طلب موعد فقط لا يُعتبر طلب إقامة.','Stell den <b>Antrag selbst</b>, bevor die Erlaubnis abläuft. Nur nach einem Termin zu fragen gilt nicht als Antrag.','File the <b>application itself</b> before your permit runs out. Just asking for an appointment does not count as an application.'),
    ufT('احفظ إثبات الإرسال: تأكيد PDF أو إيميل أو إيصال بريد مسجّل.','Heb den Nachweis auf: PDF-Bestätigung, E-Mail oder Einschreiben-Beleg.','Keep the proof: PDF confirmation, e-mail or registered-mail receipt.')
  ].map(x=>'<li>'+x+'</li>').join('')+'</ol>'+
  uSub(ufT('إذا انتهت الإقامة قبل أن يأتيك الرد','Wenn die Erlaubnis abläuft, bevor die Antwort kommt','If the permit runs out before you get an answer'))+
  usP(ufT('إذا قدّمت قبل الانتهاء، تبقى إقامتك سارية بكل حقوقها، ومنها العمل، حتى يصدر القرار. اطلب ورقة تثبت ذلك اسمها <span class="de" dir="ltr">Fiktionsbescheinigung</span>.','Hast du rechtzeitig beantragt, gilt deine Erlaubnis mit allen Rechten weiter, auch zum Arbeiten, bis entschieden ist. Lass dir dafür eine Fiktionsbescheinigung geben.','If you applied in time, your permit stays valid with all its rights, including work, until there is a decision. Ask for a paper that proves this: the <span class="de">Fiktionsbescheinigung</span>.'))+
  uNote('warn',ufT('<b>إذا قدّمت بعد الانتهاء</b> لا يحدث هذا تلقائيًا. إذا فات الموعد: قدّم اليوم واطلب مساعدة من مكتب الطلاب الدوليين أو مركز استشارة.','<b>Nach Ablauf</b> gilt das nicht automatisch. Termin verpasst? Stell den Antrag heute noch und hol dir Hilfe beim International Office oder einer Beratungsstelle.','<b>After the permit has run out</b> this does not happen automatically. Missed the date? Apply today and get help from the International Office or an advice centre.'))+
  uSub(ufT('الرسوم','Gebühren','Fees'))+
  usTab([[ufT('أول إقامة','Erste Erteilung','First permit'),'<span dir="ltr">100 €</span>'],[ufT('تمديد لأكثر من 3 أشهر','Verlängerung über 3 Monate','Extension of more than 3 months'),'<span dir="ltr">93 €</span>'],[ufT('تمديد حتى 3 أشهر','Verlängerung bis 3 Monate','Extension of up to 3 months'),'<span dir="ltr">96 €</span>'],[ufT('تغيير سبب الإقامة','Wechsel des Aufenthaltszwecks','Change of purpose'),'<span dir="ltr">98 €</span>']])+
  '<p class="small muted" style="margin-top:8px">'+ufT('من معه منحة من مال عام لا يدفع هذه الرسوم.','Mit einem Stipendium aus öffentlichen Mitteln zahlst du diese Gebühren nicht.','With a scholarship from public funds you do not pay these fees.')+'</p>'+
  (st==='stud' ? uSub(ufT('كم سنة يمكن التمديد؟','Wie lange wird verlängert?','How long can it be extended?'))+usP(ufT('القانون يقول «مدة معقولة» ولا يحدد رقمًا. كمثال: كارلسروه تعتبر حتى 3 فصول فوق متوسط مدة الدراسة أمرًا مقبولًا، وبريمن تذكر 10 سنوات كحد أقصى في العادة. إذا تأخرت، اشرح السبب مع أوراق (مرض، ولادة، خطة لإنهاء الدراسة).','Das Gesetz sagt „angemessener Zeitraum“ und nennt keine Zahl. Beispiele: Karlsruhe akzeptiert bis zu 3 Semester über der durchschnittlichen Studiendauer, Bremen nennt in der Regel höchstens 10 Jahre. Bist du spät dran, erkläre den Grund mit Nachweisen (Krankheit, Geburt, Plan bis zum Abschluss).','The law says “a reasonable time” and gives no number. Examples: Karlsruhe accepts up to 3 semesters beyond the average length, Bremen names 10 years as the usual maximum. If you are behind, explain why with documents (illness, birth, a plan to finish).')) : '')+
  usSrc([[USL.p81,'§ 81 AufenthG'],[USL.nrw,'Chancen NRW'],[USL.v45,'§ 45 AufenthV'],[USL.v52,'§ 52 AufenthV'],[USL.karls,'Karlsruhe'],[USL.bremen,'Bremen']]);
}
function usWork(st){
  if(st==='appl') return uLi([ufT('حتى 20 ساعة في الأسبوع.','Bis zu 20 Stunden pro Woche.','Up to 20 hours a week.'),ufT('وأيضًا عمل تجريبي حتى أسبوعين في المجموع.','Dazu Probebeschäftigung bis insgesamt zwei Wochen.','Plus trial work for up to two weeks in total.')])+usSrc([[USL.p17,'§ 17 AufenthG']]);
  return usP(ufT('معك «حساب أيام» فيه <b>140 يوم عمل كامل في السنة</b>. لكل أسبوع تُحسب الطريقة الأفضل لك:','Du hast ein Konto mit <b>140 vollen Arbeitstagen im Jahr</b>. Für jede Woche zählt die Rechnung, die für dich besser ist:','You have an account of <b>140 full working days a year</b>. For each week, the method that is better for you counts:'))+
  usTab([
    [ufT('يوم حتى 4 ساعات','Tag mit bis zu 4 Stunden','A day of up to 4 hours'),ufT('نصف يوم','halber Tag','half a day')],
    [ufT('يوم أكثر من 4 ساعات','Tag mit mehr als 4 Stunden','A day of more than 4 hours'),ufT('يوم كامل','ganzer Tag','a full day')],
    [ufT('أسبوع أثناء المحاضرات، حتى 20 ساعة','Woche in der Vorlesungszeit, bis 20 Stunden','A week during lectures, up to 20 hours'),ufT('يومان ونصف','2,5 Tage','2.5 days')],
    [ufT('أسبوع في عطلة الفصل، مهما كان عدد الساعات','Woche in der vorlesungsfreien Zeit, egal wie viele Stunden','A week outside lecture time, any number of hours'),ufT('يومان ونصف','2,5 Tage','2.5 days')]])+
  uLi([
    ufT('<b>العمل الطلابي</b> (<span class="de" dir="ltr">studentische Nebentätigkeit</span>)، مثل مساعد طلابي في الجامعة، لا يُحسب من الـ140 يومًا.','<b>Studentische Nebentätigkeiten</b>, zum Beispiel als Hilfskraft an der Hochschule, zählen nicht mit.','<b>Student jobs</b> (<span class="de">studentische Nebentätigkeit</span>), for example as a student assistant at the university, do not count.'),
    ufT('<b>التدريب الإلزامي</b> المكتوب في نظام دراستك هو جزء من الدراسة.','Ein <b>Pflichtpraktikum</b> aus deiner Studienordnung gehört zum Studium.','A <b>compulsory internship</b> in your study rules is part of your studies.'),
    ufT('<b>العمل الحر</b> (فاتورة، Gewerbe) يحتاج إلى إذن من دائرة الأجانب أولًا.','<b>Selbständige Arbeit</b> (Rechnungen, Gewerbe) braucht vorher eine Erlaubnis der Ausländerbehörde.','<b>Freelance or self-employed work</b> (invoices, trade) needs permission from the foreigners office first.'),
    ufT('اكتب أيام عملك في جدول واحتفظ بعقودك وقسائم الراتب.','Schreib deine Arbeitstage auf und heb Verträge und Lohnzettel auf.','Keep a list of your working days, your contracts and pay slips.')])+
  usSrc([[USL.p16b,'§ 16b AufenthG'],[USL.p21,'§ 21 AufenthG']]);
}
function usMoney(ap){
  return '<div class="unumbox"><div><b dir="ltr">'+(ap?'1.091 €':'992 €')+'</b><span>'+ufT('في الشهر','pro Monat','per month')+'</span></div>'+(ap?'':'<div><b dir="ltr">11.904 €</b><span>'+ufT('في السنة','pro Jahr','per year')+'</span></div>')+'</div>'+
  usP(ap ? ufT('لمن يبحث عن مكان للدراسة المبلغ أعلى بـ10 %.','Für die Suche nach einem Studienplatz ist der Betrag 10 % höher.','For the search for a study place the amount is 10% higher.') : ufT('هذا المبلغ لسنة 2026، وأعلنت وزارة الداخلية الاتحادية أنه يبقى نفسه في <b>2027</b>.','Das gilt 2026. Das Bundesinnenministerium hat denselben Betrag auch für <b>2027</b> bekannt gegeben.','This applies in 2026, and the Federal Ministry of the Interior has announced the same amount for <b>2027</b>.'))+
  uSub(ufT('كيف تثبته؟','So weist du es nach','How to prove it'))+
  uLi([
    ufT('حساب مغلق (<span class="de" dir="ltr">Sperrkonto</span>).','Sperrkonto.','Blocked account (<span class="de">Sperrkonto</span>).'),
    ufT('تعهّد رسمي من شخص في ألمانيا (<span class="de" dir="ltr">Verpflichtungserklärung</span>). يوقّعه عند دائرة الأجانب، ويبقى ملزمًا له 5 سنوات.','Verpflichtungserklärung einer Person in Deutschland. Sie unterschreibt bei der Ausländerbehörde und ist 5 Jahre daran gebunden.','A formal commitment by a person in Germany (<span class="de">Verpflichtungserklärung</span>). They sign it at the foreigners office and are bound by it for 5 years.'),
    ufT('منحة دراسية.','Stipendium.','Scholarship.'),
    ufT('إثبات دخل الأهل وأموالهم.','Nachweis über Einkommen und Vermögen der Eltern.','Proof of your parents’ income and assets.')
  ].concat(usView()==='in'?[ufT('عند التمديد، حسب المدينة: كشف حساب أو عقد عمل طلابي.','Bei der Verlängerung je nach Stadt auch: Kontoauszüge oder Arbeitsvertrag.','For an extension, depending on the city: bank statements or a work contract.')]:[]))+
  (ap?'':uNote('info',ufT('سكنك أرخص من 380 € في الشهر؟ أحضر عقد السكن: ينقص المبلغ المطلوب بمقدار الفرق.','Deine Wohnung kostet weniger als 380 € im Monat? Nimm den Mietvertrag mit: Der nötige Betrag sinkt um den Unterschied.','Is your rent below 380 € a month? Bring the rental contract: the required amount goes down by the difference.')))+
  usSrc([[USL.bmi,'Bundesanzeiger 31.08.2026'],[USL.sperr,'Auswärtiges Amt'],[USL.dsw,'Studierendenwerk']].concat(usView()==='in'?[[USL.hamburg,'Hamburg']]:[]));
}
function usIns(){
  return uLi([
    ufT('<b>تحت 30 سنة:</b> التأمين الحكومي للطلاب (<span class="de" dir="ltr">gesetzliche Krankenversicherung</span>).','<b>Unter 30:</b> studentische gesetzliche Krankenversicherung.','<b>Under 30:</b> public student health insurance (<span class="de">gesetzliche Krankenversicherung</span>).'),
    ufT('<b>من عمر 30:</b> التأمين الطلابي الإلزامي ينتهي عادة. اسأل شركة التأمين مبكرًا عن الاستمرار بشكل اختياري، أو عن تأمين خاص مناسب.','<b>Ab 30:</b> Die studentische Pflichtversicherung endet meist. Frag deine Krankenkasse früh nach freiwilliger Versicherung oder kläre eine passende private.','<b>From 30:</b> compulsory student insurance usually ends. Ask your insurer early about voluntary cover, or find suitable private insurance.'),
    ufT('بدون إثبات التأمين لا تستطيع التسجيل في الجامعة ولا تمديد إقامة الدراسة.','Ohne Nachweis keine Einschreibung und keine Verlängerung der Studien-Erlaubnis.','Without proof you cannot enrol or extend a study permit.')])+
  uNote('warn',ufT('إذا طلبت الإعفاء من التأمين الحكومي لتأخذ تأمينًا خاصًا، <b>لا يمكنك التراجع</b> عن ذلك. لا تستعجل بسبب سعر رخيص.','Lässt du dich für eine private Versicherung von der gesetzlichen befreien, kannst du das <b>nicht zurücknehmen</b>. Entscheide nicht nur nach dem billigen Preis.','If you opt out of public insurance to take a private one, you <b>cannot undo it</b>. Do not decide on a cheap price alone.'))+
  usSrc([[USL.sgb5,'§ 5 SGB V'],[USL.sgb58,'§ 8 SGB V']]);
}
function usChange(){
  return usTab([
    [ufT('أغيّر التخصص أو الجامعة','Anderes Fach oder andere Hochschule','Changing subject or university'),ufT('تغيير التخصص يُعتبر تغييرًا لسبب الإقامة ويحتاج إلى إقامة جديدة. غالبًا لك حق فيها. تواصل مع دائرة الأجانب <b>قبل</b> أن تغيّر، واقرأ إن كان اسم التخصص أو الجامعة مكتوبًا على ورقتك الملحقة.','Ein Fachwechsel gilt als neuer Aufenthaltszweck und braucht eine neue Erlaubnis. Meist hast du darauf Anspruch. Melde dich <b>vor</b> dem Wechsel bei der Ausländerbehörde und prüfe, ob Fach oder Hochschule auf deinem Zusatzblatt stehen.','Changing your subject counts as a new purpose and needs a new permit. You usually have a right to it. Contact the foreigners office <b>before</b> you change, and check whether your subject or university is written on your extra sheet.')],
    [ufT('أريد تدريبًا مهنيًا أو عملًا بدل الدراسة','Ausbildung oder Job statt Studium','Training or a job instead of studying'),ufT('ممكن من داخل ألمانيا إذا حققت شروط الإقامة الجديدة. لا يُسمح بالتحويل إلى الأعمال المؤقتة المذكورة في § 19c (1). انتظر الإقامة الجديدة قبل أن تترك الدراسة.','In Deutschland möglich, wenn du die Bedingungen der neuen Erlaubnis erfüllst. Nicht erlaubt ist der Wechsel in vorübergehende Beschäftigungen nach § 19c Abs. 1. Warte auf die neue Erlaubnis, bevor du das Studium beendest.','Possible from within Germany if you meet the conditions of the new permit. Changing to temporary jobs under § 19c (1) is not allowed. Wait for the new permit before you stop studying.')],
    [ufT('توقفت عن الدراسة','Studium abgebrochen','You stopped studying'),ufT('يجب أن تخبر دائرة الأجانب <b>خلال أسبوعين</b>. إقامتك قد تُقصَّر، فاطلب استشارة قبل أن تلغي تسجيلك.','Du musst es der Ausländerbehörde <b>innerhalb von zwei Wochen</b> melden. Die Erlaubnis kann verkürzt werden. Lass dich beraten, bevor du dich exmatrikulierst.','You must tell the foreigners office <b>within two weeks</b>. Your permit may be shortened, so get advice before you leave the university.')],
    [ufT('خسرت مكانك بدون ذنب منك','Studienplatz ohne eigene Schuld verloren','You lost your place through no fault of your own'),ufT('مثل إغلاق البرنامج: قبل أن تُسحب إقامتك يجب أن تحصل على فرصة حتى 9 أشهر لتقدّم على جامعة أخرى.','Zum Beispiel, weil der Studiengang endet: Bevor die Erlaubnis entzogen wird, musst du bis zu 9 Monate Zeit bekommen, dich woanders zu bewerben.','For example because the programme closes: before your permit is taken away you must get up to 9 months to apply elsewhere.')]
  ])+usSrc([[USL.p16b,'§ 16b AufenthG'],[USL.p82,'§ 82 (6) AufenthG'],[USL.vgh,'BayVGH 29.09.2025']]);
}
function usAfter(st){
  const s = st==='stud'||st==='visa'||st==='appl';
  return (s ? usP(ufT('بعد التخرج من جامعة ألمانية لك حق بإقامة <b>حتى 18 شهرًا</b> للبحث عن عمل (§ 20).','Nach dem Abschluss an einer deutschen Hochschule bekommst du <b>bis zu 18 Monate</b> für die Jobsuche (§ 20).','After graduating from a German university you get <b>up to 18 months</b> to look for a job (§ 20).'))+
  uLi([
    ufT('قدّم الطلب قبل أن تنتهي إقامة الدراسة، ومعه شهادة التخرج وإثبات المعيشة والتأمين.','Beantrage sie, bevor die Studien-Erlaubnis abläuft, mit Abschlusszeugnis, Nachweis über den Lebensunterhalt und Versicherung.','Apply before your study permit runs out, with your degree, proof of funds and insurance.'),
    ufT('في هذه الفترة يمكنك أن تعمل أي عمل.','In dieser Zeit darfst du jede Arbeit annehmen.','During this time you may take any work.'),
    ufT('لا تُمدَّد بعد 18 شهرًا. عندما تجد عملًا مناسبًا اطلب إقامة العمل (§ 18b أو البطاقة الزرقاء § 18g) مباشرة.','Nach 18 Monaten ist Schluss, eine Verlängerung gibt es nicht. Mit einem passenden Job beantragst du gleich die Arbeits-Erlaubnis (§ 18b oder Blaue Karte § 18g).','It cannot be extended beyond 18 months. Once you find a suitable job, apply for the work permit right away (§ 18b or EU Blue Card § 18g).')]) : '')+
  uSub(ufT('الإقامة الدائمة والجنسية','Unbefristet bleiben und Einbürgerung','Permanent residence and citizenship'))+
  uLi((s?[
    ufT('لا تُعطى الإقامة الدائمة من إقامة الدراسة مباشرة.','Direkt aus der Studien-Erlaubnis gibt es keine Niederlassungserlaubnis.','You cannot go straight from a study permit to a permanent one.')]:[]).concat([
    ufT('خريج جامعة ألمانية عنده إقامة عمل كموظف مؤهل: الإقامة الدائمة ممكنة بعد <b>سنتين</b> مع 24 شهر اشتراك تقاعد، وألمانية B1 وعمل مناسب (§ 18c).','Mit deutschem Abschluss und Fachkräfte-Erlaubnis ist die Niederlassungserlaubnis nach <b>2 Jahren</b> möglich, mit 24 Monaten Rentenbeiträgen, Deutsch B1 und passendem Job (§ 18c).','With a German degree and a skilled-worker permit, permanent residence is possible after <b>2 years</b>, with 24 months of pension contributions, German B1 and a suitable job (§ 18c).'),
    ufT('الجنسية: 5 سنوات إقامة قانونية وشروط أخرى، ولا يمكن أخذها وأنت على إقامة §§ 16b أو 17 أو 20 أو 24 أو 25 (3) إلى (5). تحتاج إلى نوع إقامة آخر أولًا.','Einbürgerung: 5 Jahre rechtmäßiger Aufenthalt und weitere Bedingungen. Mit einer Erlaubnis nach §§ 16b, 17, 20, 24 oder 25 Abs. 3 bis 5 geht es nicht, du brauchst zuerst einen anderen Titel.','Citizenship: 5 years of legal residence and other conditions. It is not possible while you hold a permit under §§ 16b, 17, 20, 24 or 25 (3) to (5); you need another type first.')]))+
  usSrc([[USL.p20,'§ 20 AufenthG'],[USL.p18c,'§ 18c AufenthG'],[USL.stag,'§ 10 StAG'],[USL.bamf,'BAMF']]);
}
function usTravel(){
  return uLi([
    ufT('إذا بقيت خارج ألمانيا <b>أكثر من 6 أشهر</b> تنتهي إقامتك في العادة. إذا كان عندك فصل في الخارج، خذ موافقة مكتوبة على مدة أطول قبل السفر.','Bleibst du <b>länger als 6 Monate</b> im Ausland, erlischt die Erlaubnis in der Regel. Für ein Auslandssemester lass dir vorher schriftlich eine längere Frist geben.','If you stay outside Germany for <b>more than 6 months</b>, your permit normally ends. For a semester abroad, get a longer period in writing before you leave.'),
    ufT('<b>إقامتك قيد التمديد:</b> اقرأ أي خيار مؤشَّر على <span class="de" dir="ltr">Fiktionsbescheinigung</span>. مع <b>§ 81 (4)</b> يمكنك السفر والعودة. مع <b>§ 81 (3)</b> لا يمكنك العودة بها، فلا تسافر.','<b>Verlängerung läuft noch:</b> Schau, was auf der Fiktionsbescheinigung angekreuzt ist. Mit <b>§ 81 Abs. 4</b> darfst du aus- und wieder einreisen. Mit <b>§ 81 Abs. 3</b> nicht, also reise nicht.','<b>Extension still running:</b> check which box is ticked on your <span class="de">Fiktionsbescheinigung</span>. With <b>§ 81 (4)</b> you may leave and come back. With <b>§ 81 (3)</b> you may not come back with it, so do not travel.'),
    ufT('خذ معك جواز السفر وبطاقة الإقامة أو الورقة الأصلية.','Nimm Pass und Aufenthaltskarte oder das Originalpapier mit.','Take your passport and residence card, or the original paper.')])+
  usSrc([[USL.p51,'§ 51 AufenthG'],[USL.nrw,'Chancen NRW']]);
}
function usBafog(st){
  const yes = ufT('نعم، من البداية','Ja, von Anfang an','Yes, from the start'), m15 = ufT('نعم، بعد 15 شهرًا في ألمانيا','Ja, nach 15 Monaten in Deutschland','Yes, after 15 months in Germany'), few = ufT('عادة لا، إلا إذا عملت أنت أو أحد والديك هنا سنوات كافية','Meist nein, außer du oder ein Elternteil hat hier lange genug gearbeitet','Usually no, unless you or a parent has worked here long enough');
  const R = { prot:[[ufT('لاجئ معترف به أو حماية ثانوية','Anerkannte Flüchtlinge, subsidiärer Schutz','Recognised refugee, subsidiary protection')+' <span dir="ltr">§ 25 (1), (2)</span>',yes],[ufT('أوكرانيا','Ukraine','Ukraine')+' <span dir="ltr">§ 24</span>',yes],[ufT('برامج الاستقبال','Aufnahmeprogramme','Admission programmes')+' <span dir="ltr">§§ 22, 23 (1), (2), (4)</span>',yes],[ufT('منع ترحيل','Abschiebungsverbot','Ban on deportation')+' <span dir="ltr">§ 25 (3)</span>'+ufT(' أو ',' oder ',' or ')+'<span dir="ltr">§ 25 (5)</span>',m15]],
    othr:[[ufT('إقامة دائمة','Niederlassungserlaubnis','Permanent residence'),yes],[ufT('عائلة شخص ألماني','Familie von Deutschen','Family of a German citizen')+' <span dir="ltr">§ 28</span>',yes],[ufT('عائلة شخص عنده إقامة دائمة','Familie von Personen mit Niederlassungserlaubnis','Family of a permanent resident'),yes],[ufT('عائلة شخص عنده إقامة مؤقتة','Familie von Personen mit befristeter Erlaubnis','Family of a person with a temporary permit'),m15],[ufT('إقامة عمل أو تدريب أو دراسة','Erlaubnis für Arbeit, Ausbildung oder Studium','Permit for work, training or study'),few]],
    asyl:[['Duldung',m15],[ufT('طلب لجوء','Asylverfahren','Asylum procedure')+' <span class="de" dir="ltr">(Aufenthaltsgestattung)</span>',few]] };
  const out = R[st] ? usTab(R[st]) : usP(ufT('مع إقامة الدراسة <b>عادة لا</b> تحصل على بافوغ. استثناء: إذا أقمت هنا 5 سنوات وعملت بشكل قانوني، أو أحد والديك أقام وعمل هنا 3 سنوات من آخر 6 سنوات.','Mit der Studien-Erlaubnis gibt es <b>in der Regel kein</b> BAföG. Ausnahme: Du warst 5 Jahre hier und hast legal gearbeitet, oder ein Elternteil war in den letzten 6 Jahren 3 Jahre hier und hat gearbeitet.','With a study permit you <b>usually do not</b> get BAföG. Exception: you have lived here for 5 years and worked legally, or a parent has lived and worked here for 3 of the last 6 years.'));
  return out+(R[st]?'<p class="small muted" style="margin-top:8px">'+ufT('هذا شرط الإقامة فقط. توجد شروط أخرى، مثل دخل الأهل والعمر والتخصص. القرار لمكتب البافوغ.','Das ist nur die Bedingung zum Aufenthalt. Dazu kommen andere wie Einkommen der Eltern, Alter und Fach. Das BAföG-Amt entscheidet.','This is only the residence condition. There are others, such as parents’ income, age and subject. The BAföG office decides.')+'</p>':'')+
  (st==='prot'||st==='othr' ? uNote('warn',ufT('<b>تأخذ مساعدة من الجوب سنتر؟</b> عندما تبدأ دراسة يغطيها البافوغ يتوقف عادة حقك في مساعدة المعيشة. قدّم طلب البافوغ مبكرًا وأخبر الجوب سنتر: حتى يصدر القرار يمكن أن تستمر المساعدة.','<b>Du bekommst Geld vom Jobcenter?</b> Mit einem Studium, das grundsätzlich BAföG-fähig ist, endet meist der Anspruch auf Geld zum Leben. Stell den BAföG-Antrag früh und sag dem Jobcenter Bescheid: Bis zur Entscheidung kann die Leistung weiterlaufen.','<b>Do you get money from the Jobcenter?</b> Once you start a degree that BAföG covers in principle, the right to living support usually ends. Apply for BAföG early and tell the Jobcenter: support can continue until the decision.')) : '')+
  uLinks([[USL.bafDig,ufT('قدّم أونلاين — BAföG Digital','Online beantragen — BAföG Digital','Apply online — BAföG Digital')]])+
  usSrc([[USL.b8,'§ 8 BAföG']].concat(st==='prot'?[[USL.b61,'§ 61 BAföG']]:[]).concat(st==='prot'||st==='othr'?[[USL.sgb2,'§ 7 SGB II']]:[]));
}
function usMove(){
  return usP(ufT('بعد الاعتراف قد تكون ملزمًا أن تسكن 3 سنوات في ولاية معيّنة، وأحيانًا في مدينة معيّنة.','Nach der Anerkennung musst du oft 3 Jahre in einem bestimmten Bundesland wohnen, manchmal in einem bestimmten Ort.','After recognition you may have to live in a certain federal state for 3 years, sometimes in a certain town.'))+
  uLi([ufT('<b>مكان الدراسة في الجامعة سبب لإلغاء هذا الإلزام.</b> قدّم طلبًا لدائرة الأجانب مع قرار القبول.','<b>Ein Studienplatz ist ein Grund, diese Pflicht aufzuheben.</b> Stell einen Antrag bei der Ausländerbehörde und leg die Zulassung bei.','<b>A study place is a reason to lift this obligation.</b> Apply to the foreigners office and enclose your admission letter.'),
    ufT('انتظر القرار المكتوب قبل أن توقّع عقد سكن وتنتقل.','Warte auf den schriftlichen Bescheid, bevor du einen Mietvertrag unterschreibst und umziehst.','Wait for the written decision before you sign a lease and move.')])+usSrc([[USL.p12a,'§ 12a AufenthG']]);
}
function usProtMore(){
  return uLi([
    ufT('<b>لا تحتاج إلى حساب مغلق</b> ولا إلى إثبات 992 € مع الحماية حسب § 24 أو § 25 (1) إلى (3).','Mit Schutz nach § 24 oder § 25 Abs. 1 bis 3 brauchst du <b>kein Sperrkonto</b> und keinen Nachweis über 992 €.','With protection under § 24 or § 25 (1) to (3) you need <b>no blocked account</b> and no proof of 992 €.'),
    ufT('<b>ضاعت شهاداتك بسبب الهروب؟</b> توجد إجراءات خاصة تختلف من جامعة لأخرى. اسأل الجامعة مباشرة.','<b>Zeugnisse auf der Flucht verloren?</b> Dafür gibt es eigene Verfahren, je nach Hochschule verschieden. Frag direkt dort.','<b>Lost your certificates while fleeing?</b> There are special procedures that differ by university. Ask the university directly.'),
    ufT('مدّد إقامتك في وقتها كالعادة. التسجيل في الجامعة لا يمدّدها تلقائيًا.','Verlängere deine Erlaubnis wie immer rechtzeitig. Die Einschreibung verlängert sie nicht von selbst.','Extend your permit in time as usual. Enrolling does not extend it automatically.')])+
  usSrc([[USL.p5,'§ 5 (3) AufenthG'],[USL.asylStud,'asyl.net']]);
}

/* ---------- checklists ---------- */
function usPapersIn(st){
  const L = [
   ['pass',ufT('جواز سفر ساري','Gültiger Reisepass','Valid passport'),'Reisepass',ufT('الإقامة لا تُعطى لمدة أطول من صلاحية الجواز. إذا كان سينتهي قريبًا جدّده أولًا.','Die Erlaubnis gilt nicht länger als der Pass. Läuft er bald ab, verlängere ihn zuerst.','The permit cannot last longer than your passport. If it runs out soon, renew it first.')],
   ['foto',ufT('صورة بيومترية رقمية','Digitales biometrisches Foto','Digital biometric photo'),'Biometrisches Passfoto',ufT('من مصوّر معتمد أو من الجهاز في الدائرة (حوالي 6 €). الصورة الورقية قد لا تُقبل.','Vom zertifizierten Fotostudio oder am Automaten im Amt (etwa 6 €). Papierfotos werden oft nicht angenommen.','From a certified photographer or the machine at the office (about 6 €). Paper photos are often not accepted.')],
   ['alt',st==='stud'||st==='appl'?ufT('الإقامة الحالية','Jetzige Aufenthaltserlaubnis','Current residence permit'):ufT('التأشيرة في جواز السفر','Visum im Pass','Visa in your passport'),'Aufenthaltstitel',ufT('مع الورقة الملحقة (Zusatzblatt) إذا كانت معك.','Mit Zusatzblatt, falls du eines hast.','With the extra sheet (Zusatzblatt), if you have one.')],
   ['imma',ufT('إثبات التسجيل في الجامعة','Immatrikulationsbescheinigung','Proof of enrolment'),'Immatrikulationsbescheinigung',ufT('للفصل الحالي. إذا لم تسجّل بعد: قرار القبول، أو إثبات المكان في Studienkolleg أو كورس اللغة.','Für das aktuelle Semester. Noch nicht eingeschrieben: Zulassung oder Nachweis über Studienkolleg oder Sprachkurs.','For the current semester. Not enrolled yet: admission letter, or proof of your Studienkolleg or language course place.')]
  ];
  if(st==='stud') L.push(['prog',ufT('كشف العلامات','Notenübersicht','Transcript of grades'),'Leistungsübersicht',ufT('يبيّن أنك تتقدم في الدراسة. إذا كنت متأخرًا، أرفق شرحًا أو رسالة من الجامعة.','Zeigt, dass du vorankommst. Bist du spät dran, leg eine Erklärung oder ein Schreiben der Hochschule bei.','Shows that you are making progress. If you are behind, add an explanation or a letter from the university.')]);
  L.push(
   ['geld',ufT('إثبات المعيشة: 992 € في الشهر','Lebensunterhalt: 992 € im Monat','Proof of funds: 992 € a month'),'Finanzierungsnachweis',ufT('حساب مغلق أو منحة أو تعهّد رسمي. كشوف الحساب أو عقد العمل تقبلها بعض الدوائر عند التمديد.','Sperrkonto, Stipendium oder Verpflichtungserklärung. Kontoauszüge oder Arbeitsvertrag nehmen manche Behörden bei der Verlängerung an.','Blocked account, scholarship or formal commitment. Some offices accept bank statements or a work contract for an extension.')],
   ['kv',ufT('إثبات التأمين الصحي','Nachweis Krankenversicherung','Proof of health insurance'),'Versicherungsbescheinigung',ufT('اطلبه من شركة التأمين. غالبًا تأمين السفر لا يكفي للإقامة.','Bekommst du von deiner Krankenkasse. Eine Reiseversicherung reicht meist nicht.','Ask your insurer for it. Travel insurance is usually not enough for a residence permit.')],
   ['meld',ufT('إثبات عنوانك','Meldebestätigung','Proof of address'),'Meldebestätigung',ufT('تحصل عليه عند تسجيل السكن. الدائرة المسؤولة هي دائرة المدينة التي تسكن فيها.','Bekommst du bei der Anmeldung. Zuständig ist die Behörde an deinem Wohnort.','You get it when you register. The office where you live is the one responsible.')],
   ['antr',ufT('طلب الإقامة','Antrag','Application form'),'Antrag auf Erteilung / Verlängerung',ufT('أونلاين أو كورقة من موقع دائرة الأجانب في مدينتك.','Online oder als Formular auf der Seite deiner Ausländerbehörde.','Online or as a form on your foreigners office’s website.')]);
  return L;
}
function usPapersOut(ad){
  const none = ad==='none';
  return [
   ['form',ufT('طلب التأشيرة','Visumantrag','Visa application'),'Auslandsportal',ufT('كثير من السفارات تستقبله أونلاين في بوابة التأشيرات. اختر نوع الطلب الصحيح: إذا اخترت نوعًا خاطئًا قد يُحذف الطلب.','Bei vielen Botschaften online im Auslandsportal. Wähle die richtige Antragsart, sonst kann der Antrag gelöscht werden.','Online in the Consular Services Portal at many embassies. Choose the right type of application, or it may be deleted.')],
   ['pass',ufT('جواز سفر ساري وموقّع','Gültiger, unterschriebener Reisepass','Valid, signed passport'),'Reisepass',ufT('فيه صفحتان فارغتان على الأقل.','Mit mindestens zwei freien Seiten.','With at least two empty pages.')],
   ['foto',ufT('صورة بيومترية','Biometrisches Passfoto','Biometric photo'),'35 × 45 mm',ufT('عمرها أقل من 6 أشهر وبدون تعديل.','Nicht älter als 6 Monate und nicht bearbeitet.','Less than 6 months old and not edited.')],
   ad==='none' ? ['zul',ufT('إثبات أنك تتقدم على الجامعات','Nachweis deiner Bewerbungen','Proof that you are applying'),'Studienbewerbung',ufT('مثلًا دعوة إلى امتحان القبول في Studienkolleg أو مراسلات مع الجامعة.','Zum Beispiel Einladung zum Aufnahmetest des Studienkollegs oder Schreiben der Hochschule.','For example an invitation to the Studienkolleg entrance exam or letters from the university.')]
    : ad==='lang' ? ['zul',ufT('إثبات مكان في كورس لغة يحضّر للدراسة','Platz in einem studienvorbereitenden Sprachkurs','Place on a language course that prepares for studies'),'Anmeldung zum Sprachkurs',ufT('مع إثبات الدفع.','Mit Zahlungsnachweis.','With proof of payment.')]
    : ['zul',ufT('قرار القبول','Zulassungsbescheid','Admission letter'),'Zulassungsbescheid',ufT('يجب أن تظهر فيه لغة الدراسة والمستوى المطلوب.','Studiensprache und nötiges Sprachniveau müssen erkennbar sein.','It must show the language of study and the level required.')+(ad==='cond'?' '+ufT('أرفق أيضًا إثبات المكان في Studienkolleg أو كورس اللغة.','Dazu der Nachweis über den Platz im Studienkolleg oder Sprachkurs.','Add proof of your place in the Studienkolleg or language course.'):'')],
   ['lang',ufT('شهادة اللغة','Sprachzertifikat','Language certificate'),'',ufT('بالمستوى المكتوب في قرار القبول. مثلًا: Goethe أو telc أو ÖSD أو TestDaF أو DSH، وللإنجليزية IELTS أو TOEFL.','Auf dem Niveau aus der Zulassung, z. B. Goethe, telc, ÖSD, TestDaF, DSH; für Englisch IELTS oder TOEFL.','At the level in your admission letter, e.g. Goethe, telc, ÖSD, TestDaF, DSH; for English IELTS or TOEFL.')],
   ['geld',none?ufT('إثبات التمويل: 1.091 € في الشهر','Finanzierung: 1.091 € im Monat','Proof of funds: 1,091 € a month'):ufT('إثبات التمويل: 11.904 € للسنة','Finanzierung: 11.904 € für ein Jahr','Proof of funds: 11,904 € for a year'),'Sperrkonto',ufT('حساب مغلق أو تعهّد رسمي أو منحة. بعض السفارات تفضّل الحساب المغلق على التعهّد.','Sperrkonto, Verpflichtungserklärung oder Stipendium. Manche Botschaften wollen lieber ein Sperrkonto als eine Verpflichtungserklärung.','Blocked account, formal commitment or scholarship. Some embassies prefer a blocked account to a commitment.')],
   ['zeug',ufT('الشهادات مع العلامات','Zeugnisse mit Noten','Certificates with grades'),'Hochschulzugangsberechtigung',ufT('الشهادة الثانوية، وللماستر شهادة البكالوريوس أيضًا. مع ترجمة من مترجم محلّف.','Schulabschluss, für den Master auch der Bachelor. Mit Übersetzung von vereidigten Übersetzern.','School leaving certificate, and your Bachelor for a Master. With a sworn translation.')],
   ['mot',ufT('رسالة تحفيزية موقّعة','Unterschriebenes Motivationsschreiben','Signed motivation letter'),'Motivationsschreiben',ufT('لماذا هذا التخصص وهذه المدينة، وما خطتك بعد الدراسة؟','Warum dieses Fach, dieser Ort, und was planst du danach?','Why this subject and this place, and what do you plan afterwards?')],
   ['cv',ufT('سيرة ذاتية','Lebenslauf','CV'),'Lebenslauf',ufT('بالألمانية أو الإنجليزية، بدون فترات ناقصة.','Auf Deutsch oder Englisch, ohne Lücken.','In German or English, without gaps.')],
   ['kv',ufT('تأمين صحي','Krankenversicherung','Health insurance'),'Krankenversicherung',none?ufT('تأمين خاص لكل مدة التأشيرة. تقدّمه عندما تطلبه السفارة.','Private Versicherung für die ganze Dauer des Visums. Einreichen, wenn die Botschaft danach fragt.','Private insurance for the whole visa period. Hand it in when the embassy asks.'):ufT('تأمين سفر من يوم الدخول حتى التسجيل في الجامعة (تغطية 30.000 € على الأقل). فوق عمر 30: تأمين خاص لسنة. تقدّمه عندما تطلبه السفارة.','Reiseversicherung von der Einreise bis zur Einschreibung (mindestens 30.000 €). Ab 30: private Versicherung für ein Jahr. Einreichen, wenn die Botschaft danach fragt.','Travel insurance from entry until you enrol (at least 30,000 €). Over 30: private insurance for a year. Hand it in when the embassy asks.')],
   ['geb',ufT('رسوم التأشيرة: 75 €','Visumgebühr: 75 €','Visa fee: 75 €'),'',ufT('اسأل السفارة عن طريقة الدفع والعملة.','Frag die Botschaft nach Zahlungsart und Währung.','Ask the embassy how to pay and in which currency.')]
  ];
}
function usList(){ return usView()==='in' ? usPapersIn(usSt()) : usPapersOut(usAd()); }
function usSt(){ return usS().st || ''; }
function usAd(){ return usS().ad || ''; }
function usKey(id){ return (usView()==='in'?'in_':'out_')+id; }
function usCount(){ const L = usList(), d = usS().done; return [L.filter(r=>d[usKey(r[0])]).length, L.length]; }
function usTog(id,el){ usS().done[usKey(id)] = !!el.checked; save(); el.closest('.ufrow').classList.toggle('done',!!el.checked); const c = usCount(), a = document.getElementById('usCnt'), b = document.getElementById('usBarI'); if(a) a.innerHTML = usCnt(); if(b){ b.style.width = Math.round(c[0]*100/c[1])+'%'; b.parentElement.setAttribute('aria-valuenow',Math.round(c[0]*100/c[1])); } }
function usCnt(){ const c = usCount(); return ufT('<b class="num">'+c[0]+'</b> من <b class="num">'+c[1]+'</b> جاهزة','<b class="num">'+c[0]+'</b> von <b class="num">'+c[1]+'</b> fertig','<b class="num">'+c[0]+'</b> of <b class="num">'+c[1]+'</b> ready'); }
function usTerm(r){ return r[2] && r[2]!==r[1] && LANG!=='de'; }
function usListTitle(){ return usView()==='out' ? ufT('أوراق تأشيرة الدراسة','Unterlagen für das Studienvisum','Papers for your study visa') : usSt()==='stud' ? ufT('أوراق تمديد إقامة الدراسة','Unterlagen für die Verlängerung','Papers for your extension') : ufT('أوراق طلب إقامة الدراسة','Unterlagen für die Studien-Erlaubnis','Papers for your study permit'); }
function usListHtml(){
  const c = usCount(), p = Math.round(c[0]*100/c[1]), d = usS().done, out = usView()==='out';
  return '<div class="card pad-lg"><h2>'+usListTitle()+'</h2><p class="muted small" style="margin:6px 0">'+ufT('ضع علامة على كل ورقة جاهزة. تبقى محفوظة على هذا الجهاز.','Hake ab, was fertig ist. Es bleibt auf diesem Gerät gespeichert.','Tick what is ready. It stays saved on this device.')+'</p>'+
    '<div class="small" id="usCnt">'+usCnt()+'</div><div class="pbar" role="progressbar" aria-label="'+usListTitle()+'" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+p+'"><i id="usBarI" style="width:'+p+'%"></i></div>'+
    usList().map(r=>{ const on = !!d[usKey(r[0])]; return '<div class="ufrow'+(on?' done':'')+'"><input type="checkbox" id="us_c_'+r[0]+'" '+(on?'checked ':'')+'onchange="usTog(\''+r[0]+'\',this)"><div><label for="us_c_'+r[0]+'"><b>'+r[1]+'</b>'+(usTerm(r)?' <span class="de small muted" dir="ltr">'+r[2]+'</span>':'')+'</label><p class="small">'+r[3]+'</p></div></div>'; }).join('')+
    uNote('info', out ? ufT('هذه القائمة مبنية على ورقة السفارة الألمانية في بيروت (يناير 2026). كل سفارة لها قائمتها، وقائمة سفارتك هي التي تُطبَّق.','Grundlage ist das Merkblatt der deutschen Botschaft Beirut (Januar 2026). Jede Botschaft hat ihre eigene Liste, und die deiner Botschaft zählt.','Based on the leaflet of the German embassy in Beirut (January 2026). Every embassy has its own list, and the list of your embassy counts.') : ufT('مبنية على قوائم بريمن وكارلسروه وهامبورغ وبرلين. مدينتك قد تطلب أوراقًا أخرى، وقائمتها هي التي تُطبَّق.','Grundlage sind die Listen von Bremen, Karlsruhe, Hamburg und Berlin. Deine Stadt kann mehr verlangen, und ihre Liste zählt.','Based on the lists of Bremen, Karlsruhe, Hamburg and Berlin. Your city may ask for more, and its list counts.'))+
    (out && uniOpt().syr ? usSrc([[UL.beirutMb,'Merkblatt Beirut (PDF)']]) : out ? usSrc([[UL.beirutMb,'Merkblatt Beirut (PDF)'],[L_AA.missions,ufT('السفارات','Botschaften','Embassies')]]) : usSrc([[USL.bremen,'Bremen'],[USL.karls,'Karlsruhe'],[USL.hamburg,'Hamburg'],[USL.berlin,'Berlin']]))+
    '<div class="row" style="margin-top:12px"><button class="btn soft sm" onclick="usPrint()">'+ic('download',14)+' '+ufT('اطبع القائمة','Liste drucken','Print the list')+'</button></div></div>';
}
function usPrint(){
  const d = usS().done, c = usCount();
  printDoc({ cover:false, title:usListTitle(), sub:c[0]+' / '+c[1],
    body:'<section dir="'+(LANG==='ar'?'rtl':'ltr')+'"><table><thead><tr><th class="no">✓</th><th>'+ufT('الورقة','Dokument','Document')+'</th><th>'+ufT('انتبه','Hinweis','Note')+'</th></tr></thead><tbody>'+usList().map(r=>'<tr><td class="no">'+(d[usKey(r[0])]?'☑':'☐')+'</td><td><b>'+r[1]+'</b>'+(usTerm(r)?'<br><span class="de">'+r[2]+'</span>':'')+'</td><td>'+r[3]+'</td></tr>').join('')+'</tbody></table></section>',
    sources: usView()==='in' ? ['service.bremen.de','karlsruhe.de','hamburg.de','service.berlin.de ('+UF_DATE+')'] : ['beirut.diplo.de — Merkblatt Studium (01/2026)','auswaertiges-amt.de ('+UF_DATE+')'] });
}

/* ---------- expiry date: when to apply, with calendar ---------- */
const usIso = t => new Date(t).toISOString().slice(0,10);
function usMinus(d,n){ const a = d.split('-').map(Number); return usIso(Date.UTC(a[0],a[1]-1,a[2]-n)); }
const usDe = d => '<span class="num" dir="ltr">'+d.split('-').reverse().join('.')+'</span>';
function usSetExp(v){ usS().exp = /^20\d\d-\d\d-\d\d$/.test(v) ? v : ''; save(); rerender(); }
function usExpHtml(){
  const e = usS().exp||'', n = e ? ufDays(e) : null, at = e ? usMinus(e,56) : '';
  let m = '';
  if(e){
    if(n<0) m = '<div class="note bad" style="margin-top:12px">'+ic('alert',16)+'<div>'+ufT('<b>التاريخ مضى.</b> هل قدّمت الطلب قبل هذا اليوم؟ إذا نعم، احتفظ بإثبات الإرسال. إذا لا، قدّم اليوم واطلب مساعدة فورًا.','<b>Das Datum ist vorbei.</b> Hast du vorher den Antrag gestellt? Dann heb den Nachweis gut auf. Wenn nicht, stell ihn heute und hol dir sofort Hilfe.','<b>The date has passed.</b> Did you apply before it? Then keep the proof safe. If not, apply today and get help right away.')+'</div></div>';
    else if(n<=56) m = '<div class="note warn" style="margin-top:12px">'+ic('alert',16)+'<div>'+ufT('باقي <b class="num">'+n+'</b> يوم. <b>قدّم الطلب الآن.</b>','Noch <b class="num">'+n+'</b> Tage. <b>Stell den Antrag jetzt.</b>','<b class="num">'+n+'</b> days left. <b>Apply now.</b>')+'</div></div>';
    else m = '<div class="note good" style="margin-top:12px">'+ic('check',16)+'<div>'+ufT('باقي <b class="num">'+n+'</b> يوم. قدّم الطلب حتى <b>'+usDe(at)+'</b> (قبل 8 أسابيع).','Noch <b class="num">'+n+'</b> Tage. Stell den Antrag bis <b>'+usDe(at)+'</b> (8 Wochen vorher).','<b class="num">'+n+'</b> days left. Apply by <b>'+usDe(at)+'</b> (8 weeks before).')+'</div></div>';
  }
  return '<div class="card pad-lg"><h2>'+ic('cal',20)+' '+ufT('متى تنتهي إقامتك؟','Wann läuft dein Aufenthalt ab?','When does your permit run out?')+'</h2><p class="muted small" style="margin:6px 0 12px">'+ufT('التاريخ مكتوب على البطاقة أو التأشيرة. اكتبه هنا ونقول لك متى تقدّم.','Das Datum steht auf der Karte oder dem Visum. Trag es ein, dann siehst du, wann du den Antrag stellen solltest.','The date is on your card or visa. Enter it and you will see when to apply.')+'</p>'+
    '<div class="field" style="max-width:260px"><label for="usExp">'+ufT('تاريخ الانتهاء','Gültig bis','Valid until')+'</label><input type="date" id="usExp" dir="ltr" value="'+esc(e)+'" onchange="usSetExp(this.value)"></div>'+m+
    (n!==null && n>=0 ? '<div class="row" style="margin-top:12px"><button class="btn soft sm" onclick="usCalSave()">'+ic('cal',14)+' '+ufT('احفظ التذكير في التقويم','Erinnerung in den Kalender','Add a reminder to my calendar')+'</button></div>' : '')+
    '<p class="small muted" style="margin-top:10px">'+ufT('يبقى التاريخ على هذا الجهاز فقط.','Das Datum bleibt nur auf diesem Gerät.','The date stays on this device only.')+'</p></div>';
}
function usIcs(){
  const e = usS().exp, n = ufDays(e), x = t=>String(t).replace(/\\/g,'\\\\').replace(/;/g,'\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n'), stamp = new Date().toISOString().replace(/[-:]|\.\d+/g,''), q = d=>d.replace(/-/g,'');
  const note = ufT('قدّم الطلب نفسه قبل أن تنتهي الإقامة، واحفظ إثبات الإرسال.','Stell den Antrag, bevor die Erlaubnis abläuft, und heb den Nachweis auf.','File the application before the permit runs out and keep the proof.');
  const ev = (id,d,t,al)=>['BEGIN:VEVENT','UID:kn-stay-'+id+'@karriere-navigator','DTSTAMP:'+stamp,'SEQUENCE:'+Math.floor(Date.now()/1000),'DTSTART;VALUE=DATE:'+q(d),'DTEND;VALUE=DATE:'+q(usMinus(d,-1)),'SUMMARY:'+x(t),'DESCRIPTION:'+x(note),'TRANSP:TRANSPARENT'].concat(...al.map(a=>['BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:'+a,'DESCRIPTION:'+x(t),'END:VALARM']),['END:VEVENT']);
  const L = []; if(n>56) L.push(ev('apply',usMinus(e,56),usSt()==='visa' ? ufT('قدّم طلب الإقامة','Aufenthaltserlaubnis beantragen','Apply for my residence permit') : ufT('قدّم طلب تمديد الإقامة','Aufenthaltserlaubnis verlängern: Antrag stellen','Apply to extend my residence permit'),['-P6DT15H','PT9H']));
  L.push(ev('end',e,ufT('تنتهي الإقامة اليوم','Aufenthaltserlaubnis läuft ab','Residence permit runs out'),['-P27DT15H','-P6DT15H']));
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Karriere Navigator//Stay//DE','CALSCALE:GREGORIAN','METHOD:PUBLISH'].concat(...L,['END:VCALENDAR']).map(ufFold).join('\r\n')+'\r\n';
}
async function usCalSave(){
  if(!usS().exp) return; const t = usIcs();
  if(await saveFile('Aufenthalt_Erinnerung.ics', new Blob([t],{type:'text/calendar;charset=utf-8'}), t)) toast(ufT('افتح الملف ليُضاف التذكير إلى تقويمك','Öffne die Datei, dann steht die Erinnerung im Kalender','Open the file to add the reminder to your calendar'));
}

/* ---------- inside page ---------- */
function usBox(w){ return '<div class="card pad-lg" id="usAns"><div class="note '+w.kind+'" style="margin-bottom:12px">'+ic(w.kind==='good'?'check':w.kind==='info'?'info':'alert',18)+'<div><b>'+w.t+'</b></div></div>'+uLi(w.l)+usSrc(w.s)+'</div>'; }
function usHelp(){
  return '<div class="card pad-lg"><h2>'+ufT('مساعدة مجانية','Kostenlose Hilfe','Free help')+'</h2>'+uLi([
    ufT('<b>مكتب الطلاب الدوليين</b> (<span class="de" dir="ltr">International Office</span>) في جامعتك: يعرف دائرة الأجانب في المدينة.','<b>International Office</b> deiner Hochschule: kennt die Ausländerbehörde vor Ort.','<b>International Office</b> at your university: knows the local foreigners office.'),
    ufT('<b>خدمة الطلاب</b> (<span class="de" dir="ltr">Studierendenwerk</span>): استشارة اجتماعية وبافوغ وسكن.','<b>Studierendenwerk:</b> Sozialberatung, BAföG und Wohnen.','<b>Studierendenwerk</b> (student services): social advice, BAföG and housing.'),
    ufT('<b>استشارة الهجرة</b>: ابحث عن مركز قريب منك في خريطة BAMF.','<b>Migrationsberatung:</b> Eine Stelle in deiner Nähe findest du in der Karte des BAMF.','<b>Migration advice:</b> find a centre near you on the BAMF map.')])+
    uLinks([[USL.navi,ufT('خريطة مراكز الاستشارة — BAMF','Beratungsstellen finden — BAMF','Find an advice centre — BAMF')]])+'</div>';
}
function usIn(){
  const st = usSt(), w = usWhat(st), T = {
    renew:()=>usAcc('renew', st==='stud'?ufT('كيف أمدّد إقامتي؟','Wie verlängere ich?','How do I extend my permit?'):ufT('كيف أطلب إقامة الدراسة؟','Wie beantrage ich die Studien-Erlaubnis?','How do I apply for the study permit?'), usRenew(st)),
    work:()=>usAcc('work', ufT('كم يُسمح لي أن أعمل؟','Wie viel darf ich arbeiten?','How much may I work?'), usWork(st)),
    money:()=>usAcc('money', ufT('كم يجب أن يكون معي من المال؟','Wie viel Geld muss ich nachweisen?','How much money do I have to prove?'), (st==='appl'?uNote('info',ufT('المبلغ التالي لإقامة الدراسة بعد القبول. أثناء إقامة التقديم (§ 17) المطلوب 1.091 € في الشهر.','Der folgende Betrag gilt für die Studien-Erlaubnis nach der Zulassung. Während der Bewerbung (§ 17) sind es 1.091 € im Monat.','The amount below is for the study permit after admission. While you are applying (§ 17) it is 1,091 € a month.')):'')+usMoney(false)),
    ins:()=>usAcc('ins', ufT('التأمين الصحي للطلاب','Krankenversicherung im Studium','Health insurance for students'), usIns()),
    chg:()=>usAcc('chg', ufT('غيّرت رأيي: تخصص آخر أو توقف','Ich will wechseln oder aufhören','I want to change or stop'), usChange()),
    baf:()=>usAcc('baf', ufT('هل يحق لي بافوغ (BAföG)؟','Bekomme ich BAföG?','Can I get BAföG?'), usBafog(st)),
    move:()=>usAcc('move', ufT('الجامعة في مدينة أخرى: هل يمكنني الانتقال؟','Uni in einer anderen Stadt: Darf ich umziehen?','University in another city: may I move?'), usMove()),
    prot:()=>usAcc('prot', ufT('المعيشة والشهادات الضائعة والتمديد','Lebensunterhalt, verlorene Zeugnisse, Verlängerung','Funds, lost certificates, extension'), usProtMore()),
    trav:()=>usAcc('trav', ufT('السفر خارج ألمانيا','Reisen ins Ausland','Travelling abroad'), usTravel()),
    after:()=>usAcc('after', ufT('بعد التخرج','Nach dem Abschluss','After graduation'), usAfter(st)) };
  const M = { stud:['renew','work','money','ins','chg','trav','baf','after'], visa:['renew','work','money','ins','chg','trav','baf','after'], appl:['renew','work','money','ins','after'], prot:['baf','move','prot','ins','after'], othr:['baf','ins','after'], asyl:['baf'], tour:[] };
  let h = '<div class="card pad-lg"><h2 style="margin-bottom:10px">'+ufT('ما نوع إقامتك الآن؟','Welchen Aufenthalt hast du jetzt?','What residence status do you have now?')+'</h2><div class="chiprow ausnav">'+
    usStatus().map(x=>'<button class="chip'+(st===x[0]?' on':'')+'" aria-pressed="'+(st===x[0])+'" onclick="usSet(\'st\',\''+x[0]+'\')">'+x[1]+(x[2]?' <span class="num small" dir="ltr">'+x[2]+'</span>':'')+'</button>').join('')+'</div>'+
    '<p class="small muted" style="margin-top:10px">'+ufT('رقم المادة (§) مكتوب على بطاقة الإقامة. معك جنسية دولة من الاتحاد الأوروبي؟ لا تحتاج إلى إقامة للدراسة.','Den Paragrafen (§) findest du auf deiner Karte. Mit EU-Staatsangehörigkeit brauchst du keine Aufenthaltserlaubnis zum Studieren.','The section number (§) is on your residence card. EU citizens do not need a permit to study.')+'</p></div>';
  if(!w) return h+'<div class="note info">'+ic('info',18)+'<div>'+ufT('اختر نوع إقامتك لترى ما يخصّك أنت فقط.','Wähle deinen Aufenthalt, dann siehst du nur, was für dich gilt.','Choose your status to see only what applies to you.')+'</div></div>';
  h += usBox(w);
  if(st==='tour') return h+'<div class="row"><button class="btn" onclick="usSetView(\'out\')">'+ic('globe',15)+' '+ufT('أوراق تأشيرة الدراسة','Zum Studienvisum','Papers for the study visa')+'</button></div>';
  if(st!=='asyl') h += usExpHtml();
  if(st==='stud'||st==='visa'||st==='appl') h += usListHtml();
  h += '<div><h2 style="margin-bottom:12px">'+ufT('أسئلة مهمة','Wichtige Fragen','Important questions')+'</h2>'+M[st].map(k=>T[k]()).join('')+'</div>';
  return h + usHelp();
}

/* ---------- outside page ---------- */
function usAdm(){ return [
  ['full',ufT('قبول نهائي من الجامعة','Feste Zulassung','Final admission')],
  ['cond',ufT('قبول بشرط: كورس لغة أو Studienkolleg','Zulassung mit Sprachkurs oder Studienkolleg','Admission with language course or Studienkolleg')],
  ['lang',ufT('مكان في كورس لغة فقط، بدون قبول','Nur Sprachkurs, noch keine Zulassung','Only a language course, no admission yet')],
  ['none',ufT('ما زلت أبحث عن جامعة','Ich suche noch eine Hochschule','Still looking for a university')]
]; }
function usVisa(ad){
  const none = ad==='none', T = {
    full:ufT('تأشيرة الدراسة','Visum zum Studium','Study visa'), cond:ufT('تأشيرة الدراسة (مع التحضير)','Visum zum Studium (mit Vorbereitung)','Study visa (with preparation)'),
    lang:ufT('تأشيرة كورس لغة للتحضير للدراسة','Visum für einen studienvorbereitenden Sprachkurs','Visa for a language course before studies'), none:ufT('تأشيرة التقديم على الدراسة','Visum zur Studienbewerbung','Visa to apply for studies') },
  P = { full:'§ 16b (1) AufenthG', cond:'§ 16b (1), (5) AufenthG', lang:'§ 16b (5) AufenthG', none:'§ 17 (2) AufenthG' };
  const right = { full:ufT('إذا حققت الشروط فلك حق فيها.','Wenn du alle Bedingungen erfüllst, hast du Anspruch darauf.','If you meet all conditions, you have a right to it.'),
    cond:ufT('لك حق فيها إذا كان معك إثبات المكان في الكورس أو Studienkolleg. بدون هذا الإثبات، أو مع شرط آخر، السفارة «يمكن» أن تعطيها، والقرار لها.','Mit nachgewiesenem Platz im Sprachkurs oder Studienkolleg hast du Anspruch. Ohne Nachweis oder bei einer anderen Bedingung entscheidet die Botschaft nach Ermessen.','You have a right to it with proof of your place on the course or in the Studienkolleg. Without proof, or with another condition, the embassy can decide either way.'),
    lang:ufT('السفارة «يمكن» أن تعطيها، وليست حقًا مضمونًا.','Die Botschaft entscheidet nach Ermessen, es gibt keinen Anspruch.','The embassy can decide either way; there is no right to it.'),
    none:ufT('السفارة «يمكن» أن تعطيها. يجب أن تحقق شروط الشهادة واللغة، أو أن تستطيع تحقيقها خلال هذه المدة.','Die Botschaft entscheidet nach Ermessen. Du musst die Bedingungen bei Schule und Sprache erfüllen oder in dieser Zeit erreichen können.','The embassy can decide either way. You must meet the school and language requirements, or be able to meet them within this time.') };
  return '<div class="card pad-lg" id="usAns"><h2>'+T[ad]+'</h2><p class="small muted"><span class="de" dir="ltr">'+P[ad]+'</span></p>'+
    usTab([
      [ufT('هل هي مضمونة؟','Anspruch?','Is it a right?'),right[ad]],
      [ufT('المال المطلوب','Geld','Money'),none?ufT('1.091 € في الشهر','1.091 € pro Monat','1,091 € per month'):ufT('992 € في الشهر، أي 11.904 € للسنة الأولى','992 € pro Monat, also 11.904 € für das erste Jahr','992 € per month, i.e. 11,904 € for the first year')],
      [ufT('المدة','Dauer','Duration'),none?ufT('حتى 9 أشهر','bis zu 9 Monate','up to 9 months'):ufT('تاريخ الانتهاء مكتوب على التأشيرة. بعدها تأخذ الإقامة من دائرة الأجانب في ألمانيا، وعادة تكون لسنتين في الدراسة.','Das Ende steht auf dem Visum. Danach bekommst du die Aufenthaltserlaubnis in Deutschland, für das Studium meist für zwei Jahre.','The end date is on the visa. After that you get a residence permit in Germany, usually for two years for a degree.')],
      [ufT('العمل','Arbeit','Work'),none?ufT('حتى 20 ساعة في الأسبوع','bis zu 20 Stunden pro Woche','up to 20 hours a week'):ufT('حتى 140 يوم عمل في السنة','bis zu 140 Arbeitstage im Jahr','up to 140 working days a year')]])+
    uNote('info',none?ufT('عندما تحصل على قبول، تحوّلها إلى إقامة دراسة في ألمانيا بدون أن ترجع إلى بلدك.','Mit einer Zulassung wechselst du in Deutschland zur Studien-Erlaubnis, ohne auszureisen.','Once admitted, you change to a study permit in Germany without leaving.'):ufT('المبلغ نفسه معلن رسميًا لسنة 2027. سفارتك هي التي تحدد المبلغ النهائي، فتحقّق قبل التحويل.','Der Betrag ist auch für 2027 offiziell bekannt gegeben. Entscheidend ist, was deine Botschaft verlangt: Prüfe es, bevor du Geld überweist.','The amount has officially been announced for 2027 too. What your embassy asks for counts: check before you transfer money.'))+
    uNote('warn',ufT('<b>لا تسافر بفيزا زيارة (شنغن)</b> لتدرس. لا يمكن تحويلها إلى إقامة دراسة في ألمانيا.','<b>Reise nicht mit einem Besuchsvisum (Schengen)</b> zum Studieren ein. Es wird in Deutschland nicht zur Studien-Erlaubnis.','<b>Do not enter on a visit (Schengen) visa</b> to study. It cannot become a study permit in Germany.'))+
    usSrc([[none?USL.p17:USL.p16b,none?'§ 17 AufenthG':'§ 16b AufenthG'],[USL.bmi,'Bundesanzeiger 31.08.2026'],[USL.v39,'§ 39 AufenthV']])+'</div>';
}
function usWhere(){
  const syr = uniOpt().syr;
  return '<div class="usegs" style="margin-bottom:10px">'+ufSeg(true,syr,ufT('أعيش في سوريا','Ich lebe in Syrien','I live in Syria'),"uniPathSet('syr',true)")+ufSeg(false,syr,ufT('في بلد آخر','In einem anderen Land','In another country'),"uniPathSet('syr',false)")+'</div>'+
  (syr ? uLi([
      ufT('من يعيش في سوريا يقدّم في <b>بيروت</b> أو <b>عمّان</b> أو <b>أربيل</b>. منذ 1 يونيو 2026 لا تُستقبل طلبات التأشيرة الطويلة في دمشق.','Wer in Syrien lebt, stellt den Antrag in <b>Beirut</b>, <b>Amman</b> oder <b>Erbil</b>. Seit 1. Juni 2026 nimmt Damaskus keine Anträge für nationale Visa an.','If you live in Syria, apply in <b>Beirut</b>, <b>Amman</b> or <b>Erbil</b>. Since 1 June 2026 Damascus has not accepted long-stay visa applications.'),
      ufT('التقديم في بيروت أونلاين فقط. اختر «لبنان» كبلد إقامة إذا لم تجد سوريا.','In Beirut nur online. Wähle „Libanon“ als Wohnsitzland, wenn Syrien nicht in der Liste steht.','Beirut accepts online applications only. Choose “Lebanon” as your country of residence if Syria is not listed.'),
      ufT('بعد فحص الملف يصلك خبر لحجز موعد البصمة. المعالجة بعد الموعد حتى 8 أسابيع، وقد تطول.','Nach der Prüfung bekommst du Bescheid, um den Termin für die Fingerabdrücke zu buchen. Danach dauert es bis zu 8 Wochen, manchmal länger.','After the check you are told how to book the fingerprint appointment. Processing then takes up to 8 weeks, sometimes longer.')])+
      uLinks([[UL.portalStudy,ufT('التقديم أونلاين','Online beantragen','Apply online')],[UL.beirutSyr,ufT('صفحة السوريين — سفارة بيروت','Seite für Syrien — Botschaft Beirut','Page for Syrians — Beirut embassy')],[UL.beirutMb,ufT('ورقة الشروط (PDF)','Merkblatt (PDF)','Leaflet (PDF)')]])
    : uLi([
      ufT('في السفارة أو القنصلية الألمانية المسؤولة عن البلد الذي تعيش فيه.','Bei der deutschen Botschaft oder dem Konsulat für das Land, in dem du lebst.','At the German embassy or consulate for the country where you live.'),
      ufT('ابدأ باكرًا. انتظار الموعد قد يطول أشهرًا في بعض البلدان.','Fang früh an. In manchen Ländern wartest du Monate auf einen Termin.','Start early. In some countries you wait months for an appointment.'),
      ufT('<b>بدون فيزا مسبقة:</b> مواطنو أستراليا وإسرائيل واليابان وكندا وكوريا الجنوبية ونيوزيلندا وبريطانيا وأمريكا يدخلون ويطلبون الإقامة في ألمانيا خلال 90 يومًا. مواطنو الاتحاد الأوروبي لا يحتاجون إلى شيء من هذا.','<b>Ohne Visum vorab:</b> Staatsangehörige von Australien, Israel, Japan, Kanada, Südkorea, Neuseeland, Großbritannien und den USA reisen ein und beantragen die Erlaubnis innerhalb von 90 Tagen in Deutschland. EU-Bürgerinnen und EU-Bürger brauchen nichts davon.','<b>No visa beforehand:</b> citizens of Australia, Israel, Japan, Canada, South Korea, New Zealand, the UK and the USA enter and apply for the permit in Germany within 90 days. EU citizens need none of this.')])+
      uLinks([[UL.portalStudy,ufT('التقديم أونلاين','Online beantragen','Apply online')],[L_AA.missions,ufT('ابحث عن سفارتك','Botschaft finden','Find your embassy')]])+usSrc([[USL.v41,'§ 41 AufenthV']]));
}
function usBlocked(){
  return uLi([
    ufT('تضع فيه مال سنة (عادة 11.904 €) وتسحب كل شهر المبلغ المحدد فقط.','Du zahlst Geld für ein Jahr ein (meist 11.904 €) und kannst jeden Monat nur den festen Betrag abheben.','You pay in money for a year (usually 11,904 €) and can only withdraw the fixed amount each month.'),
    ufT('وزارة الخارجية لا توصي بأي شركة. قارن الرسوم، وتأكد أن سفارتك تقبل الشركة.','Das Auswärtige Amt empfiehlt keinen Anbieter. Vergleiche die Gebühren und prüfe, ob deine Botschaft den Anbieter annimmt.','The Federal Foreign Office recommends no provider. Compare fees and check that your embassy accepts the provider.'),
    ufT('إذا رُفضت التأشيرة يكفي قرار الرفض لتستعيد المال.','Wird das Visum abgelehnt, reicht der Ablehnungsbescheid, um das Geld freizugeben.','If the visa is refused, the refusal letter is enough to release the money.')])+usSrc([[USL.sperr,'Auswärtiges Amt']]);
}
function usRefused(){
  return uLi([
    ufT('اقرأ سبب الرفض جيدًا: ما الذي كان ناقصًا أو غير مقنع؟','Lies die Begründung genau: Was fehlte, was war nicht überzeugend?','Read the reasons carefully: what was missing, what was not convincing?'),
    ufT('يمكنك تقديم <b>طلب جديد في أي وقت</b> مع أوراق أفضل.','Du kannst <b>jederzeit einen neuen Antrag</b> mit besseren Unterlagen stellen.','You can file <b>a new application at any time</b> with better papers.'),
    ufT('الاعتراض عند السفارة (<span class="de" dir="ltr">Remonstration</span>) <b>أُلغي منذ 1 يوليو 2025</b>. لا تدفع لأحد يعدك به.','Die Remonstration bei der Botschaft ist <b>seit 1. Juli 2025 abgeschafft</b>. Zahl niemandem Geld dafür.','The objection at the embassy (<span class="de">Remonstration</span>) was <b>abolished on 1 July 2025</b>. Do not pay anyone who offers it.'),
    ufT('الطريق القانوني هو دعوى أمام المحكمة الإدارية في برلين. المهلة مكتوبة في القرار. تكلم مع محامٍ بسرعة.','Rechtlich bleibt die Klage beim Verwaltungsgericht Berlin. Die Frist steht im Bescheid. Sprich schnell mit einer Anwältin oder einem Anwalt.','The legal way is a lawsuit at the Administrative Court in Berlin. The deadline is in the decision. Talk to a lawyer quickly.')])+usSrc([[USL.remon,'Auswärtiges Amt'],[USL.asylRem,'asyl.net']]);
}
function usArrive(){
  return '<ol class="usteps">'+[
    ufT('<b>سجّل عنوانك</b> خلال أسبوعين من دخولك السكن (<span class="de" dir="ltr">Anmeldung</span>).','<b>Wohnung anmelden</b>, innerhalb von zwei Wochen nach dem Einzug.','<b>Register your address</b> within two weeks of moving in (<span class="de">Anmeldung</span>).'),
    ufT('<b>رتّب التأمين الصحي</b>. تحتاجه للتسجيل في الجامعة.','<b>Krankenversicherung klären.</b> Du brauchst sie für die Einschreibung.','<b>Arrange health insurance.</b> You need it to enrol.'),
    ufT('<b>سجّل في الجامعة</b> (<span class="de" dir="ltr">Immatrikulation</span>).','<b>An der Hochschule einschreiben.</b>','<b>Enrol at the university</b> (<span class="de">Immatrikulation</span>).'),
    ufT('<b>اطلب الإقامة</b> من دائرة الأجانب قبل أن تنتهي التأشيرة.','<b>Aufenthaltserlaubnis beantragen</b>, bevor das Visum abläuft.','<b>Apply for the residence permit</b> before your visa runs out.')].map(x=>'<li>'+x+'</li>').join('')+'</ol>'+
  '<div class="row" style="margin-top:10px"><button class="btn soft sm" onclick="usArrived()">'+ic('home',14)+' '+ufT('افتح أوراق من وصل إلى ألمانيا','Unterlagen nach der Ankunft','Papers after arrival')+'</button></div>'+usSrc([[USL.bmg,'§ 17 BMG'],[USL.p81,'§ 81 AufenthG']]);
}
function usArrived(){ USVIEW = 'in'; usSet('st','visa'); window.scrollTo(0,0); }
function usOut(){
  const ad = usAd();
  let h = '<div class="card pad-lg"><h2 style="margin-bottom:10px">'+ufT('ماذا معك من الجامعة الآن؟','Was hast du schon?','What do you have so far?')+'</h2><div class="chiprow ausnav">'+
    usAdm().map(x=>'<button class="chip'+(ad===x[0]?' on':'')+'" aria-pressed="'+(ad===x[0])+'" onclick="usSet(\'ad\',\''+x[0]+'\')">'+x[1]+'</button>').join('')+'</div></div>';
  if(!ad) h += '<div class="note info">'+ic('info',18)+'<div>'+ufT('اختر وضعك لترى التأشيرة المناسبة وأوراقها.','Wähle aus, dann siehst du das passende Visum und die Unterlagen.','Choose one to see the right visa and its papers.')+'</div></div>';
  else h += usVisa(ad)+usListHtml();
  h += '<div><h2 style="margin-bottom:12px">'+ufT('أسئلة مهمة','Wichtige Fragen','Important questions')+'</h2>'+
    usAcc('where',ufT('أين أقدّم؟','Wo stelle ich den Antrag?','Where do I apply?'),usWhere())+
    usAcc('money',ufT('كم يجب أن يكون معي من المال؟','Wie viel Geld muss ich nachweisen?','How much money do I have to prove?'),usMoney(ad==='none'))+
    usAcc('block',ufT('كيف يعمل الحساب المغلق؟','Wie funktioniert das Sperrkonto?','How does the blocked account work?'),usBlocked())+
    usAcc('ref',ufT('رُفضت التأشيرة، ماذا أفعل؟','Visum abgelehnt, was jetzt?','Visa refused, what now?'),usRefused())+
    usAcc('arr',ufT('أول خطوات بعد الوصول','Erste Schritte nach der Ankunft','First steps after arrival'),usArrive())+'</div>';
  return h + '<div class="row" style="flex-wrap:wrap"><button class="btn soft" onclick="go(\'abroadUni\')">'+ic('globe',15)+' '+ufT('كل خطوات الدراسة في ألمانيا','Alle Schritte zum Studium','All steps to studying in Germany')+'</button></div>';
}

SCREENS.uniStay = function(){
  const v = usView();
  let h = pageHead(ufT('الإقامة والأوراق للطلاب','Aufenthalt und Unterlagen im Studium','Residence and papers for students'), ufT('ما يُسمح لك، وما تحتاجه من أوراق، ومتى تقدّم.','Was du darfst, welche Unterlagen du brauchst und wann du den Antrag stellst.','What you may do, which papers you need and when to apply.'), 'Aufenthalt');
  h += '<div class="wrap"><div class="flowtop">'+flowBackBtn('goalBack()')+'</div></div><div class="wrap stack-lg" style="padding-bottom:30px">';
  h += '<div class="usegs" role="group" style="align-self:flex-start">'+ufSeg('in',v,ufT('أنا في ألمانيا','Ich bin in Deutschland','I am in Germany'),"usSetView('in')")+ufSeg('out',v,ufT('أنا خارج ألمانيا','Ich bin im Ausland','I am abroad'),"usSetView('out')")+'</div>';
  h += v==='in' ? usIn() : usOut();
  h += '<p class="small muted">'+ufT('راجعنا المعلومات في '+UF_DATE+' من القوانين والمواقع الرسمية. القوانين تتغيّر، والقرار لدائرة الأجانب أو السفارة. هذه ليست استشارة قانونية.','Geprüft am '+UF_DATE+' anhand von Gesetzen und offiziellen Seiten. Regeln ändern sich, und es entscheidet die Ausländerbehörde oder Botschaft. Das ist keine Rechtsberatung.','Checked on '+UF_DATE+' against laws and official websites. Rules change, and the foreigners office or embassy decides. This is not legal advice.')+'</p>';
  return h + '</div>';
};
if(typeof PLAIN!=='undefined') PLAIN.uniStay = ['الإقامة والأوراق للطلاب','إقامة الدراسة، التمديد، العمل، فيزا الدراسة وأوراقها.','إقامة دراسة تمديد فيزا طالب جامعة 16b aufenthalt studium visum verlängerung sperrkonto fiktionsbescheinigung'];

/* goal «دراسة جامعية»: this page replaces the general tiles (work and Ausbildung keep theirs) */
(function(){
  const inT = ['uniStay','shield','الإقامة والأوراق','إقامة الدراسة، التمديد، العمل، المال، والتأمين'], outT = ['uniStay','shield','الإقامة والأوراق','أي فيزا تحتاج، قائمة أوراقها، المال، وأين تقدّم'];
  const _flow = SCREENS.flow;
  SCREENS.flow = function(g){
    if((g || (S.flow||{}).goal)!=='study') return _flow.apply(this, arguments);
    const a = FLOW_IN.slice(), b = FLOW_OUT.slice(); USVIEW = null;
    FLOW_IN.splice(0, FLOW_IN.length, ...a.map(t=> t[0]==='inPapers' ? inT : t));
    FLOW_OUT.splice(0, FLOW_OUT.length, ...b.filter(t=>t[0]!=='@papers').map(t=> t[0]==='visa' ? outT : t));
    try { return _flow.apply(this, arguments); }
    finally { FLOW_IN.splice(0, FLOW_IN.length, ...a); FLOW_OUT.splice(0, FLOW_OUT.length, ...b); }
  };
  Object.assign(window.I18N_DE, { 'الإقامة والأوراق':'Aufenthalt und Unterlagen', [inT[3]]:'Studien-Erlaubnis, Verlängerung, Arbeit, Geld und Versicherung', [outT[3]]:'Welches Visum, welche Unterlagen, wie viel Geld und wo beantragen', 'الإقامة والأوراق للطلاب':'Aufenthalt und Unterlagen im Studium', 'إقامة الدراسة، التمديد، العمل، فيزا الدراسة وأوراقها.':'Studien-Erlaubnis, Verlängerung, Arbeit, Studienvisum und Unterlagen.' });
  Object.assign(window.I18N_EN, { 'الإقامة والأوراق':'Residence and papers', [inT[3]]:'Study permit, extension, work, money and insurance', [outT[3]]:'Which visa, which papers, how much money and where to apply', 'الإقامة والأوراق للطلاب':'Residence and papers for students', 'إقامة الدراسة، التمديد، العمل، فيزا الدراسة وأوراقها.':'Study permit, extension, work, study visa and its papers.' });
})();

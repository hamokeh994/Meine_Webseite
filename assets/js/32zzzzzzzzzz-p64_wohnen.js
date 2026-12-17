/* ===== p64 · «السكن والـWG» — ordered by where the person is now (inside / outside Germany) =====
   Nothing from the old page is removed: the audience card, WG-Gesucht, the terms, the papers and the safety card stay.
   Added: in/out switch, «your way to a home» in four steps, where to search (grouped, order changes with in/out),
   «before you pay a single euro» (Verbraucherzentrale), and all sources.
   Every link was opened on 17.12.2026. Immonet is left out on purpose: it now redirects to Immowelt.
   Sources: Verbraucherzentrale «Fake-Wohnungen im Internet» (Stand 07.08.2026); § 551 BGB (Kaution); § 17 BMG (Anmeldung);
   inberlinwohnen.de (7 state-owned companies, many flats need a WBS); STW Hamburg (apply only through the online portal). ===== */
const WH_DATE = '17.12.2026';
const WHL = {
  is24:'https://www.immobilienscout24.de/suchen-finden-einziehen/suche.html',
  iw:'https://www.immowelt.de/suche/wohnungen/mieten',
  ka:'https://www.kleinanzeigen.de/s-immobilien/c195',
  wgw:'https://www.wg-gesucht.de/mietwohnungen',
  wg:'https://www.wg-gesucht.de',
  ms:'https://www.meinestadt.de/deutschland/immobilien/wohnungen',
  wglk:'https://wohnglueck.de/service/wohnung-mieten',
  wf:'https://wunderflats.com',
  ha:'https://housinganywhere.com',
  saga:'https://www.saga.hamburg',
  ibw:'https://inberlinwohnen.de',
  stw:'https://www.stwhh.de/wohnen-fuer-studierende-und-auszubildende',
  vz:'https://www.verbraucherzentrale.de/node/27576',
  bgb:'https://www.gesetze-im-internet.de/bgb/__551.html',
  bmg:'https://www.gesetze-im-internet.de/bmg/__17.html'
};
var WHVIEW = null;   // 'in' | 'out' — null: follow the answer from the home page
function whView(){ return WHVIEW || flowLoc() || 'in'; }
function whSetView(v){ WHVIEW = v; rerender(); }
const whA = (u,t) => '<a class="linkbtn" href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+t+' '+ic('ext',11)+'</a>';

/* ---------- 1. your way to a home, four steps ---------- */
function whStepData(v){
  const S4 = v==='out' ? [
    [ufT('ابدأ بسكن مؤقت','Starte mit einer Übergangslösung','Start with a temporary place'),
     ufT('لأول أشهر: شقة أو غرفة مفروشة لمدة محددة، أو سكن الطلاب والمتدربين إذا كنت ستدرس أو تتدرّب. هذه تستطيع حجزها من خارج ألمانيا.','Für die ersten Monate: eine möblierte Wohnung oder ein Zimmer auf Zeit, oder ein Wohnheim für Studierende und Azubis. Das kannst du aus dem Ausland buchen.','For the first months: a furnished flat or room for a fixed time, or a student or trainee residence. You can book these from abroad.')],
    [ufT('شاهد السكن قبل أي اتفاق','Schau dir die Wohnung vorher an','See the place before you agree')],
    [ufT('لا تحوّل أي مبلغ قبل العقد','Keine Zahlung vor dem Vertrag','No payment before the contract')],
    [ufT('بعد الوصول: سجّل عنوانك، ثم ابحث بهدوء','Nach der Ankunft: anmelden, dann in Ruhe suchen','After arrival: register, then search calmly')]
  ] : [
    [ufT('جهّز ملفك قبل البحث','Bereite deine Unterlagen vor','Get your papers ready first')],
    [ufT('ابحث كل يوم في أكثر من مكان','Such jeden Tag an mehreren Stellen','Search every day in several places')],
    [ufT('عاين السكن بنفسك واقرأ العقد','Besichtige selbst und lies den Vertrag','View the place yourself and read the contract')],
    [ufT('بعد التوقيع: سجّل عنوانك','Nach der Unterschrift: Wohnung anmelden','After signing: register your address')]
  ];
  const D = v==='out' ? [
    S4[0][1],
    ufT('اطلب معاينة بمكالمة فيديو، أو اطلب من شخص تثق به في ألمانيا أن يرى السكن عنك.','Bitte um eine Besichtigung per Videoanruf, oder bitte eine Person deines Vertrauens in Deutschland, sie für dich anzusehen.','Ask for a viewing by video call, or ask someone you trust in Germany to look at it for you.'),
    ufT('من خارج ألمانيا أنت هدف سهل للنصب. الكفالة تُدفع فقط بعد توقيع العقد.','Aus dem Ausland bist du ein leichtes Ziel für Betrug. Die Kaution zahlst du erst nach der Unterschrift.','From abroad you are an easy target for fraud. You pay the deposit only after signing.'),
    ufT('خذ من المؤجّر «إفادة المؤجّر» وسجّل عنوانك خلال أسبوعين. بعدها ابحث عن سكن دائم وأنت في ألمانيا.','Lass dir die Wohnungsgeberbestätigung geben und melde dich innerhalb von zwei Wochen an. Dann such vor Ort eine feste Wohnung.','Get the landlord confirmation and register within two weeks. Then look for a long-term home on site.')
  ] : [
    ufT('هوية أو إقامة، إثبات دخل، تقرير SCHUFA، ورسالة تعريف قصيرة. ضعها في ملف PDF واحد لتردّ بسرعة.','Ausweis oder Aufenthaltstitel, Einkommensnachweis, SCHUFA-Auskunft und ein kurzer Text über dich. Alles in einer PDF, damit du schnell antworten kannst.','ID or residence permit, proof of income, SCHUFA report and a short text about you. Put it in one PDF so you can reply fast.'),
    ufT('المنصات الكبيرة وشركات السكن التابعة للمدينة. فعّل تنبيه البحث، فالعروض الجيدة تذهب خلال ساعات.','Große Portale und die städtischen Wohnungsgesellschaften. Stell einen Suchauftrag ein: Gute Angebote sind in Stunden weg.','The big portals and the city housing companies. Turn on search alerts: good offers go within hours.'),
    ufT('لا توقّع شيئًا لم تفهمه. اسأل عن الإيجار الشامل (Warmmiete) وعن الكفالة قبل التوقيع.','Unterschreib nichts, was du nicht verstehst. Frag vorher nach der Warmmiete und der Kaution.','Don’t sign what you don’t understand. Ask about the warm rent and the deposit first.'),
    ufT('خذ «إفادة المؤجّر» وسجّل عنوانك خلال أسبوعين. بدونها لا تكتمل معاملات أخرى.','Hol dir die Wohnungsgeberbestätigung und melde dich innerhalb von zwei Wochen an. Ohne sie geht vieles andere nicht.','Get the landlord confirmation and register within two weeks. Without it, many other steps stop.')
  ];
  return S4.map((x,i)=>[x[0],D[i]]);
}
function whSteps(v){
  const R = whStepData(v);
  return '<div class="card pad-lg"><h2 style="margin-bottom:4px">'+ufT('طريقك إلى سكن','Dein Weg zur Wohnung','Your way to a home')+'</h2>'+
    '<p class="small muted">'+(v==='out'?ufT('أنت خارج ألمانيا الآن.','Du bist gerade im Ausland.','You are abroad right now.'):ufT('أنت في ألمانيا الآن.','Du bist gerade in Deutschland.','You are in Germany right now.'))+'</p>'+
    '<ol class="whsteps">'+R.map((s,i)=>'<li><span class="phno">'+(i+1)+'</span><div><b>'+s[0]+'</b><p class="small muted">'+s[1]+'</p></div></li>').join('')+'</ol>'+
    '<p class="small ussrc"><span class="muted">'+ufT('المصدر:','Quelle:','Source:')+'</span> '+whA(WHL.bmg,'<span dir="ltr">§ 17 BMG</span>')+' '+whA(WHL.vz,'<span dir="ltr">Verbraucherzentrale</span>')+'</p></div>';
}

/* ---------- 2. where to search ---------- */
function whTile(name, desc, url, tag){
  return '<div class="whp"><div class="row" style="justify-content:space-between; align-items:baseline; gap:6px"><b dir="ltr">'+name+'</b>'+(tag?'<span class="pill">'+tag+'</span>':'')+'</div>'+
    '<p>'+desc+'</p>'+whA(url, ufT('افتح الموقع','Seite öffnen','Open the site'))+'</div>';
}
/* one list for the page, the print and the Word file: [title, short line, sites [name, text, url, tag], note] */
function whSiteData(){
  return {
    big:[ufT('المنصات الكبيرة للشقق','Große Wohnungsportale','Big flat portals'), ufT('أكثر العروض موجودة هنا. ابحث في أكثر من منصة.','Hier sind die meisten Angebote. Such auf mehreren Portalen.','Most offers are here. Search on more than one.'), [
      ['ImmoScout24', ufT('الأكبر في ألمانيا: شقق وبيوت للإيجار والشراء.','Das größte Portal: Wohnungen und Häuser zur Miete und zum Kauf.','The largest: flats and houses to rent and to buy.'), WHL.is24],
      ['Immowelt', ufT('ثاني أشهر منصة. موقع Immonet صار جزءًا منها.','Das zweitgrößte Portal. Immonet gehört jetzt dazu.','The second best-known portal. Immonet is now part of it.'), WHL.iw],
      ['Kleinanzeigen', ufT('إعلانات كثيرة من أشخاص مباشرة (قسم Immobilien). انتبه أكثر هنا من النصب.','Viele Anzeigen direkt von Privatleuten (Rubrik Immobilien). Hier besonders auf Betrug achten.','Many ads straight from private people (Immobilien section). Watch out for fraud here especially.'), WHL.ka],
      ['WG-Gesucht', ufT('قسم الشقق للإيجار في WG-Gesucht.','Die Mietwohnungen bei WG-Gesucht.','The rental flats section of WG-Gesucht.'), WHL.wgw, ufT('شقق','Wohnungen','Flats')],
      ['meinestadt.de', ufT('بحث حسب المدينة أو الرمز البريدي، مع عروض بـ WBS وبدونه.','Suche nach Ort oder PLZ, Angebote mit und ohne WBS.','Search by town or postcode, offers with and without a WBS.'), WHL.ms],
      ['Wohnglück', ufT('خيار إضافي للبحث عن شقة للإيجار.','Eine weitere Möglichkeit für Mietwohnungen.','One more place to find a flat to rent.'), WHL.wglk]]],
    wg:[ufT('غرفة في سكن مشترك (WG)','Zimmer in einer WG','A room in a shared flat (WG)'), ufT('أرخص وأسرع، ومناسب لأول سكن.','Günstiger und schneller, gut für den Anfang.','Cheaper and faster, good for a start.'), [
      ['WG-Gesucht', ufT('أكبر منصة في ألمانيا للغرف في سكن مشترك. فيها: WG-Zimmer (غرفة في سكن مشترك)، 1-Zimmer-Wohnung (شقة غرفة واحدة)، Wohnung (شقة)، Haus (بيت). مجانية للباحثين.','Das größte Portal für WG-Zimmer. Dazu 1-Zimmer-Wohnungen, Wohnungen und Häuser. Für Suchende kostenlos.','Germany’s largest site for rooms in shared flats, plus 1-room flats, flats and houses. Free for people searching.'), WHL.wg]]],
    temp:[ufT('سكن مفروش ومؤقت','Möbliert und auf Zeit','Furnished and temporary'), ufT('مفيد للقادمين الجدد: تحجز من الخارج وتسكن فورًا. غالبًا أغلى من سكن عادي.','Gut für Neuankömmlinge: aus dem Ausland buchen und sofort einziehen. Meist teurer als normales Wohnen.','Good for newcomers: book from abroad and move straight in. Usually pricier than a normal flat.'), [
      ['Wunderflats', ufT('شقق مفروشة لأشهر. تُحجز من أي مكان.','Möblierte Wohnungen für Monate. Von überall buchbar.','Furnished flats for months. Bookable from anywhere.'), WHL.wf],
      ['HousingAnywhere', ufT('غرف وشقق مفروشة لمدة متوسطة، وكثير منها للطلاب.','Möblierte Zimmer und Wohnungen für mittlere Zeit, viele für Studierende.','Furnished rooms and flats for medium stays, many for students.'), WHL.ha]]],
    city:[ufT('شركات السكن التابعة للمدينة','Städtische Wohnungsgesellschaften','City-owned housing companies'), ufT('إيجارات معقولة غالبًا. كثير من شققها تحتاج شهادة WBS.','Oft faire Mieten. Viele Wohnungen nur mit WBS.','Often fair rents. Many flats need a WBS.'), [
      ['SAGA', ufT('أكبر مؤجّر في هامبورغ. العروض الحالية والتسجيل على موقعها.','Hamburgs größte Vermieterin. Aktuelle Angebote und Registrierung auf der Seite.','Hamburg’s largest landlord. Current offers and sign-up on the site.'), WHL.saga, 'Hamburg'],
      ['inberlinwohnen', ufT('بوابة واحدة لشركات السكن السبع التابعة لولاية برلين.','Ein Portal für die sieben landeseigenen Wohnungsgesellschaften.','One portal for Berlin’s seven state-owned housing companies.'), WHL.ibw, 'Berlin']],
      ufT('في مدينة أخرى؟ ابحث عن «städtische Wohnungsgesellschaft» مع اسم مدينتك.','Andere Stadt? Such nach «städtische Wohnungsgesellschaft» und dem Namen deiner Stadt.','Another city? Search for «städtische Wohnungsgesellschaft» and your city’s name.')],
    stud:[ufT('سكن الطلاب والمتدربين','Wohnheime für Studierende und Azubis','Housing for students and trainees'), ufT('من أرخص الخيارات. قدّم مبكرًا لأن الانتظار قد يطول.','Eine der günstigsten Lösungen. Bewirb dich früh, die Wartezeit kann lang sein.','One of the cheapest options. Apply early, the wait can be long.'), [
      ['Studierendenwerk Hamburg', ufT('غرف وشقق صغيرة للطلاب والمتدربين. التقديم عبر البوابة الإلكترونية فقط.','Zimmer und Apartments für Studierende und Azubis. Bewerbung nur über das Online-Portal.','Rooms and small flats for students and trainees. Apply only through the online portal.'), WHL.stw, 'Hamburg']],
      ufT('في كل مدينة جامعية «Studierendenwerk» خاص بها. ابحث عن اسمه مع اسم مدينتك.','Jede Hochschulstadt hat ihr eigenes Studierendenwerk. Such nach «Studierendenwerk» und deiner Stadt.','Every university town has its own Studierendenwerk. Search for «Studierendenwerk» and your city.')]
  };
}
function whOrder(v){ return v==='out' ? ['temp','stud','wg','big','city'] : ['big','wg','city','stud','temp']; }
function whGroups(wgCard){
  const D = whSiteData(), G = {};
  Object.keys(D).forEach(k=>{
    const d = D[k];
    G[k] = { t:d[0], s:d[1], h: k==='wg' ? wgCard : '<div class="whgrid">'+d[2].map(x=>whTile(x[0],x[1],x[2],x[3])).join('')+'</div>'+(d[3]?uNote('info',d[3]):'') };
  });
  return G;
}
function whWhere(wgCard){
  const v = whView(), G = whGroups(wgCard);
  const order = whOrder(v);
  return '<div id="wh_where"><h2 style="margin-bottom:4px">'+ufT('أين تبحث؟','Wo suchen?','Where to search')+'</h2>'+
    '<p class="small muted" style="margin-bottom:12px">'+(v==='out'?ufT('مرتّبة لمن هو خارج ألمانيا: الأنسب لك أولًا.','Sortiert für Menschen im Ausland: das Passende zuerst.','Sorted for people abroad: the best fit first.'):ufT('مرتّبة لمن هو في ألمانيا: الأنسب لك أولًا.','Sortiert für Menschen in Deutschland: das Passende zuerst.','Sorted for people in Germany: the best fit first.'))+'</p>'+
    '<div class="stack">'+order.map((k,i)=>'<section class="whgrp"><div class="whhead"><span class="whno">'+(i+1)+'</span><div><h3>'+G[k].t+'</h3><p class="small muted">'+G[k].s+'</p></div></div>'+G[k].h+'</section>').join('')+'</div></div>';
}

/* ---------- 3. before you pay a single euro (Verbraucherzentrale) ---------- */
function whPayData(){ return [
      ufT('<b>الكفالة (Kaution)</b> تدفعها فقط إذا كانت مكتوبة في العقد، وبعد توقيعه. حدّها ثلاثة أضعاف الإيجار الأساسي، ويحق لك تقسيطها على 3 دفعات شهرية، أولها مع بداية الإيجار.','<b>Die Kaution</b> zahlst du nur, wenn sie im Vertrag steht, und erst nach der Unterschrift. Höchstens drei Kaltmieten, und du darfst sie in drei Monatsraten zahlen; die erste zu Beginn des Mietverhältnisses.','<b>The deposit (Kaution)</b> is paid only if the contract says so, and only after signing. At most three months’ base rent, and you may pay it in three monthly parts, the first when the tenancy starts.'),
      ufT('«رسوم حجز» أو «رسوم معاينة» أو مال مقابل «وضعك في القائمة»: علامة خطر.','«Reservierungsgebühr», «Besichtigungsgebühr» oder Geld für einen Platz auf der Liste: ein Warnsignal.','A «reservation fee», «viewing fee» or money to «get on the list»: a warning sign.'),
      ufT('لا ترسل صورة هويتك بالإيميل لمؤجّر لا تعرفه. قد تُستخدم باسمك.','Schick keine Kopie deines Ausweises per E-Mail an Unbekannte. Sie kann in deinem Namen missbraucht werden.','Don’t email a copy of your ID to someone you don’t know. It can be misused in your name.'),
      ufT('وصلك إيميل باسم المنصة فيه رابط لتسجيل الدخول؟ لا تضغطه. افتح المنصة من تطبيقها أو عنوانها المعروف.','Eine E-Mail im Namen des Portals mit Link zum Einloggen? Nicht klicken. Öffne das Portal über die App oder die bekannte Adresse.','An email in the portal’s name with a login link? Don’t click. Open the portal through its app or its known address.'),
      ufT('سعر أقل بكثير من السوق؟ قارنه مع «Mietspiegel» مدينتك، وابحث عن صور الإعلان بالبحث العكسي عن الصور.','Viel zu billig? Vergleich mit dem Mietspiegel deiner Stadt und prüf die Fotos mit einer umgekehrten Bildersuche.','Far below market price? Compare with your city’s Mietspiegel and check the photos with a reverse image search.'),
      ufT('منصات مثل Airbnb أو eBay أو booking.com لا تدير معاينة الشقق المؤجّرة ولا دفع كفالتها. من يطلب ذلك عبرها: انتبه.','Airbnb, eBay oder booking.com wickeln keine Besichtigungen oder Kautionen für Mietwohnungen ab. Wer das so will: Vorsicht.','Airbnb, eBay or booking.com don’t handle viewings or deposits for rental flats. If someone asks for that: be careful.')
  ]; }
function whPay(){
  const v = whView();
  return '<div class="card pad-lg"><h3>'+ufT('قبل أن تدفع أي يورو','Bevor du auch nur einen Euro zahlst','Before you pay a single euro')+'</h3>'+
    (v==='out' ? uNote('warn',ufT('<b>لا تحوّل أي مال (كفالة أو إيجار أو رسوم) لسكن لم تره بعينك أو بعين شخص تثق به.</b> من أشهر أساليب النصب: «المالك» يقول إنه خارج البلد وسيرسل المفتاح بالبريد بعد أن تدفع.','<b>Überweise kein Geld (Kaution, Miete oder Gebühren) für eine Wohnung, die weder du noch eine Vertrauensperson gesehen hat.</b> Eine bekannte Masche: Der «Vermieter» sagt, er sei im Ausland und schicke den Schlüssel nach der Zahlung per Post.','<b>Don’t transfer any money (deposit, rent or fees) for a place that neither you nor someone you trust has seen.</b> A well-known scam: the «landlord» says they are abroad and will post the key after you pay.')) : '')+
    '<div style="margin-top:12px">'+uLi(whPayData())+'</div>'+
    '<p class="small ussrc"><span class="muted">'+ufT('المصدر:','Quelle:','Source:')+'</span> '+whA(WHL.vz,'<span dir="ltr">Verbraucherzentrale (07.08.2026)</span>')+' '+whA(WHL.bgb,'<span dir="ltr">§ 551 BGB</span>')+'</p></div>';
}

/* ---------- the page: old content kept, new parts placed around it ---------- */
(function(){
  const _w = SCREENS.wohnen, after = _w.after;
  SCREENS.wohnen = function(a){
    let h = _w(a);
    const v = whView();
    // 1) switch + four steps right at the start (before «مين أنت؟»)
    const m = h.match(/<div class="wrap stack-lg"[^>]*>/);
    if(m) h = h.replace(m[0], m[0]+
      '<div class="usegs" role="group" style="align-self:flex-start">'+ufSeg('in',v,ufT('أنا في ألمانيا','Ich bin in Deutschland','I am in Germany'),"whSetView('in')")+ufSeg('out',v,ufT('أنا خارج ألمانيا','Ich bin im Ausland','I am abroad'),"whSetView('out')")+'</div>'+
      whSteps(v));
    // 2) the WG-Gesucht card moves into «أين تبحث؟» (kept as it is)
    const i = h.indexOf('<div class="entity"><div class="body">'), j = i>=0 ? h.indexOf('<div class="grid c2">', i) : -1;
    if(i>=0 && j>i) h = h.slice(0,i) + whWhere(h.slice(i,j)) + h.slice(j);
    // 3) «before you pay» right after the safety card
    const k = 'معاملات أخرى.</div></div></div>', p = h.indexOf(k);
    if(p>=0) h = h.slice(0,p+k.length) + whPay() + h.slice(p+k.length);
    // 4) all sources
    const old = srcBlock([[L_WG,'WG-Gesucht.de']]);
    h = h.replace(old, srcBlock([[WHL.is24,'ImmoScout24'],[WHL.iw,'Immowelt'],[WHL.ka,'Kleinanzeigen — Immobilien'],[L_WG,'WG-Gesucht.de'],[WHL.ms,'meinestadt.de'],[WHL.wglk,'Wohnglück'],
      [WHL.wf,'Wunderflats'],[WHL.ha,'HousingAnywhere'],[WHL.saga,'SAGA Hamburg'],[WHL.ibw,'inberlinwohnen.de'],[WHL.stw,'Studierendenwerk Hamburg'],
      [WHL.vz,'Verbraucherzentrale — Fake-Wohnungen'],[WHL.bgb,'§ 551 BGB — Mietsicherheit'],[WHL.bmg,'§ 17 BMG — Anmeldung']]));
    h = h.replace('<div class="note info">'+ic('info',18)+'<div>'+esc(DISC_SHORT_AR),
      '<p class="small muted">'+ufT('فتحنا كل الروابط وراجعنا المعلومات في '+WH_DATE+'. المواقع والشروط قد تتغيّر.','Alle Links geöffnet und geprüft am '+WH_DATE+'. Seiten und Bedingungen können sich ändern.','All links opened and checked on '+WH_DATE+'. Sites and conditions can change.')+'</p>'+
      '<div class="note info">'+ic('info',18)+'<div>'+esc(DISC_SHORT_AR));
    return h;
  };
  if(after) SCREENS.wohnen.after = after;

})();
if(typeof PLAIN!=='undefined' && PLAIN.wohnen) PLAIN.wohnen[2] += ' immoscout immowelt kleinanzeigen meinestadt wunderflats housinganywhere saga inberlinwohnen studierendenwerk wohnheim kaution betrug';

/* ---------- print and Word: the whole guide, in the page language, for the chosen place (in / out) ---------- */
function whTerms(){ return [
  ['Kaltmiete', ufT('الإيجار الأساسي بلا تكاليف','Grundmiete ohne Nebenkosten','Base rent without extra costs')],
  ['Warmmiete', ufT('الإيجار مع التكاليف الإضافية. هذا الرقم الذي يهمّك','Miete mit Nebenkosten. Diese Zahl zählt','Rent including extra costs. This is the number that matters')],
  ['Nebenkosten', ufT('تكاليف التشغيل: ماء، تدفئة، نظافة، قمامة','Betriebskosten: Wasser, Heizung, Reinigung, Müll','Running costs: water, heating, cleaning, rubbish')],
  ['Kaution', ufT('الكفالة. قانونيًا لا تتجاوز ثلاثة أضعاف الإيجار الأساسي','Mietsicherheit. Höchstens drei Kaltmieten','Deposit. By law at most three months’ base rent')],
  ['Provision', ufT('عمولة الوسيط','Gebühr für den Makler','Agent’s fee')],
  ['Staffelmiete', ufT('إيجار يرتفع تلقائيًا في مواعيد محددة في العقد','Miete steigt automatisch zu festen Terminen','Rent rises automatically on dates set in the contract')],
  ['Nachmieter', ufT('من يحلّ محل المستأجر الحالي','Person, die die Wohnung vom jetzigen Mieter übernimmt','Person who takes over from the current tenant')],
  ['Möbliert', ufT('مفروشة','mit Möbeln','furnished')]
]; }
function whDocs(){ return [
  ufT('نسخة من الهوية أو الإقامة','Kopie von Ausweis oder Aufenthaltstitel','Copy of your ID or residence permit'),
  ufT('إثبات دخل، أو عقد عمل، أو عقد تدريب','Einkommensnachweis, Arbeits- oder Ausbildungsvertrag','Proof of income, or a work or training contract'),
  ufT('تقرير SCHUFA. يُطلب كثيرًا للشقق','SCHUFA-Auskunft. Wird oft verlangt','SCHUFA credit report. Often asked for'),
  ufT('إفادة بعدم وجود إيجار متأخر من المؤجّر السابق (Mietschuldenfreiheitsbescheinigung)','Mietschuldenfreiheitsbescheinigung vom letzten Vermieter','Letter from your last landlord that you owe no rent (Mietschuldenfreiheitsbescheinigung)'),
  ufT('كفيل عند الحاجة (Bürge). شائع للطلاب','Bürgschaft, falls nötig. Häufig bei Studierenden','A guarantor if needed (Bürge). Common for students'),
  ufT('رسالة تعريف قصيرة عن نفسك. مهمة جدًا في طلبات WG','Kurzer Text über dich. Bei WGs sehr wichtig','A short text about yourself. Very important for WGs')
]; }
function whSigns(){ return [
  ufT('يطلب تحويل الكفالة قبل المعاينة.','Kaution soll vor der Besichtigung überwiesen werden.','Asks for the deposit before a viewing.'),
  ufT('يقول إنه خارج البلد وسيرسل المفتاح بالبريد بعد الدفع.','Sagt, er sei im Ausland und schicke den Schlüssel nach der Zahlung.','Says they are abroad and will post the key after payment.'),
  ufT('يرفض المعاينة أو مكالمة الفيديو بحجج متغيرة.','Lehnt Besichtigung oder Videoanruf mit wechselnden Ausreden ab.','Refuses a viewing or video call with changing excuses.'),
  ufT('سعر أقل بكثير من السوق في مكان مرغوب.','Preis weit unter Markt in guter Lage.','Price far below market in a popular area.'),
  ufT('يطلب الدفع بخدمات تحويل أموال أو بطاقات مسبقة الدفع أو عملات رقمية.','Will Zahlung per Geldtransfer-Dienst, Prepaid-Karte oder Kryptowährung.','Wants payment by money transfer service, prepaid card or crypto.'),
  ufT('لا يعطيك عنوانًا كاملًا أو اسمًا حقيقيًا قبل الدفع.','Nennt vor der Zahlung keine volle Adresse und keinen echten Namen.','Won’t give a full address or real name before payment.'),
  ufT('يضغط عليك لتقرّر اليوم.','Setzt dich unter Druck, heute zu entscheiden.','Pushes you to decide today.'),
  ufT('عقد بلا اسم مؤجّر واضح وبلا عنوان. لا توقّعه.','Vertrag ohne klaren Vermieter und ohne Adresse. Nicht unterschreiben.','A contract with no clear landlord and no address. Don’t sign it.')
]; }
const whPlain = h => String(h).replace(/<[^>]+>/g,'').replace(/&amp;/g,'&');
function whSources(){ return [
  'ImmoScout24: '+WHL.is24, 'Immowelt: '+WHL.iw, 'Kleinanzeigen: '+WHL.ka, 'WG-Gesucht: '+WHL.wg, 'meinestadt.de: '+WHL.ms, 'Wohnglück: '+WHL.wglk,
  'Wunderflats: '+WHL.wf, 'HousingAnywhere: '+WHL.ha, 'SAGA Hamburg: '+WHL.saga, 'inberlinwohnen.de: '+WHL.ibw, 'Studierendenwerk Hamburg: '+WHL.stw,
  'Verbraucherzentrale, Fake-Wohnungen (07.08.2026): '+WHL.vz, '§ 551 BGB: '+WHL.bgb, '§ 17 BMG: '+WHL.bmg
]; }
function whTitle(){ return ufT('السكن في ألمانيا','Wohnen in Deutschland','Housing in Germany'); }
function whSub(v){ return (v==='out'?ufT('لمن هو خارج ألمانيا','Für Menschen im Ausland','For people abroad'):ufT('لمن هو في ألمانيا','Für Menschen in Deutschland','For people in Germany'))+' · '+ufT('تمت المراجعة','Geprüft','Checked')+' '+WH_DATE; }
wohnBody = function(){
  const v = whView(), D = whSiteData(), li = a => '<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
  return '<section><h2>'+ufT('طريقك إلى سكن','Dein Weg zur Wohnung','Your way to a home')+'</h2><div class="box"><ol>'+whStepData(v).map(s=>'<li><b>'+s[0]+'</b>: '+s[1]+'</li>').join('')+'</ol></div></section>'+
    '<section><h2>'+ufT('أين تبحث؟','Wo suchen?','Where to search')+'</h2>'+whOrder(v).map(k=>'<div class="box"><b>'+D[k][0]+'</b><div class="meta">'+D[k][1]+'</div><ul>'+
      D[k][2].map(x=>'<li><b>'+esc(x[0])+(x[3]?' ('+x[3]+')':'')+'</b>: '+x[1]+'<div class="meta de" dir="ltr">'+esc(x[2])+'</div></li>').join('')+'</ul>'+(D[k][3]?'<div class="meta">'+D[k][3]+'</div>':'')+'</div>').join('')+'</section>'+
    '<section class="pagebreak"><h2>'+ufT('المصطلحات التي تحدد ما تدفعه','Begriffe, die bestimmen, was du zahlst','Terms that decide what you pay')+'</h2><table>'+whTerms().map(r=>'<tr><td class="de">'+r[0]+'</td><td>'+r[1]+'</td></tr>').join('')+'</table></section>'+
    '<section><h2>'+ufT('الأوراق التي تُطلب عادةً','Unterlagen, die oft verlangt werden','Papers usually asked for')+'</h2><div class="box">'+li(whDocs())+'<div class="meta">'+ufT('تختلف حسب المؤجّر ونوع السكن.','Je nach Vermieter und Wohnung verschieden.','Depends on the landlord and the place.')+'</div></div></section>'+
    '<section><h2>'+ufT('احمِ نفسك من النصب','Schütz dich vor Betrug','Protect yourself from fraud')+'</h2><div class="box"><p><b>'+ufT('لا تدفع أي مبلغ قبل أن ترى السكن بنفسك وتوقّع عقدًا مكتوبًا.','Zahl nichts, bevor du die Wohnung gesehen und einen schriftlichen Vertrag unterschrieben hast.','Pay nothing before you have seen the place and signed a written contract.')+'</b></p>'+li(whSigns())+
      '<p>'+ufT('ما يجب أن تحصل عليه دائمًا: عقد إيجار مكتوب باسمك، وإيصال بالكفالة، و«إفادة المؤجّر» (Wohnungsgeberbestätigung) لتسجيل عنوانك.','Was du immer bekommen musst: schriftlicher Mietvertrag auf deinen Namen, Quittung für die Kaution und die Wohnungsgeberbestätigung für die Anmeldung.','What you must always get: a written lease in your name, a receipt for the deposit, and the landlord confirmation (Wohnungsgeberbestätigung) to register.')+'</p></div>'+
      '<div class="box"><b>'+ufT('قبل أن تدفع أي يورو','Bevor du auch nur einen Euro zahlst','Before you pay a single euro')+'</b>'+li(whPayData())+'</div></section>';
};
wohnPrint = function(){ printDoc({ title:whTitle(), sub:whSub(whView()), body:wohnBody(), sources:whSources() }); };
wohnDocx = async function(){
  const v = whView(), D = whSiteData(), P = [], H = t => P.push(wp({ t:t, b:true, sz:12.5, rule:true, before:140, after:60 })), T = (t,o) => P.push(wp(Object.assign({ t:whPlain(t), sz:10.5, after:25 }, o||{})));
  H(ufT('طريقك إلى سكن','Dein Weg zur Wohnung','Your way to a home'));
  whStepData(v).forEach((s,i)=>{ T((i+1)+'. '+s[0], { b:true, after:10 }); T(s[1], { ind:true, after:40 }); });
  H(ufT('أين تبحث؟','Wo suchen?','Where to search'));
  whOrder(v).forEach(k=>{ T(D[k][0], { b:true, before:80, after:10 }); T(D[k][1], { sz:9.5, color:'555555', after:30 });
    D[k][2].forEach(x=>{ T('•  '+x[0]+(x[3]?' ('+x[3]+')':'')+': '+x[1], { ind:true, after:5 }); T(x[2], { sz:9.5, color:'0B2A5B', ind:true, after:30 }); });
    if(D[k][3]) T(D[k][3], { sz:9.5, color:'555555' }); });
  H(ufT('المصطلحات التي تحدد ما تدفعه','Begriffe, die bestimmen, was du zahlst','Terms that decide what you pay'));
  whTerms().forEach(r=>T(r[0]+'  =  '+r[1], { after:20 }));
  H(ufT('الأوراق التي تُطلب عادةً','Unterlagen, die oft verlangt werden','Papers usually asked for'));
  whDocs().forEach(x=>T('☐  '+x, { ind:true, after:18 }));
  H(ufT('احمِ نفسك من النصب','Schütz dich vor Betrug','Protect yourself from fraud'));
  T(ufT('لا تدفع أي مبلغ قبل أن ترى السكن بنفسك وتوقّع عقدًا مكتوبًا.','Zahl nichts, bevor du die Wohnung gesehen und einen schriftlichen Vertrag unterschrieben hast.','Pay nothing before you have seen the place and signed a written contract.'), { b:true, sz:11, after:40 });
  whSigns().forEach(x=>T('×  '+x, { ind:true, after:18 }));
  T(ufT('قبل أن تدفع أي يورو','Bevor du auch nur einen Euro zahlst','Before you pay a single euro'), { b:true, before:100, after:30 });
  whPayData().forEach(x=>T('•  '+x, { ind:true, after:18 }));
  await saveDocx('Wohnen_in_Deutschland.docx', whTitle(), whSub(v), P, whSources(), whTitle());
};

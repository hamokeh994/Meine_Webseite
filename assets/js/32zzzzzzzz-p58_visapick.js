/* ===== p58 · Step 7 of "طريقك إلى ألمانيا": pick the visa by what you got ===== */
const VISA_PICK = [
  ['v16a','حصلت على عقد تدريب مهني (Ausbildung)','cap'],
  ['v16b','حصلت على قبول جامعي أو في Studienkolleg','cap'],
  ['v18a','حصلت على عقد عمل وعندي شهادة مهنية معترف بها','bolt'],
  ['v18g','حصلت على عقد عمل وعندي شهادة جامعية','award'],
  ['v16d','عندي قرار أني أحتاج دورة أو امتحانًا للاعتراف بشهادتي','shield'],
  ['v17a','لم أجد مكان تدريب بعد وأريد البحث من داخل ألمانيا','search'],
  ['v20a','لم أجد عملًا بعد وأريد البحث من داخل ألمانيا','globe']
];
var ABRVISA = null;
function abrVisaPick(k){ ABRVISA = (ABRVISA===k ? null : k); rerender(); }
function abrVisaSet(k){ ABRVISA = k || null; rerender(); }
function visaCardHtml(v){
  return '<div class="vpcard"><div class="bftop"><span class="tag unik de" dir="ltr">'+esc((v.de.match(/§[^)]*/)||[''])[0])+'</span></div>'+
    '<h3 style="margin-top:8px">'+esc(v.ar)+'</h3><p class="de bfde">'+esc(v.de)+'</p>'+
    '<table class="dtable" style="margin-top:10px"><tbody>'+
      '<tr><td>لمن تناسب؟</td><td>'+esc(v.who)+'</td></tr>'+
      '<tr><td>أهم الشروط</td><td><ul class="ticks">'+v.cond.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></td></tr>'+
      '<tr><td>المستندات الأساسية</td><td><ul class="ticks">'+v.docs.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></td></tr>'+
      '<tr><td>ما الذي تسمح به؟</td><td><ul class="ticks">'+v.allows.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></td></tr>'+
    '</tbody></table>'+
    (v.id==='v18g'? '<div class="note info" style="margin-top:10px">'+ic('info',16)+'<div>إن لم يصل راتبك إلى الحد المطلوب للبطاقة الزرقاء، فقد تناسبك إقامة العمل لحملة الشهادات الجامعية (<span class="de">§ 18b AufenthG</span>).</div></div>' : '')+
    (v.id==='v16a'? '<details class="acc" style="margin-top:12px"><summary>شروط تأشيرة التدريب المهني والمبالغ المطلوبة</summary><div class="body">'+abrVisaCond()+'</div></details>' : '')+
    '<div class="row" style="margin-top:12px; flex-wrap:wrap">'+abrBtn(v.law,'نص المادة الرسمي',true)+abrBtn(v.page,'شرح رسمي — Auswärtiges Amt')+abrBtn(L_AA.missions,'السفارات الألمانية')+abrBtn(L_AA.portal,'طلب التأشيرة — Auslandsportal')+'</div></div>';
}
(function(){
  ABR_STEPS[6][1] = 'اختر التأشيرة حسب وضعك وما حصلت عليه. اختر حالتك من القائمة لتظهر التأشيرة المناسبة وشروطها ومستنداتها.';
  ABR_STEPS[6][2] = null;
  ABR_EXTRA[6] = ()=>'<label class="vpsel-l" for="vpSel">ماذا حصلت عليه؟</label><div class="vpsel"><select id="vpSel" onchange="abrVisaSet(this.value)">'+
    '<option value=""'+(ABRVISA?'':' selected')+'>— اختر وضعك —</option>'+
    VISA_PICK.map(p=>'<option value="'+p[0]+'"'+(ABRVISA===p[0]?' selected':'')+'>'+esc(p[1])+'</option>').join('')+
    '</select></div>'+
    (ABRVISA ? visaCardHtml(VISAS.find(v=>v.id===ABRVISA)) : '<p class="small muted" style="margin-top:10px">اختيار نوع التأشيرة يعتمد على وضعك. القرار النهائي للسفارة الألمانية.</p>');
  const _a = SCREENS.abroad;
  SCREENS.abroad = function(){
    let h = _a.apply(this, arguments);
    if(ABRSEL===6){
      const mark = '<details class="acc"><summary>بعد التخرج';
      h = h.replace(mark, '<div class="row" style="justify-content:center"><button class="btn soft" onclick="go(\'visa\')">'+ic('globe',16)+' جميع أنواع التأشيرات</button></div>'+mark);
    }
    return h;
  };
})();

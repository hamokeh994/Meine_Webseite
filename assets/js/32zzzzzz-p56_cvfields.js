/* ===== p56 · CV Builder: two more fields — IT-Kenntnisse and Weiterbildung und Zertifikate =====
   New optional keys on the existing CV data: b.it (text) and b.wb ([{t, org, from, to}]). Old saved CVs keep working. */
function cvEnsure(){ const b = B(); if(b.it==null) b.it = ''; if(!Array.isArray(b.wb)) b.wb = []; return b; }
function cvWbAdd(){ cvEnsure().wb.push({ t:'', org:'', from:'', to:'' }); save(); rerender(); }

/* --- form --- */
(function(){
  const _ui = cvBuildUI;
  cvBuildUI = function(){
    const b = cvEnsure();
    let h = _ui.apply(this, arguments);
    let wb = '<div class="card pad-lg stack" id="cvWbCard"><div class="row" style="justify-content:space-between"><h3>الدورات والشهادات — Weiterbildung und Zertifikate</h3><button class="btn soft sm" onclick="cvWbAdd()">'+ic('plus',14)+' أضف</button></div>';
    if(!b.wb.length) wb += '<p class="small muted">اختياري: دورات، شهادات، رخص مهنية (مثل Staplerschein، دورة لغة، Erste Hilfe). اضغط «أضف».</p>';
    b.wb.forEach((w,i)=>{
      wb += '<div class="card tint flat"><div class="grid c2">'+
        inpA('اسم الدورة أو الشهادة','wb',i,'t',w.t,'z. B. Staplerschein, Deutschkurs B1')+
        inpA('الجهة المانحة','wb',i,'org',w.org,'Institut / Akademie')+
        '<div class="row" style="gap:8px">'+inpD('من (أو تاريخ الشهادة)','wb',i,'from',w.from,'MM/JJJJ')+inpD('إلى (اختياري)','wb',i,'to',w.to,'MM/JJJJ')+'</div>'+
        '</div><button class="linkbtn" style="margin-top:8px" onclick="bDel(\'wb\','+i+')">احذف</button></div>';
    });
    wb += '</div>';
    const it = '<div class="card pad-lg stack" id="cvItCard"><h3>مهارات الحاسوب — IT-Kenntnisse</h3>'+
      '<div class="field"><label>البرامج والأنظمة (افصل بفاصلة)</label><textarea class="inp" style="min-height:70px" placeholder="MS Office, SAP, Lagerverwaltungssystem, Scanner …" oninput="bSet(\'it\',this.value)">'+esc(b.it)+'</textarea></div>'+
      '<p class="tiny muted">اكتب فقط ما تعرفه فعلًا. تظهر في قسم منفصل «IT-Kenntnisse».</p></div>';
    const at = h.indexOf('<div class="card pad-lg" id="cvTplCard">');
    if(at>0) h = h.slice(0,at) + wb + it + h.slice(at);
    return h;
  };
})();

/* --- the five original templates --- */
(function(){
  const _c = cvClassicHtml;
  cvClassicHtml = function(b, tpl){
    let h = _c(b, tpl);
    const wb = (b.wb||[]).filter(w=>w.t||w.org), it = String(b.it||'').split(/[,،\n]/).map(x=>x.trim()).filter(Boolean);
    let add = '';
    if(wb.length) add += '<h3>Weiterbildung und Zertifikate</h3>'+wb.map(w=>'<div class="entry"><div class="top"><span>'+esc(w.t)+'</span><span>'+esc(cvRange(w.from,w.to))+'</span></div>'+(w.org?'<div class="sub">'+esc(w.org)+'</div>':'')+'</div>').join('');
    if(it.length) add += '<h3>IT-Kenntnisse</h3><ul>'+it.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>';
    if(!add) return h;
    const at = ['<h3>Sprachen</h3>','<h3>Weitere Angaben</h3>'].map(m=>h.indexOf(m)).filter(i=>i>0)[0];
    return at ? h.slice(0,at)+add+h.slice(at) : h.replace(/<\/div>$/, add+'</div>');
  };
})();

/* --- plain text (copy / saved with an application) --- */
(function(){
  const _t = cvText;
  cvText = function(){
    const b = B(); let t = _t();
    const wb = (b.wb||[]).filter(w=>w.t||w.org), it = String(b.it||'').split(/[,،\n]/).map(x=>x.trim()).filter(Boolean);
    let add = '';
    if(wb.length) add += 'WEITERBILDUNG UND ZERTIFIKATE\n'+wb.map(w=>(cvRange(w.from,w.to)?cvRange(w.from,w.to)+'  ':'')+w.t+(w.org?', '+w.org:'')).join('\n')+'\n\n';
    if(it.length) add += 'IT-KENNTNISSE\n'+it.map(x=>'- '+x).join('\n')+'\n\n';
    if(!add) return t;
    const i = t.indexOf('\nSPRACHEN'), j = t.indexOf('\nWEITERE ANGABEN');
    const at = i>=0 ? i : j;
    return at>=0 ? t.slice(0,at+1)+add+t.slice(at+1) : t+'\n\n'+add.trim();
  };
})();

/* --- Word --- */
(function(){
  const _p = cvParas;
  cvParas = function(){
    const P = _p(), b = B();
    const wb = (b.wb||[]).filter(w=>w.t||w.org), it = String(b.it||'').split(/[,،\n]/).map(x=>x.trim()).filter(Boolean);
    const add = [];
    const sec = t => add.push(wp({ t, b:true, sz:12, caps:true, before:180, after:60, rule:true }));
    if(wb.length){ sec('Weiterbildung und Zertifikate');
      wb.forEach(w=>{ const r = cvRange(w.from,w.to); add.push(wp({ t:(r?r+'   ':'')+w.t, b:true, sz:11, after:0 })); if(w.org) add.push(wp({ t:w.org, sz:10.5, color:'444444', after:30 })); }); }
    if(it.length){ sec('IT-Kenntnisse'); it.forEach(x=>add.push(wp({ t:'•  '+x, sz:10.5, ind:true, after:20 }))); }
    if(!add.length) return P;
    let at = P.findIndex(x=>/>Sprachen<\/w:t>/.test(x)); if(at<0) at = P.findIndex(x=>/>Weitere Angaben<\/w:t>/.test(x));
    if(at<0) return P.concat(add);
    P.splice(at, 0, ...add); return P;
  };
})();

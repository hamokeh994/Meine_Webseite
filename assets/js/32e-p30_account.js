/* ===== p30_account.js ===== */
/* ================= الحساب والمزامنة (اختياري) =================
   الفكرة: كل حالة التطبيق كائن واحد S محفوظ محليًا. عند تسجيل الدخول نحفظ
   نسخة منه في Supabase (جدول profiles) ونسترجعها من أي جهاز.
   - بلا مفاتيح في 00-config.js: الوحدة لا تفعل شيئًا (الموقع محلي بالكامل).
   - الدخول برابط سحري بالبريد (بلا كلمة سر).
   - لا مكتبة خارجية: نداءات fetch مباشرة إلى Auth و REST.
   - لا نكتب فوق بيانات أي طرف بصمت: عند تعارض يختار المستخدم، ونحتفظ بنسخة
     احتياطية محلية مما استُبدل. */

const ACC_ON    = KN_ACCOUNTS;
const AUTH_KEY  = 'kn_auth_v1';
const SYNC_KEY  = 'kn_sync_v1';
const BACKUP_KEY= 'kn_backup_v1';

let AUTH = null;                       /* {access_token, refresh_token, expires_at, user:{id,email}} */
let ENT  = null;                       /* صف الاشتراك كما هو في السحابة */
let PRO  = false;                      /* يُقرأ من جدول entitlements؛ الكتابة فيه من السيرفر فقط */
let SYNC = { state:'idle', at:null };  /* idle | pending | syncing | ok | offline | error */
let ACC_UI = { sent:'', busy:false };
let ACC_PENDING = null;
let lastSnap = '';                     /* آخر نسخة متزامنة — go() يستدعي save() عند كل تنقّل، فلا ندفع بلا تغيير فعلي */                /* صف السحابة أثناء حل التعارض */

const _coreSave = save;
const _coreReset = resetAll;

/* ---------- تخزين الجلسة وبيانات المزامنة ---------- */
function authLoad(){ try{ const r=localStorage.getItem(AUTH_KEY); AUTH = r? JSON.parse(r):null; }catch(e){ AUTH=null; } }
function authStore(){ try{ if(AUTH) localStorage.setItem(AUTH_KEY, JSON.stringify(AUTH)); else localStorage.removeItem(AUTH_KEY); }catch(e){} }
function metaGet(){ try{ return JSON.parse(localStorage.getItem(SYNC_KEY))||{}; }catch(e){ return {}; } }
function metaSet(m){ try{ localStorage.setItem(SYNC_KEY, JSON.stringify(m)); }catch(e){} }
function backupStore(kind, state){ try{ localStorage.setItem(BACKUP_KEY, JSON.stringify({ kind:kind, at:new Date().toISOString(), state:state })); }catch(e){} }
function backupGet(){ try{ return JSON.parse(localStorage.getItem(BACKUP_KEY)); }catch(e){ return null; } }

function jwtUser(t){
  try{
    const j = JSON.parse(atob(t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')));
    return { id:j.sub, email:j.email };
  }catch(e){ return null; }
}
/* الرابط السحري يعيدنا إلى الموقع مع الرموز في الـhash */
function authFromHash(){
  const h = location.hash || '';
  if(h.indexOf('access_token=')<0 && h.indexOf('error_description=')<0) return false;
  const p = new URLSearchParams(h.replace(/^#/,''));
  history.replaceState(null, '', location.pathname + location.search);
  const at = p.get('access_token'), rt = p.get('refresh_token');
  if(!at || !rt){ setTimeout(()=>toast('الرابط منتهي أو استُخدم من قبل — اطلب رابطًا جديدًا'), 400); return false; }
  const user = jwtUser(at);
  if(!user || !user.id) return false;
  AUTH = { access_token:at, refresh_token:rt, expires_at:Date.now()+(parseInt(p.get('expires_in')||'3600',10)*1000), user:user };
  authStore();
  return true;
}
async function authEnsure(){
  if(!AUTH) return false;
  if(AUTH.expires_at - Date.now() > 60000) return true;
  try{
    const r = await fetch(KN_CONFIG.supabaseUrl+'/auth/v1/token?grant_type=refresh_token', {
      method:'POST',
      headers:{ apikey:KN_CONFIG.supabaseAnonKey, 'Content-Type':'application/json' },
      body:JSON.stringify({ refresh_token:AUTH.refresh_token })
    });
    if(!r.ok){ if(r.status===400||r.status===401){ AUTH=null; authStore(); PRO=false; } return false; }
    const d = await r.json();
    AUTH = { access_token:d.access_token, refresh_token:d.refresh_token, expires_at:Date.now()+d.expires_in*1000, user:AUTH.user||jwtUser(d.access_token) };
    authStore();
    return true;
  }catch(e){ return false; }   /* بلا اتصال: نبقى مسجّلين محليًا */
}
function accHeaders(extra){
  return Object.assign({ apikey:KN_CONFIG.supabaseAnonKey, 'Content-Type':'application/json',
    Authorization:'Bearer '+AUTH.access_token }, extra||{});
}
async function accGet(path){
  if(!(await authEnsure())){ const e = new Error('auth'); e.offline = true; throw e; }
  let r;
  try{ r = await fetch(KN_CONFIG.supabaseUrl+path, { headers:accHeaders() }); }
  catch(err){ err.offline = true; throw err; }
  if(!r.ok){ const e = new Error('http '+r.status); e.status = r.status; throw e; }
  return r.json();
}

/* ---------- هل على هذا الجهاز بيانات تستحق الحماية؟ ---------- */
function hasLocalData(){
  /* ملاحظة: بعض الشاشات تنشئ كائناتها فارغة عند الزيارة (S.bf, S.cv.b…) — لا تُحسب بيانات */
  const n = o => Object.keys(o||{}).filter(k=>o[k]).length;
  const b = (S.a && S.a.basics) || {};
  return !!(S.onb.done || S.assessDone || S.status || S.apps.length || S.cv.text || S.jd ||
    (S.cv.b && (S.cv.b.name || S.cv.b.email)) || n(S.checks) || n(S.interview) || (S.pinned||[]).length ||
    n(b) || (S.bw && S.bw.firma) || (S.bf && n(S.bf.saved)) || (S.iv && n(S.iv.pick)) ||
    (S.st && n(S.st.pick)) || (S.gl && n(S.gl.known)));
}
function freshState(){ return JSON.parse(JSON.stringify(DEFAULT_STATE)); }

/* ---------- الدفع إلى السحابة ---------- */
let pushT = null, pushing = false, pushAgain = false;
function accSchedulePush(){
  if(!AUTH) return;
  clearTimeout(pushT);
  pushT = setTimeout(accPush, 2000);
  SYNC.state = 'pending'; accBadge();
}
async function accPush(){
  if(!AUTH) return;
  if(pushing){ pushAgain = true; return; }
  const snapshot = JSON.stringify(S);
  if(snapshot.length > 1800000){ SYNC.state='error'; SYNC.msg='حجم البيانات كبير جدًا'; accBadge(); return; }
  pushing = true; SYNC.state = 'syncing'; accBadge();
  try{
    if(!(await authEnsure())){ const e = new Error('auth'); e.offline = true; throw e; }
    let r;
    try{
      r = await fetch(KN_CONFIG.supabaseUrl+'/rest/v1/profiles?on_conflict=user_id&select=updated_at', {
        method:'POST',
        headers:accHeaders({ Prefer:'resolution=merge-duplicates,return=representation' }),
        body:'{"user_id":'+JSON.stringify(AUTH.user.id)+',"state":'+snapshot+'}'
      });
    }catch(err){ err.offline = true; throw err; }
    if(!r.ok){ const e = new Error('http '+r.status); e.status = r.status; throw e; }
    const row = (await r.json())[0];
    const stillDirty = pushAgain || JSON.stringify(S) !== snapshot;
    metaSet({ uid:AUTH.user.id, lastSynced:row.updated_at, dirty:stillDirty });
    lastSnap = snapshot;
    SYNC.state = stillDirty ? 'pending' : 'ok'; SYNC.at = new Date();
  }catch(e){
    SYNC.state = e.offline ? 'offline' : 'error';
    SYNC.msg = e.status ? ('خطأ '+e.status) : '';
  }finally{
    pushing = false;
    if(pushAgain){ pushAgain = false; accSchedulePush(); }
    accBadge();
  }
}

/* ---------- السحب من السحابة ---------- */
function accAdopt(row){
  if(hasLocalData()) backupStore('local', S);
  S = Object.assign(freshState(), row.state || {});
  ensure(); _coreSave();
  metaSet({ uid:AUTH.user.id, lastSynced:row.updated_at, dirty:false });
  lastSnap = JSON.stringify(S);
  SYNC.state = 'ok'; SYNC.at = new Date();
  rerender();
}
async function accLoadPro(){
  try{
    const r = await accGet('/rest/v1/entitlements?user_id=eq.'+AUTH.user.id+'&select=*');
    ENT = r[0] || null;
    const end = ENT && ENT.current_period_end ? new Date(ENT.current_period_end) : null;
    const live = !end || end > new Date();
    /* ملغى لكنه ما زال ضمن الفترة المدفوعة = لا يزال Pro حتى تاريخ الانتهاء */
    PRO = !!ENT && live && (ENT.status==='active' || ENT.status==='trialing' || (ENT.status==='canceled' && !!end));
  }catch(e){ PRO = false; ENT = null; }
}
async function accPull(){
  const id = AUTH.user.id;
  SYNC.state = 'syncing'; accBadge();
  let row = null;
  try{ row = (await accGet('/rest/v1/profiles?user_id=eq.'+id+'&select=state,updated_at'))[0] || null; }
  catch(e){ SYNC.state = e.offline ? 'offline' : 'error'; SYNC.msg = e.status ? ('خطأ '+e.status) : ''; accBadge(); return; }
  accLoadPro();
  const m = metaGet(), same = (m.uid === id);
  if(!row){
    if(hasLocalData()) await accPush(); else SYNC.state = 'ok';
  } else if(!hasLocalData()){
    accAdopt(row);
  } else if(same && !m.dirty){
    if(row.updated_at !== m.lastSynced) accAdopt(row); else SYNC.state = 'ok';
  } else if(same && m.dirty && row.updated_at === m.lastSynced){
    await accPush();
  } else {
    accConflict(row);
    return;
  }
  if(SYNC.state==='ok') lastSnap = JSON.stringify(S);
  accBadge();
}
function accConflict(row){
  ACC_PENDING = row;
  SYNC.state = 'pending';
  openSheet('<h3>وجدنا بيانات في حسابك وبيانات على هذا الجهاز</h3>'+
    '<p class="small muted" style="margin-top:8px">اختر أي نسخة تريد الاحتفاظ بها. النسخة التي لن تختارها نحفظ لك نسخة احتياطية منها على هذا الجهاز، ويمكنك نسخها من صفحة «حسابي».</p>'+
    '<div class="stack" style="margin-top:14px">'+
    '<button class="btn block" onclick="accUseCloud()">استخدم بيانات حسابي (تستبدل بيانات هذا الجهاز)</button>'+
    '<button class="btn ghost block" onclick="accUseLocal()">ارفع بيانات هذا الجهاز (تستبدل بيانات حسابي)</button>'+
    '</div>');
}
function accUseCloud(){ closeSheet(); if(ACC_PENDING){ accAdopt(ACC_PENDING); ACC_PENDING=null; toast('تم تحميل بيانات حسابك'); } }
async function accUseLocal(){
  closeSheet();
  if(!ACC_PENDING) return;
  backupStore('cloud', ACC_PENDING.state);
  metaSet({ uid:AUTH.user.id, lastSynced:ACC_PENDING.updated_at, dirty:true });
  ACC_PENDING = null;
  await accPush();
  rerender();
  toast('تم رفع بيانات هذا الجهاز إلى حسابك');
}

/* عند العودة إلى التبويب: التقط تغييرات الأجهزة الأخرى إن لم يكن عندنا تغييرات معلّقة */
let lastCheck = 0;
async function accSilentCheck(){
  if(!AUTH || pushing || SYNC.state==='pending') return;
  const m = metaGet();
  if(m.dirty || m.uid !== AUTH.user.id) return;
  const ae = document.activeElement;
  if(ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) return;
  try{
    const row = (await accGet('/rest/v1/profiles?user_id=eq.'+AUTH.user.id+'&select=state,updated_at'))[0];
    if(row && row.updated_at !== m.lastSynced) accAdopt(row);
  }catch(e){}
}

/* ---------- تسجيل الدخول والخروج ---------- */
async function accSend(){
  const email = ((document.getElementById('accEmail')||{}).value||'').trim();
  const ok = (document.getElementById('accConsent')||{}).checked;
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){ toast('اكتب بريدًا إلكترونيًا صحيحًا'); return; }
  if(!ok){ toast('وافق على إعلان حماية البيانات أولًا'); return; }
  ACC_UI.busy = true; accBusyBtn(true);
  try{
    const redirect = location.origin + location.pathname;
    const r = await fetch(KN_CONFIG.supabaseUrl+'/auth/v1/otp?redirect_to='+encodeURIComponent(redirect), {
      method:'POST',
      headers:{ apikey:KN_CONFIG.supabaseAnonKey, 'Content-Type':'application/json' },
      body:JSON.stringify({ email:email, create_user:true })
    });
    if(r.status===429){ toast('محاولات كثيرة — انتظر دقيقة ثم أعد المحاولة'); }
    else if(!r.ok){ toast('تعذّر إرسال الرمز — حاول لاحقًا'); }
    else { ACC_UI.sent = email; rerender(); }
  }catch(e){ toast('لا يوجد اتصال بالإنترنت'); }
  ACC_UI.busy = false; accBusyBtn(false);
}
/* الرقم من الإيميل: يسجّل الدخول في هذا المتصفح نفسه (الرابط قد يُفتح داخل تطبيق البريد) */
async function accVerify(){
  const code = ((document.getElementById('accCode')||{}).value||'').replace(/\D/g,'');
  if(code.length<6){ toast('اكتب الرقم كاملًا كما وصلك في الرسالة'); return; }
  accBusyBtn(true);
  try{
    const r = await fetch(KN_CONFIG.supabaseUrl+'/auth/v1/verify', {
      method:'POST',
      headers:{ apikey:KN_CONFIG.supabaseAnonKey, 'Content-Type':'application/json' },
      body:JSON.stringify({ type:'email', email:ACC_UI.sent, token:code })
    });
    const j = await r.json().catch(()=>({}));
    if(!r.ok || !j.access_token){ toast(r.status===429 ? 'محاولات كثيرة — انتظر دقيقة ثم أعد المحاولة' : 'الرقم غير صحيح أو انتهت مدته'); }
    else {
      AUTH = { access_token:j.access_token, refresh_token:j.refresh_token, expires_at:Date.now()+((j.expires_in||3600)*1000), user:jwtUser(j.access_token) };
      authStore(); ACC_UI.sent = ''; toast('تم تسجيل الدخول');
      await accPull(); rerender();
    }
  }catch(e){ toast('لا يوجد اتصال بالإنترنت'); }
  accBusyBtn(false);
}
function accBusyBtn(b){ const x = document.getElementById('accSendBtn'); if(x){ x.disabled = b; x.classList.toggle('loading', b); } }
async function accSignOut(){
  if(AUTH){
    if(pushT){ clearTimeout(pushT); await accPush(); }
    try{ await fetch(KN_CONFIG.supabaseUrl+'/auth/v1/logout', { method:'POST', headers:accHeaders() }); }catch(e){}
  }
  AUTH = null; authStore(); PRO = false; SYNC = { state:'idle', at:null }; ACC_UI.sent = '';
  try{ localStorage.removeItem(SYNC_KEY); }catch(e){}
  toast('تم تسجيل الخروج — بياناتك ما زالت على هذا الجهاز');
  rerender();
}
/* حذف الحساب كاملًا: البريد + نسخة السحابة. بيانات هذا الجهاز تبقى */
async function accDeleteAccount(){
  if(!AUTH) return;
  if(!confirm(ufT('سيُحذف حسابك نهائيًا: بريدك ونسخة بياناتك من السحابة. لا يمكن التراجع. بياناتك على هذا الجهاز تبقى. متأكد؟','Dein Konto wird endgültig gelöscht: deine E-Mail-Adresse und die Kopie deiner Daten in der Cloud. Das lässt sich nicht rückgängig machen. Die Daten auf diesem Gerät bleiben. Bist du sicher?','Your account will be deleted for good: your email address and the cloud copy of your data. This cannot be undone. The data on this device stays. Are you sure?'))) return;
  clearTimeout(pushT);
  try{
    await authEnsure();
    const r = await fetch(KN_CONFIG.supabaseUrl+'/rest/v1/rpc/delete_my_account', { method:'POST', headers:accHeaders(), body:'{}' });
    if(!r.ok) throw new Error(r.status);
    AUTH = null; authStore(); PRO = false; ENT = null; SYNC = { state:'idle', at:null }; lastSnap = '';
    try{ localStorage.removeItem(SYNC_KEY); }catch(e){}
    toast('حُذف حسابك نهائيًا');
  }catch(e){ toast('تعذّر الحذف — حاول لاحقًا'); }
  rerender();
}
async function accSyncNow(){
  if(!AUTH) return;
  const m = metaGet();
  if(m.dirty) await accPush(); else await accPull();
  rerender();
}

/* ---------- الواجهة ---------- */
const SYNC_LABEL = {
  idle:'غير مفعّلة', pending:'تغييرات بانتظار الحفظ…', syncing:'جارٍ المزامنة…', ok:'متزامن',
  offline:'بلا اتصال — البيانات محفوظة على جهازك وستُرفع لاحقًا', error:'تعذّرت المزامنة'
};
function accBadge(){
  const el = document.getElementById('accStatus');
  if(!el) return;
  const cls = { ok:'green', syncing:'blue', pending:'amber', offline:'amber', error:'red', idle:'' }[SYNC.state] || '';
  el.className = 'pill '+cls;
  el.textContent = (SYNC.state==='ok'?'✓ ':'')+SYNC_LABEL[SYNC.state]+(SYNC.state==='error'&&SYNC.msg?' ('+SYNC.msg+')':'');
}
function accCard(){
  if(!ACC_ON) return '';
  if(!AUTH){
    let h = '<div class="card pad-lg"><h3 style="margin-bottom:8px">احفظ بياناتك في حساب</h3>';
    if(ACC_UI.sent){
      return h+'<div class="note good">'+ic('mail',18)+'<div>أرسلنا رسالة إلى <b class="de">'+esc(ACC_UI.sent)+'</b>. اكتب الرقم الذي فيها هنا، أو اضغط الرابط الذي فيها.</div></div>'+
        '<div class="field" style="margin-top:12px"><label for="accCode">الرقم من الرسالة</label>'+
          '<input class="inp num" id="accCode" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="10" dir="ltr" onkeydown="if(event.key===\'Enter\')accVerify()"></div>'+
        '<button class="btn block" id="accSendBtn" style="margin-top:12px" onclick="accVerify()">سجّل الدخول</button>'+
        '<p class="small muted" style="margin-top:10px">لم تصل الرسالة؟ انظر في مجلد الرسائل غير المرغوبة (Spam).</p>'+
        '<button class="btn ghost block" style="margin-top:10px" onclick="ACC_UI.sent=\'\';rerender()">استخدم بريدًا آخر</button></div>';
    }
    return h+
      '<p class="small muted">الحساب اختياري. بدونه كل شيء يعمل كما هو على جهازك. معه تستطيع فتح بياناتك من أي جهاز، ولا تضيع إن مسحت المتصفح.</p>'+
      '<div class="field" style="margin-top:12px"><label for="accEmail">بريدك الإلكتروني</label>'+
        '<input class="inp" id="accEmail" type="email" inputmode="email" autocomplete="email" placeholder="name@mail.de" dir="ltr"></div>'+
      '<label class="opt" style="margin-top:10px"><input type="checkbox" id="accConsent">'+
        '<span class="small">قرأت <button class="linkbtn" type="button" onclick="go(\'datenschutz\')">إعلان حماية البيانات</button> وأوافق على حفظ بياناتي في حسابي.</span></label>'+
      '<button class="btn block" id="accSendBtn" style="margin-top:12px" onclick="accSend()">أرسل لي رمز الدخول</button>'+
      '<p class="tiny" style="margin-top:8px">لا توجد كلمة سر: نرسل إلى بريدك رمزًا يعمل مرة واحدة.</p></div>';
  }
  const bk = backupGet();
  return '<div class="card pad-lg"><div class="row" style="justify-content:space-between; align-items:flex-start">'+
      '<h3>حسابي</h3><span class="pill '+(PRO?'green':'')+'">'+(PRO?'Pro':'مجاني')+'</span></div>'+
    '<p class="small" style="margin-top:8px">مسجّل بـ <b class="de">'+esc((AUTH.user&&AUTH.user.email)||'')+'</b></p>'+
    '<p style="margin-top:8px"><span id="accStatus" class="pill"></span></p>'+
    (typeof proCardPart==='function' ? proCardPart() : '')+
    '<div class="row" style="margin-top:14px; flex-wrap:wrap">'+
      '<button class="btn soft sm" onclick="accSyncNow()">زامن الآن</button>'+
      '<button class="btn ghost sm" onclick="accSignOut()">سجّل الخروج</button>'+
      '<button class="btn danger sm" onclick="accDeleteAccount()">احذف حسابي نهائيًا</button>'+
    '</div>'+
    (bk?'<div class="note info" style="margin-top:14px">'+ic('info',18)+'<div>'+ufT('عندك نسخة احتياطية مما استُبدل','Es gibt eine Sicherung der ersetzten Daten','There is a backup of the replaced data')+' ('+(bk.kind==='local'?ufT('بيانات هذا الجهاز','Daten dieses Geräts','data on this device'):ufT('بيانات الحساب','Daten des Kontos','account data'))+') <span class="num">'+esc(bk.at.slice(0,16).replace('T',' '))+'</span>. <button class="linkbtn" onclick="copyText(JSON.stringify(backupGet().state),\'تم نسخ النسخة الاحتياطية\')">انسخها</button></div></div>':'')+
    '<p class="small muted" style="margin-top:12px">صورة السيرة الذاتية لا تُحفظ في الحساب، بل تبقى على هذا الجهاز فقط.</p></div>';
}

/* ---------- التشغيل ---------- */
function accWrapReset(){
  resetAll = function(){
    if(AUTH && !confirm(ufT('أنت مسجّل الدخول: المسح سيحذف بياناتك من حسابك السحابي أيضًا. متأكد؟','Du bist angemeldet: Das Zurücksetzen löscht auch die Daten in deinem Konto. Bist du sicher?','You are signed in: resetting also deletes the data in your account. Are you sure?'))) return;
    _coreReset();
  };
}
async function accInit(){
  authLoad();
  const fresh = authFromHash();
  if(!AUTH) return;
  if(fresh) setTimeout(()=>toast('تم تسجيل الدخول'), 500);
  if(!(await authEnsure())){ SYNC.state = AUTH ? 'offline' : 'idle'; return; }
  await accPull();
  if(CURRENT==='profile') rerender();
}
if(ACC_ON){
  save = function(){
    _coreSave();
    if(!AUTH || JSON.stringify(S)===lastSnap) return;
    const m = metaGet();
    if(!m.dirty){ m.dirty = true; m.uid = m.uid || AUTH.user.id; metaSet(m); }
    accSchedulePush();
  };
  accWrapReset();
  document.addEventListener('visibilitychange', ()=>{
    if(document.visibilityState==='hidden' && AUTH && SYNC.state==='pending'){ clearTimeout(pushT); accPush(); }
    if(document.visibilityState==='visible' && AUTH && Date.now()-lastCheck>30000){ lastCheck = Date.now(); accSilentCheck(); }
  });
  accInit();
}
if(ACC_ON && SCREENS.profile) SCREENS.profile.after = accBadge;

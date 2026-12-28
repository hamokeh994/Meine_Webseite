/* الخطة المشتركة: كود سري واحد بين جهازين. من الكود منطلّع عنوان السجل ومفتاح التشفير،
   والسيرفر ما بيشوف غير نص مشفّر (AES-GCM). التعارض بينحل بدمج ثلاثي مع آخر نسخة متزامنة. */
window.BudgetSync=app=>{
const C=window.BUDGET_SYNC||{},on=!!(C.url&&C.key),K='hausbudget-sync',AB='23456789ABCDEFGHJKLMNPQRSTUVWXYZ',te=new TextEncoder,td=new TextDecoder;
let L=null,keys=null,busy=false,again=false,tm=null,state='';
if(on)try{L=JSON.parse(localStorage.getItem(K));if(!L||!L.code)L=null}catch(e){}
const keep=()=>{try{L?localStorage.setItem(K,JSON.stringify(L)):localStorage.removeItem(K)}catch(e){}};
const say=s=>{if(s!==state){state=s;app.state()}};

/* ---------- الكود والتشفير ---------- */
const norm=c=>String(c||'').toUpperCase().replace(/[^0-9A-Z]/g,''),valid=c=>c.length===24&&[...c].every(x=>AB.includes(x));
const make=()=>[...crypto.getRandomValues(new Uint8Array(24))].map(b=>AB[b&31]).join('');
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)},un64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const derive=async code=>{const k=await crypto.subtle.importKey('raw',te.encode(code),'HKDF',false,['deriveBits','deriveKey']),h=i=>({name:'HKDF',hash:'SHA-256',salt:te.encode('hausbudget-v1'),info:te.encode(i)});
const id=[...new Uint8Array(await crypto.subtle.deriveBits(h('id'),k,256))].map(b=>b.toString(16).padStart(2,'0')).join('');
return{code,id,key:await crypto.subtle.deriveKey(h('key'),k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}};
const ready=async()=>keys&&keys.code===L.code?keys:keys=await derive(L.code);
const seal=async(k,o)=>{const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:te.encode(k.id)},k.key,te.encode(JSON.stringify(o)))),u=new Uint8Array(12+c.length);u.set(iv);u.set(c,12);return b64(u)};
const open=async(k,s)=>{const u=un64(s);return app.clean(JSON.parse(td.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.subarray(0,12),additionalData:te.encode(k.id)},k.key,u.subarray(12)))))};

/* ---------- السيرفر ---------- */
const rpc=async(f,b)=>{const h={apikey:C.key,'Content-Type':'application/json'};if(C.key.startsWith('eyJ'))h.Authorization='Bearer '+C.key;
const a=new AbortController,t=setTimeout(()=>a.abort(),15000);try{const r=await fetch(C.url.replace(/\/+$/,'')+'/rest/v1/rpc/'+f,{method:'POST',headers:h,body:JSON.stringify(b),signal:a.signal});if(!r.ok)throw Error('http '+r.status);const x=await r.text();return x?JSON.parse(x):null}finally{clearTimeout(t)}};
const get=async k=>{const r=await rpc('budget_get',{p_id:k.id});return Array.isArray(r)&&r[0]?r[0]:null};
const put=(k,rev,data)=>rpc('budget_put',{p_id:k.id,p_rev:rev,p_data:data});

/* ---------- الدمج ---------- */
const isO=x=>x&&typeof x==='object',canon=x=>isO(x)?'{'+Object.keys(x).filter(k=>x[k]!==undefined).sort().map(k=>JSON.stringify(k)+':'+canon(x[k])).join()+'}':JSON.stringify(x)??'',eq=(a,b)=>canon(a)===canon(b);
const byId=(a,k='id')=>Object.fromEntries((a||[]).map(x=>[x[k],x]));
const flat=ys=>Object.fromEntries(Object.entries(ys||{}).map(([y,s])=>[y,{set:s.set,months:s.months,items:byId(s.items),yearly:byId(s.yearly),goals:byId((s.goals||[]).map(g=>({...g,log:byId(g.log,'i')})))}]));
const unflat=ys=>app.clean(Object.fromEntries(Object.entries(ys).map(([y,s])=>[y,{...s,items:Object.values(s.items||{}),yearly:Object.values(s.yearly||{}),goals:Object.values(s.goals||{}).map(g=>({...g,log:Object.values(g.log||{})}))}])))||{};
const m3=(b,l,r)=>{if(eq(l,r)||eq(r,b))return l;if(eq(l,b))return r;if(l===undefined)return r;if(r===undefined||!isO(l)||!isO(r))return l;
const o={};for(const k of new Set([...Object.keys(r),...Object.keys(l)])){const v=k==='actual'?sums(b,l,r):m3(isO(b)?b[k]:undefined,l[k],r[k]);if(v!==undefined)o[k]=v}return o};
/* إذا التنين زادوا بـ + على نفس البند، منجمع الزيادتين */
const sums=(b,l,r)=>{const B=(b&&b.actual)||{},A=l.actual||{},R=r.actual||{},o={};for(const k of new Set([...Object.keys(R),...Object.keys(A)])){const both=A[k]!==undefined&&R[k]!==undefined&&!eq(A[k],B[k])&&!eq(R[k],B[k])&&l.part?.[k]&&r.part?.[k];
const v=both?Math.max(0,Math.round((A[k]+R[k]-(B[k]||0))*100)/100):m3(B[k],A[k],R[k]);if(v!==undefined)o[k]=v}return o};
const merge=(b,l,r)=>unflat(m3(flat(b),flat(l),flat(r)));
const same=(a,b)=>eq(flat(a),flat(b));

/* ---------- الدورة ---------- */
const run=async()=>{if(!L)return;if(busy){again=true;return}busy=true;const me=L;
try{const k=await ready();for(let n=0;n<5&&L===me;n++){
const rem=await get(k);if(L!==me)break;
if(!rem&&L.rev){L=null;keep();say('gone');break}
const far=rem?rem.rev===L.rev?L.base:await open(k,rem.data):{};if(L!==me)break;
if(!far)throw Error('data');
/* انرفعت نسختنا بس ضاع الجواب */
if(rem&&L.sent&&rem.rev!==L.rev&&same(L.sent,far))L.base=L.sent;
const here=app.get(),all=rem?merge(L.base,here,far):here;
if(!same(all,here))app.apply(all);
if(rem&&same(all,far)){L.base=all;L.rev=rem.rev;delete L.sent;keep();say('ok');break}
L.sent=all;keep();const rev=await put(k,rem?rem.rev:0,await seal(k,all));if(L!==me)break;
if(rev>0){L.base=all;L.rev=rev;delete L.sent;keep();say('ok');break}}
}catch(e){if(L===me)say('off')}finally{busy=false;if(again){again=false;touch()}}};
const touch=()=>{if(!L)return;clearTimeout(tm);tm=setTimeout(run,1200)};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)run()});addEventListener('online',run);
setInterval(()=>{if(!document.hidden)run()},20000);if(L)setTimeout(run,300);

return{on,touch,run,get linked(){return!!L},get state(){return state},get code(){return L?L.code.match(/.{4}/g).join('-'):''},
async create(){L={code:make(),rev:0,base:{}};keep();state='';await run();if(L&&!L.rev){L=null;keep();state='';return false}return true},
/* الجهاز التاني: بياخد الخطة المشتركة بدل اللي عنده */
async join(c){c=norm(c);if(!valid(c))return'bad';const k=await derive(c);let r;try{r=await get(k)}catch(e){return'off'}if(!r)return'none';let d;try{d=await open(k,r.data)}catch(e){}if(!d)return'bad';keys=k;L={code:c,rev:r.rev,base:d};keep();state='ok';app.apply(d);return'ok'},
leave(){L=null;keep();state=''},
async wipe(){const k=await ready();try{await rpc('budget_delete',{p_id:k.id})}catch(e){return false}L=null;keep();state='';return true}}};

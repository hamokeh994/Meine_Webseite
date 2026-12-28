/* تنزيل الميزانية كملف Excel أو PDF. كله بينعمل على الجهاز، بدون مكتبات وبدون إنترنت.
   d: {y,sym,types:[[اسم,رمز,هدف%]],inc:[{name,plan,m}],rows:[{name,q,plan,m}],goals,yearly,total:{inc,t,left},months}
   m: 12 خانة، و null معناها «متل الخطة» */
(()=>{
const te=new TextEncoder,cat=a=>{const u=new Uint8Array(a.reduce((s,x)=>s+x.length,0));let o=0;for(const x of a){u.set(x,o);o+=x.length}return u};

/* ---------- Excel ---------- */
const CT=new Uint32Array(256).map((_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^(n>>>1):n>>>1;return n>>>0});
const crc=u=>{let c=~0;for(const b of u)c=CT[(c^b)&255]^(c>>>8);return~c>>>0};
const zip=files=>{const out=[],dir=[];let at=0;const le=(...p)=>{const u=[];for(const[v,n]of p)for(let i=0;i<n;i++)u.push(v>>>(8*i)&255);return new Uint8Array(u)};
for(const[name,txt]of files){const n=te.encode(name),b=te.encode(txt),h=[[20,2],[0,2],[0,2],[0,2],[0x5C21,2],[crc(b),4],[b.length,4],[b.length,4],[n.length,2],[0,2]];
const l=cat([le([0x04034b50,4],...h),n,b]);dir.push(cat([le([0x02014b50,4],[20,2],...h,[0,2],[0,2],[0,2],[0,4],[at,4]),n]));out.push(l);at+=l.length}
const d=cat(dir);return cat([...out,d,le([0x06054b50,4],[0,2],[0,2],[files.length,2],[files.length,2],[d.length,4],[at,4],[0,2])])};
const x=s=>String(s??'').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g,'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
const L=i=>String.fromCharCode(65+i),c2=v=>Math.round(v*100)/100;
/* أشكال الخلايا */
const N=0,TI=1,HD=2,MO=3,SU=4,PC=5,ST=6,IN=7,MU=8;
const F=(f,v,s=MO)=>({f,v,s}),W=(v,s=N)=>({v,s});
const sheet=(rows,widths,pane)=>`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView rightToLeft="1" showGridLines="0" workbookViewId="0">${pane||''}</sheetView></sheetViews><cols>${widths.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${rows.map((r,i)=>r&&r.length?`<row r="${i+1}">${r.map((c,j)=>{if(!c)return'';const a=`r="${L(j)}${i+1}" s="${c.s}"`;return c.v===''||c.v==null?`<c ${a}/>`:typeof c.v==='string'?`<c ${a} t="inlineStr"><is><t xml:space="preserve">${x(c.v)}</t></is></c>`:`<c ${a}>${c.f?`<f>${x(c.f)}</f>`:''}<v>${c2(c.v*100)/100}</v></c>`}).join('')}</row>`:'').join('')}</sheetData><pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="${widths.length>8?'landscape':'portrait'}" fitToWidth="1" fitToHeight="0"/></worksheet>`;
const styles=sym=>{const money=x(`#,##0.00 "${sym}"`),fill=c=>`<fill><patternFill patternType="solid"><fgColor rgb="FF${c}"/></patternFill></fill>`,xf=(n,f,l)=>`<xf numFmtId="${n}" fontId="${f}" fillId="${l}" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1"/>`;
return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="${money}"/></numFmts><fonts count="5"><font><sz val="12"/><name val="Arial"/></font><font><b/><sz val="18"/><color rgb="FF2F5D62"/><name val="Arial"/></font><font><b/><sz val="12"/><color rgb="FFFFFFFF"/><name val="Arial"/></font><font><b/><sz val="12"/><name val="Arial"/></font><font><sz val="11"/><color rgb="FF5A6664"/><name val="Arial"/></font></fonts><fills count="5"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>${fill('2F5D62')}${fill('F1E9D8')}${fill('FDF3D9')}</fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="9">${[[0,0,0],[0,1,0],[0,2,2],[164,0,0],[164,3,3],[9,0,0],[0,3,3],[164,0,4],[0,4,0]].map(a=>xf(...a)).join('')}</cellXfs></styleSheet>`};
const xlsx=d=>{
const tn=q=>d.types.find(t=>t[1]===q)[0],P="'الخطة'!C",R=(a,b)=>b>0?a/b:0,sum=a=>a.reduce((s,v)=>s+v,0);
/* الخطة */
const p=[[W('ميزانية البيت '+d.y,TI)],[W('غيّر الخانات الصفرا، والمجاميع بتنحسب لحالها. العملة: '+d.cur,MU)],[W('الدخل',HD),W('',HD),W('بالشهر',HD),W('',HD)]],at=new Map;
const put=r=>{p.push([W(r.name),W(r.q?tn(r.q):''),W(r.plan,IN)]);at.set(r,p.length)};
d.inc.forEach(put);const i0=4,i1=p.length,ti=sum(d.inc.map(r=>r.plan));p.push([W('مجموع الدخل',ST),W('',ST),F(`SUM(C${i0}:C${i1})`,ti,SU)]);const pi=p.length;
p.push([],[W('البند',HD),W('النوع',HD),W('بالشهر',HD),W('',HD)]);const r0=p.length+1;d.rows.forEach(put);if(!d.rows.length)p.push([W(''),W(''),W(0,IN)]);const r1=p.length;
p.push([],[W('الملخص',HD),W('الهدف',HD),W('بالشهر',HD),W('من الدخل',HD)]);const s0=p.length+1;let out=0;
for(const[n,q,g]of d.types){const v=sum(d.rows.filter(r=>r.q===q).map(r=>r.plan)),k=p.length+1;out+=v;p.push([W(n),W(g/100,PC),F(`SUMIF(B${r0}:B${r1},A${k},C${r0}:C${r1})`,v),F(`IF(C${pi}>0,C${k}/C${pi},0)`,R(v,ti),PC)])}
const s1=p.length;p.push([W('الباقي',ST),W('',ST),F(`C${pi}-SUM(C${s0}:C${s1})`,ti-out,SU),F(`IF(C${pi}>0,C${s1+1}/C${pi},0)`,R(ti-out,ti),PC)]);
/* السنة: الشهر الفاضي مربوط بالخطة، واللي مسجل إله رقم بيطلع رقمه */
const y=[[W('سنة '+d.y,TI)],[W('الشهر اللي ما سجلت فيه رقم بياخد مبلغ الخطة. اكتب المصروف الفعلي فوقه.',MU)],[W('البند',HD),W('النوع',HD),...d.months.map(k=>W('شهر '+k,HD)),W('المجموع',HD)]];
const val=(r,i)=>r.m[i]??r.plan,line=r=>{const k=y.length+1;y.push([W(r.name),W(r.q?tn(r.q):''),...r.m.map((v,i)=>v==null?F(P+at.get(r),r.plan,IN):W(v,IN)),F(`SUM(C${k}:N${k})`,sum(r.m.map((_,i)=>val(r,i))),SU)])};
const tot=(name,f,vs,s=SU)=>{const k=y.length+1;y.push([W(name,s===SU?ST:N),W('',s===SU?ST:N),...vs.map((v,i)=>F(f(L(i+2),k),v,s)),F(`SUM(C${k}:N${k})`,sum(vs),SU)]);return k};
const M=d.months.map((_,i)=>i);d.inc.forEach(line);const inc=M.map(i=>sum(d.inc.map(r=>val(r,i)))),ki=tot('مجموع الدخل',c=>`SUM(${c}4:${c}${3+d.inc.length})`,inc);
const a=y.length+1;d.rows.forEach(line);if(!d.rows.length)y.push([]);const b=y.length,o=M.map(()=>0),z=[];
for(const[n,q]of d.types){const vs=M.map(i=>sum(d.rows.filter(r=>r.q===q).map(r=>val(r,i))));vs.forEach((v,i)=>o[i]+=v);z.push(tot(n,(c,k)=>`SUMIF($B$${a}:$B$${b},$A${k},${c}$${a}:${c}$${b})`,vs,MO))}
tot('الباقي',c=>`${c}${ki}-SUM(${c}${z[0]}:${c}${z[2]})`,M.map(i=>inc[i]-o[i]));
const S=[['الخطة',sheet(p,[30,18,18,14])],['السنة',sheet(y,[30,18,...M.map(()=>15),17],'<pane xSplit="1" ySplit="3" topLeftCell="B4" activePane="bottomRight" state="frozen"/>')]];
if(d.goals.length)S.push(['الأهداف',sheet([[W('الأهداف',TI)],[],[W('الهدف',HD),W('المطلوب',HD),W('معك',HD),W('ناقص',HD),W('الموعد',HD),W('لازم بالشهر',HD)],...d.goals.map((g,i)=>[W(g.name),W(g.target,IN),W(g.have,IN),F(`MAX(0,B${i+4}-C${i+4})`,Math.max(0,g.target-g.have)),W(g.date),W(g.need,MO)])],[30,18,18,18,16,18])]);
if(d.yearly.length)S.push(['مصاريف سنوية',sheet([[W('مصاريف سنوية',TI)],[],[W('المصروف',HD),W('المبلغ بالسنة',HD),W('شهر الدفع',HD)],...d.yearly.map(q=>[W(q.name),W(q.amount,IN),W(q.month)])],[30,18,14])]);
const X='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',ns='http://schemas.openxmlformats.org/',od=ns+'officeDocument/2006/relationships';
return zip([['[Content_Types].xml',`${X}<Types xmlns="${ns}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${S.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`],
['_rels/.rels',`${X}<Relationships xmlns="${ns}package/2006/relationships"><Relationship Id="rId1" Type="${od}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
['xl/workbook.xml',`${X}<workbook xmlns="${ns}spreadsheetml/2006/main" xmlns:r="${od}"><sheets>${S.map(([n],i)=>`<sheet name="${n}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>`],
['xl/_rels/workbook.xml.rels',`${X}<Relationships xmlns="${ns}package/2006/relationships">${S.map((_,i)=>`<Relationship Id="rId${i+1}" Type="${od}/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId${S.length+1}" Type="${od}/styles" Target="styles.xml"/></Relationships>`],
['xl/styles.xml',styles(d.sym)],...S.map(([,s],i)=>[`xl/worksheets/sheet${i+1}.xml`,s])])};

/* ---------- PDF: الصفحات بتنرسم صور، لأن الـ PDF لحاله ما بيوصل الحروف العربية ---------- */
const pdf=async d=>{
await Promise.all([400,700,900].map(w=>document.fonts.load(w+' 20px Cairo','اب12€'))).catch(()=>{});
const PW=1654,PH=2339,X0=110,X1=PW-110,pages=[],C={a:'#2f5d62',b:'#b5472a',c:'#d9a441',d:'#4f7a3f',g:'#7b569c'};let c,g,y;
const font=(s,w=400)=>g.font=`${w} ${s}px Cairo, Tahoma, Arial, sans-serif`;
const page=()=>{c=document.createElement('canvas');c.width=PW;c.height=PH;g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,PW,PH);pages.push(c);y=110};
const need=h=>{if(y+h>PH-110)page()};
const T=(s,px,py,o={})=>{font(o.s||32,o.w);g.fillStyle=o.c||'#1d2b2b';g.direction=o.ltr?'ltr':'rtl';g.textAlign=o.al||'right';g.textBaseline='middle';s=String(s);/* المبلغ بيصغر خطه، ما بينقص */if(o.fit){const w=g.measureText(s).width;if(w>o.max)font((o.s||32)*o.max/w,o.w)}else if(o.max&&g.measureText(s).width>o.max){while(s&&g.measureText(s+'…').width>o.max)s=s.slice(0,-1);s+='…'}g.fillText(s,px,py)};
const box=(bx,by,w,h,col,r=18)=>{g.fillStyle=col;g.beginPath();g.roundRect?g.roundRect(bx,by,w,h,r):g.rect(bx,by,w,h);g.fill()};
const money=(v,px,py,o={})=>T(d.money(v),px,py,{al:'left',ltr:true,fit:true,max:520,...o});
const head=(n,col,v)=>{need(76+60);box(X0,y,X1-X0,68,col);const k=col===C.c?'#2a1d00':'#fff';T(n,X1-28,y+34,{w:900,s:36,c:k});if(v!=null)money(v,X0+28,y+34,{w:900,s:36,c:k});y+=76};
const line=h=>{g.fillStyle='#e4dbc9';g.fillRect(X0,y+h-2,X1-X0,2);y+=h};
page();g.fillStyle=C.a;g.fillRect(0,0,PW,330);T('ميزانية البيت '+d.y,X1,105,{s:64,w:900,c:'#fff'});T(d.date,X0,105,{s:30,c:'#fff',al:'left',ltr:true});
[['الدخل بالشهر',d.total.inc],['المصروف بالشهر',d.total.inc-d.total.left],['الباقي بالشهر',d.total.left]].forEach(([n,v],i)=>{const px=X1-i*(X1-X0)/3;T(n,px,195,{s:30,c:'#fff'});money(v,px,250,{s:46,w:900,c:'#fff',al:'right',max:(X1-X0)/3-20})});y=380;
for(const[n,q]of d.types){const R=d.rows.filter(r=>r.q===q);head(n,C[q],d.total.t[q]);for(const r of R){need(58);T(r.name,X1-28,y+28,{max:950});money(r.plan,X0+28,y+28,{w:700});line(58)}if(!R.length){T('ما في بنود',X1-28,y+28,{c:'#5a6664'});y+=58}y+=26}
need(14*56+150);head('سنة '+d.y,C.d);const cols=['الشهر','الدخل',...d.types.map(t=>t[0]),'الباقي'],cw=(X1-X0)/6;
const row=(cs,w,bg)=>{if(bg)box(X0,y,X1-X0,54,bg,0);cs.forEach((v,i)=>{const px=X1-28-i*cw;typeof v==='string'?T(v,px,y+27,{s:27,w,max:cw-16}):money(v,px,y+27,{s:29,w,al:'right',max:cw-34,c:v<0?'#b3261e':undefined})});line(56)};
row(cols,700,'#f1e9d8');const sm=[0,0,0,0,0];d.year.forEach((m,i)=>{m.forEach((v,j)=>sm[j]+=v);row(['شهر '+(i+1),...m],400)});row(['المجموع',...sm],900,'#f1e9d8');y+=26;
if(d.goals.length){head('الأهداف',C.g);for(const o of d.goals){need(104);T(o.name,X1-28,y+30,{w:700,max:700});T(o.date?'الموعد '+o.date:'',X1-28,y+74,{s:27,c:'#5a6664'});money(o.have,X0+28,y+30,{w:700});T(`من ${d.money(o.target)}`,X0+28,y+74,{s:27,c:'#5a6664',al:'left'});line(104)}y+=26}
if(d.yearly.length){head('مصاريف سنوية',C.a);for(const o of d.yearly){need(58);T(o.name,X1-28,y+28,{max:700});T('شهر '+o.month,X0+560,y+28,{s:28,c:'#5a6664'});money(o.amount,X0+28,y+28,{w:700});line(58)}}
pages.forEach((q,i)=>{g=q.getContext('2d');T(`${i+1} / ${pages.length}`,PW/2,PH-55,{s:26,c:'#5a6664',al:'center',ltr:true})});
const out=[],pos=[];let at=0;const w=b=>{b=typeof b==='string'?te.encode(b):b;out.push(b);at+=b.length},obj=(n,...b)=>{pos[n]=at;w(n+' 0 obj\n');b.forEach(w);w('\nendobj\n')};
w('%PDF-1.4\n');obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,`<</Type/Pages/Count ${pages.length}/Kids[${pages.map((_,i)=>`${3+i*3} 0 R`).join(' ')}]>>`);
pages.forEach((q,i)=>{const n=3+i*3,j=Uint8Array.from(atob(q.toDataURL('image/jpeg',.88).split(',')[1]),s=>s.charCodeAt()),s='q 595.28 0 0 841.89 0 0 cm /I Do Q';
obj(n,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Resources<</XObject<</I ${n+2} 0 R>>>>/Contents ${n+1} 0 R>>`);obj(n+1,`<</Length ${s.length}>>stream\n${s}\nendstream`);obj(n+2,`<</Type/XObject/Subtype/Image/Width ${PW}/Height ${PH}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>stream\n`,j,'\nendstream')});
const xr=at,cnt=3+pages.length*3;w(`xref\n0 ${cnt}\n0000000000 65535 f \n${pos.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')}trailer<</Size ${cnt}/Root 1 0 R>>\nstartxref\n${xr}\n%%EOF`);return cat(out)};
window.BudgetExport={xlsx,pdf}})();

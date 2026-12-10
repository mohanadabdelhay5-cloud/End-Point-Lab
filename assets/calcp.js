/* © Mohanad Abdelhay — هذا العمل من صنع مهند عبدالحي، ولن تقدر على أن تأخذه سوى باستئذانه أولًا. */
/* تمرين الحسابات: خطوة خطوة، عربي فوق وقانون إنجليزي تحته، والطالب يكتب الناتج */
let CP=null;
const r2=x=>+x.toFixed(2),fmt=(x,d=5)=>(+x.toFixed(d)).toString();
function rnd05(x){return +(Math.round(x/0.05)*0.05).toFixed(2)}
function randData(k){const ex=EXPS[k],sm=ex.make(),eps=ex.flasks.map(f=>expectedEP(ex,sm,f.ind));
 if(k==='e1'){const b=rnd05(eps[0]);return [b,rnd05(b+(Math.random()<.5?0.05:0)),rnd05(b+(Math.random()<.5?-0.05:0.05))]}
 return eps.map(rnd05)}
function buildSteps(k,R){const S=[];
 const ask=(ar,en,val,unit,tol)=>S.push({ar,en,val,unit,tol});const say=(ar,en)=>S.push({ar,en});
 if(k==='e1'){const m=(R[0]+R[1]+R[2])/3,F=36.5*0.1/1000,c=m*F*1000/10;
  say('اكتب المعادلة، ومنها النسبة بين الـ standard والـ sample.','HCl + NaOH → NaCl + H₂O\n∴ 1 NaOH ≡ 1 HCl\n  (standard)  (sample)');
  ask('اجمع التلات قراءات، واقسم الناتج على 3. ده الـ Mean.',`Mean = (${R[0].toFixed(2)} + ${R[1].toFixed(2)} + ${R[2].toFixed(2)}) / 3`,m,'ml',0.011);
  ask('احسب F: اضرب 1 × الوزن الجزيئي لـ HCl × تركيز الـ NaOH، واقسم على 1000.','F = (1 × M.W. of HCl × 0.1) / 1000\nF = (1 × 36.5 × 0.1) / 1000',F,'g HCl',0.000006);
  ask('احسب التركيز: اضرب الـ Mean × F × 1000، واقسم على حجم العينة (10).',`Concn. of HCl = (E.P. × F × 1000) / 10\nConcn. = (${r2(m)} × ${fmt(F)} × 1000) / 10`,c,'g/L',Math.max(0.01,c*0.006));
  S.final=`Results:\n  1st reading = ${R[0].toFixed(2)} ml\n  2nd reading = ${R[1].toFixed(2)} ml\n  3rd reading = ${R[2].toFixed(2)} ml\n  Mean        = ${r2(m)} ml\nConc. of HCl = ${c.toFixed(3)} g/L`}
 if(k==='e2'){const [a,b]=R,co=2*(b-a),oh=b-co,F1=40*0.2/1000,F2=0.5*106*0.2/1000,c1=oh*F1*100,c2=co*F2*100;
  say('اكتب كل قراءة بتكافئ إيه.','E.P₁ (ph.ph.) ≡ OH⁻ + ½ CO₃²⁻\nE.P₂ (M.O.)   ≡ OH⁻ + CO₃²⁻');
  ask('حجم الكربونات: اطرح القراءة الأولى من التانية، واضرب الناتج × 2.',`CO₃²⁻ ≡ 2 (E.P₂ − E.P₁)\n      = 2 (${b.toFixed(2)} − ${a.toFixed(2)})`,co,'ml',0.011);
  ask('حجم الـ NaOH: اطرح حجم الكربونات من القراءة التانية.',`OH⁻ ≡ E.P₂ − 2 (E.P₂ − E.P₁)\n    = ${b.toFixed(2)} − ${r2(co)}`,oh,'ml',0.011);
  ask('F بتاع الـ NaOH: اضرب 1 × 40 × 0.2، واقسم على 1000.','F = (1 × M.W. of NaOH × 0.2) / (1 × 1000)\nF = (1 × 40 × 0.2) / 1000',F1,'g NaOH',0.000006);
  ask('تركيز الـ NaOH: حجم الـ NaOH × F × 1000، واقسم على 10.',`Concn. of NaOH = (OH⁻ volume × F × 1000) / 10\n               = (${r2(oh)} × ${fmt(F1)} × 1000) / 10`,c1,'g/L',Math.max(0.01,Math.abs(c1)*0.006));
  ask('F بتاع الـ Na₂CO₃: هنا a = ½ (لأن 2 HCl ≡ 1 Na₂CO₃). اضرب ½ × 106 × 0.2، واقسم على 1000.','F = (½ × M.W. of Na₂CO₃ × 0.2) / (1 × 1000)\nF = (0.5 × 106 × 0.2) / 1000',F2,'g Na₂CO₃',0.000006);
  ask('تركيز الـ Na₂CO₃: حجم الكربونات × F × 1000، واقسم على 10.',`Concn. of Na₂CO₃ = (CO₃²⁻ volume × F × 1000) / 10\n                 = (${r2(co)} × ${fmt(F2)} × 1000) / 10`,c2,'g/L',Math.max(0.01,c2*0.006));
  S.final=`E.P₁ = ${a.toFixed(2)} ml   E.P₂ = ${b.toFixed(2)} ml\nCO₃²⁻ ≡ ${r2(co)} ml   OH⁻ ≡ ${r2(oh)} ml\nConcn. of NaOH   = ${c1.toFixed(3)} g/L\nConcn. of Na₂CO₃ = ${c2.toFixed(3)} g/L`}
 if(k==='e3'){const [a,b]=R,d=b-a,F1=36.5*0.1/1000,F2=60*0.1/1000,c1=a*F1*100,c2=d*F2*100;
  say('اكتب كل قراءة بتكافئ إيه.','E.P₁ (M.O.)   ≡ HCl only\nE.P₂ (ph.ph.) ≡ HCl + CH₃COOH');
  ask('حجم الـ CH₃COOH: اطرح القراءة الأولى من التانية.',`CH₃COOH ≡ E.P₂ − E.P₁\n        = ${b.toFixed(2)} − ${a.toFixed(2)}`,d,'ml',0.011);
  ask('F بتاع الـ HCl: اضرب 1 × 36.5 × 0.1، واقسم على 1000.','F = (1 × M.W. of HCl × 0.1) / (1 × 1000)\nF = (1 × 36.5 × 0.1) / 1000',F1,'g HCl',0.000006);
  ask('تركيز الـ HCl: القراءة الأولى × F × 1000، واقسم على 10.',`Concn. of HCl = (E.P₁ × F × 1000) / 10\n              = (${a.toFixed(2)} × ${fmt(F1)} × 1000) / 10`,c1,'g/L',Math.max(0.01,c1*0.006));
  ask('F بتاع الـ CH₃COOH: اضرب 1 × 60 × 0.1، واقسم على 1000.','F = (1 × M.W. of CH₃COOH × 0.1) / (1 × 1000)\nF = (1 × 60 × 0.1) / 1000',F2,'g CH₃COOH',0.000006);
  ask('تركيز الـ CH₃COOH: الفرق × F × 1000، واقسم على 10.',`Concn. of CH₃COOH = ((E.P₂ − E.P₁) × F × 1000) / 10\n                  = (${r2(d)} × ${fmt(F2)} × 1000) / 10`,c2,'g/L',Math.max(0.01,c2*0.006));
  S.final=`E.P₁ = ${a.toFixed(2)} ml   E.P₂ = ${b.toFixed(2)} ml\nCH₃COOH ≡ ${r2(d)} ml\nConcn. of HCl     = ${c1.toFixed(3)} g/L\nConcn. of CH₃COOH = ${c2.toFixed(3)} g/L`}
 return S}
function dataCard(k,R){const ex=EXPS[k],t=ex.titrant;const L=k==='e1'?R.map((v,i)=>`${['1st','2nd','3rd'][i]} reading (E.P. ph.ph.) = ${v.toFixed(2)} ml`):[`E.P₁ (${ex.flasks[0].ind==='php'?'ph.ph.':'M.O.'}) = ${R[0].toFixed(2)} ml`,`E.P₂ (${ex.flasks[1].ind==='php'?'ph.ph.':'M.O.'}) = ${R[1].toFixed(2)} ml`];
 const mw=k==='e1'?['HCl = 36.5']:k==='e2'?['NaOH = 40','Na₂CO₃ = 106']:['HCl = 36.5','CH₃COOH = 60'];
 return `<div class="cdata"><div class="ar">📋 البيانات اللي معاك:</div><pre class="enb">${ex.title}\nSample = 10 ml\nIn burette: ${t.N} N ${t.name}\n${L.join('\n')}\nM.W.: ${mw.join(' · ')}</pre></div>`}
function pageCalc(){const last=ST.get('lastrun',null);
 $('#app').innerHTML=`<h1>تمرين الحسابات</h1><p class="sub">بنحسب سوا خطوة خطوة: فوق هتلاقي بالعربي تعمل إيه، وتحته القانون بالإنجليزي تكتبه في ورقتك، وبعدين تكتب الناتج وأنا أقولك صح ولا لأ.</p>
 ${last?`<button class="cpbig" onclick="CSTART('${last.k}',${JSON.stringify(last.rec)})"><b>🧪 احسب بقراءاتك من المعمل</b><span class="en" dir="ltr">Exp ${last.k.slice(1)} · ${last.rec.map(x=>x.toFixed(2)+' ml').join(' · ')}</span></button>`:''}
 <button class="cpbig hot" onclick="CSTART('e1')"><b>🎲 خد تجربة 1 عشوائية بنتائجها وامتحن عليها</b><span>تجربة التيمز (HCl ≠ NaOH)</span></button>
 <div class="row" style="margin-top:10px"><button class="btn" onclick="CSTART('e2')">تجربة 2 عشوائية</button><button class="btn" onclick="CSTART('e3')">تجربة 3 عشوائية</button></div>`}
function CSTART(k,R){R=R&&R.length?R:randData(k);CP={k,R,S:buildSteps(k,R),i:0,ok:0,shown:0};cDraw()}
function cDraw(){const {k,R,S,i}=CP;if(i>=S.length)return cEnd();const s=S[i];
 $('#app').innerHTML=`<div class="row" style="justify-content:space-between"><span class="pill">الخطوة ${i+1} من ${S.length}</span><button class="lnk" onclick="pageCalc()">رجوع</button></div>
 <div class="bar" style="margin-top:8px"><i style="width:${i/S.length*100}%;background:var(--ac)"></i></div>
 ${i===0?dataCard(k,R):`<details class="cdatad"><summary>📋 البيانات</summary>${dataCard(k,R)}</details>`}
 <div class="cstep"><div class="ar">${s.ar}</div><div class="wr">✍️ اكتب ده في ورقتك:</div><pre class="enb">${esc(s.en)}${s.val!=null?' = ?':''}</pre>
 ${s.val!=null?`<div class="cin"><input id="cans" type="text" inputmode="decimal" dir="ltr" placeholder="الناتج" autocomplete="off"><span class="en">${s.unit}</span><button class="btn pri" onclick="CCHECK()">تحقق</button></div><div id="cfb"></div>`
 :`<button class="btn pri" style="width:100%;margin-top:10px" onclick="CP.i++;cDraw()">✓ كتبتها، اللي بعده</button>`}</div>`;
 const inp=$('#cans');if(inp)inp.addEventListener('keydown',e=>{if(e.key==='Enter')CCHECK()});scrollTo(0,0)}
function CCHECK(){const s=CP.S[CP.i],raw=($('#cans').value||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace('٫','.').replace(',','.').trim(),v=parseFloat(raw);
 if(!isFinite(v)){$('#cfb').innerHTML='<div class="fb no">اكتب رقم الأول.</div>';return}
 const good=Math.abs(v-s.val)<=s.tol,ans=fmt(s.val,s.unit.startsWith('g ')?5:3);
 if(good&&!s.tried)CP.ok++;s.tried=1;
 $('#cfb').innerHTML=good?`<div class="fb ok"><b>صح ✓</b><pre class="enb" style="margin-top:6px">${esc(s.en)} = ${ans} ${s.unit}</pre></div><button class="btn pri" style="width:100%;margin-top:8px" onclick="CP.i++;cDraw()">اللي بعده ←</button>`
 :`<div class="fb no"><b>مش مظبوط.</b> ${hintFor(v,s)}</div><div class="row" style="margin-top:8px"><button class="btn" onclick="$('#cans').value='';$('#cans').focus()">جرّب تاني</button><button class="btn" onclick="CSHOW()">وريني الحل</button></div>`}
function hintFor(v,s){const r=v/s.val;if(Math.abs(r-10)<0.5||Math.abs(r-0.1)<0.05)return 'الرقم صح بس الفاصلة العشرية في مكان غلط. راجع القسمة على 1000 أو على 10.';if(Math.abs(r-2)<0.1||Math.abs(r-0.5)<0.05)return 'الناتج ضعف أو نص الصح. راجع الـ ×2 أو الـ ½.';if(Math.abs(r-3)<0.1)return 'شكلك نسيت تقسم على 3.';return 'راجع الأرقام اللي فوق وجرّب تاني.'}
function CSHOW(){const s=CP.S[CP.i];$('#cfb').innerHTML=`<div class="fb ok"><b>الحل:</b><pre class="enb" style="margin-top:6px">${esc(s.en)} = ${fmt(s.val,s.unit.startsWith('g ')?5:3)} ${s.unit}</pre></div><button class="btn pri" style="width:100%;margin-top:8px" onclick="CP.i++;cDraw()">اللي بعده ←</button>`}
function cEnd(){const n=CP.S.filter(s=>s.val!=null).length,p=Math.round(CP.ok/n*100);
 $('#app').innerHTML=`<div class="card" style="text-align:center"><div style="font:800 50px var(--fe);color:${p>=80?'var(--ok)':p>=50?'var(--gold)':'var(--bad)'}">${CP.ok} / ${n}</div><h3>${p>=80?'جدع! اشرب شاي، بس متنساش في الامتحان ☕':'بسيطة، اشرب شاي وجرّب تاني ☕'}</h3></div>
 <div class="cstep"><div class="ar">✍️ ده شكل الحل في ورقتك:</div><pre class="enb">${esc(CP.S.final)}</pre></div>
 <div class="row" style="margin-top:12px"><button class="btn pri" onclick="CSTART('${CP.k}')">تجربة عشوائية تانية</button><button class="btn" onclick="pageCalc()">رجوع</button><a class="btn" href="index.html#${CP.k}">على المعمل</a></div>`;scrollTo(0,0)}

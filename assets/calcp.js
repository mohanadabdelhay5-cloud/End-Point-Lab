/* © Mohanad Abdelhay — هذا العمل من صنع مهند عبدالحي، ولن تقدر على أن تأخذه سوى باستئذانه أولًا. */
/* تمرين الحسابات: خطوة خطوة، عربي فوق وقانون إنجليزي تحته، والطالب يكتب الناتج */
let CP=null;
const rr=(x,d)=>Math.round((x+(x>=0?1e-9:-1e-9))*Math.pow(10,d))/Math.pow(10,d);const r2=x=>rr(x,2).toFixed(2),fmt=(x,d=5)=>(rr(x,d)).toString();
function rnd05(x){return +(Math.round(x/0.05)*0.05).toFixed(2)}
function randData(k){const ex=EXPS[k],sm=ex.make(),eps=ex.flasks.map(f=>expectedEP(ex,sm,f.ind));
 if(k==='e1'){const b=rnd05(eps[0]);return [b,rnd05(b+(Math.random()<.5?0.05:0)),rnd05(b+(Math.random()<.5?-0.05:0.05))]}
 return eps.map(rnd05)}
function buildSteps(k,R){const S=[];
 const ask=(ar,en,val,unit,tol,why,keys)=>S.push({ar,en,val,unit,tol,why,keys});const say=(ar,en,why)=>S.push({ar,en,why});
 if(k==='e1'){const m=(R[0]+R[1]+R[2])/3,F=36.5*0.1/1000,c=(+r2(m))*F*1000/10;
  say('اكتب المعادلة في ورقتك.','HCl + NaOH → NaCl + H₂O\n∴ 1 NaOH ≡ 1 HCl\n  (standard)  (sample)','يعني كل جزيء NaOH بيتعادل مع جزيء HCl واحد. عشان كده الرقم اللي قدام الـ HCl في قانون F هو 1.');
  ask('احسب المتوسط (Mean): اجمع التلات قراءات، واقسم على 3.',`Mean = (${R[0].toFixed(2)} + ${R[1].toFixed(2)} + ${R[2].toFixed(2)}) / 3`,m,'ml',0.011,'التلات قراءات = عملت التجربة 3 مرات وكتبت رقم البيوريت كل مرة. المتوسط (Mean) هو اللي بيتحط مكان E.P₁ في القانون.',`${R[0].toFixed(2)} + ${R[1].toFixed(2)} + ${R[2].toFixed(2)} = ثم ÷ 3 =`);
  ask('احسب F: اضرب 1 × 36.5 × 0.1، واقسم على 1000.','F = (1 × M.W. of HCl × 0.1) / 1000\nF = (1 × 36.5 × 0.1) / 1000',F,'g HCl',0.000006,'F معناه: كل 1 ml من الـ NaOH بيعادل كام جرام HCl. و0.1 = تركيز الـ NaOH.<br>36.5 = الوزن الجزيئي لـ HCl، وده <b>رقم ثابت</b>: H (1) + Cl (35.5) = 36.5. لو الدكتور كتب رقم تاني في ورقة الامتحان، استخدم رقمه.','1 × 36.5 × 0.1 = ثم ÷ 1000 =');
  ask('احسب التركيز: حط الـ Mean مكان E.P₁، واضرب × F × 1000، واقسم على 10.',`Concn. of HCl = (E.P₁ × F × 1000) / 10\n              = (${r2(m)} × ${fmt(F)} × 1000) / 10`,c,'g/L',Math.max(0.01,c*0.006),'ده الناتج النهائي: كام جرام HCl في اللتر. الـ 10 هي حجم العينة اللي حطيناه في الفلاسك.',`${r2(m)} × ${fmt(F)} × 1000 = ثم ÷ 10 =`);
  S.final=`Results:\n  1st reading = ${R[0].toFixed(2)} ml\n  2nd reading = ${R[1].toFixed(2)} ml\n  3rd reading = ${R[2].toFixed(2)} ml\n  Mean        = ${r2(m)} ml\nConc. of HCl = ${rr(c,3).toFixed(3)} g/L`}
 if(k==='e2'){const [a,b]=R,co=2*(b-a),oh=b-co,F1=40*0.2/1000,F2=0.5*106*0.2/1000,c1=oh*F1*100,c2=co*F2*100;
  say('اكتب كل قراءة بتكافئ إيه.','E.P₁ (ph.ph.) ≡ OH⁻ + ½ CO₃²⁻\nE.P₂ (M.O.)   ≡ OH⁻ + CO₃²⁻','الـ ph.ph. بيقلب بدري (بعد الـ NaOH ونص الكربونات)، والـ M.O. بيقلب في الآخر (بعد الكل).');
  ask('حجم الكربونات: اطرح القراءة الأولى من التانية، واضرب الناتج × 2.',`CO₃²⁻ ≡ 2 (E.P₂ − E.P₁)\n      = 2 (${b.toFixed(2)} − ${a.toFixed(2)})`,co,'ml',0.011,'الفرق بين القراءتين = نص الكربونات بس، فبنضربه × 2.',`${b.toFixed(2)} − ${a.toFixed(2)} = ثم × 2 =`);
  ask('حجم الـ NaOH: اطرح حجم الكربونات من القراءة التانية.',`OH⁻ ≡ E.P₂ − 2 (E.P₂ − E.P₁)\n    = ${b.toFixed(2)} − ${r2(co)}`,oh,'ml',0.011,'القراءة التانية = الـ NaOH + الكربونات كلها. نطرح الكربونات يفضل الـ NaOH.',`${b.toFixed(2)} − ${r2(co)} =`);
  ask('F بتاع الـ NaOH: اضرب 1 × 40 × 0.2، واقسم على 1000.','F = (1 × M.W. of NaOH × 0.2) / (1 × 1000)\nF = (1 × 40 × 0.2) / 1000',F1,'g NaOH',0.000006,'40 = الوزن الجزيئي لـ NaOH، و0.2 = تركيز الـ HCl اللي في البيوريت.','1 × 40 × 0.2 = ثم ÷ 1000 =');
  ask('تركيز الـ NaOH: حجم الـ NaOH × F × 1000، واقسم على 10.',`Concn. of NaOH = (OH⁻ volume × F × 1000) / 10\n               = (${r2(oh)} × ${fmt(F1)} × 1000) / 10`,c1,'g/L',Math.max(0.01,Math.abs(c1)*0.006),'ده تركيز الـ NaOH بالجرام في اللتر.',`${r2(oh)} × ${fmt(F1)} × 1000 = ثم ÷ 10 =`);
  ask('F بتاع الـ Na₂CO₃: هنا a = ½ (لأن 2 HCl ≡ 1 Na₂CO₃). اضرب ½ × 106 × 0.2، واقسم على 1000.','F = (½ × M.W. of Na₂CO₃ × 0.2) / (1 × 1000)\nF = (0.5 × 106 × 0.2) / 1000',F2,'g Na₂CO₃',0.000006,'هنا ½ لأن كل جزيء Na₂CO₃ محتاج 2 HCl. و106 = الوزن الجزيئي.','0.5 × 106 × 0.2 = ثم ÷ 1000 =');
  ask('تركيز الـ Na₂CO₃: حجم الكربونات × F × 1000، واقسم على 10.',`Concn. of Na₂CO₃ = (CO₃²⁻ volume × F × 1000) / 10\n                 = (${r2(co)} × ${fmt(F2)} × 1000) / 10`,c2,'g/L',Math.max(0.01,c2*0.006),'ده تركيز الـ Na₂CO₃ بالجرام في اللتر.',`${r2(co)} × ${fmt(F2)} × 1000 = ثم ÷ 10 =`);
  S.final=`E.P₁ = ${a.toFixed(2)} ml   E.P₂ = ${b.toFixed(2)} ml\nCO₃²⁻ ≡ ${r2(co)} ml   OH⁻ ≡ ${r2(oh)} ml\nConcn. of NaOH   = ${rr(c1,3).toFixed(3)} g/L\nConcn. of Na₂CO₃ = ${rr(c2,3).toFixed(3)} g/L`}
 if(k==='e3'){const [a,b]=R,d=b-a,F1=36.5*0.1/1000,F2=60*0.1/1000,c1=a*F1*100,c2=d*F2*100;
  say('اكتب كل قراءة بتكافئ إيه.','E.P₁ (M.O.)   ≡ HCl only\nE.P₂ (ph.ph.) ≡ HCl + CH₃COOH','الـ M.O. بيقلب بعد الـ HCl بس، والـ ph.ph. بيقلب بعد الحمضين.');
  ask('حجم الـ CH₃COOH: اطرح القراءة الأولى من التانية.',`CH₃COOH ≡ E.P₂ − E.P₁\n        = ${b.toFixed(2)} − ${a.toFixed(2)}`,d,'ml',0.011,'القراءة الأولى = الـ HCl بس، والتانية = الحمضين. الفرق = الخليك لوحده.',`${b.toFixed(2)} − ${a.toFixed(2)} =`);
  ask('F بتاع الـ HCl: اضرب 1 × 36.5 × 0.1، واقسم على 1000.','F = (1 × M.W. of HCl × 0.1) / (1 × 1000)\nF = (1 × 36.5 × 0.1) / 1000',F1,'g HCl',0.000006,'0.1 = تركيز الـ NaOH.<br>36.5 = الوزن الجزيئي لـ HCl، وده <b>رقم ثابت</b>: H (1) + Cl (35.5) = 36.5. لو الدكتور كتب رقم تاني في ورقة الامتحان، استخدم رقمه.','1 × 36.5 × 0.1 = ثم ÷ 1000 =');
  ask('تركيز الـ HCl: القراءة الأولى × F × 1000، واقسم على 10.',`Concn. of HCl = (E.P₁ × F × 1000) / 10\n              = (${a.toFixed(2)} × ${fmt(F1)} × 1000) / 10`,c1,'g/L',Math.max(0.01,c1*0.006),'ده تركيز الـ HCl بالجرام في اللتر.',`${a.toFixed(2)} × ${fmt(F1)} × 1000 = ثم ÷ 10 =`);
  ask('F بتاع الـ CH₃COOH: اضرب 1 × 60 × 0.1، واقسم على 1000.','F = (1 × M.W. of CH₃COOH × 0.1) / (1 × 1000)\nF = (1 × 60 × 0.1) / 1000',F2,'g CH₃COOH',0.000006,'60 = الوزن الجزيئي لـ CH₃COOH.','1 × 60 × 0.1 = ثم ÷ 1000 =');
  ask('تركيز الـ CH₃COOH: الفرق × F × 1000، واقسم على 10.',`Concn. of CH₃COOH = ((E.P₂ − E.P₁) × F × 1000) / 10\n                  = (${r2(d)} × ${fmt(F2)} × 1000) / 10`,c2,'g/L',Math.max(0.01,c2*0.006),'ده تركيز الخليك بالجرام في اللتر.',`${r2(d)} × ${fmt(F2)} × 1000 = ثم ÷ 10 =`);
  S.final=`E.P₁ = ${a.toFixed(2)} ml   E.P₂ = ${b.toFixed(2)} ml\nCH₃COOH ≡ ${r2(d)} ml\nConcn. of HCl     = ${rr(c1,3).toFixed(3)} g/L\nConcn. of CH₃COOH = ${rr(c2,3).toFixed(3)} g/L`}
 return S}
const SHOWV=(x,u)=>u==='ml'?rr(x,2).toFixed(2):u==='g/L'?rr(x,3).toFixed(3):fmt(x,5);
function modelText(k,R){const F=x=>fmt(x,5),T3=x=>rr(x,3).toFixed(3);
 if(k==='e1'){const m=(R[0]+R[1]+R[2])/3,f=0.00365,c=(+r2(m))*f*100;return `For HCl:
  HCl + NaOH → NaCl + H₂O
  ∴ 1 NaOH ≡ 1 HCl
    (standard)  (sample)

Equivalence factor (F):
  each ml of 0.1 N NaOH ≡ (1 × M.W. of HCl × 0.1) / 1000
                        ≡ (1 × 36.5 × 0.1) / 1000
                        ≡ ${F(f)} g HCl

Results:              E.P Ph.Ph
  1st reading       = ${R[0].toFixed(2)} ml
  2nd reading       = ${R[1].toFixed(2)} ml
  3rd reading       = ${R[2].toFixed(2)} ml
  Mean              = ${r2(m)} ml

Concentration:
  Concn. of HCl = (E.P₁ × F × 1000) / 10
                = (${r2(m)} × ${F(f)} × 1000) / 10
                = ${T3(c)} g/L

Conc. of HCl = ${T3(c)} g/L`}
 if(k==='e2'){const [a,b]=R,co=2*(b-a),oh=b-co,f1=0.008,f2=0.0106,c1=oh*f1*100,c2=co*f2*100;return `E.P₁ (ph.ph.) ≡ OH⁻ + ½ CO₃²⁻
E.P₂ (M.O.)   ≡ OH⁻ + CO₃²⁻
∴ (E.P₂ − E.P₁) ≡ ½ CO₃²⁻
∴ 2 (E.P₂ − E.P₁) ≡ CO₃²⁻          = 2 (${b.toFixed(2)} − ${a.toFixed(2)}) = ${r2(co)} ml
∴ [E.P₂ − 2 (E.P₂ − E.P₁)] ≡ OH⁻   = ${b.toFixed(2)} − ${r2(co)} = ${r2(oh)} ml

For NaOH:
  NaOH + HCl → NaCl + H₂O
  ∴ 1 HCl ≡ 1 NaOH
   (standard) (sample)
Equivalence factor (F):
  each ml of 0.2 N HCl ≡ (1 × M.W. of NaOH × 0.2) / (1 × 1000)
                       ≡ (1 × 40 × 0.2) / 1000 ≡ ${F(f1)} g NaOH
Concentration:
  Concn. of NaOH = ([E.P₂ − 2 (E.P₂ − E.P₁)] × F × 1000) / 10
                 = (${r2(oh)} × ${F(f1)} × 1000) / 10 = ${T3(c1)} g/L

For Na₂CO₃:
  Na₂CO₃ + 2HCl → 2NaCl + CO₂ + H₂O
  ∴ 2 HCl ≡ 1 Na₂CO₃
  ∴ 1 HCl ≡ ½ Na₂CO₃
   (standard) (sample)
Equivalence factor (F):
  each ml of 0.2 N HCl ≡ (½ × M.W. of Na₂CO₃ × 0.2) / (1 × 1000)
                       ≡ (½ × 106 × 0.2) / 1000 ≡ ${F(f2)} g Na₂CO₃
Concentration:
  Concn. of Na₂CO₃ = (2 (E.P₂ − E.P₁) × F × 1000) / 10
                   = (${r2(co)} × ${F(f2)} × 1000) / 10 = ${T3(c2)} g/L

Results:
  E.P₁ = ${a.toFixed(2)} ml
  E.P₂ = ${b.toFixed(2)} ml
  Concn. of NaOH   = ${T3(c1)} g/L
  Concn. of Na₂CO₃ = ${T3(c2)} g/L`}
 const [a,b]=R,d=b-a,f1=0.00365,f2=0.006,c1=a*f1*100,c2=d*f2*100;return `E.P₁ (M.O. reading)   ≡ HCl only
E.P₂ (ph.ph. reading) ≡ HCl + CH₃COOH
∴ (E.P₂ − E.P₁) ≡ CH₃COOH only = ${b.toFixed(2)} − ${a.toFixed(2)} = ${r2(d)} ml

For HCl:
  HCl + NaOH → NaCl + H₂O
  ∴ 1 NaOH ≡ 1 HCl
   (standard) (sample)
Equivalence factor (F):
  each ml of 0.1 N NaOH ≡ (1 × M.W. of HCl × 0.1) / (1 × 1000)
                        ≡ (1 × 36.5 × 0.1) / 1000 ≡ ${F(f1)} g HCl
Concentration:
  Concn. of HCl = (E.P₁ × F × 1000) / 10
                = (${a.toFixed(2)} × ${F(f1)} × 1000) / 10 = ${T3(c1)} g/L

For CH₃COOH:
  CH₃COOH + NaOH → CH₃COONa + H₂O
  ∴ 1 NaOH ≡ 1 CH₃COOH
   (standard) (sample)
Equivalence factor (F):
  each ml of 0.1 N NaOH ≡ (1 × M.W. of CH₃COOH × 0.1) / (1 × 1000)
                        ≡ (1 × 60 × 0.1) / 1000 ≡ ${F(f2)} g CH₃COOH
Concentration:
  Concn. of CH₃COOH = ((E.P₂ − E.P₁) × F × 1000) / 10
                    = (${r2(d)} × ${F(f2)} × 1000) / 10 = ${T3(c2)} g/L

Results:
  E.P₁ = ${a.toFixed(2)} ml
  E.P₂ = ${b.toFixed(2)} ml
  Concn. of HCl     = ${T3(c1)} g/L
  Concn. of CH₃COOH = ${T3(c2)} g/L`}
function dataCard(k,R){const ex=EXPS[k],t=ex.titrant;const L=k==='e1'?R.map((v,i)=>`${['1st','2nd','3rd'][i]} reading (E.P. ph.ph.) = ${v.toFixed(2)} ml`):[`E.P₁ (${ex.flasks[0].ind==='php'?'ph.ph.':'M.O.'}) = ${R[0].toFixed(2)} ml`,`E.P₂ (${ex.flasks[1].ind==='php'?'ph.ph.':'M.O.'}) = ${R[1].toFixed(2)} ml`];
 const mw=k==='e1'?['HCl = 36.5']:k==='e2'?['NaOH = 40','Na₂CO₃ = 106']:['HCl = 36.5','CH₃COOH = 60'];
 return `<div class="cdata"><div class="ar">📋 البيانات اللي معاك:</div><pre class="enb">${ex.title}\nSample = 10 ml\nIn burette: ${t.N} N ${t.name}\n${L.join('\n')}\nM.W.: ${mw.join(' · ')}</pre></div>`}
function pageCalc(){const last=ST.get('lastrun',null);
 $('#app').innerHTML=`<h1>امتحن نفسك في الحسابات</h1>
 <div class="how3"><div><span>1</span>هديك أرقام التجربة</div><div><span>2</span>أقولك بالعربي تعمل إيه</div><div><span>3</span>تحسبها وتكتب الناتج</div></div>
 <button class="cpbig hot" onclick="CSTART('e1')"><b>▶ ابدأ (تجربة 1: HCl)</b><span>أرقام جاهزة لتجربة التيمز، وهنحسب سوا خطوة خطوة</span></button>
 ${last?`<button class="cpbig" onclick="CSTART('${last.k}',${JSON.stringify(last.rec)})"><b>🧪 احسب بأرقامك اللي طلعت في المعمل</b><span class="en" dir="ltr">Exp ${last.k.slice(1)} · ${last.rec.map(x=>x.toFixed(2)+' ml').join(' · ')}</span></button>`:''}
 <details class="more"><summary>تجارب تانية (من المذكرة)</summary><div class="row" style="margin-top:8px"><button class="btn" onclick="CSTART('e2')">تجربة 2: NaOH & Na₂CO₃</button><button class="btn" onclick="CSTART('e3')">تجربة 3: HCl & CH₃COOH</button></div></details>
 <p class="sub" style="margin-top:12px">💡 هات ورقة وقلم وآلة حاسبة قبل ما تبدأ.</p><p class="sub" style="font-size:12.5px">ℹ️ الموقع ده مساعدة للمذاكرة. المرجع الأساسي هو ملف التيمز وكلام المعيد في المعمل.</p>`}
function CSTART(k,R){R=R&&R.length?R:randData(k);CP={k,R,S:buildSteps(k,R),i:0,ok:0,shown:0};cDraw()}
function cDraw(){const {k,R,S,i}=CP;if(i>=S.length)return cEnd();const s=S[i];
 $('#app').innerHTML=`<div class="row" style="justify-content:space-between"><span class="pill">الخطوة ${i+1} من ${S.length}</span><button class="lnk" onclick="pageCalc()">رجوع</button></div>
 <div class="bar" style="margin-top:8px"><i style="width:${i/S.length*100}%;background:var(--ac)"></i></div>
 ${i===0?dataCard(k,R):`<details class="cdatad"><summary>📋 البيانات</summary>${dataCard(k,R)}</details>`}
 <div class="cstep"><div class="ar">${s.ar}</div>${s.why?`<div class="why">💬 ${s.why}</div>`:''}
 <div class="wr">✍️ اكتب ده في ورقتك:</div><pre class="enb">${esc(s.en)}${s.val!=null?' = ?':''}</pre>
 ${s.keys?`<div class="keys">🧮 على الآلة الحاسبة: ${s.keys.split(' ثم ').map(p=>`<span class="kc" dir="ltr">${esc(p)}</span>`).join(' وبعدين ')}</div>`:''}
 ${s.val!=null?`<div class="lbl">اكتب الناتج هنا:</div><div class="cin"><input id="cans" type="text" inputmode="decimal" dir="ltr" placeholder="مثلاً 3.5" autocomplete="off"><span class="en">${s.unit}</span></div><button class="btn pri big" style="width:100%" onclick="CCHECK()">تحقق ✓</button><div id="cfb"></div>`
 :`<button class="btn pri big" style="width:100%;margin-top:12px" onclick="CP.i++;cDraw()">✓ كتبتها، اللي بعده</button>`}</div>`;
 const inp=$('#cans');if(inp)inp.addEventListener('keydown',e=>{if(e.key==='Enter')CCHECK()});scrollTo(0,0)}
function CCHECK(){const s=CP.S[CP.i],raw=($('#cans').value||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace('٫','.').replace(',','.').trim(),v=parseFloat(raw);
 if(!isFinite(v)){$('#cfb').innerHTML='<div class="fb no">اكتب رقم الأول.</div>';return}
 const good=Math.abs(v-s.val)<=s.tol,ans=fmt(s.val,s.unit.startsWith('g ')?5:3);
 if(!s.tried){s.first=v;if(good)CP.ok++}s.tried=1;s.last=v;
 $('#cfb').innerHTML=good?`<div class="fb ok"><b>صح ✓</b><pre class="enb" style="margin-top:6px">${esc(s.en)} = ${SHOWV(s.val,s.unit)} ${s.unit}</pre></div><button class="btn pri" style="width:100%;margin-top:8px" onclick="CP.i++;cDraw()">اللي بعده ←</button>`
 :`<div class="fb no"><b>مش مظبوط.</b> ${hintFor(v,s)}</div><div class="row" style="margin-top:8px"><button class="btn" onclick="$('#cans').value='';$('#cans').focus()">جرّب تاني</button><button class="btn" onclick="CSHOW()">وريني الحل</button></div>`}
function hintFor(v,s){const r=v/s.val;if(Math.abs(r-10)<0.5||Math.abs(r-0.1)<0.05)return 'الرقم صح بس الفاصلة العشرية في مكان غلط. راجع القسمة على 1000 أو على 10.';if(Math.abs(r-2)<0.1||Math.abs(r-0.5)<0.05)return 'الناتج ضعف أو نص الصح. راجع الـ ×2 أو الـ ½.';if(Math.abs(r-3)<0.1)return 'شكلك نسيت تقسم على 3.';return 'راجع الأرقام اللي فوق وجرّب تاني.'}
function CSHOW(){const s=CP.S[CP.i];s.shown=1;$('#cfb').innerHTML=`<div class="fb ok"><b>الحل:</b><pre class="enb" style="margin-top:6px">${esc(s.en)} = ${SHOWV(s.val,s.unit)} ${s.unit}</pre></div><button class="btn pri" style="width:100%;margin-top:8px" onclick="CP.i++;cDraw()">اللي بعده ←</button>`}
function cEnd(){const n=CP.S.filter(s=>s.val!=null).length,p=Math.round(CP.ok/n*100);
 $('#app').innerHTML=`<div class="card" style="text-align:center"><div style="font:800 50px var(--fe);color:${p>=80?'var(--ok)':p>=50?'var(--gold)':'var(--bad)'}">${CP.ok} من ${n}</div><div class="sub">إجابات صح</div><h3>${p>=80?'جدع! اشرب شاي، بس متنساش في الامتحان ☕':'بسيطة، اشرب شاي وجرّب تاني ☕'}</h3></div>
 <div class="cstep"><div class="ar">📊 إجابتك ضد الإجابة الصح</div><div class="tbl" dir="ltr" style="margin-top:8px"><table><tr><th>Step</th><th>Your answer</th><th>Correct</th><th></th></tr>${CP.S.filter(x=>x.val!=null).map(x=>{let lab=(x.en.split('\n').find(l=>!/:\s*$/.test(l.trim()))||'').split(/[=≡]/)[0].trim();if(x.unit==='ml')lab+=' (ml)';if(x.unit.startsWith('g '))lab='F ('+x.unit.replace('g ','')+')';const ok=x.first!=null&&Math.abs(x.first-x.val)<=x.tol,dp=x.unit.startsWith('g ')?5:3;return `<tr><td>${esc(lab)}</td><td>${x.first!=null?x.first:'—'}</td><td><b>${SHOWV(x.val,x.unit)}</b> ${x.unit}</td><td style="color:${ok?'var(--ok)':'var(--bad)'};font-weight:800">${ok?'✓':'✗'}</td></tr>`}).join('')}</table></div><div class="sub" style="font-size:12.5px;margin-top:6px">العمود «Your answer» هو أول رقم كتبته في كل خطوة.</div></div>
 <div class="cstep"><div class="ar">✅ الإجابة النموذجية بالحرف (اكتبها كده في الورقة تاخد الدرجة كاملة)</div><pre class="enb paper2">${esc(modelText(CP.k,CP.R))}</pre><div class="sub" style="font-size:12.5px;margin-top:6px">${CP.k==='e1'?'مكتوبة بنفس شكل ملف التيمز. الملف كاتب <bdi dir="ltr">«M.W. of HCl»</bdi>، وقيمته 36.5 رقم ثابت: <bdi dir="ltr">H (1) + Cl (35.5)</bdi>.':'مكتوبة بنفس شكل مذكرة العملي.'}</div>${CP.k==='e1'?`<div class="tip">📌 الأفضل تعمل <b>3 قراءات</b>: يعني تعيد نفس التجربة 3 مرات، كل مرة <bdi dir="ltr">10 ml</bdi> جديدة من نفس العينة في فلاسك نضيف، وتكتب رقم البيوريت كل مرة. بعدها تحسب الـ <b>Mean</b> (المجموع ÷ 3) وتحطه مكان E.P₁ في القانون.</div>`:''}<div class="sub" style="font-size:12px;margin-top:8px">ℹ️ الموقع ده مساعدة للمذاكرة. المرجع الأساسي هو ملف التيمز وكلام المعيد في المعمل.</div></div>
 <div class="row" style="margin-top:12px"><button class="btn pri" onclick="CSTART('${CP.k}')">تجربة عشوائية تانية</button><button class="btn" onclick="pageCalc()">رجوع</button><a class="btn" href="index.html#${CP.k}">على المعمل</a></div>`;scrollTo(0,0)}

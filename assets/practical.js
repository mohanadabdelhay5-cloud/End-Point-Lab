/* © Mohanad Abdelhay — هذا العمل من صنع مهند عبدالحي */
let PX=null;
const COLS=['Colorless','Pink','Red','Orange','Yellow'];
const TITS=['0.1 N NaOH','0.2 N NaOH','0.1 N HCl','0.2 N HCl'];
const pickN=k=>EXPS[k];
const PSETV=(n,v)=>{PX.ans[n]=v};
function pagePractical(){const pre=location.hash.slice(1);if(['e1','e2','e3'].includes(pre)){history.replaceState(null,'','practical.html');return startPrac(pre)}
 const h=ST.get('prhist',[]);
 $('#app').innerHTML=`<h1>الامتحان العملي</h1><p class="sub">تجربة كاملة زي يوم الامتحان: بتسحب تجربة، تجهّز الفلاسكات، تعاير من غير أي مساعدة، وتحسب بإيدك. وفي الآخر الموقع بيصحّحلك كل خطوة.</p>
 <button class="onlye1" onclick="startPrac('e1')"><span class="oe-k">✓ ملف التيمز</span><b>لو عاوز تشتغل على الأولى بس اضغط هنا</b><span class="en" dir="ltr">Exp 1 · Determination of HCl sample (≠ 0.1 N NaOH)</span><span class="oe-m">${meme('start')}</span></button>
 ${howto('prac','الامتحان ماشي إزاي',['<b>اسحب التجربة</b>: عشوائي زي الحقيقة، أو اختار واحدة تتمرن عليها.','<b>جهّز</b>: تختار الـ titrant، ولكل فلاسك المؤشر، وعدد النقط، ولون الـ E.P.','<b>عاير</b>: البيوريت والفلاسك من غير pH ولا تلميحات. وقف أول ما اللون يتغير وسجّل.','<b>احسب بإيدك</b> في ورقة، واكتب التركيز بالـ g/L، والموقع يصحّحه ويوريك الحل النموذجي.'])}
 <div class="card" style="margin-top:14px;text-align:center"><h3>اسحب تجربة عشوائية</h3><p class="sub">زي ما الدكتور بيوزّع التجارب في المعمل.</p><button class="btn pri" style="margin-top:10px" onclick="startPrac(shuf(['e1','e2','e3'])[0])">${ic('flask',18)} اسحب تجربة</button></div>
 <h2>أو اختار تجربة</h2><div class="grid g3">${EXN.map((x,i)=>`<button class="door" style="background:linear-gradient(140deg,${x[3]},${x[3]}bb);border:0;text-align:start;cursor:pointer" onclick="startPrac('${x[0]}')"><span class="di">${ic('flask',24)}</span><b class="en" style="direction:ltr;text-align:left">Exp ${i+1}</b><span class="en" style="direction:ltr;text-align:left;font-weight:700">${x[1]}</span></button>`).join('')}</div>
 ${h.length?`<div class="card" style="margin-top:16px"><h3>محاولاتك</h3>${h.slice(-8).reverse().map(x=>`<div class="row" style="margin-top:6px"><span class="pill ${x.p>=85?'ok':x.p>=60?'n':'bad'}">${x.p}%</span><span class="sub en">Exp ${x.k.slice(1)}</span><span class="sub">${new Date(x.t).toLocaleString('ar-EG')}</span></div>`).join('')}</div>`:''}`}
function startPrac(k){const E=pickN(k),FL=k==='e1'?[E.flasks[0]]:E.flasks;PX={k,E,ans:{fl:E.flasks.map(()=>({}))},score:{}};
 const sel=(name,opts)=>`<div class="chips" data-n="${name}">${opts.map(o=>`<button type="button" class="chip en" dir="ltr" onclick="PSET('${name}',this)">${o}</button>`).join('')}</div>`;
 const fsec=(f,i)=>`<div class="card" style="margin-top:12px"><h3>${PX.k==='e1'?'كل فلاسك من التلاتة':'الفلاسك '+(i+1)} <span class="sub en">(10 ml sample)</span></h3>
 <label style="display:block;margin-top:10px"><b style="font-size:13.5px">المؤشر</b>${sel('ind'+i,['ph.ph.','M.O.'])}</label><label style="display:block;margin-top:12px"><b style="font-size:13.5px">عدد النقط</b>${sel('dr'+i,['2–3 drops','10 drops'])}</label>
 <label style="display:block;margin-top:12px"><b style="font-size:13.5px">لون الفلاسك قبل المعايرة</b>${sel('fr'+i,COLS)}</label><label style="display:block;margin-top:12px"><b style="font-size:13.5px">لون الـ End point</b>${sel('to'+i,COLS)}</label></div>`;
 const secs=[{t:'الـ Titrant',html:`<div class="card" style="margin-top:12px"><h3>الـ Titrant اللي في البيوريت</h3>${sel('tit',TITS)}</div>`},
  ...FL.map((f,i)=>({t:k==='e1'?'الفلاسك (×3)':'الفلاسك '+(i+1),html:fsec(f,i)})),
  {t:'بيدل على إيه؟',html:`<div class="card" style="margin-top:12px"><h3>بيدل على إيه؟</h3><p class="sub">لكل فلاسك: الـ E.P. بتاعه بيكافئ إيه؟</p>${FL.map((f,i)=>`<label style="display:block;margin-top:10px"><b style="font-size:13.5px">الفلاسك ${i+1}</b>${sel('eq'+i,EQS[k].opts)}</label>`).join('')}
  <button class="btn pri" style="margin-top:16px;width:100%" onclick="PCHECK()">صحّح التجهيز وابدأ المعايرة ←</button></div>`}];
 $('#app').innerHTML=`<div class="shero mini-hero" style="background:linear-gradient(135deg,${EXT[k].color},${EXT[k].color}cc)"><span class="kicker" style="background:#ffffff26;border-color:#ffffff40;color:#fff">الامتحان العملي · الخطوة 1 من 3: التجهيز</span><h1 class="en" style="text-align:left;margin-top:8px">Exp.: ${E.title}</h1><p>اختار من دماغك من غير ما تبص في المذكرة.</p></div>${srcBanner(k)}${pager(secs)}`;
 history.replaceState(null,'','practical.html');PG.i=0;pgInit();scrollTo(0,0)}
const EQS={e1:{opts:['HCl','½ HCl','No E.P.'],ok:['HCl','HCl','HCl']},
 e2:{opts:['OH⁻ + ½ CO₃²⁻','OH⁻ + CO₃²⁻','½ CO₃²⁻ only','OH⁻ only'],ok:['OH⁻ + ½ CO₃²⁻','OH⁻ + CO₃²⁻']},
 e3:{opts:['HCl only','HCl + CH₃COOH','CH₃COOH only'],ok:['HCl only','HCl + CH₃COOH']}};
function PSET(n,b){PX.ans[n]=b.textContent;b.parentNode.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b));const sec=b.closest('.pgsec');if(sec&&PG&&+sec.dataset.i<PG.secs.length-1&&[...sec.querySelectorAll('.chips')].every(c=>c.querySelector('.chip.on')))setTimeout(()=>pgGo(PG.i+1),350)}
function trueFlask(f){const ind=f.ind=='php'?'ph.ph.':'M.O.',dr=f.ind=='php'?'10 drops':'2–3 drops',fr=f.from.replace(/^first /i,''),to=/pink/i.test(f.to)?'Pink':f.to.split(' ')[0];return {ind,dr,fr:fr[0].toUpperCase()+fr.slice(1),to:to[0].toUpperCase()+to.slice(1)}}
function PCHECK(){document.body.classList.remove('haspg');const {k,E,ans}=PX,tit=E.titrant.N+' N '+E.titrant.name;const rows=[];let ok=0,n=0;
 const chk=(lab,mine,right)=>{n++;const r=mine===right;if(r)ok++;rows.push(`<tr><td>${lab}</td><td style="color:${r?'var(--ok)':'var(--bad)'}">${mine||'—'} ${r?'✓':'✗'}</td><td>${right}</td></tr>`)};
 chk('Titrant',ans.tit,tit);
 (k==='e1'?[E.flasks[0]]:E.flasks).forEach((f,i)=>{const t=trueFlask(f);chk(`Flask ${i+1} indicator`,ans['ind'+i],t.ind);chk(`Flask ${i+1} drops`,ans['dr'+i],t.dr);chk(`Flask ${i+1} before`,ans['fr'+i],t.fr);chk(`Flask ${i+1} E.P. color`,ans['to'+i],t.to);chk(`Flask ${i+1} ≡`,ans['eq'+i],EQS[k].ok[i])});
 PX.score.prep=[ok,n];
 $('#app').innerHTML=`<div class="card"><div class="row"><span class="pill ${ok==n?'ok':ok>=n*.7?'n':'bad'}">التجهيز: ${ok} من ${n}</span><h3>تصحيح التجهيز</h3></div>
 <div class="tbl" dir="ltr" style="margin-top:10px"><table><tr><th>Item</th><th>Your answer</th><th>Correct</th></tr>${rows.join('')}</table></div>
 <p class="sub" style="margin-top:8px">${ok==n?'تجهيز مظبوط 100%.':'اللي بالأحمر راجعه في صفحة التجربة. دلوقتي هنكمّل بالتجهيز الصح.'}</p></div>
 <div class="kicker" style="margin-top:16px">الخطوة 2 من 3 · المعايرة</div><div id="prbench" style="margin-top:8px"></div>`;
 bench(k,$('#prbench'),{prac:1,done:PCALC});scrollTo(0,0)}
function PCALC(){const {k,E}=PX,R=T.rec;sheet('',document.createElement('div'));const res=T.res;PX.res=res;PX.rec=[...R];PX.exp=[...T.exp];
 const parts=res.map(r=>r[0]);
 $('#app').innerHTML=`<div class="kicker">الخطوة 3 من 3 · الحسابات</div><h1 style="margin-top:8px">احسب بإيدك</h1>
 <div class="card" style="margin-top:12px"><h3>قراءاتك</h3>${E.flasks.map((f,i)=>`<div class="fact"><span class="n en">${f.ind=='php'?'ph.ph.':'M.O.'}</span><span class="en" dir="ltr">E.P. = ${R[i].toFixed(2)} ml</span></div>`).join('')}
 <p class="sub" style="margin-top:8px">هات ورقة وقلم واحسب زي الامتحان (F الأول، وبعدين التركيز). المسموح بيه الأوزان الجزيئية: HCl 36.5 · NaOH 40 · Na₂CO₃ 106 · CH₃COOH 60.</p></div>
 <div class="card" style="margin-top:12px"><h3>اكتب النتايج (g/L)</h3>${parts.map((p,i)=>`<label style="display:block;margin-top:10px"><b class="en">Concn. of ${p}</b><input id="pin${i}" class="en" type="number" step="any" inputmode="decimal" placeholder="g/L" style="width:100%;margin-top:4px;padding:11px;border-radius:10px;border:1.5px solid var(--ln2);font:600 16px var(--fe)"></label>`).join('')}
 <button class="btn pri" style="margin-top:14px;width:100%" onclick="PGRADE()">سلّم الورقة ←</button></div>`;scrollTo(0,0)}
function PGRADE(){const {k,res,rec,exp}=PX;const vals=res.map((_,i)=>parseFloat(($('#pin'+i)||{}).value));
 let c=0;const cr=res.map((r,i)=>{const v=vals[i],good=isFinite(v)&&Math.abs(v-r[1])/r[1]<=0.015;if(good)c++;return [r[0],v,r[1],good]});
 let tq=0;const tr=rec.map((v,i)=>{const d=Math.abs(v-exp[i]),s=d<=0.1?2:d<=0.3?1:0;tq+=s;return [v,exp[i],s]});
 const acc=res.map(r=>Math.abs(r[1]-r[2])/r[2]*100);
 const [po,pn]=PX.score.prep,total=Math.round((po/pn*30)+(tq/(rec.length*2)*40)+(c/res.length*30));
 const h=ST.get('prhist',[]);h.push({k,p:total,t:Date.now()});ST.set('prhist',h.slice(-30));
 const pre=`<div class="card" style="text-align:center"><div style="font:800 54px var(--fe);color:${total>=85?'var(--ok)':total>=60?'var(--gold)':'var(--bad)'}">${total}%</div><h3>نتيجة الامتحان العملي</h3>
 <p class="sub">${total>=90?'إيدك مظبوطة وحساباتك صح. إنت جاهز للمعمل.':total>=70?'كويس جدًا. ركّز في النقط اللي تحت.':'محتاج تتمرن أكتر في صفحة التجربة قبل الامتحان.'}</p><div class="memebox">${meme(total>=90?'top':total>=70?'mid':'low',tr)}</div></div>
 <div class="card" style="margin-top:12px"><h3>التفاصيل</h3>
 <div style="margin-top:10px"><div class="row"><b>التجهيز (30%)</b><span class="sub en" style="margin-inline-start:auto">${po}/${pn}</span></div><div class="bar"><i style="width:${po/pn*100}%;background:var(--ac)"></i></div></div>
 <div style="margin-top:10px"><div class="row"><b>دقة إيدك في الـ End point (40%)</b></div>${tr.map((t,i)=>`<div class="fact"><span class="n en">Flask ${i+1}</span><span>قراءتك <bdi class="en" dir="ltr"><b>${t[0].toFixed(2)} ml</b></bdi> · الصح تقريبًا <bdi class="en" dir="ltr"><b>${t[1].toFixed(2)} ml</b></bdi> · ${t[2]==2?'ممتاز ✓':t[2]==1?'قريب':'بعيد ✗ '+(t[0]>t[1]?'(زوّدت بعد تغيّر اللون)':'(وقفت بدري)')}</span></div>`).join('')}</div>
 <div style="margin-top:10px"><div class="row"><b>الحسابات (30%)</b><span class="sub en" style="margin-inline-start:auto">${c}/${res.length}</span></div>${cr.map(r=>`<div class="fact"><span class="n en">${r[0]}</span><span>كتبت <bdi class="en" dir="ltr"><b>${isFinite(r[1])?r[1]:'—'}</b></bdi> · الصح بقراءاتك <bdi class="en" dir="ltr"><b>${n(r[2],3)} g/L</b></bdi> ${r[3]?'✓':'✗'}</span></div>`).join('')}
 <p class="sub" style="margin-top:6px">الحساب بيتصحح على قراءاتك إنت، مش على الرقم الحقيقي، زي ما الدكتور بيصحح الورقة.</p></div>
 <p class="sub" style="margin-top:8px">بُعد نتيجتك عن التركيز الحقيقي للعينة: ${res.map((r,i)=>`<bdi class="en" dir="ltr">${r[0]} ${acc[i].toFixed(1)}%</bdi>`).join(' · ')}</p></div>`;
 sheet(pre,$('#app'));$('#app').insertAdjacentHTML('beforeend',`<div class="row" style="margin-top:14px"><button class="btn pri" onclick="startPrac(shuf(['e1','e2','e3'])[0])">اسحب تجربة تانية</button><button class="btn" onclick="startPrac('${k}')">أعيد نفس التجربة</button><a class="btn" href="index.html#${k}">راجع التجربة في المعمل</a></div>`);scrollTo(0,0)}

/* ميمز خفيفة (كلام من تأليف الموقع) */
const MEMES={start:['الأولى بس؟ اختيار الأبطال اللي عارفين الامتحان جاي منين 😎','HCl ≠ NaOH: أسهل تجربة في الترم… لحد ما تنسى تقفل الحنفية 🙃'],
 top:['الدكتور وهو بيشوف قرايتك: «إنت جاي من معمل تاني ولا إيه؟» 😳','قرايتك مظبوطة لدرجة إن البيوريت نفسه اتكسف 🫡','Mean مظبوط، F مظبوط، والمعيد بيدوّر على غلطة ومش لاقي 🔍'],
 mid:['قريب جدًا… فاضلك نقطة وتبقى أسطورة 💧','الحسابات كويسة، بس ركّز في الـ End point شوية 👀'],
 low:['البمبي ده مش هيروح خلاص يا صاحبي 💀 جرّب تاني ونقطة نقطة','الحنفية: مفتوحة. إنت: سرحان. الفلاسك: فوشيا 🌸 جرّب تاني','مفيش مشكلة، حتى البيوريت بيغلط أول مرة 😅 يلا تاني']};
const OVERM=['زوّدت النقطة؟ 💀 المرة الجاية لما اللون يبان ويختفي اقلب على نقطة نقطة'];
function meme(k,tr){if(k==='low'&&tr&&tr.some(t=>t[2]===0&&t[0]>t[1]))return OVERM[0];const L=MEMES[k];return L[Math.floor(Math.random()*L.length)]}

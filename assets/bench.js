/* © Mohanad Abdelhay — هذا العمل من صنع مهند عبدالحي، ولن تقدر على أن تأخذه سوى باستئذانه أولًا. */
/* ONE-SCREEN LAB: pick experiment → bench + what to do now + the report sheet writing itself */
const EQM={e1:['HCl','HCl','HCl'],e2:['OH⁻ + ½ CO₃²⁻','OH⁻ + CO₃²⁻'],e3:['HCl only','HCl + CH₃COOH']};
let LK='e1';
function pageMain(){const h=location.hash.slice(1);LK=['e1','e2','e3'].includes(h)?h:ST.get('lk','e1');
 $('#app').innerHTML=verseHTML()+`<div class="xpick">${EXN.map((x,i)=>`<button class="xp ${LK==x[0]?'on':''}" style="--c:${x[3]}" onclick="LKSET('${x[0]}')"><span class="en">Exp ${i+1}${i===0?' · Teams ✓':''}</span><b class="en">${x[1]}</b></button>`).join('')}</div>
 <div id="srcb"></div><div class="labgrid"><div><div id="benchhost"></div></div><aside><div id="nowbox"></div><div id="paper"></div></aside></div>
 <a class="calclink" href="calctrain.html">📝 <b>مش فاهم القوانين؟</b> امتحن نفسك في الحسابات خطوة خطوة ←</a>
 <div id="drawers"></div><p class="sub" style="font-size:12.5px;margin-top:14px;text-align:center">ℹ️ الموقع ده مساعدة للمذاكرة. المرجع الأساسي هو ملف التيمز وكلام المعيد في المعمل.</p>`;showVerse();LKSET(LK,1)}
function LKSET(k,first){LK=k;ST.set('lk',k);if(!first)history.replaceState(null,'','#'+k);$$('.xp').forEach((b,i)=>b.classList.toggle('on',EXN[i][0]===k));
 $('#srcb').innerHTML=srcBanner(k);bench(k,$('#benchhost'),{onDraw:liveNow,onRec:livePaper,done:liveDone});livePaper();drawers()}
function liveNow(){$('#nowbox').innerHTML='';return;const E=EXT[LK],fi=T.fi;if(fi>=E.flasks.length){$('#nowbox').innerHTML='';return}const f=E.flasks[fi],x=EXPS[LK].flasks[fi],ex=EXPS[LK],pAt=v=>pHof(ex.state(T.sm,v),10+v),c0=indInfo(x.ind,pAt(0),0),e=T.exp[fi]+0.02,c1=indInfo(x.ind,pAt(e),e);
 $('#nowbox').innerHTML=`<div class="nowc" style="--c:${E.color}"><div class="row"><span class="pill" style="background:${E.color};color:#fff">دلوقتي</span><b class="en">${esc(x.label.split('·')[0])}</b></div>
 <details class="nsteps"><summary>الخطوات</summary><ol class="en">${f.steps.map(s=>`<li>${s}</li>`).join('')}</ol></details>
 <div class="row" style="margin-top:6px"><span class="sub">وقّف لما اللون يقلب:</span><span dir="ltr" style="display:inline-flex;gap:6px;align-items:center"><span class="swatch"><i style="background:${c0.fill}"></i>${c0.label}</span><b>→</b><span class="swatch"><i style="background:${c1.fill}"></i>${/pink/i.test(x.to)?"first pink (persistent 30 sec)":c1.label}</span></span></div>
 <div class="sub en" dir="ltr" style="text-align:left;margin-top:6px">E.P. ≡ <b>${EQM[LK][fi]}</b></div></div>`}
function livePaper(){const E=EXT[LK],ex=EXPS[LK],R=T.rec;
 $('#paper').innerHTML=`<div class="paper"><div class="phd">Exp.: ${E.title}</div><div class="pl">Titrant: <b>${ex.titrant.N} N ${ex.titrant.name}</b> · Sample: <b>10 ml</b></div>
 ${ex.flasks.map((f,i)=>`<div class="pl ${i===R.length?'cur':''}">${LK==='e1'?['1st','2nd','3rd'][i]+' reading · ':''}${f.ind==='php'?'E.P.ph.ph.':'E.P.M.O.'} (${f.ind==='php'?'10 drops ph.ph.':'2 drops M.O.'}) = <b>${R[i]!=null?R[i].toFixed(2)+' ml':'<span class="bl">………</span>'}</b> <span class="cmt">≡ ${EQM[LK][i]}</span></div>`).join('')}
 <div class="pl" style="margin-top:6px">${R.length<ex.flasks.length?'<span class="bl">الحسابات هتتكتب هنا لوحدها أول ما تسجّل كل القراءات.</span>':''}</div><div id="calcout"></div></div>`}
function liveDone(){ST.set('lastrun',{k:LK,rec:T.rec.slice()});livePaper();const box=document.createElement('div');sheet('<span></span>',box);$('#calcout').innerHTML=box.innerHTML;const ld=ST.get('labdone',{});ld[LK]=(ld[LK]||0)+1;ST.set('labdone',ld);
 T.host.innerHTML=`<div class="card bench" style="text-align:center"><h3>خلّصت التجربة ✓</h3><p class="sub" style="margin-top:6px">الحسابات اتكتبت في الورقة بقراءاتك، ومتقارنة بالتركيز الحقيقي.</p>
 <a class="cpbig hot" href="calctrain.html" style="margin-top:12px;text-decoration:none"><b>📝 امتحن نفسك في الحسابات بقراءاتك</b><span>خطوة خطوة: تكتب القانون في ورقتك وتحسب الناتج</span></a><div class="row" style="justify-content:center;margin-top:12px"><button class="btn pri" onclick="LKSET(LK)">عينة جديدة</button><a class="btn" href="practical.html#${LK}">امتحان عملي عليها</a></div></div>`;
 if(innerWidth<1000)$('#paper').scrollIntoView({behavior:'smooth',block:'start'})}
function drawers(){const E=EXT[LK];const d=(t,body,open)=>`<details class="drw" ${open?'open':''}><summary>${t}</summary><div class="drb">${body}</div></details>`;
 $('#drawers').innerHTML=`<h2>كل حاجة عن التجربة</h2>
 ${d('الفكرة في سطرين',`<p style="line-height:1.9">${esc(E.idea)}</p>${E.principle?`<div class="pts" style="margin-top:8px">${E.principle.map(p=>`<div class="pt"><div class="e">${p}</div></div>`).join('')}</div>`:''}`)}
 ${d('المعادلات',E.eq.map(x=>`<div class="fx">${x}</div>`).join('')+(E.nb?`<div class="pt" style="margin-top:8px"><div class="e">${E.nb}</div></div>`:''))}
 ${d(E.src==='teams'?'الخطوات بالحرف من ملف التيمز':'الخطوات بالحرف من مذكرة العملي',(E.prep?`<p class="en" style="text-align:left;font:600 15px var(--fe)">${E.prep}</p>`:'')+E.flasks.map(f=>`<h3 class="en" style="text-align:left;margin-top:10px">${f.h}</h3>${f.pre?`<p class="en" style="text-align:left">${f.pre}</p>`:''}${f.ar?`<p class="sub">${f.ar}</p>`:''}${f.ar?'':`<ol class="en" style="text-align:left;padding-left:22px;font:500 15px/1.8 var(--fe)">${f.steps.map(s=>`<li>${s}</li>`).join('')}</ol>`}`).join(''))}
 ${d('الحسابات خطوة خطوة',`<ol class="calcsteps">${CALC_AR[LK].map(x=>`<li>${x}</li>`).join('')}</ol><h3 style="margin-top:12px">القوانين زي ما بتتكتب</h3>`+E.calc.map(x=>`<div class="fx">${x}</div>`).join(''),true)}
 ${d('Notes و ليه',`<div class="pts">${E.notes.map(n=>`<div class="pt"><div class="e">${n}</div></div>`).join('')}</div><div class="tip"><b>افهمها كده: </b>${esc(E.why)}</div>`)}
 ${d(E.src==='teams'?'سلايدات ملف التيمز':'صفحات المذكرة',`<div class="slides">${E.img.map(x=>`<figure onclick="zoom('img/${x}.jpg',${JSON.stringify(E.img.map(y=>'img/'+y+'.jpg')).replace(/"/g,"'")})"><img loading="lazy" src="img/${x}.jpg" alt=""><figcaption>${imgCap(x)}</figcaption></figure>`).join('')}</div>`)}
 <div class="row" style="margin-top:14px"><a class="btn pri" href="practical.html">الامتحان العملي</a><a class="btn" href="theory.html">الشرح والقوانين</a><a class="btn" href="review.html">مراجعة سريعة</a></div>`}

function srcBanner(k){return EXT[k].src==='teams'?`<div class="srcb teams"><b>✓ من ملف التيمز: ده اللي هتشتغلوا عليه</b><span>📌 الأفضل تعمل <b>3 قراءات</b>: يعني تعيد نفس التجربة 3 مرات، كل مرة <bdi dir="ltr">10 ml</bdi> جديدة من نفس العينة في فلاسك نضيف، وتكتب رقم البيوريت كل مرة. بعدها تحسب الـ <b>Mean</b> (المجموع ÷ 3) وتحطه مكان E.P₁ في القانون.</span></div>`
 :`<div class="srcb other"><b>من مذكرة العملي (مش من ملف التيمز)</b></div>`}

const CALC_AR={
 e1:['<b>اعرف الأرقام:</b> الـ NaOH اللي في البيوريت تركيزه <b>0.1 N</b> (مكتوب في الملف). الـ HCl اللي في الفلاسك تركيزه <b>مجهول</b>، وهو ده اللي بنحسبه بالـ g/L. (الـ 0.2 N HCl ده في تجربة 2 بس، وهناك HCl هو اللي في البيوريت.)','<b>اكتب المعادلة:</b> HCl + NaOH → NaCl + H₂O. منها 1 NaOH (الـ standard) ≡ 1 HCl (الـ sample)، يعني a = 1.',
  '<b>احسب F</b> (وزن الـ HCl اللي بيكافئ 1 ml من الـ NaOH): F = (1 × 36.5 × 0.1) ÷ 1000 = <b>0.00365 g</b>. 36.5 = الوزن الجزيئي لـ HCl، وده <b>رقم ثابت</b>: H (1) + Cl (35.5) = 36.5. لو الدكتور كتب رقم تاني في ورقة الامتحان، استخدم رقمه.',
  '<b>اعمل 3 قراءات:</b> كرر التجربة 3 مرات (كل مرة <bdi dir="ltr">10 ml</bdi> جديدة في فلاسك نضيف)، واكتب رقم البيوريت كل مرة في جدول الـ Results: 1st reading، 2nd reading، 3rd reading.','<b>احسب الـ Mean:</b> اجمع التلات قراءات واقسم على 3.',
  '<b>احسب التركيز:</b> Concn. of HCl = (E.P₁ × F × 1000) ÷ 10، وحط الـ Mean مكان E.P₁. <b>مثال:</b> لو الـ Mean = 9.80 ml يبقى 9.80 × 0.00365 × 1000 ÷ 10 = <b>3.577 g/L</b>.'],
 e2:['<b>اعرف الأرقام:</b> الـ HCl اللي في البيوريت تركيزه <b>0.2 N</b>. الخليط اللي في الفلاسك (NaOH + Na₂CO₃) تركيزه <b>مجهول</b>، وهو اللي بنحسبه.','<b>اكتب القراءتين:</b> E.P₁ (ph.ph.) ≡ OH⁻ + ½ CO₃²⁻، و E.P₂ (M.O.) ≡ OH⁻ + CO₃²⁻.',
  '<b>حجم الكربونات</b> = 2 × (E.P₂ − E.P₁)، لأن الفرق بينهم هو نص الكربونات.',
  '<b>حجم الـ NaOH</b> = E.P₂ − حجم الكربونات.',
  '<b>NaOH:</b> F = (1 × 40 × 0.2) ÷ 1000 = 0.008 g، والتركيز = حجم الـ NaOH × 0.008 × 1000 ÷ 10.',
  '<b>Na₂CO₃:</b> a = ½ (لأن 2 HCl ≡ 1 Na₂CO₃)، فـ F = (½ × 106 × 0.2) ÷ 1000 = 0.0106 g، والتركيز = حجم الكربونات × 0.0106 × 1000 ÷ 10.',
  '<b>مثال:</b> E.P₁ = 8 و E.P₂ = 12 ← الكربونات = 2 × 4 = 8 ml، والـ NaOH = 12 − 8 = 4 ml.'],
 e3:['<b>اعرف الأرقام:</b> الـ NaOH اللي في البيوريت تركيزه <b>0.1 N</b>. الخليط اللي في الفلاسك (HCl + CH₃COOH) تركيزه <b>مجهول</b>، وهو اللي بنحسبه.','<b>اكتب القراءتين:</b> E.P₁ (M.O.) ≡ HCl بس، و E.P₂ (ph.ph.) ≡ HCl + CH₃COOH.',
  '<b>حجم الـ CH₃COOH</b> = E.P₂ − E.P₁.',
  '<b>HCl:</b> F = (1 × 36.5 × 0.1) ÷ 1000 = 0.00365 g، والتركيز = E.P₁ × 0.00365 × 1000 ÷ 10.',
  '<b>CH₃COOH:</b> F = (1 × 60 × 0.1) ÷ 1000 = 0.006 g، والتركيز = (E.P₂ − E.P₁) × 0.006 × 1000 ÷ 10.',
  '<b>مثال:</b> E.P₁ = 6 و E.P₂ = 10 ← الـ CH₃COOH = 4 ml، وتركيزه = 4 × 0.006 × 1000 ÷ 10 = <b>2.4 g/L</b>.']};

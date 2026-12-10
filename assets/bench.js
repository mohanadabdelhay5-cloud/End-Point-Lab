/* © Mohanad Abdelhay — هذا العمل من صنع مهند عبدالحي، ولن تقدر على أن تأخذه سوى باستئذانه أولًا. */
/* ONE-SCREEN LAB: pick experiment → bench + what to do now + the report sheet writing itself */
const EQM={e1:['HCl','HCl','HCl'],e2:['OH⁻ + ½ CO₃²⁻','OH⁻ + CO₃²⁻'],e3:['HCl only','HCl + CH₃COOH']};
let LK='e1';
function pageMain(){const h=location.hash.slice(1);LK=['e1','e2','e3'].includes(h)?h:ST.get('lk','e1');
 $('#app').innerHTML=verseHTML()+`<div class="xpick">${EXN.map((x,i)=>`<button class="xp ${LK==x[0]?'on':''}" style="--c:${x[3]}" onclick="LKSET('${x[0]}')"><span class="en">Exp ${i+1}${i===0?' · Teams ✓':''}</span><b class="en">${x[1]}</b></button>`).join('')}</div>
 <div id="srcb"></div><div class="labgrid"><div><div id="benchhost"></div></div><aside><div id="nowbox"></div><div id="paper"></div></aside></div>
 <div id="drawers"></div>`;showVerse();LKSET(LK,1)}
function LKSET(k,first){LK=k;ST.set('lk',k);if(!first)history.replaceState(null,'','#'+k);$$('.xp').forEach((b,i)=>b.classList.toggle('on',EXN[i][0]===k));
 $('#srcb').innerHTML=srcBanner(k);bench(k,$('#benchhost'),{onDraw:liveNow,onRec:livePaper,done:liveDone});livePaper();drawers()}
function liveNow(){const E=EXT[LK],fi=T.fi;if(fi>=E.flasks.length){$('#nowbox').innerHTML='';return}const f=E.flasks[fi],x=EXPS[LK].flasks[fi],ex=EXPS[LK],pAt=v=>pHof(ex.state(T.sm,v),10+v),c0=indInfo(x.ind,pAt(0),0),e=T.exp[fi]+0.02,c1=indInfo(x.ind,pAt(e),e);
 $('#nowbox').innerHTML=`<div class="nowc" style="--c:${E.color}"><div class="row"><span class="pill" style="background:${E.color};color:#fff">دلوقتي</span><b class="en">${esc(x.label.split('·')[0])}</b></div>
 <details class="nsteps"><summary>الخطوات</summary><ol class="en">${f.steps.map(s=>`<li>${s}</li>`).join('')}</ol></details>
 <div class="row" style="margin-top:6px"><span class="sub">وقّف لما اللون يقلب:</span><span dir="ltr" style="display:inline-flex;gap:6px;align-items:center"><span class="swatch"><i style="background:${c0.fill}"></i>${c0.label}</span><b>→</b><span class="swatch"><i style="background:${c1.fill}"></i>${/pink/i.test(x.to)?"first pink (persistent 30 sec)":c1.label}</span></span></div>
 <div class="sub en" dir="ltr" style="text-align:left;margin-top:6px">E.P. ≡ <b>${EQM[LK][fi]}</b></div></div>`}
function livePaper(){const E=EXT[LK],ex=EXPS[LK],R=T.rec;
 $('#paper').innerHTML=`<div class="paper"><div class="phd">Exp.: ${E.title}</div><div class="pl">Titrant: <b>${ex.titrant.N} N ${ex.titrant.name}</b> · Sample: <b>10 ml</b></div>
 ${ex.flasks.map((f,i)=>`<div class="pl ${i===R.length?'cur':''}">${LK==='e1'?['1st','2nd','3rd'][i]+' reading · ':''}${f.ind==='php'?'E.P.ph.ph.':'E.P.M.O.'} (${f.ind==='php'?'10 drops ph.ph.':'2 drops M.O.'}) = <b>${R[i]!=null?R[i].toFixed(2)+' ml':'<span class="bl">………</span>'}</b> <span class="cmt">≡ ${EQM[LK][i]}</span></div>`).join('')}
 <div class="pl" style="margin-top:6px">${R.length<ex.flasks.length?'<span class="bl">الحسابات هتتكتب هنا لوحدها أول ما تسجّل كل القراءات.</span>':''}</div><div id="calcout"></div></div>`}
function liveDone(){livePaper();const box=document.createElement('div');sheet('<span></span>',box);$('#calcout').innerHTML=box.innerHTML;const ld=ST.get('labdone',{});ld[LK]=(ld[LK]||0)+1;ST.set('labdone',ld);
 T.host.innerHTML=`<div class="card bench" style="text-align:center"><h3>خلّصت التجربة ✓</h3><p class="sub" style="margin-top:6px">الحسابات اتكتبت في الورقة بقراءاتك، ومتقارنة بالتركيز الحقيقي.</p>
 <div class="row" style="justify-content:center;margin-top:12px"><button class="btn pri" onclick="LKSET(LK)">عينة جديدة</button><a class="btn" href="practical.html#${LK}">امتحان عملي عليها</a></div></div>`;
 if(innerWidth<1000)$('#paper').scrollIntoView({behavior:'smooth',block:'start'})}
function drawers(){const E=EXT[LK];const d=(t,body,open)=>`<details class="drw" ${open?'open':''}><summary>${t}</summary><div class="drb">${body}</div></details>`;
 $('#drawers').innerHTML=`<h2>كل حاجة عن التجربة</h2>
 ${d('الفكرة في سطرين',`<p style="line-height:1.9">${esc(E.idea)}</p>${E.principle?`<div class="pts" style="margin-top:8px">${E.principle.map(p=>`<div class="pt"><div class="e">${p}</div></div>`).join('')}</div>`:''}`)}
 ${d('المعادلات',E.eq.map(x=>`<div class="fx">${x}</div>`).join('')+(E.nb?`<div class="pt" style="margin-top:8px"><div class="e">${E.nb}</div></div>`:''))}
 ${d(E.src==='teams'?'الخطوات بالحرف من ملف التيمز':'الخطوات بالحرف من مذكرة العملي',(E.prep?`<p class="en" style="text-align:left;font:600 15px var(--fe)">${E.prep}</p>`:'')+E.flasks.map(f=>`<h3 class="en" style="text-align:left;margin-top:10px">${f.h}</h3>${f.pre?`<p class="en" style="text-align:left">${f.pre}</p>`:''}${f.ar?`<p class="sub">${f.ar}</p>`:''}${f.ar?'':`<ol class="en" style="text-align:left;padding-left:22px;font:500 15px/1.8 var(--fe)">${f.steps.map(s=>`<li>${s}</li>`).join('')}</ol>`}`).join(''))}
 ${d('الحسابات (القوانين)',E.calc.map(x=>`<div class="fx">${x}</div>`).join(''))}
 ${d('Notes و ليه',`<div class="pts">${E.notes.map(n=>`<div class="pt"><div class="e">${n}</div></div>`).join('')}</div><div class="tip"><b>افهمها كده: </b>${esc(E.why)}</div>`)}
 ${d(E.src==='teams'?'سلايدات ملف التيمز':'صفحات المذكرة',`<div class="slides">${E.img.map(x=>`<figure onclick="zoom('img/${x}.jpg',${JSON.stringify(E.img.map(y=>'img/'+y+'.jpg')).replace(/"/g,"'")})"><img loading="lazy" src="img/${x}.jpg" alt=""><figcaption>${imgCap(x)}</figcaption></figure>`).join('')}</div>`)}
 <div class="row" style="margin-top:14px"><a class="btn pri" href="practical.html">الامتحان العملي</a><a class="btn" href="theory.html">الشرح والقوانين</a><a class="btn" href="review.html">مراجعة سريعة</a></div>`}

function srcBanner(k){return EXT[k].src==='teams'?`<div class="srcb teams"><b>✓ التجربة دي من ملف التيمز (HCl ≠ NaOH)</b><span>ده الملف الرسمي اللي غالبًا هتشتغلوا عليه في المعمل. الخطوات والقوانين وجدول الـ Results هنا بالحرف منه.</span></div>`
 :`<div class="srcb other"><b>التجربة دي من مصادر الموقع (مش من ملف التيمز)</b><span>مكتوبة من مذكرة العملي (Practical neutralization titrations) ومحاضرات Acid-base titration، للمذاكرة. ملف التيمز فيه تجربة HCl ≠ NaOH بس.</span></div>`}

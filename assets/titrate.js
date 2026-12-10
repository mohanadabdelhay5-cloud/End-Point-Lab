/* © Mohanad Abdelhay — هذا العمل من صنع مهند عبدالحي. Virtual titration bench. */
const MW={HCl:36.5,NaOH:40,Na2CO3:106,CH3COOH:60};
let T=null;
function bench(key,host,opts={}){const ex=EXPS[key];T={key,ex,sm:ex.make(),fi:0,v:0,rec:[],pts:[],mode:opts.prac?'exam':ST.get('tmode','train'),host,hold:null,opts};T.exp=ex.flasks.map(f=>expectedEP(ex,T.sm,f.ind));T.ph=0;Object.defineProperty(T,'flashC',{get(){const f=ex.flasks[T.fi],e=T.exp[T.fi]+0.3;return indInfo(f.ind,pHof(ex.state(T.sm,e),10+e),e).fill}});T.eqv=ex.eq(T.sm);benchDraw()}
function tState(){return pHof(T.ex.state(T.sm,T.v),10+T.v)}
/* ===== one realistic scene: stand + burette (numbered 0,1,2…25) + reading lens + flask on a white tile ===== */
const RG={x:146,top:22,pml:11.2};
function rigSVG(o){const {v,burEmpty,flaskEmpty,fill,flash,drop,stream,showRead,ph}=o,X=RG.x,y0=RG.top,pm=RG.pml,yv=y0+v*pm,yEnd=y0+25*pm;
 let tk='';for(let i=0;i<=25;i++){const y=y0+i*pm;tk+=`<line x1="${X-10}" y1="${y}" x2="${X}" y2="${y}" stroke="#1d2733" stroke-width="1.1"/><text x="${X-13}" y="${y+3.4}" text-anchor="end" font-size="9.6" font-weight="700" font-family="Inter Tight,Arial" fill="#1d2733">${i}</text>`;if(i<25)tk+=`<line x1="${X-5}" y1="${y+pm/2}" x2="${X}" y2="${y+pm/2}" stroke="#1d2733" stroke-width=".8"/>`}
 /* reading lens: 0.1 ml divisions around the meniscus */
 const ly=Math.max(64,Math.min(yEnd-30,yv)),LX=262,LR=48,zs=64;let lz='';
 if(!burEmpty){for(let t=Math.floor((v-0.8)*10);t<=Math.ceil((v+0.8)*10);t++){const val=t/10;if(val<0||val>25)continue;const yy=ly+(val-v)*zs,maj=t%10===0,half=t%5===0;lz+=`<line x1="${LX-LR}" y1="${yy}" x2="${LX-LR+(maj?30:half?22:14)}" y2="${yy}" stroke="#1d2733" stroke-width="${maj?1.6:1}"/>`+(maj?`<text x="${LX-LR+34}" y="${yy+4.5}" font-size="13" font-weight="800" font-family="Inter Tight,Arial" fill="#1d2733">${val}</text>`:'')}}
 const lens=burEmpty?'':`<line x1="${X+12}" y1="${yv}" x2="${LX-LR}" y2="${ly}" stroke="#94a3b8" stroke-dasharray="3 3"/><g><clipPath id="lc"><circle cx="${LX}" cy="${ly}" r="${LR}"/></clipPath><circle cx="${LX}" cy="${ly}" r="${LR+3}" fill="#e2e8f0"/><g clip-path="url(#lc)"><rect x="${LX-LR}" y="${ly-LR}" width="${LR*2}" height="${LR*2}" fill="#fbfdff"/><path d="M${LX-LR} ${ly} Q${LX} ${ly+9} ${LX+LR} ${ly} L${LX+LR} ${ly+LR} L${LX-LR} ${ly+LR}Z" fill="#cfe3fb"/><path d="M${LX-LR} ${ly} Q${LX} ${ly+9} ${LX+LR} ${ly}" fill="none" stroke="#4d7fbf" stroke-width="2"/>${lz}${showRead?`<line x1="${LX-LR}" y1="${ly+4.5}" x2="${LX+LR}" y2="${ly+4.5}" stroke="#e11d48" stroke-width="1.2" stroke-dasharray="4 3"/>`:''}</g><circle cx="${LX}" cy="${ly}" r="${LR}" fill="none" stroke="#475569" stroke-width="3"/><text x="${LX}" y="${ly+LR+15}" text-anchor="middle" font-size="10" font-family="Inter Tight,Arial" fill="#5b6573">read the bottom of the meniscus</text></g>`;
 /* flask (10 ml sample + v ml titrant) */
 const fy=376,fb=458,vol=flaskEmpty?0:10+v,lv=fb-6-Math.min(46,vol*1.05);const fp=`M${X-14} ${fy} L${X+14} ${fy} L${X+14} ${fy+24} L${X+70} ${fb-4} Q${X+72} ${fb} ${X+66} ${fb} L${X-66} ${fb} Q${X-72} ${fb} ${X-70} ${fb-4} L${X-14} ${fy+24}Z`;
 const liq=flaskEmpty?'':`<rect x="${X-80}" y="${lv}" width="160" height="${fb-lv+2}" fill="${fill}"/><rect x="${X-80}" y="${lv}" width="160" height="${fb-lv+2}" fill="url(#lg)"/><ellipse cx="${X}" cy="${lv}" rx="${(lv-fy-24)/(fb-4-fy-24)*56+14}" ry="2.6" fill="#ffffff" opacity=".55"/>${flash?`<ellipse class="flash" cx="${X}" cy="${lv+7}" rx="30" ry="9" fill="${flash}"/>`:''}`;
 return `<svg viewBox="0 0 380 486" class="rig2" role="img" aria-label="burette and flask"><defs><linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f7fb"/><stop offset="1" stop-color="#e6ecf3"/></linearGradient><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".07"/></linearGradient><linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".0"/><stop offset=".2" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/></linearGradient><clipPath id="fcl"><path d="${fp}"/></clipPath></defs>
 <rect width="380" height="486" fill="url(#wall)"/><rect y="470" width="380" height="16" fill="#cbd5e1"/>
 <rect x="34" y="10" width="7" height="460" rx="3" fill="#7b8794"/><rect x="14" y="462" width="80" height="10" rx="3" fill="#5f6b78"/><rect x="38" y="${y0+70}" width="${X-48}" height="6" rx="3" fill="#7b8794"/><rect x="${X-16}" y="${y0+64}" width="10" height="18" rx="3" fill="#475569"/>
 <rect x="${X-1}" y="${y0-12}" width="22" height="${yEnd-y0+24}" rx="5" fill="#ffffffd9" stroke="#64748b" stroke-width="1.2"/>
 ${burEmpty?'':`<rect x="${X+1}" y="${yv}" width="18" height="${yEnd+12-yv}" fill="#d7e7fb"/><path d="M${X+1} ${yv} Q${X+10} ${yv+5} ${X+19} ${yv}" fill="#ffffffd9" stroke="#4d7fbf" stroke-width="1.4"/>`}
 ${tk}<rect x="${X+3}" y="${y0-8}" width="4" height="${yEnd-y0+16}" fill="url(#gl)"/>
 <path d="M${X+4} ${yEnd+12} L${X+16} ${yEnd+12} L${X+13} ${yEnd+26} L${X+7} ${yEnd+26}Z" fill="#e8eef6" stroke="#64748b"/>
 <g class="${stream||drop?'tapopen':''}"><rect x="${X-8}" y="${yEnd+15}" width="36" height="7" rx="3.5" fill="#334155"/></g>
 <rect x="${X+8}" y="${yEnd+26}" width="4" height="${fy-yEnd-30}" fill="#e8eef6" stroke="#64748b" stroke-width=".8"/>
 ${stream?`<line class="streamf" x1="${X+10}" y1="${fy-4}" x2="${X+10}" y2="${lv}" stroke="#cfe3fb" stroke-width="3"/>`:''}${drop?`<circle class="dropf" cx="${X+10}" cy="${fy-2}" r="3.4" fill="#cfe3fb" stroke="#7aa7dc" stroke-width=".6" style="--dy:${lv-fy+2}px"/>`:''}
 <rect x="${X-92}" y="${fb}" width="184" height="12" rx="2" fill="#ffffff" stroke="#d9e1ea"/><text x="${X}" y="${fb+9.5}" text-anchor="middle" font-size="7.5" font-family="Inter Tight,Arial" fill="#94a3b8">white tile</text>
 <g class="${o.swirl?'fswirl':''}" style="transform-origin:${X}px ${fb}px"><g clip-path="url(#fcl)">${liq}</g><path d="${fp}" fill="url(#gl)" opacity=".7"/><path d="${fp}" fill="none" stroke="#5b6b7d" stroke-width="2"/><rect x="${X-17}" y="${fy-5}" width="34" height="7" rx="3" fill="none" stroke="#5b6b7d" stroke-width="2"/></g>
 ${lens}</svg>`}
function ladder(ind,pH,up){const pts=ind==='php'?[7,8.0,8.3,8.6,9,9.6,10.4,12]:[2.4,2.9,3.1,3.3,3.5,3.8,4.1,4.6];const L=up?pts:[...pts].reverse();
 return `<div class="ladder"><div class="lt">ألوان المؤشر بالظبط (<bdi dir="ltr">${IND[ind].name}</bdi>) بترتيب ما هتشوفها:</div><div class="lrow" dir="ltr">${L.map(q=>{const c=indInfo(ind,q,0),on=Math.abs(q-pH)===Math.min(...L.map(z=>Math.abs(z-pH)));return `<div class="lc ${on?'on':''}"><i style="background:${c.fill}"></i><span>${c.label}</span><small>pH ${q}</small></div>`}).join('')}</div></div>`}
function benchDraw(){benchDraw0();if(T.opts.onDraw)T.opts.onDraw()}
const PHS=['العينة','المؤشر','البيوريت','المعايرة'];
function benchDraw0(){const ex=T.ex;if(T.fi>=ex.flasks.length)return T.opts.done?T.opts.done():sheet();
 const f=ex.flasks[T.fi],tit=ex.titrant,ph=T.ph||0,train=T.mode==='train',I=IND[f.ind];
 const p=tState(),c=ph<2?{fill:'rgb(246,249,252)',label:ph?'Colorless':'—',ar:ph?'العينة لوحدها':'الفلاسك فاضي'}:indInfo(f.ind,p,T.v);
 const e=T.exp[T.fi],d=e-T.v,flashing=ph===3&&T.justAdded&&d>0&&d<1.0;
 const act=ph===0?`<button class="btn pri big" onclick="PHASE()">① اسحب <bdi dir="ltr">10 ml</bdi> عينة في الفلاسك</button><p class="sub tc">بالـ bulb pipette، في conical flask نضيف.</p>`
  :ph===1?`<button class="btn pri big" onclick="PHASE()">② ضيف ${I.drops==10?'10 نقط':'نقطتين'} <bdi dir="ltr">${I.name}</bdi></button><p class="sub tc">المؤشر هو اللي هيقولك وقفت فين.</p>`
  :ph===2?`<button class="btn pri big" onclick="PHASE()">③ املأ البيوريت بـ <bdi dir="ltr">${tit.N} N ${tit.name}</bdi> لحد الصفر</button><p class="sub tc">ده الـ standard (الـ titrant).</p>`
  :`<div class="ctl2"><button class="btn big" onclick="ADD(1)">دفعة<small dir="ltr">1 ml</small></button><button class="btn big ac" onclick="ADD(0.05)">نقطة واحدة<small dir="ltr">0.05 ml</small></button></div>
   <button class="btn pri big" style="margin-top:8px;width:100%" ${T.v>0?'':'disabled'} onclick="REC()">✓ اللون اتغير وثبت: سجّل القراءة</button>`;
 T.host.innerHTML=`<div class="bench card">
 ${T.opts.prac?'':`<div class="row" style="justify-content:space-between"><div class="seg"><button class="${train?'on':''}" onclick="TMODE('train')">مع مساعدة</button><button class="${!train?'on':''}" onclick="TMODE('exam')">من غير مساعدة</button></div><button class="btn sm" onclick="bench('${T.key}',T.host,T.opts)">عينة جديدة</button></div>`}
 <div class="steps-mini">${ex.flasks.map((x,i)=>`<span class="${i<T.fi?'done':i==T.fi?'cur':''}">${i<T.fi?'✓ ':''}الفلاسك ${i+1}</span>`).join('')}<span>الحسابات</span></div>
 <h3 style="margin-top:10px">الفلاسك ${T.fi+1}: مؤشر <bdi dir="ltr">${I.name}</bdi></h3>
 <div class="phs">${PHS.map((t,i)=>`<span class="${i<ph?'done':i==ph?'cur':''}">${i<ph?'✓':i+1} ${t}</span>`).join('')}</div>
 <div class="rigbox">${rigSVG({v:T.v,burEmpty:ph<3,flaskEmpty:ph===0,fill:c.fill,flash:flashing?T.flashC:null,drop:T.justAdded===1,stream:T.justAdded===2,showRead:train,swirl:T.justAdded})}
 ${ph===3&&train?`<div class="readb en">${T.v.toFixed(2)} ml</div>`:''}<div class="colchip"><span class="sw" style="background:${c.fill}"></span><span><b class="en">${esc(c.label)}</b><small>${c.ar||''}</small></span>${train&&ph===3?`<span class="en phc">pH ${p.toFixed(2)}</span>`:''}</div></div>
 ${act}
 ${train||ph<3?`<div class="hint">${coach(ph,f,d,flashing)}</div>`:''}${train&&ph>=2?ladder(f.ind,p,tit.kind==='base'):''}
 </div>`;T.justAdded=0}
function PHASE(){T.ph=(T.ph||0)+1;benchDraw()}
function coach(ph,f,d,flashing){const x=T.ex.flasks[T.fi];
 if(ph===0)return 'ابدأ بالعينة: دوس الزرار الأزرق.';
 if(ph===1)return 'العينة لوحدها مالهاش لون. ضيف المؤشر.';
 if(ph===2&&T.mode!=='train')return 'بص على لون الفلاسك دلوقتي: ده لون البداية.';
 if(ph===2)return `بص على لون الفلاسك: ده لون البداية (<b class="en">${esc(x.from)}</b>). هتوقف أول ما يبقى <b class="en">${esc(x.to)}</b>.`;
 if(T.v===0)return `نزّل <b>دفعات</b> واتفرج على الفلاسك. اللون دلوقتي <b class="en">${esc(x.from)}</b>، وهتوقف عند <b class="en">${esc(x.to)}</b>.`;
 const lab=indInfo(x.ind,tState(),T.v).label,to=/pink/i.test(x.to)?/pink/i:new RegExp(x.to.split(' ')[0],'i'),hit=to.test(lab)&&!(x.ind==='php'&&/colorless/i.test(x.to)&&/pink/i.test(lab));
 if(hit&&d>-0.12)return `اللون بقى <b class="en">${esc(lab)}</b> وثبت. ده الـ <b>End point</b>: دوس «سجّل».`;
 if(hit)return 'عدّيت الـ End point (نزّلت زيادة). سجّل وشوف الفرق، والمرة الجاية لما اللون يبدأ يظهر ويختفي قلّل لنقطة نقطة.';
 if(d>1)return 'كمّل دفعات، اللون لسه زي ما هو.';
 return flashing?'شفت اللون ظهر واختفى؟ يبقى <b>قرّبت جدًا</b>. من دلوقتي <b>نقطة واحدة</b> بس، وبص بعد كل نقطة.':'قرّبت! كمّل <b>نقطة نقطة</b>.'}
function TMODE(m){T.mode=m;ST.set('tmode',m);benchDraw()}
function ADD(dv){if(T.v+dv>25){toast('البيوريت 25 ml بس');return}T.v=+(T.v+dv).toFixed(2);T.pts.push([T.v,tState()]);T.sw=1;T.justAdded=dv>=0.5?2:1;benchDraw();if(innerWidth<700&&!T.sc){T.sc=1;const r=T.host.querySelector('.rigbox');if(r)scrollTo({top:r.getBoundingClientRect().top+scrollY-(document.querySelector('.pgtabs')?128:72),behavior:'smooth'})}clearTimeout(T.st);T.st=setTimeout(()=>{T.sw=0;const w=document.querySelector('.flask-wrap');if(w)w.classList.remove('swirl')},420)}
function HOLD(on){clearInterval(T.hold);if(on)T.hold=setInterval(()=>ADD(0.05),90)}
function REC(){HOLD(0);const e=T.exp[T.fi],d=T.v-e;T.rec.push(T.v);if(T.opts.onRec)T.opts.onRec();if(T.opts.prac){T.host.insertAdjacentHTML('beforeend',`<div class="card fbcard" style="margin-top:12px"><div class="row"><span class="pill">اتسجّلت</span><b class="en">E.P. = ${T.v.toFixed(2)} ml</b></div><p class="sub" style="margin-top:6px">اكتبها في ورقتك. التقييم هيظهر في الآخر.</p><button class="btn pri" style="margin-top:8px" onclick="NEXTF()">${T.fi<T.ex.flasks.length-1?'الفلاسك اللي بعده ←':'سلّم القراءات وروح للحسابات ←'}</button></div>`);$$('.bench button').forEach(b=>b.disabled=true);return}
 const q=Math.abs(d)<=0.1?['ممتاز ✓','ok']:Math.abs(d)<=0.3?['كويس، قريب','n']:['بعيد','bad'];
 const f=T.ex.flasks[T.fi];
 T.host.insertAdjacentHTML('beforeend',`<div class="card fbcard" style="margin-top:12px"><div class="row"><span class="pill ${q[1]}">${q[0]}</span><b class="en">E.P. = ${T.v.toFixed(2)} ml</b><span class="sub en">(expected ≈ ${e.toFixed(2)} ml · equivalence ${T.eqv[T.fi].toFixed(2)} ml)</span></div>
 <div style="margin-top:10px">${curveSVG(curve(T.ex,T.sm,Math.max(e*1.6,T.v+2)),Math.max(e*1.6,T.v+2),f.ind,T.v)}</div>
 <p class="sub" style="margin-top:6px">${d>0.1?'إنت زودت بعد ما اللون اتغير. أول ما تقرّب، نقّط نقطة نقطة.':d<-0.1?'وقفت بدري قبل ما اللون يتغير فعلًا.':'وقفت في المكان الصح بالظبط.'} الخط المتقطع هو قراءتك، والشريط الملوّن هو مدى المؤشر.</p>
 <button class="btn pri" style="margin-top:8px" onclick="NEXTF()">${T.fi<T.ex.flasks.length-1?'الفلاسك اللي بعده ←':'روح للحسابات ←'}</button></div>`);
 $$('.bench button').forEach(b=>b.disabled=true)}
function NEXTF(){T.fi++;T.v=0;T.pts=[];T.sc=0;T.ph=0;benchDraw();T.host.scrollIntoView({behavior:'smooth',block:'start'})}
function curveSVG(pts,vmax,ind,mark){const W=520,H=230,L=34,B=24,x=v=>L+v/vmax*(W-L-10),y=p=>H-B-p/14*(H-B-10);const r=IND[ind].range;
 const band=`<rect x="${L}" y="${y(r[1])}" width="${W-L-10}" height="${y(r[0])-y(r[1])}" fill="${ind=='php'?'#e0218a22':'#ef7d1a2a'}"/><text x="${W-14}" y="${y(r[1])-3}" text-anchor="end" font-size="11" font-family="Inter Tight" fill="#5b6573">${IND[ind].name} range ${r[0]}–${r[1]}</text>`;
 let ax='';for(let p=0;p<=14;p+=2)ax+=`<line x1="${L}" x2="${W-10}" y1="${y(p)}" y2="${y(p)}" stroke="#16202c12"/><text x="${L-6}" y="${y(p)+4}" font-size="10" text-anchor="end" font-family="Inter Tight" fill="#5b6573">${p}</text>`;
 const step=vmax<=10?1:vmax<=20?2:5;for(let v=0;v<=vmax;v+=step)ax+=`<text x="${x(v)}" y="${H-6}" font-size="10" text-anchor="middle" font-family="Inter Tight" fill="#5b6573">${v}</text>`;
 const d=pts.filter(p=>p[0]<=vmax).map((p,i)=>(i?'L':'M')+x(p[0]).toFixed(1)+' '+y(p[1]).toFixed(1)).join(' ');
 return `<svg viewBox="0 0 ${W} ${H}" class="curve" style="direction:ltr">${band}${ax}<path d="${d}" fill="none" stroke="#2456d6" stroke-width="2.4" stroke-linejoin="round"/>${mark!=null?`<line x1="${x(mark)}" x2="${x(mark)}" y1="10" y2="${H-B}" stroke="#c2362b" stroke-dasharray="5 4" stroke-width="1.6"/>`:''}<text x="${W-12}" y="${H-B-4}" text-anchor="end" font-size="10" font-family="Inter Tight" fill="#5b6573">ml added of titrant</text><text x="${L+4}" y="20" font-size="11" font-family="Inter Tight" fill="#5b6573">pH</text></svg>`}
function n(x,d=4){return (+x.toFixed(d)).toString()}
function sheet(pre='',tgt){const k=T.key,R=T.rec,sm=T.sm;let h=pre+'<div class="card"><h3>'+(pre?'الحل النموذجي بقراءاتك':'الحسابات بقراءاتك (زي ما بتتكتب في الورقة)')+'</h3>';
 const row=(a,b)=>`<div class="pt"><div class="e">${a}</div>${b?`<div class="a">${b}</div>`:''}</div>`;let res=[];
 if(k==='e1'){const F=MW.HCl*0.1/1000,m=R.reduce((x,y)=>x+y,0)/R.length;h+=`<div class="tbl" dir="ltr" style="margin-top:8px"><table><tr><th></th><th>E.P. ph.ph.</th></tr>${R.map((e,i)=>`<tr><td>${['1st','2nd','3rd'][i]} reading</td><td>${e.toFixed(2)} ml</td></tr>`).join('')}<tr><td><b>Mean</b></td><td><b>${m.toFixed(2)} ml</b></td></tr></table></div><div class="pts" style="margin-top:8px">${row('HCl + NaOH → NaCl + H₂O ⟹ 1 NaOH ≡ 1 HCl <small>(standard ≡ sample)</small>')}${row(`F: each ml of 0.1 N NaOH ≡ (1 × ${MW.HCl} × 0.1)/1000 = <b>${n(F,5)} g HCl</b>`)}${row(`Mean = (${R.map(e=>e.toFixed(2)).join(' + ')}) / ${R.length} = <b>${m.toFixed(2)} ml</b>`)}${row(`Concn. of HCl = (${m.toFixed(2)} × ${n(F,5)} × 1000)/10 = <b>${n(m*F*100,3)} g/L</b>`)}</div>`;res=[['HCl (Mean)',m*F*100,sm.hcl*MW.HCl]]}
 if(k==='e2'){const [e1,e2]=R,co=2*(e2-e1),oh=e2-co,F1=MW.NaOH*0.2/1000,F2=0.5*MW.Na2CO3*0.2/1000;h+=`<div class="pts">${row(`E.P₁ (ph.ph.) = ${e1.toFixed(2)} ml ≡ OH⁻ + ½ CO₃²⁻ · E.P₂ (M.O.) = ${e2.toFixed(2)} ml ≡ OH⁻ + CO₃²⁻`)}${row(`2(E.P₂ − E.P₁) = 2(${e2.toFixed(2)} − ${e1.toFixed(2)}) = <b>${co.toFixed(2)} ml ≡ CO₃²⁻</b>`)}${row(`E.P₂ − 2(E.P₂ − E.P₁) = ${e2.toFixed(2)} − ${co.toFixed(2)} = <b>${oh.toFixed(2)} ml ≡ OH⁻</b>`)}${row(`NaOH: F = (1 × 40 × 0.2)/(1 × 1000) = ${n(F1)} g · Concn. = (${oh.toFixed(2)} × ${n(F1)} × 1000)/10 = <b>${n(oh*F1*100,3)} g/L</b>`)}${row(`Na₂CO₃: F = (½ × 106 × 0.2)/(1 × 1000) = ${n(F2)} g · Concn. = (${co.toFixed(2)} × ${n(F2)} × 1000)/10 = <b>${n(co*F2*100,3)} g/L</b>`)}</div>`;res=[['NaOH',oh*F1*100,sm.naoh*MW.NaOH],['Na₂CO₃',co*F2*100,sm.na2co3*MW.Na2CO3]]}
 if(k==='e3'){const [e1,e2]=R,F1=MW.HCl*0.1/1000,F2=MW.CH3COOH*0.1/1000;h+=`<div class="pts">${row(`E.P₁ (M.O.) = ${e1.toFixed(2)} ml ≡ HCl only · E.P₂ (ph.ph.) = ${e2.toFixed(2)} ml ≡ HCl + CH₃COOH`)}${row(`(E.P₂ − E.P₁) = <b>${(e2-e1).toFixed(2)} ml ≡ CH₃COOH only</b>`)}${row(`HCl: F = (1 × 36.5 × 0.1)/(1 × 1000) = ${n(F1,5)} g · Concn. = (${e1.toFixed(2)} × ${n(F1,5)} × 1000)/10 = <b>${n(e1*F1*100,3)} g/L</b>`)}${row(`CH₃COOH: F = (1 × 60 × 0.1)/(1 × 1000) = ${n(F2)} g · Concn. = (${(e2-e1).toFixed(2)} × ${n(F2)} × 1000)/10 = <b>${n((e2-e1)*F2*100,3)} g/L</b>`)}</div>`;res=[['HCl',e1*F1*100,sm.hcl*MW.HCl],['CH₃COOH',(e2-e1)*F2*100,sm.ac*MW.CH3COOH]]}
 h+=`<h3 style="margin-top:14px">Results مقارنة بالتركيز الحقيقي للعينة</h3><div class="tbl" dir="ltr"><table><tr><th>Component</th><th>Your result (g/L)</th><th>True (g/L)</th><th>Error</th></tr>${res.map(r=>{const er=(r[1]-r[2])/r[2]*100;return `<tr><td>${r[0]}</td><td>${n(r[1],3)}</td><td>${n(r[2],3)}</td><td style="color:${Math.abs(er)<=2?'var(--ok)':Math.abs(er)<=5?'var(--gold)':'var(--bad)'}">${er>0?'+':''}${er.toFixed(1)}%</td></tr>`}).join('')}</table></div>
 <p class="sub" style="margin-top:8px">الأوزان الجزيئية المستخدمة: HCl 36.5 · NaOH 40 · Na₂CO₃ 106 · CH₃COOH 60.</p>
 ${pre?'':`<div class="row" style="margin-top:12px"><button class="btn pri" onclick="bench('${k}',T.host)">عينة مجهولة جديدة</button></div>`}</div>`;
 T.res=res;(tgt||T.host).innerHTML=h;if(!pre){const s=ST.get('labdone',{});s[k]=(s[k]||0)+1;ST.set('labdone',s)}}

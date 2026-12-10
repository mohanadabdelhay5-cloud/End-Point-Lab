/* © Mohanad Abdelhay — هذا العمل من صنع مهند عبدالحي. Chemistry engine for the virtual titrations. */
const KW=1e-14,KA_AC=1.75e-5,K1_C=4.45e-7,K2_C=4.69e-11,KA_NH4=5.6e-10;
/* s: {na,cl,ac,co3} in mmol, v in ml → pH by charge balance (bisection) */
function pHof(s,v){const c=x=>x/v;const Na=c(s.na||0),Cl=c(s.cl||0),At=c(s.ac||0),Ct=c(s.co3||0),Nt=c(s.nh||0);
 const f=h=>h+Na+Nt*h/(h+KA_NH4)-KW/h-Cl-At*KA_AC/(h+KA_AC)-Ct*(K1_C*h+2*K1_C*K2_C)/(h*h+K1_C*h+K1_C*K2_C);
 let lo=-15,hi=1;for(let i=0;i<80;i++){const m=(lo+hi)/2;if(f(Math.pow(10,m))>0)hi=m;else lo=m}return -(lo+hi)/2}
/* indicators */
const IND={
 php:{name:'ph.ph.',full:'Phenolphthalein',drops:10,range:[8.5,10]},
 mo:{name:'M.O.',full:'Methyl Orange',drops:2,range:[3,4.5]}};
function mix(a,b,t){const p=x=>[parseInt(x.slice(1,3),16),parseInt(x.slice(3,5),16),parseInt(x.slice(5,7),16)];const A=p(a),B=p(b);return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')+')'}
/* Indicator colours by Beer–Lambert mixing of the real coloured forms (absorbances add, so pale tints look like the real flask).
   ph.ph.: colourless acid form → fuchsia base form (pKin tuned so the first visible pink appears at pH ≈ 8.3).
   M.O.: red acid form + yellow base form (pKin 3.46); orange is the real mixture of both, not a painted colour. */
const BASEW=[246,249,252],PHP_FULL=[214,26,120],MO_RED=[222,52,88],MO_YEL=[247,200,55];
const rgb=a=>'rgb('+a.map(Math.round).join(',')+')';
function beer(fulls,ws,k){return BASEW.map((b,i)=>b*fulls.reduce((m,f,j)=>m*Math.pow(f[i]/b,ws[j]*k),1))}
function phpA(pH){return Math.min(1,1.7/(1+Math.pow(10,9.74-pH)))}
function moF(pH){return 1/(1+Math.pow(10,3.46-pH))}
function indInfo(ind,pH,v=0){const dil=Math.sqrt(10/(10+v));
 if(ind==='php'){const a=phpA(pH),x=a<0.06?0:a;return {fill:rgb(beer([PHP_FULL],[x],dil)),label:a<0.06?'Colorless':a<0.25?'Faint pink':a<0.6?'Pink':'Deep pink',ar:a<0.06?'مالهوش لون':a<0.25?'بمبي فاتح جدًا':a<0.6?'بمبي':'فوشيا غامق'}}
 const f=moF(pH);return {fill:rgb(beer([MO_RED,MO_YEL],[1-f,f],dil)),label:f<0.3?'Red':f<=0.7?'Orange':'Yellow',ar:f<0.3?'أحمر':f<=0.7?'برتقاني':'أصفر'}}
function indColor(ind,pH,v){return indInfo(ind,pH,v)}
/* experiments */
const EXPS={
 e1:{title:'Determination of HCl sample',titrant:{name:'NaOH',N:0.1,kind:'base'},
  make(){const n=+(0.085+Math.random()*0.03).toFixed(4);return {hcl:n}},
  state(sm,vt){return {na:vt*0.1,cl:10*sm.hcl}},
  flasks:[{ind:'php',label:'Flask A · 10 drops ph.ph.',from:'Colorless',to:'first pink persistent for 30 sec.'},{ind:'mo',label:'Flask B · 2 drops M.O.',from:'Red',to:'Orange'}],
  eq(sm){return [10*sm.hcl/0.1,10*sm.hcl/0.1]}},
 e2:{title:'Determination of NaOH & Na₂CO₃ mixture',titrant:{name:'HCl',N:0.2,kind:'acid'},
  make(){return {naoh:+(0.08+Math.random()*0.05).toFixed(4),na2co3:+(0.05+Math.random()*0.04).toFixed(4)}},
  state(sm,vt){return {na:10*(sm.naoh+2*sm.na2co3),cl:vt*0.2,co3:10*sm.na2co3}},
  flasks:[{ind:'php',label:'Flask 1 · E.P.ph.ph. · 10 drops ph.ph.',from:'Pink',to:'Colorless'},{ind:'mo',label:'Flask 2 · E.P.M.O. · 2 drops M.O.',from:'Yellow',to:'Orange'}],
  eq(sm){return [10*(sm.naoh+sm.na2co3)/0.2,10*(sm.naoh+2*sm.na2co3)/0.2]}},
 e3:{title:'Determination of HCl & CH₃COOH mixture',titrant:{name:'NaOH',N:0.1,kind:'base'},
  make(){return {hcl:+(0.04+Math.random()*0.035).toFixed(4),ac:+(0.035+Math.random()*0.035).toFixed(4)}},
  state(sm,vt){return {na:vt*0.1,cl:10*sm.hcl,ac:10*sm.ac}},
  flasks:[{ind:'mo',label:'Flask A · M.O. reading (E.P₁) · 2 drops M.O.',from:'Red',to:'Orange'},{ind:'php',label:'Flask B · ph.ph. reading (E.P₂) · 10 drops ph.ph.',from:'Colorless',to:'first Pink persistent for 30 sec.'}],
  eq(sm){return [10*sm.hcl/0.1,10*(sm.hcl+sm.ac)/0.1]}}};
/* volume at which the indicator visibly changes (the experimental end point) */
function expectedEP(ex,sm,ind){const st=v=>pHof(ex.state(sm,v),10+v);const p0=st(0);
 const up=ex.titrant.kind==='base';const thr=ind==='php'?8.30:(up?3.092:3.828);
 let prev=p0;for(let v=0.002;v<=40;v+=0.002){const p=st(v);if(up?(prev<thr&&p>=thr):(prev>thr&&p<=thr))return v;prev=p}return null}
function curve(ex,sm,vmax){const pts=[];for(let v=0;v<=vmax;v+=vmax/300)pts.push([v,pHof(ex.state(sm,v),10+v)]);return pts}

const CASES={
 sasb:{t:'Strong acid ≠ strong base',eg:'HCl + NaOH → NaCl + H₂O',st:(v,c)=>({cl:10*c,na:v*c}),ind:{mo:'✓',btb:'✓',php:'✓'},note:'At the equivalence point pH = 7. Almost any indicator can be used.'},
 wasb:{t:'Weak acid ≠ strong base',eg:'CH₃COOH + NaOH ⇌ CH₃COONa + H₂O',st:(v,c)=>({ac:10*c,na:v*c}),ind:{mo:'✗ totally unsuitable',btb:'unsatisfactory',php:'✓ suitable'},note:'pH at E.P. > 7: the indicator should have a pH range in the alkaline side.'},
 wbsa:{t:'Weak base ≠ strong acid',eg:'NH₄OH + HCl ⇌ NH₄Cl + H₂O',st:(v,c)=>({nh:10*c,cl:v*c}),ind:{mo:'✓ suitable',btb:'unsatisfactory',php:'✗ totally unsuitable'},note:'pH at E.P. < 7: the indicator should have a pH range in the acidic side.'},
 wawb:{t:'Weak acid ≠ weak base',eg:'CH₃COOH + NH₄OH ⇌ CH₃COONH₄ + H₂O',st:(v,c)=>({ac:10*c,nh:v*c}),ind:{mo:'✗',btb:'✗',php:'✗'},note:'No sharp change of pH: no suitable indicator, so this titration should be avoided.'}};
function caseCurve(k,c){const C=CASES[k],pts=[];for(let v=0;v<=20;v+=0.05)pts.push([v,pHof(C.st(v,c),10+v)]);return pts}

// ---------- drills and simulators ----------
// Marker in an entry: <!-- interactive: NAME -->, where NAME is one of
// sort-di, name-form, spot-fallacy, sample-sim, six-grid, sf-tagger, bentham-calc.
// Data built from entries at build time is in DRILLS (fallacy examples, six issues).
const dEsc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dShuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const dSF=lines=>'<div class="dsf">'+lines.map(l=>{const m=l.match(/^(\d+\.|C\.)\s+(.*)$/);return `<div${m[1]=='C.'?' class="c"':''}><span>${m[1]}</span><span>${dEsc(m[2])}</span></div>`}).join('')+'</div>';
const dFB=(ok,html)=>`<div class="dfb ${ok?'ok':'bad'}" aria-live="polite">${html}</div>`;
function drill(el){
 const k=el.dataset.k;el.setAttribute('role','group');
 ({'sort-di':sortDI,'name-form':nameForm,'spot-fallacy':spotFallacy,'sample-sim':sampleSim,'six-grid':sixGrid,'sf-tagger':sfTagger,'bentham-calc':benthamCalc}[k]||(()=>{}))(el);
}

// Deductive or inductive? Arguments from Deductive vs inductive, Standard form and Generalisation.
function sortDI(el){
 const S=[
 {l:['1. If the formal is held on the last day of term, then it will be on a Friday.','2. The formal is held on the last day of term.','C. Therefore, the formal will be on a Friday.'],a:'D',why:'If the premises are true, the conclusion cannot be false.'},
 {l:['1. Every Year 12 formal at our school for the past ten years has been on a Friday.','C. Therefore, this year\'s formal will probably be on a Friday.'],a:'I',why:'The premise makes the conclusion likely, but this year could be the first exception.'},
 {l:['1. All As are Bs.','2. All Bs are Cs.','C. Therefore, all As are Cs.'],a:'D',why:'Deductive, even though every line is general: "general to specific" is not the test.'},
 {l:['1. Each spider so far examined has had eight legs.','C. Therefore, the next spider examined will have eight legs.'],a:'I',why:'Inductive, even though it moves from particular cases to another particular case.'},
 {l:['1. If it is the weekend, then the public pool will be open.','2. It is the weekend.','C. Therefore, the public pool will be open.'],a:'D',why:'This has the form modus ponens: true premises guarantee the conclusion.'},
 {l:['1. A survey of 1,500 Queensland Year 12 students, drawn from state, Catholic and independent schools in every region in proportion to their enrolments, found that 81% had a part-time job or regular volunteer role.','C. Therefore, most Queensland Year 12 students probably have a part-time job or regular volunteer role.'],a:'I',why:'A generalisation from a sample to the whole group. (The survey is invented for illustration in the Generalisation entry.)'},
 {l:['1. If it is raining, then the oval is wet.','2. The oval is wet.','C. Therefore, it is raining.'],a:'D',why:'Deductive: it aims to guarantee its conclusion. But this one is invalid (affirming the consequent): the oval could be wet because the sprinklers were on. Deductive does not mean valid.'}];
 el.setAttribute('aria-label','Deductive or inductive sorting task');
 const done={};
 el.innerHTML='<p class="dtitle">Try it: deductive or inductive?</p><p class="dkey">Decide whether each argument is deductive or inductive.</p>'+
  S.map((s,i)=>`<div class="dcard" data-i="${i}">${dSF(s.l)}<div class="dbtns"><button type="button" data-a="D">Deductive</button><button type="button" data-a="I">Inductive</button></div><div class="dout"></div></div>`).join('')+'<p class="dscore"></p>';
 el.addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(!b)return;const c=b.closest('.dcard'),i=+c.dataset.i,s=S[i],ok=b.dataset.a==s.a;
  if(!(i in done))done[i]=ok;
  c.querySelector('.dout').innerHTML=dFB(ok,`<b>${ok?'Yes':'Not quite'}: ${s.a=='D'?'deductive':'inductive'}.</b> ${dEsc(s.why)}`);
  el.querySelector('.dscore').textContent=`Right first time: ${Object.values(done).filter(x=>x).length} of ${Object.keys(done).length} answered (${S.length} in all)`});
}

// Name the form. Validity is computed from a truth table, not stored.
function nameForm(el){
 const F={mp:['Modus ponens',['P ⊃ Q','P'],'Q'],mt:['Modus tollens',['P ⊃ Q','~Q'],'~P'],hs:['Hypothetical syllogism',['P ⊃ Q','Q ⊃ R'],'P ⊃ R'],
  ds:['Disjunctive syllogism',['P ∨ Q','~P'],'Q'],cd:['Constructive dilemma',['P ⊃ Q','R ⊃ S','P ∨ R'],'Q ∨ S'],dd:['Destructive dilemma',['P ⊃ Q','R ⊃ S','~Q ∨ ~S'],'~P ∨ ~R'],
  ac:['Affirming the consequent',['P ⊃ Q','Q'],'P'],da:['Denying the antecedent',['P ⊃ Q','~P'],'~Q'],ad:['Affirming a disjunct',['P ∨ Q','P'],'~Q']};
 function parse(s){let i=0;s=s.replace(/\s+/g,'');
  function bin(){let l=un();while(i<s.length&&'&∨⊃'.includes(s[i])){const op=s[i++],r=un();l=[op,l,r]}return l}
  function un(){if(s[i]=='~'){i++;return['~',un()]}if(s[i]=='('){i++;const e=bin();i++;return e}return s[i++]}
  return bin()}
 function ev(t,v){if(typeof t=='string')return v[t];const[o,a,b]=t;if(o=='~')return!ev(a,v);const x=ev(a,v),y=ev(b,v);return o=='&'?x&&y:o=='∨'?x||y:(!x||y)}
 function check(prem,conc){const vars=[...new Set((prem.join('')+conc).match(/[A-Z]/g))].sort(),P=prem.map(parse),C=parse(conc);
  for(let m=0;m<1<<vars.length;m++){const v={};vars.forEach((x,j)=>v[x]=!!(m>>(vars.length-1-j)&1));if(P.every(p=>ev(p,v))&&!ev(C,v))return{valid:false,row:v}}return{valid:true}}
 el.setAttribute('aria-label','Name the form drill');
 el.innerHTML='<p class="dtitle">Try it: name the form</p><p class="dkey">The letters and the order of the premises change each time. Validity is checked by a truth table as you go.</p><div class="dsf sym"></div><div class="dopts"></div><div class="dout"></div><div class="dbtns"><button type="button" class="dnext">Next argument</button><span class="dscore"></span></div>';
 let q,sc=[0,0],ans=false;const box=el.querySelector('.dsf'),opts=el.querySelector('.dopts'),out=el.querySelector('.dout');
 function next(){const key=dShuf(Object.keys(F))[0],[name,pr,c]=F[key];const L=dShuf('ABDEFGHJKLMNPRSTW'.split('')),map={P:L[0],Q:L[1],R:L[2],S:L[3]};
  const sub=x=>x.replace(/[PQRS]/g,m=>map[m]);let prem=pr.map(sub);if(key!='hs')prem=dShuf(prem);const conc=sub(c);
  q={key,name,res:check(prem,conc)};ans=false;
  box.innerHTML=prem.map((p,i)=>`<div><span>${i+1}.</span><span>${p}</span></div>`).join('')+`<div class="c"><span>C.</span><span>${conc}</span></div>`;
  opts.innerHTML=Object.entries(F).map(([kk,f])=>`<button type="button" data-f="${kk}">${f[0]}</button>`).join('');out.innerHTML=''}
 opts.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||ans)return;ans=true;const ok=b.dataset.f==q.key;sc[1]++;if(ok)sc[0]++;
  b.classList.add(ok?'right':'wrong');opts.querySelector(`[data-f=${q.key}]`).classList.add('right');
  let m=`<b>${ok?'Correct:':'Not quite. This is'} ${q.name}.</b> Truth table check: this form is <b>${q.res.valid?'valid':'invalid'}</b>.`;
  if(!q.res.valid)m+=` Counterexample row: ${Object.entries(q.res.row).map(([x,t])=>`${x} = ${t?'T':'F'}`).join(', ')} makes every premise true and the conclusion false.`;
  out.innerHTML=dFB(ok,m);el.querySelector('.dscore').textContent=`${sc[0]} of ${sc[1]} correct`});
 el.querySelector('.dnext').addEventListener('click',next);next();
}

// Spot the fallacy. Each example is the first example in that fallacy's entry.
function spotFallacy(el){
 const A=DRILLS.fal;let deck=dShuf(A),i=0,f,sc=[0,0],done=false;
 el.setAttribute('aria-label','Spot the fallacy');
 el.innerHTML='<p class="dtitle">Try it: spot the fallacy</p><p class="dkey">Each example is taken from that fallacy\'s own entry.</p><p class="dex"></p><div class="dopts"></div><div class="dout"></div><div class="dbtns"><button type="button" class="dnext">Next example</button><span class="dscore"></span></div>';
 const ex=el.querySelector('.dex'),opts=el.querySelector('.dopts'),out=el.querySelector('.dout');
 function next(){if(i>=deck.length){deck=dShuf(A);i=0}f=deck[i++];done=false;
  ex.textContent=f.ex;opts.innerHTML=dShuf([f,...dShuf(A.filter(x=>x.id!=f.id)).slice(0,3)]).map(o=>`<button type="button" data-id="${o.id}">${dEsc(o.t)}</button>`).join('');out.innerHTML=''}
 opts.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||done)return;done=true;const ok=b.dataset.id==f.id;sc[1]++;if(ok)sc[0]++;
  b.classList.add(ok?'right':'wrong');opts.querySelector(`[data-id="${f.id}"]`).classList.add('right');
  out.innerHTML=dFB(ok,`<b>${ok?'Correct.':'Not quite.'}</b> This example comes from <a href="#${f.id}">${dEsc(f.t)}</a>, which also explains when the pattern is not fallacious.`);
  el.querySelector('.dscore').textContent=`${sc[0]} of ${sc[1]} correct`});
 el.querySelector('.dnext').addEventListener('click',next);next();
}

// Sampling simulator. The school and its numbers are invented.
function sampleSim(el){
 el.setAttribute('aria-label','Sampling simulator');
 el.innerHTML='<p class="dtitle">Try it: sampling simulator</p><p class="dkey">An invented school of 1,200 students, 300 in each of Years 9 to 12. What percentage have a part-time job? The true figure is hidden. Each sample picks different students, with no one picked twice.</p>'+
  '<label class="dsl">Sample size <input type="range" min="5" max="300" value="20"><span>20</span></label>'+
  '<div class="dradio"><label><input type="radio" name="sm" value="rand" checked> Random students from the whole school</label><label><input type="radio" name="sm" value="y12"> Only Year 12s (for example, surveyed at a careers expo)</label></div>'+
  '<div class="dbtns"><button type="button" data-a="1">Take one sample</button><button type="button" data-a="100">Take 100 samples</button><button type="button" data-a="clear">Clear</button><button type="button" data-a="reveal">Show true figure</button><button type="button" data-a="new">New school</button></div>'+
  '<p class="dlast" aria-live="polite"></p><canvas role="img" aria-label="Dot plot of sample estimates from 0 to 100 per cent"></canvas>'+
  '<p class="dkey">Each dot is one sample\'s estimate: filled dots for random samples, hollow dots for Year 12-only samples. Changing the sample size clears the plot, so you can compare how widely the dots spread at each size, and where each kind clusters.</p>';
 {const nm='sm'+Math.random().toString(36).slice(2);el.querySelectorAll('input[type=radio]').forEach(r=>r.name=nm)}
 const rng=el.querySelector('input[type=range]'),cv=el.querySelector('canvas');let rates,pts=[],rev=false;
 const meth=()=>el.querySelector('input[type=radio]:checked').value;
 let pop;
 function school(){const b=20+Math.random()*15;const rates=[b,b+12+Math.random()*8,b+25+Math.random()*10,b+38+Math.random()*12].map(x=>Math.min(x,92)/100);
  pop=[];for(let g=0;g<4;g++){const k=Math.round(rates[g]*300);for(let i=0;i<300;i++)pop.push({g,j:i<k})}pts=[];rev=false;el.querySelector('.dlast').textContent='';draw()}
 const truth=()=>pop.filter(s=>s.j).length/pop.length*100;
 function one(){const n=+rng.value,pool=meth()=='y12'?pop.filter(s=>s.g==3):pop;const ix=pool.map((_,i)=>i);let y=0;
  for(let i=0;i<n;i++){const r=i+Math.floor(Math.random()*(ix.length-i));[ix[i],ix[r]]=[ix[r],ix[i]];if(pool[ix[i]].j)y++}return y/n*100}
 function draw(){const dpr=window.devicePixelRatio||1,cw=cv.clientWidth||600,ch=Math.max(180,Math.round(cw*.3));cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr);
  const x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);const W=cw,H=ch,pad=cw<500?18:30,step=cw<500?5:7,sx=v=>pad+v/100*(W-2*pad);x.clearRect(0,0,W,H);
  const cs=getComputedStyle(el),ink=cs.color,c=cs.getPropertyValue('--c').trim()||ink;x.strokeStyle=ink;x.fillStyle=ink;x.font=(cw<500?12:15)+'px system-ui,sans-serif';x.globalAlpha=.55;
  x.beginPath();x.moveTo(pad,H-30);x.lineTo(W-pad,H-30);x.stroke();for(let v=0;v<=100;v+=cw<500?20:10)x.fillText(v+'%',sx(v)-12,H-10);x.globalAlpha=1;
  const bins={};pts.forEach(p=>{const kk=Math.round(p.v);bins[kk]=(bins[kk]||0)+1;const yy=Math.max(H-36-(bins[kk]-1)*step,8);x.beginPath();x.arc(sx(p.v),yy,step*.45,0,7);
   if(p.m=='y12'){x.strokeStyle=ink;x.lineWidth=1.4;x.stroke()}else{x.fillStyle=c;x.fill()}});
  if(rev){const t=truth();x.strokeStyle=ink;x.lineWidth=2;x.setLineDash([6,4]);x.beginPath();x.moveTo(sx(t),10);x.lineTo(sx(t),H-30);x.stroke();x.setLineDash([]);x.lineWidth=1;x.fillStyle=ink;x.fillText('true: '+t.toFixed(1)+'%',sx(t)+6,22)}}
 function add(k){const m=meth();let v;for(let i=0;i<k;i++){v=one();pts.push({v,m})}
  el.querySelector('.dlast').innerHTML=`Latest sample: <b>${v.toFixed(1)}%</b> of ${rng.value} students (${m=='y12'?'Year 12s only':'random from the whole school'}).`;draw()}
 rng.addEventListener('input',()=>{el.querySelector('.dsl span').textContent=rng.value;pts=[];el.querySelector('.dlast').textContent='';draw()});
 el.querySelector('.dbtns').addEventListener('click',e=>{const a=e.target.closest('button')?.dataset.a;if(!a)return;
  if(a=='clear'){pts=[];draw()}else if(a=='reveal'){rev=!rev;draw();if(rev)el.querySelector('.dlast').innerHTML+=` True figure: <b>${truth().toFixed(1)}%</b>.`}else if(a=='new')school();else add(+a)});
 new MutationObserver(draw).observe(document.documentElement,{attributes:true});addEventListener('resize',()=>{if(cv.isConnected)draw()});school();
}

// Six issues comparison grid. Text is built from each entry's Six issues tab.
function sixGrid(el){
 const S=DRILLS.six,P=Object.keys(S),here=el.dataset.here;const on=new Set([here&&S[here]?here:P[0]]);on.add(P.find(p=>!on.has(p)));
 el.setAttribute('aria-label','Six issues comparison grid');
 el.innerHTML='<p class="dtitle">Compare the six issues</p><p class="dkey">Tick the philosophies to compare. Each column is copied from that philosophy\'s Six issues tab. Short references and locators are explained in each entry, linked from the column heading.</p><div class="dpick"></div><div class="dwrap"><table class="dtab"></table></div>';
 function draw(){el.querySelector('.dpick').innerHTML=P.map(p=>`<label><input type="checkbox" value="${dEsc(p)}" ${on.has(p)?'checked':''}> ${dEsc(S[p].t)}</label>`).join('');
  const cols=P.filter(p=>on.has(p)),rows=S[P[0]].i;
  el.querySelector('.dtab').innerHTML=`<tr><th scope="col">Issue</th>${cols.map(p=>`<th scope="col"><a href="#${p}">${dEsc(S[p].t)}</a></th>`).join('')}</tr>`+
   rows.map((r,i)=>`<tr><th scope="row">${i+1}. ${dEsc(r[0].replace(/\.$/,''))}</th>${cols.map(p=>`<td>${dEsc(S[p].i[i][1])}</td>`).join('')}</tr>`).join('')}
 el.querySelector('.dpick').addEventListener('change',e=>{e.target.checked?on.add(e.target.value):on.delete(e.target.value);draw()});draw();
}

// Standard form tagger. Passages from Standard form and Hidden premise.
function sfTagger(el){
 const T=[
 {segs:[['Phones should be banned from classrooms.','c'],['They distract students from learning,','p'],['as anyone who has taught a Year 9 class will tell you.','s']],
  sf:['1. Phones distract students from learning in classrooms.','2. Things that distract students from learning should be banned from classrooms. (HP)','C. Therefore, phones should be banned from classrooms.'],
  note:'The conclusion comes first, with no indicator word. "As anyone who has taught a Year 9 class will tell you" backs the premise, not the conclusion directly; "as" works like "because" here. Premise 2 is a hidden premise linking distraction to banning.'},
 {segs:[['Those biscuits must be good','c'],['because','i'],['Jessica baked them.','p']],
  sf:['1. Jessica baked the biscuits.','2. Jessica is skilled at baking biscuits. (HP)','C. Therefore, the biscuits are good.'],
  note:'"Because" is a premise indicator: what follows it is offered as a reason. The argument relies on something unstated about Jessica (premise 2, a hidden premise). Another candidate, "Everything Jessica bakes is good", would make it valid but is hard to believe.'}];
 const N={c:'Conclusion',p:'Premise',s:'Support for a premise',i:'Indicator word'};let ti=0,cur='c',tags=[];
 el.setAttribute('aria-label','Standard form tagger');
 el.innerHTML='<p class="dtitle">Try it: tag the argument</p><p class="dkey">Choose a label, then tap each part of the passage.</p><div class="dbtns dlabels">'+Object.entries(N).map(([k,n])=>`<button type="button" data-t="${k}" aria-pressed="${k=='c'}">${n}</button>`).join('')+'</div><p class="dpass"></p><div class="dbtns"><button type="button" class="dchk">Check</button><button type="button" class="dnext">Next passage</button></div><div class="dout"></div>';
 const pass=el.querySelector('.dpass'),out=el.querySelector('.dout');
 function draw(){const t=T[ti];tags=t.segs.map(()=>null);pass.innerHTML=t.segs.map((s,i)=>`<button type="button" class="dseg" data-i="${i}">${dEsc(s[0])}</button>`).join(' ');out.innerHTML=''}
 el.querySelector('.dlabels').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cur=b.dataset.t;el.querySelectorAll('.dlabels button').forEach(x=>x.setAttribute('aria-pressed',x==b))});
 pass.addEventListener('click',e=>{const s=e.target.closest('.dseg');if(!s)return;tags[+s.dataset.i]=cur;s.className='dseg t-'+cur;s.setAttribute('aria-label',s.textContent+' ('+N[cur]+')');s.dataset.tag=N[cur]});
 el.querySelector('.dchk').addEventListener('click',()=>{const t=T[ti],res=t.segs.map((s,i)=>tags[i]==s[1]);
  out.innerHTML=dFB(res.every(x=>x),t.segs.map((s,i)=>`${res[i]?'✓':'✗'} “${dEsc(s[0])}”: ${N[s[1]]}${res[i]?'':tags[i]?` (you chose ${N[tags[i]]})`:' (not tagged)'}`).join('<br>'))+`<p>${dEsc(t.note)}</p>${dSF(t.sf)}`});
 el.querySelector('.dnext').addEventListener('click',()=>{ti=(ti+1)%T.length;draw()});draw();
}

// Bentham's calculator. The scoring rule and the scenario are invented.
function benthamCalc(el){
 const O=[{n:'Option A: go to the party the night before the exam',r:[['Fun at the party','+',8,4,80,10,1],['Friends enjoy your company','+',4,4,90,10,1],['Tired during the exam (follows on: lowers the purity of the party\'s pleasure)','-',6,3,70,6,1],['Lower mark (follows on: lowers the purity of the party\'s pleasure)','-',6,10,60,3,1]]},
  {n:'Option B: stay home and study',r:[['Missing out','-',4,4,100,10,1],['Confidence in the exam (follows on: lowers the purity of the pain of missing out)','+',6,3,80,6,1],['Better mark (follows on from confidence: fecundity)','+',7,10,60,3,1],['Parents pleased','+',4,4,80,3,3]]}];
 el.setAttribute('aria-label','Bentham calculator');
 const head='<tr><th scope="col">Pleasure or pain</th><th scope="col">+/−</th><th scope="col">Intensity (1–10)</th><th scope="col">Duration (1–10)</th><th scope="col">Certainty (%)</th><th scope="col">Propinquity (1–10, 10 = now)</th><th scope="col">Extent (people)</th></tr>';
 function draw(){el.innerHTML='<p class="dtitle">Try it: a Bentham-style calculation</p>'+
  '<p class="dnote"><b>The mathematical approach here is only to help you understand the complexity of applying utility. It is not necessarily how utility should be calculated in assessment.</b></p>'+
  '<p class="dkey">Bentham listed the circumstances but did not say how to turn them into numbers or how to weigh one against another. This calculator multiplies intensity × duration × certainty × propinquity, then by extent. Fecundity and purity appear as the pleasures and pains that follow on. The scenario and the scoring rule are invented. Change the numbers and see whether the verdict feels right. Small changes can reverse the verdict: that is part of the complexity.</p>'+
  O.map((o,k)=>`<p class="dopt"><b>${dEsc(o.n)}</b> <span class="dscore" data-s="${k}"></span></p><div class="dwrap"><table class="dtab dbent">${head}`+o.r.map((r,i)=>`<tr data-k="${k}" data-i="${i}"><td><input type="text" data-c="0" value="${dEsc(r[0])}" aria-label="Pleasure or pain"></td><td><select data-c="1" aria-label="Pleasure (+) or pain (−)"><option value="+" ${r[1]=='+'?'selected':''}>+</option><option value="-" ${r[1]=='-'?'selected':''}>−</option></select></td>${[2,3,4,5,6].map(c=>`<td><input type="number" data-c="${c}" value="${r[c]}" min="0" max="${c==4?100:c==6?999:10}" aria-label="${['','','Intensity','Duration','Certainty','Propinquity','Extent'][c]}"></td>`).join('')}</tr>`).join('')+`</table></div><div class="dbtns"><button type="button" data-add="${k}">Add a row</button></div>`).join('')+
  '<p class="dres" aria-live="polite"></p>';calc()}
 function calc(){const t=O.map((o,k)=>{const s=o.r.reduce((a,r)=>a+(r[1]=='-'?-1:1)*r[2]*r[3]*(r[4]/100)*(r[5]/10)*r[6],0);el.querySelector(`[data-s="${k}"]`).textContent='score '+s.toFixed(1);return s});
  el.querySelector('.dres').textContent=t[0]==t[1]?'On these numbers the options come out equal.':`On these numbers, ${t[0]>t[1]?'Option A':'Option B'} produces the greater balance of pleasure over pain.`}
 el.addEventListener('input',e=>{const tr=e.target.closest('tr[data-k]');if(!tr)return;const c=+e.target.dataset.c;O[tr.dataset.k].r[tr.dataset.i][c]=c<2?e.target.value:+e.target.value;calc()});
 el.addEventListener('click',e=>{const k=e.target.dataset.add;if(k===undefined)return;O[k].r.push(['New pleasure or pain','+',5,5,100,10,1]);draw()});draw();
}

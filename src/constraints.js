// Educational slider bounds and feasible sets have separate semantics.
let issues=[],outcomes=[],lastGood={},editing='',historyByLab={},gesture=null,focusGraph=null,journey=null,autoDemo=0
const copyData=x=>JSON.parse(JSON.stringify(x))
function interval(lo=-Infinity,hi=Infinity,left=false,right=false,integer=false){
 return {lo,hi,left,right,integer}
}
function describeDomain(d){
 if(d.text)return d.text
 return d.parts.map(({lo,hi,left,right,integer})=>lo>hi||lo===hi&&(left||right)?'∅':lo===hi?'{'+F(lo)+'}':(left||lo===-Infinity?'(':'[')+(lo===-Infinity?'−∞':F(lo))+', '+(hi===Infinity?'+∞':F(hi))+(right||hi===Infinity?')':']')+(integer?' ∩ ℤ':'')).join(' ∪ ')||'∅'
}
function permits(d,v){
 return finite(v)&&d.parts.some(({lo,hi,left,right,integer})=>(left?v>lo:v>=lo)&&(right?v<hi:v<=hi)&&(!integer||Number.isInteger(v)))
}
function domain(def,p=state.p){
 let {key:k,lo,hi,unit}=def
 const one=(a,b,c=false,d=false,i=false,why='',other='')=>({parts:[interval(a,b,c,d,i)],why,other})
 const positive=()=>one(0,Infinity,true,false,false,'A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution.')
 if(def.choices)return one(0,def.choices.length-1,false,false,true,'Select a listed option.')
 if(def.field)return {parts:[],text:'Restricted expression in x, y. Finite on the sampled feasible set.',why:'A general expression can have disconnected valid regions. Grid coverage is numerical.'}
 if(['rows','cols','n'].includes(k))return one(lo,hi,false,false,true,'Integer dimension supported by this editor.')
 if(['mn','fn'].includes(k))return one(1,Infinity,false,false,true,'The count of active firms is a positive integer.')
 if(k==='mc0'&&state.lab==='market'&&p.mn&&p.md&&p.ma&&p.mb)return one(-p.ma*p.md/p.mb,p.ma/p.mn,false,false,false,'Require nonnegative quantity and price at the schedule intersection. Adjust demand or firm count.','ma')
 if(k==='resA'){
  if(p.resPolicy===0)return one(0,p.resTotal,false,false,false,'Firm II receives the remainder.','resTotal')
  let u=p.resTotal-p.resB
  if(u<0)return {parts:[],why:'Fixed II exceeds the entire supply. Unlock resB or resTotal and reduce II or expand supply.',other:'resB'}
  if(p.resPolicy===3)return {parts:[interval(0,min(2,u)),...(u>=5?[interval(5,u)]:[])],why:'A second shift starts at five hours. Intermediate quantities above two and below five are excluded.',other:'resPolicy'}
  return one(p.resPolicy===2?u:0,u,false,false,false,p.resPolicy===2?'Full use requires I = total − II.':'I + II cannot exceed available hours.','resB')
 }
 if(k==='resB'){
  let a=finite(p.resA)?p.resA:0,u=p.resTotal-a
  return one(p.resPolicy===2?u:0,min(p.resTotal,u),false,false,false,'At fixed I the commitment must fit T−I. For full use select exactly T−I. Change I first to revise the split.','resA')
 }
 if(k==='resTotal'){
  let total=(p.resA??0)+(p.resPolicy?p.resB??0:0)
  return one(max(0,total),p.resPolicy===2?total:Infinity,total<=0,false,false,'Total must cover all independently committed hours. For full use it equals their sum.','resA')
 }
 if(k==='leisure')return one(1,p.T,false,false,false,'One full hour must be available for the illustrated change.','T')
 if(k==='T')return one(max(1,p.leisure??1),Infinity,false,false,false,'Time must cover leisure and allow one extra hour of work.','leisure')
 if(k==='units')return one(0,10,false,false,false,'The starting bundle has ten units of j.')
 if(k==='waste'||k==='share')return one(0,100-(k==='waste'?p.share:p.waste??0),false,false,false,'Allocation plus unused stock cannot exceed 100.',k==='waste'?'share':'waste')
 if(k==='mm')return one(0,p.ma/p.mb,false,false,false,'An active monopoly comparison requires MC no higher than the demand choke price. Above it the firm shuts down.','ma')
 if(k==='I'||k==='I2')return one(0,Infinity,true,false,false,'This diagram requires positive income for nondegenerate budget axes. Zero income is a separate boundary economy.')
 if(k==='Q'&&p.ttype===4)return one(0,25*p.tA*(p.ta**2+p.tb**2),true,false,false,'Quadratic capacity is 25A(α²+β²) on the increasing rectangle.','tA')
 if(k==='Q'&&p.ttype===5)return {...positive(),why:'Positive target. Exact capacity of a custom technology is unknown. The search covers only [0,100]².'}
 if(/^[ef]target$/.test(k))return one(0,hi,false,false,false,'The promise cannot exceed II’s level with both entire endowments.',k[0]+'IIA')
 if(k==='ordShare')return one(0,100,true,true,false,'Use a trial bundle with both goods positive for log comparisons.')
 if(k==='geL'||k==='cmp2p4'||/a$/.test(k)&&p[k.slice(0,-1)+'type']===1)return one(0,1,true,true,false,'CES and normalized shares require positive weights on both goods.')
 if(k.endsWith('rho'))return one(-Infinity,1,false,true,false,'ρ < 1 is the strictly convex preference case. Use the linear family for the limit at 1.')
 if(/^rx\d$/.test(k)&&p.rateMode===1)return one(0,20,true,true,false,'Interior of the product ellipse. At 20 the slope is undefined.')
 if(k==='geShare'||k==='ethic')return one(0,1)
 if(k==='vj'||k==='vk')return one(0,p.n-1,false,false,true)
 if(k==='v0'&&p.vtype===3||/^v[0-9]+$/.test(k)&&p.vtype===3)return one(0,Infinity,true,false,false,'A logarithm requires a strictly positive coordinate.')
 if(k==='sl'||k==='sx')return one(0,100,true,true,false,'Both agents must hold positive first coordinates for a finite interior ratio.')
 if(k==='sm')return positive()
 if(k==='hr')return positive()
 if(k==='hx'||k==='hy')return one(0,Infinity,false,false,false,'Nonnegative trial coordinate. This point may lie off the equality line. The optimum is computed separately.')
 if(unit==='%'||/^cmp2p[23]$/.test(k))return one(0,100)
 if(k==='arg'||['hx','hy','hr','tilt','bend','sm','sl','sx'].includes(k))return one(lo,hi,false,false,false,'Bounded demonstration domain. The objective and graph use this interval.')
 if(['mc0','slope','shift','h1','h2','h3','dir','angle'].includes(k))return one(-Infinity,Infinity)
 if(['V','other','fc','mt','resB'].includes(k))return one(0,Infinity)
 if(/^v\d+$/.test(k)&&p.vtype!==3)return one(0,Infinity)
 return positive()
}
function suggestion(def,v,d=domain(def)){
 let candidates=[]
 for(let part of d.parts){
  if(!finite(v))continue
  let x=clamp(part.integer?Math.round(v):v,part.lo,part.hi)
  if(permits(d,x))candidates.push(x)
 }
 return candidates.sort((a,b)=>abs(a-v)-abs(b-v))[0]??[def.value,def.lo,def.hi].find(x=>permits(d,x))
}
function issue(k,kind,reason,fix,other=''){
 if(!issues.some(t=>t.k===k))issues.push({k,kind,reason,fix,other})
}
function numericParameter(def){
 let k=def.key
 if(!Object.hasOwn(state.p,k))state.p[k]=def.value
 let x=state.p[k],d=domain(def)
 if(['resTotal','resB','T'].includes(k)&&finite(x)&&(k==='resB'?x>=0:x>0))return x
 if(permits(d,x))return x
 let val=suggestion(def,x,d),gap=finite(x)&&finite(val)?abs(val-x):0
 let explain=(finite(x)?F(x):'Blank or non-numeric entry')+' is outside '+describeDomain(d)+'. '+(d.why||'Respect the displayed bounds.')+(gap?' Distance to suggested value '+F(gap)+' '+def.unit+'.':'')
 issue(k,d.other?'Infeasible allocation':'Invalid input',explain,val,d.other)
 // A safe local argument permits discovery of remaining controls. No computed output is shown.
 return val??def.value
}
function outcome(kind,message,k){outcomes.push({kind,message,k})}
function controlCheck(key,kind){
 let d=definitions[key],v=state.p[key]
 if(!d)return
 let D=domain(d)
 if(!d.choices&&!d.field&&!permits(D,v)){
  if(['resTotal','resB','T'].includes(key))issue(key,'Infeasible allocation',F(v)+' is outside '+describeDomain(D)+'. '+D.why,suggestion(d,v,D),D.other)
  else numericParameter(d)
 }
}
function classifyFailure(e){
 let s=e.message,k=active.find(k=>definitions[k].field)||editing||active.at(-1)
 if(!active.includes(k))k=active.at(-1)
 if(/different axes/.test(s))issue('vk','Assumption violation','Choose distinct horizontal and vertical goods.',state.p.vj===0?1:0,'vj')
 else if(/root|converge|floating-point|grid point/i.test(s))issue(k,'Numerical solver failure',s+' Try a smaller scale. A failed search is inconclusive.',definitions[k]?.value)
 else if(/intersection/.test(s)){
  let {ma:a,mb:b,mn:n,md:d,mc0:c}=state.p
  issue('mc0','Assumption violation','No nonnegative intersection of the untruncated schedules. Require −ad/b ≤ c ≤ a/n for this interior exercise. A no-trade boundary may exist.',clamp(c,-a*d/b,a/n),'ma')
 }else issue(k,/expression|token|parenthes|domain|argument|utility|function|finite|multiplication/i.test(s)?'Undefined relationship':'Infeasible constraint',s+(definitions[k]?.field?' Check logarithm arguments (> 0), square roots (≥ 0) and nonzero divisors.':' '),definitions[k]?.value)
}
function evaluation(){
 for(let k of active)controlCheck(k)
 if(state.lab==='vector'&&state.p.vk===state.p.vj)issue('vk','Assumption violation','Axes must represent different goods.',state.p.vj?0:1,'vj')
 if(state.lab==='compare'&&state.p.vary===state.p.vary2)issue('vary2','Assumption violation','Use two independent axes for a heatmap.',state.p.vary===0?1:0,'vary')
 for(let [label,pass,w] of statusList){
  if(pass!==false)continue
  if(/Pareto test|Exhaustion|RCS equals|Factor margin|Allocative pricing/.test(label))outcome('Valid · inefficient',w,({exchange:'ex',production:'fx',equity:'waste',mix:'rcs',labor:'k',monopoly:'mm'})[state.lab])
  else if(/Trial/.test(label))outcome('Valid · off equilibrium',w,state.lab==='market'?'mt':'ft')
  else if(label==='Finite profit optimum')outcome('Unbounded optimization','Scale can expand without a finite profit maximum. Conditional cost remains meaningful.','out')
  else if(label==='Invertibility')outcome('Singular or ill-conditioned','A tiny pivot prevents reliable inversion. Check consistency or change a row.','rows')
  else if(label==='Stationary maximum')outcome('Assumption violation','Positive second derivative gives a minimum at the stationary point.','slope')
  else if(/Marginal cost pricing|Output ratio|Individual slopes/.test(label))outcome('Valid · off equilibrium',w,active.find(k=>['pj','k','r1'].includes(k)))
  else if(!outcomes.length)outcome('Condition unmet',w,active[0])
 }
 outcomes.sort((a,b)=>+(a.kind==='Condition unmet')-+(b.kind==='Condition unmet'))
 if(!issues.length&&plots.some(p=>p.bounds.some(x=>!finite(x))))issue(active[0],'Numerical solver failure','A plot exceeds numeric precision. Reduce scale or select a smaller exponent.',definitions[active[0]]?.value)
 if(issues.length){
  issues.sort((a,b)=>+(b.k===editing)-+(a.k===editing))
  results=[];plots=[];statusList=[];outcomes=[]}
}
function problemHTML(t){
 let k=t.k,def=definitions[k],locked=state.locks[k],other=t.other
 return `<div class="problem"><b>${esc(t.kind)} · ${esc(def?.title||k||'Model')}</b><p>${esc(t.reason)}</p>
 ${locked?'Locked. Unlock '+esc(k)+' to revise this value. ':''}
 ${other?'Alternative · '+(state.locks[other]?'unlock and ':'')+'adjust '+esc(definitions[other]?.title||other)+' or change the constraint. ':''}
 ${t.fix!==undefined?'Suggested '+esc(t.fix)+'. '+(locked?btn('lock:'+k,'Unlock'):btn('fix:'+k,'Apply Suggested Fix','primary')):''}
 ${btn('lastValid','Restore Previous Valid State')}${btn('constraint:'+k,'Show Relevant Constraint')}</div>`
}
function validate(){
 let summary=issues.length?issues[0].kind:outcomes[0]?.kind||'Admissible inputs'
 let cats=['Resources','Budget','Optimization','Equilibrium','Efficiency']
 let match=[/resource|target|exhaust|equality at S/i,/budget|spending/i,/FOC|SOC|optimal|curvature|tangency|gradient|KKT|stationar|custom/i,/clear|price|ratio|pricing/i,/Pareto|factor margin|RCS|MRS|MRTS/i]
 let scope=(topics[state.lab]?.[1]||'').split(' ').map(node).filter(Boolean)
 let detailsBody=issues.map(problemHTML).join('')+outcomes.map(t=>btn('locate:'+(t.k||active[0]),esc(t.kind)+' · '+esc(t.message),'notice')).join('')
 detailsBody+=table(['Condition','Assessment'],[['Input',issues.length?'Review below':'Within model domain'],...cats.map((c,i)=>{
 let tests=statusList.filter(a=>match[i].test(a[0])&&a[1]!=null)
 return [c,!tests.length?'Not tested':tests.some(a=>a[1]===false)?'Condition unmet':tests.some(a=>a[1]!==true)?'Review':'Verified']
 })])
 detailsBody+=statusList.map(([l,p,w],i)=>`<div class="check ${p===true?'yes':p===false?'warn':p==null?'na':'warn'}">${btn('locate:'+relatedControl(l),(p===true?'✓ ':p==null?'– ':'! ')+esc(l),'link')}${helpButton('check'+i)}<div>${w}</div></div>`).join('')
 detailsBody+=details('Assumptions and residuals',scope.map(n=>eqLink(n.id)+' '+n.assume).join('<br>')+table(['Diagnostic','Value'],results.filter(a=>/gap|residu|slack|wedge|gain|target/i.test(a[0])).map(([k,v])=>[k,F(v)]))+'Relative tolerance 10⁻⁶ with a unit floor unless otherwise indicated.')
 return `<details class="validation" ${issues.length||state.validateOpen?'open':''}><summary>Validation · ${esc(summary)}</summary>${detailsBody}</details>`
}
function relatedControl(l){
 let re=/budget|FOC|MRS|gradient/.test(l)?/^(px|ex|I|wage)$/:/target|stationar|curvature/i.test(l)?/target|^Q$|slope/:/price|factor|clearing|profit/i.test(l)?/^(mt|ft|etrial|k|pj|out|r|r1)$/:/resource|Pareto|MRTS/i.test(l)?/^(fx|ex|waste|resA)$/:/^type$/
 return active.find(k=>re.test(k))||active[0]
}
function resources(){
 let T=param('resTotal','T · Available labor',100,1,250,1,'h'),mode=select('resPolicy','Utilization rule',['Derived II','Fixed II · spare allowed','Fixed II · full use','Fixed II · split shifts'],1)
 let b=mode?param('resB','L₂ · Fixed II',30,0,T,1,'h'):0
 let x=param('resA','L₁ · Firm I',70,0,T,1,'h')
 if(!mode)b=T-x
 let g=plot('Resource feasibility',T,T,'Firm I (hours)','Firm II (hours)')
 g.line(u=>T-u,teal,'Full use');if(mode)g.line(()=>b,orange,'Fixed II','5 4')
 g.dot(x,b,blue,'D',u=>state.p.resA=u)
 check('Resource feasibility',x+b<=T+1e-8,'Use fewer hours.')
 return g.show()+stats([['Firm I',x],['Firm II',b],['Unused hours',T-x-b]])+insight('Read the point against the full-use line.', 'Hours left after the fixed allocation equal '+F(T-b)+'. The split-shift illustration permits up to two hours or a block of at least five.')
}
function synthesis(){
 let x=param('sx','x₁ · Household I',25,1,99,1,'units'),l=param('sl','L₁ · Firm I',75,1,99,1,'h'),m=param('sm','RCS · Product choice',.25,.05,1,.05,'k/j')
 let s=spec(),M=t=>point(s,t,50).m-point(s,100-t,50).m
 let gaps=[M(x),M(l),trade(m,.5,1).gain],labels=['Consumption','Production','Mix'],g=plot('Three efficiency margins',4,1.15,'Margin (1, 2, 3)','Normalized absolute gap')
 gaps.forEach((v,i)=>{g.path([[i+1,0],[i+1,abs(v)/(1+abs(v))]],[blue,teal,orange][i],labels[i],'',24);g.dot(i+1,abs(v)/(1+abs(v)),gray,String(i+1));check(labels[i]+' gap',near(v,0),'This particular rate gap remains open.')})
 return g.show('Separate examples · bar height |d|/(1+|d|)')+stats(gaps.map((v,i)=>[labels[i]+' gap',v]))+insight('Bring the three bars to zero.', 'Symmetric square-root preferences and technologies each divide 100 units with the second input fixed at 50 each. Compare RCS with RPT = 0.5 in a separate linear example. These independent diagnostics do not establish economy-wide feasibility.')
}

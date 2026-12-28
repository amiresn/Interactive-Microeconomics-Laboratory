const captured=JSON.parse(fs.readFileSync('tools/capture.json','utf8'))
let tests=0
function verify(condition,msg=''){assert.ok(condition,msg);tests++}
function editModel(lab,p={}){
 state.p={...p};state.locks={};state.ranges={};views={};jump(lab)
}
function typeNumber(k,v,type='input',widget='number'){
 update({target:{dataset:{p:k},value:String(v),type:widget},type})
}
function complete(k,v){typeNumber(k,v);typeNumber(k,v,'change')}
function checkUI(){return $('#main').innerHTML}
editModel('resources')
verify(describeDomain(domain(definitions.resA))==='[0, 70]')
complete('resA',85)
verify(issues[0]?.fix===70&&issues[0].reason.includes('15')&&!plots.length&&state.p.resA===85)
handle('fix:resA');verify(!issues.length&&state.p.resA===70)
complete('resPolicy',2);verify(describeDomain(domain(definitions.resA))==='{70}')
complete('resB',120);verify(describeDomain(domain(definitions.resA))==='∅'&&issues.some(t=>t.k==='resA'&&t.fix===undefined))
handle('lastValid');verify(!issues.length&&state.p.resB===30)
complete('resPolicy',3);complete('resA',3)
verify(issues[0]?.fix===2&&describeDomain(domain(definitions.resA)).includes('∪'))
complete('resPolicy',0);verify(!issues.length&&results[1][1]===97)
editModel('exchange',{...symmetric})
verify(outcomes.some(t=>t.kind.includes('inefficient'))&&!issues.length)
verify(plots[0].points.some(t=>t.label==='M'&&near(t.x,40)))
complete('etarget',120);verify(issues[0].fix===100)
complete('etarget',45)
editModel('firm',{ttype:4,Q:20})
verify(issues[0].fix===12.5&&state.p.Q===20)
handle('fix:Q');verify(!issues.length)
editModel('firm');verify(outcomes.some(t=>t.kind.startsWith('Unbounded')))
editModel('consumer',{ctype:2,ca:1,cb:1})
verify(outcomes[0]?.kind.includes('corner'))
complete('px',2);verify(outcomes[0]?.kind.includes('non-unique'))
editModel('consumer',{ctype:3});verify(outcomes[0]?.kind.includes('derivative'))
editModel('consumer',{ctype:6,ccustom:'ln(-1)'})
verify(issues.length&&!plots.length)
editModel('consumer',{ctype:6,ccustom:'x/0'})
verify(issues.length&&!plots.length)
editModel('consumer',{ctype:1,ca:1})
verify(issues.length&&!permits(domain(definitions.ca),0)&&permits(domain(definitions.ca),.1))
editModel('market',{mn:3,mc0:-60})
verify(!issues.length&&near(results.find(r=>r[0]==='Price')[1],35))
verify(describeDomain(domain(definitions.mc0)).startsWith('[-100,'))
editModel('market');verify(outcomes.some(t=>t.kind.includes('equilibrium')))
editModel('consumer')
handle('more:px');verify(near(state.p.px,4.1));handle('less:px');verify(near(state.p.px,4))
verify(validWindow(definitions.px,1,100,.5)&&!validWindow(definitions.px,0,100,.5))
complete('px',28);verify(!issues.length&&state.p.px===28)
complete('px',-5);verify(issues.length&&state.p.px===-5&&!plots.length&&!checkUI().includes('data-chart='))
handle('lastValid');verify(!issues.length&&state.p.px===28)
editModel('firm')
verify(plots.length===4)
let old=plots[2].svg
for(let n=3;n<=8;n++)typeNumber('w',n,'input','range')
typeNumber('w',8,'change','range')
verify(plots[2].svg!==old)
handle('undo');verify(state.p.w===2);handle('redo');verify(state.p.w===8)
handle('lock:w');handle('random');verify(state.p.w===8)
handle('reset')
for(let experience of ['Learning','Presentation','Research']){
 handle('experience:'+experience);verify(state.experience===experience&&state.p.w===2)
}
verify(paramHelp('w').includes('Labor cost')&&checkUI().includes('help:w'))
handle('focusGraph:2');verify(focusGraph==='cost-schedules')
for(let mode of ['Two graphs','Graph only','Interpretation','Validation','Parameters','Calculations']){handle('viewGraph:'+mode);verify(displayFocus===mode&&state.p.w===2)}
handle('unfocus');verify(!focusGraph)
editModel('matrix')
actions.generate4();verify(outcomes.some(t=>t.kind.includes('Singular')))
for(let i=1;i<=14;i++){
 state.p={}
 verify(routeHash('#equation=7-'+i)&&state.eq===i&&checkUI().includes('Equation (7-'+i+')')&&plots.length>0&&issues.length===0)
}
let graphs=Object.values(figures).flat()
verify(new Set(graphs).size===graphs.length)
for(let id of graphs){
 state.p={};verify(routeHash('#graph='+id)&&focusGraph===id&&plots.some(p=>p.gid===id),id)
}
for(let l of Object.keys(labs)){
 state.p={};verify(routeHash('#model='+l)&&state.lab===l&&!issues.length,l)
}
for(let i=0;i<scenes.length;i++){
 state.p={};verify(routeHash('#scene='+(i+1))&&state.scene===i&&!issues.length,scenes[i][1])
}
verify(demonstrations.length===30&&new Set(demonstrations.map(d=>d.id)).size===30)
for(let d of captured.demos){
 let s=demoById(d.id)
 verify(s&&s.lab===d.lab&&d.eq.split(' ').every(k=>!k||node(k)))
 for(let i=0;i<d.list.length;i++){
  const a=d.list[i], stored=referenceData.catalog[s.id]
  state.p={px:-1000,eIItype:2,ex:10,ttype:5,share:93,ethic:.25,ca:.03,mp:17,k:.4}
  verify(routeHash('#scenario='+d.id+'&step='+i)&&journey.step===i&&journey.id===d.id&&!issues.length,d.id)
  verify(focusGraph===a.plot.gid&&plots[s.chart].svg===a.plot.svg&&stored.graph===focusGraph,d.id+' plot')
  for(let key of Object.keys(a.p))verify(state.p[key]===a.p[key]&&active.includes(key)&&(!relevant(key,focusGraph)||checkUI().includes('data-p="'+key+'"'))&&stored.inputs[i][key]===a.p[key],d.id+key)
  verify(JSON.stringify(results.map(([k,v])=>[k,typeof v==='number'&&!finite(v)?F(v):v]))===JSON.stringify(a.results)&&JSON.stringify(referenceData.expected[s.id][i])===JSON.stringify(a.results),d.id+' outputs')
  verify(snapshot().demonstration.id===s.id)
  if(i){
   handle('prevDemo');verify(journey.step===i-1)
   let [key,v]=d.steps[i-1]
   verify(checkUI().includes('data-p="'+key+'"')&&permits(domain(definitions[key]),v)&&!state.locks[key],key)
   complete(key,v);verify(plots[s.chart].svg===a.plot.svg,d.id+' manual')
   verify(Object.keys(a.p).every(k=>state.p[k]===a.p[k]),d.id+' unchanged settings')
   verify(JSON.stringify(results.map(([k,v])=>[k,typeof v==='number'&&!finite(v)?F(v):v]))===JSON.stringify(a.results),d.id+' manual results')
   handle('nextDemo');verify(journey.step===i&&state.p[key]===v)
  }
 }
 handle('firstDemo');verify(journey.step===0&&d.steps.every(([k])=>state.p[k]===d.list[0].p[k]))
}
let report={assertions:tests,graphs:graphs.length,models:Object.keys(labs).length,scenes:scenes.length,demos:demonstrations.length,states:captured.demos.reduce((n,d)=>n+d.list.length,0),parameters:captured.params.length}
fs.writeFileSync('tests/output/extension.json',JSON.stringify(report))
console.log(report)

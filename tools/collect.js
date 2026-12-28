const book={atlas,nodes,figures,titles,sections,tabs,topics,models:{},demos:[],params:[]},expected={}
function capture(raw=false){
 let defs=active.map(k=>({...definitions[k],...describe(definitions[k])}))
 for(let d of defs)if(!book.params.some(x=>x.key===d.key&&x.lab===d.lab&&x.title===d.title&&(!d.key.startsWith('cmp')||x.value===d.value)))book.params.push(d)
 return copyData({lab:state.lab,page:state.page,p:Object.fromEntries(active.map(k=>[k,state.p[k]])),keys:active,results:results.map(([l,v])=>[l,typeof v==='number'&&!finite(v)?F(v):v]),checks:statusList,outcomes,plots:plots.map(({gid,title,legend,sub,bounds,xlabel,ylabel,zlabel,extent,points,svg,labels})=>({gid,title,legend,sub,bounds,xlabel,ylabel,zlabel,extent,points,svg:raw?svg:undefined,labels:legend?.length?undefined:labels}))})
}
for(let lab of Object.keys(labs)){
 state.p={};views={};jump(lab)
 if(issues.length||lab!==state.lab)console.log(lab,issues)
 let a=capture();book.models[lab]=a
 if(plots.length!==figures[lab]?.length&&plots.length)console.log(lab,plots.map(p=>[p.gid,p.title]))
 if(lab==='vector'){state.p={n:16};jump(lab);capture();state.p={};jump(lab)}
 let choices=active.map(k=>definitions[k]).filter(d=>d.choices&&d.choices.length<=12)
 for(let d of choices)for(let i=0;i<d.choices.length;i++){
  state.p={[d.key]:i};if(d.key==='vj')state.p.vk=+!i;if(d.key==='vk')state.p.vj=+!i;if(d.key==='vary')state.p.vary2=+!i;if(d.key==='vary2')state.p.vary=+!i;jump(lab)
  if(issues.length)console.log(lab,d.key,i,issues[0].reason)
  capture()
 }
}
for(let d of demonstrations){
 let list=[]
 for(let i=0;i<=d.steps.length;i++){
  let link='#scenario='+d.id+'&step='+i
  assert.ok(routeHash(link))
  assert.equal(issues.length,0,link+JSON.stringify(issues))
  let a=capture(true),index=d.chart
  assert.ok(a.plots[index],link)
  if(i){
   let [key,v]=d.steps[i-1]
   assert.ok(Object.entries(a.p).every(([k,x])=>k===key||list.at(-1).p[k]===x),link+' changes a second input')
   assert.ok(active.includes(key)&&a.p[key]===v&&list.at(-1).p[key]!==v&&permits(domain(definitions[key]),v),link+' '+key)
  }
  a.plot=a.plots[index];delete a.plots
  list.push(a)
 }
 expected[d.id]=list.map(a=>a.results);book.demos.push({...d,list})
}
for(let [lab,g] of Object.entries(figures))for(let id of g){
 state.p={}
 if(!routeHash('#graph='+id))console.log('Missing graph',lab,id)
}
fs.writeFileSync('tools/capture.json',JSON.stringify(book))
const updatedReference = 'const referenceData='+JSON.stringify({params:book.params,expected,catalog:Object.fromEntries(book.demos.map(d=>[d.id,{inputs:d.list.map(a=>a.p),graph:d.list[0].plot.gid,assumptions:atlas.filter(n=>d.eq.split(' ').includes(n.id)).map(n=>n.assume),reset:'Reset Demonstration'}]))})+'\n'
if (refreshReference) fs.writeFileSync('data/verified.js',updatedReference)
else assert.ok(updatedReference === fs.readFileSync('data/verified.js','utf8').replaceAll('\r\n','\n'),
  'The reference data is out of date. Inspect the change before refreshing it.')
console.log('Total',book.params.length,book.demos.length)

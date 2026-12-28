// Model transactions, navigation and progressive disclosure.
let guideKey=null,loadingDemo=false,trail={},priorResults=[],beforeFocus=0,displayFocus='Parameters',secondPlot=0,showReason=false
const experience=()=>state.experience||'Learning'
const guideData=()=>typeof referenceData==='undefined'?{params:[],expected:{}}:referenceData
const currentDemo=()=>journey&&demoById(journey.id)
function snapshotLab(){
 let keys=[...new Set([...active,...Object.keys(definitions).filter(k=>definitions[k].lab===state.lab)])]
 let subset=obj=>Object.fromEntries(keys.filter(k=>Object.hasOwn(obj,k)).map(k=>[k,obj[k]]))
 return copyData({keys,p:subset(state.p),locks:subset(state.locks),ranges:subset(state.ranges),matrix:state.lab==='matrix'?state.matrix:null,seed:state.seed,journey})
}
function stackLab(){return historyByLab[state.lab]??={past:[],future:[]}}
function checkpoint(){
 const h=stackLab()
 h.past.push(snapshotLab());if(h.past.length>75)h.past.shift()
 h.future=[];priorResults=results;trail=Object.fromEntries(plots.map(p=>[p.key,p.series]))
}
function rewind(s){
 if(!s)return toast('No earlier state for this model')
 for(let key of ['p','locks','ranges']){
  for(let k of new Set([...active,...s.keys]))delete state[key][k]
  Object.assign(state[key],copyData(s[key]))
 }
 if(state.lab==='matrix')state.matrix=copyData(s.matrix)
 state.seed=s.seed;journey=s.journey;changed='Restored configuration';gesture=null;trail={};priorResults=[];stopDemo();if(typeof location!=='undefined'&&journey)changeFragment('#scenario='+journey.id+'&step='+journey.step);render()
}
function historyMove(back){
 let h=stackLab(),from=back?h.past:h.future
 if(!from.length)return toast(back?'Nothing to undo':'Nothing to redo')
 ;(back?h.future:h.past).push(snapshotLab());rewind(from.pop())
}
function validWindow(d,l,h,s){return [l,h,s].every(finite)&&h>l&&s>0&&s<=h-l&&domain(d).parts.some(({lo,hi,left,right,integer})=>(left?l>lo:l>=lo)&&(right?h<hi:h<=hi)&&(!integer||[l,h,s].every(Number.isInteger)))}
function control(key){
 let def=definitions[key],{title,lo,hi,step,unit,choices,field}=def,v=state.p[key],lock=state.locks[key],bad=issues.find(t=>t.k===key)
 let attr=`data-p="${key}" aria-label="${esc(title)}" aria-invalid="${!!bad}" ${lock?'disabled':''}`
 let [l,h,s]=state.ranges[key]||[lo,hi,step]
 let attributes=finite(v)&&!choices&&!field&&(!near(l+Math.round((v-l)/s)*s,v,1e-10)||v<l||v>h)?' · Thumb shows nearest tick':''
 let note=bad?bad.reason:describe(def).meaning
 let bump=(a,ch)=>btn(a+':'+key,ch,'nudge',(a==='more'?'Increase ':'Decrease ')+title).replace('<button ',lock?'<button disabled ':'<button ')
 let ui=field?`<input type="text" ${attr} value="${esc(v)}" maxlength="160">`:choices?`<select ${attr}>${choices.map((t,i)=>`<option value="${i}" ${i===v?'selected':''}>${esc(t)}</option>`).join('')}</select>`:
 `<div class="slider"><input type="range" ${attr} min="${l}" max="${h}" step="${s}" value="${finite(v)?v:l}" style="--pct:${finite(v)&&h>l?clamp((v-l)/(h-l)*100,0,100):0}%">${bump("less","−")}<input type="number" ${attr} step="any" value="${finite(v)?v:''}">${bump("more","+")}</div>`
 return `<div class="param" data-key="${key}"><div class="between"><b>${esc(title)} <small>${unit||''}</small></b>${helpButton(key)}${btn('tune:'+key,lock?'◆':'···','tune','Range, step, lock, reset and randomize')}</div>${ui}
 <small class="controlmeta ${bad?'bad':''}" title="${esc(note)}">${bad?'Review':'✓'} · ${esc(describeDomain(domain(def)))}${field||choices?'':' · Suggested '+lo+'–'+F(hi)}${bad?' · '+esc(bad.reason):attributes}</small></div>`
}
function controls(){
 let demo=currentDemo(),keys=demo?.steps.map(r=>r[0])||[],groups={}
 for(let k of active){
  if(focusGraph&&!relevant(k,focusGraph)&&!issues.length&&displayFocus!=='Two graphs')continue
  let g=keys.includes(k)?'Demonstration':groupOf(k)
  ;(groups[g]??=[]).push(k)
 }
 let bar=`<div class="dock"><div class="between"><b class="docktitle">${esc(titles[state.lab]||topics[state.lab]?.[2]||state.lab)}</b>${btn('pinControls',state.unpinned?'Pin':'Unpin')}${btn('fold','Hide')}</div><div class="row">${btn('undo','Undo')+btn('redo','Redo')+btn('reset','Reset')+btn('random','Shuffle unlocked')}</div>${validate()}</div>`
 let fields=Object.entries(groups).sort(([a],[b])=>+(b==='Demonstration')-+(a==='Demonstration')).map(([name,keys],i)=>details(name,keys.map(control).join('')+btn('group:'+name,'Reset group','link'),experience()==='Research'||i<1||keys.some(k=>issues.some(t=>t.k===k)))).join('')
 return card('',bar+fields+extraControls+row(btn('save','Save preset')+btn('diff','Compare saved')+btn('json','Export JSON'))+details('Advanced settings',`<label>Panel width <input aria-label="Panel width" id="panelSize" type="range" min="284" max="480" step="4" value="${state.width||336}"></label>`+btn('trail','Previous curves · '+(state.trail?'on':'off'))+btn('format','Calculation options')),'controls')+btn('fold','Parameters · '+(issues.length?'Review':'Show'),'reopen primary')
}
function comparison(){
 if(!priorResults.length||!results.length||!editing)return ''
 let rows=results.map(([l,v])=>{
  let prev=priorResults.find(i=>i[0]===l)?.[1]
  if(!finite(prev)||!finite(v)||near(prev,v,1e-10))return
  return [l,F(prev),F(v),F(v-prev),!prev||state.lab==='equity'||/level|utility|index|maximum [UW]|gain|trial U/i.test(l)?'—':pct((v-prev)/abs(prev))]
 }).filter(Boolean)
 let d=definitions[editing]
 return rows.length?details('Updated · '+rows.slice(0,2).map(([k,a,b])=>k+' '+a+' → '+b).join(' · '),table(['Output','Before','Now','Δ','Δ / |old|'],rows)+(d?esc(describe(d).meaning):'')):''
}
function workspaceBar(){
 if(state.page===13)return ''
 return `<div class="workbar">${row(['Learning','Research','Presentation'].map(k=>btn('experience:'+k,k,experience()===k?'primary':'')).join(''))}${row(btn('library','Scenario library')+btn('center','Help Center')+btn('immersive','Fullscreen'))}</div>`
}
const tutorialTags={consumer:'utility maximization budget constraints corner solutions',pair:'marginal rate of substitution MRS',firm:'marginal cost cost minimization',net:'marginal product',firms:'technical substitution',exchange:'Pareto optimality Pareto improvement contract curve',market:'competitive equilibrium',pricing:'marginal cost pricing',mix:'product-mix efficiency RCS RPT',labor:'labor leisure distortion',production:'production Edgeworth box PPF'}
function intro(){
 let d=currentDemo(),t=topics[state.lab],start=demonstrations.find(s=>s.lab===state.lab)
 if(d)return demoPanel(d)
 return !t||state.page===13||experience()==='Presentation'?'':`<div class="intro"><b>${t[2]}</b> ${t[3]} ${start?btn('demo:'+start.id,'Start Tutorial','link'):''}</div>`
}
function demoPanel(d){
 let i=journey.step,n=d.steps.length,next=d.steps[i],step=d.steps[i-1],s=next||step,def=definitions[s[0]],expected=guideData().expected[d.id]
 let metadata=guideData().catalog?.[d.id]
 let line=j=>expected?.[j]?.map(([k,v])=>k+' '+F(v,4)).join(' · ')||''
 return card('',`<div class="overline">${d.id} · Presenter ${d.owner} · ${i}/${n} · p. ${d.page}</div><b>${d.title}</b> · ${d.objective}
 <p>${step?step[2]:'Starting allocation · inspect the graph and current results.'}</p>
 ${next?'Next · '+esc(def?.title||s[0])+' '+esc(metadata?.inputs?.[i]?.[s[0]]??state.p[s[0]])+' → '+esc(def?.choices?.[next[1]]??next[1])+' '+(def?.unit||''):'Complete · '+d.conclusion}
 ${row(btn('prevDemo','Previous Step')+btn('nextDemo',next?'Apply Step':'Repeat Step','primary')+btn('nextDemo','Next Step')+btn('auto',autoDemo?'Pause':'Play Demonstration')+btn('reason',showReason?'Hide Explanation':'Show Explanation'))}
 ${showReason?'<p>Prerequisites · '+eqNames(d.eq)+' · '+topics[d.lab][2]+'</p><p>'+s[2]+' '+esc(def?describe(def).meaning:d.objective)+'</p><p>Expected after action · '+esc(line(min(i+1,n)))+'</p>Check units before interpreting a change. '+d.conclusion:''}
 ${details('Tutorial controls and expected values',row(btn('repeatDemo','Repeat Step')+btn('firstDemo','Reset Demonstration')+btn('firstDemo','Return to Initial State')+btn('copyDemo','Copy Demonstration Link')+btn('json','Export JSON'))+'At step '+i+' · '+esc(line(i))+details('Model, assumptions and initial inputs',esc(d.objective)+' '+esc(parameterAssumptions(s[0]))+'<br>'+esc(metadata?Object.entries(metadata.inputs[0]).map(([k,v])=>k+'='+F(v)).join(' · '):''))+'<br>Initial values are fixed. Replay restores the script, including any manually changed settings.')}
 ${btn('leaveDemo','Exit Tutorial','link')}`,'demo')
}
function changeFragment(hash){
 if(typeof location==='undefined')return
 try{history.replaceState(null,'',location.href.split('#')[0]+hash)}catch{toast('File history is unavailable. Use Copy Demonstration Link.')}
}
function stopDemo(){clearInterval(autoDemo);autoDemo=0}
function playStep(id,i=0,replay=false){
 let d=demoById(id)
 if(!d)return false
 if(!replay||i>=d.steps.length)stopDemo()
 i=Number.isInteger(+i)?clamp(+i,0,d.steps.length):0
 if(!i&&!replay)showReason=false
 if(!journey)beforeFocus=0
 loadingDemo=true
 let same=journey?.id===id
 if(same)checkpoint()
 else{historyByLab[d.lab]={past:[],future:[]};priorResults=[];trail={}}
 let staged={...d.start}
 for(let [k,v] of d.steps.slice(0,i))staged[k]=v
 state.p={...state.p};
 for(let k of Object.keys(state.p))if(definitions[k]?.lab===d.lab||guideData().params.some(p=>p.lab===d.lab&&p.key===k)){delete state.p[k];delete state.locks[k];delete state.ranges[k]}
 Object.assign(state.p,staged);state.frac=false;state.format=0;state.precision=5;state.level=1;state.fold=false;state.unpinned=false;state.trail=false;views={}
 delete state.beforeCorner
 journey={id,step:i};focusGraph=figures[d.lab][d.chart];displayFocus='Parameters';editing=d.steps[i-1]?.[0]||''
 if(typeof location!=='undefined'&&!routing)changeFragment('#scenario='+id+'&step='+i)
 try{jump(d.lab)}finally{loadingDemo=false}
 if(i===d.steps.length)stopDemo()
 return true
}
let routing=false
function routeHash(hash){
 routing=true
 try{return resolveHash(hash)}finally{routing=false}
}
function resolveHash(hash){
 const r=new URLSearchParams(hash.replace(/^#/,''))
 if(r.has('scenario'))return playStep(r.get('scenario'),+r.get('step'))
 let n=+r.get('equation')?.replace(/^7-/,'')
 if(Number.isInteger(n)&&n>=1&&n<=14){equation(n);return true}
 if(r.has('scene')){go(13);sceneJump(clamp(+r.get('scene')-1,0,scenes.length-1));return true}
 let lab=r.get('model'),g=r.get('graph')
 if(g)lab=Object.keys(figures).find(l=>figures[l].includes(g))
 if(lab&&Object.hasOwn(labs,lab)){
  jump(lab)
  if(g){
   if(!plots.some(p=>p.gid===g)){
    if(issues.length)return true
    if((lab==='firm'||lab==='net')&&state.p.ttype===5){toast('Custom technology has no complete cost schedule. Choose a built-in technology first.');return true}
   }
   if(!plots.some(p=>p.gid===g))return false
   focusGraph=g;displayFocus='Parameters';render()
  }
  return true
 }
 return false
}
function workspaceKey(e){
 if($('#dialog').open)return false
 if(e.key==='Escape'&&!$('#guide').hidden){$('#guide').hidden=true;return true}
 if(e.target.closest?.('input,textarea,select,[contenteditable]'))return false
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();historyMove(!e.shiftKey);return true}
 if(journey&&['ArrowLeft','ArrowRight','r','Escape',' '].includes(e.key)&&!(e.key===' '&&e.target.closest?.('button'))){
  e.preventDefault();extension(({ArrowLeft:'prevDemo',ArrowRight:'nextDemo',r:'firstDemo',Escape:'leaveDemo',' ':'auto'})[e.key]);return true
 }
 if(focusGraph&&e.key==='Escape'){extension('unfocus');return true}
 return false
}
function locate(k){
 state.fold=false;document.body.classList.remove('folded');document.body.classList.add('drawer')
 let t=document.querySelector('[data-p="'+k+'"]:not([type=range])')
 if(!t)return
 let det=t.closest('details');if(det)det.open=true
 t.scrollIntoView({block:'center'});t.focus({preventScroll:true})
}
function extension(a,el){
 let [cmd,k]=a.split(':'),d=currentDemo(),i=journey?.step||0
 switch(cmd){
 case 'more':case 'less':{
  if(state.locks[k]||!finite(state.p[k]))return true
  let d=definitions[k],increment=state.ranges[k]?.[2]??d.step
  let proposed=+(state.p[k]+(cmd==='more'?increment:-increment)).toPrecision(14)
  checkpoint();editing=k;changed=d.title+' · '+state.p[k]+' → '+proposed;state.p[k]=proposed
  render(true);return true
 }
 case 'experience':state.experience=k;state.fold=false;break
 case 'json':download((journey?.id||state.lab)+'.json',JSON.stringify(snapshot(),null,2),'application/json');return true
 case 'undo':case 'redo':historyMove(cmd==='undo');return true
 case 'lastValid':{let s=lastGood[state.lab];if(s){checkpoint();rewind(s)}else toast('No valid history yet. Try Reset.');return true}
 case 'fixCell':{let [m,i,j]=$('.matrixMessage').dataset.cellkey.split(',');checkpoint();state.matrix[m][i][j]=0;break}
 case 'fix':{let t=issues.find(x=>x.k===k);if(t&&t.fix!==undefined&&!state.locks[k]){checkpoint();state.p[k]=t.fix}break}
 case 'constraint':case 'locate':locate(k);if(cmd==='constraint')openGuide(k);return true
 case 'pinControls':state.unpinned=!state.unpinned;break
 case 'fold':if(window.innerWidth<=820){document.body.classList.toggle('drawer');return true}state.fold=!state.fold;break
 case 'trail':state.trail=!state.trail;break
 case 'group':checkpoint();for(let key of active)if(el.closest('details').querySelector('[data-key="'+key+'"]')&&!state.locks[key]){delete state.p[key];delete state.ranges[key]}break
 case 'diff':{
 let saves=state.saves.filter(s=>s.lab===state.lab)
 modal('Saved configurations',saves.length?saves.map((s,i)=>details('Preset '+(i+1)+' · seed '+s.seed,table(['Parameter','Saved','Now','Change'],active.map(k=>[esc(definitions[k].title),esc(s.p[k]??'—'),esc(state.p[k]),finite(s.p[k])&&finite(state.p[k])&&!definitions[k].choices?F(state.p[k]-s.p[k]):'—'])),i===saves.length-1)).join(''):'Use Save preset to capture this model first.');return true}
 case 'immersive':fullscreen();return true
 case 'focusGraph':if(!focusGraph){beforeFocus=window.scrollY;state.wasFolded=!!state.fold;}focusGraph=plots[+k].gid;displayFocus='Parameters';state.fold=false;render();window.scrollTo(0,0);return true
 case 'unfocus':focusGraph=null;state.fold=!!state.wasFolded;render();window.scrollTo(0,beforeFocus);return true
 case 'viewGraph':displayFocus=k;break
 case 'reason':showReason=!showReason;break
 case 'library':{
  modal('Presentation Scenario Library','<input type="search" id="findDemo" placeholder="ID, topic or equation" aria-label="Filter demonstrations"><p>Start from a fixed calibration. The script replaces inputs in its model. Save a preset first to preserve an experiment.</p><div id="demoList"></div>')
  let filter=$('#findDemo')
  filter.oninput=()=>$('#demoList').innerHTML=demonstrations.filter(s=>[s.id,s.title,s.objective,s.lab,eqNames(s.eq),s.page,...s.steps.flat(),tutorialTags[s.lab]||''].join(' ').toLowerCase().includes(filter.value.toLowerCase())).map(s=>btn('demo:'+s.id,s.id+' · '+s.title+' · P'+s.owner,'link')+'<small>p. '+s.page+' · '+eqNames(s.eq)+' · '+s.duration+' s</small>').join('')
  filter.oninput();filter.focus();return true
 }
 case 'demo':return playStep(k)
 case 'repeatDemo':case 'prevDemo':case 'nextDemo':case 'firstDemo':return playStep(d.id,cmd==='firstDemo'?0:cmd==='prevDemo'?i-1:cmd==='nextDemo'?i+1:i)
 case 'auto':
  if(autoDemo)stopDemo()
  else{
   if(i===d.steps.length)playStep(d.id)
   autoDemo=setInterval(()=>playStep(d.id,journey.step+1,true),5500)
  }break
 case 'leaveDemo':stopDemo();journey=null;focusGraph=null;if(typeof location!=='undefined')changeFragment('#model='+state.lab);break
 case 'copyDemo':{
 let path='index.html#scenario='+d.id+'&step='+i
 navigator.clipboard?.writeText(path).then(()=>toast('Relative link copied')).catch(()=>modal('Relative link',path))||modal('Relative link',path);return true}
 case 'center':helpCenter();return true
 case 'help':openGuide(k,el);return true
 case 'guideClose':guideKey=null;$('#guide').hidden=true;return true
 case 'keep':state.pinnedHelp=!state.pinnedHelp;el.textContent=state.pinnedHelp?'Unpin':'Pin';return true
 default:return false
 }
 render();return true
}
const actionHelp={
 'Focus mode':'Enlarge this figure and choose Parameters, Calculations, Interpretation or Validation. Data stay in the model. Exit focus to recover the earlier position.',
 'Toggle grid':'Remove or restore the reference grid. Keep it visible to read approximate coordinates.',
 'Zoom in':'Shrink both coordinate intervals around their midpoints. A clipped optimum may still be feasible.',
 'Zoom out':'Expand both intervals to inspect distant intercepts. Drag empty plot space to pan.',
 'Reset view':'Restore the original axes and grid. This leaves all prices and allocations in place.',
 'Export or edit bounds':'Save the visible diagram or enter increasing X and Y limits. A narrow window can hide an optimum.',
 'Shuffle unlocked':'Draw values using the next seed and the active educational ranges. Lock a parameter first to hold it fixed. Scripted examples use fixed settings.',
 'Save preset':'Capture inputs and locks for later comparison. Use JSON for transfer between computers.',
 'Reset':'Restore the active model defaults. Use Reset Demonstration for scripted values.',
 'Panel width':'Change the width of the dock in pixels. On narrow screens the dock opens over the workspace.',
 'Minimum':'Left endpoint of the slider window. Choose a feasible value strictly below Maximum.',
 'Maximum':'Right endpoint of the slider window. Use numeric entry for a valid value beyond this recommendation.',
 'Step':'Spacing between slider values. Use a positive number no larger than the span.',
 'Apply Step':'Replay the cumulative scripted settings up to the next change. This replaces any exploratory edits.',
 'Compare saved':'Show the difference between current inputs and stored configurations for this model.',
 'Seed':'An integer identifies the pseudorandom stream. Use the same mode and seed to reproduce a generated economy.',
 'Transparent':'Omit the background rectangle in the exported figure. Check text contrast on the destination slide.'
}
function hintText(k,el){
 if(Object.hasOwn(definitions,k))return describe(definitions[k]).meaning
 if(/^check\d+$/.test(k)){let s=statusList[+k.slice(5)];return s[0]+' · '+(s[2]||'Condition met in this configuration.')+' Review the inputs and residuals under Validation.'}
 if(/^graph\d+$/.test(k)){let p=plots[+k.slice(5)];return p.title+' · '+[p.xlabel,p.ylabel,p.sub,topics[state.lab]?.[3]].filter(Boolean).join(' · ')}
 if(k.startsWith('equation')&&node(+k.slice(8))){let n=node(+k.slice(8));return n.modern+' · '+n.meaning+' '+n.vars+' '+n.assume+' p. '+n.page}
 let title=el?.dataset.label||k
 if(title.startsWith('Previous curves'))return 'Trace the preceding curves with faint dashes on the current axes. Compare one intervention at a time. This overlay applies to line series.'
 if(title.startsWith('Reset group'))return extraHelp['Reset group']
 if(title.startsWith('Apply Suggested Fix'))return 'Replace only the selected entry with the suggested value. Recheck the other constraints because a second edit may be necessary.'
 if(k==='cell')return title+' is one finite real coefficient. Changing it recomputes products and, for square A, the determinant and inverse where defined. Dependent rows can destroy uniqueness.'
 return extraHelp[title]||actionHelp[title]||title+' · '+(topics[state.lab]?.[3]||'Use this command in the current workspace.')+' Check the selected values and the resulting display before drawing a conclusion.'
}
function openGuide(k,el){
 let text=hintText(k,el),t=topics[state.lab],body=definitions[k]?paramHelp(k):'<h3>'+esc(el?.dataset.label||'Guide')+'</h3><p>'+esc(text)+'</p>'+details('In this model',esc(t?.[2]||'Laboratory settings')+' '+esc(t?.[3]||'')+' '+eqNames(t?.[1])+' · '+(t?'p. '+t[0]:'Supplement')+'<p>Example · '+esc(results.slice(0,3).map(([l,v])=>l+' '+F(v)).join(' · ')||'Open a model to see calculated values.')+'</p>',true)
 if($('#dialog').open){
  let h=$('#dialog .guideInline');if(!h){h=document.createElement('section');h.className='guideInline';$('#dialog').prepend(h)}
  h.innerHTML=body;h.scrollIntoView();return
 }
 guideKey=definitions[k]?k:null
 let g=$('#guide');g.innerHTML=row(btn('guideClose','Close')+btn('keep',state.pinnedHelp?'Unpin':'Pin')+btn('center','Help Center'))+body;g.hidden=false;g.scrollTop=0
}
function helpCenter(){
 modal('Help Center','<input id="helpQuery" aria-label="Search Help Center" placeholder="Search symbols, graphs, controls or equations"><section id="helpMatches"></section>')
 let items=[...Object.entries({...actionHelp,...extraHelp}),...guideData().params.map(p=>[p.key+' · '+p.title+' · '+p.lab,p.meaning+' Domain '+p.domain+' · '+p.restriction+' · '+p.graphs.join(', ')+' · '+p.eq+' · p. '+p.page]),...atlas.map(n=>[name(n),n.modern+' '+n.vars+' '+n.meaning+' '+n.assume+' '+n.proof]),...demonstrations.map(d=>[d.id+' '+d.title,d.objective+' '+d.conclusion])]
 let q=$('#helpQuery');q.oninput=()=>$('#helpMatches').innerHTML=items.filter(a=>a.join(' ').toLowerCase().includes(q.value.toLowerCase())).map(([l,s])=>details(esc(l),esc(s))).join('');q.oninput();q.focus()
}
function addHelp(root){
 for(let el of root.querySelectorAll('button:not(.question),input:not([data-p]),select:not([data-p]),textarea,math,.math')){
  if(el.dataset.annotated||el.closest('.tabs,.validation,.title,.param,.showbar')||el.matches('[data-act^="viewGraph:"],[data-act^="experience:"],[data-act="undo"],[data-act="redo"],[data-act="fold"],[data-act="pinControls"],[data-act="reset"],[data-act="library"],[data-act="center"],[data-act="immersive"],[data-act="prevDemo"],[data-act="nextDemo"],[data-act="auto"],[data-act="reason"],[data-act="leaveDemo"]')||el.matches('[data-act^="demo:"],[data-act^="page:"],[data-act^="lab:"],[data-act="close"]'))continue
  let name=el.title||el.getAttribute('aria-label')||el.textContent.trim()||el.closest('label')?.textContent.trim()||el.id
  let k=el.dataset.cell?'cell':el.matches('math,.math')&&state.eq?'equation'+state.eq:el.dataset.act?.startsWith('eq:')?'equation'+el.dataset.act.slice(3):'option'
  let b=document.createElement('button');b.type='button';b.className='question';b.dataset.act='help:'+k;b.dataset.label=name;b.textContent='?';b.setAttribute('aria-label','Help · '+name)
  el.dataset.annotated='1';(el.closest('label')||el.closest('.display')||el).after(b)
 }
}
function decorate(scroll){
 let body=document.body,side=$('.side'),d=currentDemo()
 body.dataset.experience=experience();body.classList.toggle('unpinned',!!state.unpinned)
 body.classList.toggle('folded',!!state.fold);body.style.setProperty('--dock',clamp(+state.width||336,284,480)+'px')
 if(side)side.scrollTop=scroll
 if(state.pinnedHelp&&guideKey&&active.includes(guideKey)&&!$('#guide').hidden&&!$('#dialog').open){
  let y=$('#guide').scrollTop;openGuide(guideKey);$('#guide').scrollTop=y
 }
 let graph=plots.find(p=>p.gid===focusGraph)
 if(!graph&&focusGraph&&!issues.length)focusGraph=null
 body.classList.toggle('focused',!!graph)
 body.dataset.view=graph?displayFocus:''
 if(graph){
  let a=$('article'),other=plots.filter(p=>p!==graph)
  let modes=['Graph only','Parameters','Calculations','Interpretation','Validation',...(other.length?['Two graphs']:[])]
  if(!modes.includes(displayFocus))displayFocus='Parameters'
  for(let plot of $$('[data-graph]'))plot.classList.toggle('chosen',plot.dataset.graph===focusGraph||displayFocus==='Two graphs'&&plot.dataset.graph===(other[secondPlot]||other[0]).gid)
  let choices=displayFocus==='Two graphs'?'<select id="secondPlot" aria-label="Second graph">'+other.map((p,i)=>'<option value="'+i+'" '+(i===secondPlot?'selected':'')+'>'+esc(p.title)+'</option>').join('')+'</select>':''
  a.insertAdjacentHTML('afterbegin','<div class="focusbar">'+row(btn('unfocus','Exit focus')+modes.map(m=>btn('viewGraph:'+m,m,m===displayFocus?'primary':'')).join('')+choices+btn('immersive','Fullscreen'))+'</div>')
  if(displayFocus==='Validation'&&$('.validation'))$('.validation').open=true
  if(displayFocus==='Graph only')a.querySelector('.demo')?.classList.add('hidden')
  if(displayFocus==='Calculations'&&!$('.proof')&&topics[state.lab]?.[1])a.insertAdjacentHTML('beforeend',card('Related conditions',topics[state.lab][1].split(' ').map(i=>eqLink(i)+' '+esc(node(i).modern)).join('<br>'),'proof'))
  if(displayFocus==='Interpretation'&&!$('.insight'))a.insertAdjacentHTML('beforeend',insight(graph.sub||graph.title,topics[state.lab]?.[3]||graph.title))
  if(displayFocus==='Parameters'&&d&&a.querySelector('.demo'))a.querySelector('.demo').insertAdjacentHTML('beforeend','<div class="running">'+results.slice(0,7).map(([k,v])=>esc(k)+' <b>'+esc(F(v,4))+'</b>').join(' · ')+'</div>')
 }
 if(experience()==='Research')for(let t of $$('.proof details,.calc details,.controls details:not(.validation)'))t.open=true
 if(d&&$('.demo')){
  let k=(d.steps[journey.step]||d.steps.at(-1))[0],el=$('[data-key="'+k+'"]')
  if(el){el.classList.add('accented');el.closest('details').open=true}
 }
 addHelp($('#main'))
 if($('.validation'))$('.validation').ontoggle=e=>state.validateOpen=e.target.open&&!issues.length
}
if(typeof location!=='undefined'){
 window.addEventListener('hashchange',()=>routeHash(location.hash))
 let hideTimer
 function hover(e){
  let icon=e.target.closest('.question'),k=e.target.closest('[data-key]')?.dataset.key,pop=$('#hint')
  if(!pop)return
  if(icon||e.target===pop)clearTimeout(hideTimer)
  if(icon){
   let r=icon.getBoundingClientRect()
   pop.textContent=hintText(icon.dataset.act.slice(5),icon);(icon.closest('dialog')||document.body).append(pop);pop.hidden=false
   pop.style.left=clamp(r.left-70,6,innerWidth-pop.offsetWidth-8)+'px';pop.style.top=clamp(r.bottom+2,6,innerHeight-pop.offsetHeight-8)+'px'
  }
  for(let q of $$('.affected'))q.classList.remove('affected')
  if(k){
   for(let q of $$('[data-graph],.proof,.calc,.validation'))if(!q.dataset.graph||relevant(k,q.dataset.graph))q.classList.add('affected')
   let list=affectedOutputs(k)
   for(let q of $$('.stats>div,.readings>div'))if(list.includes(q.querySelector('small')?.textContent))q.classList.add('affected')
  }
 }
 for(let type of ['mouseover','focusin'])document.addEventListener(type,hover)
 for(let type of ['mouseout','focusout'])document.addEventListener(type,e=>{if(e.target.closest('.question,#hint'))hideTimer=setTimeout(()=>{if($('#hint'))$('#hint').hidden=true},220)})
 document.addEventListener('pointerdown',e=>{if(!state.pinnedHelp&&!e.target.closest('#guide,.question'))$('#guide').hidden=true})
 document.addEventListener('change',e=>{if(e.target.id==='secondPlot'){secondPlot=+e.target.value;render()}})
 document.addEventListener('input',e=>{
  let t=e.target
  if(t.id==='seed'){
   t.setCustomValidity(Number.isSafeInteger(t.valueAsNumber)?'':'Use a whole-number seed to replay a scenario.');t.reportValidity()
  }
  if(/^bound[0-3]$/.test(t.id)){
   let [a,b,c,d]=range(4,i=>$('#bound'+i).valueAsNumber),ok=a<b&&c<d,bn=$('[data-act="bounds"]')
   bn.disabled=!ok;bn.textContent=ok?'Apply':'Each lower bound must be smaller'
  }
  if(t.id==='panelSize'){state.width=+t.value;document.body.style.setProperty('--dock',state.width+'px');persist()}
  if(/^rg\d$/.test(t.id)){
   let b=$('[data-act^="range:"]'),d=definitions[b.dataset.act.split(':')[1]],ok=validWindow(d,...range(3,i=>$('#rg'+i).valueAsNumber))
   b.disabled=!ok;b.textContent=ok?'Apply range':'Check order, domain and positive step'
  }
  if(t.dataset.cell){
   if(!finite(t.valueAsNumber)){
    t.setCustomValidity('Enter a finite real coefficient.');t.reportValidity()
    $('.validation summary').textContent='Incomplete cell · previous valid result'
    let h=$('.matrixMessage')
    if(!h){h=document.createElement('div');h.className='matrixMessage problem';$('article').prepend(h)}
    h.innerHTML=esc(t.getAttribute('aria-label'))+' requires a finite real value. Results below use the previous valid matrix. '+btn('lastValid','Restore Previous Valid State')+btn('fixCell','Apply Suggested Fix · 0')
    h.dataset.cellkey=t.dataset.cell;return
   }
   t.setCustomValidity('');let [k,i,j]=t.dataset.cell.split(',')
   if(gesture!==t.dataset.cell)checkpoint();gesture=t.dataset.cell
   let editor=t.closest('.card')
   state.matrix[k][i][j]=t.valueAsNumber
   render(true)
   let replacement=$('[data-cell="'+t.dataset.cell+'"]')?.closest('.card')
   if(editor&&replacement){replacement.replaceWith(editor);t.focus({preventScroll:true});gesture=t.dataset.cell}
  }
 })
 document.addEventListener('focusout',e=>{if(e.target.dataset.p||e.target.dataset.cell)gesture=null})
}

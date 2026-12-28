// Run from the project root using the local Playwright and browser in launch.cjs.
const launch=require('./launch.cjs')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const fs=require('node:fs'),path=require('node:path')
const book=JSON.parse(fs.readFileSync('tools/capture.json','utf8'))
;(async()=>{
 const b=await launch()
 try{
  const c=await b.newContext({offline:true,acceptDownloads:true})
  const p=await c.newPage(),errors=[]
  p.setDefaultTimeout(5000)
  p.on('pageerror',e=>errors.push(String(e)))
  p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())})
  const base=pathToFileURL(path.resolve('index.html')).href
  const visit=async h=>{await p.goto(base+'#'+h);await p.waitForTimeout(125)}
  const click=a=>p.locator('[data-act="'+a+'"]:visible').first().click()
  const number=k=>p.locator('[data-p="'+k+'"][type=number]')
  for(const [width,height] of [[1920,1080],[1600,900],[1366,768],[1280,720]]){
   await p.setViewportSize({width,height})
   await visit('model=firm'); await click('experience:Research')
   const plot=p.locator('[data-graph=cost-schedules] .chart')
   await plot.evaluate(t=>t.scrollIntoView({block:'center'}))
   const before=await plot.innerHTML()
   const y=await p.evaluate(()=>scrollY)
   const side=p.locator('.side')
   assert((await side.boundingBox()).y<=12)
   await side.evaluate(el=>el.scrollTop=100)
   assert(await side.evaluate(el=>el.scrollTop)>0)
   assert.equal(await p.evaluate(()=>scrollY),y)
   await number('w').fill('4')
   assert(await plot.innerHTML()!==before)
   await number('w').blur();await p.keyboard.press('Control+z')
   assert.equal(await number('w').inputValue(),'2')
   await p.keyboard.press('Control+Shift+z')
   assert.equal(await number('w').inputValue(),'4')
   assert(await plot.evaluate(el=>el.getBoundingClientRect().top<innerHeight&&el.getBoundingClientRect().bottom>0))
   await click('help:w');assert(await p.locator('#guide').isVisible())
   await click('keep');await click('guideClose')
   await click('focusGraph:2')
   assert.equal(await p.locator('.plot:visible').count(),1)
   await click('viewGraph:Two graphs')
   assert.equal(await p.locator('.plot:visible').count(),2)
   await click('unfocus')
   for(let m of ['Learning','Presentation','Research']){await click('experience:'+m);assert.equal(await number('w').inputValue(),'4')}
   assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth+2))
   await p.screenshot({path:'tests/output/third-'+width+'.png'})
   await click('reset')
   await visit('model=resources')
   await number('resA').fill('85')
   assert.equal(await p.locator('.chart').count(),0)
   await click('fix:resA');assert.equal(await number('resA').inputValue(),'70')
   await visit('scenario=WEL-EDGE-003&step=2')
   await p.locator('.demo').waitFor()
   await p.screenshot({path:'tests/output/trade-'+width+'.png'})
   await p.reload();assert.equal(await number('ex').inputValue(),'50')
   await p.keyboard.press('ArrowLeft');assert.equal(await number('ey').inputValue(),'80')
   await p.keyboard.press('r');assert.equal(await number('ex').inputValue(),'20')
   await click('leaveDemo')
  }
  for(const d of book.demos){
   for(const [i,s] of d.list.entries()){
    await visit('scenario='+d.id+'&step='+i)
    await p.locator('[data-graph="'+s.plot.gid+'"]:visible').waitFor()
    if(i<d.steps.length)assert(await number(d.steps[i][0]).isVisible())
    assert.equal(await p.locator('.problem').count(),0)
   }
  }
  assert.deepEqual(errors,[])
  console.log('Offline viewport, control and script checks passed')
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1})

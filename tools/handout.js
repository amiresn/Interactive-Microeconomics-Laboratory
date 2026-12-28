// Render a script-free companion from the same numerical models and SVG paths.
state.p={};state.step=4;state.page=13;state.precision=5
function sheet(i){
 state.scene=i;setScene();state.step=4;render()
 const html=$('#main').innerHTML
 const [owner,title,lab,notes,eq]=scenes[i]
 const picture=html.match(/<div class="legend">[\s\S]*?<\/svg>/)?.[0]||''
 const points=[...html.matchAll(/<li>(.*?)<\/li>/g)].map(m=>m[1])
 const result=results.slice(0,4).map(([k,v])=>'<div><small>'+esc(k)+'</small><b>'+esc(F(v))+'</b></div>').join('')
 const selected=points.length>4?[points[0],...points.slice(-3)]:points
 const caption=html.match(/<div class="insight"><b>.*?<\/b><div>(.*?)<\/div>/)?.[1]||''
 const n=node(eq)
 return ('<section><header>INTERACTIVE MICROECONOMICS LABORATORY &nbsp; / &nbsp; PRESENTER '+owner+'<b>'+String(i+1).padStart(2,'0')+' / '+scenes.length+'</b></header><h1>'+title+'</h1><p>'+notes+'</p><div class="body"><article>'+picture+'<div class="results">'+result+'</div></article><aside>'+(eq?'<h3>Equation (7-'+eq+') · p. '+n.page+'</h3>'+typeset(n):'<h3>Demonstration</h3>')+'<ol>'+selected.map(s=>'<li>'+s+'</li>').join('')+'</ol><div class="caption">'+caption+'</div></aside></div><footer>Henderson &amp; Quandt · Microeconomic Theory · Chapter 7, pp. 201–208 · Illustrative calibrations</footer></section>').replaceAll(/crop(\d+)/g,'slide'+i+'crop$1')
}
const css=`@page{size:A4 landscape;margin:0}*{box-sizing:border-box}body{background:#e8eef5;font:15px/1.45 Arial,sans-serif;color:#142744;margin:0}section{background:white;margin:20px auto;padding:32px 42px;max-width:1180px;break-before:page}header,footer,h3{letter-spacing:1px;color:#245bd5;font-size:13px}header b{float:right}h1{font:36px Georgia,serif;margin:12px 0}p{font-size:17px;margin:12px 0 22px}.body{display:grid;grid-template-columns:55% 43%;gap:2%}.legend{display:flex;flex-wrap:wrap;gap:12px;color:#536783;font-size:12px}.legend i{display:inline-block;width:14px;border-width:2px 0 0;margin:3px 4px}svg{width:100%}.results{display:flex;gap:22px;border-top:1px solid #dfe6f2;padding:12px}.results b{display:block;color:#235bd7}.display{font-size:19px;text-align:center;padding:7px}.display small{display:block;margin:7px}li{margin:8px 0}aside{border-left:1px solid #dfe6f2;padding:0 10px 0 18px;font-size:14px}h3{margin:0 0 8px}footer{margin-top:20px;font-size:11px;color:#516882}.caption{background:#eef4ff;padding:11px;border-radius:10px}.caption:empty{display:none}@media print{body{background:white}section{margin:0;max-width:none;padding:9mm;font-size:14px}section:first-child{break-before:auto}.body{grid-template-columns:53% 45%}aside{font-size:13px}}@media screen and (max-width:860px){.body{display:block}}`
const slides=scenes.map((_,i)=>sheet(i)).join('')
assert.equal((slides.match(/<section>/g)||[]).length,20)
assert.equal((slides.match(/<svg/g)||[]).length,20)
assert.ok(!/NaN|undefined[<"]|<script/.test(slides))
fs.writeFileSync('docs/Presentation.html','<!doctype html><html lang="en"><meta charset="utf-8"><title>Welfare Economics · Presentation handout</title><style>'+css+'</style><body>'+slides+'</body></html>')

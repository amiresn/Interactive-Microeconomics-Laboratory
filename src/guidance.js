const textGuide={
 I:'Money available for purchases. The constraint pₓx+pᵧy≤I shifts parallel to itself. For Cobb–Douglas each demand is proportional to I.',
 I2:'Income of the second household. Its budget alone moves parallel to itself, with common prices unchanged.',
 px:'Money per X. The intercept I/pₓ falls as pₓ rises and rises when pₓ falls. The budget rotates about I/pᵧ. Demand also depends on preferences.',
 py:'Money per Y. Raising this price lowers the vertical intercept and flattens the budget. A reduction does the reverse.',
 px2:'Counterfactual X price. Compensation equals the old X quantity times the price change. Compare demand at compensated and original income.',
 wage:'Earnings per paid hour and the opportunity cost of leisure. A higher wage steepens the budget, a lower one flattens it. Income and substitution effects can oppose each other.',
 other:'Income independent of hours. Each extra dollar raises affordable consumption by 1/p at every leisure level. A reduction shifts it down.',
 pc:'Consumption price. Increasing it lowers purchasing power and the real wage. Decreasing it raises both.',
 time:'Hours available for work and leisure. A larger endowment increases full income by w per hour. A smaller one tightens the time limit.',
 Q:'Minimum output required. Raising Q weakly increases minimum expenditure for nested feasible sets. Lowering it relaxes the requirement. Q is not the profit-maximizing scale.',
 w:'Labor cost per hour. A higher wage makes labor relatively expensive and weakly raises conditional cost. A lower wage reverses the cost effect.',
 rent:'Rental price per unit of capital. Raising rent increases relative capital cost. A reduction weakly lowers the minimized bill.',
 fc:'Sunk overhead. One more dollar adds one dollar to total cost, one less subtracts it. Marginal cost is unchanged.',
 out:'Offered unit revenue. Raising it improves the return to each scale. With constant returns a price above unit cost makes unrestricted profit unbounded.',
 r:'Payment per unit of the common factor. Raising it increases both marginal costs proportionally at fixed productivity. Lowering it reverses that effect.',
 mp:'Additional j per factor hour. MCⱼ=r/MPⱼ falls as productivity rises and rises as it falls. At fixed κ the real wage moves with MP.',
 mpb:'Additional k per hour. Raising it lowers MCₖ and raises the k forgone per extra j. Decreasing it reverses both effects.',
 pj:'Revenue per j. At fixed productivity a price rise increases value product. Below cost, a constant-returns activity shuts down.',
 pk:'Revenue per k. At fixed MP a higher price raises the return per input. Lower prices reduce that return.',
 k:'Common multiplier κ on marginal costs. Higher κ moves both output prices up the ray and reduces r/p. Lower κ does the reverse. The j/k price ratio cancels κ.',
 T:'Hours in the period. More hours permit more labor at fixed leisure. At least one hour is needed for this finite comparison.',
 leisure:'Hours retained. One more hour reduces work by one and consumption by r/p. One less hour releases MP units of output.',
 V:'Exogenous money income. A one-dollar increase lifts the consumption budget by 1/p units. A decrease shifts it down.',
 rcs:'Units of k required per j given up. More compensation shrinks net gains. Less compensation expands them. This is the negative of the indifference slope.',
 rpt:'Units of k produced per j surrendered. More productive conversion raises surplus. Lower productivity reduces it.',
 units:'Quantity of j surrendered from the initial ten. The net change scales with RPT−RCS and reverses with its sign.',
 share:'Units going to I. At fixed waste the residual for II falls one-for-one as this rises. Moving back transfers units to II.',
 waste:'Unused stock. Reducing waste gives those units to II at fixed I. More waste lowers II’s level.',
 ethic:'Weight on I in θU₁+(1−θ)U₂. Increasing it favors I and reducing it favors II. It is an ethical choice, independent of feasibility.',
 ma:'Demand at a zero money price. More shifts demand right and less shifts it left. With positively sloped supply the clearing price follows.',
 mb:'Units of demand lost per dollar. Larger b lowers demand at each positive price and smaller b raises it.',
 mc0:'Per-firm supply intercept. An increase shifts supply outward, lowering the interior clearing price. A decrease shifts it inward.',
 md:'Extra supply per dollar per firm. Larger d expands supply at positive prices. Smaller d contracts it.',
 mn:'Count of identical price takers. Entry expands aggregate supply when active and exit reduces it.',
 mt:'Price used to evaluate excess demand. Above clearing supply exceeds demand. Below clearing demand exceeds supply.',
 mm:'Unit cost under constant marginal cost. Higher cost contracts both output choices. Lower cost expands them.',
 slope:'Coefficient in the displayed function. For a(x−b)² a positive sign gives a minimum, a negative sign a maximum and zero a tie over the domain.',
 arg:'Horizontal evaluation coordinate. A move to the right increases x. The tangent direction depends on the derivative at this point.',
 bend:'Shape parameter. The quadratic vertex moves right as b rises and left as b falls. In other families it controls the intercept, power or growth scale.',
 angle:'Rotation of the projected grid. Increasing or decreasing it turns the viewpoint without changing any economic quantity.',
 tilt:'Elevation of the viewing direction. Larger angles look farther down onto the grid. This affects perspective only.',
 shift:'Translation of an ordinal index. All levels rise or fall by the same increment. The order and demand are unchanged.',
 affine:'Positive scale on a transformed utility. Increasing or decreasing it changes index gaps without changing the order.',
 ordShare:'Percent of income spent on X at the trial bundle. More X expenditure leaves less for Y and conversely.',
 geShare:'Fraction of time owned by I. Raising it transfers wealth toward I. Total demand is invariant in this identical homothetic example.',
 geL:'Normalized leisure exponent. A higher weight increases leisure and reduces labor. Lower weight shifts spending toward consumption.',
 geTime:'Aggregate hours. More total time increases both leisure and work proportionally under homothetic preferences.',
 geW:'Nominal wage. The zero-profit price moves proportionally so a change of money scale preserves the real wage.',
 geA:'Output per hour. Greater productivity lowers the zero-profit price at fixed wage and raises real consumption. Lower productivity reverses this.',
 resA:'Firm I hours. More hours leave fewer for II or reduce idle capacity. Full use with II fixed can leave only one permissible value.',
 resB:'Hours reserved for II. A higher commitment reduces I’s capacity. A smaller commitment frees exactly the difference.',
 resTotal:'Available labor across firms. More expands capacity. Less can make a fixed commitment impossible.',
 sx:'Good X of household I with 50 of Y. As x rises its MRS falls while II’s rises. The reverse occurs for a decrease.',
 sl:'Labor allocated to I with equal capital. A rise lowers I’s technical rate and raises II’s. Equality occurs at 50.',
 sm:'Compensation for one j. A higher value reduces the net surplus from conversion at a technology rate of 0.5.',
 fp:'Good price multiplying physical productivity. A rise increases both competitive factor payments at fixed supplies. A fall reduces both.',
 fa:'Common productivity multiplier. Higher productivity raises value products and lower productivity reduces them.',
 fn:'Identical producers sharing the fixed stocks. With decreasing returns more firms raise aggregate output and fewer reduce it.',
 fl:'Aggregate labor hours. At fixed capital extra labor lowers its own marginal value and raises that of capital. Less labor reverses this.',
 fk:'Fixed capital stock. Increasing it lowers the rental and raises the wage. Decreasing it does the opposite.',
 ft:'Trial factor payment. A higher payment reduces derived demand, a lower payment raises it at a fixed complementary input.',
 h1:'Own x curvature enters as −a. Increasing a makes the objective more concave in x. Decreasing it weakens that curvature.',
 h2:'Own y curvature enters as −b. Increasing b makes the objective more concave in y. Decreasing it has the opposite effect.',
 h3:'Mixed partial c. Raising it increases each marginal return at positive quantities of the other input. The constrained curvature depends on a+b+2c.',
 hr:'Quantity shared by x and y. A larger total shifts the equality outward. A smaller total shifts it inward.',
 hx:'First coordinate of the trial point. Increasing x raises the constraint residual and decreasing it lowers the residual at fixed y.',
 hy:'Second coordinate of the trial point. A rise raises x+y−R one-for-one and a fall lowers it.',
 dir:'Angle of a unit direction. Increasing or decreasing it rotates the projection of the gradient. Its sign depends on the gradient.',
 rows:'Number of equations in A. Adding a row adds one equation. Removing a row drops a restriction and may change uniqueness.',
 cols:'Number of unknowns. More columns introduce more coordinates and fewer remove coordinates. Check rank before solving.',
 n:'Number of goods. Additional coordinates extend the bundle. Removing a coordinate changes aggregation and may require new slice axes.'
}
function groupOf(k){
 if(/^(angle|tilt|dir|layout|focus|chapter|edge|to|isolate|dpath|fm|sign|vary)/.test(k))return 'Visualization'
 if(/^(e|f)e[xy]$/.test(k))return 'Initial endowments'
 if(/^(e|f)(x|y|X|Y)$|^res|^geTime|^time$|^share|^waste|^leisure|^T$/.test(k))return 'Resources'
 if(/^(t|fI|tech|prod|input|mp)/.test(k)&&!['time','tilt','transform','to'].includes(k))return 'Technology'
 if(/^(eI|c2?|ord|hour|otherU|geL)/.test(k)&&!['cmp','cols','chapter'].includes(k))return 'Preferences'
 if(/^(px|py|pj|pk|w|r$|r[12]|rent|out|pc|k$|mt|ft|fp)/.test(k))return 'Prices'
 if(/^(I|I2|V|other)$/.test(k))return 'Income'
 if(/target|weak|^Q$|unknown/.test(k))return 'Optimization'
 if(/^(h|v|rows|cols|slope|bend|arg)/.test(k))return 'Mathematics'
 return 'Basic parameters'
}
function describe(def,p=state.p){
 let k=def.key,lab=def.lab,t=topics[lab]||[203,'','Study the selected exercise.','Check the displayed assumptions.']
 let title=def.title,meaning=textGuide[k],symbol=title.split(' · ').at(-2)||k
 symbol=({I2:'I₂',ordShare:'sₓ',waste:'W',px2:'pₓ′',ft:'r̃',dir:'θ',rows:'m',cols:'n',tech0:'A₁',tech1:'A₂',rx0:'j₁',rx1:'j₂',ry0:'k₁',ry1:'k₂',ex:'sₓ',ey:'sᵧ',eex:'ωₓ %',eey:'ωᵧ %',fex:'ωL %',fey:'ωK %',fx:'sL',fy:'sK'})[k]||(/^cmp/.test(k)?title:def.field?'f(x,y)':symbol)
 if(def.choices)meaning='Choose '+title.toLowerCase()+' from '+def.choices.join(', ')+'. This is a categorical switch. Its index is not an economic magnitude. '+t[3]
 else if(def.field)meaning='Specify f(x,y) with + − * / ^, parentheses, ln, log, exp, sin, cos, sqrt, abs, min or max. Example sqrt(x*y). A domain hole may make derivatives or grid values unavailable.'
 else if(/^[ef]e?[XxYy]$/.test(k))meaning=k.length===3?'Initial percentage held by I. A rise shifts endowment A toward I along that axis. A fall moves it toward II. Initial floors change independently of D.':k[1]===k[1].toUpperCase()?'Whole stock on this axis. A larger stock scales both residual quantities up at fixed shares. A reduction scales them down.':'Current percentage assigned to I. One percentage point toward I transfers one hundredth of this stock away from II. A reduction reverses that transfer.'
 else if(/target$/.test(k))meaning='Level promised to II. A higher binding floor weakly contracts I’s attainable level. Lowering a weak floor relaxes the constraint. Do not compare the two levels across persons.'
 else if(/rho$/.test(k))meaning='CES curvature. Higher ρ increases substitution elasticity 1/(1−ρ), lower ρ reduces it. Zero gives the Cobb–Douglas limit.'
 else if(/^(eII?|fII?|c2?|ord|hour|otherU|t)[abA]$/.test(k)){
  let type=p[k.slice(0,-1)+'type']||0
  meaning=k.endsWith('A')?'Positive scale. Raising it scales output or the utility index up at fixed quantities. Lowering it scales down. Utility rankings are unchanged.':type===0?(k.endsWith('a')?'First exponent α. At a household interior solution x receives α/(α+β) of expenditure. Increasing α raises this fraction and decreasing it lowers the fraction. α alone is the share only under normalization.':'Second exponent β. The Y expenditure fraction β/(α+β) rises with β and falls with a reduction.')+' In production the exponent is an output elasticity and affects returns to scale.':type===1?'CES distribution weight on the first input. Raising α reduces the other weight 1−α. It is generally not an expenditure share.':type===3?'Conversion coefficient in a minimum. A larger coefficient requires fewer units for a given level and a smaller one requires more.':'Coefficient on the indicated argument. Raising it gives that term more weight and lowering it gives it less. Check the marginal rate, especially at corners.'
 }
 else if(/^v\d+$/.test(k))meaning='One quantity in the utility vector. Raising it weakly increases each built-in index. Lowering it may bind a minimum or approach the log boundary.'
 else if(/^rx|^ry|^tech/.test(k))meaning='Coordinate or technology coefficient for the selected activity pair. In the RTS case the rate is Ay/x. A larger numerator raises it and a larger denominator lowers it. In the other cases use the displayed frontier derivative.'
 else if(/^input|^prod/.test(k))meaning='The diminishing technology gives MP=A/(2√X). Raising A or reducing X increases MP. Lowering A or raising X decreases it.'
 else if(/^solve/.test(k))meaning='Independent quantity in r/p=MP/κ. Raising a numerator increases its ratio. Raising a denominator decreases it. Reverse these directions for reductions and solve only the chosen unknown.'
 else if(/^cmp/.test(k))meaning='Modified '+title+' in '+definitions.cmp?.choices?.[p.cmp]+'. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points.'
 else if(k==='etrial')meaning='Relative price of X when Y costs one. A price rise raises the value of initial X and makes X dearer. The net demand change depends on endowments.'
 let D=domain(def,p),graphs=(figures[lab]||[]).filter((g,i)=>relevant(k,g))
 return {symbol,meaning:meaning||title+'. '+t[3],group:groupOf(k),domain:describeDomain(D),restriction:D.why||'Use finite values and the selected model assumptions.',eq:eqNames(t[1]),page:t[0],graphs,role:t[2],next:t[3]}
}
function relevant(k,id){
 if(['angle','tilt'].includes(k))return /surface|plane/.test(id)
 if(k==='dpath')return id==='demand-path'
 if(k==='fc')return /costs|schedules/.test(id)
 if(k==='out'||k==='sign')return /minimum|net-output/.test(id)
 if(k==='px2')return id==='demand-path'
 if(k==='etrial')return /consumption-edgeworth|exchange-planner/.test(id)
 if(/^fe[xy]$/.test(k))return id==='production-edgeworth'
 if(k==='ftarget'||k==='etarget'||k==='eweak'||k==='fweak')return /edgeworth|planner/.test(id)
 return true
}
function helpButton(k){return btn('help:'+k,'?','question','Help · '+(definitions[k]?.title||k))}
function paramHelp(k){
 let d=definitions[k],o=describe(d),x=state.p[k],D=domain(d)
 return `<h3>${esc(d.title)} · ${esc(k)}</h3><p>${esc(o.meaning)}</p>${details('Economic intuition',o.role+' '+o.next,true)}
 ${details('Mathematical details',table(['Field','Specification'],[['Symbol',o.symbol],['Current',esc(x)],['Unit',d.choices?'category':d.unit||'function'],['Domain',esc(o.domain)],['Illustrative range',d.choices?'Listed options':d.field?'Finite sample':pair(d.lo,d.hi)],['Default / example',esc(d.value)],['Restriction',o.restriction],['Linked control',D.other||'No automatic input change'],['Readouts to inspect',affectedOutputs(k).join(', ')||'Diagram or condition only'],['Assumptions',esc(parameterAssumptions(k))],['Current status',esc(issues.find(t=>t.k===k)?.reason||'Within the specified domain')],['Avoid',d.choices?'Treating menu codes as economic quantities.':d.field?'Extrapolating a finite grid optimum to the entire domain.':'Treating slider endpoints as theoretical bounds.'],['Illustration',esc(d.title)+' = '+esc(d.value)+' '+(d.unit||'')],['Graphs',o.graphs.join(', ')],['Source','p. '+o.page+' · '+o.eq]]),true)}`
}
// Classroom prompts are layered over the shared mathematical descriptions.
const extraHelp={
 'Reset group':'Return the unlocked fields in this group to model defaults. Use this after a sensitivity exercise. The new bundle may make a promise unattainable. Check its range before continuing.',
 'Export JSON':'Keep a portable copy of current inputs, ranges, seed and demonstration reference. This file records manual edits. A demonstration URL replays the scripted values only.',
 'Calculation options':'Change how the derivation is displayed. Use Full steps to see substitution and Final only for a quick check. Rounding affects presentation only.',
 'Previous Step':'Replay all actions up to the preceding checkpoint. Unsaved manual edits in this script are replaced.',
 'Reset Demonstration':'Reopen the initial bundle, settings and axes for this script. Use this before handing over the screen.',
 'Return to Initial State':'Go back to the fixed inputs in step 00. An exploratory change will be lost on replay.',
 'Repeat Step':'Recover the exact recorded state at this step after trying manual changes.',
 'Copy Demonstration Link':'Copies a relative index.html fragment. Keep the HTML and its dependencies together. A local slide program may require the file to be opened first.',
 'Set A from B':'Set the current calibration as the reference for comparative statics. Dashed and solid responses initially coincide.',
 'Animate A → B':'Interpolate the selected independent quantity and recompute each response. This animation has no economic time scale.',
 'Protect II':'Maximize I’s level holding II above the current floor. At a tie, check for residual gains in the other direction.',
 'Protect I':'Preserve I’s current level and look for the largest feasible level of II. Use this to test a proposed trade.',
 'Apply target':'Use the allocation from constrained optimization. The target belongs to II and need not equal the original endowment level.',
 'Equilibrium E':'Move D to the allocation supported by common prices and the endowment budget. E is conditional on A.',
 'Positive definite':'Generate A=BBᵀ+I using a random auxiliary B. All eigenvalues are positive. As a Hessian this gives a strict local minimum at an unconstrained stationary point.',
 'Negative definite':'Generate the negative of a positive definite matrix. A negative definite Hessian gives a strict local maximum at an unconstrained stationary point.',
 'Indefinite':'Mix signs on the diagonal. Positive and negative directional curvatures can coexist at a saddle.',
 'Singular':'Duplicate a row. A zero determinant prevents inversion. Check the right-hand side before concluding that there is no solution.',
 'Random':'Use a seeded integer matrix. The result can be singular. Use definite examples for a prescribed curvature.',
 'Scenario':'Select a seeded experiment. Regenerate scenario loads the chosen parameters. This is separate from the fixed WEL presentation scripts.',
 'Set prices to MC':'Set the two offered prices equal to marginal costs. Check the factor margin p·MP = r for each activity.',
 'Book example':'Set the factor-productivity and multiplier inputs for the one-hour comparison. A four-unit gap requires constant rates over that hour.',
 'Animate technology':'Vary the productivity scale while holding other inputs fixed. The cost-minimizing input mix is recomputed at each frame.',
 'CSV':'Download the active readouts and inputs as a table. Utility levels are specific to their index.',
 'Printable HTML':'Capture the current numerical view as HTML for reading or printing. Use the original application for further editing.',
 'Show small fractions':'Convert values that are numerically equal to small-denominator ratios. Other readouts stay in decimal form.',
 'Graph only':'Hide the dock to project the selected graph. Parameters restores its inputs.',
 'Regenerate scenario':'Apply the generator to this seed and mode. With the same settings a repeated seed produces the same synthetic economy.'
}
function affectedOutputs(k,list=results){
 const labels=list.map(x=>x[0])
 if(['angle','tilt','dir','dpath','sign','layout','chapter','edge','focus','to','isolate'].includes(k))return []
 const filter=({fc:/^(AC|AFC)$/,out:/[Pp]rofit/,mt:/Trial|Excess/,ft:/Trial/,ethic:/Weighted/,I2:/II /,affine:/Maximum W/,shift:/Maximum W/,ordShare:/Trial/,etrial:/Trial/,px2:/Slutsky/,eex:/^E |Trial|Equilibrium/,eey:/^E |Trial|Equilibrium/,etarget:/^S |Target|Multiplier/,ftarget:/^S |Target|Multiplier/,sx:/Consumption/,sl:/Production/,sm:/Mix/})[k]
 return filter?labels.filter(l=>filter.test(l)):labels
}
function parameterAssumptions(k){
 let ids=topics[state.lab]?.[1]||''
 return ids.split(' ').map(node).filter(Boolean).map(n=>n.assume).join(' ')||'Values are illustrative. Assess numerical conditioning before using a local approximation.'
}

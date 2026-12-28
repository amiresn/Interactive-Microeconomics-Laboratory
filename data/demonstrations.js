// A scenario is a sparse override of the same defaults used by the live model.
// Each action changes one independent variable. Cumulative state is reconstructed for deep links.
const figures={
 exchange:['consumption-edgeworth'],plan:['exchange-planner'],production:['production-edgeworth','production-frontier'],
 consumer:['utility-maximization','demand-path','utility-surface'],pair:['common-prices'],ordinal:['ordinal-ranking'],hours:['work-choice'],vector:['utility-slice','vector-surface'],
 firm:['cost-minimum','product-curves','cost-schedules','production-surface'],net:['net-output','net-products','net-costs','net-surface'],rates:['producer-rates'],firms:['common-rates'],
 market:['commodity-market'],factor:['factor-market'],monopoly:['monopoly-pricing'],mix:['product-mix'],equity:['utility-frontier'],integrated:['aggregate-choice'],solver:['pricing-identity'],
 pricing:['competitive-pricing'],chain:['efficiency-chain'],relative:['relative-costs'],markup:['proportional-pricing'],labor:['labor-wedge'],
 single:['stationary-points'],multi:['quadratic-contours','tangent-plane'],compare:['sensitivity','sensitivity-map'],graph:['dependency-graph'],resources:['resource-budget'],synthesis:['three-margins']
}
const topics={
 vector:[203,'1','Which goods enter the ranking?','Choose two slice axes. Hold all other quantities fixed.'],
 consumer:[203,'1 2','What can a fixed income buy?','Change a price, then check the budget and the marginal utilities.'],
 pair:[203,'2 3','Must people choose the same bundle at common prices?','Compare the two chosen bundles and the two marginal rates.'],
 ordinal:[201,'1 2','What does an index measure?','Change the index transformation and track the chosen bundle.'],
 hours:[203,'1 2 14','How costly is another hour of leisure?','Compare the real wage and the slope of the time budget.'],
 exchange:[204,'3 4 5','Can both people gain from exchange?','Move D inside the green region. Test individual rationality before efficiency.'],
 plan:[203,'4 5','How much can I receive while protecting II?','Raise the promise and read S and the residuals.'],
 production:[206,'6 8 9','Can input reallocation increase output?','Move the input shares. Compare the output pair with the frontier.'],
 firm:[205,'6 7 9 10','What is the cheapest way to reach the output target?','Change the wage. Compare MRTS with the factor price ratio.'],
 net:[205,'6 7','How do purchases enter signed profit?','Switch notation and check the sign of each input.'],
 rates:[205,'7','Which signed derivative matches the price ratio?','Switch the pair of activities and compare the slopes.'],
 firms:[205,'7 8','Do both firms face the same trade-off?','Match the two local rates, then compare them with prices.'],
 mix:[206,'2 7 11','Does production match willingness to trade?','Match RCS to RPT and check the net gain.'],
 pricing:[207,'10','Does each factor earn its value product?','Set offered prices to cost and inspect both hiring decisions.'],
 chain:[207,'10 11','Why does the common factor price cancel?','Change r and compare the two ratios.'],
 relative:[207,'11 12','Can output price ratios conceal a wedge?','Change the multiplier while holding technology fixed.'],
 markup:[207,'12 13','Does proportional pricing suffice?','Compare the price point with marginal cost on the same ray.'],
 labor:[207,'13 14','What does one more hour of work release?','Compare the two slopes one hour left of A.'],
 equity:[208,'5','Can efficiency choose a distribution?','Remove waste, then redistribute along the frontier.'],
 market:[95,'2 10','Which price clears this market?','Vary the trial price until demand equals supply.'],
 factor:[108,'7 10','What determines the wage and rental?','Compare derived demand with fixed factor supply.'],
 monopoly:[167,'12 13','Why can a monopolist restrict output?','Compare the MR and price intersections with marginal cost.'],
 single:[208,'2 7','Is a stationary point sufficient?','Inspect curvature and compare both endpoints.'],
 multi:[274,'4 9','How does the constraint change curvature?','Compare stationary points and feasible endpoints.'],
 matrix:[258,'4 9','Is there a unique solution?','Edit A and inspect pivots before interpreting the inverse.'],
 integrated:[136,'1 2 10 11','How do ownership and technology determine clearing?','Redistribute time endowments at common prices.'],
 solver:[207,'13 14','Which price or product is implied?','Choose the unknown before editing the independent values.'],
 resources:[205,'9','What remains for firm I?','Compare a derived allocation, fixed use and full utilization.'],
 synthesis:[206,'5 9 11','Which margins still permit gains?','Close each gap separately in the three illustrative markets.'],
 compare:[208,'2 9 14','How sensitive is the result?','Capture A, change one determinant and compare B.'],
 graph:[203,'1 2 3 4 5 6 7 8 9 10 11 12 13 14','Which assumptions support this result?','Select a node and follow the highlighted dependencies.']
}
const symmetric={eIIa:.5,eIIb:.5,eex:20,eey:80,ex:20,ey:80}
const plants={fIIa:.5,fIIb:.5,fex:20,fey:80,fx:20,fy:80}
const demoRows=[
['INTRO-001','Pareto improvement versus welfare ambiguity','equity',201,'',1,{share:40,waste:20},[['waste',0,'Move vertically to the frontier. II receives the unused units and I keeps 40.'],['share',70,'Move southeast along the frontier. I gains only by taking units from II.']],'Distinguish a unanimous weak gain from a redistributive conflict.','More total use can help without harming anyone. Comparing efficient splits needs a value judgment.'],
['UTILITY-001','Ordinal utility and interpersonal comparison','ordinal',201,'1',1,{},[['affine',4,'Rescale the ranking. The blue optimum remains in place.'],['shift',-8,'Translate the index. The displayed levels change again without moving demand.']],'Separate a ranking from its numerical representation.','A common-looking number is not evidence of interpersonal comparability.'],
['CONS-001','Consumer utility maximization','consumer',203,'1 2',1,{I:80},[['I',120,'The budget expands parallel to itself and the optimal bundle moves out.'],['px',6,'The budget rotates inward around the Y intercept. The consumer buys less X.']],'Derive the interior choice and verify its budget.','Price changes rotate the budget. Equal Cobb–Douglas weights split spending equally.'],
['CONS-002','Equality of marginal rates of substitution','pair',203,'2 3',1,{},[['I2',160,'Move II to a higher parallel budget line. Both slopes stay aligned.'],['px',2,'Both budgets flatten. Compare the new common substitution rate.']],'Separate equality of marginal rates from equality of quantities.','Independent interior choices align at the same relative prices.'],
['EDGE-001','Construction of the consumption Edgeworth box','exchange',204,'1 5',1,{...symmetric,ex:30,ey:60,etarget:45},[['eX',120,'Read the new width in units. The two X quantities still add to the width.'],['eY',80,'Read II from the northeast. The two Y quantities sum to the new height.']],'Read resources from opposite origins.','One point determines two feasible bundles. Shares remain fixed when totals change.'],
['EDGE-002','Inefficient initial allocation','exchange',204,'3 5',1,{...symmetric,ex:50,ey:50},[['ex',20,'Move D left. The two rates separate.'],['ey',80,'D coincides with A. Follow the opposing contours into the lens.']],'Locate the gains that remain at the endowment.','Feasibility does not rule out mutually beneficial trade.'],
['EDGE-003','Mutually beneficial exchange','exchange',204,'4 5',1,symmetric,[['ex',50,'Move horizontally as a coordinate edit. This intermediate bundle harms II.'],['ey',50,'Finish the joint trade. Compare both levels with A, not just the preceding edit.']],'Demonstrate a trade from A to an interior core point.','From A to the final bundle both indices rise from 40 to 50. Only the complete trade is the proposed improvement.'],
['EDGE-004','Pareto-improvement region','exchange',204,'4 5',1,{...symmetric,ex:35,ey:65},[['eex',10,'Shift the endowment left. The initial utility floors and lens change.'],['eey',90,'Restore opposing scarcity. The lens widens around the diagonal.']],'Identify what determines the lens and core.','The reference endowment changes participation constraints even with fixed preferences.'],
['EDGE-005','Contract curve and tangency','exchange',204,'4 5',1,{...symmetric,ex:35},[['ey',50,'Move D closer to the gold locus. A rate gap remains.'],['ey',35,'D reaches the diagonal. Both rates are one, but D falls outside the core.']],'Explain why a contract point may be rejected.','A globally efficient bundle may leave I worse off than the initial endowment.'],
['EDGE-006','Efficient but unequal allocation','exchange',208,'5',1,{...symmetric,ex:50,ey:50},[['ex',90,'Move right. This is only the first coordinate of the proposed split.'],['ey',90,'Reach the upper part of the diagonal. Test efficiency and participation separately.']],'Distinguish efficiency from fairness in the box.','Both slopes are one at 90/10. The initial endowment does not support this as its competitive outcome.'],
['PROD-001','Production and marginal products','net',205,'6 7',2,{out:8},[['Q',15,'The target isoquant shifts outward. The conditional input bundle expands.'],['tA',1.5,'Higher productivity brings the isoquant back inward and raises marginal products at the same input mix.']],'Translate positive inputs into signed net quantities.','Productivity changes the inputs required per unit of output.'],
['PROD-002','Cost minimization','firm',205,'7 9',2,{w:8,out:8},[['w',2,'The isocost flattens. At tangency labor replaces capital.'],['Q',15,'Shift to a higher isoquant along the expansion ray. Unit cost remains fixed.']],'Derive conditional demand and minimum cost.','Equal marginal product per dollar supports an interior least-cost bundle.'],
['PROD-003','Equality of technical substitution rates','firms',205,'7 8',2,{rx0:10,rx1:10,ry0:5,ry1:8},[['ry1',5,'Bring the two test points together. Local slopes still differ.'],['tech1',1,'Align the two isoquants and both price slopes at the test point.']],'Compare two local transformation conditions.','Common prices align rates at interior optima. These local illustrations impose no aggregate resource balance.'],
['PROD-004','Production Edgeworth box','production',205,'8 9',2,plants,[['fx',40,'Transfer labor to I. Capital shares are unchanged.'],['fy',60,'Transfer capital in the opposite direction. Both outputs exceed the initial 40.']],'Read input feasibility and gains from specialization.','The final pair improves both outputs but remains inside the frontier.'],
['PROD-005','Production contract curve','production',206,'9',2,{...plants,fx:40,fy:60},[['fx',50,'Bring labor shares to equality. The capital gap remains.'],['fy',50,'Reach the efficient diagonal and compare both MRTS values.']],'Eliminate the multiplier and test the factor mix.','The two identical technologies use factors in the same proportions.'],
['PPF-001','Production possibility frontier','production',206,'9 11',2,plants,[['fx',50,'Watch the output point move inside the feasible triangle.'],['fy',50,'The point reaches the frontier. Total output rises from 80 at the start to 100.']],'Map feasible factor allocations to output pairs.','For these identical constant-returns technologies the frontier is linear.'], 
['GENERAL-001','Mismatch between RCS and RPT','mix',206,'2 7 11',2,{rcs:.5,rpt:.5},[['rpt',.75,'Steepen the production line. The vertical gap turns positive.'],['rcs',1,'Steepen the indifference line beyond the transformation rate. The gain changes sign.']],'Read the direction of a beneficial product conversion.','The preferred direction reverses when compensation overtakes output.'],
['GENERAL-002','Restoration of product-mix efficiency','mix',206,'11',2,{rcs:.25,rpt:.75},[['rcs',.5,'The red segment shortens.'],['rcs',.75,'The two lines coincide and the surplus vanishes.']],'Restore equality of the rates.','With linear preferences and technology the aligned frontier has multiple maximizing mixes.'],
['GENERAL-003','Three units for two · page 206','mix',206,'11',2,{units:1},[['units',2,'Move B one more unit left. Both vertical changes scale linearly.'],['units',3,'Mark two units produced, one required and one left over.']],'Reconstruct the authors’ constant-rate example.','The transformation gives one extra k beyond compensation.'],
['PRICE-001','Competitive marginal cost pricing','pricing',207,'10 11',3,{pj:1,pk:2},[['pj',2,'Set j at unit cost. Its value product now equals the wage.'],['pk',3,'The price point reaches MC. Both factor conditions hold.']],'Check two value products at a common factor price.','At constant returns equality makes scale indeterminate. Clearing would select output.'],
['PRICE-002','Proportional pricing distortion','markup',207,'12 13 14',3,{k:1},[['k',2,'Move P out along the cost ray. The relative price is unchanged.'],['k',3,'Triple both prices. Compare the unchanged ratio with the lower real wage.']],'Show why one output ratio cannot identify absolute marginal cost pricing.','The multiplier cancels between outputs but survives relative to a retained factor.'],
['LABOR-001','Labor–leisure choice','hours',203,'1 2',3,{other:24},[['wage',6,'The line pivots about full leisure. At this calibration hours rise.'],['other',0,'Lower the intercept. With no other income these equal weights imply half the time in work.']],'Compute optimal hours under a time endowment.','The wage changes both opportunity cost and full income. Its labor supply effect is conditional.'],
['LABOR-002','One additional hour · page 207','labor',207,'13 14',3,{k:1},[['k',2,'Separate compensation from production at one hour left of A.'],['k',3,'The real wage falls to two. Read the red four-unit segment.']],'Quantify the retained-factor distortion.','One hour produces six while two units restore utility, leaving four.'],
['LIMIT-001','Failure of second-order conditions','single',208,'2 7',3,{slope:-1},[['slope',0,'Flatten the quadratic completely. Every feasible point ties.'],['slope',1,'Reverse curvature. The old maximum becomes a minimum.']],'Reject stationarity as a sufficient test.','A zero derivative alone cannot distinguish a maximum from a minimum.'],
['LIMIT-002','Corner solutions','consumer',208,'2',3,{ctype:2,ca:1,cb:1,px:4,py:2},[['px',2,'The linear contour coincides with the budget. All budget points tie.'],['px',1,'The best bundle switches to the horizontal intercept.']],'Compare utility per dollar at both endpoints.','At a strict corner the unused good has lower marginal utility per dollar.'],
['LIMIT-003','Efficiency versus equity','equity',208,'5',3,{share:50},[['share',90,'Move along the frontier while reducing II’s level.'],['share',99,'Near the corner the minimum falls to one. The total stays fixed.']],'Contrast resource exhaustion and distributive judgments.','A lower minimum does not imply Pareto inefficiency.'],
['LIMIT-004','Multiple Pareto-efficient allocations','equity',208,'5',3,{share:99},[['share',100,'Reach the extreme endpoint with zero for II.'],['share',50,'Return to equality. Compare the losses and gains across people.']],'Show that no split on the frontier dominates another.','Strictly increasing individual rankings make every fully allocated split efficient.'],
['SUMMARY-001','Three efficiency conditions','synthesis',206,'5 9 11',3,{},[['sx',50,'Align household rates. Production and mix gaps remain.'],['sl',50,'Align factory rates. The mix gap remains.'],['sm',.5,'Close the product gap. All three diagnostics are now zero.']],'Check consumption, production and mix separately.','These three examples isolate necessary margins. A full theorem also needs joint feasibility and globally optimizing choices.'],
['MARKET-001','Competitive market clearing','market',95,'10',2,{mt:10},[['mt',25,'The trial price now gives excess supply.'],['mt',20,'The trial line crosses E. Demand and supply both equal 60.']],'Locate the competitive intersection.','A trial price can be admissible without clearing.'],
['COST-001','Marginal and average cost','firm',207,'7 10',2,{out:8,fc:40},[['Q',20,'Read the lower average fixed cost at a larger output.'],['w',4,'The wage raises unit variable cost and marginal cost.']],'Separate sunk cost and marginal incentives.','A fixed charge affects average cost but drops out of the derivative.']
]
const demonstrations=demoRows.map(([short,title,lab,page,eq,owner,start,steps,objective,conclusion],i)=>({
 id:'WEL-'+short,title,lab,page,eq,owner,start,steps,objective,conclusion,sequence:i+1,duration:steps.length*20+15,
 chart:short==='PPF-001'?1:short==='COST-001'?2:0
}))
const demoById=id=>demonstrations.find(s=>s.id===id)
const eqNames=s=>s?s.split(' ').map(i=>'(7-'+i+')').join(', '):'Unnumbered discussion'
function graphId(lab,i,title=''){
 const ids=figures[lab]
 if(lab==='firm'||lab==='net'){
  if(title.includes('surface'))return ids[3]
 }
 return ids?.[i]||lab+'-'+i
}

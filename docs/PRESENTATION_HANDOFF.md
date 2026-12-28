# 1. Project Overview

**Interactive Microeconomics Laboratory — Welfare Economics and the Efficiency of Perfect Competition**

Master’s seminar in theoretical economics, three presenters. Application edition 5.0, documentation generated 26 December 2026. James M. Henderson and Richard E. Quandt, *Microeconomic Theory: A Mathematical Approach*, McGraw-Hill, 1958. Chapter 7, introduction and §7-1, printed pages 201–208. The source DjVu has 305 leaves. Add 13 to each of these printed numbers.

The central question is whether decentralized optimization rules out a feasible change that benefits one person without harming anyone. Build the consumption, production and mix arguments separately. Then test the role of retained factors, global optimality and the initial distribution. Distinguish sufficient economic reasoning from a list of first derivatives.

For slide production use a 16:9 canvas, a single argument per frame, and the coordinates in §6 or the corresponding still in §16. The short talk uses the path in §9, not all the supplementary demonstrations. For Persian speaking notes keep mathematics left-to-right, define terms before abbreviating them, distinguish the two uses of k orally and include a cue to switch screens plus a no-browser fallback. Retain the same slide IDs in the slides, PDF and notes. All explicit calibrations are synthetic unless identified as source examples. Quoted labels are interface text.

# 2. Textbook Content Map

## Printed page 201 · Economic states and value judgments

An economic state specifies who produces, consumes and receives income. Moving from one state to another changes allocation and potentially distribution. Welfare evaluation asks whether the change is desirable.

The ethical premise treats gains without losses as desirable. Utility measurement alone supplies no common interpersonal scale.

Opening question. Begin with unused resources and redistribution. Lead into the limited ranking rule. Next, static pareto comparison.

No separate figure needed. Use the teaching examples in §8 for numbers.

## Printed page 202 · Static Pareto comparison

Define weak improvement with at least one strict gain. Efficiency excludes any such feasible change. A loss to somebody defeats the unanimous test. §7-1 begins here.

Take technology, endowments and tastes as given. Exclude external effects. Restrict attention to static gains. No transferable utility assumption.

From economic states and value judgments. Separate consumption, production and joint selection. Introduce retained factors before writing utility. Next, consumption conditions.

No separate figure needed. Use the teaching examples in §8 for numbers.

## Printed page 203 · Consumption conditions

(7-1)–(7-3) compare the absolute slopes of individual indifference surfaces at common prices. (7-4) and (7-5) give the compensation problem and multiplier elimination.

The note assumes the second-order tests. Read the second agent’s partials as positive own-quantity marginal utilities when the negative sign already appears outside.

From static pareto comparison. Move from private choice to the fixed-stock problem. Project the two-good proof into the box. Next, figure 7-1 and redistribution.

No separate figure needed. Use the teaching examples in §8 for numbers.

## Printed page 204 · Figure 7-1 and redistribution

Opposite origins O and O′ encode conservation. Point A fixes the reference indifferences. Their intersections M and N with the efficient locus delimit individually rational efficient trades. B illustrates inequality.

The drawing assumes regular convex indifference maps. The efficient curve need not be straight. The lab labels its direction with C and C′. The scan repeats C.

From consumption conditions. Explain why Pareto tests can exclude waste but leave multiple alternatives. Then replace preferences by production sets. Next, signed production activities.

Figure 7-1 is the diagram for this page.

## Printed page 205 · Signed production activities

(7-6)–(7-8) describe an implicit production boundary, maximization of signed value and common trade-offs. Distinguish two inputs, two products and a mixed pair.

Inputs have negative net quantities. With regularity the same signed slope formula covers all three cases. The note leaves the analogous within-firm reasoning as an exercise.

From figure 7-1 and redistribution. Ask what common factor prices imply about reallocating the same two factors across firms. Next, production and product mix.

No separate figure needed. Use the teaching examples in §8 for numbers.

## Printed page 206 · Production and product mix

(7-9) equates ratios of marginal products. The unnumbered general condition requires RCS = RPT. At 1/3 versus 2/3, giving up three j supplies two k and requires one k as compensation.

Hold other outputs and agents fixed. A finite reading assumes constant rates. The last sentence switches the good labels relative to the arithmetic. Maintain the earlier orientation throughout.

From signed production activities. Connect separate efficiency conditions with a joint production and consumption test. Ask how price taking closes the gap. Next, cost pricing and retained labor.

No separate figure needed. Worked arithmetic in §13.

## Printed page 207 · Cost pricing and retained labor

(7-10)–(7-14) start with a common factor, derive the output ratio, then consider proportional prices. With multiplier three and MP six the real wage is two and the difference is four.

The note restates the relative marginal costs. Endogenous factor supply makes the absolute price in factor units matter. No claim about every possible fixed-supply economy follows.

From production and product mix. First cancel the wage across goods. Then show why a common multiplier survives in the leisure trade-off. Next, limits of the derivative argument.

No separate figure needed. Worked arithmetic in §13.

## Printed page 208 · Limits of the derivative argument

Wrong curvature, boundaries and non-unique Pareto optima limit what first derivatives establish. Allocation of income can remain highly unequal. Stop at §7-2.

Substitute inequalities at boundaries. Check global feasibility and maximization. An additional ethical criterion is needed to choose among conflicting outcomes.

From cost pricing and retained labor. Return to the opening distribution question. Distinguish this calculus argument from the modern price-support proof. End the argument here.

No separate figure needed. Use the teaching examples in §8 for numbers.

# 3. Complete Equation Reference

Use $j$ horizontally and $k$ vertically. A positive substitution rate measures units of $k$ per unit of $j$, the negative of the signed contour derivative. A subscript after a comma denotes differentiation in an agent's own coordinate. Stars denote optimization or an auxiliary function according to context. A superscript $0$ denotes a fixed stock or promised level. The paper notation in (7-4), (7-5) and (7-9) is retained below. In modern formulas the residual agent differentiates in its own coordinates. Counting the chain-rule minus twice would reverse the trade-off.

## (7-1) Individual utility · p. 203

Original relationship in LaTeX, visually verified against physical leaf 216.

$$
U_i=U_i(q_{i1},\ldots,q_{im})
$$

Modern equivalent — uᵢ(xᵢ),  xᵢ ∈ ℝ₊ᵐ

i identifies a consumer. qᵢₖ is consumption of good k. The first s of m goods are retained primary factors.

Quantities in physical units, utility in individual index units.

Start with the endowment of each factor. Subtract sales and add purchases. Append the quantities of produced goods. Apply the individual ranking function to this vector. This is a definition.

Rank feasible bundles for one person, including leisure. Static, independent preferences. Scales may differ across people.

With three coordinates (8,9,10), the geometric index is the cube root of 720. The first coordinate counts retained hours.

Definition or algebraic implication. No independent second-order test.

Depends on Ordinal rankings, Resource feasibility. Leads to Constrained exchange, Marginal utility.

Explorer [index.html#equation=7-1](../index.html#equation=7-1) · utility-slice, vector-surface. Related scenarios WEL-UTILITY-001, WEL-CONS-001, WEL-EDGE-001, WEL-LABOR-001.

## (7-2) Consumer optimization · p. 203

Original relationship in LaTeX, visually verified against physical leaf 216.

$$
-\frac{\partial q_{ik}}{\partial q_{ij}}=\frac{p_j}{p_k}
$$

Modern equivalent — MRSⱼₖ = MUⱼ/MUₖ = pⱼ/pₖ

i consumes quantities q of goods j and k at prices p. MU is own marginal utility.

Prices in currency per good, rate in k per j.

Maximize U with p·q ≤ I. Local nonsatiation exhausts income. Form U+λ(I−p·q). Differentiate to obtain Uⱼ=λpⱼ and Uₖ=λpₖ. Divide. Along dU=0, Uⱼdqⱼ+Uₖdqₖ=0, giving the printed slope.

The budget and indifference curve have the same negative slope. RCS is its negative. Interior differentiable optimum, positive prices and MUₖ, sufficient curvature. At corners use one-sided conditions.

At income 120 and prices 4 and 2, the square-root bundle (15,30) has MRS 30/15 = 2.

Interior FOCs need tangent curvature for a strict second-order test. A flat tangent requires a separate global argument. See §12.

Depends on MRS · RCS, Common prices, Curvature tests. Leads to Common substitution rates, The efficiency chain, Labor and leisure, Product mix.

Explorer [index.html#equation=7-2](../index.html#equation=7-2) · utility-maximization, demand-path, utility-surface. Related scenarios WEL-CONS-001, WEL-CONS-002, WEL-GENERAL-001, WEL-LABOR-001, WEL-LIMIT-001, WEL-LIMIT-002.

## (7-3) Common substitution rates · p. 203

Original relationship in LaTeX, visually verified against physical leaf 216.

$$
-\frac{\partial q_{ik}}{\partial q_{ij}}=-\frac{\partial q_{hk}}{\partial q_{hj}}
$$

Modern equivalent — MRSⁱⱼₖ = MRSʰⱼₖ

i,h are any of n consumers. j,k index the same two goods among m.

Rates in k per j.

Apply (7-2) separately to i and h. Both ratios equal pⱼ/pₖ even when incomes differ. Eliminate the common price ratio by transitivity. Market clearing is a separate test.

Common prices align private willingness to trade. Both households optimize at smooth interior bundles. Rationing or different taxes can break the result.

At prices 2 and 2 the chosen bundles (30,30) and (56,24) give 1 and (7/3)(24/56) = 1.

Interior FOCs need tangent curvature for a strict second-order test. A flat tangent requires a separate global argument. See §12.

Depends on Consumer optimization. Leads to Consumption efficiency.

Explorer [index.html#equation=7-3](../index.html#equation=7-3) · common-prices. Related scenarios WEL-CONS-002, WEL-EDGE-002.

## (7-4) Constrained exchange · p. 203

Original relationship in LaTeX, visually verified against physical leaf 216.

$$
\begin{aligned}
\frac{\partial U_1^*}{\partial q_{11}}&=\frac{\partial U_1}{\partial q_{11}}-\lambda\frac{\partial U_2}{\partial q_{11}}=0\\
\frac{\partial U_1^*}{\partial q_{12}}&=\frac{\partial U_1}{\partial q_{12}}-\lambda\frac{\partial U_2}{\partial q_{12}}=0\\
\frac{\partial U_1^*}{\partial\lambda}&=U_2(q_1^0-q_{11},q_2^0-q_{12})-U_2^0=0
\end{aligned}
$$

Modern equivalent — ∇u₁(x) = λ∇u₂(Q−x),  u₂(Q−x) = ū₂

qⱼ⁰ is total supply. q₁ⱼ goes to I. U₂⁰ is II’s utility floor. λ is the cost in I’s utility per unit increase in the floor.

Marginal utilities in index per unit, λ in I-index per II-index.

Substitute q₂ⱼ=qⱼ⁰−q₁ⱼ. Form U₁*=U₁+λ[U₂(Q−x)−ū₂]. For each j the residual quantity changes by −1, so ∂U₂(Q−x)/∂xⱼ=−MU₂ⱼ. Set both quantity derivatives and the multiplier derivative to zero. The printed second-agent subscripts denote argument positions after extracting the sign.

Maximize I’s utility while holding II at a specified level. Feasible regular constraint. For a weak floor λ ≥ 0 and λ(u₂−ū₂)=0. Boundaries require inequalities.

With equal square roots and 100 each, promise 45. S gives I (55,55), II (45,45). Both gradients are (0.5,0.5), λ = 1 and both stationarity residuals vanish.

Interior FOCs need tangent curvature for a strict second-order test. A flat tangent requires a separate global argument. See §12.

Depends on Individual utility, Resource feasibility, Lagrange method. Leads to Consumption efficiency.

Explorer [index.html#equation=7-4](../index.html#equation=7-4) · exchange-planner. Related scenarios WEL-EDGE-003, WEL-EDGE-004, WEL-EDGE-005.

## (7-5) Consumption efficiency · p. 203

Original relationship in LaTeX, visually verified against physical leaf 216.

$$
\frac{\partial U_1/\partial q_{11}}{\partial U_1/\partial q_{12}}=\frac{\partial U_2/\partial q_{11}}{\partial U_2/\partial q_{12}}
$$

Modern equivalent — MU₁₁/MU₁₂ = MU₂₁/MU₂₂

MUᵢⱼ is the derivative with respect to person i’s own good j. In print the second ratio uses the coordinates of I.

Ratios in good 2 per good 1.

From (7-4), MU₁₁=λMU₂₁ and MU₁₂=λMU₂₂. Divide the first by the second and cancel nonzero λ. For Cobb–Douglas preferences solve (a/b)y/x=(c/d)(Y−y)/(X−x) for y. Compare this condition with (7-3).

On the smooth interior contract curve no marginal exchange helps both. Positive marginal utilities and regularity. Global efficiency requires ruling out feasible improvements. Kinks need a direct test.

At the symmetric midpoint the ratios are both 1. At (20,80) the ratios are 4 and 1/4.

Interior FOCs need tangent curvature for a strict second-order test. A flat tangent requires a separate global argument. See §12.

Depends on Common substitution rates, Constrained exchange. Leads to General optimality, Figure 7-1.

Explorer [index.html#equation=7-5](../index.html#equation=7-5) · consumption-edgeworth. Related scenarios WEL-EDGE-001, WEL-EDGE-002, WEL-EDGE-003, WEL-EDGE-004, WEL-EDGE-005, WEL-EDGE-006, WEL-LIMIT-003, WEL-LIMIT-004, WEL-SUMMARY-001.

## (7-6) Signed net output · p. 205

Original relationship in LaTeX, visually verified against physical leaf 218.

$$
F_h(q_{h1},\ldots,q_{hm})=0
$$

Modern equivalent — Fₕ(−L, −K, Q) = Q − fₕ(L,K) = 0

h indexes firms. qₕₖ=−xₕₖ for input k ≤ s. Outputs k > s are positive.

Inputs and outputs in physical units, F a zero residual.

Write Q=f(L,K). Move f to the left. Replace L and K by the negatives of their net outputs. Then p·q=pQ−wL−rK. This is a change of variables.

One signed vector makes revenue minus input payments a dot product. A differentiable frontier represents technical efficiency. Interior feasible points may have slack.

For Q = √(LK), the net vector (−20,−5,10) gives 10−√(20·5)=0.

Definition or algebraic implication. No independent second-order test.

Depends on Resource feasibility. Leads to Producer optimization, Marginal product.

Explorer [index.html#equation=7-6](../index.html#equation=7-6) · net-output, net-products, net-costs, net-surface. Related scenarios WEL-PROD-001.

## (7-7) Producer optimization · p. 205

Original relationship in LaTeX, visually verified against physical leaf 218.

$$
-\frac{\partial q_{hk}}{\partial q_{hj}}=\frac{p_j}{p_k}
$$

Modern equivalent — Fⱼ/Fₖ = pⱼ/pₖ

h is a firm. q are signed net quantities. Fⱼ is the jth partial. p are output or input prices.

Activity k units per j.

Maximize Σpᵢqᵢ subject to F=0. Form J=p·q+λF. Set pⱼ+λFⱼ=pₖ+λFₖ=0 and divide. Since Fⱼdqⱼ+Fₖdqₖ=0 the derivative is −Fⱼ/Fₖ. For an input, dqⱼ=−dxⱼ changes the sign once.

The same condition describes RTS, RPT and marginal product. Regular smooth interior profit maximum at common positive prices. Check existence and curvature.

At L = 20 and K = 5, MPL = 1/4 and MPK = 1, hence RTS = 2/8.

Interior FOCs need tangent curvature for a strict second-order test. A flat tangent requires a separate global argument. See §12.

Depends on Signed net output, Common prices, Lagrange method, Technical substitution. Leads to Common producer rates, Competitive factor pricing, The efficiency chain, Product mix.

Explorer [index.html#equation=7-7](../index.html#equation=7-7) · producer-rates. Related scenarios WEL-PROD-001, WEL-PROD-002, WEL-PROD-003, WEL-GENERAL-001, WEL-LIMIT-001, WEL-COST-001.

## (7-8) Common producer rates · p. 205

Original relationship in LaTeX, visually verified against physical leaf 218.

$$
-\frac{\partial q_{hk}}{\partial q_{hj}}=-\frac{\partial q_{ik}}{\partial q_{ij}}
$$

Modern equivalent — RTSʰ = RTSⁱ,  RPTʰ = RPTⁱ or MPʰ = MPⁱ

h,i are two of N firms. j,k are the same pair of activities among m.

Activity k units per j.

For each firm set its signed slope equal to the same ratio by (7-7). Eliminate prices. For two inputs this equates MP ratios. For two outputs it equates opportunity costs. For a single input and output it equates marginal products.

A shared price ratio coordinates different technologies. Both activities must be used at interior optima by both firms. Specialization changes equalities to inequalities.

With k = 5(10/j) for both firms at j = 10 the slope magnitudes equal 1/2.

Interior FOCs need tangent curvature for a strict second-order test. A flat tangent requires a separate global argument. See §12.

Depends on Producer optimization. Leads to Production efficiency.

Explorer [index.html#equation=7-8](../index.html#equation=7-8) · common-rates. Related scenarios WEL-PROD-003, WEL-PROD-004.

## (7-9) Production efficiency · p. 206

Original relationship in LaTeX, visually verified against physical leaf 219.

$$
\frac{\partial f_1/\partial x_{11}}{\partial f_1/\partial x_{12}}=\frac{\partial f_2/\partial x_{11}}{\partial f_2/\partial x_{12}}
$$

Modern equivalent — MP₁₁/MP₁₂ = MP₂₁/MP₂₂

xᵢⱼ is firm i’s input j. xⱼ⁰ is its total supply. q₂⁰ fixes firm II’s output. fᵢ gives output.

Input 2 per input 1.

Maximize f₁(x) with f₂(X−x)=q₂⁰. Form L=f₁+λ[f₂(X−x)−q₂⁰]. Each residual input has derivative −1. Thus L₁=MP₁₁−λMP₂₁=0, L₂=MP₁₂−λMP₂₂=0, Lλ=f₂−q₂⁰=0. Divide to eliminate λ. The book sums outputs of the same good. Distinct goods give the frontier extension.

Reassigning inputs cannot expand one output without sacrificing another on the efficient frontier. Smooth interior, positive products and suitable curvature. The printed second ratio uses firm I’s coordinates.

At 50 hours and 50 machines per plant each MP ratio equals one.

Interior FOCs need tangent curvature for a strict second-order test. A flat tangent requires a separate global argument. See §12.

Depends on Common producer rates, Resource feasibility, Lagrange method. Leads to General optimality.

Explorer [index.html#equation=7-9](../index.html#equation=7-9) · production-edgeworth, production-frontier. Related scenarios WEL-PROD-002, WEL-PROD-004, WEL-PROD-005, WEL-PPF-001, WEL-SUMMARY-001.

## (7-10) Competitive factor pricing · p. 207

Original relationship in LaTeX, visually verified against physical leaf 220.

$$
p_j=\frac r{MP_j},\qquad p_k=\frac r{MP_k}
$$

Modern equivalent — pᵢ MPᵢ = r = MCᵢ MPᵢ

r prices the common factor X. MPⱼ and MPₖ are its marginal products in each use. p prices output.

Currency per output, r currency per factor, MP output per factor.

Differentiate πᵢ=pᵢfᵢ(Xᵢ)−rXᵢ. Set pᵢfᵢ′−r=0. Divide by fᵢ′=MPᵢ. Since dXᵢ/dqᵢ=1/MPᵢ, marginal cost is r/MPᵢ.

A firm hires until an extra unit earns its cost. Interior variable input, price taking and positive MP. Fixed constraints can introduce scarcity rents.

At r = 12 and products 6 and 4 the unit costs are 2 and 3.

Interior FOCs need tangent curvature for a strict second-order test. A flat tangent requires a separate global argument. See §12.

Depends on Producer optimization, Marginal cost. Leads to The efficiency chain.

Explorer [index.html#equation=7-10](../index.html#equation=7-10) · competitive-pricing. Related scenarios WEL-PRICE-001, WEL-MARKET-001, WEL-COST-001.

## (7-11) The efficiency chain · p. 207

Original relationship in LaTeX, visually verified against physical leaf 220.

$$
\mathrm{RCS}=\frac{p_j}{p_k}=\frac{r/MP_j}{r/MP_k}=\frac{1/MP_j}{1/MP_k}=\frac{\text{marginal cost of }Q_j\text{ in terms of }X}{\text{marginal cost of }Q_k\text{ in terms of }X}=\mathrm{RPT}
$$

Modern equivalent — MRS = pⱼ/pₖ = MCⱼ/MCₖ = MRT

RCS is willingness to trade j for k in k per j. RPT is the technological cost in the same units. X costs r.

Units of k per j.

Start from (7-2). Insert both output prices from (7-10). Cancel r. Producing one more j uses 1/MPⱼ units of X, losing MPₖ/MPⱼ of k. This is the negative frontier slope from (3-47).

Consumer and producer choices agree on the product mix. Shared factor price, clearing markets, no unpriced spillovers. Other feasibility and optimality tests still apply.

The cost ratio 2/3 equals (1/6)/(1/4). Match it with RCS = 2/3.

Interior FOCs need tangent curvature for a strict second-order test. A flat tangent requires a separate global argument. See §12.

Depends on Consumer optimization, Producer optimization, Competitive factor pricing, Common prices. Leads to Relative marginal costs, Product mix.

Explorer [index.html#equation=7-11](../index.html#equation=7-11) · efficiency-chain. Related scenarios WEL-PPF-001, WEL-GENERAL-001, WEL-GENERAL-002, WEL-GENERAL-003, WEL-PRICE-001, WEL-SUMMARY-001.

## (7-12) Relative marginal costs · p. 207

Original relationship in LaTeX, visually verified against physical leaf 220.

$$
\frac{p_j}{p_k}=\frac{r/MP_j}{r/MP_k}
$$

Modern equivalent — pⱼ/pₖ = MCⱼ/MCₖ

j,k index outputs. r is factor price and MP denotes output per extra input.

Units of k per j.

Write pⱼ=κⱼMCⱼ and pₖ=κₖMCₖ. Divide to obtain (κⱼ/κₖ)(MCⱼ/MCₖ). Equality with the marginal cost ratio requires κⱼ=κₖ. See the page 207 footnote.

Output price ratios can survive a common distortion. Strictly positive marginal costs and prices. Separate distortions need not cancel.

Triple both prices to 6 and 9. The ratio stays 2/3.

Definition or algebraic implication. No independent second-order test.

Depends on The efficiency chain. Leads to Proportional pricing.

Explorer [index.html#equation=7-12](../index.html#equation=7-12) · relative-costs. Related scenarios WEL-PRICE-002.

## (7-13) Proportional pricing · p. 207

Original relationship in LaTeX, visually verified against physical leaf 220.

$$
p_j=k\frac r{MP_j}\quad(j=1,\ldots,m)
$$

Modern equivalent — pⱼ = κ MCⱼ

k here is a multiplier, written κ to distinguish it from a commodity index. j ranges over m outputs.

Multiplier dimensionless, price in currency per output.

Fix a reference output b. Cross-multiply (7-12) for each j against b. Then pⱼ/MCⱼ=pᵦ/MCᵦ≡κ. Multiply by MCⱼ and substitute r/MPⱼ.

A common multiplier preserves relative output prices while changing purchasing power. The text treats k ≠ 1. Include k = 1 as the competitive benchmark. Hold the nominal factor price fixed.

With k = 3 and unit cost 2 the price is 6.

Definition or algebraic implication. No independent second-order test.

Depends on Relative marginal costs. Leads to Labor and leisure.

Explorer [index.html#equation=7-13](../index.html#equation=7-13) · proportional-pricing. Related scenarios WEL-PRICE-002, WEL-LABOR-002.

## (7-14) Labor and leisure · p. 207

Original relationship in LaTeX, visually verified against physical leaf 220.

$$
\frac r{p_j}=\frac1k MP_j
$$

Modern equivalent — w/p = MPᴸ/κ

r is the money wage, pⱼ the good price, MPⱼ output per hour. k is the multiplier.

Consumption units per factor hour.

Invert (7-13) to obtain 1/pⱼ=MPⱼ/(κr). Multiply by r. At an interior choice RCS of leisure for consumption is r/pⱼ. Compare with technological MPⱼ. Subtract to obtain MPⱼ(1−1/κ).

A wedge between compensation and production creates scope for improvement. Variable hours and interior choice. Exact one-hour arithmetic assumes constant rates and feasible compensation. Fixed labor supply removes this margin.

At r = 12 and price 6 the real wage 2 falls short of MP = 6 by 4.

Definition or algebraic implication. No independent second-order test.

Depends on Consumer optimization, Proportional pricing. Leads to Limits of tangency.

Explorer [index.html#equation=7-14](../index.html#equation=7-14) · labor-wedge. Related scenarios WEL-PRICE-002, WEL-LABOR-002.

**Unnumbered relationships.** With fixed stocks $\sum_i q_{ij}=Q_j$. A feasible change satisfies $U_i'\ge U_i$ for all i with strict inequality for some i to count as a Pareto improvement. For a common feasible output margin the condition is $\mathrm{RCS}_{jk}=\mathrm{RPT}_{jk}$. With endogenous labor also require $\mathrm{MRS}_{L,C}=r/p=MP$. These are distinct checks. A weighted welfare index is an additional normative choice.

# 4. Prerequisite Knowledge Map

§2-1 p9 (2-1) U=f(q₁,q₂). §2-2 p13 (2-7)–(2-10) f₁−f₂p₁/p₂=0, f₁/f₂=p₁/p₂, f₁/p₁=f₂/p₂, f₁₁p₂²−2f₁₂p₁p₂+f₂₂p₁²<0. p14 (2-11,12) implicit curvature, Fig 2-3 U=q₁q₂, (25,10). p15 Fig 2-4 corners. p16 (2-13)–(2-15) V=f+λ(y⁰−p·q), V′=0, positive bordered determinant.

Use in Chapter 7, equations 1–5. Explain budget, slope, constrained maximum and the sign of the curvature test. Keep bordered determinants for questions.

§2-3 p17 (2-16,17) F′fᵢ=λpᵢ ⇒ same ratio if F′>0. §2-4 p20 unnumbered demand system. §2-5 p23 (2-24)–(2-28) U=g(L,y), L=T−W, y=rW, U=g(T−W,rW), g₁/g₂=r. p24 U=Ly ⇒ W=T/2. §2-6 p27 unnumbered income term −q₁∂q₁/∂y. §2-7 p30 (2-41,42) f(q₁,…,qₙ), y−Σpᵢqᵢ=0.

Use in Chapter 7, equations 1–3, 14. Explain invariance and retained time. Prepare demand effects and n-good notation for questions.

§3-1 p44 (3-1) q=f(x₁,x₂). §3-2 p50 (3-12)–(3-15) V=f+μ(C⁰−r·x−b), f₁/f₂=r₁/r₂, μ=fᵢ/rᵢ, RTS=r₁/r₂. §3-3 p56 MC=dC/dq, (3-27) π=pq−φ(q)−b. §3-4 p62 (3-37) f(tx)=tᵏf(x). §3-5 p68 (3-44)–(3-48) x=h(q), x⁰=h(q), RPT=−dq₂/dq₁=h₁/h₂, MPᵢ=1/hᵢ.

Use in Chapter 7, equations 6–11. Explain opportunity cost, the isoquant and factor pricing. Prepare homogeneity and conditional demand.

§3-6 p73 (3-60b)–(3-64) F(q)=0, π=Σpᵢqᵢ, J=π+λF, pᵢ+λFᵢ=0, pⱼ/pₖ=Fⱼ/Fₖ. p74 (3-65,66) bordered minors, (3-67,68) differentiated system and Cramer. Chapter 7 orders inputs first.

Use in Chapter 7, equations 6–8. Explain signed activities. Keep the differentiated system and bordered minors in reserve.

§4-1/2 p87 price taking, (4-1)–(4-4) demand aggregation. §4-3 p90 (4-6)–(4-8) MCᵢ(q), shutdown below minimum AVC, S=ΣSᵢ. §4-4 p95 (4-17) D−S=0, p96 Fig 4-4 p=3 q=100. §4-6 p108 (4-37)–(4-40) D=ΣDᵢ(r), g₁/g₂=r, Sᵢ(r).

Use in Chapter 7, equations 2, 7, 10–14. Explain common prices and the value product. Prepare shutdown and supply aggregation.

§5-1 p129 (5-3)–(5-7) y=p·q, p·E=0, U(E+q⁰), V=U−λp·E, MU=λp. §5-2 pp135–136 (5-16)–(5-22) retained factors, E=q−q⁰, y=p·q⁰=p·q, p·E=0, MU=μp, E(p). §5-2/3 p140 (5-33) normalize by p₁, zero excess demands and long-run zero profits with free entry.

Use in Chapter 7, equations 1–5, 10–14. Explain exchange, clearing and the numeraire. Use net trades to show that budget lines pass through endowments.

§6-1 p167 (6-3,4) R=pq, MR=p+q dp/dq. Use a−2bq for the linear example by differentiation (printed last variable looks like p).

Use in Chapter 7, equations 12–14. Supplement only. MR explains monopoly distortions but does not imply a common markup.

A-1 p258 determinant ad−bc unnumbered. A-2 pp263,267 limits and curvature tests unnumbered. A-3 p269 (A-12)–(A-14) dy=f′dx, tangent, dy=Σfᵢdxᵢ. p270 (A-15)–(A-20) chain rule and implicit derivative −fᵢ/fⱼ. p274 (A-23) ∇f+λ∇g=0, g=0, bordered minors following. p276 (A-31,32,34) implicit function and Jacobian determinant.

Use in Chapter 7, equations 2–5, 7–11. Explain chain rule and implicit slopes. Prepare bordered Hessians, nonsingularity and the distinction between local and global tests.

# 5. Application Navigation Guide

Open `index.html` directly. Use the left rail. The Scenario library filter accepts IDs, page numbers and topics, including budget constraints and marginal rate of substitution. The menu in order is Dashboard, Learning roadmap, Mathematics, Consumer theory, Theory of the firm, Market equilibrium, General equilibrium, Welfare economics, Pareto efficiency, Dependency graph, Scenario simulator, Comparative statics, Derivations, Presentation mode, Formula reference, Exercises, Sources & docs, Settings. The menu icon toggles the rail. The top mode switch keeps the economic state. Learning groups inputs, Research expands groups, Presentation enlarges the workspace. The separate Present button or Presentation mode rail entry starts the original 20-scene sequence. The two presentation controls serve different purposes.

On a normal model choose Scenario library → the WEL identifier. This opens a fixed calibration and its graph in focus. Apply Step or → advances. Previous Step or ← restores the earlier scripted state. Space starts or pauses playback outside form controls. R returns to the beginning. Tutorial controls and expected values contains Reset Demonstration, Repeat Step, Copy Demonstration Link and Export JSON. Show Explanation reveals a prediction. Exit Tutorial leaves the model active. For manual edits open Demonstration in the right panel. Copy links relative to index.html. Step 0 is the initial state, step 1 includes the first change. To reopen a previous model use its rail entry and tab or a saved preset in Scenario simulator.

Focus mode in a graph toolbar opens Graph only, Parameters, Calculations, Interpretation and Validation. Two graphs appears if there is another figure. Exit focus restores the workspace. The control panel uses Pin, Unpin, Hide and Parameters. Advanced settings contains Panel width and Previous curves. Select ··· for bounds, lock and reset. The validation summary opens the underlying checks. Help Center searches documentation. A question mark opens details. Ctrl+Z and Ctrl+Shift+Z work outside inputs. H shows shortcuts, F toggles fullscreen, C calculations, G dependencies, / search. In the original scene player use arrows for builds and Escape to leave.

Routes use `index.html#model=consumer`, `index.html#graph=consumption-edgeworth`, `index.html#equation=7-11`, `index.html#scene=3` or `index.html#scenario=WEL-EDGE-003&step=2`. Only the scenario form guarantees the full scripted calibration. Preserve directory structure and open links in a browser if a slide program blocks local links.

| Model | Navigation | Link |
|---|---|---|
| resources | Pareto efficiency → Resource constraints | [index.html#model=resources](../index.html#model=resources) |
| synthesis | Pareto efficiency → Three margins | [index.html#model=synthesis](../index.html#model=synthesis) |
| ordinal | Consumer theory → Utility indices | [index.html#model=ordinal](../index.html#model=ordinal) |
| integrated | General equilibrium → Production & exchange | [index.html#model=integrated](../index.html#model=integrated) |
| solver | Pareto efficiency → Solve for a variable | [index.html#model=solver](../index.html#model=solver) |
| exchange | General equilibrium → Exchange | [index.html#model=exchange](../index.html#model=exchange) |
| production | Theory of the firm → Production | [index.html#model=production](../index.html#model=production) |
| plan | General equilibrium → Planner | [index.html#model=plan](../index.html#model=plan) |
| mix | Pareto efficiency → Product mix | [index.html#model=mix](../index.html#model=mix) |
| equity | Pareto efficiency → Efficiency & equity | [index.html#model=equity](../index.html#model=equity) |
| consumer | Consumer theory → Consumer choice | [index.html#model=consumer](../index.html#model=consumer) |
| pair | Consumer theory → Two consumers | [index.html#model=pair](../index.html#model=pair) |
| vector | Consumer theory → Consumption vector | [index.html#model=vector](../index.html#model=vector) |
| hours | Consumer theory → Work & leisure | [index.html#model=hours](../index.html#model=hours) |
| firm | Theory of the firm → Cost & profit | [index.html#model=firm](../index.html#model=firm) |
| net | Theory of the firm → Net output | [index.html#model=net](../index.html#model=net) |
| rates | Theory of the firm → Producer rates | [index.html#model=rates](../index.html#model=rates) |
| firms | Theory of the firm → Two firms | [index.html#model=firms](../index.html#model=firms) |
| market | Market equilibrium → Commodity market | [index.html#model=market](../index.html#model=market) |
| factor | Market equilibrium → Factor markets | [index.html#model=factor](../index.html#model=factor) |
| monopoly | Market equilibrium → Monopoly | [index.html#model=monopoly](../index.html#model=monopoly) |
| single | Mathematics → One variable | [index.html#model=single](../index.html#model=single) |
| multi | Mathematics → Constrained optimization | [index.html#model=multi](../index.html#model=multi) |
| matrix | Mathematics → Matrices | [index.html#model=matrix](../index.html#model=matrix) |
| graph | Dependency graph | [index.html#model=graph](../index.html#model=graph) |
| scenario | Scenario simulator | [index.html#model=scenario](../index.html#model=scenario) |
| compare | Comparative statics | [index.html#model=compare](../index.html#model=compare) |
| road | Learning roadmap | [index.html#model=road](../index.html#model=road) |
| formulas | Formula reference | [index.html#model=formulas](../index.html#model=formulas) |
| quiz | Exercises | [index.html#model=quiz](../index.html#model=quiz) |
| sources | Sources & docs | [index.html#model=sources](../index.html#model=sources) |
| settings | Settings | [index.html#model=settings](../index.html#model=settings) |
| pricing | Welfare economics → 7-10 | [index.html#model=pricing](../index.html#model=pricing) |
| chain | Welfare economics → 7-11 | [index.html#model=chain](../index.html#model=chain) |
| relative | Welfare economics → 7-12 | [index.html#model=relative](../index.html#model=relative) |
| markup | Welfare economics → 7-13 | [index.html#model=markup](../index.html#model=markup) |
| labor | Pareto efficiency → Labor & leisure | [index.html#model=labor](../index.html#model=labor) |

# 6. Complete Interactive Graph Inventory

Unless specified, each entry uses the default model. Each toolbar includes focus, zoom, grid, reset, fullscreen, bounds, SVG and PNG controls. Drag empty plot space to pan. A white-edged movable handle changes model inputs. Axis bounds are display choices. A point can leave the window without leaving the feasible set. Plot coordinates are listed in economic units. Projected surfaces use a 25×25 grid, blue-to-teal shading and the displayed viewing angles. Line patterns are SVG dash lengths. A solid color patch indicates fill. Coincident labels may refer to a single bundle. The default calibrations below can differ from the scripted calibrations in §8.

## resource-budget · Resource feasibility

Pareto efficiency → Resource constraints → Resource feasibility · [index.html#graph=resource-budget](../index.html#graph=resource-budget)

7-1 p.205 · (7-9)

Plot L₂=T−L₁ and a horizontal fixed commitment when applicable. Points below full use allow slack only in the appropriate policy.

Axes Firm I (hours) × Firm II (hours). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Full use #008582 solid, Fixed II #d96a27 dash 5 4. Points — D (70, 30) #2961da circle.

Model inputs · resTotal = 100 · resPolicy = 1 · resB = 30 · resA = 70

Outputs · Firm I = 70 · Firm II = 30 · Unused hours = 0

What remains for firm I? Compare a derived allocation, fixed use and full utilization. Check the selected family and units before interpreting slope or height.

## three-margins · Three efficiency margins

Pareto efficiency → Three margins → Three efficiency margins · [index.html#graph=three-margins](../index.html#graph=three-margins)

7-1 p.206 · (7-5), (7-9), (7-11)

Bars at 1,2,3 show |d|/(1+|d|). Raw gaps are 50/x−50/(100−x), the same expression for L, and 0.5−RCS. These are separate examples.

Axes Margin (1, 2, 3) × Normalized absolute gap. Limits [left, right, bottom, top] [0.0, 4.0, 0.0, 1.15]. Legend — Consumption #2961da solid, Production #008582 solid, Mix #d96a27 solid. Points — 1 (1, 0.571428571) #758398 circle, 2 (2, 0.571428571) #758398 circle, 3 (3, 0.2) #758398 circle. Separate examples · bar height |d|/(1+|d|)

Model inputs · sx = 25 · sl = 75 · sm = 0.25

Outputs · Consumption gap = 1.33333333 · Production gap = -1.33333333 · Mix gap = 0.25

Which margins still permit gains? Close each gap separately in the three illustrative markets. Check the selected family and units before interpreting slope or height.

## ordinal-ranking · The same budget, different rankings

Consumer theory → Utility indices → The same budget, different rankings · [index.html#graph=ordinal-ranking](../index.html#graph=ordinal-ranking)

2-3 p.17, Ch.7 p.201 · (7-1), (7-2)

Draw $p_x x+p_y y=I$ between $(I/p_x,0)$ and $(0,I/p_y)$. Shade the budget triangle. For $U=Ax^a y^b$ plot $y=(U/Ax^a)^{1/b}$ where the denominator is $A$ times $x^a$. At the interior optimum $x=aI/((a+b)p_x),y=bI/((a+b)p_y)$. For substitutes compare $a/p_x$ with $b/p_y$. Equality gives a segment of solutions. Plot W=aU+b, a asinh(U)+b or aU³+b using the same level sets. The alternative preference uses its own weights.

Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 33.0, 0.0, 66.0]. Legend — Budget #758398 solid, U and W #2961da solid, Alternative #d96a27 dash 5 4. Points — U (15, 30) #2961da circle, V (22.5, 15) #d96a27 circle, D (7.5, 45) #758398 circle.

Model inputs · ordtype = 0 · orda = 0.5 · ordb = 0.5 · ordA = 1 · otherUtype = 0 · otherUa = 0.75 · otherUb = 0.25 · otherUA = 1 · I = 120 · px = 4 · py = 2 · affine = 2 · shift = 3 · transform = 0 · ordShare = 25

Outputs · Optimal x = 15 · Optimal y = 30 · Trial U = 18.3711731 · Maximum U = 21.2132034 · Maximum W = 45.4264069

What does an index measure? Change the index transformation and track the chosen bundle. Check the selected family and units before interpreting slope or height.

## aggregate-choice · Production and exchange

General equilibrium → Production & exchange → Production and exchange · [index.html#graph=aggregate-choice](../index.html#graph=aggregate-choice)

5-2 pp.135–136 · (7-1), (7-2), (7-10), (7-11)

Q=A(T−L) and U=L^α C^(1−α). With identical homothetic demands aggregate leisure is αT. The aggregate contour represents demand, without adding utility.

Axes Aggregate leisure (hours) × Total consumption (units). Limits [left, right, bottom, top] [0.0, 40.0, 0.0, 120.0]. Legend — Production frontier #008582 solid, Homothetic aggregate #2961da dash 6 5. Points — E (16, 72) #10855f circle. Constant returns · common homothetic Cobb–Douglas preferences

Model inputs · geTime = 40 · geShare = 0.55 · geA = 3 · geW = 6 · geL = 0.4

Outputs · Read the diagram and diagnostic table.

How do ownership and technology determine clearing? Redistribute time endowments at common prices. Check the selected family and units before interpreting slope or height.

## pricing-identity · Factor pricing identity

Pareto efficiency → Solve for a variable → Factor pricing identity · [index.html#graph=pricing-identity](../index.html#graph=pricing-identity)

7-1 p.207 · (7-13), (7-14)

Plot u=MP/κ and the implied S. Either input may be recovered algebraically from the identity. κ is positive.

Axes Multiplier κ × Real wage (units/h). Limits [left, right, bottom, top] [0.0, 8.0, 0.0, 5.0]. Legend — Real wage #2961da solid. Points — S (3, 2) #10855f circle.

Model inputs · unknown = 0 · solveMP = 6 · solveK = 3

Outputs · Real wage r/p = 2

Which price or product is implied? Choose the unknown before editing the independent values. Check the selected family and units before interpreting slope or height.

## consumption-edgeworth · Exchange Edgeworth box

General equilibrium → Exchange → Exchange Edgeworth box · [index.html#graph=consumption-edgeworth](../index.html#graph=consumption-edgeworth)

5-1 p.129, 7-1 pp.203–204 · (7-3), (7-4), (7-5)

Use X,Y for totals. At $(x,y)$ agent II has $(X-x,Y-y)$. Read the top scale towards the left and the right scale downwards. Set $x=Xs_x/100,y=Ys_y/100$ and do the same for the initial shares. A is the endowment, D the current point, S the planner choice. For $f=Ax^a y^b$ the constant level z has $y=(z/(Ax^a))^{1/b}$. Reflect both coordinates for II. A dotted pair marks A. The green overlap above I's floor and below the reflected II floor is the feasible gain region. Its boundary may leave a party indifferent. The gold locus has $y=R_2 xY/[R_1(X-x)+R_2x]$ with $R_i=a_i/b_i$. C and C′ are samples near either end, B is the point at 84% of X. M protects I at A and N protects II. In exchange the core is the individually rational portion, and E clears at prices through A. In production the highlighted segment protects initial outputs. With equal square roots, stocks 100 and A=(20,80), M=(40,40), N=(60,60) and the equal division is (50,50).

Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from trade #10855f fill, Improvement from D #10855f fill, Budget #758398 dash 7 6, Consumer I #2961da solid, Consumer II #d96a27 dash 9 3, Contract curve #c18b16 solid, Core #10855f solid. Points — C (7, 4.778157) #c18b16 circle, C′ (95, 92.6829268) #c18b16 circle, B (84, 77.7777778) #c18b16 circle, M (45.100937, 35.3872914) #10855f circle, N (74.1867366, 65.7062703) #10855f circle, E (59.9173554, 49.9139415) #10855f diamond, A (19, 84) #758398 diamond, D (32, 71) #2961da circle. Drag D to reallocate or A to change the starting point.

Model inputs · ex = 32 · ey = 71 · eex = 19 · eey = 84 · eX = 100 · eY = 100 · eItype = 0 · eIa = 0.5 · eIb = 0.5 · eIA = 1 · eIItype = 0 · eIIa = 0.4 · eIIb = 0.6 · eIIA = 1 · etarget = 45 · eweak = 1 · etrial = 1

Outputs · I x = 32 · I y = 71 · II x = 68 · II y = 29 · I level = 47.6655012 · II level = 40.7795439 · I MRS = 2.21875 · II MRS = 0.284313725 · Possible gain I = 12.0433563 · Possible gain II = 12.0609949 · Equilibrium price = 0.833046472 · E X = 59.9173554 · E Y = 49.9139415 · Trial X = -9.7 · Trial Y = 9.7 · E residuals = (0, 0) · Target = 45 · S x = 60.7087494 · S y = 50.7404673 · Multiplier = 0.997803309 · Target residual = 0

Can both people gain from exchange? Move D inside the green region. Test individual rationality before efficiency. Check the selected family and units before interpreting slope or height.

## production-edgeworth · Production Edgeworth box

Theory of the firm → Production → Production Edgeworth box · [index.html#graph=production-edgeworth](../index.html#graph=production-edgeworth)

7-1 p.206 · (7-6), (7-8), (7-9)

Use X,Y for totals. At $(x,y)$ agent II has $(X-x,Y-y)$. Read the top scale towards the left and the right scale downwards. Set $x=Xs_x/100,y=Ys_y/100$ and do the same for the initial shares. A is the endowment, D the current point, S the planner choice. For $f=Ax^a y^b$ the constant level z has $y=(z/(Ax^a))^{1/b}$. Reflect both coordinates for II. A dotted pair marks A. The green overlap above I's floor and below the reflected II floor is the feasible gain region. Its boundary may leave a party indifferent. The gold locus has $y=R_2 xY/[R_1(X-x)+R_2x]$ with $R_i=a_i/b_i$. C and C′ are samples near either end, B is the point at 84% of X. M protects I at A and N protects II. In exchange the core is the individually rational portion, and E clears at prices through A. In production the highlighted segment protects initial outputs. With equal square roots, stocks 100 and A=(20,80), M=(40,40), N=(60,60) and the equal division is (50,50).

Axes Labor (hours) × Capital (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from A #10855f fill, Improvement from D #10855f fill, Firm I #008582 solid, Firm II #8956c9 dash 9 3, Contract curve #c18b16 solid, Efficient gains #10855f solid. Points — C (7, 4.778157) #c18b16 circle, C′ (95, 92.6829268) #c18b16 circle, B (84, 77.7777778) #c18b16 circle, M (45.100937, 35.3872914) #10855f circle, N (74.1867366, 65.7062703) #10855f circle, A (19, 84) #758398 diamond, D (32, 71) #008582 circle. Drag D to reallocate or A to change the starting point.

Model inputs · fx = 32 · fy = 71 · fex = 19 · fey = 84 · fX = 100 · fY = 100 · fItype = 0 · fIa = 0.5 · fIb = 0.5 · fIA = 1 · fIItype = 0 · fIIa = 0.4 · fIIb = 0.6 · fIIA = 1 · ftarget = 45 · fweak = 1

Outputs · I x = 32 · I y = 71 · II x = 68 · II y = 29 · I level = 47.6655012 · II level = 40.7795439 · I MRTS = 2.21875 · II MRTS = 0.284313725 · Possible gain I = 12.0433563 · Possible gain II = 12.0609949 · Target = 45 · S x = 60.7087494 · S y = 50.7404673 · Multiplier = 0.997803309 · Target residual = 0

Can input reallocation increase output? Move the input shares. Compare the output pair with the frontier. Check the selected family and units before interpreting slope or height.

## production-frontier · Output possibilities

Theory of the firm → Production → Output possibilities · [index.html#graph=production-frontier](../index.html#graph=production-frontier)

7-1 p.206 · (7-6), (7-8), (7-9)

Map every efficient factor split to (f₁,f₂). With identical square roots and 100 each the frontier is q₂=100−q₁. D shows the actual pair. A point below the line admits gains.

Axes Firm I · units × Firm II · units. Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Efficient pairs #008582 solid. Points — D (47.6655012, 40.7795439) #8956c9 circle. Interpret outputs as distinct goods for a product frontier.

Model inputs · fx = 32 · fy = 71 · fex = 19 · fey = 84 · fX = 100 · fY = 100 · fItype = 0 · fIa = 0.5 · fIb = 0.5 · fIA = 1 · fIItype = 0 · fIIa = 0.4 · fIIb = 0.6 · fIIA = 1 · ftarget = 45 · fweak = 1

Outputs · I x = 32 · I y = 71 · II x = 68 · II y = 29 · I level = 47.6655012 · II level = 40.7795439 · I MRTS = 2.21875 · II MRTS = 0.284313725 · Possible gain I = 12.0433563 · Possible gain II = 12.0609949 · Target = 45 · S x = 60.7087494 · S y = 50.7404673 · Multiplier = 0.997803309 · Target residual = 0

Can input reallocation increase output? Move the input shares. Compare the output pair with the frontier. Check the selected family and units before interpreting slope or height.

## exchange-planner · Exchange Edgeworth box

General equilibrium → Planner → Exchange Edgeworth box · [index.html#graph=exchange-planner](../index.html#graph=exchange-planner)

7-1 pp.203–204 · (7-4), (7-5)

Use X,Y for totals. At $(x,y)$ agent II has $(X-x,Y-y)$. Read the top scale towards the left and the right scale downwards. Set $x=Xs_x/100,y=Ys_y/100$ and do the same for the initial shares. A is the endowment, D the current point, S the planner choice. For $f=Ax^a y^b$ the constant level z has $y=(z/(Ax^a))^{1/b}$. Reflect both coordinates for II. A dotted pair marks A. The green overlap above I's floor and below the reflected II floor is the feasible gain region. Its boundary may leave a party indifferent. The gold locus has $y=R_2 xY/[R_1(X-x)+R_2x]$ with $R_i=a_i/b_i$. C and C′ are samples near either end, B is the point at 84% of X. M protects I at A and N protects II. In exchange the core is the individually rational portion, and E clears at prices through A. In production the highlighted segment protects initial outputs. With equal square roots, stocks 100 and A=(20,80), M=(40,40), N=(60,60) and the equal division is (50,50). Maximize I subject to II’s promise and plot S in place of D.

Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from trade #10855f fill, Budget #758398 dash 7 6, Consumer I #2961da solid, Consumer II #d96a27 dash 9 3, Contract curve #c18b16 solid, Core #10855f solid. Points — C (7, 4.778157) #c18b16 circle, C′ (95, 92.6829268) #c18b16 circle, B (84, 77.7777778) #c18b16 circle, M (45.100937, 35.3872914) #10855f circle, N (74.1867366, 65.7062703) #10855f circle, E (59.9173554, 49.9139415) #10855f diamond, A (19, 84) #758398 diamond, S (60.7087494, 50.7404673) #2961da circle. Drag A to move the endowment. S solves the promise.

Model inputs · etarget = 45 · eweak = 1 · eex = 19 · eey = 84 · eX = 100 · eY = 100 · eItype = 0 · eIa = 0.5 · eIb = 0.5 · eIA = 1 · eIItype = 0 · eIIa = 0.4 · eIIb = 0.6 · eIIA = 1 · etrial = 1

Outputs · I x = 60.7087494 · I y = 50.7404673 · II x = 39.2912506 · II y = 49.2595327 · I level = 55.501264 · II level = 45 · I MRS = 0.835801558 · II MRS = 0.835801558 · Possible gain I = 0 · Possible gain II = 0 · Equilibrium price = 0.833046472 · E X = 59.9173554 · E Y = 49.9139415 · Trial X = -9.7 · Trial Y = 9.7 · E residuals = (0, 0) · Target = 45 · S x = 60.7087494 · S y = 50.7404673 · Multiplier = 0.997803309 · Target residual = 0

How much can I receive while protecting II? Raise the promise and read S and the residuals. Check the selected family and units before interpreting slope or height.

## product-mix · Product mix · one consumer

Pareto efficiency → Product mix → Product mix · one consumer · [index.html#graph=product-mix](../index.html#graph=product-mix)

7-1 p.206 · (7-2), (7-7), (7-11)

One household. PPF y=r(12−x), compensated line y=2r+m(10−x). At x=10−Δ the vertical difference is Δ(r−m). A=(10,2r). B lies on the PPF.

Axes Qⱼ (units) × Qₖ (units). Limits [left, right, bottom, top] [0.0, 12.0, 0.0, 8.0]. Legend — Production frontier #008582 solid, Indifference curve #2961da dash 6 4, Net gain #cc434f solid. Points — A (10, 1.33333333) #758398 circle, B (7, 3.33333333) #10855f circle. Linear rates make the finite comparison exact.

Model inputs · rcs = 0.333333333 · rpt = 0.666666667 · units = 3

Outputs · Output gained = 2 · Compensation = 1 · Surplus = 1

Does production match willingness to trade? Match RCS to RPT and check the net gain. Check the selected family and units before interpreting slope or height.

## utility-frontier · Utility possibility frontier

Pareto efficiency → Efficiency & equity → Utility possibility frontier · [index.html#graph=utility-frontier](../index.html#graph=utility-frontier)

7-1 p.208 · (7-5)

The line U₂=100−U₁ lies between (0,100) and (100,0). D=(share,100−share−waste). Identity utilities are a teaching normalization. Ethical weights are additional assumptions.

Axes I · utility index × II · utility index. Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Efficient allocations #c18b16 solid. Points — D (90, 10) #2961da circle.

Model inputs · share = 90 · waste = 0 · ethic = 0.5

Outputs · I = 90 · II = 10 · Minimum = 10 · Weighted index = 50

Can efficiency choose a distribution? Remove waste, then redistribute along the frontier. Check the selected family and units before interpreting slope or height.

## utility-maximization · Utility maximization

Consumer theory → Consumer choice → Utility maximization · [index.html#graph=utility-maximization](../index.html#graph=utility-maximization)

2-2 p.13, 7-1 p.203 · (7-1), (7-2)

Draw $p_x x+p_y y=I$ between $(I/p_x,0)$ and $(0,I/p_y)$. Shade the budget triangle. For $U=Ax^a y^b$ plot $y=(U/Ax^a)^{1/b}$ where the denominator is $A$ times $x^a$. At the interior optimum $x=aI/((a+b)p_x),y=bI/((a+b)p_y)$. For substitutes compare $a/p_x$ with $b/p_y$. Equality gives a segment of solutions.

Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 33.6, 0.0, 67.2]. Legend — Budget set #2961da fill, Budget #758398 solid, Other utility levels #758398 dash 3 5, I · utility #2961da solid. Points — I (15, 30) #2961da circle. Drag I to change income.

Model inputs · ctype = 0 · ca = 0.5 · cb = 0.5 · cA = 1 · I = 120 · px = 4 · py = 2 · dpath = 0 · px2 = 6 · angle = 35 · tilt = 32

Outputs · Optimal x = 15 · Optimal y = 30 · Utility = 21.2132034 · MRS = 2

What can a fixed income buy? Change a price, then check the budget and the marginal utilities. Check the selected family and units before interpreting slope or height.

## demand-path · Individual demand

Consumer theory → Consumer choice → Individual demand · [index.html#graph=demand-path](../index.html#graph=demand-path)

2-2 p.13, 7-1 p.203 · (7-1), (7-2)

Vary price or income from 20% to 200% of baseline. Individual demand plots (x,pₓ), Engel plots (I,x). Consumption paths plot optimal (x,y). Default x=60/pₓ.

Axes X (units) × Price ($). Limits [left, right, bottom, top] [0.0, 82.5, 0.0, 8.8]. Legend — Marshallian choices #008582 solid.

Model inputs · ctype = 0 · ca = 0.5 · cb = 0.5 · cA = 1 · I = 120 · px = 4 · py = 2 · dpath = 0 · px2 = 6 · angle = 35 · tilt = 32

Outputs · Optimal x = 15 · Optimal y = 30 · Utility = 21.2132034 · MRS = 2

What can a fixed income buy? Change a price, then check the budget and the marginal utilities. Check the selected family and units before interpreting slope or height.

## utility-surface · Utility surface

Consumer theory → Consumer choice → Utility surface · [index.html#graph=utility-surface](../index.html#graph=utility-surface)

2-2 p.13, 7-1 p.203 · (7-1), (7-2)

Draw $p_x x+p_y y=I$ between $(I/p_x,0)$ and $(0,I/p_y)$. Shade the budget triangle. For $U=Ax^a y^b$ plot $y=(U/Ax^a)^{1/b}$ where the denominator is $A$ times $x^a$. At the interior optimum $x=aI/((a+b)p_x),y=bI/((a+b)p_y)$. For substitutes compare $a/p_x$ with $b/p_y$. Equality gives a segment of solutions.

Axes x × y × U over [0,X] × [0,Y], X,Y = [33.6, 67.2]. Legend — Utility surface #008582 solid. Projected coordinates · x ∈ [0, 33.6], y ∈ [0, 67.2], U ∈ [0, 47.51758]

Model inputs · ctype = 0 · ca = 0.5 · cb = 0.5 · cA = 1 · I = 120 · px = 4 · py = 2 · dpath = 0 · px2 = 6 · angle = 35 · tilt = 32

Outputs · Optimal x = 15 · Optimal y = 30 · Utility = 21.2132034 · MRS = 2

What can a fixed income buy? Change a price, then check the budget and the marginal utilities. Check the selected family and units before interpreting slope or height.

## common-prices · Utility maximization

Consumer theory → Two consumers → Utility maximization · [index.html#graph=common-prices](../index.html#graph=common-prices)

2-2 p.13, 7-1 p.203 · (7-2), (7-3)

Draw $p_x x+p_y y=I$ between $(I/p_x,0)$ and $(0,I/p_y)$. Shade the budget triangle. For $U=Ax^a y^b$ plot $y=(U/Ax^a)^{1/b}$ where the denominator is $A$ times $x^a$. At the interior optimum $x=aI/((a+b)p_x),y=bI/((a+b)p_y)$. For substitutes compare $a/p_x$ with $b/p_y$. Equality gives a segment of solutions. Repeat for J with II’s own weights. This overlays two personal coordinate systems, unlike a box.

Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 33.6, 0.0, 67.2]. Legend — Budget set #2961da fill, Budget #758398 solid, I · utility #2961da solid, II · budget #d96a27 dash 5 5, II · utility #d96a27 solid. Points — I (15, 30) #2961da circle, II (17.5, 15) #d96a27 circle. Drag I to change income.

Model inputs · ctype = 0 · ca = 0.5 · cb = 0.5 · cA = 1 · I = 120 · px = 4 · py = 2 · c2type = 0 · c2a = 0.7 · c2b = 0.3 · c2A = 1 · I2 = 100

Outputs · Optimal x = 15 · Optimal y = 30 · Utility = 21.2132034 · MRS = 2 · II x = 17.5 · II y = 15 · II MRS = 2

Must people choose the same bundle at common prices? Compare the two chosen bundles and the two marginal rates. Check the selected family and units before interpreting slope or height.

## utility-slice · Two-good slice

Consumer theory → Consumption vector → Two-good slice · [index.html#graph=utility-slice](../index.html#graph=utility-slice)

2-7 p.30, 7-1 p.203 · (7-1)

Default z is the geometric mean of all coordinates. Draw levels 0.85z,z,1.15z with all but the selected two coordinates held fixed.

Axes Leisure (h) × Good 2. Limits [left, right, bottom, top] [0.0, 60.0, 0.0, 60.0]. Legend — U = 7.61839 #758398 solid, U = 8.96281 #2961da solid, U = 10.30723 #758398 solid. Points — q (8, 9) #2961da circle. Other coordinates are held fixed.

Model inputs · n = 3 · vtype = 0 · vj = 0 · vk = 1 · v0 = 8 · v1 = 9 · v2 = 10 · angle = 35 · tilt = 32

Outputs · Goods = 3 · Utility = 8.96280949

Which goods enter the ranking? Choose two slice axes. Hold all other quantities fixed. Check the selected family and units before interpreting slope or height.

## vector-surface · Utility surface

Consumer theory → Consumption vector → Utility surface · [index.html#graph=vector-surface](../index.html#graph=vector-surface)

2-7 p.30, 7-1 p.203 · (7-1)

Default z is the geometric mean of all coordinates. Draw levels 0.85z,z,1.15z with all but the selected two coordinates held fixed.

Axes Leisure (h) × Good 2 × U over [0,X] × [0,Y], X,Y = [60, 60]. Legend — Utility surface #008582 solid. Projected coordinates · Leisure (h) ∈ [0, 60], Good 2 ∈ [0, 60], U ∈ [0, 33.01927]

Model inputs · n = 3 · vtype = 0 · vj = 0 · vk = 1 · v0 = 8 · v1 = 9 · v2 = 10 · angle = 35 · tilt = 32

Outputs · Goods = 3 · Utility = 8.96280949

Which goods enter the ranking? Choose two slice axes. Hold all other quantities fixed. Check the selected family and units before interpreting slope or height.

## work-choice · Work and consumption

Consumer theory → Work & leisure → Work and consumption · [index.html#graph=work-choice](../index.html#graph=work-choice)

2-5 pp.23–24 · (7-1), (7-2), (7-14)

C=(w(T−L)+V)/p. Endpoints are (0,(wT+V)/p) and (T,V/p). For half powers choose L=min(T,(wT+V)/(2w)).

Axes Leisure (h) × Consumption (units). Limits [left, right, bottom, top] [0.0, 24.0, 0.0, 105.6]. Legend — Time budget #758398 solid, Utility #2961da solid. Points — L (12, 48) #2961da circle.

Model inputs · time = 24 · wage = 4 · other = 0 · pc = 1 · hourtype = 0 · houra = 0.5 · hourb = 0.5 · hourA = 1

Outputs · Leisure = 12 · Hours = 12 · Consumption = 48 · Real wage = 4

How costly is another hour of leisure? Compare the real wage and the slope of the time budget. Check the selected family and units before interpreting slope or height.

## cost-minimum · Cost minimization

Theory of the firm → Cost & profit → Cost minimization · [index.html#graph=cost-minimum](../index.html#graph=cost-minimum)

3-2 p.50, 3-3 p.56 · (7-6), (7-7), (7-9), (7-10)

At $Q=AL^aK^b$ plot $K=(Q/(AL^a))^{1/b}$ and $K=(VC-wL)/r$. The expansion ray has $K/L=bw/(ar)$. With equal half powers $L=Q\sqrt{r/w}/A,K=Q\sqrt{w/r}/A$. At target 10 with factor prices 2 and 8, intercepts are 40 and 10. C=(20,5). Conditional cost is well-defined even with unbounded profits.

Axes Labor L (h) × Capital K (units). Limits [left, right, bottom, top] [0.0, 45.2, 0.0, 11.3]. Legend — Other output levels #758398 dash 3 5, Target isoquant #008582 solid, Isocost #758398 dash 6 4, Expansion path #8956c9 dash 4 5. Points — C (20, 5) #008582 circle. Labor is the horizontal input.

Model inputs · ttype = 0 · ta = 0.5 · tb = 0.5 · tA = 1 · Q = 10 · w = 2 · rent = 8 · out = 9 · fc = 0 · angle = 35 · tilt = 32

Outputs · Output = 10 · MPL = 0.25 · MPK = 1 · Labor = 20 · Capital = 5 · Variable cost = 80 · MRTS = 0.25 · AP labor = 0.5 · AP capital = 2 · Scale degree = 1 · Elasticity σ = 1 · AC = 8 · AVC = 8 · AFC = 0 · MC = 8

What is the cheapest way to reach the output target? Change the wage. Compare MRTS with the factor price ratio. Check the selected family and units before interpreting slope or height.

## product-curves · Total and marginal product

Theory of the firm → Cost & profit → Total and marginal product · [index.html#graph=product-curves](../index.html#graph=product-curves)

3-2 p.50, 3-3 p.56 · (7-6), (7-7), (7-9), (7-10)

Hold capital fixed and plot Q=AL^aK^b, AP=Q/L and MP=aQ/L. Ratios at zero need limits.

Axes Labor (h) × Output or units/h. Limits [left, right, bottom, top] [0.0, 40.0, 0.0, 30.0]. Legend — Total #008582 solid, Marginal #8956c9 dash 6 3, Average #c18b16 solid. Hold K fixed. Falling MPL indicates diminishing returns.

Model inputs · ttype = 0 · ta = 0.5 · tb = 0.5 · tA = 1 · Q = 10 · w = 2 · rent = 8 · out = 9 · fc = 0 · angle = 35 · tilt = 32

Outputs · Output = 10 · MPL = 0.25 · MPK = 1 · Labor = 20 · Capital = 5 · Variable cost = 80 · MRTS = 0.25 · AP labor = 0.5 · AP capital = 2 · Scale degree = 1 · Elasticity σ = 1 · AC = 8 · AVC = 8 · AFC = 0 · MC = 8

What is the cheapest way to reach the output target? Change the wage. Compare MRTS with the factor price ratio. Check the selected family and units before interpreting slope or height.

## cost-schedules · Cost schedules

Theory of the firm → Cost & profit → Cost schedules · [index.html#graph=cost-schedules](../index.html#graph=cost-schedules)

3-2 p.50, 3-3 p.56 · (7-6), (7-7), (7-9), (7-10)

VC(q)=VC(1)q^(1/(a+b)). TC=VC+FC. Divide TC, VC and FC by q for the averages. MC=VC/((a+b)q). Axis combines levels and per-unit costs.

Axes Output (units) × Cost ($ or $/unit). Limits [left, right, bottom, top] [0.0, 20.0, 0.0, 160.0]. Legend — TC #2961da solid, VC #008582 dash 6 4, FC #758398 solid, AC #8956c9 dash 6 4, AVC #d96a27 solid, AFC #c18b16 dash 6 4, MC #cc434f solid.

Model inputs · ttype = 0 · ta = 0.5 · tb = 0.5 · tA = 1 · Q = 10 · w = 2 · rent = 8 · out = 9 · fc = 0 · angle = 35 · tilt = 32

Outputs · Output = 10 · MPL = 0.25 · MPK = 1 · Labor = 20 · Capital = 5 · Variable cost = 80 · MRTS = 0.25 · AP labor = 0.5 · AP capital = 2 · Scale degree = 1 · Elasticity σ = 1 · AC = 8 · AVC = 8 · AFC = 0 · MC = 8

What is the cheapest way to reach the output target? Change the wage. Compare MRTS with the factor price ratio. Check the selected family and units before interpreting slope or height.

## production-surface · Production surface

Theory of the firm → Cost & profit → Production surface · [index.html#graph=production-surface](../index.html#graph=production-surface)

3-2 p.50, 3-3 p.56 · (7-6), (7-7), (7-9), (7-10)

At $Q=AL^aK^b$ plot $K=(Q/(AL^a))^{1/b}$ and $K=(VC-wL)/r$. The expansion ray has $K/L=bw/(ar)$. With equal half powers $L=Q\sqrt{r/w}/A,K=Q\sqrt{w/r}/A$. At target 10 with factor prices 2 and 8, intercepts are 40 and 10. C=(20,5). Conditional cost is well-defined even with unbounded profits.

Axes L × K × Q over [0,X] × [0,Y], X,Y = [45.199999999999996, 11.299999999999999]. Legend — Production surface #008582 solid. Projected coordinates · L ∈ [0, 45.2], K ∈ [0, 11.3], Q ∈ [0, 22.6]

Model inputs · ttype = 0 · ta = 0.5 · tb = 0.5 · tA = 1 · Q = 10 · w = 2 · rent = 8 · out = 9 · fc = 0 · angle = 35 · tilt = 32

Outputs · Output = 10 · MPL = 0.25 · MPK = 1 · Labor = 20 · Capital = 5 · Variable cost = 80 · MRTS = 0.25 · AP labor = 0.5 · AP capital = 2 · Scale degree = 1 · Elasticity σ = 1 · AC = 8 · AVC = 8 · AFC = 0 · MC = 8

What is the cheapest way to reach the output target? Change the wage. Compare MRTS with the factor price ratio. Check the selected family and units before interpreting slope or height.

## net-output · Cost minimization

Theory of the firm → Net output → Cost minimization · [index.html#graph=net-output](../index.html#graph=net-output)

3-6 p.73, 7-1 p.205 · (7-6), (7-7)

At $Q=AL^aK^b$ plot $K=(Q/(AL^a))^{1/b}$ and $K=(VC-wL)/r$. The expansion ray has $K/L=bw/(ar)$. With equal half powers $L=Q\sqrt{r/w}/A,K=Q\sqrt{w/r}/A$. At target 10 with factor prices 2 and 8, intercepts are 40 and 10. C=(20,5). Conditional cost is well-defined even with unbounded profits. Axes are positive input magnitudes. Negate them when writing net outputs.

Axes Labor L (h) × Capital K (units). Limits [left, right, bottom, top] [0.0, 45.2, 0.0, 11.3]. Legend — Other output levels #758398 dash 3 5, Target isoquant #008582 solid, Isocost #758398 dash 6 4, Expansion path #8956c9 dash 4 5. Points — C (20, 5) #008582 circle. Labor is the horizontal input.

Model inputs · ttype = 0 · ta = 0.5 · tb = 0.5 · tA = 1 · Q = 10 · w = 2 · rent = 8 · out = 9 · fc = 0 · sign = 0 · angle = 35 · tilt = 32

Outputs · Output = 10 · MPL = 0.25 · MPK = 1 · Labor = 20 · Capital = 5 · Variable cost = 80 · MRTS = 0.25 · AP labor = 0.5 · AP capital = 2 · Scale degree = 1 · Elasticity σ = 1 · AC = 8 · AVC = 8 · AFC = 0 · MC = 8

How do purchases enter signed profit? Switch notation and check the sign of each input. Check the selected family and units before interpreting slope or height.

## net-products · Total and marginal product

Theory of the firm → Net output → Total and marginal product · [index.html#graph=net-products](../index.html#graph=net-products)

3-6 p.73, 7-1 p.205 · (7-6), (7-7)

Hold capital fixed and plot Q=AL^aK^b, AP=Q/L and MP=aQ/L. Ratios at zero need limits.

Axes Labor (h) × Output or units/h. Limits [left, right, bottom, top] [0.0, 40.0, 0.0, 30.0]. Legend — Total #008582 solid, Marginal #8956c9 dash 6 3, Average #c18b16 solid. Hold K fixed. Falling MPL indicates diminishing returns.

Model inputs · ttype = 0 · ta = 0.5 · tb = 0.5 · tA = 1 · Q = 10 · w = 2 · rent = 8 · out = 9 · fc = 0 · sign = 0 · angle = 35 · tilt = 32

Outputs · Output = 10 · MPL = 0.25 · MPK = 1 · Labor = 20 · Capital = 5 · Variable cost = 80 · MRTS = 0.25 · AP labor = 0.5 · AP capital = 2 · Scale degree = 1 · Elasticity σ = 1 · AC = 8 · AVC = 8 · AFC = 0 · MC = 8

How do purchases enter signed profit? Switch notation and check the sign of each input. Check the selected family and units before interpreting slope or height.

## net-costs · Cost schedules

Theory of the firm → Net output → Cost schedules · [index.html#graph=net-costs](../index.html#graph=net-costs)

3-6 p.73, 7-1 p.205 · (7-6), (7-7)

VC(q)=VC(1)q^(1/(a+b)). TC=VC+FC. Divide TC, VC and FC by q for the averages. MC=VC/((a+b)q). Axis combines levels and per-unit costs.

Axes Output (units) × Cost ($ or $/unit). Limits [left, right, bottom, top] [0.0, 20.0, 0.0, 160.0]. Legend — TC #2961da solid, VC #008582 dash 6 4, FC #758398 solid, AC #8956c9 dash 6 4, AVC #d96a27 solid, AFC #c18b16 dash 6 4, MC #cc434f solid.

Model inputs · ttype = 0 · ta = 0.5 · tb = 0.5 · tA = 1 · Q = 10 · w = 2 · rent = 8 · out = 9 · fc = 0 · sign = 0 · angle = 35 · tilt = 32

Outputs · Output = 10 · MPL = 0.25 · MPK = 1 · Labor = 20 · Capital = 5 · Variable cost = 80 · MRTS = 0.25 · AP labor = 0.5 · AP capital = 2 · Scale degree = 1 · Elasticity σ = 1 · AC = 8 · AVC = 8 · AFC = 0 · MC = 8

How do purchases enter signed profit? Switch notation and check the sign of each input. Check the selected family and units before interpreting slope or height.

## net-surface · Production surface

Theory of the firm → Net output → Production surface · [index.html#graph=net-surface](../index.html#graph=net-surface)

3-6 p.73, 7-1 p.205 · (7-6), (7-7)

At $Q=AL^aK^b$ plot $K=(Q/(AL^a))^{1/b}$ and $K=(VC-wL)/r$. The expansion ray has $K/L=bw/(ar)$. With equal half powers $L=Q\sqrt{r/w}/A,K=Q\sqrt{w/r}/A$. At target 10 with factor prices 2 and 8, intercepts are 40 and 10. C=(20,5). Conditional cost is well-defined even with unbounded profits. Axes are positive input magnitudes. Negate them when writing net outputs.

Axes L × K × Q over [0,X] × [0,Y], X,Y = [45.199999999999996, 11.299999999999999]. Legend — Production surface #008582 solid. Projected coordinates · L ∈ [0, 45.2], K ∈ [0, 11.3], Q ∈ [0, 22.6]

Model inputs · ttype = 0 · ta = 0.5 · tb = 0.5 · tA = 1 · Q = 10 · w = 2 · rent = 8 · out = 9 · fc = 0 · sign = 0 · angle = 35 · tilt = 32

Outputs · Output = 10 · MPL = 0.25 · MPK = 1 · Labor = 20 · Capital = 5 · Variable cost = 80 · MRTS = 0.25 · AP labor = 0.5 · AP capital = 2 · Scale degree = 1 · Elasticity σ = 1 · AC = 8 · AVC = 8 · AFC = 0 · MC = 8

How do purchases enter signed profit? Switch notation and check the sign of each input. Check the selected family and units before interpreting slope or height.

## producer-rates · Isoquants

Theory of the firm → Producer rates → Isoquants · [index.html#graph=producer-rates](../index.html#graph=producer-rates)

7-1 p.205 · (7-7)

Two inputs use k=y(x/j)^A through (x,y) with RTS=Ay/x. Two outputs use k=Ay√(1−j²/400). A single positive input produces k=A√(jy). Compare derivatives with the price slope.

Axes Activity j (units) × Activity k (units). Limits [left, right, bottom, top] [0.0, 24.0, 0.0, 35.0]. Legend — Firm 1 #008582 solid, Price slope #758398 dash 6 5. Points — I (6, 10) #008582 circle.

Model inputs · rateMode = 0 · r1 = 2 · r2 = 4 · tech0 = 1 · rx0 = 6 · ry0 = 10

Outputs · pⱼ / pₖ = 0.5 · Firm 1 = 1.66666667

Which signed derivative matches the price ratio? Switch the pair of activities and compare the slopes. Check the selected family and units before interpreting slope or height.

## common-rates · Isoquants

Theory of the firm → Two firms → Isoquants · [index.html#graph=common-rates](../index.html#graph=common-rates)

7-1 p.205 · (7-7), (7-8)

Two inputs use k=y(x/j)^A through (x,y) with RTS=Ay/x. Two outputs use k=Ay√(1−j²/400). A single positive input produces k=A√(jy). Compare derivatives with the price slope. Repeat independently for the second producer.

Axes Activity j (units) × Activity k (units). Limits [left, right, bottom, top] [0.0, 24.0, 0.0, 35.0]. Legend — Firm 1 #008582 solid, Price slope #758398 dash 6 5, Firm 2 #8956c9 solid. Points — I (6, 10) #008582 circle, II (7, 10) #8956c9 circle.

Model inputs · rateMode = 0 · r1 = 2 · r2 = 4 · tech0 = 1 · rx0 = 6 · ry0 = 10 · tech1 = 2 · rx1 = 7 · ry1 = 10

Outputs · pⱼ / pₖ = 0.5 · Firm 1 = 1.66666667 · Firm 2 = 2.85714286

Do both firms face the same trade-off? Match the two local rates, then compare them with prices. Check the selected family and units before interpreting slope or height.

## commodity-market · Commodity market

Market equilibrium → Commodity market → Commodity market · [index.html#graph=commodity-market](../index.html#graph=commodity-market)

4-4 p.95 · (7-2), (7-10)

Demand Q=a−bP and supply Q=N(c+dP). E has P=(a−Nc)/(b+Nd). At defaults P=20, Q=60. Shade the two triangles bounded by price and inverse curves. Negative inverse supply prices are included in the area convention.

Axes Quantity (units) × Price ($). Limits [left, right, bottom, top] [0.0, 114.0, -10.0, 56.0]. Legend — Consumer surplus #2961da fill, Producer surplus #008582 fill, Demand #2961da solid, Supply #008582 solid, Trial #758398 dash 6 5. Points — E (60, 20) #10855f circle. Drag E to shift intercepts. Surplus includes negative MC when c > 0.

Model inputs · ma = 100 · mb = 2 · mc0 = 20 · md = 2 · mn = 1 · mt = 15

Outputs · Trial price = 15 · Excess demand = 20 · Price = 20 · Quantity = 60 · CS = 900 · PS = 900

Which price clears this market? Vary the trial price until demand equals supply. Check the selected family and units before interpreting slope or height.

## factor-market · Factor-market clearing

Market equilibrium → Factor markets → Factor-market clearing · [index.html#graph=factor-market](../index.html#graph=factor-market)

4-6 p.108 · (7-7), (7-10)

For factor stock X, Z=PA N(LK/N²)^(1/3)/3. Inverse demand is (Z/X)(X/x)^(2/3). Supply is vertical at X.

Axes Total factor (units) × Factor price ($). Limits [left, right, bottom, top] [0.0, 80.0, 0.0, 10.1639636]. Legend — Value product #008582 solid, Fixed supply #d96a27 solid. Points — E (40, 3.38798786) #10855f circle.

Model inputs · fp = 5 · fa = 4 · fn = 3 · fl = 40 · fk = 70 · fm = 0 · ft = 2

Outputs · Wage = 3.38798786 · Rental = 1.93599306 · Trial demand = 88.1917104

What determines the wage and rental? Compare derived demand with fixed factor supply. Check the selected family and units before interpreting slope or height.

## monopoly-pricing · Monopoly comparison

Market equilibrium → Monopoly → Monopoly comparison · [index.html#graph=monopoly-pricing](../index.html#graph=monopoly-pricing)

6-1 p.167 · (7-12), (7-13)

P=(a−Q)/b, MR=(a−2Q)/b. Draw horizontal MC. M has Q=(a−bMC)/2. C has twice this quantity. Shade the lost-surplus triangle.

Axes Quantity × Price ($). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 55.0]. Legend — Lost surplus #cc434f fill, Demand #2961da solid, MR #8956c9 dash 5 4, MC #008582 solid. Points — M (40, 30) #cc434f circle, C (80, 10) #10855f circle. Supplementary · Chapter 6

Model inputs · ma = 100 · mb = 2 · mm = 10

Outputs · P monopoly = 30 · Markup = 20 · Deadweight loss = 400

Why can a monopolist restrict output? Compare the MR and price intersections with marginal cost. Check the selected family and units before interpreting slope or height.

## stationary-points · Stationary points and boundaries

Mathematics → One variable → Stationary points and boundaries · [index.html#graph=stationary-points](../index.html#graph=stationary-points)

Appendix pp.263–267, 7-1 p.208 · (7-2), (7-7)

Default f(x)=a(x−b)². Tangent at x₀ is f(x₀)+2a(x₀−b)(x−x₀). Compare stationary points with both endpoints on [0.1,6].

Axes x (units) × f(x). Limits [left, right, bottom, top] [0.1, 6.0, -1.35, 10.35]. Legend — a(x−b)² #2961da solid, Tangent #d96a27 dash 6 4. Points — x (3, 0) #2961da circle. Domain [0.1, 6] · extrema estimated using 901 samples plus b.

Model inputs · function = 1 · slope = 1 · bend = 3 · arg = 3

Outputs · f(x) = 0 · First derivative = 0 · Second derivative = 2

Is a stationary point sufficient? Inspect curvature and compare both endpoints. Check the selected family and units before interpreting slope or height.

## quadratic-contours · Quadratic contours

Mathematics → Constrained optimization → Quadratic contours · [index.html#graph=quadratic-contours](../index.html#graph=quadratic-contours)

Appendix pp.269–274 · (7-4), (7-9)

Default f=6x+4y−(ax²+by²)/2+cxy. Plot levels around f(D) and line y=R−x. Compare both endpoints and feasible stationary points. Plane z=f(D)+∇f(D)·((x,y)−D).

Axes x (units) × y (units). Limits [left, right, bottom, top] [0.0, 10.0, 0.0, 10.0]. Legend — Level 5 #758398 solid, Level 15 #2961da solid, Level 25 #758398 solid, Resource limit #008582 solid. Points — D (3, 4) #2961da circle, S (4.4, 3.6) #10855f circle.

Model inputs · h1 = 2 · h2 = 2 · h3 = 0.5 · hx = 3 · hy = 4 · hr = 8 · dir = 30 · angle = 35 · tilt = 32

Outputs · Gradient = (2, -2.5) · dy/dx = 0.8 · Directional rate = 0.482050808 · det H = 3.75

How does the constraint change curvature? Compare stationary points and feasible endpoints. Check the selected family and units before interpreting slope or height.

## tangent-plane · Surface and tangent plane

Mathematics → Constrained optimization → Surface and tangent plane · [index.html#graph=tangent-plane](../index.html#graph=tangent-plane)

Appendix pp.269–274 · (7-4), (7-9)

Default f=6x+4y−(ax²+by²)/2+cxy. Plot levels around f(D) and line y=R−x. Compare both endpoints and feasible stationary points. Plane z=f(D)+∇f(D)·((x,y)−D).

Axes x × y × f over [0,X] × [0,Y], X,Y = [10, 10]. Legend — Surface and tangent plane #008582 solid, Tangent plane #d96a27 solid. Projected coordinates · x ∈ [0, 10], y ∈ [0, 10], f ∈ [-60, 17.04]

Model inputs · h1 = 2 · h2 = 2 · h3 = 0.5 · hx = 3 · hy = 4 · hr = 8 · dir = 30 · angle = 35 · tilt = 32

Outputs · Gradient = (2, -2.5) · dy/dx = 0.8 · Directional rate = 0.482050808 · det H = 3.75

How does the constraint change curvature? Compare stationary points and feasible endpoints. Check the selected family and units before interpreting slope or height.

## dependency-graph · Equation dependencies

Dependency graph → Equation dependencies · [index.html#graph=dependency-graph](../index.html#graph=dependency-graph)

Supplementary map · (7-1), (7-2), (7-3), (7-4), (7-5), (7-6), (7-7), (7-8), (7-9), (7-10), (7-11), (7-12), (7-13), (7-14)

Directed prerequisite network. Position has no economic units. Arrows run from a requirement to a consequence. Blue highlights the selected neighborhood. Changing layout does not change mathematical entailment.

Axes layout X × layout Y. Limits [left, right, bottom, top] [0.0, 1100.0, 0.0, 690.0]. Legend — Prerequisite → dependent result · blue indicates the selected relationships. Drag a node, pan the background or select an equation.

Model inputs · layout = 0 · chapter = 0 · edge = 0 · focus = 0 · isolate = 0 · to = 10

Outputs · Read the diagram and diagnostic table.

Which assumptions support this result? Select a node and follow the highlighted dependencies. Check the selected family and units before interpreting slope or height.

## sensitivity · x sensitivity

Comparative statics → x sensitivity · [index.html#graph=sensitivity](../index.html#graph=sensitivity)

Supplementary analysis · (7-2), (7-9), (7-14)

Default X demand x=αI/((α+β)pₓ). Evaluate the selected response across one or two controls. Dashed A is the saved reference and solid B the modified case. Heatmap shading normalizes the response by the sampled maximum.

Axes I × x. Limits [left, right, bottom, top] [5.0, 300.0, 0.0, 41.25]. Legend — A · original #758398 dash 7 5, B · modified #2961da solid. Points — A (120, 15) #758398 circle, B (120, 15) #2961da circle.

Model inputs · cmp = 0 · vary = 0 · vary2 = 1 · cmp0p0 = 120 · cmp0p1 = 4 · cmp0p2 = 2 · cmp0p3 = 0.5 · cmp0p4 = 0.5

Outputs · Read the diagram and diagnostic table.

How sensitive is the result? Capture A, change one determinant and compare B. Check the selected family and units before interpreting slope or height.

## sensitivity-map · x heatmap

Comparative statics → x heatmap · [index.html#graph=sensitivity-map](../index.html#graph=sensitivity-map)

Supplementary analysis · (7-2), (7-9), (7-14)

Default X demand x=αI/((α+β)pₓ). Evaluate the selected response across one or two controls. Dashed A is the saved reference and solid B the modified case. Heatmap shading normalizes the response by the sampled maximum.

Axes I × px. Limits [left, right, bottom, top] [5.0, 300.0, 0.5, 20.0]. Legend — Low #758398 solid, High #2961da solid. Light to dark · 0 to 286.59091

Model inputs · cmp = 0 · vary = 0 · vary2 = 1 · cmp0p0 = 120 · cmp0p1 = 4 · cmp0p2 = 2 · cmp0p3 = 0.5 · cmp0p4 = 0.5

Outputs · Read the diagram and diagnostic table.

How sensitive is the result? Capture A, change one determinant and compare B. Check the selected family and units before interpreting slope or height.

## competitive-pricing · Relative prices and costs

Welfare economics → 7-10 → Relative prices and costs · [index.html#graph=competitive-pricing](../index.html#graph=competitive-pricing)

7-1 p.207 · (7-10)

Plot (pₖ,pⱼ) and (r/MPₖ,r/MPⱼ). The ray through zero has slope MPₖ/MPⱼ. Either point can coincide. A common κ keeps the slope while scaling both coordinates.

Axes Price of k ($/unit) × Price of j ($/unit). Limits [left, right, bottom, top] [0.0, 3.9, 0.0, 2.6]. Legend — MC ratio #008582 solid. Points — MC (3, 2) #10855f circle, P (3, 2) #2961da circle. The ray preserves the output price ratio.

Model inputs · r = 12 · priceTech = 0 · mp = 6 · mpb = 4 · pj = 2 · pk = 3

Outputs · MCⱼ = 2 · MCₖ = 3 · pⱼ / pₖ = 0.666666667 · MCⱼ / MCₖ = 0.666666667 · Price j = 2 · Price k = 3 · Real wage = 6

Does each factor earn its value product? Set offered prices to cost and inspect both hiring decisions. Check the selected family and units before interpreting slope or height.

## efficiency-chain · Relative prices and costs

Welfare economics → 7-11 → Relative prices and costs · [index.html#graph=efficiency-chain](../index.html#graph=efficiency-chain)

7-1 p.207 · (7-10), (7-11)

Plot (pₖ,pⱼ) and (r/MPₖ,r/MPⱼ). The ray through zero has slope MPₖ/MPⱼ. Either point can coincide. A common κ keeps the slope while scaling both coordinates.

Axes Price of k ($/unit) × Price of j ($/unit). Limits [left, right, bottom, top] [0.0, 3.9, 0.0, 2.6]. Legend — MC ratio #008582 solid. Points — MC (3, 2) #10855f circle, P (3, 2) #2961da circle. The ray preserves the output price ratio.

Model inputs · r = 12 · mp = 6 · mpb = 4

Outputs · MCⱼ = 2 · MCₖ = 3 · pⱼ / pₖ = 0.666666667 · MCⱼ / MCₖ = 0.666666667 · Price j = 2 · Price k = 3 · Real wage = 6

Why does the common factor price cancel? Change r and compare the two ratios. Check the selected family and units before interpreting slope or height.

## relative-costs · Relative prices and costs

Welfare economics → 7-12 → Relative prices and costs · [index.html#graph=relative-costs](../index.html#graph=relative-costs)

7-1 p.207 · (7-11), (7-12)

Plot (pₖ,pⱼ) and (r/MPₖ,r/MPⱼ). The ray through zero has slope MPₖ/MPⱼ. Either point can coincide. A common κ keeps the slope while scaling both coordinates.

Axes Price of k ($/unit) × Price of j ($/unit). Limits [left, right, bottom, top] [0.0, 11.7, 0.0, 7.8]. Legend — MC ratio #008582 solid. Points — MC (3, 2) #10855f circle, P (9, 6) #2961da circle. The ray preserves the output price ratio.

Model inputs · r = 12 · mp = 6 · mpb = 4 · k = 3

Outputs · MCⱼ = 2 · MCₖ = 3 · pⱼ / pₖ = 0.666666667 · MCⱼ / MCₖ = 0.666666667 · Price j = 6 · Price k = 9 · Real wage = 2

Can output price ratios conceal a wedge? Change the multiplier while holding technology fixed. Check the selected family and units before interpreting slope or height.

## proportional-pricing · Relative prices and costs

Welfare economics → 7-13 → Relative prices and costs · [index.html#graph=proportional-pricing](../index.html#graph=proportional-pricing)

7-1 p.207 · (7-12), (7-13)

Plot (pₖ,pⱼ) and (r/MPₖ,r/MPⱼ). The ray through zero has slope MPₖ/MPⱼ. Either point can coincide. A common κ keeps the slope while scaling both coordinates.

Axes Price of k ($/unit) × Price of j ($/unit). Limits [left, right, bottom, top] [0.0, 11.7, 0.0, 7.8]. Legend — MC ratio #008582 solid. Points — MC (3, 2) #10855f circle, P (9, 6) #2961da circle. The ray preserves the output price ratio.

Model inputs · r = 12 · mp = 6 · mpb = 4 · k = 3

Outputs · MCⱼ = 2 · MCₖ = 3 · pⱼ / pₖ = 0.666666667 · MCⱼ / MCₖ = 0.666666667 · Price j = 6 · Price k = 9 · Real wage = 2

Does proportional pricing suffice? Compare the price point with marginal cost on the same ray. Check the selected family and units before interpreting slope or height.

## labor-wedge · Labor–leisure wedge

Pareto efficiency → Labor & leisure → Labor–leisure wedge · [index.html#graph=labor-wedge](../index.html#graph=labor-wedge)

7-1 p.207 · (7-13), (7-14)

Through A=(L,c), c=(r(T−L)+V)/p, draw y=c+(L−x)r/p and y=c+(L−x)MP. At L−1 mark B and the vertical wedge. This is a local technology anchored at A.

Axes Leisure L (h) × Consumption (units). Limits [left, right, bottom, top] [0.0, 16.0, 0.0, 66.3333333]. Legend — Budget and compensation #2961da solid, Technology through A #008582 dash 7 4, Wedge #cc434f solid. Points — A (8, 17.3333333) #2961da circle, B (7, 23.3333333) #008582 circle. One additional hour · local technology anchored at A

Model inputs · r = 12 · mp = 6 · k = 3 · T = 16 · leisure = 8 · V = 8

Outputs · Hours worked = 8 · Consumption = 17.3333333 · Real wage = 2 · Surplus / h = 4

What does one more hour of work release? Compare the two slopes one hour left of A. Check the selected family and units before interpreting slope or height.

# 7. Complete Parameter Dictionary

Each key is scoped to the named model. A slider offers an educational window. The adjacent number field accepts other values in the applicable mathematical domain. Default and example coincide. Categorical codes are zero-based. Changing categories may replace dependent controls. Bounds shown here use default stocks, prices and families. See §8 for exact scenario settings. Output lists indicate the model readouts to inspect, including quantities that can remain invariant. Derivatives and percentage changes have no intrinsic meaning for menu codes.

In any CES family 0 < α < 1 and ρ < 1. The implicit second weight is 1−α. Under Cobb–Douglas each exponent is positive. Only α/(α+β) is the corresponding income share. In a minimum technology larger coefficients lower required quantities for a fixed target. At zero log arguments the relationship is undefined. Box targets lie between zero and II’s full-stock value. The quadratic output cap is 25A(α²+β²). At fixed L₂ with spare capacity, 0 ≤ L₁ ≤ T−L₂, with equality under full use. There is no feasible L₁ when L₂>T. The split-shift option intersects this range with [0,2] ∪ [5,∞).

Each editable matrix coefficient Aᵢⱼ, Bⱼᵢ and vᵢ is real, initially 3 on A’s diagonal and 1 off diagonal, B the rectangular identity and v all ones. No slider applies to cells. Use small finite values such as 1, avoid blank or nonnumeric entries. A singular A is valid but inversion fails. ΔAᵢⱼ shifts row i of AB by Δ times row j of B. Graph bounds require finite left < right and bottom < top. A custom slider requires ordered endpoints within one feasible interval and a positive step no larger than the span. Camera settings change the projection only.

## Pareto efficiency → Resource constraints · resources

Dependent readouts · Firm I, Firm II, Unused hours

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| resTotal | T · Available labor | T | h | 100 | [100, +∞) | 1–250 / 1 | Available labor across firms. More expands capacity. Less can make a fixed commitment impossible. Total must cover all independently committed hours. For full use it equals their sum. | −1 below lower bound | (7-9) · resource-budget |
| resPolicy | Utilization rule | resPolicy | option | 1 | [0, 3] ∩ ℤ | Menu | Choose utilization rule from Derived II, Fixed II · spare allowed, Fixed II · full use, Fixed II · split shifts. This is a categorical switch. Its index is not an economic magnitude. Compare a derived allocation, fixed use and full utilization. Select a listed option. | code 4 absent | (7-9) · resource-budget |
| resB | L₂ · Fixed II | L₂ | h | 30 | [0, 30] | 0–100 / 1 | Hours reserved for II. A higher commitment reduces I’s capacity. A smaller commitment frees exactly the difference. At fixed I the commitment must fit T−I. For full use select exactly T−I. Change I first to revise the split. | −1 below lower bound | (7-9) · resource-budget |
| resA | L₁ · Firm I | L₁ | h | 70 | [0, 70] | 0–100 / 1 | Firm I hours. More hours leave fewer for II or reduce idle capacity. Full use with II fixed can leave only one permissible value. I + II cannot exceed available hours. | −1 below lower bound | (7-9) · resource-budget |

## Pareto efficiency → Three margins · synthesis

Dependent readouts · Consumption gap, Production gap, Mix gap

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| sx | x₁ · Household I | x₁ | units | 25 | (0, 100) | 1–99 / 1 | Good X of household I with 50 of Y. As x rises its MRS falls while II’s rises. The reverse occurs for a decrease. Both agents must hold positive first coordinates for a finite interior ratio. | −1 below lower bound | (7-5), (7-9), (7-11) · three-margins |
| sl | L₁ · Firm I | L₁ | h | 75 | (0, 100) | 1–99 / 1 | Labor allocated to I with equal capital. A rise lowers I’s technical rate and raises II’s. Equality occurs at 50. Both agents must hold positive first coordinates for a finite interior ratio. | −1 below lower bound | (7-5), (7-9), (7-11) · three-margins |
| sm | RCS · Product choice | RCS | k/j | 0.25 | (0, +∞) | 0.05–1 / 0.05 | Compensation for one j. A higher value reduces the net surplus from conversion at a technology rate of 0.5. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-5), (7-9), (7-11) · three-margins |

## Consumer theory → Utility indices · ordinal

Dependent readouts · Optimal x, Optimal y, Trial U, Maximum U, Maximum W

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| ordtype | Preferences | ordtype | option | 0 | [0, 6] ∩ ℤ | Menu | Choose preferences from Cobb–Douglas, CES, Perfect substitutes, Perfect complements, Quasi-linear, Logarithmic, Custom. This is a categorical switch. Its index is not an economic magnitude. Change the index transformation and track the chosen bundle. Select a listed option. | code 7 absent | (7-1), (7-2) · ordinal-ranking |
| orda | α · First weight | α | ratio | 0.5 | (0, +∞) | 0.05–2 / 0.05 | First exponent α. At a household interior solution x receives α/(α+β) of expenditure. Increasing α raises this fraction and decreasing it lowers the fraction. α alone is the share only under normalization. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-1), (7-2) · ordinal-ranking |
| ordb | β · Second weight | β | ratio | 0.5 | (0, +∞) | 0.05–2 / 0.05 | Second exponent β. The Y expenditure fraction β/(α+β) rises with β and falls with a reduction. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-1), (7-2) · ordinal-ranking |
| ordA | A · Scale | A | × | 1 | (0, +∞) | 0.2–5 / 0.05 | Positive scale. Raising it scales output or the utility index up at fixed quantities. Lowering it scales down. Utility rankings are unchanged. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-1), (7-2) · ordinal-ranking |
| otherUtype | Alternative · Preferences | Alternative | option | 0 | [0, 6] ∩ ℤ | Menu | Choose alternative · preferences from Cobb–Douglas, CES, Perfect substitutes, Perfect complements, Quasi-linear, Logarithmic, Custom. This is a categorical switch. Its index is not an economic magnitude. Change the index transformation and track the chosen bundle. Select a listed option. | code 7 absent | (7-1), (7-2) · ordinal-ranking |
| otherUa | Alternative · α · First weight | α | ratio | 0.75 | (0, +∞) | 0.05–2 / 0.05 | First exponent α. At a household interior solution x receives α/(α+β) of expenditure. Increasing α raises this fraction and decreasing it lowers the fraction. α alone is the share only under normalization. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-1), (7-2) · ordinal-ranking |
| otherUb | Alternative · β · Second weight | β | ratio | 0.25 | (0, +∞) | 0.05–2 / 0.05 | Second exponent β. The Y expenditure fraction β/(α+β) rises with β and falls with a reduction. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-1), (7-2) · ordinal-ranking |
| otherUA | Alternative · A · Scale | A | × | 1 | (0, +∞) | 0.2–5 / 0.05 | Positive scale. Raising it scales output or the utility index up at fixed quantities. Lowering it scales down. Utility rankings are unchanged. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-1), (7-2) · ordinal-ranking |
| I | I · Income | I | $ | 120 | (0, +∞) | 5–500 / 1 | Money available for purchases. The constraint pₓx+pᵧy≤I shifts parallel to itself. For Cobb–Douglas each demand is proportional to I. This diagram requires positive income for nondegenerate budget axes. Zero income is a separate boundary economy. | −1 below lower bound | (7-1), (7-2) · ordinal-ranking |
| px | pₓ · X price | pₓ | $ | 4 | (0, +∞) | 0.5–20 / 0.1 | Money per X. The intercept I/pₓ falls as pₓ rises and rises when pₓ falls. The budget rotates about I/pᵧ. Demand also depends on preferences. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-1), (7-2) · ordinal-ranking |
| py | pᵧ · Y price | pᵧ | $ | 2 | (0, +∞) | 0.5–20 / 0.1 | Money per Y. Raising this price lowers the vertical intercept and flattens the budget. A reduction does the reverse. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-1), (7-2) · ordinal-ranking |
| affine | a · Scale | a | × | 2 | (0, +∞) | 0.1–8 / 0.1 | Positive scale on a transformed utility. Increasing or decreasing it changes index gaps without changing the order. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-1), (7-2) · ordinal-ranking |
| shift | b · Shift | b | index | 3 | (−∞, +∞) | -10–10 / 0.5 | Translation of an ordinal index. All levels rise or fall by the same increment. The order and demand are unchanged. Use finite values and the selected model assumptions. | blank, no finite number | (7-1), (7-2) · ordinal-ranking |
| transform | Transformation | transform | option | 0 | [0, 2] ∩ ℤ | Menu | Choose transformation from aU+b, a asinh(U)+b, aU³+b. This is a categorical switch. Its index is not an economic magnitude. Change the index transformation and track the chosen bundle. Select a listed option. | code 3 absent | (7-1), (7-2) · ordinal-ranking |
| ordShare | Trial X spending | sₓ | % | 25 | (0, 100) | 1–99 / 1 | Percent of income spent on X at the trial bundle. More X expenditure leaves less for Y and conversely. Use a trial bundle with both goods positive for log comparisons. | −1 below lower bound | (7-1), (7-2) · ordinal-ranking |
| ordrho | ρ · Substitution | ρ | index | 0 | (−∞, 1) | -3–0.95 / 0.05 | CES curvature. Higher ρ increases substitution elasticity 1/(1−ρ), lower ρ reduces it. Zero gives the Cobb–Douglas limit. ρ < 1 is the strictly convex preference case. Use the linear family for the limit at 1. | blank, no finite number | (7-1), (7-2) · ordinal-ranking |
| ordcustom | Expression · x, y | f(x,y) | expression | sqrt(x*y) | Restricted expression in x, y. Finite on the sampled feasible set. | Text | Specify f(x,y) with + − * / ^, parentheses, ln, log, exp, sin, cos, sqrt, abs, min or max. Example sqrt(x*y). A domain hole may make derivatives or grid values unavailable. A general expression can have disconnected valid regions. Grid coverage is numerical. | ln(−1) undefined | (7-1), (7-2) · ordinal-ranking |
| otherUrho | Alternative · ρ · Substitution | ρ | index | 0 | (−∞, 1) | -3–0.95 / 0.05 | CES curvature. Higher ρ increases substitution elasticity 1/(1−ρ), lower ρ reduces it. Zero gives the Cobb–Douglas limit. ρ < 1 is the strictly convex preference case. Use the linear family for the limit at 1. | blank, no finite number | (7-1), (7-2) · ordinal-ranking |
| otherUcustom | Expression · x, y | f(x,y) | expression | sqrt(x*y) | Restricted expression in x, y. Finite on the sampled feasible set. | Text | Specify f(x,y) with + − * / ^, parentheses, ln, log, exp, sin, cos, sqrt, abs, min or max. Example sqrt(x*y). A domain hole may make derivatives or grid values unavailable. A general expression can have disconnected valid regions. Grid coverage is numerical. | ln(−1) undefined | (7-1), (7-2) · ordinal-ranking |

## General equilibrium → Production & exchange · integrated

Dependent readouts · See plotted values, matrix results or selected item.

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| geTime | T · Total time | T | h | 40 | (0, +∞) | 8–100 / 1 | Aggregate hours. More total time increases both leisure and work proportionally under homothetic preferences. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-1), (7-2), (7-10), (7-11) · aggregate-choice |
| geShare | θ · I’s time | θ | share | 0.55 | [0, 1] | 0.05–0.95 / 0.05 | Fraction of time owned by I. Raising it transfers wealth toward I. Total demand is invariant in this identical homothetic example. Use finite values and the selected model assumptions. | −1 below lower bound | (7-1), (7-2), (7-10), (7-11) · aggregate-choice |
| geA | A · Technology | A | units/h | 3 | (0, +∞) | 0.5–10 / 0.1 | Output per hour. Greater productivity lowers the zero-profit price at fixed wage and raises real consumption. Lower productivity reverses this. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-1), (7-2), (7-10), (7-11) · aggregate-choice |
| geW | r · Wage | r | $/h | 6 | (0, +∞) | 1–20 / 0.1 | Nominal wage. The zero-profit price moves proportionally so a change of money scale preserves the real wage. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-1), (7-2), (7-10), (7-11) · aggregate-choice |
| geL | α · Leisure weight | α | share | 0.4 | (0, 1) | 0.1–0.9 / 0.05 | Normalized leisure exponent. A higher weight increases leisure and reduces labor. Lower weight shifts spending toward consumption. CES and normalized shares require positive weights on both goods. | −1 below lower bound | (7-1), (7-2), (7-10), (7-11) · aggregate-choice |

## Pareto efficiency → Solve for a variable · solver

Dependent readouts · Real wage r/p

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| unknown | Solve for | unknown | option | 0 | [0, 4] ∩ ℤ | Menu | Choose solve for from Real wage r/p, Marginal product MP, Multiplier κ, Output price p, Factor price r. This is a categorical switch. Its index is not an economic magnitude. Choose the unknown before editing the independent values. Select a listed option. | code 5 absent | (7-13), (7-14) · pricing-identity |
| solveMP | MP · Productivity | MP | units/h | 6 | (0, +∞) | 0.1–25 / 0.1 | Independent quantity in r/p=MP/κ. Raising a numerator increases its ratio. Raising a denominator decreases it. Reverse these directions for reductions and solve only the chosen unknown. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-13), (7-14) · pricing-identity |
| solveK | κ · Multiplier | κ | × | 3 | (0, +∞) | 0.1–8 / 0.1 | Independent quantity in r/p=MP/κ. Raising a numerator increases its ratio. Raising a denominator decreases it. Reverse these directions for reductions and solve only the chosen unknown. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-13), (7-14) · pricing-identity |
| solveU | r/p · Real wage | r/p | units/h | 2 | (0, +∞) | 0.1–30 / 0.1 | Independent quantity in r/p=MP/κ. Raising a numerator increases its ratio. Raising a denominator decreases it. Reverse these directions for reductions and solve only the chosen unknown. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-13), (7-14) · pricing-identity |
| solveR | r · Wage | r | $/h | 12 | (0, +∞) | 0.1–50 / 0.1 | Independent quantity in r/p=MP/κ. Raising a numerator increases its ratio. Raising a denominator decreases it. Reverse these directions for reductions and solve only the chosen unknown. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-13), (7-14) · pricing-identity |
| solveP | p · Price | p | $/unit | 6 | (0, +∞) | 0.1–40 / 0.1 | Independent quantity in r/p=MP/κ. Raising a numerator increases its ratio. Raising a denominator decreases it. Reverse these directions for reductions and solve only the chosen unknown. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-13), (7-14) · pricing-identity |

## General equilibrium → Exchange · exchange

Dependent readouts · I x, I y, II x, II y, I level, II level, I MRS, II MRS, Possible gain I, Possible gain II, Equilibrium price, E X, E Y, Trial X, Trial Y, E residuals, Target, S x, S y, Multiplier, Target residual

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| ex | x₁ · Good X share | sₓ | % | 32 | [0, 100] | 0–100 / 0.1 | Current percentage assigned to I. One percentage point toward I transfers one hundredth of this stock away from II. A reduction reverses that transfer. Use finite values and the selected model assumptions. | −1 below lower bound | (7-3), (7-4), (7-5) · consumption-edgeworth |
| ey | y₁ · Good Y share | sᵧ | % | 71 | [0, 100] | 0–100 / 0.1 | Current percentage assigned to I. One percentage point toward I transfers one hundredth of this stock away from II. A reduction reverses that transfer. Use finite values and the selected model assumptions. | −1 below lower bound | (7-3), (7-4), (7-5) · consumption-edgeworth |
| eex | A · Initial X | ωₓ % | % | 19 | [0, 100] | 0–100 / 0.1 | Initial percentage held by I. A rise shifts endowment A toward I along that axis. A fall moves it toward II. Initial floors change independently of D. Use finite values and the selected model assumptions. | −1 below lower bound | (7-3), (7-4), (7-5) · consumption-edgeworth |
| eey | A · Initial Y | ωᵧ % | % | 84 | [0, 100] | 0–100 / 0.1 | Initial percentage held by I. A rise shifts endowment A toward I along that axis. A fall moves it toward II. Initial floors change independently of D. Use finite values and the selected model assumptions. | −1 below lower bound | (7-3), (7-4), (7-5) · consumption-edgeworth |
| eX | X · Total supply | X | units | 100 | (0, +∞) | 5–250 / 1 | Whole stock on this axis. A larger stock scales both residual quantities up at fixed shares. A reduction scales them down. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-3), (7-4), (7-5) · consumption-edgeworth |
| eY | Y · Total supply | Y | units | 100 | (0, +∞) | 5–250 / 1 | Whole stock on this axis. A larger stock scales both residual quantities up at fixed shares. A reduction scales them down. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-3), (7-4), (7-5) · consumption-edgeworth |
| eItype | I · Preferences | I | option | 0 | [0, 3] ∩ ℤ | Menu | Choose i · preferences from Cobb–Douglas, CES, Perfect substitutes, Perfect complements. This is a categorical switch. Its index is not an economic magnitude. Move D inside the green region. Test individual rationality before efficiency. Select a listed option. | code 4 absent | (7-3), (7-4), (7-5) · consumption-edgeworth |
| eIa | I · α · First weight | α | ratio | 0.5 | (0, +∞) | 0.05–2 / 0.05 | First exponent α. At a household interior solution x receives α/(α+β) of expenditure. Increasing α raises this fraction and decreasing it lowers the fraction. α alone is the share only under normalization. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-3), (7-4), (7-5) · consumption-edgeworth |
| eIb | I · β · Second weight | β | ratio | 0.5 | (0, +∞) | 0.05–2 / 0.05 | Second exponent β. The Y expenditure fraction β/(α+β) rises with β and falls with a reduction. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-3), (7-4), (7-5) · consumption-edgeworth |
| eIA | I · A · Scale | A | × | 1 | (0, +∞) | 0.2–5 / 0.05 | Positive scale. Raising it scales output or the utility index up at fixed quantities. Lowering it scales down. Utility rankings are unchanged. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-3), (7-4), (7-5) · consumption-edgeworth |
| eIItype | II · Preferences | II | option | 0 | [0, 3] ∩ ℤ | Menu | Choose ii · preferences from Cobb–Douglas, CES, Perfect substitutes, Perfect complements. This is a categorical switch. Its index is not an economic magnitude. Move D inside the green region. Test individual rationality before efficiency. Select a listed option. | code 4 absent | (7-3), (7-4), (7-5) · consumption-edgeworth |
| eIIa | II · α · First weight | α | ratio | 0.4 | (0, +∞) | 0.05–2 / 0.05 | First exponent α. At a household interior solution x receives α/(α+β) of expenditure. Increasing α raises this fraction and decreasing it lowers the fraction. α alone is the share only under normalization. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-3), (7-4), (7-5) · consumption-edgeworth |
| eIIb | II · β · Second weight | β | ratio | 0.6 | (0, +∞) | 0.05–2 / 0.05 | Second exponent β. The Y expenditure fraction β/(α+β) rises with β and falls with a reduction. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-3), (7-4), (7-5) · consumption-edgeworth |
| eIIA | II · A · Scale | A | × | 1 | (0, +∞) | 0.2–5 / 0.05 | Positive scale. Raising it scales output or the utility index up at fixed quantities. Lowering it scales down. Utility rankings are unchanged. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-3), (7-4), (7-5) · consumption-edgeworth |
| etarget | U₂⁰ · Utility target | U₂⁰ | index | 45 | [0, 100] | 0–100 / 0.01 | Level promised to II. A higher binding floor weakly contracts I’s attainable level. Lowering a weak floor relaxes the constraint. Do not compare the two levels across persons. The promise cannot exceed II’s level with both entire endowments. | −1 below lower bound | (7-3), (7-4), (7-5) · consumption-edgeworth |
| eweak | Promise | eweak | option | 1 | [0, 1] ∩ ℤ | Menu | Choose promise from Equality, Weak lower bound. This is a categorical switch. Its index is not an economic magnitude. Move D inside the green region. Test individual rationality before efficiency. Select a listed option. | code 2 absent | (7-3), (7-4), (7-5) · consumption-edgeworth |
| etrial | pₓ · Trial price | pₓ | Y/X | 1 | (0, +∞) | 0.05–10 / 0.05 | Relative price of X when Y costs one. A price rise raises the value of initial X and makes X dearer. The net demand change depends on endowments. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-3), (7-4), (7-5) · consumption-edgeworth |
| eIrho | I · ρ · Substitution | ρ | index | 0 | (−∞, 1) | -3–0.95 / 0.05 | CES curvature. Higher ρ increases substitution elasticity 1/(1−ρ), lower ρ reduces it. Zero gives the Cobb–Douglas limit. ρ < 1 is the strictly convex preference case. Use the linear family for the limit at 1. | blank, no finite number | (7-3), (7-4), (7-5) · consumption-edgeworth |
| eIIrho | II · ρ · Substitution | ρ | index | 0 | (−∞, 1) | -3–0.95 / 0.05 | CES curvature. Higher ρ increases substitution elasticity 1/(1−ρ), lower ρ reduces it. Zero gives the Cobb–Douglas limit. ρ < 1 is the strictly convex preference case. Use the linear family for the limit at 1. | blank, no finite number | (7-3), (7-4), (7-5) · consumption-edgeworth |

## Theory of the firm → Production · production

Dependent readouts · I x, I y, II x, II y, I level, II level, I MRTS, II MRTS, Possible gain I, Possible gain II, Target, S x, S y, Multiplier, Target residual

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| fx | L₁ · Labor share | sL | % | 32 | [0, 100] | 0–100 / 0.1 | Current percentage assigned to I. One percentage point toward I transfers one hundredth of this stock away from II. A reduction reverses that transfer. Use finite values and the selected model assumptions. | −1 below lower bound | (7-6), (7-8), (7-9) · production-edgeworth, production-frontier |
| fy | K₁ · Capital share | sK | % | 71 | [0, 100] | 0–100 / 0.1 | Current percentage assigned to I. One percentage point toward I transfers one hundredth of this stock away from II. A reduction reverses that transfer. Use finite values and the selected model assumptions. | −1 below lower bound | (7-6), (7-8), (7-9) · production-edgeworth, production-frontier |
| fex | A · Initial labor | ωL % | % | 19 | [0, 100] | 0–100 / 0.1 | Initial percentage held by I. A rise shifts endowment A toward I along that axis. A fall moves it toward II. Initial floors change independently of D. Use finite values and the selected model assumptions. | −1 below lower bound | (7-6), (7-8), (7-9) · production-edgeworth |
| fey | A · Initial capital | ωK % | % | 84 | [0, 100] | 0–100 / 0.1 | Initial percentage held by I. A rise shifts endowment A toward I along that axis. A fall moves it toward II. Initial floors change independently of D. Use finite values and the selected model assumptions. | −1 below lower bound | (7-6), (7-8), (7-9) · production-edgeworth |
| fX | L · Total labor | L | units | 100 | (0, +∞) | 5–250 / 1 | Whole stock on this axis. A larger stock scales both residual quantities up at fixed shares. A reduction scales them down. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-6), (7-8), (7-9) · production-edgeworth, production-frontier |
| fY | K · Total capital | K | units | 100 | (0, +∞) | 5–250 / 1 | Whole stock on this axis. A larger stock scales both residual quantities up at fixed shares. A reduction scales them down. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-6), (7-8), (7-9) · production-edgeworth, production-frontier |
| fItype | I · Technology | I | option | 0 | [0, 3] ∩ ℤ | Menu | Choose i · technology from Cobb–Douglas, CES, Linear, Leontief. This is a categorical switch. Its index is not an economic magnitude. Move the input shares. Compare the output pair with the frontier. Select a listed option. | code 4 absent | (7-6), (7-8), (7-9) · production-edgeworth, production-frontier |
| fIa | I · α · First weight | α | ratio | 0.5 | (0, +∞) | 0.05–2 / 0.05 | First exponent α. At a household interior solution x receives α/(α+β) of expenditure. Increasing α raises this fraction and decreasing it lowers the fraction. α alone is the share only under normalization. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-6), (7-8), (7-9) · production-edgeworth, production-frontier |
| fIb | I · β · Second weight | β | ratio | 0.5 | (0, +∞) | 0.05–2 / 0.05 | Second exponent β. The Y expenditure fraction β/(α+β) rises with β and falls with a reduction. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-6), (7-8), (7-9) · production-edgeworth, production-frontier |
| fIA | I · A · Scale | A | × | 1 | (0, +∞) | 0.2–5 / 0.05 | Positive scale. Raising it scales output or the utility index up at fixed quantities. Lowering it scales down. Utility rankings are unchanged. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-6), (7-8), (7-9) · production-edgeworth, production-frontier |
| fIItype | II · Technology | II | option | 0 | [0, 3] ∩ ℤ | Menu | Choose ii · technology from Cobb–Douglas, CES, Linear, Leontief. This is a categorical switch. Its index is not an economic magnitude. Move the input shares. Compare the output pair with the frontier. Select a listed option. | code 4 absent | (7-6), (7-8), (7-9) · production-edgeworth, production-frontier |
| fIIa | II · α · First weight | α | ratio | 0.4 | (0, +∞) | 0.05–2 / 0.05 | First exponent α. At a household interior solution x receives α/(α+β) of expenditure. Increasing α raises this fraction and decreasing it lowers the fraction. α alone is the share only under normalization. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-6), (7-8), (7-9) · production-edgeworth, production-frontier |
| fIIb | II · β · Second weight | β | ratio | 0.6 | (0, +∞) | 0.05–2 / 0.05 | Second exponent β. The Y expenditure fraction β/(α+β) rises with β and falls with a reduction. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-6), (7-8), (7-9) · production-edgeworth, production-frontier |
| fIIA | II · A · Scale | A | × | 1 | (0, +∞) | 0.2–5 / 0.05 | Positive scale. Raising it scales output or the utility index up at fixed quantities. Lowering it scales down. Utility rankings are unchanged. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-6), (7-8), (7-9) · production-edgeworth, production-frontier |
| ftarget | q₂⁰ · Output target | q₂⁰ | units | 45 | [0, 100] | 0–100 / 0.01 | Level promised to II. A higher binding floor weakly contracts I’s attainable level. Lowering a weak floor relaxes the constraint. Do not compare the two levels across persons. The promise cannot exceed II’s level with both entire endowments. | −1 below lower bound | (7-6), (7-8), (7-9) · production-edgeworth |
| fweak | Promise | fweak | option | 1 | [0, 1] ∩ ℤ | Menu | Choose promise from Equality, Weak lower bound. This is a categorical switch. Its index is not an economic magnitude. Move the input shares. Compare the output pair with the frontier. Select a listed option. | code 2 absent | (7-6), (7-8), (7-9) · production-edgeworth |
| fIrho | I · ρ · Substitution | ρ | index | 0 | (−∞, 1) | -3–0.95 / 0.05 | CES curvature. Higher ρ increases substitution elasticity 1/(1−ρ), lower ρ reduces it. Zero gives the Cobb–Douglas limit. ρ < 1 is the strictly convex preference case. Use the linear family for the limit at 1. | blank, no finite number | (7-6), (7-8), (7-9) · production-edgeworth, production-frontier |
| fIIrho | II · ρ · Substitution | ρ | index | 0 | (−∞, 1) | -3–0.95 / 0.05 | CES curvature. Higher ρ increases substitution elasticity 1/(1−ρ), lower ρ reduces it. Zero gives the Cobb–Douglas limit. ρ < 1 is the strictly convex preference case. Use the linear family for the limit at 1. | blank, no finite number | (7-6), (7-8), (7-9) · production-edgeworth, production-frontier |

## General equilibrium → Planner · plan

Dependent readouts · I x, I y, II x, II y, I level, II level, I MRS, II MRS, Possible gain I, Possible gain II, Equilibrium price, E X, E Y, Trial X, Trial Y, E residuals, Target, S x, S y, Multiplier, Target residual

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| etarget | U₂⁰ · Utility target | U₂⁰ | index | 45 | [0, 100] | 0–100 / 0.01 | Level promised to II. A higher binding floor weakly contracts I’s attainable level. Lowering a weak floor relaxes the constraint. Do not compare the two levels across persons. The promise cannot exceed II’s level with both entire endowments. | −1 below lower bound | (7-4), (7-5) · exchange-planner |
| eweak | Promise | eweak | option | 1 | [0, 1] ∩ ℤ | Menu | Choose promise from Equality, Weak lower bound. This is a categorical switch. Its index is not an economic magnitude. Raise the promise and read S and the residuals. Select a listed option. | code 2 absent | (7-4), (7-5) · exchange-planner |
| eex | A · Initial X | ωₓ % | % | 19 | [0, 100] | 0–100 / 0.1 | Initial percentage held by I. A rise shifts endowment A toward I along that axis. A fall moves it toward II. Initial floors change independently of D. Use finite values and the selected model assumptions. | −1 below lower bound | (7-4), (7-5) · exchange-planner |
| eey | A · Initial Y | ωᵧ % | % | 84 | [0, 100] | 0–100 / 0.1 | Initial percentage held by I. A rise shifts endowment A toward I along that axis. A fall moves it toward II. Initial floors change independently of D. Use finite values and the selected model assumptions. | −1 below lower bound | (7-4), (7-5) · exchange-planner |
| eX | X · Total supply | X | units | 100 | (0, +∞) | 5–250 / 1 | Whole stock on this axis. A larger stock scales both residual quantities up at fixed shares. A reduction scales them down. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-4), (7-5) · exchange-planner |
| eY | Y · Total supply | Y | units | 100 | (0, +∞) | 5–250 / 1 | Whole stock on this axis. A larger stock scales both residual quantities up at fixed shares. A reduction scales them down. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-4), (7-5) · exchange-planner |
| eItype | I · Preferences | I | option | 0 | [0, 3] ∩ ℤ | Menu | Choose i · preferences from Cobb–Douglas, CES, Perfect substitutes, Perfect complements. This is a categorical switch. Its index is not an economic magnitude. Raise the promise and read S and the residuals. Select a listed option. | code 4 absent | (7-4), (7-5) · exchange-planner |
| eIa | I · α · First weight | α | ratio | 0.5 | (0, +∞) | 0.05–2 / 0.05 | First exponent α. At a household interior solution x receives α/(α+β) of expenditure. Increasing α raises this fraction and decreasing it lowers the fraction. α alone is the share only under normalization. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-4), (7-5) · exchange-planner |
| eIb | I · β · Second weight | β | ratio | 0.5 | (0, +∞) | 0.05–2 / 0.05 | Second exponent β. The Y expenditure fraction β/(α+β) rises with β and falls with a reduction. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-4), (7-5) · exchange-planner |
| eIA | I · A · Scale | A | × | 1 | (0, +∞) | 0.2–5 / 0.05 | Positive scale. Raising it scales output or the utility index up at fixed quantities. Lowering it scales down. Utility rankings are unchanged. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-4), (7-5) · exchange-planner |
| eIItype | II · Preferences | II | option | 0 | [0, 3] ∩ ℤ | Menu | Choose ii · preferences from Cobb–Douglas, CES, Perfect substitutes, Perfect complements. This is a categorical switch. Its index is not an economic magnitude. Raise the promise and read S and the residuals. Select a listed option. | code 4 absent | (7-4), (7-5) · exchange-planner |
| eIIa | II · α · First weight | α | ratio | 0.4 | (0, +∞) | 0.05–2 / 0.05 | First exponent α. At a household interior solution x receives α/(α+β) of expenditure. Increasing α raises this fraction and decreasing it lowers the fraction. α alone is the share only under normalization. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-4), (7-5) · exchange-planner |
| eIIb | II · β · Second weight | β | ratio | 0.6 | (0, +∞) | 0.05–2 / 0.05 | Second exponent β. The Y expenditure fraction β/(α+β) rises with β and falls with a reduction. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-4), (7-5) · exchange-planner |
| eIIA | II · A · Scale | A | × | 1 | (0, +∞) | 0.2–5 / 0.05 | Positive scale. Raising it scales output or the utility index up at fixed quantities. Lowering it scales down. Utility rankings are unchanged. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-4), (7-5) · exchange-planner |
| etrial | pₓ · Trial price | pₓ | Y/X | 1 | (0, +∞) | 0.05–10 / 0.05 | Relative price of X when Y costs one. A price rise raises the value of initial X and makes X dearer. The net demand change depends on endowments. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-4), (7-5) · exchange-planner |
| eIrho | I · ρ · Substitution | ρ | index | 0 | (−∞, 1) | -3–0.95 / 0.05 | CES curvature. Higher ρ increases substitution elasticity 1/(1−ρ), lower ρ reduces it. Zero gives the Cobb–Douglas limit. ρ < 1 is the strictly convex preference case. Use the linear family for the limit at 1. | blank, no finite number | (7-4), (7-5) · exchange-planner |
| eIIrho | II · ρ · Substitution | ρ | index | 0 | (−∞, 1) | -3–0.95 / 0.05 | CES curvature. Higher ρ increases substitution elasticity 1/(1−ρ), lower ρ reduces it. Zero gives the Cobb–Douglas limit. ρ < 1 is the strictly convex preference case. Use the linear family for the limit at 1. | blank, no finite number | (7-4), (7-5) · exchange-planner |

## Pareto efficiency → Product mix · mix

Dependent readouts · Output gained, Compensation, Surplus

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| rcs | RCS · Compensation | RCS | k/j | 0.333333333 | (0, +∞) | 0.01–2 / 0.01 | Units of k required per j given up. More compensation shrinks net gains. Less compensation expands them. This is the negative of the indifference slope. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-7), (7-11) · product-mix |
| rpt | RPT · Conversion | RPT | k/j | 0.666666667 | (0, +∞) | 0.01–2 / 0.01 | Units of k produced per j surrendered. More productive conversion raises surplus. Lower productivity reduces it. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-7), (7-11) · product-mix |
| units | Δj · Units surrendered | Δj | units | 3 | [0, 10] | 0.1–10 / 0.1 | Quantity of j surrendered from the initial ten. The net change scales with RPT−RCS and reverses with its sign. The starting bundle has ten units of j. | −1 below lower bound | (7-2), (7-7), (7-11) · product-mix |

## Pareto efficiency → Efficiency & equity · equity

Dependent readouts · I, II, Minimum, Weighted index

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| share | I · Resource allocation | I | units | 90 | [0, 100] | 0–100 / 1 | Units going to I. At fixed waste the residual for II falls one-for-one as this rises. Moving back transfers units to II. Allocation plus unused stock cannot exceed 100. | −1 below lower bound | (7-5) · utility-frontier |
| waste | Unused resources | W | units | 0 | [0, 10] | 0–10 / 1 | Unused stock. Reducing waste gives those units to II at fixed I. More waste lowers II’s level. Allocation plus unused stock cannot exceed 100. | −1 below lower bound | (7-5) · utility-frontier |
| ethic | θ · Ethical weight | θ | ratio | 0.5 | [0, 1] | 0–1 / 0.05 | Weight on I in θU₁+(1−θ)U₂. Increasing it favors I and reducing it favors II. It is an ethical choice, independent of feasibility. Use finite values and the selected model assumptions. | −1 below lower bound | (7-5) · utility-frontier |

## Consumer theory → Consumer choice · consumer

Dependent readouts · Optimal x, Optimal y, Utility, MRS

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| ctype | Preferences | ctype | option | 0 | [0, 6] ∩ ℤ | Menu | Choose preferences from Cobb–Douglas, CES, Perfect substitutes, Perfect complements, Quasi-linear, Logarithmic, Custom. This is a categorical switch. Its index is not an economic magnitude. Change a price, then check the budget and the marginal utilities. Select a listed option. | code 7 absent | (7-1), (7-2) · utility-maximization, demand-path, utility-surface |
| ca | α · First weight | α | ratio | 0.5 | (0, +∞) | 0.05–2 / 0.05 | First exponent α. At a household interior solution x receives α/(α+β) of expenditure. Increasing α raises this fraction and decreasing it lowers the fraction. α alone is the share only under normalization. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-1), (7-2) · utility-maximization, demand-path, utility-surface |
| cb | β · Second weight | β | ratio | 0.5 | (0, +∞) | 0.05–2 / 0.05 | Second exponent β. The Y expenditure fraction β/(α+β) rises with β and falls with a reduction. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-1), (7-2) · utility-maximization, demand-path, utility-surface |
| cA | A · Scale | A | × | 1 | (0, +∞) | 0.2–5 / 0.05 | Positive scale. Raising it scales output or the utility index up at fixed quantities. Lowering it scales down. Utility rankings are unchanged. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-1), (7-2) · utility-maximization, demand-path, utility-surface |
| I | I · Income | I | $ | 120 | (0, +∞) | 5–500 / 1 | Money available for purchases. The constraint pₓx+pᵧy≤I shifts parallel to itself. For Cobb–Douglas each demand is proportional to I. This diagram requires positive income for nondegenerate budget axes. Zero income is a separate boundary economy. | −1 below lower bound | (7-1), (7-2) · utility-maximization, demand-path, utility-surface |
| px | pₓ · Price | pₓ | $/X | 4 | (0, +∞) | 0.5–20 / 0.1 | Money per X. The intercept I/pₓ falls as pₓ rises and rises when pₓ falls. The budget rotates about I/pᵧ. Demand also depends on preferences. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-1), (7-2) · utility-maximization, demand-path, utility-surface |
| py | pᵧ · Price | pᵧ | $/Y | 2 | (0, +∞) | 0.5–20 / 0.1 | Money per Y. Raising this price lowers the vertical intercept and flattens the budget. A reduction does the reverse. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-1), (7-2) · utility-maximization, demand-path, utility-surface |
| dpath | Demand diagram | dpath | option | 0 | [0, 3] ∩ ℤ | Menu | Choose demand diagram from Individual demand, Engel curve, Income consumption, Price consumption. This is a categorical switch. Its index is not an economic magnitude. Change a price, then check the budget and the marginal utilities. Select a listed option. | code 4 absent | (7-1), (7-2) · demand-path |
| px2 | New price of X | pₓ′ | $/X | 6 | (0, +∞) | 0.5–20 / 0.1 | Counterfactual X price. Compensation equals the old X quantity times the price change. Compare demand at compensated and original income. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-1), (7-2) · demand-path |
| angle | θ · Rotation | θ | ° | 35 | (−∞, +∞) | 0–360 / 1 | Rotation of the projected grid. Increasing or decreasing it turns the viewpoint without changing any economic quantity. Use finite values and the selected model assumptions. | blank, no finite number | (7-1), (7-2) · utility-surface |
| tilt | φ · Elevation | φ | ° | 32 | [5, 85] | 5–85 / 1 | Elevation of the viewing direction. Larger angles look farther down onto the grid. This affects perspective only. Bounded demonstration domain. The objective and graph use this interval. | −1 below lower bound | (7-1), (7-2) · utility-surface |
| crho | ρ · Substitution | ρ | index | 0 | (−∞, 1) | -3–0.95 / 0.05 | CES curvature. Higher ρ increases substitution elasticity 1/(1−ρ), lower ρ reduces it. Zero gives the Cobb–Douglas limit. ρ < 1 is the strictly convex preference case. Use the linear family for the limit at 1. | blank, no finite number | (7-1), (7-2) · utility-maximization, demand-path, utility-surface |
| ccustom | Expression · x, y | f(x,y) | expression | sqrt(x*y) | Restricted expression in x, y. Finite on the sampled feasible set. | Text | Specify f(x,y) with + − * / ^, parentheses, ln, log, exp, sin, cos, sqrt, abs, min or max. Example sqrt(x*y). A domain hole may make derivatives or grid values unavailable. A general expression can have disconnected valid regions. Grid coverage is numerical. | ln(−1) undefined | (7-1), (7-2) · utility-maximization, demand-path, utility-surface |

## Consumer theory → Two consumers · pair

Dependent readouts · Optimal x, Optimal y, Utility, MRS, II x, II y, II MRS

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| ctype | Preferences | ctype | option | 0 | [0, 6] ∩ ℤ | Menu | Choose preferences from Cobb–Douglas, CES, Perfect substitutes, Perfect complements, Quasi-linear, Logarithmic, Custom. This is a categorical switch. Its index is not an economic magnitude. Compare the two chosen bundles and the two marginal rates. Select a listed option. | code 7 absent | (7-2), (7-3) · common-prices |
| ca | α · First weight | α | ratio | 0.5 | (0, +∞) | 0.05–2 / 0.05 | First exponent α. At a household interior solution x receives α/(α+β) of expenditure. Increasing α raises this fraction and decreasing it lowers the fraction. α alone is the share only under normalization. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-3) · common-prices |
| cb | β · Second weight | β | ratio | 0.5 | (0, +∞) | 0.05–2 / 0.05 | Second exponent β. The Y expenditure fraction β/(α+β) rises with β and falls with a reduction. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-3) · common-prices |
| cA | A · Scale | A | × | 1 | (0, +∞) | 0.2–5 / 0.05 | Positive scale. Raising it scales output or the utility index up at fixed quantities. Lowering it scales down. Utility rankings are unchanged. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-3) · common-prices |
| I | I · Income | I | $ | 120 | (0, +∞) | 5–500 / 1 | Money available for purchases. The constraint pₓx+pᵧy≤I shifts parallel to itself. For Cobb–Douglas each demand is proportional to I. This diagram requires positive income for nondegenerate budget axes. Zero income is a separate boundary economy. | −1 below lower bound | (7-2), (7-3) · common-prices |
| px | pₓ · Price | pₓ | $/X | 4 | (0, +∞) | 0.5–20 / 0.1 | Money per X. The intercept I/pₓ falls as pₓ rises and rises when pₓ falls. The budget rotates about I/pᵧ. Demand also depends on preferences. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-3) · common-prices |
| py | pᵧ · Price | pᵧ | $/Y | 2 | (0, +∞) | 0.5–20 / 0.1 | Money per Y. Raising this price lowers the vertical intercept and flattens the budget. A reduction does the reverse. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-3) · common-prices |
| c2type | II · Preferences | II | option | 0 | [0, 6] ∩ ℤ | Menu | Choose ii · preferences from Cobb–Douglas, CES, Perfect substitutes, Perfect complements, Quasi-linear, Logarithmic, Custom. This is a categorical switch. Its index is not an economic magnitude. Compare the two chosen bundles and the two marginal rates. Select a listed option. | code 7 absent | (7-2), (7-3) · common-prices |
| c2a | II · α · First weight | α | ratio | 0.7 | (0, +∞) | 0.05–2 / 0.05 | First exponent α. At a household interior solution x receives α/(α+β) of expenditure. Increasing α raises this fraction and decreasing it lowers the fraction. α alone is the share only under normalization. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-3) · common-prices |
| c2b | II · β · Second weight | β | ratio | 0.3 | (0, +∞) | 0.05–2 / 0.05 | Second exponent β. The Y expenditure fraction β/(α+β) rises with β and falls with a reduction. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-3) · common-prices |
| c2A | II · A · Scale | A | × | 1 | (0, +∞) | 0.2–5 / 0.05 | Positive scale. Raising it scales output or the utility index up at fixed quantities. Lowering it scales down. Utility rankings are unchanged. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-3) · common-prices |
| I2 | II · Income | I₂ | $ | 100 | (0, +∞) | 5–500 / 1 | Income of the second household. Its budget alone moves parallel to itself, with common prices unchanged. This diagram requires positive income for nondegenerate budget axes. Zero income is a separate boundary economy. | −1 below lower bound | (7-2), (7-3) · common-prices |
| crho | ρ · Substitution | ρ | index | 0 | (−∞, 1) | -3–0.95 / 0.05 | CES curvature. Higher ρ increases substitution elasticity 1/(1−ρ), lower ρ reduces it. Zero gives the Cobb–Douglas limit. ρ < 1 is the strictly convex preference case. Use the linear family for the limit at 1. | blank, no finite number | (7-2), (7-3) · common-prices |
| ccustom | Expression · x, y | f(x,y) | expression | sqrt(x*y) | Restricted expression in x, y. Finite on the sampled feasible set. | Text | Specify f(x,y) with + − * / ^, parentheses, ln, log, exp, sin, cos, sqrt, abs, min or max. Example sqrt(x*y). A domain hole may make derivatives or grid values unavailable. A general expression can have disconnected valid regions. Grid coverage is numerical. | ln(−1) undefined | (7-2), (7-3) · common-prices |
| c2rho | II · ρ · Substitution | ρ | index | 0 | (−∞, 1) | -3–0.95 / 0.05 | CES curvature. Higher ρ increases substitution elasticity 1/(1−ρ), lower ρ reduces it. Zero gives the Cobb–Douglas limit. ρ < 1 is the strictly convex preference case. Use the linear family for the limit at 1. | blank, no finite number | (7-2), (7-3) · common-prices |
| c2custom | Expression · x, y | f(x,y) | expression | sqrt(x*y) | Restricted expression in x, y. Finite on the sampled feasible set. | Text | Specify f(x,y) with + − * / ^, parentheses, ln, log, exp, sin, cos, sqrt, abs, min or max. Example sqrt(x*y). A domain hole may make derivatives or grid values unavailable. A general expression can have disconnected valid regions. Grid coverage is numerical. | ln(−1) undefined | (7-2), (7-3) · common-prices |

## Consumer theory → Consumption vector · vector

Dependent readouts · Goods, Utility

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| n | m · Goods | m | goods | 3 | [2, 16] ∩ ℤ | 2–16 / 1 | Number of goods. Additional coordinates extend the bundle. Removing a coordinate changes aggregation and may require new slice axes. Integer dimension supported by this editor. | −1 below lower bound | (7-1) · utility-slice, vector-surface |
| vtype | Utility | vtype | option | 0 | [0, 3] ∩ ℤ | Menu | Choose utility from Geometric mean, Linear, Leontief, Log sum. This is a categorical switch. Its index is not an economic magnitude. Choose two slice axes. Hold all other quantities fixed. Select a listed option. | code 4 absent | (7-1) · utility-slice, vector-surface |
| vj | Horizontal slice | vj | option | 0 | [0, 2] ∩ ℤ | Menu | Choose horizontal slice from Leisure (h), Good 2, Good 3. This is a categorical switch. Its index is not an economic magnitude. Choose two slice axes. Hold all other quantities fixed. Select a listed option. | code 3 absent | (7-1) · utility-slice, vector-surface |
| vk | Vertical slice | vk | option | 1 | [0, 2] ∩ ℤ | Menu | Choose vertical slice from Leisure (h), Good 2, Good 3. This is a categorical switch. Its index is not an economic magnitude. Choose two slice axes. Hold all other quantities fixed. Select a listed option. | code 3 absent | (7-1) · utility-slice, vector-surface |
| v0 | q1 · Leisure (h) | q1 | h | 8 | [0, +∞) | 1–50 / 0.5 | One quantity in the utility vector. Raising it weakly increases each built-in index. Lowering it may bind a minimum or approach the log boundary. Use finite values and the selected model assumptions. | −1 below lower bound | (7-1) · utility-slice, vector-surface |
| v1 | q2 · Good 2 | q2 | units | 9 | [0, +∞) | 1–50 / 0.5 | One quantity in the utility vector. Raising it weakly increases each built-in index. Lowering it may bind a minimum or approach the log boundary. Use finite values and the selected model assumptions. | −1 below lower bound | (7-1) · utility-slice, vector-surface |
| v2 | q3 · Good 3 | q3 | units | 10 | [0, +∞) | 1–50 / 0.5 | One quantity in the utility vector. Raising it weakly increases each built-in index. Lowering it may bind a minimum or approach the log boundary. Use finite values and the selected model assumptions. | −1 below lower bound | (7-1) · utility-slice, vector-surface |
| angle | θ · Rotation | θ | ° | 35 | (−∞, +∞) | 0–360 / 1 | Rotation of the projected grid. Increasing or decreasing it turns the viewpoint without changing any economic quantity. Use finite values and the selected model assumptions. | blank, no finite number | (7-1) · vector-surface |
| tilt | φ · Elevation | φ | ° | 32 | [5, 85] | 5–85 / 1 | Elevation of the viewing direction. Larger angles look farther down onto the grid. This affects perspective only. Bounded demonstration domain. The objective and graph use this interval. | −1 below lower bound | (7-1) · vector-surface |
| v3 | q4 · Good 4 | q4 | units | 11 | [0, +∞) | 1–50 / 0.5 | One quantity in the utility vector. Raising it weakly increases each built-in index. Lowering it may bind a minimum or approach the log boundary. Use finite values and the selected model assumptions. | −1 below lower bound | (7-1) · utility-slice, vector-surface |
| v4 | q5 · Good 5 | q5 | units | 12 | [0, +∞) | 1–50 / 0.5 | One quantity in the utility vector. Raising it weakly increases each built-in index. Lowering it may bind a minimum or approach the log boundary. Use finite values and the selected model assumptions. | −1 below lower bound | (7-1) · utility-slice, vector-surface |
| v5 | q6 · Good 6 | q6 | units | 13 | [0, +∞) | 1–50 / 0.5 | One quantity in the utility vector. Raising it weakly increases each built-in index. Lowering it may bind a minimum or approach the log boundary. Use finite values and the selected model assumptions. | −1 below lower bound | (7-1) · utility-slice, vector-surface |
| v6 | q7 · Good 7 | q7 | units | 14 | [0, +∞) | 1–50 / 0.5 | One quantity in the utility vector. Raising it weakly increases each built-in index. Lowering it may bind a minimum or approach the log boundary. Use finite values and the selected model assumptions. | −1 below lower bound | (7-1) · utility-slice, vector-surface |
| v7 | q8 · Good 8 | q8 | units | 15 | [0, +∞) | 1–50 / 0.5 | One quantity in the utility vector. Raising it weakly increases each built-in index. Lowering it may bind a minimum or approach the log boundary. Use finite values and the selected model assumptions. | −1 below lower bound | (7-1) · utility-slice, vector-surface |
| v8 | q9 · Good 9 | q9 | units | 16 | [0, +∞) | 1–50 / 0.5 | One quantity in the utility vector. Raising it weakly increases each built-in index. Lowering it may bind a minimum or approach the log boundary. Use finite values and the selected model assumptions. | −1 below lower bound | (7-1) · utility-slice, vector-surface |
| v9 | q10 · Good 10 | q10 | units | 17 | [0, +∞) | 1–50 / 0.5 | One quantity in the utility vector. Raising it weakly increases each built-in index. Lowering it may bind a minimum or approach the log boundary. Use finite values and the selected model assumptions. | −1 below lower bound | (7-1) · utility-slice, vector-surface |
| v10 | q11 · Good 11 | q11 | units | 18 | [0, +∞) | 1–50 / 0.5 | One quantity in the utility vector. Raising it weakly increases each built-in index. Lowering it may bind a minimum or approach the log boundary. Use finite values and the selected model assumptions. | −1 below lower bound | (7-1) · utility-slice, vector-surface |
| v11 | q12 · Good 12 | q12 | units | 19 | [0, +∞) | 1–50 / 0.5 | One quantity in the utility vector. Raising it weakly increases each built-in index. Lowering it may bind a minimum or approach the log boundary. Use finite values and the selected model assumptions. | −1 below lower bound | (7-1) · utility-slice, vector-surface |
| v12 | q13 · Good 13 | q13 | units | 20 | [0, +∞) | 1–50 / 0.5 | One quantity in the utility vector. Raising it weakly increases each built-in index. Lowering it may bind a minimum or approach the log boundary. Use finite values and the selected model assumptions. | −1 below lower bound | (7-1) · utility-slice, vector-surface |
| v13 | q14 · Good 14 | q14 | units | 21 | [0, +∞) | 1–50 / 0.5 | One quantity in the utility vector. Raising it weakly increases each built-in index. Lowering it may bind a minimum or approach the log boundary. Use finite values and the selected model assumptions. | −1 below lower bound | (7-1) · utility-slice, vector-surface |
| v14 | q15 · Good 15 | q15 | units | 22 | [0, +∞) | 1–50 / 0.5 | One quantity in the utility vector. Raising it weakly increases each built-in index. Lowering it may bind a minimum or approach the log boundary. Use finite values and the selected model assumptions. | −1 below lower bound | (7-1) · utility-slice, vector-surface |
| v15 | q16 · Good 16 | q16 | units | 23 | [0, +∞) | 1–50 / 0.5 | One quantity in the utility vector. Raising it weakly increases each built-in index. Lowering it may bind a minimum or approach the log boundary. Use finite values and the selected model assumptions. | −1 below lower bound | (7-1) · utility-slice, vector-surface |

## Consumer theory → Work & leisure · hours

Dependent readouts · Leisure, Hours, Consumption, Real wage

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| time | T · Total time | T | h | 24 | (0, +∞) | 1–24 / 1 | Hours available for work and leisure. A larger endowment increases full income by w per hour. A smaller one tightens the time limit. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-1), (7-2), (7-14) · work-choice |
| wage | w · Wage | w | $/h | 4 | (0, +∞) | 0.5–25 / 0.5 | Earnings per paid hour and the opportunity cost of leisure. A higher wage steepens the budget, a lower one flattens it. Income and substitution effects can oppose each other. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-1), (7-2), (7-14) · work-choice |
| other | V · Non-labor income | V | $ | 0 | [0, +∞) | 0–100 / 1 | Income independent of hours. Each extra dollar raises affordable consumption by 1/p at every leisure level. A reduction shifts it down. Use finite values and the selected model assumptions. | −1 below lower bound | (7-1), (7-2), (7-14) · work-choice |
| pc | p · Consumption price | p | $/unit | 1 | (0, +∞) | 0.5–10 / 0.5 | Consumption price. Increasing it lowers purchasing power and the real wage. Decreasing it raises both. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-1), (7-2), (7-14) · work-choice |
| hourtype | Preferences | hourtype | option | 0 | [0, 6] ∩ ℤ | Menu | Choose preferences from Cobb–Douglas, CES, Perfect substitutes, Perfect complements, Quasi-linear, Logarithmic, Custom. This is a categorical switch. Its index is not an economic magnitude. Compare the real wage and the slope of the time budget. Select a listed option. | code 7 absent | (7-1), (7-2), (7-14) · work-choice |
| houra | α · First weight | α | ratio | 0.5 | (0, +∞) | 0.05–2 / 0.05 | First exponent α. At a household interior solution x receives α/(α+β) of expenditure. Increasing α raises this fraction and decreasing it lowers the fraction. α alone is the share only under normalization. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-1), (7-2), (7-14) · work-choice |
| hourb | β · Second weight | β | ratio | 0.5 | (0, +∞) | 0.05–2 / 0.05 | Second exponent β. The Y expenditure fraction β/(α+β) rises with β and falls with a reduction. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-1), (7-2), (7-14) · work-choice |
| hourA | A · Scale | A | × | 1 | (0, +∞) | 0.2–5 / 0.05 | Positive scale. Raising it scales output or the utility index up at fixed quantities. Lowering it scales down. Utility rankings are unchanged. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-1), (7-2), (7-14) · work-choice |
| hourrho | ρ · Substitution | ρ | index | 0 | (−∞, 1) | -3–0.95 / 0.05 | CES curvature. Higher ρ increases substitution elasticity 1/(1−ρ), lower ρ reduces it. Zero gives the Cobb–Douglas limit. ρ < 1 is the strictly convex preference case. Use the linear family for the limit at 1. | blank, no finite number | (7-1), (7-2), (7-14) · work-choice |
| hourcustom | Expression · x, y | f(x,y) | expression | sqrt(x*y) | Restricted expression in x, y. Finite on the sampled feasible set. | Text | Specify f(x,y) with + − * / ^, parentheses, ln, log, exp, sin, cos, sqrt, abs, min or max. Example sqrt(x*y). A domain hole may make derivatives or grid values unavailable. A general expression can have disconnected valid regions. Grid coverage is numerical. | ln(−1) undefined | (7-1), (7-2), (7-14) · work-choice |

## Theory of the firm → Cost & profit · firm

Dependent readouts · Output, MPL, MPK, Labor, Capital, Variable cost, MRTS, AP labor, AP capital, Scale degree, Elasticity σ, AC, AVC, AFC, MC

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| ttype | Technology | ttype | option | 0 | [0, 5] ∩ ℤ | Menu | Choose technology from Cobb–Douglas, CES, Linear, Leontief, Quadratic, Custom. This is a categorical switch. Its index is not an economic magnitude. Change the wage. Compare MRTS with the factor price ratio. Select a listed option. | code 6 absent | (7-6), (7-7), (7-9), (7-10) · cost-minimum, product-curves, cost-schedules, production-surface |
| ta | α · First weight | α | ratio | 0.5 | (0, +∞) | 0.05–2 / 0.05 | First exponent α. At a household interior solution x receives α/(α+β) of expenditure. Increasing α raises this fraction and decreasing it lowers the fraction. α alone is the share only under normalization. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-6), (7-7), (7-9), (7-10) · cost-minimum, product-curves, cost-schedules, production-surface |
| tb | β · Second weight | β | ratio | 0.5 | (0, +∞) | 0.05–2 / 0.05 | Second exponent β. The Y expenditure fraction β/(α+β) rises with β and falls with a reduction. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-6), (7-7), (7-9), (7-10) · cost-minimum, product-curves, cost-schedules, production-surface |
| tA | A · Scale | A | × | 1 | (0, +∞) | 0.2–5 / 0.05 | Positive scale. Raising it scales output or the utility index up at fixed quantities. Lowering it scales down. Utility rankings are unchanged. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-6), (7-7), (7-9), (7-10) · cost-minimum, product-curves, cost-schedules, production-surface |
| Q | Q · Target | Q | units | 10 | (0, +∞) | 0.1–60 / 0.1 | Minimum output required. Raising Q weakly increases minimum expenditure for nested feasible sets. Lowering it relaxes the requirement. Q is not the profit-maximizing scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-6), (7-7), (7-9), (7-10) · cost-minimum, product-curves, cost-schedules, production-surface |
| w | w · Wage | w | $/h | 2 | (0, +∞) | 0.5–20 / 0.5 | Labor cost per hour. A higher wage makes labor relatively expensive and weakly raises conditional cost. A lower wage reverses the cost effect. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-6), (7-7), (7-9), (7-10) · cost-minimum, product-curves, cost-schedules, production-surface |
| rent | r · Rental | r | $/unit | 8 | (0, +∞) | 0.5–20 / 0.5 | Rental price per unit of capital. Raising rent increases relative capital cost. A reduction weakly lowers the minimized bill. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-6), (7-7), (7-9), (7-10) · cost-minimum, product-curves, cost-schedules, production-surface |
| out | p · Output price | p | $/unit | 9 | (0, +∞) | 0.5–40 / 0.5 | Offered unit revenue. Raising it improves the return to each scale. With constant returns a price above unit cost makes unrestricted profit unbounded. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-6), (7-7), (7-9), (7-10) · cost-minimum |
| fc | b · Fixed cost | b | $ | 0 | [0, +∞) | 0–100 / 1 | Sunk overhead. One more dollar adds one dollar to total cost, one less subtracts it. Marginal cost is unchanged. Use finite values and the selected model assumptions. | −1 below lower bound | (7-6), (7-7), (7-9), (7-10) · cost-schedules |
| angle | θ · Rotation | θ | ° | 35 | (−∞, +∞) | 0–360 / 1 | Rotation of the projected grid. Increasing or decreasing it turns the viewpoint without changing any economic quantity. Use finite values and the selected model assumptions. | blank, no finite number | (7-6), (7-7), (7-9), (7-10) · production-surface |
| tilt | φ · Elevation | φ | ° | 32 | [5, 85] | 5–85 / 1 | Elevation of the viewing direction. Larger angles look farther down onto the grid. This affects perspective only. Bounded demonstration domain. The objective and graph use this interval. | −1 below lower bound | (7-6), (7-7), (7-9), (7-10) · production-surface |
| trho | ρ · Substitution | ρ | index | 0 | (−∞, 1) | -3–0.95 / 0.05 | CES curvature. Higher ρ increases substitution elasticity 1/(1−ρ), lower ρ reduces it. Zero gives the Cobb–Douglas limit. ρ < 1 is the strictly convex preference case. Use the linear family for the limit at 1. | blank, no finite number | (7-6), (7-7), (7-9), (7-10) · cost-minimum, product-curves, cost-schedules, production-surface |
| tcustom | Expression · x, y | f(x,y) | expression | sqrt(x*y) | Restricted expression in x, y. Finite on the sampled feasible set. | Text | Specify f(x,y) with + − * / ^, parentheses, ln, log, exp, sin, cos, sqrt, abs, min or max. Example sqrt(x*y). A domain hole may make derivatives or grid values unavailable. A general expression can have disconnected valid regions. Grid coverage is numerical. | ln(−1) undefined | (7-6), (7-7), (7-9), (7-10) · cost-minimum, product-curves, cost-schedules, production-surface |

## Theory of the firm → Net output · net

Dependent readouts · Output, MPL, MPK, Labor, Capital, Variable cost, MRTS, AP labor, AP capital, Scale degree, Elasticity σ, AC, AVC, AFC, MC

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| ttype | Technology | ttype | option | 0 | [0, 5] ∩ ℤ | Menu | Choose technology from Cobb–Douglas, CES, Linear, Leontief, Quadratic, Custom. This is a categorical switch. Its index is not an economic magnitude. Switch notation and check the sign of each input. Select a listed option. | code 6 absent | (7-6), (7-7) · net-output, net-products, net-costs, net-surface |
| ta | α · First weight | α | ratio | 0.5 | (0, +∞) | 0.05–2 / 0.05 | First exponent α. At a household interior solution x receives α/(α+β) of expenditure. Increasing α raises this fraction and decreasing it lowers the fraction. α alone is the share only under normalization. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-6), (7-7) · net-output, net-products, net-costs, net-surface |
| tb | β · Second weight | β | ratio | 0.5 | (0, +∞) | 0.05–2 / 0.05 | Second exponent β. The Y expenditure fraction β/(α+β) rises with β and falls with a reduction. In production the exponent is an output elasticity and affects returns to scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-6), (7-7) · net-output, net-products, net-costs, net-surface |
| tA | A · Scale | A | × | 1 | (0, +∞) | 0.2–5 / 0.05 | Positive scale. Raising it scales output or the utility index up at fixed quantities. Lowering it scales down. Utility rankings are unchanged. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-6), (7-7) · net-output, net-products, net-costs, net-surface |
| Q | Q · Target | Q | units | 10 | (0, +∞) | 0.1–60 / 0.1 | Minimum output required. Raising Q weakly increases minimum expenditure for nested feasible sets. Lowering it relaxes the requirement. Q is not the profit-maximizing scale. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-6), (7-7) · net-output, net-products, net-costs, net-surface |
| w | w · Wage | w | $/h | 2 | (0, +∞) | 0.5–20 / 0.5 | Labor cost per hour. A higher wage makes labor relatively expensive and weakly raises conditional cost. A lower wage reverses the cost effect. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-6), (7-7) · net-output, net-products, net-costs, net-surface |
| rent | r · Rental | r | $/unit | 8 | (0, +∞) | 0.5–20 / 0.5 | Rental price per unit of capital. Raising rent increases relative capital cost. A reduction weakly lowers the minimized bill. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-6), (7-7) · net-output, net-products, net-costs, net-surface |
| out | p · Output price | p | $/unit | 9 | (0, +∞) | 0.5–40 / 0.5 | Offered unit revenue. Raising it improves the return to each scale. With constant returns a price above unit cost makes unrestricted profit unbounded. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-6), (7-7) · net-output |
| fc | b · Fixed cost | b | $ | 0 | [0, +∞) | 0–100 / 1 | Sunk overhead. One more dollar adds one dollar to total cost, one less subtracts it. Marginal cost is unchanged. Use finite values and the selected model assumptions. | −1 below lower bound | (7-6), (7-7) · net-costs |
| sign | Input notation | sign | option | 0 | [0, 1] ∩ ℤ | Menu | Choose input notation from Signed net outputs, Positive inputs. This is a categorical switch. Its index is not an economic magnitude. Switch notation and check the sign of each input. Select a listed option. | code 2 absent | (7-6), (7-7) · net-output |
| angle | θ · Rotation | θ | ° | 35 | (−∞, +∞) | 0–360 / 1 | Rotation of the projected grid. Increasing or decreasing it turns the viewpoint without changing any economic quantity. Use finite values and the selected model assumptions. | blank, no finite number | (7-6), (7-7) · net-surface |
| tilt | φ · Elevation | φ | ° | 32 | [5, 85] | 5–85 / 1 | Elevation of the viewing direction. Larger angles look farther down onto the grid. This affects perspective only. Bounded demonstration domain. The objective and graph use this interval. | −1 below lower bound | (7-6), (7-7) · net-surface |
| trho | ρ · Substitution | ρ | index | 0 | (−∞, 1) | -3–0.95 / 0.05 | CES curvature. Higher ρ increases substitution elasticity 1/(1−ρ), lower ρ reduces it. Zero gives the Cobb–Douglas limit. ρ < 1 is the strictly convex preference case. Use the linear family for the limit at 1. | blank, no finite number | (7-6), (7-7) · net-output, net-products, net-costs, net-surface |
| tcustom | Expression · x, y | f(x,y) | expression | sqrt(x*y) | Restricted expression in x, y. Finite on the sampled feasible set. | Text | Specify f(x,y) with + − * / ^, parentheses, ln, log, exp, sin, cos, sqrt, abs, min or max. Example sqrt(x*y). A domain hole may make derivatives or grid values unavailable. A general expression can have disconnected valid regions. Grid coverage is numerical. | ln(−1) undefined | (7-6), (7-7) · net-output, net-products, net-costs, net-surface |

## Theory of the firm → Producer rates · rates

Dependent readouts · pⱼ / pₖ, Firm 1

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| rateMode | Activities | rateMode | option | 0 | [0, 2] ∩ ℤ | Menu | Choose activities from Two inputs · RTS, Two outputs · RPT, One input and output · MP. This is a categorical switch. Its index is not an economic magnitude. Switch the pair of activities and compare the slopes. Select a listed option. | code 3 absent | (7-7) · producer-rates |
| r1 | pⱼ · First price | pⱼ | $ | 2 | (0, +∞) | 0.5–15 / 0.1 | pⱼ · First price. Switch the pair of activities and compare the slopes. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-7) · producer-rates |
| r2 | pₖ · Second price | pₖ | $ | 4 | (0, +∞) | 0.5–15 / 0.1 | pₖ · Second price. Switch the pair of activities and compare the slopes. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-7) · producer-rates |
| tech0 | Firm 1 · A | A₁ | × | 1 | (0, +∞) | 0.5–4 / 0.1 | Coordinate or technology coefficient for the selected activity pair. In the RTS case the rate is Ay/x. A larger numerator raises it and a larger denominator lowers it. In the other cases use the displayed frontier derivative. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-7) · producer-rates |
| rx0 | Firm 1 · j | j₁ | units | 6 | (0, +∞) | 1–19 / 0.1 | Coordinate or technology coefficient for the selected activity pair. In the RTS case the rate is Ay/x. A larger numerator raises it and a larger denominator lowers it. In the other cases use the displayed frontier derivative. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-7) · producer-rates |
| ry0 | Firm 1 · k or scale | k₁ | units | 10 | (0, +∞) | 1–20 / 0.1 | Coordinate or technology coefficient for the selected activity pair. In the RTS case the rate is Ay/x. A larger numerator raises it and a larger denominator lowers it. In the other cases use the displayed frontier derivative. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-7) · producer-rates |

## Theory of the firm → Two firms · firms

Dependent readouts · pⱼ / pₖ, Firm 1, Firm 2

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| rateMode | Activities | rateMode | option | 0 | [0, 2] ∩ ℤ | Menu | Choose activities from Two inputs · RTS, Two outputs · RPT, One input and output · MP. This is a categorical switch. Its index is not an economic magnitude. Match the two local rates, then compare them with prices. Select a listed option. | code 3 absent | (7-7), (7-8) · common-rates |
| r1 | pⱼ · First price | pⱼ | $ | 2 | (0, +∞) | 0.5–15 / 0.1 | pⱼ · First price. Match the two local rates, then compare them with prices. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-7), (7-8) · common-rates |
| r2 | pₖ · Second price | pₖ | $ | 4 | (0, +∞) | 0.5–15 / 0.1 | pₖ · Second price. Match the two local rates, then compare them with prices. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-7), (7-8) · common-rates |
| tech0 | Firm 1 · A | A₁ | × | 1 | (0, +∞) | 0.5–4 / 0.1 | Coordinate or technology coefficient for the selected activity pair. In the RTS case the rate is Ay/x. A larger numerator raises it and a larger denominator lowers it. In the other cases use the displayed frontier derivative. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-7), (7-8) · common-rates |
| rx0 | Firm 1 · j | j₁ | units | 6 | (0, +∞) | 1–19 / 0.1 | Coordinate or technology coefficient for the selected activity pair. In the RTS case the rate is Ay/x. A larger numerator raises it and a larger denominator lowers it. In the other cases use the displayed frontier derivative. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-7), (7-8) · common-rates |
| ry0 | Firm 1 · k or scale | k₁ | units | 10 | (0, +∞) | 1–20 / 0.1 | Coordinate or technology coefficient for the selected activity pair. In the RTS case the rate is Ay/x. A larger numerator raises it and a larger denominator lowers it. In the other cases use the displayed frontier derivative. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-7), (7-8) · common-rates |
| tech1 | Firm 2 · A | A₂ | × | 2 | (0, +∞) | 0.5–4 / 0.1 | Coordinate or technology coefficient for the selected activity pair. In the RTS case the rate is Ay/x. A larger numerator raises it and a larger denominator lowers it. In the other cases use the displayed frontier derivative. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-7), (7-8) · common-rates |
| rx1 | Firm 2 · j | j₂ | units | 7 | (0, +∞) | 1–19 / 0.1 | Coordinate or technology coefficient for the selected activity pair. In the RTS case the rate is Ay/x. A larger numerator raises it and a larger denominator lowers it. In the other cases use the displayed frontier derivative. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-7), (7-8) · common-rates |
| ry1 | Firm 2 · k or scale | k₂ | units | 10 | (0, +∞) | 1–20 / 0.1 | Coordinate or technology coefficient for the selected activity pair. In the RTS case the rate is Ay/x. A larger numerator raises it and a larger denominator lowers it. In the other cases use the displayed frontier derivative. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-7), (7-8) · common-rates |

## Market equilibrium → Commodity market · market

Dependent readouts · Trial price, Excess demand, Price, Quantity, CS, PS

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| ma | a · Demand intercept | a | units | 100 | (0, +∞) | 20–300 / 1 | Demand at a zero money price. More shifts demand right and less shifts it left. With positively sloped supply the clearing price follows. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-10) · commodity-market |
| mb | b · Demand slope | b | units/$ | 2 | (0, +∞) | 0.5–6 / 0.1 | Units of demand lost per dollar. Larger b lowers demand at each positive price and smaller b raises it. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-10) · commodity-market |
| mc0 | c · Supply intercept | c | units | 20 | [-100, 100] | -30–50 / 1 | Per-firm supply intercept. An increase shifts supply outward, lowering the interior clearing price. A decrease shifts it inward. Require nonnegative quantity and price at the schedule intersection. Adjust demand or firm count. | blank, undefined | (7-2), (7-10) · commodity-market |
| md | d · Supply slope | d | units/$ | 2 | (0, +∞) | 0.5–6 / 0.1 | Extra supply per dollar per firm. Larger d expands supply at positive prices. Smaller d contracts it. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-10) · commodity-market |
| mn | N · Firms | N | firms | 1 | [1, +∞) ∩ ℤ | 1–10 / 1 | Count of identical price takers. Entry expands aggregate supply when active and exit reduces it. The count of active firms is a positive integer. | −1 below lower bound | (7-2), (7-10) · commodity-market |
| mt | P · Trial price | P | $ | 15 | [0, +∞) | 0–100 / 0.5 | Price used to evaluate excess demand. Above clearing supply exceeds demand. Below clearing demand exceeds supply. Use finite values and the selected model assumptions. | −1 below lower bound | (7-2), (7-10) · commodity-market |

## Market equilibrium → Factor markets · factor

Dependent readouts · Wage, Rental, Trial demand

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| fp | P · Output price | P | $ | 5 | (0, +∞) | 1–20 / 0.5 | Good price multiplying physical productivity. A rise increases both competitive factor payments at fixed supplies. A fall reduces both. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-7), (7-10) · factor-market |
| fa | A · Productivity | A | × | 4 | (0, +∞) | 1–12 / 0.1 | Common productivity multiplier. Higher productivity raises value products and lower productivity reduces them. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-7), (7-10) · factor-market |
| fn | N · Firms | N | firms | 3 | [1, +∞) ∩ ℤ | 1–20 / 1 | Identical producers sharing the fixed stocks. With decreasing returns more firms raise aggregate output and fewer reduce it. The count of active firms is a positive integer. | −1 below lower bound | (7-7), (7-10) · factor-market |
| fl | L · Labor supply | L | h | 40 | (0, +∞) | 5–150 / 1 | Aggregate labor hours. At fixed capital extra labor lowers its own marginal value and raises that of capital. Less labor reverses this. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-7), (7-10) · factor-market |
| fk | K · Capital supply | K | units | 70 | (0, +∞) | 5–150 / 1 | Fixed capital stock. Increasing it lowers the rental and raises the wage. Decreasing it does the opposite. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-7), (7-10) · factor-market |
| fm | Factor | fm | option | 0 | [0, 1] ∩ ℤ | Menu | Choose factor from Labor, Capital. This is a categorical switch. Its index is not an economic magnitude. Compare derived demand with fixed factor supply. Select a listed option. | code 2 absent | (7-7), (7-10) · factor-market |
| ft | Trial factor price | r̃ | $ | 2 | (0, +∞) | 0.1–30 / 0.1 | Trial factor payment. A higher payment reduces derived demand, a lower payment raises it at a fixed complementary input. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-7), (7-10) · factor-market |

## Market equilibrium → Monopoly · monopoly

Dependent readouts · P monopoly, Markup, Deadweight loss

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| ma | a · Demand intercept | a | units | 100 | (0, +∞) | 20–300 / 1 | Demand at a zero money price. More shifts demand right and less shifts it left. With positively sloped supply the clearing price follows. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-12), (7-13) · monopoly-pricing |
| mb | b · Demand slope | b | units/$ | 2 | (0, +∞) | 0.5–6 / 0.1 | Units of demand lost per dollar. Larger b lowers demand at each positive price and smaller b raises it. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-12), (7-13) · monopoly-pricing |
| mm | MC · Unit cost | MC | $ | 10 | [0, 50] | 0–50 / 0.1 | Unit cost under constant marginal cost. Higher cost contracts both output choices. Lower cost expands them. An active monopoly comparison requires MC no higher than the demand choke price. Above it the firm shuts down. | −1 below lower bound | (7-12), (7-13) · monopoly-pricing |

## Mathematics → One variable · single

Dependent readouts · f(x), First derivative, Second derivative

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| function | Function | function | option | 1 | [0, 5] ∩ ℤ | Menu | Choose function from Linear, Quadratic, Power, Logarithm, Exponential, Non-convex technology. This is a categorical switch. Its index is not an economic magnitude. Inspect curvature and compare both endpoints. Select a listed option. | code 6 absent | (7-2), (7-7) · stationary-points |
| slope | a · Coefficient | a | × | 1 | (−∞, +∞) | -3–3 / 0.1 | Coefficient in the displayed function. For a(x−b)² a positive sign gives a minimum, a negative sign a maximum and zero a tie over the domain. Use finite values and the selected model assumptions. | blank, no finite number | (7-2), (7-7) · stationary-points |
| bend | b · Shape | b | × | 3 | [0.5, 5] | 0.5–5 / 0.1 | Shape parameter. The quadratic vertex moves right as b rises and left as b falls. In other families it controls the intercept, power or growth scale. Bounded demonstration domain. The objective and graph use this interval. | −1 below lower bound | (7-2), (7-7) · stationary-points |
| arg | x · Evaluation | x | units | 3 | [0.1, 6] | 0.1–6 / 0.1 | Horizontal evaluation coordinate. A move to the right increases x. The tangent direction depends on the derivative at this point. Bounded demonstration domain. The objective and graph use this interval. | −1 below lower bound | (7-2), (7-7) · stationary-points |

## Mathematics → Constrained optimization · multi

Dependent readouts · Gradient, dy/dx, Directional rate, det H

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| h1 | a · x curvature | a | units | 2 | (−∞, +∞) | -4–4 / 0.1 | Own x curvature enters as −a. Increasing a makes the objective more concave in x. Decreasing it weakens that curvature. Use finite values and the selected model assumptions. | blank, no finite number | (7-4), (7-9) · quadratic-contours, tangent-plane |
| h2 | b · y curvature | b | units | 2 | (−∞, +∞) | -4–4 / 0.1 | Own y curvature enters as −b. Increasing b makes the objective more concave in y. Decreasing it has the opposite effect. Use finite values and the selected model assumptions. | blank, no finite number | (7-4), (7-9) · quadratic-contours, tangent-plane |
| h3 | c · Cross effect | c | units | 0.5 | (−∞, +∞) | -4–4 / 0.1 | Mixed partial c. Raising it increases each marginal return at positive quantities of the other input. The constrained curvature depends on a+b+2c. Use finite values and the selected model assumptions. | blank, no finite number | (7-4), (7-9) · quadratic-contours, tangent-plane |
| hx | x · Allocation | x | units | 3 | [0, +∞) | 0–10 / 0.1 | First coordinate of the trial point. Increasing x raises the constraint residual and decreasing it lowers the residual at fixed y. Nonnegative trial coordinate. This point may lie off the equality line. The optimum is computed separately. | −1 below lower bound | (7-4), (7-9) · quadratic-contours, tangent-plane |
| hy | y · Allocation | y | units | 4 | [0, +∞) | 0–10 / 0.1 | Second coordinate of the trial point. A rise raises x+y−R one-for-one and a fall lowers it. Nonnegative trial coordinate. This point may lie off the equality line. The optimum is computed separately. | −1 below lower bound | (7-4), (7-9) · quadratic-contours, tangent-plane |
| hr | R · Total | R | units | 8 | (0, +∞) | 1–10 / 0.1 | Quantity shared by x and y. A larger total shifts the equality outward. A smaller total shifts it inward. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-4), (7-9) · quadratic-contours, tangent-plane |
| dir | Direction | θ | ° | 30 | (−∞, +∞) | 0–360 / 1 | Angle of a unit direction. Increasing or decreasing it rotates the projection of the gradient. Its sign depends on the gradient. Use finite values and the selected model assumptions. | blank, no finite number | (7-4), (7-9) · quadratic-contours, tangent-plane |
| angle | θ · Rotation | θ | ° | 35 | (−∞, +∞) | 0–360 / 1 | Rotation of the projected grid. Increasing or decreasing it turns the viewpoint without changing any economic quantity. Use finite values and the selected model assumptions. | blank, no finite number | (7-4), (7-9) · tangent-plane |
| tilt | φ · Elevation | φ | ° | 32 | [5, 85] | 5–85 / 1 | Elevation of the viewing direction. Larger angles look farther down onto the grid. This affects perspective only. Bounded demonstration domain. The objective and graph use this interval. | −1 below lower bound | (7-4), (7-9) · tangent-plane |

## Mathematics → Matrices · matrix

Dependent readouts · det A, Eigenvalues, Ax = v

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| rows | Rows | m | rows | 2 | [1, 6] ∩ ℤ | 1–6 / 1 | Number of equations in A. Adding a row adds one equation. Removing a row drops a restriction and may change uniqueness. Integer dimension supported by this editor. | −1 below lower bound | (7-4), (7-9) ·  |
| cols | Columns | n | columns | 2 | [1, 6] ∩ ℤ | 1–6 / 1 | Number of unknowns. More columns introduce more coordinates and fewer remove coordinates. Check rank before solving. Integer dimension supported by this editor. | −1 below lower bound | (7-4), (7-9) ·  |

## Dependency graph · graph

Dependent readouts · See plotted values, matrix results or selected item.

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| layout | Layout | layout | option | 0 | [0, 4] ∩ ℤ | Menu | Choose layout from Hierarchical, Force-directed, Chapter groups, Derivation tree, Learning order. This is a categorical switch. Its index is not an economic magnitude. Select a node and follow the highlighted dependencies. Select a listed option. | code 5 absent | (7-1), (7-2), (7-3), (7-4), (7-5), (7-6), (7-7), (7-8), (7-9), (7-10), (7-11), (7-12), (7-13), (7-14) · dependency-graph |
| chapter | Chapter | chapter | option | 0 | [0, 7] ∩ ℤ | Menu | Choose chapter from All, Appendix, 2, 3, 4, 5, 6, 7. This is a categorical switch. Its index is not an economic magnitude. Select a node and follow the highlighted dependencies. Select a listed option. | code 8 absent | (7-1), (7-2), (7-3), (7-4), (7-5), (7-6), (7-7), (7-8), (7-9), (7-10), (7-11), (7-12), (7-13), (7-14) · dependency-graph |
| edge | Relationship | edge | option | 0 | [0, 6] ∩ ℤ | Menu | Choose relationship from All, Requires, Derived from, Implies, Used to prove, Limited by, Visualized by. This is a categorical switch. Its index is not an economic magnitude. Select a node and follow the highlighted dependencies. Select a listed option. | code 7 absent | (7-1), (7-2), (7-3), (7-4), (7-5), (7-6), (7-7), (7-8), (7-9), (7-10), (7-11), (7-12), (7-13), (7-14) · dependency-graph |
| focus | Highlight | focus | option | 0 | [0, 4] ∩ ℤ | Menu | Choose highlight from Prerequisites, Consequences, Direct neighbors, Shortest path, All. This is a categorical switch. Its index is not an economic magnitude. Select a node and follow the highlighted dependencies. Select a listed option. | code 5 absent | (7-1), (7-2), (7-3), (7-4), (7-5), (7-6), (7-7), (7-8), (7-9), (7-10), (7-11), (7-12), (7-13), (7-14) · dependency-graph |
| isolate | Scope | isolate | option | 0 | [0, 1] ∩ ℤ | Menu | Choose scope from All visible, Focus only. This is a categorical switch. Its index is not an economic magnitude. Select a node and follow the highlighted dependencies. Select a listed option. | code 2 absent | (7-1), (7-2), (7-3), (7-4), (7-5), (7-6), (7-7), (7-8), (7-9), (7-10), (7-11), (7-12), (7-13), (7-14) · dependency-graph |
| to | Path destination | to | option | 10 | [0, 29] ∩ ℤ | Menu | Choose path destination from (7-1) Individual utility, (7-2) Consumer optimization, (7-3) Common substitution rates, (7-4) Constrained exchange, (7-5) Consumption efficiency, (7-6) Signed net output, (7-7) Producer optimization, (7-8) Common producer rates, (7-9) Production efficiency, (7-10) Competitive factor pricing, (7-11) The efficiency chain, (7-12) Relative marginal costs, (7-13) Proportional pricing, (7-14) Labor and leisure, Ordinal rankings, Marginal utility, MRS · RCS, Resource feasibility, Common prices, Lagrange method, Differentials, Curvature tests, Marginal product, Technical substitution, Marginal cost, Product mix, General optimality, Limits of tangency, Monopoly, Figure 7-1. This is a categorical switch. Its index is not an economic magnitude. Select a node and follow the highlighted dependencies. Select a listed option. | code 30 absent | (7-1), (7-2), (7-3), (7-4), (7-5), (7-6), (7-7), (7-8), (7-9), (7-10), (7-11), (7-12), (7-13), (7-14) · dependency-graph |

## Comparative statics · compare

Dependent readouts · See plotted values, matrix results or selected item.

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| cmp | Model | Model | option | 0 | [0, 5] ∩ ℤ | Menu | Choose model from Consumer choice, Cost minimization, Endowments, Product pricing, Linear substitutes, Profit existence. This is a categorical switch. Its index is not an economic magnitude. Capture A, change one determinant and compare B. Select a listed option. | code 6 absent | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| vary | Horizontal parameter | vary | option | 0 | [0, 4] ∩ ℤ | Menu | Choose horizontal parameter from I, px, py, α, β. This is a categorical switch. Its index is not an economic magnitude. Capture A, change one determinant and compare B. Select a listed option. | code 5 absent | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| vary2 | Heatmap vertical | vary2 | option | 1 | [0, 4] ∩ ℤ | Menu | Choose heatmap vertical from I, px, py, α, β. This is a categorical switch. Its index is not an economic magnitude. Capture A, change one determinant and compare B. Select a listed option. | code 5 absent | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp0p0 | I | I | model units | 120 | (0, +∞) | 5–300 / 0.05 | Modified I in Consumer choice. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp0p1 | px | px | model units | 4 | (0, +∞) | 0.5–20 / 0.05 | Modified px in Consumer choice. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp0p2 | py | py | model units | 2 | (0, +∞) | 0.5–15 / 0.05 | Modified py in Consumer choice. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp0p3 | α | α | model units | 0.5 | (0, +∞) | 0.1–1 / 0.05 | Modified α in Consumer choice. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp0p4 | β | β | model units | 0.5 | (0, +∞) | 0.1–1 / 0.05 | Modified β in Consumer choice. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp1p0 | Q | Q | model units | 10 | (0, +∞) | 1–50 / 0.05 | Modified Q in Cost minimization. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp1p1 | w | w | model units | 2 | (0, +∞) | 0.5–12 / 0.05 | Modified w in Cost minimization. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp1p2 | r | r | model units | 8 | (0, +∞) | 0.5–20 / 0.05 | Modified r in Cost minimization. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp1p3 | A | A | model units | 1 | (0, +∞) | 0.5–4 / 0.05 | Modified A in Cost minimization. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp1p4 | α | α | model units | 0.5 | (0, +∞) | 0.1–1 / 0.05 | Modified α in Cost minimization. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp2p0 | X | X | model units | 100 | (0, +∞) | 10–200 / 0.05 | Modified X in Endowments. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp2p1 | Y | Y | model units | 100 | (0, +∞) | 10–200 / 0.05 | Modified Y in Endowments. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp2p2 | ωₓ % | ωₓ % | model units | 20 | [0, 100] | 5–95 / 0.05 | Modified ωₓ % in Endowments. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. Use finite values and the selected model assumptions. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp2p3 | ωᵧ % | ωᵧ % | model units | 80 | [0, 100] | 5–95 / 0.05 | Modified ωᵧ % in Endowments. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. Use finite values and the selected model assumptions. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp2p4 | α | α | model units | 0.5 | (0, 1) | 0.1–0.9 / 0.05 | Modified α in Endowments. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. CES and normalized shares require positive weights on both goods. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp3p0 | MP | MP | model units | 6 | (0, +∞) | 1–12 / 0.05 | Modified MP in Product pricing. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp3p1 | κ | κ | model units | 3 | (0, +∞) | 0.5–5 / 0.05 | Modified κ in Product pricing. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp3p2 | r | r | model units | 12 | (0, +∞) | 1–40 / 0.05 | Modified r in Product pricing. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp4p0 | I | I | model units | 120 | (0, +∞) | 5–300 / 0.05 | Modified I in Linear substitutes. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp4p1 | px | px | model units | 4 | (0, +∞) | 0.5–20 / 0.05 | Modified px in Linear substitutes. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp4p2 | py | py | model units | 2 | (0, +∞) | 0.5–15 / 0.05 | Modified py in Linear substitutes. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp4p3 | α | α | model units | 0.5 | (0, +∞) | 0.1–1 / 0.05 | Modified α in Linear substitutes. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp4p4 | β | β | model units | 0.5 | (0, +∞) | 0.1–1 / 0.05 | Modified β in Linear substitutes. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp5p0 | p | p | model units | 5 | (0, +∞) | 1–15 / 0.05 | Modified p in Profit existence. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp5p1 | w | w | model units | 2 | (0, +∞) | 0.5–12 / 0.05 | Modified w in Profit existence. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp5p2 | r | r | model units | 8 | (0, +∞) | 0.5–20 / 0.05 | Modified r in Profit existence. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp5p3 | A | A | model units | 1 | (0, +∞) | 0.5–4 / 0.05 | Modified A in Profit existence. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |
| cmp5p4 | α | α | model units | 0.5 | (0, +∞) | 0.1–1 / 0.05 | Modified α in Profit existence. Compare with A at the same commodity units. The derivative estimates the response per unit increase. Negate it for a small decrease away from switching points. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-2), (7-9), (7-14) · sensitivity, sensitivity-map |

## Exercises · quiz

Dependent readouts · See plotted values, matrix results or selected item.

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| oral | Mode | oral | option | 0 | [0, 1] ∩ ℤ | Menu | Choose mode from Numerical exercises, Graduate oral examination. This is a categorical switch. Its index is not an economic magnitude. Check the displayed assumptions. Select a listed option. | code 2 absent | Unnumbered discussion ·  |

## Welfare economics → 7-10 · pricing

Dependent readouts · MCⱼ, MCₖ, pⱼ / pₖ, MCⱼ / MCₖ, Price j, Price k, Real wage

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| r | r · Factor price | r | $/h | 12 | (0, +∞) | 1–60 / 0.5 | Payment per unit of the common factor. Raising it increases both marginal costs proportionally at fixed productivity. Lowering it reverses that effect. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-10) · competitive-pricing |
| priceTech | Technology | priceTech | option | 0 | [0, 1] ∩ ℤ | Menu | Choose technology from Constant MP, Diminishing · A√X. This is a categorical switch. Its index is not an economic magnitude. Set offered prices to cost and inspect both hiring decisions. Select a listed option. | code 2 absent | (7-10) · competitive-pricing |
| mp | MPⱼ · Productivity | MPⱼ | j/h | 6 | (0, +∞) | 1–20 / 0.25 | Additional j per factor hour. MCⱼ=r/MPⱼ falls as productivity rises and rises as it falls. At fixed κ the real wage moves with MP. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-10) · competitive-pricing |
| mpb | MPₖ · Productivity | MPₖ | k/h | 4 | (0, +∞) | 1–20 / 0.25 | Additional k per hour. Raising it lowers MCₖ and raises the k forgone per extra j. Decreasing it reverses both effects. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-10) · competitive-pricing |
| pj | pⱼ · Offered price | pⱼ | $/j | 2 | (0, +∞) | 0.001–600 / 0.01 | Revenue per j. At fixed productivity a price rise increases value product. Below cost, a constant-returns activity shuts down. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-10) · competitive-pricing |
| pk | pₖ · Offered price | pₖ | $/k | 3 | (0, +∞) | 0.001–600 / 0.01 | Revenue per k. At fixed MP a higher price raises the return per input. Lower prices reduce that return. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-10) · competitive-pricing |
| prodJ | Aⱼ · Productivity | Aⱼ | j/√h | 24 | (0, +∞) | 1–40 / 0.5 | The diminishing technology gives MP=A/(2√X). Raising A or reducing X increases MP. Lowering A or raising X decreases it. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-10) · competitive-pricing |
| inputJ | Xⱼ · Input | Xⱼ | h | 4 | (0, +∞) | 0.1–25 / 0.1 | The diminishing technology gives MP=A/(2√X). Raising A or reducing X increases MP. Lowering A or raising X decreases it. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-10) · competitive-pricing |
| prodK | Aₖ · Productivity | Aₖ | k/√h | 16 | (0, +∞) | 1–40 / 0.5 | The diminishing technology gives MP=A/(2√X). Raising A or reducing X increases MP. Lowering A or raising X decreases it. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-10) · competitive-pricing |
| inputK | Xₖ · Input | Xₖ | h | 4 | (0, +∞) | 0.1–25 / 0.1 | The diminishing technology gives MP=A/(2√X). Raising A or reducing X increases MP. Lowering A or raising X decreases it. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-10) · competitive-pricing |

## Welfare economics → 7-11 · chain

Dependent readouts · MCⱼ, MCₖ, pⱼ / pₖ, MCⱼ / MCₖ, Price j, Price k, Real wage

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| r | r · Factor price | r | $/h | 12 | (0, +∞) | 1–60 / 0.5 | Payment per unit of the common factor. Raising it increases both marginal costs proportionally at fixed productivity. Lowering it reverses that effect. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-10), (7-11) · efficiency-chain |
| mp | MPⱼ · Productivity | MPⱼ | j/h | 6 | (0, +∞) | 1–20 / 0.25 | Additional j per factor hour. MCⱼ=r/MPⱼ falls as productivity rises and rises as it falls. At fixed κ the real wage moves with MP. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-10), (7-11) · efficiency-chain |
| mpb | MPₖ · Productivity | MPₖ | k/h | 4 | (0, +∞) | 1–20 / 0.25 | Additional k per hour. Raising it lowers MCₖ and raises the k forgone per extra j. Decreasing it reverses both effects. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-10), (7-11) · efficiency-chain |

## Welfare economics → 7-12 · relative

Dependent readouts · MCⱼ, MCₖ, pⱼ / pₖ, MCⱼ / MCₖ, Price j, Price k, Real wage

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| r | r · Factor price | r | $/h | 12 | (0, +∞) | 1–60 / 0.5 | Payment per unit of the common factor. Raising it increases both marginal costs proportionally at fixed productivity. Lowering it reverses that effect. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-11), (7-12) · relative-costs |
| mp | MPⱼ · Productivity | MPⱼ | j/h | 6 | (0, +∞) | 1–20 / 0.25 | Additional j per factor hour. MCⱼ=r/MPⱼ falls as productivity rises and rises as it falls. At fixed κ the real wage moves with MP. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-11), (7-12) · relative-costs |
| mpb | MPₖ · Productivity | MPₖ | k/h | 4 | (0, +∞) | 1–20 / 0.25 | Additional k per hour. Raising it lowers MCₖ and raises the k forgone per extra j. Decreasing it reverses both effects. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-11), (7-12) · relative-costs |
| k | κ · Common multiplier | κ | × | 3 | (0, +∞) | 0.1–6 / 0.05 | Common multiplier κ on marginal costs. Higher κ moves both output prices up the ray and reduces r/p. Lower κ does the reverse. The j/k price ratio cancels κ. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-11), (7-12) · relative-costs |

## Welfare economics → 7-13 · markup

Dependent readouts · MCⱼ, MCₖ, pⱼ / pₖ, MCⱼ / MCₖ, Price j, Price k, Real wage

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| r | r · Factor price | r | $/h | 12 | (0, +∞) | 1–60 / 0.5 | Payment per unit of the common factor. Raising it increases both marginal costs proportionally at fixed productivity. Lowering it reverses that effect. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-12), (7-13) · proportional-pricing |
| mp | MPⱼ · Productivity | MPⱼ | j/h | 6 | (0, +∞) | 1–20 / 0.25 | Additional j per factor hour. MCⱼ=r/MPⱼ falls as productivity rises and rises as it falls. At fixed κ the real wage moves with MP. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-12), (7-13) · proportional-pricing |
| mpb | MPₖ · Productivity | MPₖ | k/h | 4 | (0, +∞) | 1–20 / 0.25 | Additional k per hour. Raising it lowers MCₖ and raises the k forgone per extra j. Decreasing it reverses both effects. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-12), (7-13) · proportional-pricing |
| k | κ · Common multiplier | κ | × | 3 | (0, +∞) | 0.1–6 / 0.05 | Common multiplier κ on marginal costs. Higher κ moves both output prices up the ray and reduces r/p. Lower κ does the reverse. The j/k price ratio cancels κ. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-12), (7-13) · proportional-pricing |

## Pareto efficiency → Labor & leisure · labor

Dependent readouts · Hours worked, Consumption, Real wage, Surplus / h

| ID | Label | Symbol | Unit | Default / valid example | Domain | Slider / step | Role, directions and assumptions | Invalid example and reason | Equations and graphs |
|---|---|---|---|---|---|---|---|---|---|
| r | r · Factor price | r | $/h | 12 | (0, +∞) | 1–60 / 0.5 | Payment per unit of the common factor. Raising it increases both marginal costs proportionally at fixed productivity. Lowering it reverses that effect. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-13), (7-14) · labor-wedge |
| mp | MPⱼ · Productivity | MPⱼ | j/h | 6 | (0, +∞) | 1–20 / 0.25 | Additional j per factor hour. MCⱼ=r/MPⱼ falls as productivity rises and rises as it falls. At fixed κ the real wage moves with MP. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-13), (7-14) · labor-wedge |
| k | κ · Common multiplier | κ | × | 3 | (0, +∞) | 0.1–6 / 0.05 | Common multiplier κ on marginal costs. Higher κ moves both output prices up the ray and reduces r/p. Lower κ does the reverse. The j/k price ratio cancels κ. A positive quantity is required by this specification. Zero can destroy a ratio, logarithm or interior solution. | −1 below lower bound | (7-13), (7-14) · labor-wedge |
| T | T · Available time | T | h | 16 | [8, +∞) | 2–24 / 1 | Hours in the period. More hours permit more labor at fixed leisure. At least one hour is needed for this finite comparison. Time must cover leisure and allow one extra hour of work. | blank, undefined | (7-13), (7-14) · labor-wedge |
| leisure | L · Leisure | L | h | 8 | [1, 16] | 1–16 / 0.25 | Hours retained. One more hour reduces work by one and consumption by r/p. One less hour releases MP units of output. One full hour must be available for the illustrated change. | −1 below lower bound | (7-13), (7-14) · labor-wedge |
| V | V · Other income | V | $ | 8 | [0, +∞) | 0–100 / 1 | Exogenous money income. A one-dollar increase lifts the consumption budget by 1/p units. A decrease shifts it down. Use finite values and the selected model assumptions. | −1 below lower bound | (7-13), (7-14) · labor-wedge |

# 8. Presentation Scenario Catalog

The 28 core scripts are followed by two supplementary exercises. Start a script to load the settings in its table. Each action can be performed manually on the named number field or by advancing the script. Do one of these at a time. Step links rebuild all preceding changes. A manual edit does not advance the step counter. Numerical output below is rounded after computation. Changes in index units are specific to the stated normalization.

## WEL-INTRO-001

### Title

Pareto improvement versus welfare ambiguity

### Academic Objective

Distinguish a unanimous weak gain from a redistributive conflict.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 201 · Teaching calibration

### Relevant Equation Numbers

Unnumbered discussion

### Suggested Presenter

1

### Suggested Presentation Position

1

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

utility-frontier · Utility possibility frontier

### Exact Application Navigation Path

Scenario library → WEL-INTRO-001 · Pareto improvement versus welfare ambiguity · P1. Underlying model — Pareto efficiency → Efficiency & equity

### Direct Scenario URL

[index.html#scenario=WEL-INTRO-001&step=0](../index.html#scenario=WEL-INTRO-001&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

The line U₂=100−U₁ lies between (0,100) and (100,0). D=(share,100−share−waste). Identity utilities are a teaching normalization. Ethical weights are additional assumptions. Strictly increasing identity utility, fixed total 100.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| share | I · Resource allocation | I | 40 | units |
| waste | Unused resources | W | 20 | units |
| ethic | θ · Ethical weight | θ | 0.5 | ratio |

### Initial Calculated Results

I = 40 · II = 40 · Minimum = 40 · Weighted index = 40

II=100−40−20=40. Weighted index=0.5×40+0.5×40=40.

### Initial Graph Appearance

Axes I · utility index × II · utility index. Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Efficient allocations #c18b16 solid. Points — D (40, 40) #2961da circle.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 0 units | Unused resources (waste) | 20 | 0 |
| 2 | Enter 70 units | I · Resource allocation (share) | 40 | 70 |

#### Step 1 · [index.html#scenario=WEL-INTRO-001&step=1](../index.html#scenario=WEL-INTRO-001&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of Unused resources and type 0. The active graph is utility-frontier. Unnumbered discussion.

**Calculate.** II=100−40−0=60. Weighted index=0.5×40+0.5×60=50.

**Read the new values.** I = 40 · II = 60 · Minimum = 40 · Weighted index = 50

**Point and say.** “Move vertically to the frontier. II receives the unused units and I keeps 40.” Axes I · utility index × II · utility index. Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Efficient allocations #c18b16 solid. Points — D (40, 60) #2961da circle.

**Mechanism.** Unused stock. Reducing waste gives those units to II at fixed I. More waste lowers II’s level. Distinguish a unanimous weak gain from a redistributive conflict.

**Question.** Why can unanimity leave states incomparable? A gain and a loss violate dominance in both directions. With identity indices, (40,60) and (70,30) reverse the two personal orderings. Feasibility alone gives no interpersonal weights. A compensation that could be paid differs from one actually implemented.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-INTRO-001-step-01.png.

#### Step 2 · [index.html#scenario=WEL-INTRO-001&step=2](../index.html#scenario=WEL-INTRO-001&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of I · Resource allocation and type 70. The active graph is utility-frontier. Unnumbered discussion.

**Calculate.** II=100−70−0=30. Weighted index=0.5×70+0.5×30=50.

**Read the new values.** I = 70 · II = 30 · Minimum = 30 · Weighted index = 50

**Point and say.** “Move southeast along the frontier. I gains only by taking units from II.” Axes I · utility index × II · utility index. Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Efficient allocations #c18b16 solid. Points — D (70, 30) #2961da circle.

**Mechanism.** Units going to I. At fixed waste the residual for II falls one-for-one as this rises. Moving back transfers units to II. Distinguish a unanimous weak gain from a redistributive conflict.

**Question.** Why can unanimity leave states incomparable? A gain and a loss violate dominance in both directions. With identity indices, (40,60) and (70,30) reverse the two personal orderings. Feasibility alone gives no interpersonal weights. A compensation that could be paid differs from one actually implemented.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-INTRO-001-step-02.png.

### Final Numerical Results

I = 70 · II = 30 · Minimum = 30 · Weighted index = 50

### Final Economic Conclusion

More total use can help without harming anyone. Comparing efficient splits needs a value judgment.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check Unused resources (waste) = 20.

### Transition to the Next Topic

Separate a ranking from its numerical representation.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-INTRO-001-step-00.png through WEL-INTRO-001-step-02.png.

## WEL-UTILITY-001

### Title

Ordinal utility and interpersonal comparison

### Academic Objective

Separate a ranking from its numerical representation.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 201 · 2-3 p.17, Ch.7 p.201

### Relevant Equation Numbers

(7-1)

### Suggested Presenter

1

### Suggested Presentation Position

2

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

ordinal-ranking · The same budget, different rankings

### Exact Application Navigation Path

Scenario library → WEL-UTILITY-001 · Ordinal utility and interpersonal comparison · P1. Underlying model — Consumer theory → Utility indices

### Direct Scenario URL

[index.html#scenario=WEL-UTILITY-001&step=0](../index.html#scenario=WEL-UTILITY-001&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

Draw $p_x x+p_y y=I$ between $(I/p_x,0)$ and $(0,I/p_y)$. Shade the budget triangle. For $U=Ax^a y^b$ plot $y=(U/Ax^a)^{1/b}$ where the denominator is $A$ times $x^a$. At the interior optimum $x=aI/((a+b)p_x),y=bI/((a+b)p_y)$. For substitutes compare $a/p_x$ with $b/p_y$. Equality gives a segment of solutions. Plot W=aU+b, a asinh(U)+b or aU³+b using the same level sets. The alternative preference uses its own weights. Static, independent preferences. Scales may differ across people.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| ordtype | Preferences | ordtype | 0 | option |
| orda | α · First weight | α | 0.5 | ratio |
| ordb | β · Second weight | β | 0.5 | ratio |
| ordA | A · Scale | A | 1 | × |
| otherUtype | Alternative · Preferences | Alternative | 0 | option |
| otherUa | Alternative · α · First weight | α | 0.75 | ratio |
| otherUb | Alternative · β · Second weight | β | 0.25 | ratio |
| otherUA | Alternative · A · Scale | A | 1 | × |
| I | I · Income | I | 120 | $ |
| px | pₓ · X price | pₓ | 4 | $ |
| py | pᵧ · Y price | pᵧ | 2 | $ |
| affine | a · Scale | a | 2 | × |
| shift | b · Shift | b | 3 | index |
| transform | Transformation | transform | 0 | option |
| ordShare | Trial X spending | sₓ | 25 | % |

### Initial Calculated Results

Optimal x = 15 · Optimal y = 30 · Trial U = 18.3711731 · Maximum U = 21.2132034 · Maximum W = 45.4264069

W*=2×√(15×30)+(3)=45.4264069. The argmax stays (15,30).

### Initial Graph Appearance

Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 33.0, 0.0, 66.0]. Legend — Budget #758398 solid, U and W #2961da solid, Alternative #d96a27 dash 5 4. Points — U (15, 30) #2961da circle, V (22.5, 15) #d96a27 circle, D (7.5, 45) #758398 circle.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. Preferences = Cobb–Douglas. Alternative · Preferences = Cobb–Douglas. Transformation = aU+b. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 4 × | a · Scale (affine) | 2 | 4 |
| 2 | Enter -8 index | b · Shift (shift) | 3 | -8 |

#### Step 1 · [index.html#scenario=WEL-UTILITY-001&step=1](../index.html#scenario=WEL-UTILITY-001&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of a · Scale and type 4. The active graph is ordinal-ranking. (7-1).

**Calculate.** W*=4×√(15×30)+(3)=87.8528137. The argmax stays (15,30).

**Read the new values.** Optimal x = 15 · Optimal y = 30 · Trial U = 18.3711731 · Maximum U = 21.2132034 · Maximum W = 87.8528137

**Point and say.** “Rescale the ranking. The blue optimum remains in place.” Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 33.0, 0.0, 66.0]. Legend — Budget #758398 solid, U and W #2961da solid, Alternative #d96a27 dash 5 4. Points — U (15, 30) #2961da circle, V (22.5, 15) #d96a27 circle, D (7.5, 45) #758398 circle.

**Mechanism.** Positive scale on a transformed utility. Increasing or decreasing it changes index gaps without changing the order. Separate a ranking from its numerical representation.

**Question.** Can cardinal measurement by itself settle redistribution? No common interpersonal unit follows. Two personal cardinal scales can admit independent positive affine changes. Rescaling just one index can reverse a weighted sum comparison while preserving individual choices.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-UTILITY-001-step-01.png.

#### Step 2 · [index.html#scenario=WEL-UTILITY-001&step=2](../index.html#scenario=WEL-UTILITY-001&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of b · Shift and type -8. The active graph is ordinal-ranking. (7-1).

**Calculate.** W*=4×√(15×30)+(-8)=76.8528137. The argmax stays (15,30).

**Read the new values.** Optimal x = 15 · Optimal y = 30 · Trial U = 18.3711731 · Maximum U = 21.2132034 · Maximum W = 76.8528137

**Point and say.** “Translate the index. The displayed levels change again without moving demand.” Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 33.0, 0.0, 66.0]. Legend — Budget #758398 solid, U and W #2961da solid, Alternative #d96a27 dash 5 4. Points — U (15, 30) #2961da circle, V (22.5, 15) #d96a27 circle, D (7.5, 45) #758398 circle.

**Mechanism.** Translation of an ordinal index. All levels rise or fall by the same increment. The order and demand are unchanged. Separate a ranking from its numerical representation.

**Question.** Can cardinal measurement by itself settle redistribution? No common interpersonal unit follows. Two personal cardinal scales can admit independent positive affine changes. Rescaling just one index can reverse a weighted sum comparison while preserving individual choices.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-UTILITY-001-step-02.png.

### Final Numerical Results

Optimal x = 15 · Optimal y = 30 · Trial U = 18.3711731 · Maximum U = 21.2132034 · Maximum W = 76.8528137

### Final Economic Conclusion

A common-looking number is not evidence of interpersonal comparability.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check a · Scale (affine) = 2.

### Transition to the Next Topic

Derive the interior choice and verify its budget.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-UTILITY-001-step-00.png through WEL-UTILITY-001-step-02.png.

## WEL-CONS-001

### Title

Consumer utility maximization

### Academic Objective

Derive the interior choice and verify its budget.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 203 · 2-2 p.13, 7-1 p.203

### Relevant Equation Numbers

(7-1), (7-2)

### Suggested Presenter

1

### Suggested Presentation Position

3

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

utility-maximization · Utility maximization

### Exact Application Navigation Path

Scenario library → WEL-CONS-001 · Consumer utility maximization · P1. Underlying model — Consumer theory → Consumer choice

### Direct Scenario URL

[index.html#scenario=WEL-CONS-001&step=0](../index.html#scenario=WEL-CONS-001&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

Draw $p_x x+p_y y=I$ between $(I/p_x,0)$ and $(0,I/p_y)$. Shade the budget triangle. For $U=Ax^a y^b$ plot $y=(U/Ax^a)^{1/b}$ where the denominator is $A$ times $x^a$. At the interior optimum $x=aI/((a+b)p_x),y=bI/((a+b)p_y)$. For substitutes compare $a/p_x$ with $b/p_y$. Equality gives a segment of solutions. Static, independent preferences. Scales may differ across people. Interior differentiable optimum, positive prices and MUₖ, sufficient curvature. At corners use one-sided conditions.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| ctype | Preferences | ctype | 0 | option |
| ca | α · First weight | α | 0.5 | ratio |
| cb | β · Second weight | β | 0.5 | ratio |
| cA | A · Scale | A | 1 | × |
| I | I · Income | I | 80 | $ |
| px | pₓ · Price | pₓ | 4 | $/X |
| py | pᵧ · Price | pᵧ | 2 | $/Y |
| dpath | Demand diagram | dpath | 0 | option |
| px2 | New price of X | pₓ′ | 6 | $/X |
| angle | θ · Rotation | θ | 35 | ° |
| tilt | φ · Elevation | φ | 32 | ° |

### Initial Calculated Results

Optimal x = 10 · Optimal y = 20 · Utility = 14.1421356 · MRS = 2

x=80/(2×4)=10, y=80/(2×2)=20. MRS=4/2.

### Initial Graph Appearance

Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 22.4, 0.0, 44.8]. Legend — Budget set #2961da fill, Budget #758398 solid, Other utility levels #758398 dash 3 5, I · utility #2961da solid. Points — I (10, 20) #2961da circle. Drag I to change income.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. Preferences = Cobb–Douglas. Demand diagram = Individual demand. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 120 $ | I · Income (I) | 80 | 120 |
| 2 | Enter 6 $/X | pₓ · Price (px) | 4 | 6 |

#### Step 1 · [index.html#scenario=WEL-CONS-001&step=1](../index.html#scenario=WEL-CONS-001&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of I · Income and type 120. The active graph is utility-maximization. (7-1), (7-2).

**Calculate.** x=120/(2×4)=15, y=120/(2×2)=30. MRS=4/2.

**Read the new values.** Optimal x = 15 · Optimal y = 30 · Utility = 21.2132034 · MRS = 2

**Point and say.** “The budget expands parallel to itself and the optimal bundle moves out.” Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 33.6, 0.0, 67.2]. Legend — Budget set #2961da fill, Budget #758398 solid, Other utility levels #758398 dash 3 5, I · utility #2961da solid. Points — I (15, 30) #2961da circle. Drag I to change income.

**Mechanism.** Money available for purchases. The constraint pₓx+pᵧy≤I shifts parallel to itself. For Cobb–Douglas each demand is proportional to I. Derive the interior choice and verify its budget.

**Question.** What guarantees the consumer optimum? Budget exhaustion, tangency and suitable global shape. Positive prices give a compact budget and monotonicity exhausts it. Strictly quasi-concave Cobb–Douglas preferences with positive weights select a unique interior optimum. A stationary point of an arbitrary function need not maximize.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-CONS-001-step-01.png.

#### Step 2 · [index.html#scenario=WEL-CONS-001&step=2](../index.html#scenario=WEL-CONS-001&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of pₓ · Price and type 6. The active graph is utility-maximization. (7-1), (7-2).

**Calculate.** x=120/(2×6)=10, y=120/(2×2)=30. MRS=6/2.

**Read the new values.** Optimal x = 10 · Optimal y = 30 · Utility = 17.3205081 · MRS = 3

**Point and say.** “The budget rotates inward around the Y intercept. The consumer buys less X.” Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 22.4, 0.0, 67.2]. Legend — Budget set #2961da fill, Budget #758398 solid, Other utility levels #758398 dash 3 5, I · utility #2961da solid. Points — I (10, 30) #2961da circle. Drag I to change income.

**Mechanism.** Money per X. The intercept I/pₓ falls as pₓ rises and rises when pₓ falls. The budget rotates about I/pᵧ. Demand also depends on preferences. Derive the interior choice and verify its budget.

**Question.** What guarantees the consumer optimum? Budget exhaustion, tangency and suitable global shape. Positive prices give a compact budget and monotonicity exhausts it. Strictly quasi-concave Cobb–Douglas preferences with positive weights select a unique interior optimum. A stationary point of an arbitrary function need not maximize.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-CONS-001-step-02.png.

### Final Numerical Results

Optimal x = 10 · Optimal y = 30 · Utility = 17.3205081 · MRS = 3

### Final Economic Conclusion

Price changes rotate the budget. Equal Cobb–Douglas weights split spending equally.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check I · Income (I) = 80.

### Transition to the Next Topic

Separate equality of marginal rates from equality of quantities.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-CONS-001-step-00.png through WEL-CONS-001-step-02.png.

## WEL-CONS-002

### Title

Equality of marginal rates of substitution

### Academic Objective

Separate equality of marginal rates from equality of quantities.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 203 · 2-2 p.13, 7-1 p.203

### Relevant Equation Numbers

(7-2), (7-3)

### Suggested Presenter

1

### Suggested Presentation Position

4

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

common-prices · Utility maximization

### Exact Application Navigation Path

Scenario library → WEL-CONS-002 · Equality of marginal rates of substitution · P1. Underlying model — Consumer theory → Two consumers

### Direct Scenario URL

[index.html#scenario=WEL-CONS-002&step=0](../index.html#scenario=WEL-CONS-002&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

Draw $p_x x+p_y y=I$ between $(I/p_x,0)$ and $(0,I/p_y)$. Shade the budget triangle. For $U=Ax^a y^b$ plot $y=(U/Ax^a)^{1/b}$ where the denominator is $A$ times $x^a$. At the interior optimum $x=aI/((a+b)p_x),y=bI/((a+b)p_y)$. For substitutes compare $a/p_x$ with $b/p_y$. Equality gives a segment of solutions. Repeat for J with II’s own weights. This overlays two personal coordinate systems, unlike a box. Interior differentiable optimum, positive prices and MUₖ, sufficient curvature. At corners use one-sided conditions. Both households optimize at smooth interior bundles. Rationing or different taxes can break the result.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| ctype | Preferences | ctype | 0 | option |
| ca | α · First weight | α | 0.5 | ratio |
| cb | β · Second weight | β | 0.5 | ratio |
| cA | A · Scale | A | 1 | × |
| I | I · Income | I | 120 | $ |
| px | pₓ · Price | pₓ | 4 | $/X |
| py | pᵧ · Price | pᵧ | 2 | $/Y |
| c2type | II · Preferences | II | 0 | option |
| c2a | II · α · First weight | α | 0.7 | ratio |
| c2b | II · β · Second weight | β | 0.3 | ratio |
| c2A | II · A · Scale | A | 1 | × |
| I2 | II · Income | I₂ | 100 | $ |

### Initial Calculated Results

Optimal x = 15 · Optimal y = 30 · Utility = 21.2132034 · MRS = 2 · II x = 17.5 · II y = 15 · II MRS = 2

x=120/(2×4)=15, y=120/(2×2)=30. MRS=4/2. II spends 0.7×100 on X and 0.3×100 on Y.

### Initial Graph Appearance

Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 33.6, 0.0, 67.2]. Legend — Budget set #2961da fill, Budget #758398 solid, I · utility #2961da solid, II · budget #d96a27 dash 5 5, II · utility #d96a27 solid. Points — I (15, 30) #2961da circle, II (17.5, 15) #d96a27 circle. Drag I to change income.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. Preferences = Cobb–Douglas. II · Preferences = Cobb–Douglas. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 160 $ | II · Income (I2) | 100 | 160 |
| 2 | Enter 2 $/X | pₓ · Price (px) | 4 | 2 |

#### Step 1 · [index.html#scenario=WEL-CONS-002&step=1](../index.html#scenario=WEL-CONS-002&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of II · Income and type 160. The active graph is common-prices. (7-2), (7-3).

**Calculate.** x=120/(2×4)=15, y=120/(2×2)=30. MRS=4/2. II spends 0.7×160 on X and 0.3×160 on Y.

**Read the new values.** Optimal x = 15 · Optimal y = 30 · Utility = 21.2132034 · MRS = 2 · II x = 28 · II y = 24 · II MRS = 2

**Point and say.** “Move II to a higher parallel budget line. Both slopes stay aligned.” Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 44.8, 0.0, 89.6]. Legend — Budget set #2961da fill, Budget #758398 solid, I · utility #2961da solid, II · budget #d96a27 dash 5 5, II · utility #d96a27 solid. Points — I (15, 30) #2961da circle, II (28, 24) #d96a27 circle. Drag I to change income.

**Mechanism.** Income of the second household. Its budget alone moves parallel to itself, with common prices unchanged. Separate equality of marginal rates from equality of quantities.

**Question.** Why do identical prices allow different consumption? Prices align slopes, while tastes and income select levels. Divide each regular household’s two first-order conditions. Both multipliers cancel separately. With unequal exponents and incomes the two bundles can differ even when each ratio equals the same relative price.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-CONS-002-step-01.png.

#### Step 2 · [index.html#scenario=WEL-CONS-002&step=2](../index.html#scenario=WEL-CONS-002&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of pₓ · Price and type 2. The active graph is common-prices. (7-2), (7-3).

**Calculate.** x=120/(2×2)=30, y=120/(2×2)=30. MRS=2/2. II spends 0.7×160 on X and 0.3×160 on Y.

**Read the new values.** Optimal x = 30 · Optimal y = 30 · Utility = 30 · MRS = 1 · II x = 56 · II y = 24 · II MRS = 1

**Point and say.** “Both budgets flatten. Compare the new common substitution rate.” Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 89.6, 0.0, 89.6]. Legend — Budget set #2961da fill, Budget #758398 solid, I · utility #2961da solid, II · budget #d96a27 dash 5 5, II · utility #d96a27 solid. Points — I (30, 30) #2961da circle, II (56, 24) #d96a27 circle. Drag I to change income.

**Mechanism.** Money per X. The intercept I/pₓ falls as pₓ rises and rises when pₓ falls. The budget rotates about I/pᵧ. Demand also depends on preferences. Separate equality of marginal rates from equality of quantities.

**Question.** Why do identical prices allow different consumption? Prices align slopes, while tastes and income select levels. Divide each regular household’s two first-order conditions. Both multipliers cancel separately. With unequal exponents and incomes the two bundles can differ even when each ratio equals the same relative price.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-CONS-002-step-02.png.

### Final Numerical Results

Optimal x = 30 · Optimal y = 30 · Utility = 30 · MRS = 1 · II x = 56 · II y = 24 · II MRS = 1

### Final Economic Conclusion

Independent interior choices align at the same relative prices.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check II · Income (I2) = 100.

### Transition to the Next Topic

Read resources from opposite origins.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-CONS-002-step-00.png through WEL-CONS-002-step-02.png.

## WEL-EDGE-001

### Title

Construction of the consumption Edgeworth box

### Academic Objective

Read resources from opposite origins.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 204 · 5-1 p.129, 7-1 pp.203–204

### Relevant Equation Numbers

(7-1), (7-5)

### Suggested Presenter

1

### Suggested Presentation Position

5

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

consumption-edgeworth · Exchange Edgeworth box

### Exact Application Navigation Path

Scenario library → WEL-EDGE-001 · Construction of the consumption Edgeworth box · P1. Underlying model — General equilibrium → Exchange

### Direct Scenario URL

[index.html#scenario=WEL-EDGE-001&step=0](../index.html#scenario=WEL-EDGE-001&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

Use X,Y for totals. At $(x,y)$ agent II has $(X-x,Y-y)$. Read the top scale towards the left and the right scale downwards. Set $x=Xs_x/100,y=Ys_y/100$ and do the same for the initial shares. A is the endowment, D the current point, S the planner choice. For $f=Ax^a y^b$ the constant level z has $y=(z/(Ax^a))^{1/b}$. Reflect both coordinates for II. A dotted pair marks A. The green overlap above I's floor and below the reflected II floor is the feasible gain region. Its boundary may leave a party indifferent. The gold locus has $y=R_2 xY/[R_1(X-x)+R_2x]$ with $R_i=a_i/b_i$. C and C′ are samples near either end, B is the point at 84% of X. M protects I at A and N protects II. In exchange the core is the individually rational portion, and E clears at prices through A. In production the highlighted segment protects initial outputs. With equal square roots, stocks 100 and A=(20,80), M=(40,40), N=(60,60) and the equal division is (50,50). Static, independent preferences. Scales may differ across people. Positive marginal utilities and regularity. Global efficiency requires ruling out feasible improvements. Kinks need a direct test.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| ex | x₁ · Good X share | sₓ | 30 | % |
| ey | y₁ · Good Y share | sᵧ | 60 | % |
| eex | A · Initial X | ωₓ % | 20 | % |
| eey | A · Initial Y | ωᵧ % | 80 | % |
| eX | X · Total supply | X | 100 | units |
| eY | Y · Total supply | Y | 100 | units |
| eItype | I · Preferences | I | 0 | option |
| eIa | I · α · First weight | α | 0.5 | ratio |
| eIb | I · β · Second weight | β | 0.5 | ratio |
| eIA | I · A · Scale | A | 1 | × |
| eIItype | II · Preferences | II | 0 | option |
| eIIa | II · α · First weight | α | 0.5 | ratio |
| eIIb | II · β · Second weight | β | 0.5 | ratio |
| eIIA | II · A · Scale | A | 1 | × |
| etarget | U₂⁰ · Utility target | U₂⁰ | 45 | index |
| eweak | Promise | eweak | 1 | option |
| etrial | pₓ · Trial price | pₓ | 1 | Y/X |

### Initial Calculated Results

I x = 30 · I y = 60 · II x = 70 · II y = 40 · I level = 42.4264069 · II level = 52.9150262 · I MRS = 2 · II MRS = 0.571428571 · Possible gain I = 4.65856691 · Possible gain II = 4.65856691 · Equilibrium price = 1 · E X = 50 · E Y = 50 · Trial X = 0 · Trial Y = 0 · E residuals = (0, 0) · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

I=(100×30/100, 100×60/100). II=(100−30, 100−60). A=(100×20/100, 100×80/100). Levels √(30×60)=42.4264069 and √(70×40)=52.9150262. Each local ratio equals own vertical quantity divided by own horizontal quantity.

### Initial Graph Appearance

Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from trade #10855f fill, Improvement from D #10855f fill, Budget #758398 dash 7 6, Consumer I #2961da solid, Consumer II #d96a27 dash 9 3, Contract curve #c18b16 solid, Core #10855f solid. Points — C (7, 7) #c18b16 circle, C′ (95, 95) #c18b16 circle, B (84, 84) #c18b16 circle, M (40, 40) #10855f circle, N (60, 60) #10855f circle, E (50, 50) #10855f diamond, A (20, 80) #758398 diamond, D (30, 60) #2961da circle. Drag D to reallocate or A to change the starting point.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. I · Preferences = Cobb–Douglas. II · Preferences = Cobb–Douglas. Promise = Weak lower bound. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 120 units | X · Total supply (eX) | 100 | 120 |
| 2 | Enter 80 units | Y · Total supply (eY) | 100 | 80 |

#### Step 1 · [index.html#scenario=WEL-EDGE-001&step=1](../index.html#scenario=WEL-EDGE-001&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of X · Total supply and type 120. The active graph is consumption-edgeworth. (7-1), (7-5).

**Calculate.** I=(120×30/100, 100×60/100). II=(120−36, 100−60). A=(120×20/100, 100×80/100). Levels √(36×60)=46.4758002 and √(84×40)=57.965507. Each local ratio equals own vertical quantity divided by own horizontal quantity.

**Read the new values.** I x = 36 · I y = 60 · II x = 84 · II y = 40 · I level = 46.4758002 · II level = 57.965507 · I MRS = 1.66666667 · II MRS = 0.476190476 · Possible gain I = 5.10320436 · Possible gain II = 5.10320436 · Equilibrium price = 0.833333333 · E X = 60 · E Y = 50 · Trial X = -10 · Trial Y = 10 · E residuals = (0, 0) · Target = 45 · S x = 70.7049698 · S y = 58.9208082 · Multiplier = 1 · Target residual = 0

**Point and say.** “Read the new width in units. The two X quantities still add to the width.” Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 120.0, 0.0, 100.0]. Legend — Gains from trade #10855f fill, Improvement from D #10855f fill, Budget #758398 dash 7 6, Consumer I #2961da solid, Consumer II #d96a27 dash 9 3, Contract curve #c18b16 solid, Core #10855f solid. Points — C (8.4, 7) #c18b16 circle, C′ (114, 95) #c18b16 circle, B (100.8, 84) #c18b16 circle, M (48, 40) #10855f circle, N (72, 60) #10855f circle, E (60, 50) #10855f diamond, A (24, 80) #758398 diamond, D (36, 60) #2961da circle. Drag D to reallocate or A to change the starting point.

**Mechanism.** Whole stock on this axis. A larger stock scales both residual quantities up at fixed shares. A reduction scales them down. Read resources from opposite origins.

**Question.** Why reverse both axes for II? II holds the residual quantities. A unit movement right raises I’s X by one and reduces II’s by one. Moving up does the same for Y. Reversing both directions preserves the negative slope of II’s indifference curve in the box.

**Avoid and recover.** A single coordinate edit can hurt one agent. Compare the completed proposal to A. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-EDGE-001-step-01.png.

#### Step 2 · [index.html#scenario=WEL-EDGE-001&step=2](../index.html#scenario=WEL-EDGE-001&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of Y · Total supply and type 80. The active graph is consumption-edgeworth. (7-1), (7-5).

**Calculate.** I=(120×30/100, 80×60/100). II=(120−36, 80−48). A=(120×20/100, 80×80/100). Levels √(36×48)=41.5692194 and √(84×32)=51.8459256. Each local ratio equals own vertical quantity divided by own horizontal quantity.

**Read the new values.** I x = 36 · I y = 48 · II x = 84 · II y = 32 · I level = 41.5692194 · II level = 51.8459256 · I MRS = 1.33333333 · II MRS = 0.380952381 · Possible gain I = 4.56444474 · Possible gain II = 4.56444474 · Equilibrium price = 0.666666667 · E X = 60 · E Y = 40 · Trial X = -20 · Trial Y = 20 · E residuals = (0, 0) · Target = 45 · S x = 64.8864808 · S y = 43.2576539 · Multiplier = 1 · Target residual = 0

**Point and say.** “Read II from the northeast. The two Y quantities sum to the new height.” Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 120.0, 0.0, 80.0]. Legend — Gains from trade #10855f fill, Improvement from D #10855f fill, Budget #758398 dash 7 6, Consumer I #2961da solid, Consumer II #d96a27 dash 9 3, Contract curve #c18b16 solid, Core #10855f solid. Points — C (8.4, 5.6) #c18b16 circle, C′ (114, 76) #c18b16 circle, B (100.8, 67.2) #c18b16 circle, M (48, 32) #10855f circle, N (72, 48) #10855f circle, E (60, 40) #10855f diamond, A (24, 64) #758398 diamond, D (36, 48) #2961da circle. Drag D to reallocate or A to change the starting point.

**Mechanism.** Whole stock on this axis. A larger stock scales both residual quantities up at fixed shares. A reduction scales them down. Read resources from opposite origins.

**Question.** Why reverse both axes for II? II holds the residual quantities. A unit movement right raises I’s X by one and reduces II’s by one. Moving up does the same for Y. Reversing both directions preserves the negative slope of II’s indifference curve in the box.

**Avoid and recover.** A single coordinate edit can hurt one agent. Compare the completed proposal to A. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-EDGE-001-step-02.png.

### Final Numerical Results

I x = 36 · I y = 48 · II x = 84 · II y = 32 · I level = 41.5692194 · II level = 51.8459256 · I MRS = 1.33333333 · II MRS = 0.380952381 · Possible gain I = 4.56444474 · Possible gain II = 4.56444474 · Equilibrium price = 0.666666667 · E X = 60 · E Y = 40 · Trial X = -20 · Trial Y = 20 · E residuals = (0, 0) · Target = 45 · S x = 64.8864808 · S y = 43.2576539 · Multiplier = 1 · Target residual = 0

### Final Economic Conclusion

One point determines two feasible bundles. Shares remain fixed when totals change.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check X · Total supply (eX) = 100.

### Transition to the Next Topic

Locate the gains that remain at the endowment.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-EDGE-001-step-00.png through WEL-EDGE-001-step-02.png.

## WEL-EDGE-002

### Title

Inefficient initial allocation

### Academic Objective

Locate the gains that remain at the endowment.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 204 · 5-1 p.129, 7-1 pp.203–204

### Relevant Equation Numbers

(7-3), (7-5)

### Suggested Presenter

1

### Suggested Presentation Position

6

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

consumption-edgeworth · Exchange Edgeworth box

### Exact Application Navigation Path

Scenario library → WEL-EDGE-002 · Inefficient initial allocation · P1. Underlying model — General equilibrium → Exchange

### Direct Scenario URL

[index.html#scenario=WEL-EDGE-002&step=0](../index.html#scenario=WEL-EDGE-002&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

Use X,Y for totals. At $(x,y)$ agent II has $(X-x,Y-y)$. Read the top scale towards the left and the right scale downwards. Set $x=Xs_x/100,y=Ys_y/100$ and do the same for the initial shares. A is the endowment, D the current point, S the planner choice. For $f=Ax^a y^b$ the constant level z has $y=(z/(Ax^a))^{1/b}$. Reflect both coordinates for II. A dotted pair marks A. The green overlap above I's floor and below the reflected II floor is the feasible gain region. Its boundary may leave a party indifferent. The gold locus has $y=R_2 xY/[R_1(X-x)+R_2x]$ with $R_i=a_i/b_i$. C and C′ are samples near either end, B is the point at 84% of X. M protects I at A and N protects II. In exchange the core is the individually rational portion, and E clears at prices through A. In production the highlighted segment protects initial outputs. With equal square roots, stocks 100 and A=(20,80), M=(40,40), N=(60,60) and the equal division is (50,50). Both households optimize at smooth interior bundles. Rationing or different taxes can break the result. Positive marginal utilities and regularity. Global efficiency requires ruling out feasible improvements. Kinks need a direct test.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| ex | x₁ · Good X share | sₓ | 50 | % |
| ey | y₁ · Good Y share | sᵧ | 50 | % |
| eex | A · Initial X | ωₓ % | 20 | % |
| eey | A · Initial Y | ωᵧ % | 80 | % |
| eX | X · Total supply | X | 100 | units |
| eY | Y · Total supply | Y | 100 | units |
| eItype | I · Preferences | I | 0 | option |
| eIa | I · α · First weight | α | 0.5 | ratio |
| eIb | I · β · Second weight | β | 0.5 | ratio |
| eIA | I · A · Scale | A | 1 | × |
| eIItype | II · Preferences | II | 0 | option |
| eIIa | II · α · First weight | α | 0.5 | ratio |
| eIIb | II · β · Second weight | β | 0.5 | ratio |
| eIIA | II · A · Scale | A | 1 | × |
| etarget | U₂⁰ · Utility target | U₂⁰ | 45 | index |
| eweak | Promise | eweak | 1 | option |
| etrial | pₓ · Trial price | pₓ | 1 | Y/X |

### Initial Calculated Results

I x = 50 · I y = 50 · II x = 50 · II y = 50 · I level = 50 · II level = 50 · I MRS = 1 · II MRS = 1 · Possible gain I = 0 · Possible gain II = 0 · Equilibrium price = 1 · E X = 50 · E Y = 50 · Trial X = 0 · Trial Y = 0 · E residuals = (0, 0) · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

I=(100×50/100, 100×50/100). II=(100−50, 100−50). A=(100×20/100, 100×80/100). Levels √(50×50)=50 and √(50×50)=50. Each local ratio equals own vertical quantity divided by own horizontal quantity.

### Initial Graph Appearance

Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from trade #10855f fill, Budget #758398 dash 7 6, Consumer I #2961da solid, Consumer II #d96a27 dash 9 3, Contract curve #c18b16 solid, Core #10855f solid. Points — C (7, 7) #c18b16 circle, C′ (95, 95) #c18b16 circle, B (84, 84) #c18b16 circle, M (40, 40) #10855f circle, N (60, 60) #10855f circle, E (50, 50) #10855f diamond, A (20, 80) #758398 diamond, D (50, 50) #2961da circle. Drag D to reallocate or A to change the starting point.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. I · Preferences = Cobb–Douglas. II · Preferences = Cobb–Douglas. Promise = Weak lower bound. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 20 % | x₁ · Good X share (ex) | 50 | 20 |
| 2 | Enter 80 % | y₁ · Good Y share (ey) | 50 | 80 |

#### Step 1 · [index.html#scenario=WEL-EDGE-002&step=1](../index.html#scenario=WEL-EDGE-002&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of x₁ · Good X share and type 20. The active graph is consumption-edgeworth. (7-3), (7-5).

**Calculate.** I=(100×20/100, 100×50/100). II=(100−20, 100−50). A=(100×20/100, 100×80/100). Levels √(20×50)=31.6227766 and √(80×50)=63.2455532. Each local ratio equals own vertical quantity divided by own horizontal quantity.

**Read the new values.** I x = 20 · I y = 50 · II x = 80 · II y = 50 · I level = 31.6227766 · II level = 63.2455532 · I MRS = 2.5 · II MRS = 0.625 · Possible gain I = 5.13167019 · Possible gain II = 5.13167019 · Equilibrium price = 1 · E X = 50 · E Y = 50 · Trial X = 0 · Trial Y = 0 · E residuals = (0, 0) · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

**Point and say.** “Move D left. The two rates separate.” Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from trade #10855f fill, Improvement from D #10855f fill, Budget #758398 dash 7 6, Consumer I #2961da solid, Consumer II #d96a27 dash 9 3, Contract curve #c18b16 solid, Core #10855f solid. Points — C (7, 7) #c18b16 circle, C′ (95, 95) #c18b16 circle, B (84, 84) #c18b16 circle, M (40, 40) #10855f circle, N (60, 60) #10855f circle, E (50, 50) #10855f diamond, A (20, 80) #758398 diamond, D (20, 50) #2961da circle. Drag D to reallocate or A to change the starting point.

**Mechanism.** Current percentage assigned to I. One percentage point toward I transfers one hundredth of this stock away from II. A reduction reverses that transfer. Locate the gains that remain at the endowment.

**Question.** Is a rate gap a feasible improvement? It indicates a direction under regular interior conditions. Choose a transfer price between the two willingness-to-trade rates. A sufficiently small transfer then has opposite physical signs but positive first-order gains for both. At a boundary that direction can be unavailable.

**Avoid and recover.** A single coordinate edit can hurt one agent. Compare the completed proposal to A. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-EDGE-002-step-01.png.

#### Step 2 · [index.html#scenario=WEL-EDGE-002&step=2](../index.html#scenario=WEL-EDGE-002&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of y₁ · Good Y share and type 80. The active graph is consumption-edgeworth. (7-3), (7-5).

**Calculate.** I=(100×20/100, 100×80/100). II=(100−20, 100−80). A=(100×20/100, 100×80/100). Levels √(20×80)=40 and √(80×20)=40. Each local ratio equals own vertical quantity divided by own horizontal quantity.

**Read the new values.** I x = 20 · I y = 80 · II x = 80 · II y = 20 · I level = 40 · II level = 40 · I MRS = 4 · II MRS = 0.25 · Possible gain I = 20 · Possible gain II = 20 · Equilibrium price = 1 · E X = 50 · E Y = 50 · Trial X = 0 · Trial Y = 0 · E residuals = (0, 0) · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

**Point and say.** “D coincides with A. Follow the opposing contours into the lens.” Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from trade #10855f fill, Improvement from D #10855f fill, Budget #758398 dash 7 6, Consumer I #2961da solid, Consumer II #d96a27 dash 9 3, Contract curve #c18b16 solid, Core #10855f solid. Points — C (7, 7) #c18b16 circle, C′ (95, 95) #c18b16 circle, B (84, 84) #c18b16 circle, M (40, 40) #10855f circle, N (60, 60) #10855f circle, E (50, 50) #10855f diamond, A (20, 80) #758398 diamond, D (20, 80) #2961da circle. Drag D to reallocate or A to change the starting point.

**Mechanism.** Current percentage assigned to I. One percentage point toward I transfers one hundredth of this stock away from II. A reduction reverses that transfer. Locate the gains that remain at the endowment.

**Question.** Is a rate gap a feasible improvement? It indicates a direction under regular interior conditions. Choose a transfer price between the two willingness-to-trade rates. A sufficiently small transfer then has opposite physical signs but positive first-order gains for both. At a boundary that direction can be unavailable.

**Avoid and recover.** A single coordinate edit can hurt one agent. Compare the completed proposal to A. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-EDGE-002-step-02.png.

### Final Numerical Results

I x = 20 · I y = 80 · II x = 80 · II y = 20 · I level = 40 · II level = 40 · I MRS = 4 · II MRS = 0.25 · Possible gain I = 20 · Possible gain II = 20 · Equilibrium price = 1 · E X = 50 · E Y = 50 · Trial X = 0 · Trial Y = 0 · E residuals = (0, 0) · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

### Final Economic Conclusion

Feasibility does not rule out mutually beneficial trade.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check x₁ · Good X share (ex) = 50.

### Transition to the Next Topic

Demonstrate a trade from A to an interior core point.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-EDGE-002-step-00.png through WEL-EDGE-002-step-02.png.

## WEL-EDGE-003

### Title

Mutually beneficial exchange

### Academic Objective

Demonstrate a trade from A to an interior core point.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 204 · 5-1 p.129, 7-1 pp.203–204

### Relevant Equation Numbers

(7-4), (7-5)

### Suggested Presenter

1

### Suggested Presentation Position

7

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

consumption-edgeworth · Exchange Edgeworth box

### Exact Application Navigation Path

Scenario library → WEL-EDGE-003 · Mutually beneficial exchange · P1. Underlying model — General equilibrium → Exchange

### Direct Scenario URL

[index.html#scenario=WEL-EDGE-003&step=0](../index.html#scenario=WEL-EDGE-003&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

Use X,Y for totals. At $(x,y)$ agent II has $(X-x,Y-y)$. Read the top scale towards the left and the right scale downwards. Set $x=Xs_x/100,y=Ys_y/100$ and do the same for the initial shares. A is the endowment, D the current point, S the planner choice. For $f=Ax^a y^b$ the constant level z has $y=(z/(Ax^a))^{1/b}$. Reflect both coordinates for II. A dotted pair marks A. The green overlap above I's floor and below the reflected II floor is the feasible gain region. Its boundary may leave a party indifferent. The gold locus has $y=R_2 xY/[R_1(X-x)+R_2x]$ with $R_i=a_i/b_i$. C and C′ are samples near either end, B is the point at 84% of X. M protects I at A and N protects II. In exchange the core is the individually rational portion, and E clears at prices through A. In production the highlighted segment protects initial outputs. With equal square roots, stocks 100 and A=(20,80), M=(40,40), N=(60,60) and the equal division is (50,50). Feasible regular constraint. For a weak floor λ ≥ 0 and λ(u₂−ū₂)=0. Boundaries require inequalities. Positive marginal utilities and regularity. Global efficiency requires ruling out feasible improvements. Kinks need a direct test.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| ex | x₁ · Good X share | sₓ | 20 | % |
| ey | y₁ · Good Y share | sᵧ | 80 | % |
| eex | A · Initial X | ωₓ % | 20 | % |
| eey | A · Initial Y | ωᵧ % | 80 | % |
| eX | X · Total supply | X | 100 | units |
| eY | Y · Total supply | Y | 100 | units |
| eItype | I · Preferences | I | 0 | option |
| eIa | I · α · First weight | α | 0.5 | ratio |
| eIb | I · β · Second weight | β | 0.5 | ratio |
| eIA | I · A · Scale | A | 1 | × |
| eIItype | II · Preferences | II | 0 | option |
| eIIa | II · α · First weight | α | 0.5 | ratio |
| eIIb | II · β · Second weight | β | 0.5 | ratio |
| eIIA | II · A · Scale | A | 1 | × |
| etarget | U₂⁰ · Utility target | U₂⁰ | 45 | index |
| eweak | Promise | eweak | 1 | option |
| etrial | pₓ · Trial price | pₓ | 1 | Y/X |

### Initial Calculated Results

I x = 20 · I y = 80 · II x = 80 · II y = 20 · I level = 40 · II level = 40 · I MRS = 4 · II MRS = 0.25 · Possible gain I = 20 · Possible gain II = 20 · Equilibrium price = 1 · E X = 50 · E Y = 50 · Trial X = 0 · Trial Y = 0 · E residuals = (0, 0) · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

I=(100×20/100, 100×80/100). II=(100−20, 100−80). A=(100×20/100, 100×80/100). Levels √(20×80)=40 and √(80×20)=40. Each local ratio equals own vertical quantity divided by own horizontal quantity.

### Initial Graph Appearance

Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from trade #10855f fill, Improvement from D #10855f fill, Budget #758398 dash 7 6, Consumer I #2961da solid, Consumer II #d96a27 dash 9 3, Contract curve #c18b16 solid, Core #10855f solid. Points — C (7, 7) #c18b16 circle, C′ (95, 95) #c18b16 circle, B (84, 84) #c18b16 circle, M (40, 40) #10855f circle, N (60, 60) #10855f circle, E (50, 50) #10855f diamond, A (20, 80) #758398 diamond, D (20, 80) #2961da circle. Drag D to reallocate or A to change the starting point.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. I · Preferences = Cobb–Douglas. II · Preferences = Cobb–Douglas. Promise = Weak lower bound. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 50 % | x₁ · Good X share (ex) | 20 | 50 |
| 2 | Enter 50 % | y₁ · Good Y share (ey) | 80 | 50 |

#### Step 1 · [index.html#scenario=WEL-EDGE-003&step=1](../index.html#scenario=WEL-EDGE-003&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of x₁ · Good X share and type 50. The active graph is consumption-edgeworth. (7-4), (7-5).

**Calculate.** I=(100×50/100, 100×80/100). II=(100−50, 100−80). A=(100×20/100, 100×80/100). Levels √(50×80)=63.2455532 and √(50×20)=31.6227766. Each local ratio equals own vertical quantity divided by own horizontal quantity.

**Read the new values.** I x = 50 · I y = 80 · II x = 50 · II y = 20 · I level = 63.2455532 · II level = 31.6227766 · I MRS = 1.6 · II MRS = 0.4 · Possible gain I = 5.13167019 · Possible gain II = 5.13167019 · Equilibrium price = 1 · E X = 50 · E Y = 50 · Trial X = 0 · Trial Y = 0 · E residuals = (0, 0) · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

**Point and say.** “Move horizontally as a coordinate edit. This intermediate bundle harms II.” Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from trade #10855f fill, Improvement from D #10855f fill, Budget #758398 dash 7 6, Consumer I #2961da solid, Consumer II #d96a27 dash 9 3, Contract curve #c18b16 solid, Core #10855f solid. Points — C (7, 7) #c18b16 circle, C′ (95, 95) #c18b16 circle, B (84, 84) #c18b16 circle, M (40, 40) #10855f circle, N (60, 60) #10855f circle, E (50, 50) #10855f diamond, A (20, 80) #758398 diamond, D (50, 80) #2961da circle. Drag D to reallocate or A to change the starting point.

**Mechanism.** Current percentage assigned to I. One percentage point toward I transfers one hundredth of this stock away from II. A reduction reverses that transfer. Demonstrate a trade from A to an interior core point.

**Question.** Must both parties gain strictly? A strict gain for one and no loss for anyone suffice. The final bilateral bundle improves both in this calibration. A move to an endpoint of the efficient individually rational segment can keep one party exactly indifferent. The intermediate keyboard edit is not itself the transaction.

**Avoid and recover.** A single coordinate edit can hurt one agent. Compare the completed proposal to A. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-EDGE-003-step-01.png.

#### Step 2 · [index.html#scenario=WEL-EDGE-003&step=2](../index.html#scenario=WEL-EDGE-003&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of y₁ · Good Y share and type 50. The active graph is consumption-edgeworth. (7-4), (7-5).

**Calculate.** I=(100×50/100, 100×50/100). II=(100−50, 100−50). A=(100×20/100, 100×80/100). Levels √(50×50)=50 and √(50×50)=50. Each local ratio equals own vertical quantity divided by own horizontal quantity.

**Read the new values.** I x = 50 · I y = 50 · II x = 50 · II y = 50 · I level = 50 · II level = 50 · I MRS = 1 · II MRS = 1 · Possible gain I = 0 · Possible gain II = 0 · Equilibrium price = 1 · E X = 50 · E Y = 50 · Trial X = 0 · Trial Y = 0 · E residuals = (0, 0) · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

**Point and say.** “Finish the joint trade. Compare both levels with A, not just the preceding edit.” Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from trade #10855f fill, Budget #758398 dash 7 6, Consumer I #2961da solid, Consumer II #d96a27 dash 9 3, Contract curve #c18b16 solid, Core #10855f solid. Points — C (7, 7) #c18b16 circle, C′ (95, 95) #c18b16 circle, B (84, 84) #c18b16 circle, M (40, 40) #10855f circle, N (60, 60) #10855f circle, E (50, 50) #10855f diamond, A (20, 80) #758398 diamond, D (50, 50) #2961da circle. Drag D to reallocate or A to change the starting point.

**Mechanism.** Current percentage assigned to I. One percentage point toward I transfers one hundredth of this stock away from II. A reduction reverses that transfer. Demonstrate a trade from A to an interior core point.

**Question.** Must both parties gain strictly? A strict gain for one and no loss for anyone suffice. The final bilateral bundle improves both in this calibration. A move to an endpoint of the efficient individually rational segment can keep one party exactly indifferent. The intermediate keyboard edit is not itself the transaction.

**Avoid and recover.** A single coordinate edit can hurt one agent. Compare the completed proposal to A. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-EDGE-003-step-02.png.

### Final Numerical Results

I x = 50 · I y = 50 · II x = 50 · II y = 50 · I level = 50 · II level = 50 · I MRS = 1 · II MRS = 1 · Possible gain I = 0 · Possible gain II = 0 · Equilibrium price = 1 · E X = 50 · E Y = 50 · Trial X = 0 · Trial Y = 0 · E residuals = (0, 0) · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

### Final Economic Conclusion

From A to the final bundle both indices rise from 40 to 50. Only the complete trade is the proposed improvement.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check x₁ · Good X share (ex) = 20.

### Transition to the Next Topic

Identify what determines the lens and core.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-EDGE-003-step-00.png through WEL-EDGE-003-step-02.png.

## WEL-EDGE-004

### Title

Pareto-improvement region

### Academic Objective

Identify what determines the lens and core.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 204 · 5-1 p.129, 7-1 pp.203–204

### Relevant Equation Numbers

(7-4), (7-5)

### Suggested Presenter

1

### Suggested Presentation Position

8

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

consumption-edgeworth · Exchange Edgeworth box

### Exact Application Navigation Path

Scenario library → WEL-EDGE-004 · Pareto-improvement region · P1. Underlying model — General equilibrium → Exchange

### Direct Scenario URL

[index.html#scenario=WEL-EDGE-004&step=0](../index.html#scenario=WEL-EDGE-004&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

Use X,Y for totals. At $(x,y)$ agent II has $(X-x,Y-y)$. Read the top scale towards the left and the right scale downwards. Set $x=Xs_x/100,y=Ys_y/100$ and do the same for the initial shares. A is the endowment, D the current point, S the planner choice. For $f=Ax^a y^b$ the constant level z has $y=(z/(Ax^a))^{1/b}$. Reflect both coordinates for II. A dotted pair marks A. The green overlap above I's floor and below the reflected II floor is the feasible gain region. Its boundary may leave a party indifferent. The gold locus has $y=R_2 xY/[R_1(X-x)+R_2x]$ with $R_i=a_i/b_i$. C and C′ are samples near either end, B is the point at 84% of X. M protects I at A and N protects II. In exchange the core is the individually rational portion, and E clears at prices through A. In production the highlighted segment protects initial outputs. With equal square roots, stocks 100 and A=(20,80), M=(40,40), N=(60,60) and the equal division is (50,50). Feasible regular constraint. For a weak floor λ ≥ 0 and λ(u₂−ū₂)=0. Boundaries require inequalities. Positive marginal utilities and regularity. Global efficiency requires ruling out feasible improvements. Kinks need a direct test.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| ex | x₁ · Good X share | sₓ | 35 | % |
| ey | y₁ · Good Y share | sᵧ | 65 | % |
| eex | A · Initial X | ωₓ % | 20 | % |
| eey | A · Initial Y | ωᵧ % | 80 | % |
| eX | X · Total supply | X | 100 | units |
| eY | Y · Total supply | Y | 100 | units |
| eItype | I · Preferences | I | 0 | option |
| eIa | I · α · First weight | α | 0.5 | ratio |
| eIb | I · β · Second weight | β | 0.5 | ratio |
| eIA | I · A · Scale | A | 1 | × |
| eIItype | II · Preferences | II | 0 | option |
| eIIa | II · α · First weight | α | 0.5 | ratio |
| eIIb | II · β · Second weight | β | 0.5 | ratio |
| eIIA | II · A · Scale | A | 1 | × |
| etarget | U₂⁰ · Utility target | U₂⁰ | 45 | index |
| eweak | Promise | eweak | 1 | option |
| etrial | pₓ · Trial price | pₓ | 1 | Y/X |

### Initial Calculated Results

I x = 35 · I y = 65 · II x = 65 · II y = 35 · I level = 47.6969601 · II level = 47.6969601 · I MRS = 1.85714286 · II MRS = 0.538461538 · Possible gain I = 4.60607986 · Possible gain II = 4.60607986 · Equilibrium price = 1 · E X = 50 · E Y = 50 · Trial X = 0 · Trial Y = 0 · E residuals = (0, 0) · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

I=(100×35/100, 100×65/100). II=(100−35, 100−65). A=(100×20/100, 100×80/100). Levels √(35×65)=47.6969601 and √(65×35)=47.6969601. Each local ratio equals own vertical quantity divided by own horizontal quantity.

### Initial Graph Appearance

Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from trade #10855f fill, Improvement from D #10855f fill, Budget #758398 dash 7 6, Consumer I #2961da solid, Consumer II #d96a27 dash 9 3, Contract curve #c18b16 solid, Core #10855f solid. Points — C (7, 7) #c18b16 circle, C′ (95, 95) #c18b16 circle, B (84, 84) #c18b16 circle, M (40, 40) #10855f circle, N (60, 60) #10855f circle, E (50, 50) #10855f diamond, A (20, 80) #758398 diamond, D (35, 65) #2961da circle. Drag D to reallocate or A to change the starting point.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. I · Preferences = Cobb–Douglas. II · Preferences = Cobb–Douglas. Promise = Weak lower bound. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 10 % | A · Initial X (eex) | 20 | 10 |
| 2 | Enter 90 % | A · Initial Y (eey) | 80 | 90 |

#### Step 1 · [index.html#scenario=WEL-EDGE-004&step=1](../index.html#scenario=WEL-EDGE-004&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of A · Initial X and type 10. The active graph is consumption-edgeworth. (7-4), (7-5).

**Calculate.** I=(100×35/100, 100×65/100). II=(100−35, 100−65). A=(100×10/100, 100×80/100). Levels √(35×65)=47.6969601 and √(65×35)=47.6969601. Each local ratio equals own vertical quantity divided by own horizontal quantity.

**Read the new values.** I x = 35 · I y = 65 · II x = 65 · II y = 35 · I level = 47.6969601 · II level = 47.6969601 · I MRS = 1.85714286 · II MRS = 0.538461538 · Possible gain I = 4.60607986 · Possible gain II = 4.60607986 · Equilibrium price = 1 · E X = 45 · E Y = 45 · Trial X = 0 · Trial Y = 0 · E residuals = (0, 0) · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

**Point and say.** “Shift the endowment left. The initial utility floors and lens change.” Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from trade #10855f fill, Improvement from D #10855f fill, Budget #758398 dash 7 6, Consumer I #2961da solid, Consumer II #d96a27 dash 9 3, Contract curve #c18b16 solid, Core #10855f solid. Points — C (7, 7) #c18b16 circle, C′ (95, 95) #c18b16 circle, B (84, 84) #c18b16 circle, M (28.2842712, 28.2842712) #10855f circle, N (57.5735931, 57.5735931) #10855f circle, E (45, 45) #10855f diamond, A (10, 80) #758398 diamond, D (35, 65) #2961da circle. Drag D to reallocate or A to change the starting point.

**Mechanism.** Initial percentage held by I. A rise shifts endowment A toward I along that axis. A fall moves it toward II. Initial floors change independently of D. Identify what determines the lens and core.

**Question.** Does moving the endowment move the contract curve? It changes participation floors, holding stocks and tastes fixed. The Pareto set depends on feasible totals and preferences. Endowment A changes initial utilities, income at each price, the core and generally the competitive equilibrium.

**Avoid and recover.** A single coordinate edit can hurt one agent. Compare the completed proposal to A. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-EDGE-004-step-01.png.

#### Step 2 · [index.html#scenario=WEL-EDGE-004&step=2](../index.html#scenario=WEL-EDGE-004&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of A · Initial Y and type 90. The active graph is consumption-edgeworth. (7-4), (7-5).

**Calculate.** I=(100×35/100, 100×65/100). II=(100−35, 100−65). A=(100×10/100, 100×90/100). Levels √(35×65)=47.6969601 and √(65×35)=47.6969601. Each local ratio equals own vertical quantity divided by own horizontal quantity.

**Read the new values.** I x = 35 · I y = 65 · II x = 65 · II y = 35 · I level = 47.6969601 · II level = 47.6969601 · I MRS = 1.85714286 · II MRS = 0.538461538 · Possible gain I = 4.60607986 · Possible gain II = 4.60607986 · Equilibrium price = 1 · E X = 50 · E Y = 50 · Trial X = 0 · Trial Y = 0 · E residuals = (0, 0) · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

**Point and say.** “Restore opposing scarcity. The lens widens around the diagonal.” Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from trade #10855f fill, Improvement from D #10855f fill, Budget #758398 dash 7 6, Consumer I #2961da solid, Consumer II #d96a27 dash 9 3, Contract curve #c18b16 solid, Core #10855f solid. Points — C (7, 7) #c18b16 circle, C′ (95, 95) #c18b16 circle, B (84, 84) #c18b16 circle, M (30, 30) #10855f circle, N (70, 70) #10855f circle, E (50, 50) #10855f diamond, A (10, 90) #758398 diamond, D (35, 65) #2961da circle. Drag D to reallocate or A to change the starting point.

**Mechanism.** Initial percentage held by I. A rise shifts endowment A toward I along that axis. A fall moves it toward II. Initial floors change independently of D. Identify what determines the lens and core.

**Question.** Does moving the endowment move the contract curve? It changes participation floors, holding stocks and tastes fixed. The Pareto set depends on feasible totals and preferences. Endowment A changes initial utilities, income at each price, the core and generally the competitive equilibrium.

**Avoid and recover.** A single coordinate edit can hurt one agent. Compare the completed proposal to A. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-EDGE-004-step-02.png.

### Final Numerical Results

I x = 35 · I y = 65 · II x = 65 · II y = 35 · I level = 47.6969601 · II level = 47.6969601 · I MRS = 1.85714286 · II MRS = 0.538461538 · Possible gain I = 4.60607986 · Possible gain II = 4.60607986 · Equilibrium price = 1 · E X = 50 · E Y = 50 · Trial X = 0 · Trial Y = 0 · E residuals = (0, 0) · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

### Final Economic Conclusion

The reference endowment changes participation constraints even with fixed preferences.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check A · Initial X (eex) = 20.

### Transition to the Next Topic

Explain why a contract point may be rejected.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-EDGE-004-step-00.png through WEL-EDGE-004-step-02.png.

## WEL-EDGE-005

### Title

Contract curve and tangency

### Academic Objective

Explain why a contract point may be rejected.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 204 · 5-1 p.129, 7-1 pp.203–204

### Relevant Equation Numbers

(7-4), (7-5)

### Suggested Presenter

1

### Suggested Presentation Position

9

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

consumption-edgeworth · Exchange Edgeworth box

### Exact Application Navigation Path

Scenario library → WEL-EDGE-005 · Contract curve and tangency · P1. Underlying model — General equilibrium → Exchange

### Direct Scenario URL

[index.html#scenario=WEL-EDGE-005&step=0](../index.html#scenario=WEL-EDGE-005&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

Use X,Y for totals. At $(x,y)$ agent II has $(X-x,Y-y)$. Read the top scale towards the left and the right scale downwards. Set $x=Xs_x/100,y=Ys_y/100$ and do the same for the initial shares. A is the endowment, D the current point, S the planner choice. For $f=Ax^a y^b$ the constant level z has $y=(z/(Ax^a))^{1/b}$. Reflect both coordinates for II. A dotted pair marks A. The green overlap above I's floor and below the reflected II floor is the feasible gain region. Its boundary may leave a party indifferent. The gold locus has $y=R_2 xY/[R_1(X-x)+R_2x]$ with $R_i=a_i/b_i$. C and C′ are samples near either end, B is the point at 84% of X. M protects I at A and N protects II. In exchange the core is the individually rational portion, and E clears at prices through A. In production the highlighted segment protects initial outputs. With equal square roots, stocks 100 and A=(20,80), M=(40,40), N=(60,60) and the equal division is (50,50). Feasible regular constraint. For a weak floor λ ≥ 0 and λ(u₂−ū₂)=0. Boundaries require inequalities. Positive marginal utilities and regularity. Global efficiency requires ruling out feasible improvements. Kinks need a direct test.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| ex | x₁ · Good X share | sₓ | 35 | % |
| ey | y₁ · Good Y share | sᵧ | 80 | % |
| eex | A · Initial X | ωₓ % | 20 | % |
| eey | A · Initial Y | ωᵧ % | 80 | % |
| eX | X · Total supply | X | 100 | units |
| eY | Y · Total supply | Y | 100 | units |
| eItype | I · Preferences | I | 0 | option |
| eIa | I · α · First weight | α | 0.5 | ratio |
| eIb | I · β · Second weight | β | 0.5 | ratio |
| eIA | I · A · Scale | A | 1 | × |
| eIItype | II · Preferences | II | 0 | option |
| eIIa | II · α · First weight | α | 0.5 | ratio |
| eIIb | II · β · Second weight | β | 0.5 | ratio |
| eIIA | II · A · Scale | A | 1 | × |
| etarget | U₂⁰ · Utility target | U₂⁰ | 45 | index |
| eweak | Promise | eweak | 1 | option |
| etrial | pₓ · Trial price | pₓ | 1 | Y/X |

### Initial Calculated Results

I x = 35 · I y = 80 · II x = 65 · II y = 20 · I level = 52.9150262 · II level = 36.0555128 · I MRS = 2.28571429 · II MRS = 0.307692308 · Possible gain I = 11.029461 · Possible gain II = 11.029461 · Equilibrium price = 1 · E X = 50 · E Y = 50 · Trial X = 0 · Trial Y = 0 · E residuals = (0, 0) · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

I=(100×35/100, 100×80/100). II=(100−35, 100−80). A=(100×20/100, 100×80/100). Levels √(35×80)=52.9150262 and √(65×20)=36.0555128. Each local ratio equals own vertical quantity divided by own horizontal quantity.

### Initial Graph Appearance

Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from trade #10855f fill, Improvement from D #10855f fill, Budget #758398 dash 7 6, Consumer I #2961da solid, Consumer II #d96a27 dash 9 3, Contract curve #c18b16 solid, Core #10855f solid. Points — C (7, 7) #c18b16 circle, C′ (95, 95) #c18b16 circle, B (84, 84) #c18b16 circle, M (40, 40) #10855f circle, N (60, 60) #10855f circle, E (50, 50) #10855f diamond, A (20, 80) #758398 diamond, D (35, 80) #2961da circle. Drag D to reallocate or A to change the starting point.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. I · Preferences = Cobb–Douglas. II · Preferences = Cobb–Douglas. Promise = Weak lower bound. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 50 % | y₁ · Good Y share (ey) | 80 | 50 |
| 2 | Enter 35 % | y₁ · Good Y share (ey) | 50 | 35 |

#### Step 1 · [index.html#scenario=WEL-EDGE-005&step=1](../index.html#scenario=WEL-EDGE-005&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of y₁ · Good Y share and type 50. The active graph is consumption-edgeworth. (7-4), (7-5).

**Calculate.** I=(100×35/100, 100×50/100). II=(100−35, 100−50). A=(100×20/100, 100×80/100). Levels √(35×50)=41.8330013 and √(65×50)=57.0087713. Each local ratio equals own vertical quantity divided by own horizontal quantity.

**Read the new values.** I x = 35 · I y = 50 · II x = 65 · II y = 50 · I level = 41.8330013 · II level = 57.0087713 · I MRS = 1.42857143 · II MRS = 0.769230769 · Possible gain I = 1.15822742 · Possible gain II = 1.15822742 · Equilibrium price = 1 · E X = 50 · E Y = 50 · Trial X = 0 · Trial Y = 0 · E residuals = (0, 0) · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

**Point and say.** “Move D closer to the gold locus. A rate gap remains.” Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from trade #10855f fill, Improvement from D #10855f fill, Budget #758398 dash 7 6, Consumer I #2961da solid, Consumer II #d96a27 dash 9 3, Contract curve #c18b16 solid, Core #10855f solid. Points — C (7, 7) #c18b16 circle, C′ (95, 95) #c18b16 circle, B (84, 84) #c18b16 circle, M (40, 40) #10855f circle, N (60, 60) #10855f circle, E (50, 50) #10855f diamond, A (20, 80) #758398 diamond, D (35, 50) #2961da circle. Drag D to reallocate or A to change the starting point.

**Mechanism.** Current percentage assigned to I. One percentage point toward I transfers one hundredth of this stock away from II. A reduction reverses that transfer. Explain why a contract point may be rejected.

**Question.** Is every contract allocation a competitive equilibrium from A? A supporting budget through A is also needed. In the symmetric 100 by 100 economy the diagonal is efficient. At prices one to one the household with initial (20,80) can spend 100. Buying (35,35) leaves 30 unspent despite local nonsatiation.

**Avoid and recover.** A single coordinate edit can hurt one agent. Compare the completed proposal to A. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-EDGE-005-step-01.png.

#### Step 2 · [index.html#scenario=WEL-EDGE-005&step=2](../index.html#scenario=WEL-EDGE-005&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of y₁ · Good Y share and type 35. The active graph is consumption-edgeworth. (7-4), (7-5).

**Calculate.** I=(100×35/100, 100×35/100). II=(100−35, 100−35). A=(100×20/100, 100×80/100). Levels √(35×35)=35 and √(65×65)=65. Each local ratio equals own vertical quantity divided by own horizontal quantity.

**Read the new values.** I x = 35 · I y = 35 · II x = 65 · II y = 65 · I level = 35 · II level = 65 · I MRS = 1 · II MRS = 1 · Possible gain I = 0 · Possible gain II = 0 · Equilibrium price = 1 · E X = 50 · E Y = 50 · Trial X = 0 · Trial Y = 0 · E residuals = (0, 0) · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

**Point and say.** “D reaches the diagonal. Both rates are one, but D falls outside the core.” Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from trade #10855f fill, Budget #758398 dash 7 6, Consumer I #2961da solid, Consumer II #d96a27 dash 9 3, Contract curve #c18b16 solid, Core #10855f solid. Points — C (7, 7) #c18b16 circle, C′ (95, 95) #c18b16 circle, B (84, 84) #c18b16 circle, M (40, 40) #10855f circle, N (60, 60) #10855f circle, E (50, 50) #10855f diamond, A (20, 80) #758398 diamond, D (35, 35) #2961da circle. Drag D to reallocate or A to change the starting point.

**Mechanism.** Current percentage assigned to I. One percentage point toward I transfers one hundredth of this stock away from II. A reduction reverses that transfer. Explain why a contract point may be rejected.

**Question.** Is every contract allocation a competitive equilibrium from A? A supporting budget through A is also needed. In the symmetric 100 by 100 economy the diagonal is efficient. At prices one to one the household with initial (20,80) can spend 100. Buying (35,35) leaves 30 unspent despite local nonsatiation.

**Avoid and recover.** A single coordinate edit can hurt one agent. Compare the completed proposal to A. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-EDGE-005-step-02.png.

### Final Numerical Results

I x = 35 · I y = 35 · II x = 65 · II y = 65 · I level = 35 · II level = 65 · I MRS = 1 · II MRS = 1 · Possible gain I = 0 · Possible gain II = 0 · Equilibrium price = 1 · E X = 50 · E Y = 50 · Trial X = 0 · Trial Y = 0 · E residuals = (0, 0) · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

### Final Economic Conclusion

A globally efficient bundle may leave I worse off than the initial endowment.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check y₁ · Good Y share (ey) = 80.

### Transition to the Next Topic

Distinguish efficiency from fairness in the box.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-EDGE-005-step-00.png through WEL-EDGE-005-step-02.png.

## WEL-EDGE-006

### Title

Efficient but unequal allocation

### Academic Objective

Distinguish efficiency from fairness in the box.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 208 · 5-1 p.129, 7-1 pp.203–204

### Relevant Equation Numbers

(7-5)

### Suggested Presenter

1

### Suggested Presentation Position

10

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

consumption-edgeworth · Exchange Edgeworth box

### Exact Application Navigation Path

Scenario library → WEL-EDGE-006 · Efficient but unequal allocation · P1. Underlying model — General equilibrium → Exchange

### Direct Scenario URL

[index.html#scenario=WEL-EDGE-006&step=0](../index.html#scenario=WEL-EDGE-006&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

Use X,Y for totals. At $(x,y)$ agent II has $(X-x,Y-y)$. Read the top scale towards the left and the right scale downwards. Set $x=Xs_x/100,y=Ys_y/100$ and do the same for the initial shares. A is the endowment, D the current point, S the planner choice. For $f=Ax^a y^b$ the constant level z has $y=(z/(Ax^a))^{1/b}$. Reflect both coordinates for II. A dotted pair marks A. The green overlap above I's floor and below the reflected II floor is the feasible gain region. Its boundary may leave a party indifferent. The gold locus has $y=R_2 xY/[R_1(X-x)+R_2x]$ with $R_i=a_i/b_i$. C and C′ are samples near either end, B is the point at 84% of X. M protects I at A and N protects II. In exchange the core is the individually rational portion, and E clears at prices through A. In production the highlighted segment protects initial outputs. With equal square roots, stocks 100 and A=(20,80), M=(40,40), N=(60,60) and the equal division is (50,50). Positive marginal utilities and regularity. Global efficiency requires ruling out feasible improvements. Kinks need a direct test.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| ex | x₁ · Good X share | sₓ | 50 | % |
| ey | y₁ · Good Y share | sᵧ | 50 | % |
| eex | A · Initial X | ωₓ % | 20 | % |
| eey | A · Initial Y | ωᵧ % | 80 | % |
| eX | X · Total supply | X | 100 | units |
| eY | Y · Total supply | Y | 100 | units |
| eItype | I · Preferences | I | 0 | option |
| eIa | I · α · First weight | α | 0.5 | ratio |
| eIb | I · β · Second weight | β | 0.5 | ratio |
| eIA | I · A · Scale | A | 1 | × |
| eIItype | II · Preferences | II | 0 | option |
| eIIa | II · α · First weight | α | 0.5 | ratio |
| eIIb | II · β · Second weight | β | 0.5 | ratio |
| eIIA | II · A · Scale | A | 1 | × |
| etarget | U₂⁰ · Utility target | U₂⁰ | 45 | index |
| eweak | Promise | eweak | 1 | option |
| etrial | pₓ · Trial price | pₓ | 1 | Y/X |

### Initial Calculated Results

I x = 50 · I y = 50 · II x = 50 · II y = 50 · I level = 50 · II level = 50 · I MRS = 1 · II MRS = 1 · Possible gain I = 0 · Possible gain II = 0 · Equilibrium price = 1 · E X = 50 · E Y = 50 · Trial X = 0 · Trial Y = 0 · E residuals = (0, 0) · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

I=(100×50/100, 100×50/100). II=(100−50, 100−50). A=(100×20/100, 100×80/100). Levels √(50×50)=50 and √(50×50)=50. Each local ratio equals own vertical quantity divided by own horizontal quantity.

### Initial Graph Appearance

Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from trade #10855f fill, Budget #758398 dash 7 6, Consumer I #2961da solid, Consumer II #d96a27 dash 9 3, Contract curve #c18b16 solid, Core #10855f solid. Points — C (7, 7) #c18b16 circle, C′ (95, 95) #c18b16 circle, B (84, 84) #c18b16 circle, M (40, 40) #10855f circle, N (60, 60) #10855f circle, E (50, 50) #10855f diamond, A (20, 80) #758398 diamond, D (50, 50) #2961da circle. Drag D to reallocate or A to change the starting point.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. I · Preferences = Cobb–Douglas. II · Preferences = Cobb–Douglas. Promise = Weak lower bound. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 90 % | x₁ · Good X share (ex) | 50 | 90 |
| 2 | Enter 90 % | y₁ · Good Y share (ey) | 50 | 90 |

#### Step 1 · [index.html#scenario=WEL-EDGE-006&step=1](../index.html#scenario=WEL-EDGE-006&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of x₁ · Good X share and type 90. The active graph is consumption-edgeworth. (7-5).

**Calculate.** I=(100×90/100, 100×50/100). II=(100−90, 100−50). A=(100×20/100, 100×80/100). Levels √(90×50)=67.0820393 and √(10×50)=22.3606798. Each local ratio equals own vertical quantity divided by own horizontal quantity.

**Read the new values.** I x = 90 · I y = 50 · II x = 10 · II y = 50 · I level = 67.0820393 · II level = 22.3606798 · I MRS = 0.555555556 · II MRS = 5 · Possible gain I = 10.5572809 · Possible gain II = 10.5572809 · Equilibrium price = 1 · E X = 50 · E Y = 50 · Trial X = 0 · Trial Y = 0 · E residuals = (0, 0) · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

**Point and say.** “Move right. This is only the first coordinate of the proposed split.” Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from trade #10855f fill, Improvement from D #10855f fill, Budget #758398 dash 7 6, Consumer I #2961da solid, Consumer II #d96a27 dash 9 3, Contract curve #c18b16 solid, Core #10855f solid. Points — C (7, 7) #c18b16 circle, C′ (95, 95) #c18b16 circle, B (84, 84) #c18b16 circle, M (40, 40) #10855f circle, N (60, 60) #10855f circle, E (50, 50) #10855f diamond, A (20, 80) #758398 diamond, D (90, 50) #2961da circle. Drag D to reallocate or A to change the starting point.

**Mechanism.** Current percentage assigned to I. One percentage point toward I transfers one hundredth of this stock away from II. A reduction reverses that transfer. Distinguish efficiency from fairness in the box.

**Question.** Can an unequal split be efficient? Yes, if a further gain requires a loss. With aligned square-root preferences the diagonal exhausts the attainable index frontier. Moving both goods from the richer consumer lowers that person’s ranking. A redistribution can still be ethically preferred.

**Avoid and recover.** A single coordinate edit can hurt one agent. Compare the completed proposal to A. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-EDGE-006-step-01.png.

#### Step 2 · [index.html#scenario=WEL-EDGE-006&step=2](../index.html#scenario=WEL-EDGE-006&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of y₁ · Good Y share and type 90. The active graph is consumption-edgeworth. (7-5).

**Calculate.** I=(100×90/100, 100×90/100). II=(100−90, 100−90). A=(100×20/100, 100×80/100). Levels √(90×90)=90 and √(10×10)=10. Each local ratio equals own vertical quantity divided by own horizontal quantity.

**Read the new values.** I x = 90 · I y = 90 · II x = 10 · II y = 10 · I level = 90 · II level = 10 · I MRS = 1 · II MRS = 1 · Possible gain I = 0 · Possible gain II = 0 · Equilibrium price = 1 · E X = 50 · E Y = 50 · Trial X = 0 · Trial Y = 0 · E residuals = (0, 0) · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

**Point and say.** “Reach the upper part of the diagonal. Test efficiency and participation separately.” Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from trade #10855f fill, Budget #758398 dash 7 6, Consumer I #2961da solid, Consumer II #d96a27 dash 9 3, Contract curve #c18b16 solid, Core #10855f solid. Points — C (7, 7) #c18b16 circle, C′ (95, 95) #c18b16 circle, B (84, 84) #c18b16 circle, M (40, 40) #10855f circle, N (60, 60) #10855f circle, E (50, 50) #10855f diamond, A (20, 80) #758398 diamond, D (90, 90) #2961da circle. Drag D to reallocate or A to change the starting point.

**Mechanism.** Current percentage assigned to I. One percentage point toward I transfers one hundredth of this stock away from II. A reduction reverses that transfer. Distinguish efficiency from fairness in the box.

**Question.** Can an unequal split be efficient? Yes, if a further gain requires a loss. With aligned square-root preferences the diagonal exhausts the attainable index frontier. Moving both goods from the richer consumer lowers that person’s ranking. A redistribution can still be ethically preferred.

**Avoid and recover.** A single coordinate edit can hurt one agent. Compare the completed proposal to A. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-EDGE-006-step-02.png.

### Final Numerical Results

I x = 90 · I y = 90 · II x = 10 · II y = 10 · I level = 90 · II level = 10 · I MRS = 1 · II MRS = 1 · Possible gain I = 0 · Possible gain II = 0 · Equilibrium price = 1 · E X = 50 · E Y = 50 · Trial X = 0 · Trial Y = 0 · E residuals = (0, 0) · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

### Final Economic Conclusion

Both slopes are one at 90/10. The initial endowment does not support this as its competitive outcome.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check x₁ · Good X share (ex) = 50.

### Transition to the Next Topic

Translate positive inputs into signed net quantities.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-EDGE-006-step-00.png through WEL-EDGE-006-step-02.png.

## WEL-PROD-001

### Title

Production and marginal products

### Academic Objective

Translate positive inputs into signed net quantities.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 205 · 3-6 p.73, 7-1 p.205

### Relevant Equation Numbers

(7-6), (7-7)

### Suggested Presenter

2

### Suggested Presentation Position

11

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

net-output · Cost minimization

### Exact Application Navigation Path

Scenario library → WEL-PROD-001 · Production and marginal products · P2. Underlying model — Theory of the firm → Net output

### Direct Scenario URL

[index.html#scenario=WEL-PROD-001&step=0](../index.html#scenario=WEL-PROD-001&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

At $Q=AL^aK^b$ plot $K=(Q/(AL^a))^{1/b}$ and $K=(VC-wL)/r$. The expansion ray has $K/L=bw/(ar)$. With equal half powers $L=Q\sqrt{r/w}/A,K=Q\sqrt{w/r}/A$. At target 10 with factor prices 2 and 8, intercepts are 40 and 10. C=(20,5). Conditional cost is well-defined even with unbounded profits. Axes are positive input magnitudes. Negate them when writing net outputs. A differentiable frontier represents technical efficiency. Interior feasible points may have slack. Regular smooth interior profit maximum at common positive prices. Check existence and curvature.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| ttype | Technology | ttype | 0 | option |
| ta | α · First weight | α | 0.5 | ratio |
| tb | β · Second weight | β | 0.5 | ratio |
| tA | A · Scale | A | 1 | × |
| Q | Q · Target | Q | 10 | units |
| w | w · Wage | w | 2 | $/h |
| rent | r · Rental | r | 8 | $/unit |
| out | p · Output price | p | 8 | $/unit |
| fc | b · Fixed cost | b | 0 | $ |
| sign | Input notation | sign | 0 | option |
| angle | θ · Rotation | θ | 35 | ° |
| tilt | φ · Elevation | φ | 32 | ° |

### Initial Calculated Results

Output = 10 · MPL = 0.25 · MPK = 1 · Labor = 20 · Capital = 5 · Variable cost = 80 · MRTS = 0.25 · AP labor = 0.5 · AP capital = 2 · Scale degree = 1 · Elasticity σ = 1 · AC = 8 · AVC = 8 · AFC = 0 · MC = 8

L=(10/1)√(8/2), K=(10/1)√(2/8). VC=2×20+8×5≈80. MC=VC/10. MPL=Q/(2L), MPK=Q/(2K).

### Initial Graph Appearance

Axes Labor L (h) × Capital K (units). Limits [left, right, bottom, top] [0.0, 45.2, 0.0, 11.3]. Legend — Other output levels #758398 dash 3 5, Target isoquant #008582 solid, Isocost #758398 dash 6 4, Expansion path #8956c9 dash 4 5. Points — C (20, 5) #008582 circle. Labor is the horizontal input.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. Technology = Cobb–Douglas. Input notation = Signed net outputs. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 15 units | Q · Target (Q) | 10 | 15 |
| 2 | Enter 1.5 × | A · Scale (tA) | 1 | 1.5 |

#### Step 1 · [index.html#scenario=WEL-PROD-001&step=1](../index.html#scenario=WEL-PROD-001&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of Q · Target and type 15. The active graph is net-output. (7-6), (7-7).

**Calculate.** L=(15/1)√(8/2), K=(15/1)√(2/8). VC=2×30+8×7.5≈120. MC=VC/15. MPL=Q/(2L), MPK=Q/(2K).

**Read the new values.** Output = 15 · MPL = 0.25 · MPK = 1 · Labor = 30 · Capital = 7.5 · Variable cost = 120 · MRTS = 0.25 · AP labor = 0.5 · AP capital = 2 · Scale degree = 1 · Elasticity σ = 1 · AC = 8 · AVC = 8 · AFC = 0 · MC = 8

**Point and say.** “The target isoquant shifts outward. The conditional input bundle expands.” Axes Labor L (h) × Capital K (units). Limits [left, right, bottom, top] [0.0, 67.8, 0.0, 16.95]. Legend — Other output levels #758398 dash 3 5, Target isoquant #008582 solid, Isocost #758398 dash 6 4, Expansion path #8956c9 dash 4 5. Points — C (30, 7.5) #008582 circle. Labor is the horizontal input.

**Mechanism.** Minimum output required. Raising Q weakly increases minimum expenditure for nested feasible sets. Lowering it relaxes the requirement. Q is not the profit-maximizing scale. Translate positive inputs into signed net quantities.

**Question.** Why are inputs negative? Signed quantities make profit one dot product. Purchasing L costs wL. With net coordinate −L, the term w(−L) enters revenue negatively. Converting back to positive input coordinates requires a chain-rule sign change.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-PROD-001-step-01.png.

#### Step 2 · [index.html#scenario=WEL-PROD-001&step=2](../index.html#scenario=WEL-PROD-001&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of A · Scale and type 1.5. The active graph is net-output. (7-6), (7-7).

**Calculate.** L=(15/1.5)√(8/2), K=(15/1.5)√(2/8). VC=2×20+8×5≈80. MC=VC/15. MPL=Q/(2L), MPK=Q/(2K).

**Read the new values.** Output = 15 · MPL = 0.375 · MPK = 1.5 · Labor = 20 · Capital = 5 · Variable cost = 80 · MRTS = 0.25 · AP labor = 0.75 · AP capital = 3 · Scale degree = 1 · Elasticity σ = 1 · AC = 5.33333333 · AVC = 5.33333333 · AFC = 0 · MC = 5.33333333

**Point and say.** “Higher productivity brings the isoquant back inward and raises marginal products at the same input mix.” Axes Labor L (h) × Capital K (units). Limits [left, right, bottom, top] [0.0, 45.2, 0.0, 11.3]. Legend — Other output levels #758398 dash 3 5, Target isoquant #008582 solid, Isocost #758398 dash 6 4, Expansion path #8956c9 dash 4 5. Points — C (20, 5) #008582 circle. Labor is the horizontal input.

**Mechanism.** Positive scale. Raising it scales output or the utility index up at fixed quantities. Lowering it scales down. Utility rankings are unchanged. Translate positive inputs into signed net quantities.

**Question.** Why are inputs negative? Signed quantities make profit one dot product. Purchasing L costs wL. With net coordinate −L, the term w(−L) enters revenue negatively. Converting back to positive input coordinates requires a chain-rule sign change.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-PROD-001-step-02.png.

### Final Numerical Results

Output = 15 · MPL = 0.375 · MPK = 1.5 · Labor = 20 · Capital = 5 · Variable cost = 80 · MRTS = 0.25 · AP labor = 0.75 · AP capital = 3 · Scale degree = 1 · Elasticity σ = 1 · AC = 5.33333333 · AVC = 5.33333333 · AFC = 0 · MC = 5.33333333

### Final Economic Conclusion

Productivity changes the inputs required per unit of output.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check Q · Target (Q) = 10.

### Transition to the Next Topic

Derive conditional demand and minimum cost.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-PROD-001-step-00.png through WEL-PROD-001-step-02.png.

## WEL-PROD-002

### Title

Cost minimization

### Academic Objective

Derive conditional demand and minimum cost.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 205 · 3-2 p.50, 3-3 p.56

### Relevant Equation Numbers

(7-7), (7-9)

### Suggested Presenter

2

### Suggested Presentation Position

12

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

cost-minimum · Cost minimization

### Exact Application Navigation Path

Scenario library → WEL-PROD-002 · Cost minimization · P2. Underlying model — Theory of the firm → Cost & profit

### Direct Scenario URL

[index.html#scenario=WEL-PROD-002&step=0](../index.html#scenario=WEL-PROD-002&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

At $Q=AL^aK^b$ plot $K=(Q/(AL^a))^{1/b}$ and $K=(VC-wL)/r$. The expansion ray has $K/L=bw/(ar)$. With equal half powers $L=Q\sqrt{r/w}/A,K=Q\sqrt{w/r}/A$. At target 10 with factor prices 2 and 8, intercepts are 40 and 10. C=(20,5). Conditional cost is well-defined even with unbounded profits. Regular smooth interior profit maximum at common positive prices. Check existence and curvature. Smooth interior, positive products and suitable curvature. The printed second ratio uses firm I’s coordinates.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| ttype | Technology | ttype | 0 | option |
| ta | α · First weight | α | 0.5 | ratio |
| tb | β · Second weight | β | 0.5 | ratio |
| tA | A · Scale | A | 1 | × |
| Q | Q · Target | Q | 10 | units |
| w | w · Wage | w | 8 | $/h |
| rent | r · Rental | r | 8 | $/unit |
| out | p · Output price | p | 8 | $/unit |
| fc | b · Fixed cost | b | 0 | $ |
| angle | θ · Rotation | θ | 35 | ° |
| tilt | φ · Elevation | φ | 32 | ° |

### Initial Calculated Results

Output = 10 · MPL = 0.5 · MPK = 0.5 · Labor = 10 · Capital = 10 · Variable cost = 160 · MRTS = 1 · AP labor = 1 · AP capital = 1 · Scale degree = 1 · Elasticity σ = 1 · AC = 16 · AVC = 16 · AFC = 0 · MC = 16

L=(10/1)√(8/8), K=(10/1)√(8/8). VC=8×10+8×10≈160. MC=VC/10. MPL=Q/(2L), MPK=Q/(2K).

### Initial Graph Appearance

Axes Labor L (h) × Capital K (units). Limits [left, right, bottom, top] [0.0, 22.6, 0.0, 22.6]. Legend — Other output levels #758398 dash 3 5, Target isoquant #008582 solid, Isocost #758398 dash 6 4, Expansion path #8956c9 dash 4 5. Points — C (10, 10) #008582 circle. Labor is the horizontal input.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. Technology = Cobb–Douglas. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 2 $/h | w · Wage (w) | 8 | 2 |
| 2 | Enter 15 units | Q · Target (Q) | 10 | 15 |

#### Step 1 · [index.html#scenario=WEL-PROD-002&step=1](../index.html#scenario=WEL-PROD-002&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of w · Wage and type 2. The active graph is cost-minimum. (7-7), (7-9).

**Calculate.** L=(10/1)√(8/2), K=(10/1)√(2/8). VC=2×20+8×5≈80. MC=VC/10. MPL=Q/(2L), MPK=Q/(2K).

**Read the new values.** Output = 10 · MPL = 0.25 · MPK = 1 · Labor = 20 · Capital = 5 · Variable cost = 80 · MRTS = 0.25 · AP labor = 0.5 · AP capital = 2 · Scale degree = 1 · Elasticity σ = 1 · AC = 8 · AVC = 8 · AFC = 0 · MC = 8

**Point and say.** “The isocost flattens. At tangency labor replaces capital.” Axes Labor L (h) × Capital K (units). Limits [left, right, bottom, top] [0.0, 45.2, 0.0, 11.3]. Legend — Other output levels #758398 dash 3 5, Target isoquant #008582 solid, Isocost #758398 dash 6 4, Expansion path #8956c9 dash 4 5. Points — C (20, 5) #008582 circle. Labor is the horizontal input.

**Mechanism.** Labor cost per hour. A higher wage makes labor relatively expensive and weakly raises conditional cost. A lower wage reverses the cost effect. Derive conditional demand and minimum cost.

**Question.** How can cost minimization coexist with unbounded profit? A fixed target removes the scale decision. At constant returns, unit cost c implies profit (p−c)Q less sunk charges. When p exceeds c, unrestricted scale increases profit indefinitely even though every finite target has a cheapest bundle.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-PROD-002-step-01.png.

#### Step 2 · [index.html#scenario=WEL-PROD-002&step=2](../index.html#scenario=WEL-PROD-002&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of Q · Target and type 15. The active graph is cost-minimum. (7-7), (7-9).

**Calculate.** L=(15/1)√(8/2), K=(15/1)√(2/8). VC=2×30+8×7.5≈120. MC=VC/15. MPL=Q/(2L), MPK=Q/(2K).

**Read the new values.** Output = 15 · MPL = 0.25 · MPK = 1 · Labor = 30 · Capital = 7.5 · Variable cost = 120 · MRTS = 0.25 · AP labor = 0.5 · AP capital = 2 · Scale degree = 1 · Elasticity σ = 1 · AC = 8 · AVC = 8 · AFC = 0 · MC = 8

**Point and say.** “Shift to a higher isoquant along the expansion ray. Unit cost remains fixed.” Axes Labor L (h) × Capital K (units). Limits [left, right, bottom, top] [0.0, 67.8, 0.0, 16.95]. Legend — Other output levels #758398 dash 3 5, Target isoquant #008582 solid, Isocost #758398 dash 6 4, Expansion path #8956c9 dash 4 5. Points — C (30, 7.5) #008582 circle. Labor is the horizontal input.

**Mechanism.** Minimum output required. Raising Q weakly increases minimum expenditure for nested feasible sets. Lowering it relaxes the requirement. Q is not the profit-maximizing scale. Derive conditional demand and minimum cost.

**Question.** How can cost minimization coexist with unbounded profit? A fixed target removes the scale decision. At constant returns, unit cost c implies profit (p−c)Q less sunk charges. When p exceeds c, unrestricted scale increases profit indefinitely even though every finite target has a cheapest bundle.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-PROD-002-step-02.png.

### Final Numerical Results

Output = 15 · MPL = 0.25 · MPK = 1 · Labor = 30 · Capital = 7.5 · Variable cost = 120 · MRTS = 0.25 · AP labor = 0.5 · AP capital = 2 · Scale degree = 1 · Elasticity σ = 1 · AC = 8 · AVC = 8 · AFC = 0 · MC = 8

### Final Economic Conclusion

Equal marginal product per dollar supports an interior least-cost bundle.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check w · Wage (w) = 8.

### Transition to the Next Topic

Compare two local transformation conditions.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-PROD-002-step-00.png through WEL-PROD-002-step-02.png.

## WEL-PROD-003

### Title

Equality of technical substitution rates

### Academic Objective

Compare two local transformation conditions.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 205 · Teaching calibration

### Relevant Equation Numbers

(7-7), (7-8)

### Suggested Presenter

2

### Suggested Presentation Position

13

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

common-rates · Isoquants

### Exact Application Navigation Path

Scenario library → WEL-PROD-003 · Equality of technical substitution rates · P2. Underlying model — Theory of the firm → Two firms

### Direct Scenario URL

[index.html#scenario=WEL-PROD-003&step=0](../index.html#scenario=WEL-PROD-003&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

Two inputs use k=y(x/j)^A through (x,y) with RTS=Ay/x. Two outputs use k=Ay√(1−j²/400). A single positive input produces k=A√(jy). Compare derivatives with the price slope. Repeat independently for the second producer. Regular smooth interior profit maximum at common positive prices. Check existence and curvature. Both activities must be used at interior optima by both firms. Specialization changes equalities to inequalities.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| rateMode | Activities | rateMode | 0 | option |
| r1 | pⱼ · First price | pⱼ | 2 | $ |
| r2 | pₖ · Second price | pₖ | 4 | $ |
| tech0 | Firm 1 · A | A₁ | 1 | × |
| rx0 | Firm 1 · j | j₁ | 10 | units |
| ry0 | Firm 1 · k or scale | k₁ | 5 | units |
| tech1 | Firm 2 · A | A₂ | 2 | × |
| rx1 | Firm 2 · j | j₂ | 10 | units |
| ry1 | Firm 2 · k or scale | k₂ | 8 | units |

### Initial Calculated Results

pⱼ / pₖ = 0.5 · Firm 1 = 0.5 · Firm 2 = 1.6

RTS I=1×5/10. RTS II=2×8/10=1.6. Compare both with 2/4.

### Initial Graph Appearance

Axes Activity j (units) × Activity k (units). Limits [left, right, bottom, top] [0.0, 24.0, 0.0, 35.0]. Legend — Firm 1 #008582 solid, Price slope #758398 dash 6 5, Firm 2 #8956c9 solid. Points — I (10, 5) #008582 circle, II (10, 8) #8956c9 circle.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. Activities = Two inputs · RTS. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 5 units | Firm 2 · k or scale (ry1) | 8 | 5 |
| 2 | Enter 1 × | Firm 2 · A (tech1) | 2 | 1 |

#### Step 1 · [index.html#scenario=WEL-PROD-003&step=1](../index.html#scenario=WEL-PROD-003&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of Firm 2 · k or scale and type 5. The active graph is common-rates. (7-7), (7-8).

**Calculate.** RTS I=1×5/10. RTS II=2×5/10=1. Compare both with 2/4.

**Read the new values.** pⱼ / pₖ = 0.5 · Firm 1 = 0.5 · Firm 2 = 1

**Point and say.** “Bring the two test points together. Local slopes still differ.” Axes Activity j (units) × Activity k (units). Limits [left, right, bottom, top] [0.0, 24.0, 0.0, 35.0]. Legend — Firm 1 #008582 solid, Price slope #758398 dash 6 5, Firm 2 #8956c9 solid. Points — I (10, 5) #008582 circle, II (10, 5) #8956c9 circle.

**Mechanism.** Coordinate or technology coefficient for the selected activity pair. In the RTS case the rate is Ay/x. A larger numerator raises it and a larger denominator lowers it. In the other cases use the displayed frontier derivative. Compare two local transformation conditions.

**Question.** Is matching two technical rates enough to prove producer optimization? Each rate must also fit prices and global feasibility. Two firms can share an equally wrong slope. Check each local rate against the price ratio and each profit against attainable alternatives, then impose market clearing.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-PROD-003-step-01.png.

#### Step 2 · [index.html#scenario=WEL-PROD-003&step=2](../index.html#scenario=WEL-PROD-003&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of Firm 2 · A and type 1. The active graph is common-rates. (7-7), (7-8).

**Calculate.** RTS I=1×5/10. RTS II=1×5/10=0.5. Compare both with 2/4.

**Read the new values.** pⱼ / pₖ = 0.5 · Firm 1 = 0.5 · Firm 2 = 0.5

**Point and say.** “Align the two isoquants and both price slopes at the test point.” Axes Activity j (units) × Activity k (units). Limits [left, right, bottom, top] [0.0, 24.0, 0.0, 35.0]. Legend — Firm 1 #008582 solid, Price slope #758398 dash 6 5, Firm 2 #8956c9 solid. Points — I (10, 5) #008582 circle, II (10, 5) #8956c9 circle.

**Mechanism.** Coordinate or technology coefficient for the selected activity pair. In the RTS case the rate is Ay/x. A larger numerator raises it and a larger denominator lowers it. In the other cases use the displayed frontier derivative. Compare two local transformation conditions.

**Question.** Is matching two technical rates enough to prove producer optimization? Each rate must also fit prices and global feasibility. Two firms can share an equally wrong slope. Check each local rate against the price ratio and each profit against attainable alternatives, then impose market clearing.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-PROD-003-step-02.png.

### Final Numerical Results

pⱼ / pₖ = 0.5 · Firm 1 = 0.5 · Firm 2 = 0.5

### Final Economic Conclusion

Common prices align rates at interior optima. These local illustrations impose no aggregate resource balance.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check Firm 2 · k or scale (ry1) = 8.

### Transition to the Next Topic

Read input feasibility and gains from specialization.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-PROD-003-step-00.png through WEL-PROD-003-step-02.png.

## WEL-PROD-004

### Title

Production Edgeworth box

### Academic Objective

Read input feasibility and gains from specialization.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 205 · Teaching calibration

### Relevant Equation Numbers

(7-8), (7-9)

### Suggested Presenter

2

### Suggested Presentation Position

14

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

production-edgeworth · Production Edgeworth box

### Exact Application Navigation Path

Scenario library → WEL-PROD-004 · Production Edgeworth box · P2. Underlying model — Theory of the firm → Production

### Direct Scenario URL

[index.html#scenario=WEL-PROD-004&step=0](../index.html#scenario=WEL-PROD-004&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

Use X,Y for totals. At $(x,y)$ agent II has $(X-x,Y-y)$. Read the top scale towards the left and the right scale downwards. Set $x=Xs_x/100,y=Ys_y/100$ and do the same for the initial shares. A is the endowment, D the current point, S the planner choice. For $f=Ax^a y^b$ the constant level z has $y=(z/(Ax^a))^{1/b}$. Reflect both coordinates for II. A dotted pair marks A. The green overlap above I's floor and below the reflected II floor is the feasible gain region. Its boundary may leave a party indifferent. The gold locus has $y=R_2 xY/[R_1(X-x)+R_2x]$ with $R_i=a_i/b_i$. C and C′ are samples near either end, B is the point at 84% of X. M protects I at A and N protects II. In exchange the core is the individually rational portion, and E clears at prices through A. In production the highlighted segment protects initial outputs. With equal square roots, stocks 100 and A=(20,80), M=(40,40), N=(60,60) and the equal division is (50,50). Both activities must be used at interior optima by both firms. Specialization changes equalities to inequalities. Smooth interior, positive products and suitable curvature. The printed second ratio uses firm I’s coordinates.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| fx | L₁ · Labor share | sL | 20 | % |
| fy | K₁ · Capital share | sK | 80 | % |
| fex | A · Initial labor | ωL % | 20 | % |
| fey | A · Initial capital | ωK % | 80 | % |
| fX | L · Total labor | L | 100 | units |
| fY | K · Total capital | K | 100 | units |
| fItype | I · Technology | I | 0 | option |
| fIa | I · α · First weight | α | 0.5 | ratio |
| fIb | I · β · Second weight | β | 0.5 | ratio |
| fIA | I · A · Scale | A | 1 | × |
| fIItype | II · Technology | II | 0 | option |
| fIIa | II · α · First weight | α | 0.5 | ratio |
| fIIb | II · β · Second weight | β | 0.5 | ratio |
| fIIA | II · A · Scale | A | 1 | × |
| ftarget | q₂⁰ · Output target | q₂⁰ | 45 | units |
| fweak | Promise | fweak | 1 | option |

### Initial Calculated Results

I x = 20 · I y = 80 · II x = 80 · II y = 20 · I level = 40 · II level = 40 · I MRTS = 4 · II MRTS = 0.25 · Possible gain I = 20 · Possible gain II = 20 · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

I=(100×20/100, 100×80/100). II=(100−20, 100−80). A=(100×20/100, 100×80/100). Levels √(20×80)=40 and √(80×20)=40. Each local ratio equals own vertical quantity divided by own horizontal quantity.

### Initial Graph Appearance

Axes Labor (hours) × Capital (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from A #10855f fill, Improvement from D #10855f fill, Firm I #008582 solid, Firm II #8956c9 dash 9 3, Contract curve #c18b16 solid, Efficient gains #10855f solid. Points — C (7, 7) #c18b16 circle, C′ (95, 95) #c18b16 circle, B (84, 84) #c18b16 circle, M (40, 40) #10855f circle, N (60, 60) #10855f circle, A (20, 80) #758398 diamond, D (20, 80) #008582 circle. Drag D to reallocate or A to change the starting point.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. I · Technology = Cobb–Douglas. II · Technology = Cobb–Douglas. Promise = Weak lower bound. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 40 % | L₁ · Labor share (fx) | 20 | 40 |
| 2 | Enter 60 % | K₁ · Capital share (fy) | 80 | 60 |

#### Step 1 · [index.html#scenario=WEL-PROD-004&step=1](../index.html#scenario=WEL-PROD-004&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of L₁ · Labor share and type 40. The active graph is production-edgeworth. (7-8), (7-9).

**Calculate.** I=(100×40/100, 100×80/100). II=(100−40, 100−80). A=(100×20/100, 100×80/100). Levels √(40×80)=56.5685425 and √(60×20)=34.6410162. Each local ratio equals own vertical quantity divided by own horizontal quantity.

**Read the new values.** I x = 40 · I y = 80 · II x = 60 · II y = 20 · I level = 56.5685425 · II level = 34.6410162 · I MRTS = 2 · II MRTS = 0.333333333 · Possible gain I = 8.79044135 · Possible gain II = 8.79044135 · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

**Point and say.** “Transfer labor to I. Capital shares are unchanged.” Axes Labor (hours) × Capital (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from A #10855f fill, Improvement from D #10855f fill, Firm I #008582 solid, Firm II #8956c9 dash 9 3, Contract curve #c18b16 solid, Efficient gains #10855f solid. Points — C (7, 7) #c18b16 circle, C′ (95, 95) #c18b16 circle, B (84, 84) #c18b16 circle, M (40, 40) #10855f circle, N (60, 60) #10855f circle, A (20, 80) #758398 diamond, D (40, 80) #008582 circle. Drag D to reallocate or A to change the starting point.

**Mechanism.** Current percentage assigned to I. One percentage point toward I transfers one hundredth of this stock away from II. A reduction reverses that transfer. Read input feasibility and gains from specialization.

**Question.** What is held fixed in the production box? Aggregate factor stocks and technology. Firm II receives the inputs left by I. Isoquants through the reference point bound the changes that preserve both output levels. No output price is required to locate a physical improvement.

**Avoid and recover.** A single coordinate edit can hurt one agent. Compare the completed proposal to A. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-PROD-004-step-01.png.

#### Step 2 · [index.html#scenario=WEL-PROD-004&step=2](../index.html#scenario=WEL-PROD-004&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of K₁ · Capital share and type 60. The active graph is production-edgeworth. (7-8), (7-9).

**Calculate.** I=(100×40/100, 100×60/100). II=(100−40, 100−60). A=(100×20/100, 100×80/100). Levels √(40×60)=48.9897949 and √(60×40)=48.9897949. Each local ratio equals own vertical quantity divided by own horizontal quantity.

**Read the new values.** I x = 40 · I y = 60 · II x = 60 · II y = 40 · I level = 48.9897949 · II level = 48.9897949 · I MRTS = 1.5 · II MRTS = 0.666666667 · Possible gain I = 2.02041029 · Possible gain II = 2.02041029 · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

**Point and say.** “Transfer capital in the opposite direction. Both outputs exceed the initial 40.” Axes Labor (hours) × Capital (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from A #10855f fill, Improvement from D #10855f fill, Firm I #008582 solid, Firm II #8956c9 dash 9 3, Contract curve #c18b16 solid, Efficient gains #10855f solid. Points — C (7, 7) #c18b16 circle, C′ (95, 95) #c18b16 circle, B (84, 84) #c18b16 circle, M (40, 40) #10855f circle, N (60, 60) #10855f circle, A (20, 80) #758398 diamond, D (40, 60) #008582 circle. Drag D to reallocate or A to change the starting point.

**Mechanism.** Current percentage assigned to I. One percentage point toward I transfers one hundredth of this stock away from II. A reduction reverses that transfer. Read input feasibility and gains from specialization.

**Question.** What is held fixed in the production box? Aggregate factor stocks and technology. Firm II receives the inputs left by I. Isoquants through the reference point bound the changes that preserve both output levels. No output price is required to locate a physical improvement.

**Avoid and recover.** A single coordinate edit can hurt one agent. Compare the completed proposal to A. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-PROD-004-step-02.png.

### Final Numerical Results

I x = 40 · I y = 60 · II x = 60 · II y = 40 · I level = 48.9897949 · II level = 48.9897949 · I MRTS = 1.5 · II MRTS = 0.666666667 · Possible gain I = 2.02041029 · Possible gain II = 2.02041029 · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

### Final Economic Conclusion

The final pair improves both outputs but remains inside the frontier.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check L₁ · Labor share (fx) = 20.

### Transition to the Next Topic

Eliminate the multiplier and test the factor mix.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-PROD-004-step-00.png through WEL-PROD-004-step-02.png.

## WEL-PROD-005

### Title

Production contract curve

### Academic Objective

Eliminate the multiplier and test the factor mix.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 206 · Teaching calibration

### Relevant Equation Numbers

(7-9)

### Suggested Presenter

2

### Suggested Presentation Position

15

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

production-edgeworth · Production Edgeworth box

### Exact Application Navigation Path

Scenario library → WEL-PROD-005 · Production contract curve · P2. Underlying model — Theory of the firm → Production

### Direct Scenario URL

[index.html#scenario=WEL-PROD-005&step=0](../index.html#scenario=WEL-PROD-005&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

Use X,Y for totals. At $(x,y)$ agent II has $(X-x,Y-y)$. Read the top scale towards the left and the right scale downwards. Set $x=Xs_x/100,y=Ys_y/100$ and do the same for the initial shares. A is the endowment, D the current point, S the planner choice. For $f=Ax^a y^b$ the constant level z has $y=(z/(Ax^a))^{1/b}$. Reflect both coordinates for II. A dotted pair marks A. The green overlap above I's floor and below the reflected II floor is the feasible gain region. Its boundary may leave a party indifferent. The gold locus has $y=R_2 xY/[R_1(X-x)+R_2x]$ with $R_i=a_i/b_i$. C and C′ are samples near either end, B is the point at 84% of X. M protects I at A and N protects II. In exchange the core is the individually rational portion, and E clears at prices through A. In production the highlighted segment protects initial outputs. With equal square roots, stocks 100 and A=(20,80), M=(40,40), N=(60,60) and the equal division is (50,50). Smooth interior, positive products and suitable curvature. The printed second ratio uses firm I’s coordinates.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| fx | L₁ · Labor share | sL | 40 | % |
| fy | K₁ · Capital share | sK | 60 | % |
| fex | A · Initial labor | ωL % | 20 | % |
| fey | A · Initial capital | ωK % | 80 | % |
| fX | L · Total labor | L | 100 | units |
| fY | K · Total capital | K | 100 | units |
| fItype | I · Technology | I | 0 | option |
| fIa | I · α · First weight | α | 0.5 | ratio |
| fIb | I · β · Second weight | β | 0.5 | ratio |
| fIA | I · A · Scale | A | 1 | × |
| fIItype | II · Technology | II | 0 | option |
| fIIa | II · α · First weight | α | 0.5 | ratio |
| fIIb | II · β · Second weight | β | 0.5 | ratio |
| fIIA | II · A · Scale | A | 1 | × |
| ftarget | q₂⁰ · Output target | q₂⁰ | 45 | units |
| fweak | Promise | fweak | 1 | option |

### Initial Calculated Results

I x = 40 · I y = 60 · II x = 60 · II y = 40 · I level = 48.9897949 · II level = 48.9897949 · I MRTS = 1.5 · II MRTS = 0.666666667 · Possible gain I = 2.02041029 · Possible gain II = 2.02041029 · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

I=(100×40/100, 100×60/100). II=(100−40, 100−60). A=(100×20/100, 100×80/100). Levels √(40×60)=48.9897949 and √(60×40)=48.9897949. Each local ratio equals own vertical quantity divided by own horizontal quantity.

### Initial Graph Appearance

Axes Labor (hours) × Capital (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from A #10855f fill, Improvement from D #10855f fill, Firm I #008582 solid, Firm II #8956c9 dash 9 3, Contract curve #c18b16 solid, Efficient gains #10855f solid. Points — C (7, 7) #c18b16 circle, C′ (95, 95) #c18b16 circle, B (84, 84) #c18b16 circle, M (40, 40) #10855f circle, N (60, 60) #10855f circle, A (20, 80) #758398 diamond, D (40, 60) #008582 circle. Drag D to reallocate or A to change the starting point.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. I · Technology = Cobb–Douglas. II · Technology = Cobb–Douglas. Promise = Weak lower bound. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 50 % | L₁ · Labor share (fx) | 40 | 50 |
| 2 | Enter 50 % | K₁ · Capital share (fy) | 60 | 50 |

#### Step 1 · [index.html#scenario=WEL-PROD-005&step=1](../index.html#scenario=WEL-PROD-005&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of L₁ · Labor share and type 50. The active graph is production-edgeworth. (7-9).

**Calculate.** I=(100×50/100, 100×60/100). II=(100−50, 100−60). A=(100×20/100, 100×80/100). Levels √(50×60)=54.7722558 and √(50×40)=44.7213595. Each local ratio equals own vertical quantity divided by own horizontal quantity.

**Read the new values.** I x = 50 · I y = 60 · II x = 50 · II y = 40 · I level = 54.7722558 · II level = 44.7213595 · I MRTS = 1.2 · II MRTS = 0.8 · Possible gain I = 0.506384699 · Possible gain II = 0.506384699 · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

**Point and say.** “Bring labor shares to equality. The capital gap remains.” Axes Labor (hours) × Capital (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from A #10855f fill, Improvement from D #10855f fill, Firm I #008582 solid, Firm II #8956c9 dash 9 3, Contract curve #c18b16 solid, Efficient gains #10855f solid. Points — C (7, 7) #c18b16 circle, C′ (95, 95) #c18b16 circle, B (84, 84) #c18b16 circle, M (40, 40) #10855f circle, N (60, 60) #10855f circle, A (20, 80) #758398 diamond, D (50, 60) #008582 circle. Drag D to reallocate or A to change the starting point.

**Mechanism.** Current percentage assigned to I. One percentage point toward I transfers one hundredth of this stock away from II. A reduction reverses that transfer. Eliminate the multiplier and test the factor mix.

**Question.** Why does the production multiplier disappear? Both first-order equations contain the same shadow value. An interior regular solution satisfies MP₁L=λMP₂L and MP₁K=λMP₂K. Dividing removes λ when denominators are nonzero. Binding bounds require complementary slackness.

**Avoid and recover.** A single coordinate edit can hurt one agent. Compare the completed proposal to A. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-PROD-005-step-01.png.

#### Step 2 · [index.html#scenario=WEL-PROD-005&step=2](../index.html#scenario=WEL-PROD-005&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of K₁ · Capital share and type 50. The active graph is production-edgeworth. (7-9).

**Calculate.** I=(100×50/100, 100×50/100). II=(100−50, 100−50). A=(100×20/100, 100×80/100). Levels √(50×50)=50 and √(50×50)=50. Each local ratio equals own vertical quantity divided by own horizontal quantity.

**Read the new values.** I x = 50 · I y = 50 · II x = 50 · II y = 50 · I level = 50 · II level = 50 · I MRTS = 1 · II MRTS = 1 · Possible gain I = 0 · Possible gain II = 0 · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

**Point and say.** “Reach the efficient diagonal and compare both MRTS values.” Axes Labor (hours) × Capital (units). Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Gains from A #10855f fill, Firm I #008582 solid, Firm II #8956c9 dash 9 3, Contract curve #c18b16 solid, Efficient gains #10855f solid. Points — C (7, 7) #c18b16 circle, C′ (95, 95) #c18b16 circle, B (84, 84) #c18b16 circle, M (40, 40) #10855f circle, N (60, 60) #10855f circle, A (20, 80) #758398 diamond, D (50, 50) #008582 circle. Drag D to reallocate or A to change the starting point.

**Mechanism.** Current percentage assigned to I. One percentage point toward I transfers one hundredth of this stock away from II. A reduction reverses that transfer. Eliminate the multiplier and test the factor mix.

**Question.** Why does the production multiplier disappear? Both first-order equations contain the same shadow value. An interior regular solution satisfies MP₁L=λMP₂L and MP₁K=λMP₂K. Dividing removes λ when denominators are nonzero. Binding bounds require complementary slackness.

**Avoid and recover.** A single coordinate edit can hurt one agent. Compare the completed proposal to A. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-PROD-005-step-02.png.

### Final Numerical Results

I x = 50 · I y = 50 · II x = 50 · II y = 50 · I level = 50 · II level = 50 · I MRTS = 1 · II MRTS = 1 · Possible gain I = 0 · Possible gain II = 0 · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

### Final Economic Conclusion

The two identical technologies use factors in the same proportions.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check L₁ · Labor share (fx) = 40.

### Transition to the Next Topic

Map feasible factor allocations to output pairs.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-PROD-005-step-00.png through WEL-PROD-005-step-02.png.

## WEL-PPF-001

### Title

Production possibility frontier

### Academic Objective

Map feasible factor allocations to output pairs.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 206 · Teaching calibration

### Relevant Equation Numbers

(7-9), (7-11)

### Suggested Presenter

2

### Suggested Presentation Position

16

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

production-frontier · Output possibilities

### Exact Application Navigation Path

Scenario library → WEL-PPF-001 · Production possibility frontier · P2. Underlying model — Theory of the firm → Production

### Direct Scenario URL

[index.html#scenario=WEL-PPF-001&step=0](../index.html#scenario=WEL-PPF-001&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

Map every efficient factor split to (f₁,f₂). With identical square roots and 100 each the frontier is q₂=100−q₁. D shows the actual pair. A point below the line admits gains. Smooth interior, positive products and suitable curvature. The printed second ratio uses firm I’s coordinates. Shared factor price, clearing markets, no unpriced spillovers. Other feasibility and optimality tests still apply.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| fx | L₁ · Labor share | sL | 20 | % |
| fy | K₁ · Capital share | sK | 80 | % |
| fex | A · Initial labor | ωL % | 20 | % |
| fey | A · Initial capital | ωK % | 80 | % |
| fX | L · Total labor | L | 100 | units |
| fY | K · Total capital | K | 100 | units |
| fItype | I · Technology | I | 0 | option |
| fIa | I · α · First weight | α | 0.5 | ratio |
| fIb | I · β · Second weight | β | 0.5 | ratio |
| fIA | I · A · Scale | A | 1 | × |
| fIItype | II · Technology | II | 0 | option |
| fIIa | II · α · First weight | α | 0.5 | ratio |
| fIIb | II · β · Second weight | β | 0.5 | ratio |
| fIIA | II · A · Scale | A | 1 | × |
| ftarget | q₂⁰ · Output target | q₂⁰ | 45 | units |
| fweak | Promise | fweak | 1 | option |

### Initial Calculated Results

I x = 20 · I y = 80 · II x = 80 · II y = 20 · I level = 40 · II level = 40 · I MRTS = 4 · II MRTS = 0.25 · Possible gain I = 20 · Possible gain II = 20 · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

I=(100×20/100, 100×80/100). II=(100−20, 100−80). A=(100×20/100, 100×80/100). Levels √(20×80)=40 and √(80×20)=40. Each local ratio equals own vertical quantity divided by own horizontal quantity.

### Initial Graph Appearance

Axes Firm I · units × Firm II · units. Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Efficient pairs #008582 solid. Points — D (40, 40) #8956c9 circle. Interpret outputs as distinct goods for a product frontier.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. I · Technology = Cobb–Douglas. II · Technology = Cobb–Douglas. Promise = Weak lower bound. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 50 % | L₁ · Labor share (fx) | 20 | 50 |
| 2 | Enter 50 % | K₁ · Capital share (fy) | 80 | 50 |

#### Step 1 · [index.html#scenario=WEL-PPF-001&step=1](../index.html#scenario=WEL-PPF-001&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of L₁ · Labor share and type 50. The active graph is production-frontier. (7-9), (7-11).

**Calculate.** I=(100×50/100, 100×80/100). II=(100−50, 100−80). A=(100×20/100, 100×80/100). Levels √(50×80)=63.2455532 and √(50×20)=31.6227766. Each local ratio equals own vertical quantity divided by own horizontal quantity.

**Read the new values.** I x = 50 · I y = 80 · II x = 50 · II y = 20 · I level = 63.2455532 · II level = 31.6227766 · I MRTS = 1.6 · II MRTS = 0.4 · Possible gain I = 5.13167019 · Possible gain II = 5.13167019 · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

**Point and say.** “Watch the output point move inside the feasible triangle.” Axes Firm I · units × Firm II · units. Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Efficient pairs #008582 solid. Points — D (63.2455532, 31.6227766) #8956c9 circle. Interpret outputs as distinct goods for a product frontier.

**Mechanism.** Current percentage assigned to I. One percentage point toward I transfers one hundredth of this stock away from II. A reduction reverses that transfer. Map feasible factor allocations to output pairs.

**Question.** Why is this PPF straight? Identical constant-returns technologies permit proportional splitting. Cauchy–Schwarz bounds √(L₁K₁)+√(L₂K₂) by √((L₁+L₂)(K₁+K₂)). Equality holds for common input proportions. Different intensities can make the frontier curved.

**Avoid and recover.** A single coordinate edit can hurt one agent. Compare the completed proposal to A. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-PPF-001-step-01.png.

#### Step 2 · [index.html#scenario=WEL-PPF-001&step=2](../index.html#scenario=WEL-PPF-001&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of K₁ · Capital share and type 50. The active graph is production-frontier. (7-9), (7-11).

**Calculate.** I=(100×50/100, 100×50/100). II=(100−50, 100−50). A=(100×20/100, 100×80/100). Levels √(50×50)=50 and √(50×50)=50. Each local ratio equals own vertical quantity divided by own horizontal quantity.

**Read the new values.** I x = 50 · I y = 50 · II x = 50 · II y = 50 · I level = 50 · II level = 50 · I MRTS = 1 · II MRTS = 1 · Possible gain I = 0 · Possible gain II = 0 · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

**Point and say.** “The point reaches the frontier. Total output rises from 80 at the start to 100.” Axes Firm I · units × Firm II · units. Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Efficient pairs #008582 solid. Points — D (50, 50) #8956c9 circle. Interpret outputs as distinct goods for a product frontier.

**Mechanism.** Current percentage assigned to I. One percentage point toward I transfers one hundredth of this stock away from II. A reduction reverses that transfer. Map feasible factor allocations to output pairs.

**Question.** Why is this PPF straight? Identical constant-returns technologies permit proportional splitting. Cauchy–Schwarz bounds √(L₁K₁)+√(L₂K₂) by √((L₁+L₂)(K₁+K₂)). Equality holds for common input proportions. Different intensities can make the frontier curved.

**Avoid and recover.** A single coordinate edit can hurt one agent. Compare the completed proposal to A. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-PPF-001-step-02.png.

### Final Numerical Results

I x = 50 · I y = 50 · II x = 50 · II y = 50 · I level = 50 · II level = 50 · I MRTS = 1 · II MRTS = 1 · Possible gain I = 0 · Possible gain II = 0 · Target = 45 · S x = 55 · S y = 55 · Multiplier = 1 · Target residual = 0

### Final Economic Conclusion

For these identical constant-returns technologies the frontier is linear.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check L₁ · Labor share (fx) = 20.

### Transition to the Next Topic

Read the direction of a beneficial product conversion.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-PPF-001-step-00.png through WEL-PPF-001-step-02.png.

## WEL-GENERAL-001

### Title

Mismatch between RCS and RPT

### Academic Objective

Read the direction of a beneficial product conversion.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 206 · Teaching calibration

### Relevant Equation Numbers

(7-2), (7-7), (7-11)

### Suggested Presenter

2

### Suggested Presentation Position

17

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

product-mix · Product mix · one consumer

### Exact Application Navigation Path

Scenario library → WEL-GENERAL-001 · Mismatch between RCS and RPT · P2. Underlying model — Pareto efficiency → Product mix

### Direct Scenario URL

[index.html#scenario=WEL-GENERAL-001&step=0](../index.html#scenario=WEL-GENERAL-001&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

One household. PPF y=r(12−x), compensated line y=2r+m(10−x). At x=10−Δ the vertical difference is Δ(r−m). A=(10,2r). B lies on the PPF. Interior differentiable optimum, positive prices and MUₖ, sufficient curvature. At corners use one-sided conditions. Regular smooth interior profit maximum at common positive prices. Check existence and curvature. Shared factor price, clearing markets, no unpriced spillovers. Other feasibility and optimality tests still apply.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| rcs | RCS · Compensation | RCS | 0.5 | k/j |
| rpt | RPT · Conversion | RPT | 0.5 | k/j |
| units | Δj · Units surrendered | Δj | 3 | units |

### Initial Calculated Results

Output gained = 1.5 · Compensation = 1.5 · Surplus = 0

Δk=3×(0.5−0.5)≈0. Rates shown rounded.

### Initial Graph Appearance

Axes Qⱼ (units) × Qₖ (units). Limits [left, right, bottom, top] [0.0, 12.0, 0.0, 6.0]. Legend — Production frontier #008582 solid, Indifference curve #2961da dash 6 4, Net gain #cc434f solid. Points — A (10, 1) #758398 circle, B (7, 2.5) #10855f circle. Linear rates make the finite comparison exact.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 0.75 k/j | RPT · Conversion (rpt) | 0.5 | 0.75 |
| 2 | Enter 1 k/j | RCS · Compensation (rcs) | 0.5 | 1 |

#### Step 1 · [index.html#scenario=WEL-GENERAL-001&step=1](../index.html#scenario=WEL-GENERAL-001&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of RPT · Conversion and type 0.75. The active graph is product-mix. (7-2), (7-7), (7-11).

**Calculate.** Δk=3×(0.75−0.5)≈0.75. Rates shown rounded.

**Read the new values.** Output gained = 2.25 · Compensation = 1.5 · Surplus = 0.75

**Point and say.** “Steepen the production line. The vertical gap turns positive.” Axes Qⱼ (units) × Qₖ (units). Limits [left, right, bottom, top] [0.0, 12.0, 0.0, 9.0]. Legend — Production frontier #008582 solid, Indifference curve #2961da dash 6 4, Net gain #cc434f solid. Points — A (10, 1.5) #758398 circle, B (7, 3.75) #10855f circle. Linear rates make the finite comparison exact.

**Mechanism.** Units of k produced per j surrendered. More productive conversion raises surplus. Lower productivity reduces it. Read the direction of a beneficial product conversion.

**Question.** Which way should production move if RCS exceeds RPT? Increase j locally when feasible. The household values another j above its cost in k. The opposite experiment, surrendering j, reports negative net output after compensation. The comparison presumes no other margins are disturbed.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-GENERAL-001-step-01.png.

#### Step 2 · [index.html#scenario=WEL-GENERAL-001&step=2](../index.html#scenario=WEL-GENERAL-001&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of RCS · Compensation and type 1. The active graph is product-mix. (7-2), (7-7), (7-11).

**Calculate.** Δk=3×(0.75−1)≈-0.75. Rates shown rounded.

**Read the new values.** Output gained = 2.25 · Compensation = 3 · Surplus = -0.75

**Point and say.** “Steepen the indifference line beyond the transformation rate. The gain changes sign.” Axes Qⱼ (units) × Qₖ (units). Limits [left, right, bottom, top] [0.0, 12.0, 0.0, 12.0]. Legend — Production frontier #008582 solid, Indifference curve #2961da dash 6 4, Net gain #cc434f solid. Points — A (10, 1.5) #758398 circle, B (7, 3.75) #10855f circle. Linear rates make the finite comparison exact.

**Mechanism.** Units of k required per j given up. More compensation shrinks net gains. Less compensation expands them. This is the negative of the indifference slope. Read the direction of a beneficial product conversion.

**Question.** Which way should production move if RCS exceeds RPT? Increase j locally when feasible. The household values another j above its cost in k. The opposite experiment, surrendering j, reports negative net output after compensation. The comparison presumes no other margins are disturbed.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-GENERAL-001-step-02.png.

### Final Numerical Results

Output gained = 2.25 · Compensation = 3 · Surplus = -0.75

### Final Economic Conclusion

The preferred direction reverses when compensation overtakes output.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check RPT · Conversion (rpt) = 0.5.

### Transition to the Next Topic

Restore equality of the rates.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-GENERAL-001-step-00.png through WEL-GENERAL-001-step-02.png.

## WEL-GENERAL-002

### Title

Restoration of product-mix efficiency

### Academic Objective

Restore equality of the rates.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 206 · Teaching calibration

### Relevant Equation Numbers

(7-11)

### Suggested Presenter

2

### Suggested Presentation Position

18

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

product-mix · Product mix · one consumer

### Exact Application Navigation Path

Scenario library → WEL-GENERAL-002 · Restoration of product-mix efficiency · P2. Underlying model — Pareto efficiency → Product mix

### Direct Scenario URL

[index.html#scenario=WEL-GENERAL-002&step=0](../index.html#scenario=WEL-GENERAL-002&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

One household. PPF y=r(12−x), compensated line y=2r+m(10−x). At x=10−Δ the vertical difference is Δ(r−m). A=(10,2r). B lies on the PPF. Shared factor price, clearing markets, no unpriced spillovers. Other feasibility and optimality tests still apply.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| rcs | RCS · Compensation | RCS | 0.25 | k/j |
| rpt | RPT · Conversion | RPT | 0.75 | k/j |
| units | Δj · Units surrendered | Δj | 3 | units |

### Initial Calculated Results

Output gained = 2.25 · Compensation = 0.75 · Surplus = 1.5

Δk=3×(0.75−0.25)≈1.5. Rates shown rounded.

### Initial Graph Appearance

Axes Qⱼ (units) × Qₖ (units). Limits [left, right, bottom, top] [0.0, 12.0, 0.0, 9.0]. Legend — Production frontier #008582 solid, Indifference curve #2961da dash 6 4, Net gain #cc434f solid. Points — A (10, 1.5) #758398 circle, B (7, 3.75) #10855f circle. Linear rates make the finite comparison exact.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 0.5 k/j | RCS · Compensation (rcs) | 0.25 | 0.5 |
| 2 | Enter 0.75 k/j | RCS · Compensation (rcs) | 0.5 | 0.75 |

#### Step 1 · [index.html#scenario=WEL-GENERAL-002&step=1](../index.html#scenario=WEL-GENERAL-002&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of RCS · Compensation and type 0.5. The active graph is product-mix. (7-11).

**Calculate.** Δk=3×(0.75−0.5)≈0.75. Rates shown rounded.

**Read the new values.** Output gained = 2.25 · Compensation = 1.5 · Surplus = 0.75

**Point and say.** “The red segment shortens.” Axes Qⱼ (units) × Qₖ (units). Limits [left, right, bottom, top] [0.0, 12.0, 0.0, 9.0]. Legend — Production frontier #008582 solid, Indifference curve #2961da dash 6 4, Net gain #cc434f solid. Points — A (10, 1.5) #758398 circle, B (7, 3.75) #10855f circle. Linear rates make the finite comparison exact.

**Mechanism.** Units of k required per j given up. More compensation shrinks net gains. Less compensation expands them. This is the negative of the indifference slope. Restore equality of the rates.

**Question.** Does a zero mix wedge ensure a unique product mix? Linear equal slopes may support an entire segment. With U=mj+k and k=r(12−j), the objective is 12r+(m−r)j. At m=r every point on the illustrated frontier ties.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-GENERAL-002-step-01.png.

#### Step 2 · [index.html#scenario=WEL-GENERAL-002&step=2](../index.html#scenario=WEL-GENERAL-002&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of RCS · Compensation and type 0.75. The active graph is product-mix. (7-11).

**Calculate.** Δk=3×(0.75−0.75)≈0. Rates shown rounded.

**Read the new values.** Output gained = 2.25 · Compensation = 2.25 · Surplus = 0

**Point and say.** “The two lines coincide and the surplus vanishes.” Axes Qⱼ (units) × Qₖ (units). Limits [left, right, bottom, top] [0.0, 12.0, 0.0, 9.0]. Legend — Production frontier #008582 solid, Indifference curve #2961da dash 6 4, Net gain #cc434f solid. Points — A (10, 1.5) #758398 circle, B (7, 3.75) #10855f circle. Linear rates make the finite comparison exact.

**Mechanism.** Units of k required per j given up. More compensation shrinks net gains. Less compensation expands them. This is the negative of the indifference slope. Restore equality of the rates.

**Question.** Does a zero mix wedge ensure a unique product mix? Linear equal slopes may support an entire segment. With U=mj+k and k=r(12−j), the objective is 12r+(m−r)j. At m=r every point on the illustrated frontier ties.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-GENERAL-002-step-02.png.

### Final Numerical Results

Output gained = 2.25 · Compensation = 2.25 · Surplus = 0

### Final Economic Conclusion

With linear preferences and technology the aligned frontier has multiple maximizing mixes.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check RCS · Compensation (rcs) = 0.25.

### Transition to the Next Topic

Reconstruct the authors’ constant-rate example.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-GENERAL-002-step-00.png through WEL-GENERAL-002-step-02.png.

## WEL-GENERAL-003

### Title

Three units for two · page 206

### Academic Objective

Reconstruct the authors’ constant-rate example.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 206 · Teaching calibration

### Relevant Equation Numbers

(7-11)

### Suggested Presenter

2

### Suggested Presentation Position

19

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

product-mix · Product mix · one consumer

### Exact Application Navigation Path

Scenario library → WEL-GENERAL-003 · Three units for two · page 206 · P2. Underlying model — Pareto efficiency → Product mix

### Direct Scenario URL

[index.html#scenario=WEL-GENERAL-003&step=0](../index.html#scenario=WEL-GENERAL-003&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

One household. PPF y=r(12−x), compensated line y=2r+m(10−x). At x=10−Δ the vertical difference is Δ(r−m). A=(10,2r). B lies on the PPF. Shared factor price, clearing markets, no unpriced spillovers. Other feasibility and optimality tests still apply.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| rcs | RCS · Compensation | RCS | 0.333333333 | k/j |
| rpt | RPT · Conversion | RPT | 0.666666667 | k/j |
| units | Δj · Units surrendered | Δj | 1 | units |

### Initial Calculated Results

Output gained = 0.666666667 · Compensation = 0.333333333 · Surplus = 0.333333333

Δk=1×(0.666666667−0.333333333)≈0.333333333. Rates shown rounded.

### Initial Graph Appearance

Axes Qⱼ (units) × Qₖ (units). Limits [left, right, bottom, top] [0.0, 12.0, 0.0, 8.0]. Legend — Production frontier #008582 solid, Indifference curve #2961da dash 6 4, Net gain #cc434f solid. Points — A (10, 1.33333333) #758398 circle, B (9, 2) #10855f circle. Linear rates make the finite comparison exact.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 2 units | Δj · Units surrendered (units) | 1 | 2 |
| 2 | Enter 3 units | Δj · Units surrendered (units) | 2 | 3 |

#### Step 1 · [index.html#scenario=WEL-GENERAL-003&step=1](../index.html#scenario=WEL-GENERAL-003&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of Δj · Units surrendered and type 2. The active graph is product-mix. (7-11).

**Calculate.** Δk=2×(0.666666667−0.333333333)≈0.666666667. Rates shown rounded.

**Read the new values.** Output gained = 1.33333333 · Compensation = 0.666666667 · Surplus = 0.666666667

**Point and say.** “Move B one more unit left. Both vertical changes scale linearly.” Axes Qⱼ (units) × Qₖ (units). Limits [left, right, bottom, top] [0.0, 12.0, 0.0, 8.0]. Legend — Production frontier #008582 solid, Indifference curve #2961da dash 6 4, Net gain #cc434f solid. Points — A (10, 1.33333333) #758398 circle, B (8, 2.66666667) #10855f circle. Linear rates make the finite comparison exact.

**Mechanism.** Quantity of j surrendered from the initial ten. The net change scales with RPT−RCS and reverses with its sign. Reconstruct the authors’ constant-rate example.

**Question.** Can a derivative be multiplied by three exactly? Only under constant rates or equivalent integrated changes. For a curved frontier integrate the transformation rate over the change in j. Do the same along the compensated indifference curve. Endpoint slopes alone give first-order approximations.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-GENERAL-003-step-01.png.

#### Step 2 · [index.html#scenario=WEL-GENERAL-003&step=2](../index.html#scenario=WEL-GENERAL-003&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of Δj · Units surrendered and type 3. The active graph is product-mix. (7-11).

**Calculate.** Δk=3×(0.666666667−0.333333333)≈1. Rates shown rounded.

**Read the new values.** Output gained = 2 · Compensation = 1 · Surplus = 1

**Point and say.** “Mark two units produced, one required and one left over.” Axes Qⱼ (units) × Qₖ (units). Limits [left, right, bottom, top] [0.0, 12.0, 0.0, 8.0]. Legend — Production frontier #008582 solid, Indifference curve #2961da dash 6 4, Net gain #cc434f solid. Points — A (10, 1.33333333) #758398 circle, B (7, 3.33333333) #10855f circle. Linear rates make the finite comparison exact.

**Mechanism.** Quantity of j surrendered from the initial ten. The net change scales with RPT−RCS and reverses with its sign. Reconstruct the authors’ constant-rate example.

**Question.** Can a derivative be multiplied by three exactly? Only under constant rates or equivalent integrated changes. For a curved frontier integrate the transformation rate over the change in j. Do the same along the compensated indifference curve. Endpoint slopes alone give first-order approximations.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-GENERAL-003-step-02.png.

### Final Numerical Results

Output gained = 2 · Compensation = 1 · Surplus = 1

### Final Economic Conclusion

The transformation gives one extra k beyond compensation.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check Δj · Units surrendered (units) = 1.

### Transition to the Next Topic

Check two value products at a common factor price.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-GENERAL-003-step-00.png through WEL-GENERAL-003-step-02.png.

## WEL-PRICE-001

### Title

Competitive marginal cost pricing

### Academic Objective

Check two value products at a common factor price.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 207 · Teaching calibration

### Relevant Equation Numbers

(7-10), (7-11)

### Suggested Presenter

3

### Suggested Presentation Position

20

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

competitive-pricing · Relative prices and costs

### Exact Application Navigation Path

Scenario library → WEL-PRICE-001 · Competitive marginal cost pricing · P3. Underlying model — Welfare economics → 7-10

### Direct Scenario URL

[index.html#scenario=WEL-PRICE-001&step=0](../index.html#scenario=WEL-PRICE-001&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

Plot (pₖ,pⱼ) and (r/MPₖ,r/MPⱼ). The ray through zero has slope MPₖ/MPⱼ. Either point can coincide. A common κ keeps the slope while scaling both coordinates. Interior variable input, price taking and positive MP. Fixed constraints can introduce scarcity rents. Shared factor price, clearing markets, no unpriced spillovers. Other feasibility and optimality tests still apply.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| r | r · Factor price | r | 12 | $/h |
| priceTech | Technology | priceTech | 0 | option |
| mp | MPⱼ · Productivity | MPⱼ | 6 | j/h |
| mpb | MPₖ · Productivity | MPₖ | 4 | k/h |
| pj | pⱼ · Offered price | pⱼ | 1 | $/j |
| pk | pₖ · Offered price | pₖ | 2 | $/k |

### Initial Calculated Results

MCⱼ = 2 · MCₖ = 3 · pⱼ / pₖ = 0.5 · MCⱼ / MCₖ = 0.666666667 · Price j = 1 · Price k = 2 · Real wage = 12

Unit costs 12/6=2 and 12/4=3. Actual prices (1,2) give value products 6×1 and 4×2. Compare each with 12.

### Initial Graph Appearance

Axes Price of k ($/unit) × Price of j ($/unit). Limits [left, right, bottom, top] [0.0, 3.9, 0.0, 2.6]. Legend — MC ratio #008582 solid. Points — MC (3, 2) #10855f circle, P (2, 1) #2961da circle. The ray preserves the output price ratio.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. Technology = Constant MP. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 2 $/j | pⱼ · Offered price (pj) | 1 | 2 |
| 2 | Enter 3 $/k | pₖ · Offered price (pk) | 2 | 3 |

#### Step 1 · [index.html#scenario=WEL-PRICE-001&step=1](../index.html#scenario=WEL-PRICE-001&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of pⱼ · Offered price and type 2. The active graph is competitive-pricing. (7-10), (7-11).

**Calculate.** Unit costs 12/6=2 and 12/4=3. Actual prices (2,2) give value products 6×2 and 4×2. Compare each with 12.

**Read the new values.** MCⱼ = 2 · MCₖ = 3 · pⱼ / pₖ = 1 · MCⱼ / MCₖ = 0.666666667 · Price j = 2 · Price k = 2 · Real wage = 6

**Point and say.** “Set j at unit cost. Its value product now equals the wage.” Axes Price of k ($/unit) × Price of j ($/unit). Limits [left, right, bottom, top] [0.0, 3.9, 0.0, 2.6]. Legend — MC ratio #008582 solid. Points — MC (3, 2) #10855f circle, P (2, 2) #2961da circle. The ray preserves the output price ratio.

**Mechanism.** Revenue per j. At fixed productivity a price rise increases value product. Below cost, a constant-returns activity shuts down. Check two value products at a common factor price.

**Question.** Why is marginal cost r divided by MP? An extra unit of output requires 1/MP additional input. Differentiate q=f(X) on a regular increasing branch. Then d(rX)/dq=r/f′(X). At an interior profit maximum pMP=r, so p=MC. Fixed overhead vanishes from the derivative.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-PRICE-001-step-01.png.

#### Step 2 · [index.html#scenario=WEL-PRICE-001&step=2](../index.html#scenario=WEL-PRICE-001&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of pₖ · Offered price and type 3. The active graph is competitive-pricing. (7-10), (7-11).

**Calculate.** Unit costs 12/6=2 and 12/4=3. Actual prices (2,3) give value products 6×2 and 4×3. Compare each with 12.

**Read the new values.** MCⱼ = 2 · MCₖ = 3 · pⱼ / pₖ = 0.666666667 · MCⱼ / MCₖ = 0.666666667 · Price j = 2 · Price k = 3 · Real wage = 6

**Point and say.** “The price point reaches MC. Both factor conditions hold.” Axes Price of k ($/unit) × Price of j ($/unit). Limits [left, right, bottom, top] [0.0, 3.9, 0.0, 2.6]. Legend — MC ratio #008582 solid. Points — MC (3, 2) #10855f circle, P (3, 2) #2961da circle. The ray preserves the output price ratio.

**Mechanism.** Revenue per k. At fixed MP a higher price raises the return per input. Lower prices reduce that return. Check two value products at a common factor price.

**Question.** Why is marginal cost r divided by MP? An extra unit of output requires 1/MP additional input. Differentiate q=f(X) on a regular increasing branch. Then d(rX)/dq=r/f′(X). At an interior profit maximum pMP=r, so p=MC. Fixed overhead vanishes from the derivative.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-PRICE-001-step-02.png.

### Final Numerical Results

MCⱼ = 2 · MCₖ = 3 · pⱼ / pₖ = 0.666666667 · MCⱼ / MCₖ = 0.666666667 · Price j = 2 · Price k = 3 · Real wage = 6

### Final Economic Conclusion

At constant returns equality makes scale indeterminate. Clearing would select output.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check pⱼ · Offered price (pj) = 1.

### Transition to the Next Topic

Show why one output ratio cannot identify absolute marginal cost pricing.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-PRICE-001-step-00.png through WEL-PRICE-001-step-02.png.

## WEL-PRICE-002

### Title

Proportional pricing distortion

### Academic Objective

Show why one output ratio cannot identify absolute marginal cost pricing.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 207 · Teaching calibration

### Relevant Equation Numbers

(7-12), (7-13), (7-14)

### Suggested Presenter

3

### Suggested Presentation Position

21

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

proportional-pricing · Relative prices and costs

### Exact Application Navigation Path

Scenario library → WEL-PRICE-002 · Proportional pricing distortion · P3. Underlying model — Welfare economics → 7-13

### Direct Scenario URL

[index.html#scenario=WEL-PRICE-002&step=0](../index.html#scenario=WEL-PRICE-002&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

Plot (pₖ,pⱼ) and (r/MPₖ,r/MPⱼ). The ray through zero has slope MPₖ/MPⱼ. Either point can coincide. A common κ keeps the slope while scaling both coordinates. Strictly positive marginal costs and prices. Separate distortions need not cancel. The text treats k ≠ 1. Include k = 1 as the competitive benchmark. Hold the nominal factor price fixed. Variable hours and interior choice. Exact one-hour arithmetic assumes constant rates and feasible compensation. Fixed labor supply removes this margin.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| r | r · Factor price | r | 12 | $/h |
| mp | MPⱼ · Productivity | MPⱼ | 6 | j/h |
| mpb | MPₖ · Productivity | MPₖ | 4 | k/h |
| k | κ · Common multiplier | κ | 1 | × |

### Initial Calculated Results

MCⱼ = 2 · MCₖ = 3 · pⱼ / pₖ = 0.666666667 · MCⱼ / MCₖ = 0.666666667 · Price j = 2 · Price k = 3 · Real wage = 6

Unit costs 12/6=2 and 12/4=3. Actual prices (2,3) give value products 6×2 and 4×3. Compare each with 12.

### Initial Graph Appearance

Axes Price of k ($/unit) × Price of j ($/unit). Limits [left, right, bottom, top] [0.0, 3.9, 0.0, 2.6]. Legend — MC ratio #008582 solid. Points — MC (3, 2) #10855f circle, P (3, 2) #2961da circle. The ray preserves the output price ratio.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 2 × | κ · Common multiplier (k) | 1 | 2 |
| 2 | Enter 3 × | κ · Common multiplier (k) | 2 | 3 |

#### Step 1 · [index.html#scenario=WEL-PRICE-002&step=1](../index.html#scenario=WEL-PRICE-002&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of κ · Common multiplier and type 2. The active graph is proportional-pricing. (7-12), (7-13), (7-14).

**Calculate.** Unit costs 12/6=2 and 12/4=3. Actual prices (4,6) give value products 6×4 and 4×6. Compare each with 12.

**Read the new values.** MCⱼ = 2 · MCₖ = 3 · pⱼ / pₖ = 0.666666667 · MCⱼ / MCₖ = 0.666666667 · Price j = 4 · Price k = 6 · Real wage = 3

**Point and say.** “Move P out along the cost ray. The relative price is unchanged.” Axes Price of k ($/unit) × Price of j ($/unit). Limits [left, right, bottom, top] [0.0, 7.8, 0.0, 5.2]. Legend — MC ratio #008582 solid. Points — MC (3, 2) #10855f circle, P (6, 4) #2961da circle. The ray preserves the output price ratio.

**Mechanism.** Common multiplier κ on marginal costs. Higher κ moves both output prices up the ray and reduces r/p. Lower κ does the reverse. The j/k price ratio cancels κ. Show why one output ratio cannot identify absolute marginal cost pricing.

**Question.** Can correct relative output prices mask a distortion? A common positive multiplier cancels from their ratio. It survives in each comparison with the wage when the wage is fixed. With purely fixed supplies and no relevant outside margin, that particular distortion may be absent.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-PRICE-002-step-01.png.

#### Step 2 · [index.html#scenario=WEL-PRICE-002&step=2](../index.html#scenario=WEL-PRICE-002&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of κ · Common multiplier and type 3. The active graph is proportional-pricing. (7-12), (7-13), (7-14).

**Calculate.** Unit costs 12/6=2 and 12/4=3. Actual prices (6,9) give value products 6×6 and 4×9. Compare each with 12.

**Read the new values.** MCⱼ = 2 · MCₖ = 3 · pⱼ / pₖ = 0.666666667 · MCⱼ / MCₖ = 0.666666667 · Price j = 6 · Price k = 9 · Real wage = 2

**Point and say.** “Triple both prices. Compare the unchanged ratio with the lower real wage.” Axes Price of k ($/unit) × Price of j ($/unit). Limits [left, right, bottom, top] [0.0, 11.7, 0.0, 7.8]. Legend — MC ratio #008582 solid. Points — MC (3, 2) #10855f circle, P (9, 6) #2961da circle. The ray preserves the output price ratio.

**Mechanism.** Common multiplier κ on marginal costs. Higher κ moves both output prices up the ray and reduces r/p. Lower κ does the reverse. The j/k price ratio cancels κ. Show why one output ratio cannot identify absolute marginal cost pricing.

**Question.** Can correct relative output prices mask a distortion? A common positive multiplier cancels from their ratio. It survives in each comparison with the wage when the wage is fixed. With purely fixed supplies and no relevant outside margin, that particular distortion may be absent.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-PRICE-002-step-02.png.

### Final Numerical Results

MCⱼ = 2 · MCₖ = 3 · pⱼ / pₖ = 0.666666667 · MCⱼ / MCₖ = 0.666666667 · Price j = 6 · Price k = 9 · Real wage = 2

### Final Economic Conclusion

The multiplier cancels between outputs but survives relative to a retained factor.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check κ · Common multiplier (k) = 1.

### Transition to the Next Topic

Compute optimal hours under a time endowment.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-PRICE-002-step-00.png through WEL-PRICE-002-step-02.png.

## WEL-LABOR-001

### Title

Labor–leisure choice

### Academic Objective

Compute optimal hours under a time endowment.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 203 · 2-5 pp.23–24

### Relevant Equation Numbers

(7-1), (7-2)

### Suggested Presenter

3

### Suggested Presentation Position

22

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

work-choice · Work and consumption

### Exact Application Navigation Path

Scenario library → WEL-LABOR-001 · Labor–leisure choice · P3. Underlying model — Consumer theory → Work & leisure

### Direct Scenario URL

[index.html#scenario=WEL-LABOR-001&step=0](../index.html#scenario=WEL-LABOR-001&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

C=(w(T−L)+V)/p. Endpoints are (0,(wT+V)/p) and (T,V/p). For half powers choose L=min(T,(wT+V)/(2w)). Static, independent preferences. Scales may differ across people. Interior differentiable optimum, positive prices and MUₖ, sufficient curvature. At corners use one-sided conditions.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| time | T · Total time | T | 24 | h |
| wage | w · Wage | w | 4 | $/h |
| other | V · Non-labor income | V | 24 | $ |
| pc | p · Consumption price | p | 1 | $/unit |
| hourtype | Preferences | hourtype | 0 | option |
| houra | α · First weight | α | 0.5 | ratio |
| hourb | β · Second weight | β | 0.5 | ratio |
| hourA | A · Scale | A | 1 | × |

### Initial Calculated Results

Leisure = 15 · Hours = 9 · Consumption = 60 · Real wage = 4

L=(24×4+24)/(2×4)=15. Work=24−L. Consumption=4×9+24.

### Initial Graph Appearance

Axes Leisure (h) × Consumption (units). Limits [left, right, bottom, top] [0.0, 24.0, 0.0, 132.0]. Legend — Time budget #758398 solid, Utility #2961da solid. Points — L (15, 60) #2961da circle.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. Preferences = Cobb–Douglas. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 6 $/h | w · Wage (wage) | 4 | 6 |
| 2 | Enter 0 $ | V · Non-labor income (other) | 24 | 0 |

#### Step 1 · [index.html#scenario=WEL-LABOR-001&step=1](../index.html#scenario=WEL-LABOR-001&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of w · Wage and type 6. The active graph is work-choice. (7-1), (7-2).

**Calculate.** L=(24×6+24)/(2×6)=14. Work=24−L. Consumption=6×10+24.

**Read the new values.** Leisure = 14 · Hours = 10 · Consumption = 84 · Real wage = 6

**Point and say.** “The line pivots about full leisure. At this calibration hours rise.” Axes Leisure (h) × Consumption (units). Limits [left, right, bottom, top] [0.0, 24.0, 0.0, 184.8]. Legend — Time budget #758398 solid, Utility #2961da solid. Points — L (14, 84) #2961da circle.

**Mechanism.** Earnings per paid hour and the opportunity cost of leisure. A higher wage steepens the budget, a lower one flattens it. Income and substitution effects can oppose each other. Compute optimal hours under a time endowment.

**Question.** Must labor supply rise with wages? Income and substitution effects can oppose each other. The opportunity cost of leisure rises, but the household also owns a more valuable time endowment. For equal half powers and V=0, leisure equals T/2 at every positive wage.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-LABOR-001-step-01.png.

#### Step 2 · [index.html#scenario=WEL-LABOR-001&step=2](../index.html#scenario=WEL-LABOR-001&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of V · Non-labor income and type 0. The active graph is work-choice. (7-1), (7-2).

**Calculate.** L=(24×6+0)/(2×6)=12. Work=24−L. Consumption=6×12+0.

**Read the new values.** Leisure = 12 · Hours = 12 · Consumption = 72 · Real wage = 6

**Point and say.** “Lower the intercept. With no other income these equal weights imply half the time in work.” Axes Leisure (h) × Consumption (units). Limits [left, right, bottom, top] [0.0, 24.0, 0.0, 158.4]. Legend — Time budget #758398 solid, Utility #2961da solid. Points — L (12, 72) #2961da circle.

**Mechanism.** Income independent of hours. Each extra dollar raises affordable consumption by 1/p at every leisure level. A reduction shifts it down. Compute optimal hours under a time endowment.

**Question.** Must labor supply rise with wages? Income and substitution effects can oppose each other. The opportunity cost of leisure rises, but the household also owns a more valuable time endowment. For equal half powers and V=0, leisure equals T/2 at every positive wage.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-LABOR-001-step-02.png.

### Final Numerical Results

Leisure = 12 · Hours = 12 · Consumption = 72 · Real wage = 6

### Final Economic Conclusion

The wage changes both opportunity cost and full income. Its labor supply effect is conditional.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check w · Wage (wage) = 4.

### Transition to the Next Topic

Quantify the retained-factor distortion.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-LABOR-001-step-00.png through WEL-LABOR-001-step-02.png.

## WEL-LABOR-002

### Title

One additional hour · page 207

### Academic Objective

Quantify the retained-factor distortion.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 207 · Teaching calibration

### Relevant Equation Numbers

(7-13), (7-14)

### Suggested Presenter

3

### Suggested Presentation Position

23

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

labor-wedge · Labor–leisure wedge

### Exact Application Navigation Path

Scenario library → WEL-LABOR-002 · One additional hour · page 207 · P3. Underlying model — Pareto efficiency → Labor & leisure

### Direct Scenario URL

[index.html#scenario=WEL-LABOR-002&step=0](../index.html#scenario=WEL-LABOR-002&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

Through A=(L,c), c=(r(T−L)+V)/p, draw y=c+(L−x)r/p and y=c+(L−x)MP. At L−1 mark B and the vertical wedge. This is a local technology anchored at A. The text treats k ≠ 1. Include k = 1 as the competitive benchmark. Hold the nominal factor price fixed. Variable hours and interior choice. Exact one-hour arithmetic assumes constant rates and feasible compensation. Fixed labor supply removes this margin.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| r | r · Factor price | r | 12 | $/h |
| mp | MPⱼ · Productivity | MPⱼ | 6 | j/h |
| k | κ · Common multiplier | κ | 1 | × |
| T | T · Available time | T | 16 | h |
| leisure | L · Leisure | L | 8 | h |
| V | V · Other income | V | 8 | $ |

### Initial Calculated Results

Hours worked = 8 · Consumption = 52 · Real wage = 6 · Surplus / h = 0

p=1×12/6. r/p=6/1=6. Gap=6−6=0.

### Initial Graph Appearance

Axes Leisure L (h) × Consumption (units). Limits [left, right, bottom, top] [0.0, 16.0, 0.0, 101.0]. Legend — Budget and compensation #2961da solid, Technology through A #008582 dash 7 4, Wedge #cc434f solid. Points — A (8, 52) #2961da circle, B (7, 58) #008582 circle. One additional hour · local technology anchored at A

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 2 × | κ · Common multiplier (k) | 1 | 2 |
| 2 | Enter 3 × | κ · Common multiplier (k) | 2 | 3 |

#### Step 1 · [index.html#scenario=WEL-LABOR-002&step=1](../index.html#scenario=WEL-LABOR-002&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of κ · Common multiplier and type 2. The active graph is labor-wedge. (7-13), (7-14).

**Calculate.** p=2×12/6. r/p=6/2=3. Gap=6−3=3.

**Read the new values.** Hours worked = 8 · Consumption = 26 · Real wage = 3 · Surplus / h = 3

**Point and say.** “Separate compensation from production at one hour left of A.” Axes Leisure L (h) × Consumption (units). Limits [left, right, bottom, top] [0.0, 16.0, 0.0, 75.0]. Legend — Budget and compensation #2961da solid, Technology through A #008582 dash 7 4, Wedge #cc434f solid. Points — A (8, 26) #2961da circle, B (7, 32) #008582 circle. One additional hour · local technology anchored at A

**Mechanism.** Common multiplier κ on marginal costs. Higher κ moves both output prices up the ray and reduces r/p. Lower κ does the reverse. The j/k price ratio cancels κ. Quantify the retained-factor distortion.

**Question.** Is the four-unit gain a monetary profit? It is a physical surplus after compensation. In one hour technology supplies six units. A constant compensation rate of two makes the household indifferent. Four units remain to distribute if the conversion and transfer are feasible.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-LABOR-002-step-01.png.

#### Step 2 · [index.html#scenario=WEL-LABOR-002&step=2](../index.html#scenario=WEL-LABOR-002&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of κ · Common multiplier and type 3. The active graph is labor-wedge. (7-13), (7-14).

**Calculate.** p=3×12/6. r/p=6/3=2. Gap=6−2=4.

**Read the new values.** Hours worked = 8 · Consumption = 17.3333333 · Real wage = 2 · Surplus / h = 4

**Point and say.** “The real wage falls to two. Read the red four-unit segment.” Axes Leisure L (h) × Consumption (units). Limits [left, right, bottom, top] [0.0, 16.0, 0.0, 66.3333333]. Legend — Budget and compensation #2961da solid, Technology through A #008582 dash 7 4, Wedge #cc434f solid. Points — A (8, 17.3333333) #2961da circle, B (7, 23.3333333) #008582 circle. One additional hour · local technology anchored at A

**Mechanism.** Common multiplier κ on marginal costs. Higher κ moves both output prices up the ray and reduces r/p. Lower κ does the reverse. The j/k price ratio cancels κ. Quantify the retained-factor distortion.

**Question.** Is the four-unit gain a monetary profit? It is a physical surplus after compensation. In one hour technology supplies six units. A constant compensation rate of two makes the household indifferent. Four units remain to distribute if the conversion and transfer are feasible.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-LABOR-002-step-02.png.

### Final Numerical Results

Hours worked = 8 · Consumption = 17.3333333 · Real wage = 2 · Surplus / h = 4

### Final Economic Conclusion

One hour produces six while two units restore utility, leaving four.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check κ · Common multiplier (k) = 1.

### Transition to the Next Topic

Reject stationarity as a sufficient test.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-LABOR-002-step-00.png through WEL-LABOR-002-step-02.png.

## WEL-LIMIT-001

### Title

Failure of second-order conditions

### Academic Objective

Reject stationarity as a sufficient test.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 208 · Appendix pp.263–267, 7-1 p.208

### Relevant Equation Numbers

(7-2), (7-7)

### Suggested Presenter

3

### Suggested Presentation Position

24

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

stationary-points · Stationary points and boundaries

### Exact Application Navigation Path

Scenario library → WEL-LIMIT-001 · Failure of second-order conditions · P3. Underlying model — Mathematics → One variable

### Direct Scenario URL

[index.html#scenario=WEL-LIMIT-001&step=0](../index.html#scenario=WEL-LIMIT-001&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

Default f(x)=a(x−b)². Tangent at x₀ is f(x₀)+2a(x₀−b)(x−x₀). Compare stationary points with both endpoints on [0.1,6]. Interior differentiable optimum, positive prices and MUₖ, sufficient curvature. At corners use one-sided conditions. Regular smooth interior profit maximum at common positive prices. Check existence and curvature.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| function | Function | function | 1 | option |
| slope | a · Coefficient | a | -1 | × |
| bend | b · Shape | b | 3 | × |
| arg | x · Evaluation | x | 3 | units |

### Initial Calculated Results

f(x) = 0 · First derivative = 0 · Second derivative = -2

At 3, f=-1×(3−3)²=0, f′=0 and f″=2×(-1).

### Initial Graph Appearance

Axes x (units) × f(x). Limits [left, right, bottom, top] [0.1, 6.0, -10.35, 1.35]. Legend — a(x−b)² #2961da solid, Tangent #d96a27 dash 6 4. Points — x (3, 0) #2961da circle. Domain [0.1, 6] · extrema estimated using 901 samples plus b.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. Function = Quadratic. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 0 × | a · Coefficient (slope) | -1 | 0 |
| 2 | Enter 1 × | a · Coefficient (slope) | 0 | 1 |

#### Step 1 · [index.html#scenario=WEL-LIMIT-001&step=1](../index.html#scenario=WEL-LIMIT-001&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of a · Coefficient and type 0. The active graph is stationary-points. (7-2), (7-7).

**Calculate.** At 3, f=0×(3−3)²=0, f′=0 and f″=2×(0).

**Read the new values.** f(x) = 0 · First derivative = 0 · Second derivative = 0

**Point and say.** “Flatten the quadratic completely. Every feasible point ties.” Axes x (units) × f(x). Limits [left, right, bottom, top] [0.1, 6.0, -0.5, 0.5]. Legend — a(x−b)² #2961da solid, Tangent #d96a27 dash 6 4. Points — x (3, 0) #2961da circle. Domain [0.1, 6] · extrema estimated using 901 samples plus b.

**Mechanism.** Coefficient in the displayed function. For a(x−b)² a positive sign gives a minimum, a negative sign a maximum and zero a tie over the domain. Reject stationarity as a sufficient test.

**Question.** What fails at a stationary minimum? The curvature condition for maximization. For f=(x−3)² the derivative vanishes at 3 and the second derivative is positive. Both endpoints yield larger values. The first-order equation alone does not distinguish this from −(x−3)².

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-LIMIT-001-step-01.png.

#### Step 2 · [index.html#scenario=WEL-LIMIT-001&step=2](../index.html#scenario=WEL-LIMIT-001&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of a · Coefficient and type 1. The active graph is stationary-points. (7-2), (7-7).

**Calculate.** At 3, f=1×(3−3)²=0, f′=0 and f″=2×(1).

**Read the new values.** f(x) = 0 · First derivative = 0 · Second derivative = 2

**Point and say.** “Reverse curvature. The old maximum becomes a minimum.” Axes x (units) × f(x). Limits [left, right, bottom, top] [0.1, 6.0, -1.35, 10.35]. Legend — a(x−b)² #2961da solid, Tangent #d96a27 dash 6 4. Points — x (3, 0) #2961da circle. Domain [0.1, 6] · extrema estimated using 901 samples plus b.

**Mechanism.** Coefficient in the displayed function. For a(x−b)² a positive sign gives a minimum, a negative sign a maximum and zero a tie over the domain. Reject stationarity as a sufficient test.

**Question.** What fails at a stationary minimum? The curvature condition for maximization. For f=(x−3)² the derivative vanishes at 3 and the second derivative is positive. Both endpoints yield larger values. The first-order equation alone does not distinguish this from −(x−3)².

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-LIMIT-001-step-02.png.

### Final Numerical Results

f(x) = 0 · First derivative = 0 · Second derivative = 2

### Final Economic Conclusion

A zero derivative alone cannot distinguish a maximum from a minimum.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check a · Coefficient (slope) = -1.

### Transition to the Next Topic

Compare utility per dollar at both endpoints.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-LIMIT-001-step-00.png through WEL-LIMIT-001-step-02.png.

## WEL-LIMIT-002

### Title

Corner solutions

### Academic Objective

Compare utility per dollar at both endpoints.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 208 · 2-2 p.13, 7-1 p.203

### Relevant Equation Numbers

(7-2)

### Suggested Presenter

3

### Suggested Presentation Position

25

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

utility-maximization · Utility maximization

### Exact Application Navigation Path

Scenario library → WEL-LIMIT-002 · Corner solutions · P3. Underlying model — Consumer theory → Consumer choice

### Direct Scenario URL

[index.html#scenario=WEL-LIMIT-002&step=0](../index.html#scenario=WEL-LIMIT-002&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

Draw $p_x x+p_y y=I$ between $(I/p_x,0)$ and $(0,I/p_y)$. Shade the budget triangle. For $U=Ax^a y^b$ plot $y=(U/Ax^a)^{1/b}$ where the denominator is $A$ times $x^a$. At the interior optimum $x=aI/((a+b)p_x),y=bI/((a+b)p_y)$. For substitutes compare $a/p_x$ with $b/p_y$. Equality gives a segment of solutions. Interior differentiable optimum, positive prices and MUₖ, sufficient curvature. At corners use one-sided conditions.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| ctype | Preferences | ctype | 2 | option |
| ca | α · First weight | α | 1 | ratio |
| cb | β · Second weight | β | 1 | ratio |
| cA | A · Scale | A | 1 | × |
| I | I · Income | I | 120 | $ |
| px | pₓ · Price | pₓ | 4 | $/X |
| py | pᵧ · Price | pᵧ | 2 | $/Y |
| dpath | Demand diagram | dpath | 0 | option |
| px2 | New price of X | pₓ′ | 6 | $/X |
| angle | θ · Rotation | θ | 35 | ° |
| tilt | φ · Elevation | φ | 32 | ° |

### Initial Calculated Results

Optimal x = 0 · Optimal y = 60 · Utility = 60 · MRS = 1

Returns per dollar are 1/4 and 1/2. Spending 120 on the better return gives the displayed solution. An equal split is just one possible tie selection.

### Initial Graph Appearance

Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 33.6, 0.0, 67.2]. Legend — Budget set #2961da fill, Budget #758398 solid, Other utility levels #758398 dash 3 5, I · utility #2961da solid. Points — I (0, 60) #2961da circle. Drag I to change income.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. Preferences = Perfect substitutes. Demand diagram = Individual demand. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 2 $/X | pₓ · Price (px) | 4 | 2 |
| 2 | Enter 1 $/X | pₓ · Price (px) | 2 | 1 |

#### Step 1 · [index.html#scenario=WEL-LIMIT-002&step=1](../index.html#scenario=WEL-LIMIT-002&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of pₓ · Price and type 2. The active graph is utility-maximization. (7-2).

**Calculate.** Returns per dollar are 1/2 and 1/2. Spending 120 on the better return gives the displayed solution. An equal split is just one possible tie selection.

**Read the new values.** Optimal x = 30 · Optimal y = 30 · Utility = 60 · MRS = 1

**Point and say.** “The linear contour coincides with the budget. All budget points tie.” Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 67.2, 0.0, 67.2]. Legend — Budget set #2961da fill, Budget #758398 solid, Other utility levels #758398 dash 3 5, I · utility #2961da solid. Points — I (30, 30) #2961da circle. Drag I to change income.

**Mechanism.** Money per X. The intercept I/pₓ falls as pₓ rises and rises when pₓ falls. The budget rotates about I/pᵧ. Demand also depends on preferences. Compare utility per dollar at both endpoints.

**Question.** What replaces tangency for substitutes? Compare marginal value per dollar and use one-sided inequalities. If a/pₓ exceeds b/pᵧ all spending goes to X. The excluded good would lower utility per reallocated dollar. At equality the complete budget edge is optimal.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-LIMIT-002-step-01.png.

#### Step 2 · [index.html#scenario=WEL-LIMIT-002&step=2](../index.html#scenario=WEL-LIMIT-002&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of pₓ · Price and type 1. The active graph is utility-maximization. (7-2).

**Calculate.** Returns per dollar are 1/1 and 1/2. Spending 120 on the better return gives the displayed solution. An equal split is just one possible tie selection.

**Read the new values.** Optimal x = 120 · Optimal y = 0 · Utility = 120 · MRS = 1

**Point and say.** “The best bundle switches to the horizontal intercept.” Axes Good X (units) × Good Y (units). Limits [left, right, bottom, top] [0.0, 134.4, 0.0, 67.2]. Legend — Budget set #2961da fill, Budget #758398 solid, Other utility levels #758398 dash 3 5, I · utility #2961da solid. Points — I (120, 0) #2961da circle. Drag I to change income.

**Mechanism.** Money per X. The intercept I/pₓ falls as pₓ rises and rises when pₓ falls. The budget rotates about I/pᵧ. Demand also depends on preferences. Compare utility per dollar at both endpoints.

**Question.** What replaces tangency for substitutes? Compare marginal value per dollar and use one-sided inequalities. If a/pₓ exceeds b/pᵧ all spending goes to X. The excluded good would lower utility per reallocated dollar. At equality the complete budget edge is optimal.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-LIMIT-002-step-02.png.

### Final Numerical Results

Optimal x = 120 · Optimal y = 0 · Utility = 120 · MRS = 1

### Final Economic Conclusion

At a strict corner the unused good has lower marginal utility per dollar.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check pₓ · Price (px) = 4.

### Transition to the Next Topic

Contrast resource exhaustion and distributive judgments.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-LIMIT-002-step-00.png through WEL-LIMIT-002-step-02.png.

## WEL-LIMIT-003

### Title

Efficiency versus equity

### Academic Objective

Contrast resource exhaustion and distributive judgments.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 208 · Teaching calibration

### Relevant Equation Numbers

(7-5)

### Suggested Presenter

3

### Suggested Presentation Position

26

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

utility-frontier · Utility possibility frontier

### Exact Application Navigation Path

Scenario library → WEL-LIMIT-003 · Efficiency versus equity · P3. Underlying model — Pareto efficiency → Efficiency & equity

### Direct Scenario URL

[index.html#scenario=WEL-LIMIT-003&step=0](../index.html#scenario=WEL-LIMIT-003&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

The line U₂=100−U₁ lies between (0,100) and (100,0). D=(share,100−share−waste). Identity utilities are a teaching normalization. Ethical weights are additional assumptions. Positive marginal utilities and regularity. Global efficiency requires ruling out feasible improvements. Kinks need a direct test.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| share | I · Resource allocation | I | 50 | units |
| waste | Unused resources | W | 0 | units |
| ethic | θ · Ethical weight | θ | 0.5 | ratio |

### Initial Calculated Results

I = 50 · II = 50 · Minimum = 50 · Weighted index = 50

II=100−50−0=50. Weighted index=0.5×50+0.5×50=50.

### Initial Graph Appearance

Axes I · utility index × II · utility index. Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Efficient allocations #c18b16 solid. Points — D (50, 50) #2961da circle.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 90 units | I · Resource allocation (share) | 50 | 90 |
| 2 | Enter 99 units | I · Resource allocation (share) | 90 | 99 |

#### Step 1 · [index.html#scenario=WEL-LIMIT-003&step=1](../index.html#scenario=WEL-LIMIT-003&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of I · Resource allocation and type 90. The active graph is utility-frontier. (7-5).

**Calculate.** II=100−90−0=10. Weighted index=0.5×90+0.5×10=50.

**Read the new values.** I = 90 · II = 10 · Minimum = 10 · Weighted index = 50

**Point and say.** “Move along the frontier while reducing II’s level.” Axes I · utility index × II · utility index. Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Efficient allocations #c18b16 solid. Points — D (90, 10) #2961da circle.

**Mechanism.** Units going to I. At fixed waste the residual for II falls one-for-one as this rises. Moving back transfers units to II. Contrast resource exhaustion and distributive judgments.

**Question.** Why not maximize the minimum automatically? Maximin is an extra social criterion. It targets the worst normalized level, so the 50/50 point wins under the identity normalization. The Pareto criterion alone rules out no fully allocated split here.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-LIMIT-003-step-01.png.

#### Step 2 · [index.html#scenario=WEL-LIMIT-003&step=2](../index.html#scenario=WEL-LIMIT-003&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of I · Resource allocation and type 99. The active graph is utility-frontier. (7-5).

**Calculate.** II=100−99−0=1. Weighted index=0.5×99+0.5×1=50.

**Read the new values.** I = 99 · II = 1 · Minimum = 1 · Weighted index = 50

**Point and say.** “Near the corner the minimum falls to one. The total stays fixed.” Axes I · utility index × II · utility index. Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Efficient allocations #c18b16 solid. Points — D (99, 1) #2961da circle.

**Mechanism.** Units going to I. At fixed waste the residual for II falls one-for-one as this rises. Moving back transfers units to II. Contrast resource exhaustion and distributive judgments.

**Question.** Why not maximize the minimum automatically? Maximin is an extra social criterion. It targets the worst normalized level, so the 50/50 point wins under the identity normalization. The Pareto criterion alone rules out no fully allocated split here.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-LIMIT-003-step-02.png.

### Final Numerical Results

I = 99 · II = 1 · Minimum = 1 · Weighted index = 50

### Final Economic Conclusion

A lower minimum does not imply Pareto inefficiency.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check I · Resource allocation (share) = 50.

### Transition to the Next Topic

Show that no split on the frontier dominates another.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-LIMIT-003-step-00.png through WEL-LIMIT-003-step-02.png.

## WEL-LIMIT-004

### Title

Multiple Pareto-efficient allocations

### Academic Objective

Show that no split on the frontier dominates another.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 208 · Teaching calibration

### Relevant Equation Numbers

(7-5)

### Suggested Presenter

3

### Suggested Presentation Position

27

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

utility-frontier · Utility possibility frontier

### Exact Application Navigation Path

Scenario library → WEL-LIMIT-004 · Multiple Pareto-efficient allocations · P3. Underlying model — Pareto efficiency → Efficiency & equity

### Direct Scenario URL

[index.html#scenario=WEL-LIMIT-004&step=0](../index.html#scenario=WEL-LIMIT-004&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

The line U₂=100−U₁ lies between (0,100) and (100,0). D=(share,100−share−waste). Identity utilities are a teaching normalization. Ethical weights are additional assumptions. Positive marginal utilities and regularity. Global efficiency requires ruling out feasible improvements. Kinks need a direct test.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| share | I · Resource allocation | I | 99 | units |
| waste | Unused resources | W | 0 | units |
| ethic | θ · Ethical weight | θ | 0.5 | ratio |

### Initial Calculated Results

I = 99 · II = 1 · Minimum = 1 · Weighted index = 50

II=100−99−0=1. Weighted index=0.5×99+0.5×1=50.

### Initial Graph Appearance

Axes I · utility index × II · utility index. Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Efficient allocations #c18b16 solid. Points — D (99, 1) #2961da circle.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 100 units | I · Resource allocation (share) | 99 | 100 |
| 2 | Enter 50 units | I · Resource allocation (share) | 100 | 50 |

#### Step 1 · [index.html#scenario=WEL-LIMIT-004&step=1](../index.html#scenario=WEL-LIMIT-004&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of I · Resource allocation and type 100. The active graph is utility-frontier. (7-5).

**Calculate.** II=100−100−0=0. Weighted index=0.5×100+0.5×0=50.

**Read the new values.** I = 100 · II = 0 · Minimum = 0 · Weighted index = 50

**Point and say.** “Reach the extreme endpoint with zero for II.” Axes I · utility index × II · utility index. Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Efficient allocations #c18b16 solid. Points — D (100, 0) #2961da circle.

**Mechanism.** Units going to I. At fixed waste the residual for II falls one-for-one as this rises. Moving back transfers units to II. Show that no split on the frontier dominates another.

**Question.** Can an endpoint with zero consumption be efficient? Yes under the stipulated fixed-stock preferences. If each person strictly prefers more of the sole good, helping the zero-holder requires removing some from the other. This argument need not extend to an index flat at the boundary of a multi-good economy.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-LIMIT-004-step-01.png.

#### Step 2 · [index.html#scenario=WEL-LIMIT-004&step=2](../index.html#scenario=WEL-LIMIT-004&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of I · Resource allocation and type 50. The active graph is utility-frontier. (7-5).

**Calculate.** II=100−50−0=50. Weighted index=0.5×50+0.5×50=50.

**Read the new values.** I = 50 · II = 50 · Minimum = 50 · Weighted index = 50

**Point and say.** “Return to equality. Compare the losses and gains across people.” Axes I · utility index × II · utility index. Limits [left, right, bottom, top] [0.0, 100.0, 0.0, 100.0]. Legend — Efficient allocations #c18b16 solid. Points — D (50, 50) #2961da circle.

**Mechanism.** Units going to I. At fixed waste the residual for II falls one-for-one as this rises. Moving back transfers units to II. Show that no split on the frontier dominates another.

**Question.** Can an endpoint with zero consumption be efficient? Yes under the stipulated fixed-stock preferences. If each person strictly prefers more of the sole good, helping the zero-holder requires removing some from the other. This argument need not extend to an index flat at the boundary of a multi-good economy.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-LIMIT-004-step-02.png.

### Final Numerical Results

I = 50 · II = 50 · Minimum = 50 · Weighted index = 50

### Final Economic Conclusion

Strictly increasing individual rankings make every fully allocated split efficient.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check I · Resource allocation (share) = 99.

### Transition to the Next Topic

Check consumption, production and mix separately.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-LIMIT-004-step-00.png through WEL-LIMIT-004-step-02.png.

## WEL-SUMMARY-001

### Title

Three efficiency conditions

### Academic Objective

Check consumption, production and mix separately.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 206 · Teaching calibration

### Relevant Equation Numbers

(7-5), (7-9), (7-11)

### Suggested Presenter

3

### Suggested Presentation Position

28

### Estimated Duration

75 seconds including explanation

### Relevant Graph IDs

three-margins · Three efficiency margins

### Exact Application Navigation Path

Scenario library → WEL-SUMMARY-001 · Three efficiency conditions · P3. Underlying model — Pareto efficiency → Three margins

### Direct Scenario URL

[index.html#scenario=WEL-SUMMARY-001&step=0](../index.html#scenario=WEL-SUMMARY-001&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

Bars at 1,2,3 show |d|/(1+|d|). Raw gaps are 50/x−50/(100−x), the same expression for L, and 0.5−RCS. These are separate examples. Positive marginal utilities and regularity. Global efficiency requires ruling out feasible improvements. Kinks need a direct test. Smooth interior, positive products and suitable curvature. The printed second ratio uses firm I’s coordinates. Shared factor price, clearing markets, no unpriced spillovers. Other feasibility and optimality tests still apply.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| sx | x₁ · Household I | x₁ | 25 | units |
| sl | L₁ · Firm I | L₁ | 75 | h |
| sm | RCS · Product choice | RCS | 0.25 | k/j |

### Initial Calculated Results

Consumption gap = 1.33333333 · Production gap = -1.33333333 · Mix gap = 0.25

Rates differ by 50/25−50/75 and 50/75−50/25. Mix difference is 0.5−0.25.

### Initial Graph Appearance

Axes Margin (1, 2, 3) × Normalized absolute gap. Limits [left, right, bottom, top] [0.0, 4.0, 0.0, 1.15]. Legend — Consumption #2961da solid, Production #008582 solid, Mix #d96a27 solid. Points — 1 (1, 0.571428571) #758398 circle, 2 (2, 0.571428571) #758398 circle, 3 (3, 0.2) #758398 circle. Separate examples · bar height |d|/(1+|d|)

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 50 units | x₁ · Household I (sx) | 25 | 50 |
| 2 | Enter 50 h | L₁ · Firm I (sl) | 75 | 50 |
| 3 | Enter 0.5 k/j | RCS · Product choice (sm) | 0.25 | 0.5 |

#### Step 1 · [index.html#scenario=WEL-SUMMARY-001&step=1](../index.html#scenario=WEL-SUMMARY-001&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of x₁ · Household I and type 50. The active graph is three-margins. (7-5), (7-9), (7-11).

**Calculate.** Rates differ by 50/50−50/50 and 50/75−50/25. Mix difference is 0.5−0.25.

**Read the new values.** Consumption gap = 0 · Production gap = -1.33333333 · Mix gap = 0.25

**Point and say.** “Align household rates. Production and mix gaps remain.” Axes Margin (1, 2, 3) × Normalized absolute gap. Limits [left, right, bottom, top] [0.0, 4.0, 0.0, 1.15]. Legend — Consumption #2961da solid, Production #008582 solid, Mix #d96a27 solid. Points — 1 (1, 0) #758398 circle, 2 (2, 0.571428571) #758398 circle, 3 (3, 0.2) #758398 circle. Separate examples · bar height |d|/(1+|d|)

**Mechanism.** Good X of household I with 50 of Y. As x rises its MRS falls while II’s rises. The reverse occurs for a decrease. Check consumption, production and mix separately.

**Question.** Does the First Welfare Theorem universally require convexity? No. The expenditure contradiction can work without it. Under local nonsatiation and global price-taking optimization, weak improvements cannot cost less and strict ones cost more. Summing contradicts feasibility and firm profit maximization. Convexity often helps existence or decentralization in the reverse direction.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-SUMMARY-001-step-01.png.

#### Step 2 · [index.html#scenario=WEL-SUMMARY-001&step=2](../index.html#scenario=WEL-SUMMARY-001&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of L₁ · Firm I and type 50. The active graph is three-margins. (7-5), (7-9), (7-11).

**Calculate.** Rates differ by 50/50−50/50 and 50/50−50/50. Mix difference is 0.5−0.25.

**Read the new values.** Consumption gap = 0 · Production gap = 0 · Mix gap = 0.25

**Point and say.** “Align factory rates. The mix gap remains.” Axes Margin (1, 2, 3) × Normalized absolute gap. Limits [left, right, bottom, top] [0.0, 4.0, 0.0, 1.15]. Legend — Consumption #2961da solid, Production #008582 solid, Mix #d96a27 solid. Points — 1 (1, 0) #758398 circle, 2 (2, 0) #758398 circle, 3 (3, 0.2) #758398 circle. Separate examples · bar height |d|/(1+|d|)

**Mechanism.** Labor allocated to I with equal capital. A rise lowers I’s technical rate and raises II’s. Equality occurs at 50. Check consumption, production and mix separately.

**Question.** Does the First Welfare Theorem universally require convexity? No. The expenditure contradiction can work without it. Under local nonsatiation and global price-taking optimization, weak improvements cannot cost less and strict ones cost more. Summing contradicts feasibility and firm profit maximization. Convexity often helps existence or decentralization in the reverse direction.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-SUMMARY-001-step-02.png.

#### Step 3 · [index.html#scenario=WEL-SUMMARY-001&step=3](../index.html#scenario=WEL-SUMMARY-001&step=3)

Click Apply Step once or press → outside the field. For a manual run, select the contents of RCS · Product choice and type 0.5. The active graph is three-margins. (7-5), (7-9), (7-11).

**Calculate.** Rates differ by 50/50−50/50 and 50/50−50/50. Mix difference is 0.5−0.5.

**Read the new values.** Consumption gap = 0 · Production gap = 0 · Mix gap = 0

**Point and say.** “Close the product gap. All three diagnostics are now zero.” Axes Margin (1, 2, 3) × Normalized absolute gap. Limits [left, right, bottom, top] [0.0, 4.0, 0.0, 1.15]. Legend — Consumption #2961da solid, Production #008582 solid, Mix #d96a27 solid. Points — 1 (1, 0) #758398 circle, 2 (2, 0) #758398 circle, 3 (3, 0) #758398 circle. Separate examples · bar height |d|/(1+|d|)

**Mechanism.** Compensation for one j. A higher value reduces the net surplus from conversion at a technology rate of 0.5. Check consumption, production and mix separately.

**Question.** Does the First Welfare Theorem universally require convexity? No. The expenditure contradiction can work without it. Under local nonsatiation and global price-taking optimization, weak improvements cannot cost less and strict ones cost more. Summing contradicts feasibility and firm profit maximization. Convexity often helps existence or decentralization in the reverse direction.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-SUMMARY-001-step-03.png.

### Final Numerical Results

Consumption gap = 0 · Production gap = 0 · Mix gap = 0

### Final Economic Conclusion

These three examples isolate necessary margins. A full theorem also needs joint feasibility and globally optimizing choices.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check x₁ · Household I (sx) = 25.

### Transition to the Next Topic

Return to the distinction between efficiency and a social ranking.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-SUMMARY-001-step-00.png through WEL-SUMMARY-001-step-03.png.

## WEL-MARKET-001

### Title

Competitive market clearing

### Academic Objective

Locate the competitive intersection.

### Textbook Reference

Chapter 4 §4-4 · p. 95 · 4-4 p.95

### Relevant Equation Numbers

(7-10)

### Suggested Presenter

2

### Suggested Presentation Position

29

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

commodity-market · Commodity market

### Exact Application Navigation Path

Scenario library → WEL-MARKET-001 · Competitive market clearing · P2. Underlying model — Market equilibrium → Commodity market

### Direct Scenario URL

[index.html#scenario=WEL-MARKET-001&step=0](../index.html#scenario=WEL-MARKET-001&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

Demand Q=a−bP and supply Q=N(c+dP). E has P=(a−Nc)/(b+Nd). At defaults P=20, Q=60. Shade the two triangles bounded by price and inverse curves. Negative inverse supply prices are included in the area convention. Interior variable input, price taking and positive MP. Fixed constraints can introduce scarcity rents.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| ma | a · Demand intercept | a | 100 | units |
| mb | b · Demand slope | b | 2 | units/$ |
| mc0 | c · Supply intercept | c | 20 | units |
| md | d · Supply slope | d | 2 | units/$ |
| mn | N · Firms | N | 1 | firms |
| mt | P · Trial price | P | 10 | $ |

### Initial Calculated Results

Trial price = 10 · Excess demand = 40 · Price = 20 · Quantity = 60 · CS = 900 · PS = 900

D−S=100−2×10−(20+2×10)=40.

### Initial Graph Appearance

Axes Quantity (units) × Price ($). Limits [left, right, bottom, top] [0.0, 114.0, -10.0, 56.0]. Legend — Consumer surplus #2961da fill, Producer surplus #008582 fill, Demand #2961da solid, Supply #008582 solid, Trial #758398 dash 6 5. Points — E (60, 20) #10855f circle. Drag E to shift intercepts. Surplus includes negative MC when c > 0.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 25 $ | P · Trial price (mt) | 10 | 25 |
| 2 | Enter 20 $ | P · Trial price (mt) | 25 | 20 |

#### Step 1 · [index.html#scenario=WEL-MARKET-001&step=1](../index.html#scenario=WEL-MARKET-001&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of P · Trial price and type 25. The active graph is commodity-market. (7-10).

**Calculate.** D−S=100−2×25−(20+2×25)=-20.

**Read the new values.** Trial price = 25 · Excess demand = -20 · Price = 20 · Quantity = 60 · CS = 900 · PS = 900

**Point and say.** “The trial price now gives excess supply.” Axes Quantity (units) × Price ($). Limits [left, right, bottom, top] [0.0, 114.0, -10.0, 56.0]. Legend — Consumer surplus #2961da fill, Producer surplus #008582 fill, Demand #2961da solid, Supply #008582 solid, Trial #758398 dash 6 5. Points — E (60, 20) #10855f circle. Drag E to shift intercepts. Surplus includes negative MC when c > 0.

**Mechanism.** Price used to evaluate excess demand. Above clearing supply exceeds demand. Below clearing demand exceeds supply. Locate the competitive intersection.

**Question.** Is a nonclearing price mathematically invalid? No. Trial prices indicate excess demand. For D=100−2P and S=20+2P a rise in P reduces D−S by four units per dollar. Its zero is 20. Dynamics require a separate adjustment rule.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-MARKET-001-step-01.png.

#### Step 2 · [index.html#scenario=WEL-MARKET-001&step=2](../index.html#scenario=WEL-MARKET-001&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of P · Trial price and type 20. The active graph is commodity-market. (7-10).

**Calculate.** D−S=100−2×20−(20+2×20)=0.

**Read the new values.** Trial price = 20 · Excess demand = 0 · Price = 20 · Quantity = 60 · CS = 900 · PS = 900

**Point and say.** “The trial line crosses E. Demand and supply both equal 60.” Axes Quantity (units) × Price ($). Limits [left, right, bottom, top] [0.0, 114.0, -10.0, 56.0]. Legend — Consumer surplus #2961da fill, Producer surplus #008582 fill, Demand #2961da solid, Supply #008582 solid, Trial #758398 dash 6 5. Points — E (60, 20) #10855f circle. Drag E to shift intercepts. Surplus includes negative MC when c > 0.

**Mechanism.** Price used to evaluate excess demand. Above clearing supply exceeds demand. Below clearing demand exceeds supply. Locate the competitive intersection.

**Question.** Is a nonclearing price mathematically invalid? No. Trial prices indicate excess demand. For D=100−2P and S=20+2P a rise in P reduces D−S by four units per dollar. Its zero is 20. Dynamics require a separate adjustment rule.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-MARKET-001-step-02.png.

### Final Numerical Results

Trial price = 20 · Excess demand = 0 · Price = 20 · Quantity = 60 · CS = 900 · PS = 900

### Final Economic Conclusion

A trial price can be admissible without clearing.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check P · Trial price (mt) = 10.

### Transition to the Next Topic

Separate sunk cost and marginal incentives.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-MARKET-001-step-00.png through WEL-MARKET-001-step-02.png.

## WEL-COST-001

### Title

Marginal and average cost

### Academic Objective

Separate sunk cost and marginal incentives.

### Textbook Reference

Chapter 7 §7-1 or introduction · p. 207 · 3-2 p.50, 3-3 p.56

### Relevant Equation Numbers

(7-7), (7-10)

### Suggested Presenter

2

### Suggested Presentation Position

30

### Estimated Duration

55 seconds including explanation

### Relevant Graph IDs

cost-schedules · Cost schedules

### Exact Application Navigation Path

Scenario library → WEL-COST-001 · Marginal and average cost · P2. Underlying model — Theory of the firm → Cost & profit

### Direct Scenario URL

[index.html#scenario=WEL-COST-001&step=0](../index.html#scenario=WEL-COST-001&step=0)

### Required Application Mode

Any study mode. Use Presentation before starting for projection. Focus defaults to Parameters.

### Initial Mathematical Model

VC(q)=VC(1)q^(1/(a+b)). TC=VC+FC. Divide TC, VC and FC by q for the averages. MC=VC/((a+b)q). Axis combines levels and per-unit costs. Regular smooth interior profit maximum at common positive prices. Check existence and curvature. Interior variable input, price taking and positive MP. Fixed constraints can introduce scarcity rents.

### Initial Parameter Values

| Parameter ID | Visible Label | Symbol | Value | Unit |
|---|---|---|---|---|
| ttype | Technology | ttype | 0 | option |
| ta | α · First weight | α | 0.5 | ratio |
| tb | β · Second weight | β | 0.5 | ratio |
| tA | A · Scale | A | 1 | × |
| Q | Q · Target | Q | 10 | units |
| w | w · Wage | w | 2 | $/h |
| rent | r · Rental | r | 8 | $/unit |
| out | p · Output price | p | 8 | $/unit |
| fc | b · Fixed cost | b | 40 | $ |
| angle | θ · Rotation | θ | 35 | ° |
| tilt | φ · Elevation | φ | 32 | ° |

### Initial Calculated Results

Output = 10 · MPL = 0.25 · MPK = 1 · Labor = 20 · Capital = 5 · Variable cost = 80 · MRTS = 0.25 · AP labor = 0.5 · AP capital = 2 · Scale degree = 1 · Elasticity σ = 1 · AC = 12 · AVC = 8 · AFC = 4 · MC = 8

L=(10/1)√(8/2), K=(10/1)√(2/8). VC=2×20+8×5≈80. MC=VC/10. MPL=Q/(2L), MPK=Q/(2K).

### Initial Graph Appearance

Axes Output (units) × Cost ($ or $/unit). Limits [left, right, bottom, top] [0.0, 20.0, 0.0, 200.0]. Legend — TC #2961da solid, VC #008582 dash 6 4, FC #758398 solid, AC #8956c9 dash 6 4, AVC #d96a27 solid, AFC #c18b16 dash 6 4, MC #cc434f solid.

### Required Visualization Settings

Default bounds, grid on, no previous curve, unlocked inputs, decimals at five places, full steps. Technology = Cobb–Douglas. No extra checkbox required.

### Ordered Live Demonstration Steps

| Step | Exact Action | Control | Old Value | New Value |
|---|---|---|---|---|
| 1 | Enter 20 units | Q · Target (Q) | 10 | 20 |
| 2 | Enter 4 $/h | w · Wage (w) | 2 | 4 |

#### Step 1 · [index.html#scenario=WEL-COST-001&step=1](../index.html#scenario=WEL-COST-001&step=1)

Click Apply Step once or press → outside the field. For a manual run, select the contents of Q · Target and type 20. The active graph is cost-schedules. (7-7), (7-10).

**Calculate.** L=(20/1)√(8/2), K=(20/1)√(2/8). VC=2×40+8×10≈160. MC=VC/20. MPL=Q/(2L), MPK=Q/(2K).

**Read the new values.** Output = 20 · MPL = 0.25 · MPK = 1 · Labor = 40 · Capital = 10 · Variable cost = 160 · MRTS = 0.25 · AP labor = 0.5 · AP capital = 2 · Scale degree = 1 · Elasticity σ = 1 · AC = 10 · AVC = 8 · AFC = 2 · MC = 8

**Point and say.** “Read the lower average fixed cost at a larger output.” Axes Output (units) × Cost ($ or $/unit). Limits [left, right, bottom, top] [0.0, 40.0, 0.0, 360.0]. Legend — TC #2961da solid, VC #008582 dash 6 4, FC #758398 solid, AC #8956c9 dash 6 4, AVC #d96a27 solid, AFC #c18b16 dash 6 4, MC #cc434f solid.

**Mechanism.** Minimum output required. Raising Q weakly increases minimum expenditure for nested feasible sets. Lowering it relaxes the requirement. Q is not the profit-maximizing scale. Separate sunk cost and marginal incentives.

**Question.** Does fixed cost shift marginal cost? Sunk fixed cost drops out under differentiation. At positive output fixed cost divided by output enters AC. An avoidable charge can affect participation. Under the exercise’s sunk cost assumption it leaves the conditional marginal incentive unchanged.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-COST-001-step-01.png.

#### Step 2 · [index.html#scenario=WEL-COST-001&step=2](../index.html#scenario=WEL-COST-001&step=2)

Click Apply Step once or press → outside the field. For a manual run, select the contents of w · Wage and type 4. The active graph is cost-schedules. (7-7), (7-10).

**Calculate.** L=(20/1)√(8/4), K=(20/1)√(4/8). VC=4×28.2842712+8×14.1421356≈226.27417. MC=VC/20. MPL=Q/(2L), MPK=Q/(2K).

**Read the new values.** Output = 20 · MPL = 0.353553391 · MPK = 0.707106781 · Labor = 28.2842712 · Capital = 14.1421356 · Variable cost = 226.27417 · MRTS = 0.5 · AP labor = 0.707106781 · AP capital = 1.41421356 · Scale degree = 1 · Elasticity σ = 1 · AC = 13.3137085 · AVC = 11.3137085 · AFC = 2 · MC = 11.3137085

**Point and say.** “The wage raises unit variable cost and marginal cost.” Axes Output (units) × Cost ($ or $/unit). Limits [left, right, bottom, top] [0.0, 40.0, 0.0, 492.54834]. Legend — TC #2961da solid, VC #008582 dash 6 4, FC #758398 solid, AC #8956c9 dash 6 4, AVC #d96a27 solid, AFC #c18b16 dash 6 4, MC #cc434f solid.

**Mechanism.** Labor cost per hour. A higher wage makes labor relatively expensive and weakly raises conditional cost. A lower wage reverses the cost effect. Separate sunk cost and marginal incentives.

**Question.** Does fixed cost shift marginal cost? Sunk fixed cost drops out under differentiation. At positive output fixed cost divided by output enters AC. An avoidable charge can affect participation. Under the exercise’s sunk cost assumption it leaves the conditional marginal incentive unchanged.

**Avoid and recover.** Keep the other independent inputs fixed. Check the scale and the units before claiming an effect. Repeat Step restores the scripted configuration. If needed reopen the step link or use WEL-COST-001-step-02.png.

### Final Numerical Results

Output = 20 · MPL = 0.353553391 · MPK = 0.707106781 · Labor = 28.2842712 · Capital = 14.1421356 · Variable cost = 226.27417 · MRTS = 0.5 · AP labor = 0.707106781 · AP capital = 1.41421356 · Scale degree = 1 · Elasticity σ = 1 · AC = 13.3137085 · AVC = 11.3137085 · AFC = 2 · MC = 11.3137085

### Final Economic Conclusion

A fixed charge affects average cost but drops out of the derivative.

### Reset Instructions

Open Tutorial controls and expected values → Reset Demonstration. Check Q · Target (Q) = 10.

### Transition to the Next Topic

Return to the distinction between efficiency and a social ranking.

### Static Fallback

Redraw the axes and coordinates in Initial Graph Appearance. Use the equation in Initial Mathematical Model. Overlay the final points from the last step. Reveal each arithmetic line only after asking the audience to predict the sign. With assets, advance WEL-COST-001-step-00.png through WEL-COST-001-step-02.png.

# 9. Suggested Slide-by-Slide Presentation Structure

Use 19 slides, 100 seconds apiece including transitions and live actions. Total 31 min 40 s before questions. Presenter 1 has 10 minutes, Presenter 2 has 10 minutes, Presenter 3 has 11 min 40 s. Use a short title, one displayed equation and one teachable figure per frame. Use §3 and §12 in backup slides if asked. The topic of each omitted frame in a shorter version becomes a spoken transition only.

**15 minutes.** S01, S03, S06, S08, S10, S12, S13, S15, S18, S19. Allocate 90.0 seconds per retained slide. Keep only the three essential live demonstrations and show the final state for other experiments.

**20 minutes.** S01, S02, S03, S04, S06, S07, S08, S10, S12, S13, S14, S15, S16, S18, S19. Allocate 80.0 seconds per retained slide. Keep only the three essential live demonstrations and show the final state for other experiments.

**25 minutes.** S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15, S16, S18, S19. Allocate 83.3 seconds per retained slide. Keep only the three essential live demonstrations and show the final state for other experiments.

## S01 · Pareto improvement versus welfare ambiguity

Presenter 1 · 100 seconds · p. 201 · Unnumbered discussion · WEL-INTRO-001 · [index.html#scenario=WEL-INTRO-001&step=0](../index.html#scenario=WEL-INTRO-001&step=0)

Enter from the question of social ranking. Distinguish a unanimous weak gain from a redistributive conflict.

- A gain and a loss violate dominance in both directions.
- With identity indices, (40,60) and (70,30) reverse the two personal orderings. Feasibility alone gives no interpersonal weights. A compensation that could be paid differs from one actually implemented.
- More total use can help without harming anyone. Comparing efficient splits needs a value judgment.

Diagram — Utility possibility frontier (utility-frontier). Static diagram recommended. Transition — Separate a ranking from its numerical representation.

## S02 · Ordinal utility and interpersonal comparison

Presenter 1 · 100 seconds · p. 201 · (7-1) · WEL-UTILITY-001 · [index.html#scenario=WEL-UTILITY-001&step=0](../index.html#scenario=WEL-UTILITY-001&step=0)

Enter from Pareto improvement versus welfare ambiguity. Separate a ranking from its numerical representation.

- No common interpersonal unit follows.
- Two personal cardinal scales can admit independent positive affine changes. Rescaling just one index can reverse a weighted sum comparison while preserving individual choices.
- A common-looking number is not evidence of interpersonal comparability.

Diagram — The same budget, different rankings (ordinal-ranking). Static diagram recommended. Transition — Derive the interior choice and verify its budget.

## S03 · Consumer utility maximization

Presenter 1 · 100 seconds · p. 203 · (7-1), (7-2) · WEL-CONS-001 · [index.html#scenario=WEL-CONS-001&step=0](../index.html#scenario=WEL-CONS-001&step=0)

Enter from Ordinal utility and interpersonal comparison. Derive the interior choice and verify its budget.

- Budget exhaustion, tangency and suitable global shape.
- Positive prices give a compact budget and monotonicity exhausts it. Strictly quasi-concave Cobb–Douglas preferences with positive weights select a unique interior optimum. A stationary point of an arbitrary function need not maximize.
- Price changes rotate the budget. Equal Cobb–Douglas weights split spending equally.

Diagram — Utility maximization (utility-maximization). Optional live demonstration. Transition — Separate equality of marginal rates from equality of quantities.

## S04 · Equality of marginal rates of substitution

Presenter 1 · 100 seconds · p. 203 · (7-2), (7-3) · WEL-CONS-002 · [index.html#scenario=WEL-CONS-002&step=0](../index.html#scenario=WEL-CONS-002&step=0)

Enter from Consumer utility maximization. Separate equality of marginal rates from equality of quantities.

- Prices align slopes, while tastes and income select levels.
- Divide each regular household’s two first-order conditions. Both multipliers cancel separately. With unequal exponents and incomes the two bundles can differ even when each ratio equals the same relative price.
- Independent interior choices align at the same relative prices.

Diagram — Utility maximization (common-prices). Static diagram recommended. Transition — Read resources from opposite origins.

## S05 · Construction of the consumption Edgeworth box

Presenter 1 · 100 seconds · p. 204 · (7-1), (7-5) · WEL-EDGE-001 · [index.html#scenario=WEL-EDGE-001&step=0](../index.html#scenario=WEL-EDGE-001&step=0)

Enter from Equality of marginal rates of substitution. Read resources from opposite origins.

- II holds the residual quantities.
- A unit movement right raises I’s X by one and reduces II’s by one. Moving up does the same for Y. Reversing both directions preserves the negative slope of II’s indifference curve in the box.
- One point determines two feasible bundles. Shares remain fixed when totals change.

Diagram — Exchange Edgeworth box (consumption-edgeworth). Static diagram recommended. Transition — Demonstrate a trade from A to an interior core point.

## S06 · Mutually beneficial exchange

Presenter 1 · 100 seconds · p. 204 · (7-4), (7-5) · WEL-EDGE-003 · [index.html#scenario=WEL-EDGE-003&step=0](../index.html#scenario=WEL-EDGE-003&step=0)

Enter from Construction of the consumption Edgeworth box. Demonstrate a trade from A to an interior core point.

- A strict gain for one and no loss for anyone suffice.
- The final bilateral bundle improves both in this calibration. A move to an endpoint of the efficient individually rational segment can keep one party exactly indifferent. The intermediate keyboard edit is not itself the transaction.
- From A to the final bundle both indices rise from 40 to 50. Only the complete trade is the proposed improvement.

Diagram — Exchange Edgeworth box (consumption-edgeworth). Essential live demonstration. Transition — Translate positive inputs into signed net quantities.

## S07 · Production and marginal products

Presenter 2 · 100 seconds · p. 205 · (7-6), (7-7) · WEL-PROD-001 · [index.html#scenario=WEL-PROD-001&step=0](../index.html#scenario=WEL-PROD-001&step=0)

Enter from Mutually beneficial exchange. Translate positive inputs into signed net quantities.

- Signed quantities make profit one dot product.
- Purchasing L costs wL. With net coordinate −L, the term w(−L) enters revenue negatively. Converting back to positive input coordinates requires a chain-rule sign change.
- Productivity changes the inputs required per unit of output.

Diagram — Cost minimization (net-output). Static diagram recommended. Transition — Derive conditional demand and minimum cost.

## S08 · Cost minimization

Presenter 2 · 100 seconds · p. 205 · (7-7), (7-9) · WEL-PROD-002 · [index.html#scenario=WEL-PROD-002&step=0](../index.html#scenario=WEL-PROD-002&step=0)

Enter from Production and marginal products. Derive conditional demand and minimum cost.

- A fixed target removes the scale decision.
- At constant returns, unit cost c implies profit (p−c)Q less sunk charges. When p exceeds c, unrestricted scale increases profit indefinitely even though every finite target has a cheapest bundle.
- Equal marginal product per dollar supports an interior least-cost bundle.

Diagram — Cost minimization (cost-minimum). Optional live demonstration. Transition — Compare two local transformation conditions.

## S09 · Equality of technical substitution rates

Presenter 2 · 100 seconds · p. 205 · (7-7), (7-8) · WEL-PROD-003 · [index.html#scenario=WEL-PROD-003&step=0](../index.html#scenario=WEL-PROD-003&step=0)

Enter from Cost minimization. Compare two local transformation conditions.

- Each rate must also fit prices and global feasibility.
- Two firms can share an equally wrong slope. Check each local rate against the price ratio and each profit against attainable alternatives, then impose market clearing.
- Common prices align rates at interior optima. These local illustrations impose no aggregate resource balance.

Diagram — Isoquants (common-rates). Static diagram recommended. Transition — Eliminate the multiplier and test the factor mix.

## S10 · Production contract curve

Presenter 2 · 100 seconds · p. 206 · (7-9) · WEL-PROD-005 · [index.html#scenario=WEL-PROD-005&step=0](../index.html#scenario=WEL-PROD-005&step=0)

Enter from Equality of technical substitution rates. Eliminate the multiplier and test the factor mix.

- Both first-order equations contain the same shadow value.
- An interior regular solution satisfies MP₁L=λMP₂L and MP₁K=λMP₂K. Dividing removes λ when denominators are nonzero. Binding bounds require complementary slackness.
- The two identical technologies use factors in the same proportions.

Diagram — Production Edgeworth box (production-edgeworth). Optional live demonstration. Transition — Map feasible factor allocations to output pairs.

## S11 · Production possibility frontier

Presenter 2 · 100 seconds · p. 206 · (7-9), (7-11) · WEL-PPF-001 · [index.html#scenario=WEL-PPF-001&step=0](../index.html#scenario=WEL-PPF-001&step=0)

Enter from Production contract curve. Map feasible factor allocations to output pairs.

- Identical constant-returns technologies permit proportional splitting.
- Cauchy–Schwarz bounds √(L₁K₁)+√(L₂K₂) by √((L₁+L₂)(K₁+K₂)). Equality holds for common input proportions. Different intensities can make the frontier curved.
- For these identical constant-returns technologies the frontier is linear.

Diagram — Output possibilities (production-frontier). Static diagram recommended. Transition — Reconstruct the authors’ constant-rate example.

## S12 · Three units for two · page 206

Presenter 2 · 100 seconds · p. 206 · (7-11) · WEL-GENERAL-003 · [index.html#scenario=WEL-GENERAL-003&step=0](../index.html#scenario=WEL-GENERAL-003&step=0)

Enter from Production possibility frontier. Reconstruct the authors’ constant-rate example.

- Only under constant rates or equivalent integrated changes.
- For a curved frontier integrate the transformation rate over the change in j. Do the same along the compensated indifference curve. Endpoint slopes alone give first-order approximations.
- The transformation gives one extra k beyond compensation.

Diagram — Product mix · one consumer (product-mix). Essential live demonstration. Transition — Check two value products at a common factor price.

## S13 · Competitive marginal cost pricing

Presenter 3 · 100 seconds · p. 207 · (7-10), (7-11) · WEL-PRICE-001 · [index.html#scenario=WEL-PRICE-001&step=0](../index.html#scenario=WEL-PRICE-001&step=0)

Enter from Three units for two · page 206. Check two value products at a common factor price.

- An extra unit of output requires 1/MP additional input.
- Differentiate q=f(X) on a regular increasing branch. Then d(rX)/dq=r/f′(X). At an interior profit maximum pMP=r, so p=MC. Fixed overhead vanishes from the derivative.
- At constant returns equality makes scale indeterminate. Clearing would select output.

Diagram — Relative prices and costs (competitive-pricing). Static diagram recommended. Transition — Show why one output ratio cannot identify absolute marginal cost pricing.

## S14 · Proportional pricing distortion

Presenter 3 · 100 seconds · p. 207 · (7-12), (7-13), (7-14) · WEL-PRICE-002 · [index.html#scenario=WEL-PRICE-002&step=0](../index.html#scenario=WEL-PRICE-002&step=0)

Enter from Competitive marginal cost pricing. Show why one output ratio cannot identify absolute marginal cost pricing.

- A common positive multiplier cancels from their ratio.
- It survives in each comparison with the wage when the wage is fixed. With purely fixed supplies and no relevant outside margin, that particular distortion may be absent.
- The multiplier cancels between outputs but survives relative to a retained factor.

Diagram — Relative prices and costs (proportional-pricing). Optional live demonstration. Transition — Quantify the retained-factor distortion.

## S15 · One additional hour · page 207

Presenter 3 · 100 seconds · p. 207 · (7-13), (7-14) · WEL-LABOR-002 · [index.html#scenario=WEL-LABOR-002&step=0](../index.html#scenario=WEL-LABOR-002&step=0)

Enter from Proportional pricing distortion. Quantify the retained-factor distortion.

- It is a physical surplus after compensation.
- In one hour technology supplies six units. A constant compensation rate of two makes the household indifferent. Four units remain to distribute if the conversion and transfer are feasible.
- One hour produces six while two units restore utility, leaving four.

Diagram — Labor–leisure wedge (labor-wedge). Essential live demonstration. Transition — Reject stationarity as a sufficient test.

## S16 · Failure of second-order conditions

Presenter 3 · 100 seconds · p. 208 · (7-2), (7-7) · WEL-LIMIT-001 · [index.html#scenario=WEL-LIMIT-001&step=0](../index.html#scenario=WEL-LIMIT-001&step=0)

Enter from One additional hour · page 207. Reject stationarity as a sufficient test.

- The curvature condition for maximization.
- For f=(x−3)² the derivative vanishes at 3 and the second derivative is positive. Both endpoints yield larger values. The first-order equation alone does not distinguish this from −(x−3)².
- A zero derivative alone cannot distinguish a maximum from a minimum.

Diagram — Stationary points and boundaries (stationary-points). Optional live demonstration. Transition — Compare utility per dollar at both endpoints.

## S17 · Corner solutions

Presenter 3 · 100 seconds · p. 208 · (7-2) · WEL-LIMIT-002 · [index.html#scenario=WEL-LIMIT-002&step=0](../index.html#scenario=WEL-LIMIT-002&step=0)

Enter from Failure of second-order conditions. Compare utility per dollar at both endpoints.

- Compare marginal value per dollar and use one-sided inequalities.
- If a/pₓ exceeds b/pᵧ all spending goes to X. The excluded good would lower utility per reallocated dollar. At equality the complete budget edge is optimal.
- At a strict corner the unused good has lower marginal utility per dollar.

Diagram — Utility maximization (utility-maximization). Static diagram recommended. Transition — Contrast resource exhaustion and distributive judgments.

## S18 · Efficiency versus equity

Presenter 3 · 100 seconds · p. 208 · (7-5) · WEL-LIMIT-003 · [index.html#scenario=WEL-LIMIT-003&step=0](../index.html#scenario=WEL-LIMIT-003&step=0)

Enter from Corner solutions. Contrast resource exhaustion and distributive judgments.

- Maximin is an extra social criterion.
- It targets the worst normalized level, so the 50/50 point wins under the identity normalization. The Pareto criterion alone rules out no fully allocated split here.
- A lower minimum does not imply Pareto inefficiency.

Diagram — Utility possibility frontier (utility-frontier). Optional live demonstration. Transition — Check consumption, production and mix separately.

## S19 · Three efficiency conditions

Presenter 3 · 100 seconds · p. 206 · (7-5), (7-9), (7-11) · WEL-SUMMARY-001 · [index.html#scenario=WEL-SUMMARY-001&step=0](../index.html#scenario=WEL-SUMMARY-001&step=0)

Enter from Efficiency versus equity. Check consumption, production and mix separately.

- No. The expenditure contradiction can work without it.
- Under local nonsatiation and global price-taking optimization, weak improvements cannot cost less and strict ones cost more. Summing contradicts feasibility and firm profit maximization. Convexity often helps existence or decentralization in the reverse direction.
- These three examples isolate necessary margins. A full theorem also needs joint feasibility and globally optimizing choices.

Diagram — Three efficiency margins (three-margins). Static diagram recommended. Invite questions about global optimality and fairness.

# 10. Slide-to-HTML Demonstration Mapping

| Slide ID | Presenter | Topic | Equation | Graph ID | Scenario ID | HTML Link | Demo Duration | Required Action |
|---|---|---|---|---|---|---|---|---|
| S01 | 1 | Pareto improvement versus welfare ambiguity | Unnumbered discussion | utility-frontier | WEL-INTRO-001 | [index.html#scenario=WEL-INTRO-001&step=0](../index.html#scenario=WEL-INTRO-001&step=0) | Static | Show final still |
| S02 | 1 | Ordinal utility and interpersonal comparison | (7-1) | ordinal-ranking | WEL-UTILITY-001 | [index.html#scenario=WEL-UTILITY-001&step=0](../index.html#scenario=WEL-UTILITY-001&step=0) | Static | Show final still |
| S03 | 1 | Consumer utility maximization | (7-1), (7-2) | utility-maximization | WEL-CONS-001 | [index.html#scenario=WEL-CONS-001&step=0](../index.html#scenario=WEL-CONS-001&step=0) | 55 s | I · Income → 120, then pₓ · Price → 6 |
| S04 | 1 | Equality of marginal rates of substitution | (7-2), (7-3) | common-prices | WEL-CONS-002 | [index.html#scenario=WEL-CONS-002&step=0](../index.html#scenario=WEL-CONS-002&step=0) | Static | Show final still |
| S05 | 1 | Construction of the consumption Edgeworth box | (7-1), (7-5) | consumption-edgeworth | WEL-EDGE-001 | [index.html#scenario=WEL-EDGE-001&step=0](../index.html#scenario=WEL-EDGE-001&step=0) | Static | Show final still |
| S06 | 1 | Mutually beneficial exchange | (7-4), (7-5) | consumption-edgeworth | WEL-EDGE-003 | [index.html#scenario=WEL-EDGE-003&step=0](../index.html#scenario=WEL-EDGE-003&step=0) | 55 s | x₁ · Good X share → 50, then y₁ · Good Y share → 50 |
| S07 | 2 | Production and marginal products | (7-6), (7-7) | net-output | WEL-PROD-001 | [index.html#scenario=WEL-PROD-001&step=0](../index.html#scenario=WEL-PROD-001&step=0) | Static | Show final still |
| S08 | 2 | Cost minimization | (7-7), (7-9) | cost-minimum | WEL-PROD-002 | [index.html#scenario=WEL-PROD-002&step=0](../index.html#scenario=WEL-PROD-002&step=0) | 55 s | w · Wage → 2, then Q · Target → 15 |
| S09 | 2 | Equality of technical substitution rates | (7-7), (7-8) | common-rates | WEL-PROD-003 | [index.html#scenario=WEL-PROD-003&step=0](../index.html#scenario=WEL-PROD-003&step=0) | Static | Show final still |
| S10 | 2 | Production contract curve | (7-9) | production-edgeworth | WEL-PROD-005 | [index.html#scenario=WEL-PROD-005&step=0](../index.html#scenario=WEL-PROD-005&step=0) | 55 s | L₁ · Labor share → 50, then K₁ · Capital share → 50 |
| S11 | 2 | Production possibility frontier | (7-9), (7-11) | production-frontier | WEL-PPF-001 | [index.html#scenario=WEL-PPF-001&step=0](../index.html#scenario=WEL-PPF-001&step=0) | Static | Show final still |
| S12 | 2 | Three units for two · page 206 | (7-11) | product-mix | WEL-GENERAL-003 | [index.html#scenario=WEL-GENERAL-003&step=0](../index.html#scenario=WEL-GENERAL-003&step=0) | 55 s | Δj · Units surrendered → 2, then Δj · Units surrendered → 3 |
| S13 | 3 | Competitive marginal cost pricing | (7-10), (7-11) | competitive-pricing | WEL-PRICE-001 | [index.html#scenario=WEL-PRICE-001&step=0](../index.html#scenario=WEL-PRICE-001&step=0) | Static | Show final still |
| S14 | 3 | Proportional pricing distortion | (7-12), (7-13), (7-14) | proportional-pricing | WEL-PRICE-002 | [index.html#scenario=WEL-PRICE-002&step=0](../index.html#scenario=WEL-PRICE-002&step=0) | 55 s | κ · Common multiplier → 2, then κ · Common multiplier → 3 |
| S15 | 3 | One additional hour · page 207 | (7-13), (7-14) | labor-wedge | WEL-LABOR-002 | [index.html#scenario=WEL-LABOR-002&step=0](../index.html#scenario=WEL-LABOR-002&step=0) | 55 s | κ · Common multiplier → 2, then κ · Common multiplier → 3 |
| S16 | 3 | Failure of second-order conditions | (7-2), (7-7) | stationary-points | WEL-LIMIT-001 | [index.html#scenario=WEL-LIMIT-001&step=0](../index.html#scenario=WEL-LIMIT-001&step=0) | 55 s | a · Coefficient → 0, then a · Coefficient → 1 |
| S17 | 3 | Corner solutions | (7-2) | utility-maximization | WEL-LIMIT-002 | [index.html#scenario=WEL-LIMIT-002&step=0](../index.html#scenario=WEL-LIMIT-002&step=0) | Static | Show final still |
| S18 | 3 | Efficiency versus equity | (7-5) | utility-frontier | WEL-LIMIT-003 | [index.html#scenario=WEL-LIMIT-003&step=0](../index.html#scenario=WEL-LIMIT-003&step=0) | 55 s | I · Resource allocation → 90, then I · Resource allocation → 99 |
| S19 | 3 | Three efficiency conditions | (7-5), (7-9), (7-11) | three-margins | WEL-SUMMARY-001 | [index.html#scenario=WEL-SUMMARY-001&step=0](../index.html#scenario=WEL-SUMMARY-001&step=0) | Static | Show final still |

## S03 · screen cue

Pause after asking “What guarantees the consumer optimum?” Switch to [index.html#scenario=WEL-CONS-001&step=0](../index.html#scenario=WEL-CONS-001&step=0). Use Apply Step once per change or enter I · Income → 120, then pₓ · Price → 6. The budget expands parallel to itself and the optimal bundle moves out. The budget rotates inward around the Y intercept. The consumer buys less X. Emphasize x=120/(2×6)=10, y=120/(2×2)=30. MRS=6/2. Return immediately after stating “Price changes rotate the budget. Equal Cobb–Douglas weights split spending equally.” Resume at S04.

## S06 · screen cue

Pause after asking “Must both parties gain strictly?” Switch to [index.html#scenario=WEL-EDGE-003&step=0](../index.html#scenario=WEL-EDGE-003&step=0). Use Apply Step once per change or enter x₁ · Good X share → 50, then y₁ · Good Y share → 50. Move horizontally as a coordinate edit. This intermediate bundle harms II. Finish the joint trade. Compare both levels with A, not just the preceding edit. Emphasize I=(100×50/100, 100×50/100). II=(100−50, 100−50). A=(100×20/100, 100×80/100). Levels √(50×50)=50 and √(50×50)=50. Each local ratio equals own vertical quantity divided by own horizontal quantity. Return immediately after stating “From A to the final bundle both indices rise from 40 to 50. Only the complete trade is the proposed improvement.” Resume at S07.

## S08 · screen cue

Pause after asking “How can cost minimization coexist with unbounded profit?” Switch to [index.html#scenario=WEL-PROD-002&step=0](../index.html#scenario=WEL-PROD-002&step=0). Use Apply Step once per change or enter w · Wage → 2, then Q · Target → 15. The isocost flattens. At tangency labor replaces capital. Shift to a higher isoquant along the expansion ray. Unit cost remains fixed. Emphasize L=(15/1)√(8/2), K=(15/1)√(2/8). VC=2×30+8×7.5≈120. MC=VC/15. MPL=Q/(2L), MPK=Q/(2K). Return immediately after stating “Equal marginal product per dollar supports an interior least-cost bundle.” Resume at S09.

## S10 · screen cue

Pause after asking “Why does the production multiplier disappear?” Switch to [index.html#scenario=WEL-PROD-005&step=0](../index.html#scenario=WEL-PROD-005&step=0). Use Apply Step once per change or enter L₁ · Labor share → 50, then K₁ · Capital share → 50. Bring labor shares to equality. The capital gap remains. Reach the efficient diagonal and compare both MRTS values. Emphasize I=(100×50/100, 100×50/100). II=(100−50, 100−50). A=(100×20/100, 100×80/100). Levels √(50×50)=50 and √(50×50)=50. Each local ratio equals own vertical quantity divided by own horizontal quantity. Return immediately after stating “The two identical technologies use factors in the same proportions.” Resume at S11.

## S12 · screen cue

Pause after asking “Can a derivative be multiplied by three exactly?” Switch to [index.html#scenario=WEL-GENERAL-003&step=0](../index.html#scenario=WEL-GENERAL-003&step=0). Use Apply Step once per change or enter Δj · Units surrendered → 2, then Δj · Units surrendered → 3. Move B one more unit left. Both vertical changes scale linearly. Mark two units produced, one required and one left over. Emphasize Δk=3×(0.666666667−0.333333333)≈1. Rates shown rounded. Return immediately after stating “The transformation gives one extra k beyond compensation.” Resume at S13.

## S14 · screen cue

Pause after asking “Can correct relative output prices mask a distortion?” Switch to [index.html#scenario=WEL-PRICE-002&step=0](../index.html#scenario=WEL-PRICE-002&step=0). Use Apply Step once per change or enter κ · Common multiplier → 2, then κ · Common multiplier → 3. Move P out along the cost ray. The relative price is unchanged. Triple both prices. Compare the unchanged ratio with the lower real wage. Emphasize Unit costs 12/6=2 and 12/4=3. Actual prices (6,9) give value products 6×6 and 4×9. Compare each with 12. Return immediately after stating “The multiplier cancels between outputs but survives relative to a retained factor.” Resume at S15.

## S15 · screen cue

Pause after asking “Is the four-unit gain a monetary profit?” Switch to [index.html#scenario=WEL-LABOR-002&step=0](../index.html#scenario=WEL-LABOR-002&step=0). Use Apply Step once per change or enter κ · Common multiplier → 2, then κ · Common multiplier → 3. Separate compensation from production at one hour left of A. The real wage falls to two. Read the red four-unit segment. Emphasize p=3×12/6. r/p=6/3=2. Gap=6−2=4. Return immediately after stating “One hour produces six while two units restore utility, leaving four.” Resume at S16.

## S16 · screen cue

Pause after asking “What fails at a stationary minimum?” Switch to [index.html#scenario=WEL-LIMIT-001&step=0](../index.html#scenario=WEL-LIMIT-001&step=0). Use Apply Step once per change or enter a · Coefficient → 0, then a · Coefficient → 1. Flatten the quadratic completely. Every feasible point ties. Reverse curvature. The old maximum becomes a minimum. Emphasize At 3, f=1×(3−3)²=0, f′=0 and f″=2×(1). Return immediately after stating “A zero derivative alone cannot distinguish a maximum from a minimum.” Resume at S17.

## S18 · screen cue

Pause after asking “Why not maximize the minimum automatically?” Switch to [index.html#scenario=WEL-LIMIT-003&step=0](../index.html#scenario=WEL-LIMIT-003&step=0). Use Apply Step once per change or enter I · Resource allocation → 90, then I · Resource allocation → 99. Move along the frontier while reducing II’s level. Near the corner the minimum falls to one. The total stays fixed. Emphasize II=100−99−0=1. Weighted index=0.5×99+0.5×1=50. Return immediately after stating “A lower minimum does not imply Pareto inefficiency.” Resume at S19.

# 11. Presenter Preparation Notes

## Presenter 1 · S01–S06

Begin with two feasible states. Ask which individual is worse off. Pareto superiority is a relation between states, efficiency is the absence of a dominating feasible state. Explain why independent increasing transformations preserve all individual statements. Rehearse income expansion and a price rotation in WEL-CONS-001. Derive the budget FOCs, divide only after establishing positive marginal values, then use a fixed utility floor in place of income. If asked why λ is positive, point to the ratios of positive marginal values. Its magnitude depends on normalization.

Draw the top and right axes before any curves. For WEL-EDGE-003, say that the middle coordinate is an editing step. Let the audience calculate both residual bundles at the end. Use WEL-EDGE-005 to defend the difference between core, efficient locus and equilibrium. The difficult objection is that equal slopes need not support a global optimum. Answer with convex upper contour sets and direct maximization. Hand over with “What if the two axes measure labor and capital instead?”

## Presenter 2 · S07–S12

Review the envelope argument for conditional cost and the signs of implicit derivatives. Begin with WEL-PROD-001. Show why negative inputs give the correct value of profit. Use WEL-PROD-002 to derive 20 hours and five capital units at cost 80 in the first step. State that constant returns make scale indeterminate at break-even. In WEL-PROD-005 replace utility floors by output requirements. The multiplier compares physical outputs. Keep the two rates in the same orientation.

Rehearse WEL-PPF-001 and prove the straight frontier with Cauchy–Schwarz if challenged. Never draw an arbitrary individual contour on aggregate production. Explicitly introduce the one-consumer linear economy in WEL-GENERAL-003. Point to production, compensation, then residual in that order. Hand over with “Which set of prices simultaneously transmits these physical and personal trade-offs?”

## Presenter 3 · S13–S19

Start WEL-PRICE-001 with two offered prices. Derive pMP=r before dividing by productivity. Trace the cancellation of r and the reciprocal order of MP. Follow WEL-PRICE-002 with WEL-LABOR-002. The real wage falls because output prices rise against the unchanged money wage. This is a relative price change with respect to the factor. A pure change of numeraire would scale the wage too.

Rehearse the stationary minimum and substitute corner in that order. The hardest objection concerns the need for convexity. Give the expenditure contradiction in §12, distinguishing existence from efficiency conditional on equilibrium. Close with the 99/1 split and the three independent gaps. State which social ranking you would have to add to call one efficient distribution better. Return to the opening question before Q&A.

# 12. Mathematical Proofs and Derivations

## 12.1 Consumer maximization

Let prices be positive and income $I$ given. Under local nonsatiation the budget binds at an optimum. At an interior differentiable optimum with nonzero marginal utility of income,
$$
\mathcal L=u(x,y)+\mu(I-p_x x-p_y y),\quad
\mathcal L_x=u_x-\mu p_x=0,\quad\mathcal L_y=u_y-\mu p_y=0,\quad
\mathcal L_\mu=I-p_xx-p_yy=0.
$$
Holding utility constant gives $u_x dx+u_y dy=0$. Thus $-dy/dx=u_x/u_y=p_x/p_y$ when $u_y>0$. For $u=A x^a y^b$, $u_x=au/x,u_y=bu/y$. Then $a p_y y=b p_x x$. Substitution gives $x=aI/((a+b)p_x)$ and $y=bI/((a+b)p_y)$. With $a=b=1/2$, income 120 and prices 4 and 2, $4(15)+2(30)=120$, $U=\sqrt{450}\approx21.213203$. The marginals are $30/(2\sqrt{450})$ and $15/(2\sqrt{450})$. Their ratio is two.

The feasible direction is $v=(1,-p_x/p_y)$. A strict local test is $v^\top H_uv=u_{xx}-2(p_x/p_y)u_{xy}+(p_x/p_y)^2u_{yy}<0$. For positive powers, maximizing $\log u$ has diagonal Hessian $(-a/x^2,-b/y^2)$ and is strictly concave. This establishes uniqueness on the positive budget region. With a good excluded, $u_j-\mu p_j\le0$ and $x_j(u_j-\mu p_j)=0$ under regular KKT conditions. At a kink use feasible comparisons.

## 12.2 Consumption efficiency

Substitute $x_2=X-x_1$, $y_2=Y-y_1$ into the utility floor. Write $x=x_1,y=y_1$.
$$
\mathcal L=u_1(x,y)+\lambda[u_2(X-x,Y-y)-\bar u_2].
$$
The chain rule gives $\partial_x u_2=u_{2,1}(-1)+u_{2,2}(0)$ and $\partial_yu_2=u_{2,1}(0)+u_{2,2}(-1)$. Hence
$$
\mathcal L_x=u_{1,1}-\lambda u_{2,1}=0,\quad
\mathcal L_y=u_{1,2}-\lambda u_{2,2}=0,\quad
\mathcal L_\lambda=u_2(X-x,Y-y)-\bar u_2=0.
$$
For an equality constraint λ is initially unrestricted. For the weak lower bound impose $\lambda\ge0$, feasibility and $\lambda(u_2-\bar u_2)=0$. With positive own marginals the interior solution binds. Division eliminates λ and gives $u_{1,1}/u_{1,2}=u_{2,1}/u_{2,2}$. The second derivative matrix in $(x,y)$ is $H_1+\lambda H_2$ because the two chain-rule negatives multiply. Test negative curvature on $t=(u_{2,2},-u_{2,1})$. Concavity with a convex feasible region permits a global supporting argument. With ties maximize in both directions to rule out a weak improvement missed by one objective.

For equal square roots, $y/x=(Y-y)/(X-x)$ implies $y=xY/X$. At $X=Y=100$, protecting II at 45 gives $100-x=45$, so $x=y=55$. Strict positivity and the Cauchy bound $U_1+U_2\le100$ certify the illustrated frontier under this normalization. This bound is a mathematical device, not a normative sum.

## 12.3 Production optimization

For signed activities $q=(-L,-K,Q)$ maximize $p\cdot q$ on a differentiable frontier $F(q)=0$. The Lagrangian $p\cdot q+\nu F$ has $p_j+\nu F_j=p_k+\nu F_k=0$. At a regular interior solution
$$
-\frac{\partial q_k}{\partial q_j}=\frac{F_j}{F_k}=\frac{p_j}{p_k}.
$$
For $F=Q-f(-q_L,-q_K)$, $F_{q_L}=f_L$, $F_{q_K}=f_K$, $F_Q=1$. The positive-input isoquant has derivative $-f_L/f_K$ and the signed mixed slope has magnitude $f_L=w/p$. Two outputs give the product transformation rate. Common prices therefore align all active comparable margins. On tangent directions test $\nu H_F$ for a maximum. Equivalently a feasible production set contained behind the supporting price plane gives a global solution.

For the conditional problem minimize $wL+rK+\eta(Q-f(L,K))$. Differentiate to obtain $w=\eta f_L$, $r=\eta f_K$. For $f=\sqrt{LK}$ this yields $K/L=w/r$, $LK=Q^2$, hence $L=Q\sqrt{r/w}, K=Q\sqrt{w/r}$. At $Q=10,w=2,r=8$, cost is $2(20)+8(5)=80$. The inequality $wL+rK\ge2\sqrt{wrLK}$ proves global minimality.

## 12.4 Production efficiency

Substitute $(L_2,K_2)=(\bar L-L,\bar K-K)$ and maximize
$$
f_1(L,K)+\gamma[f_2(\bar L-L,\bar K-K)-\bar q_2].
$$
Since $\partial L_2/\partial L=\partial K_2/\partial K=-1$ and the cross derivatives vanish, the derivatives are $f_{1L}-\gamma f_{2L}$, $f_{1K}-\gamma f_{2K}$ and $f_2-\bar q_2$. Set all three to zero at a regular binding optimum. Dividing the first two conditions gives $f_{1L}/f_{1K}=f_{2L}/f_{2K}$. With a weak target add nonnegative γ and complementary slackness. Test $H_{f_1}+\gamma H_{f_2}$ along $(f_{2K},-f_{2L})$ and compare boundaries. For identical square roots Cauchy–Schwarz gives $q_1+q_2\le\sqrt{\bar L\bar K}$, with equality at proportional splits.

## 12.5 Marginal cost and marginal product

With one variable factor and other inputs fixed, $dq=f'(X)dX$. On an increasing regular branch $dX/dq=1/MP$ and $C(q)=rX(q)+b$ gives $MC=r/MP$. For multiple inputs an interior conditional minimum gives the multiplier as marginal cost by the envelope theorem, $dC/dQ=\eta=w/f_L=r/f_K$. At a kink these derivatives may have to be replaced by intervals of supporting values.

## 12.6 Product mix

For a single consumer on $k=g(j)$, differentiate $u(j,g(j))$. Its first derivative is $u_j+u_k g'$, so an interior optimum satisfies $u_j/u_k=-g'$. Check $u_{jj}+2g'u_{jk}+(g')^2u_{kk}+u_k g''<0$ for a strict local maximum. With fixed total factor $dX_j+dX_k=0$, so $dq_k/dq_j=-MP_k/MP_j$. With many households hold the other utilities above their floors and allocate the marginal output change to a household on the common margin. A single representative curve needs additional aggregation assumptions.

## 12.7 Competitive marginal cost pricing

At an interior global profit maximum of $p_i f_i(X_i)-rX_i$, $p_i MP_i-r=0$. The strict second-order test is $p_i f_i''<0$. A constant derivative can instead give an entire optimal ray or unbounded profit. With positive marginal products and a common factor price,
$$
\mathrm{MRS}=\frac{p_j}{p_k}
=\frac{r/MP_j}{r/MP_k}
=\frac{1/MP_j}{1/MP_k}
=\frac{MC_j}{MC_k}=\frac{MP_k}{MP_j}=\mathrm{MRT}.
$$
This takes active choices and clearing as hypotheses. It is not an existence proof.

## 12.8 Common proportional prices

If positive output prices have the same pairwise ratios as positive marginal costs, fix one good b and define $\kappa=p_b/MC_b$. Cross-multiplication yields $p_j=\kappa MC_j$ for every covered j. The output comparison cancels κ for any positive value. A proportional scaling of output prices while holding the wage fixed differs from multiplying every price in the economy by the same number.

## 12.9 Labor and leisure

With $T=L+H$, $pC=rH+V$, substitution gives $dC/dL=-r/p$. An interior household therefore has $u_L/u_C=r/p=MP/\kappa$. Production gives $dQ/dH=MP$. The potential compensated output gain per additional hour is $MP(1-1/\kappa)$. For $\kappa>1$ it is positive if work can increase. For $0<\kappa<1$ the opposite direction may help. Boundaries, income redistribution, other distortions and feasibility of transfers matter. With variable rates integrate over the hour.

## Modern global argument

At common nonzero prices, local nonsatiation and global consumer optimization imply that a weakly preferred bundle cannot cost less than the chosen budget. Otherwise a nearby strictly preferred affordable bundle would exist. A strictly preferred bundle must cost more. Summing a proposed Pareto improvement therefore requires strictly higher aggregate expenditure. With endowments fixed, profit distributed to households, feasible production and firms globally maximizing their net value, no feasible alternative can supply that extra value. This contradiction proves efficiency for the standard complete-market environment without externalities. Convexity is not universally required for this implication. It can matter to existence and to decentralization of a chosen efficient point.

# 13. Textbook Numerical Examples

**Printed p. 206.** The text compares $\mathrm{RCS}=1/3$ and $\mathrm{RPT}=2/3$. For three j surrendered, k produced is $3(2/3)=2$. Holding the consumer indifferent requires $3(1/3)=1$. This leaves $2-1=1$ k. Maintain this orientation despite the switch in the closing wording. WEL-GENERAL-003 uses the supplementary lines $k=(2/3)(12-j)$ and $k=4/3+(10-j)/3$. Both meet at $(10,4/3)$. Steps 0,1,2 surrender 1,2,3 respectively. At $j=7$ production gives $10/3$ and compensation requires $7/3$. The red segment has length one.

**Printed p. 207.** WEL-LABOR-002 raises κ from one to two to three. With $MP=6$, $r/p=6/3=2$. One extra hour gives six output units. At the assumed constant willingness to trade, two compensate for the lost hour, leaving $6-2=4$. The added illustration takes $r=12$, $T=16$, $L=8$, $V=8$. Then $p=6$ and $C=(12\cdot8+8)/6=52/3$. At seven leisure hours the compensated point has $58/3$ and B has $70/3$. The vertical red difference is four. The local technology moves with the reference point. This graph does not solve a complete distorted equilibrium.

Both numerical reconstructions rely on constant rates over the finite change. The textbook comparisons are distinct from the chosen intercepts, prices, endowments and graphical anchors.

# 14. Likely Professor Questions

## 1. Why can unanimity leave states incomparable?

**Short answer.** A gain and a loss violate dominance in both directions.

**Defense.** With identity indices, (40,60) and (70,30) reverse the two personal orderings. Feasibility alone gives no interpersonal weights. A compensation that could be paid differs from one actually implemented.

p. 201 · Unnumbered discussion · WEL-INTRO-001

## 2. Can cardinal measurement by itself settle redistribution?

**Short answer.** No common interpersonal unit follows.

**Defense.** Two personal cardinal scales can admit independent positive affine changes. Rescaling just one index can reverse a weighted sum comparison while preserving individual choices.

p. 201 · (7-1) · WEL-UTILITY-001

## 3. What guarantees the consumer optimum?

**Short answer.** Budget exhaustion, tangency and suitable global shape.

**Defense.** Positive prices give a compact budget and monotonicity exhausts it. Strictly quasi-concave Cobb–Douglas preferences with positive weights select a unique interior optimum. A stationary point of an arbitrary function need not maximize.

p. 203 · (7-1), (7-2) · WEL-CONS-001

## 4. Why do identical prices allow different consumption?

**Short answer.** Prices align slopes, while tastes and income select levels.

**Defense.** Divide each regular household’s two first-order conditions. Both multipliers cancel separately. With unequal exponents and incomes the two bundles can differ even when each ratio equals the same relative price.

p. 203 · (7-2), (7-3) · WEL-CONS-002

## 5. Why reverse both axes for II?

**Short answer.** II holds the residual quantities.

**Defense.** A unit movement right raises I’s X by one and reduces II’s by one. Moving up does the same for Y. Reversing both directions preserves the negative slope of II’s indifference curve in the box.

p. 204 · (7-1), (7-5) · WEL-EDGE-001

## 6. Is a rate gap a feasible improvement?

**Short answer.** It indicates a direction under regular interior conditions.

**Defense.** Choose a transfer price between the two willingness-to-trade rates. A sufficiently small transfer then has opposite physical signs but positive first-order gains for both. At a boundary that direction can be unavailable.

p. 204 · (7-3), (7-5) · WEL-EDGE-002

## 7. Must both parties gain strictly?

**Short answer.** A strict gain for one and no loss for anyone suffice.

**Defense.** The final bilateral bundle improves both in this calibration. A move to an endpoint of the efficient individually rational segment can keep one party exactly indifferent. The intermediate keyboard edit is not itself the transaction.

p. 204 · (7-4), (7-5) · WEL-EDGE-003

## 8. Does moving the endowment move the contract curve?

**Short answer.** It changes participation floors, holding stocks and tastes fixed.

**Defense.** The Pareto set depends on feasible totals and preferences. Endowment A changes initial utilities, income at each price, the core and generally the competitive equilibrium.

p. 204 · (7-4), (7-5) · WEL-EDGE-004

## 9. Is every contract allocation a competitive equilibrium from A?

**Short answer.** A supporting budget through A is also needed.

**Defense.** In the symmetric 100 by 100 economy the diagonal is efficient. At prices one to one the household with initial (20,80) can spend 100. Buying (35,35) leaves 30 unspent despite local nonsatiation.

p. 204 · (7-4), (7-5) · WEL-EDGE-005

## 10. Can an unequal split be efficient?

**Short answer.** Yes, if a further gain requires a loss.

**Defense.** With aligned square-root preferences the diagonal exhausts the attainable index frontier. Moving both goods from the richer consumer lowers that person’s ranking. A redistribution can still be ethically preferred.

p. 208 · (7-5) · WEL-EDGE-006

## 11. Why are inputs negative?

**Short answer.** Signed quantities make profit one dot product.

**Defense.** Purchasing L costs wL. With net coordinate −L, the term w(−L) enters revenue negatively. Converting back to positive input coordinates requires a chain-rule sign change.

p. 205 · (7-6), (7-7) · WEL-PROD-001

## 12. How can cost minimization coexist with unbounded profit?

**Short answer.** A fixed target removes the scale decision.

**Defense.** At constant returns, unit cost c implies profit (p−c)Q less sunk charges. When p exceeds c, unrestricted scale increases profit indefinitely even though every finite target has a cheapest bundle.

p. 205 · (7-7), (7-9) · WEL-PROD-002

## 13. Is matching two technical rates enough to prove producer optimization?

**Short answer.** Each rate must also fit prices and global feasibility.

**Defense.** Two firms can share an equally wrong slope. Check each local rate against the price ratio and each profit against attainable alternatives, then impose market clearing.

p. 205 · (7-7), (7-8) · WEL-PROD-003

## 14. What is held fixed in the production box?

**Short answer.** Aggregate factor stocks and technology.

**Defense.** Firm II receives the inputs left by I. Isoquants through the reference point bound the changes that preserve both output levels. No output price is required to locate a physical improvement.

p. 205 · (7-8), (7-9) · WEL-PROD-004

## 15. Why does the production multiplier disappear?

**Short answer.** Both first-order equations contain the same shadow value.

**Defense.** An interior regular solution satisfies MP₁L=λMP₂L and MP₁K=λMP₂K. Dividing removes λ when denominators are nonzero. Binding bounds require complementary slackness.

p. 206 · (7-9) · WEL-PROD-005

## 16. Why is this PPF straight?

**Short answer.** Identical constant-returns technologies permit proportional splitting.

**Defense.** Cauchy–Schwarz bounds √(L₁K₁)+√(L₂K₂) by √((L₁+L₂)(K₁+K₂)). Equality holds for common input proportions. Different intensities can make the frontier curved.

p. 206 · (7-9), (7-11) · WEL-PPF-001

## 17. Which way should production move if RCS exceeds RPT?

**Short answer.** Increase j locally when feasible.

**Defense.** The household values another j above its cost in k. The opposite experiment, surrendering j, reports negative net output after compensation. The comparison presumes no other margins are disturbed.

p. 206 · (7-2), (7-7), (7-11) · WEL-GENERAL-001

## 18. Does a zero mix wedge ensure a unique product mix?

**Short answer.** Linear equal slopes may support an entire segment.

**Defense.** With U=mj+k and k=r(12−j), the objective is 12r+(m−r)j. At m=r every point on the illustrated frontier ties.

p. 206 · (7-11) · WEL-GENERAL-002

## 19. Can a derivative be multiplied by three exactly?

**Short answer.** Only under constant rates or equivalent integrated changes.

**Defense.** For a curved frontier integrate the transformation rate over the change in j. Do the same along the compensated indifference curve. Endpoint slopes alone give first-order approximations.

p. 206 · (7-11) · WEL-GENERAL-003

## 20. Why is marginal cost r divided by MP?

**Short answer.** An extra unit of output requires 1/MP additional input.

**Defense.** Differentiate q=f(X) on a regular increasing branch. Then d(rX)/dq=r/f′(X). At an interior profit maximum pMP=r, so p=MC. Fixed overhead vanishes from the derivative.

p. 207 · (7-10), (7-11) · WEL-PRICE-001

## 21. Can correct relative output prices mask a distortion?

**Short answer.** A common positive multiplier cancels from their ratio.

**Defense.** It survives in each comparison with the wage when the wage is fixed. With purely fixed supplies and no relevant outside margin, that particular distortion may be absent.

p. 207 · (7-12), (7-13), (7-14) · WEL-PRICE-002

## 22. Must labor supply rise with wages?

**Short answer.** Income and substitution effects can oppose each other.

**Defense.** The opportunity cost of leisure rises, but the household also owns a more valuable time endowment. For equal half powers and V=0, leisure equals T/2 at every positive wage.

p. 203 · (7-1), (7-2) · WEL-LABOR-001

## 23. Is the four-unit gain a monetary profit?

**Short answer.** It is a physical surplus after compensation.

**Defense.** In one hour technology supplies six units. A constant compensation rate of two makes the household indifferent. Four units remain to distribute if the conversion and transfer are feasible.

p. 207 · (7-13), (7-14) · WEL-LABOR-002

## 24. What fails at a stationary minimum?

**Short answer.** The curvature condition for maximization.

**Defense.** For f=(x−3)² the derivative vanishes at 3 and the second derivative is positive. Both endpoints yield larger values. The first-order equation alone does not distinguish this from −(x−3)².

p. 208 · (7-2), (7-7) · WEL-LIMIT-001

## 25. What replaces tangency for substitutes?

**Short answer.** Compare marginal value per dollar and use one-sided inequalities.

**Defense.** If a/pₓ exceeds b/pᵧ all spending goes to X. The excluded good would lower utility per reallocated dollar. At equality the complete budget edge is optimal.

p. 208 · (7-2) · WEL-LIMIT-002

## 26. Why not maximize the minimum automatically?

**Short answer.** Maximin is an extra social criterion.

**Defense.** It targets the worst normalized level, so the 50/50 point wins under the identity normalization. The Pareto criterion alone rules out no fully allocated split here.

p. 208 · (7-5) · WEL-LIMIT-003

## 27. Can an endpoint with zero consumption be efficient?

**Short answer.** Yes under the stipulated fixed-stock preferences.

**Defense.** If each person strictly prefers more of the sole good, helping the zero-holder requires removing some from the other. This argument need not extend to an index flat at the boundary of a multi-good economy.

p. 208 · (7-5) · WEL-LIMIT-004

## 28. Does the First Welfare Theorem universally require convexity?

**Short answer.** No. The expenditure contradiction can work without it.

**Defense.** Under local nonsatiation and global price-taking optimization, weak improvements cannot cost less and strict ones cost more. Summing contradicts feasibility and firm profit maximization. Convexity often helps existence or decentralization in the reverse direction.

p. 206 · (7-5), (7-9), (7-11) · WEL-SUMMARY-001

## 29. Is a nonclearing price mathematically invalid?

**Short answer.** No. Trial prices indicate excess demand.

**Defense.** For D=100−2P and S=20+2P a rise in P reduces D−S by four units per dollar. Its zero is 20. Dynamics require a separate adjustment rule.

p. 95 · (7-10) · WEL-MARKET-001

## 30. Does fixed cost shift marginal cost?

**Short answer.** Sunk fixed cost drops out under differentiation.

**Defense.** At positive output fixed cost divided by output enters AC. An avoidable charge can affect participation. Under the exercise’s sunk cost assumption it leaves the conditional marginal incentive unchanged.

p. 207 · (7-7), (7-10) · WEL-COST-001

# 15. Common Mistakes and Misconceptions

| Confusion | Precise correction |
|---|---|
| Efficiency and equity | An efficient 99/1 split can violate an explicitly chosen fairness criterion. |
| Improvement and optimum | One is a comparison, the other excludes all dominating alternatives. |
| Efficiency and equilibrium | A fixed endowment constrains the budget through the initial point. |
| FOCs and sufficiency | Use global support, shape restrictions or direct comparison. |
| Local and global | A nearby maximum can lose to a distant feasible boundary. |
| MRS, MRTS and MRT | Compare two goods in tastes, two inputs in production, or two outputs along the frontier respectively. Keep the denominator good fixed. |
| Ordinal and interpersonal | Independent monotone transformations preserve rankings and can change numerical gaps arbitrarily. |
| Proportional and cost prices | Equal ratios leave a multiplier undetermined. Test the retained factor. |
| Interior and corner | An excluded good permits a one-sided inequality. A kink may have no unique slope. |
| Physical and monetary cost | 1/MP counts input units. Multiply by r for currency. |
| A, D, S and E | Reference allocation, current trial, constrained optimum, and clearing allocation have distinct meanings. |
| Letter k | Use κ for the multiplier when k indexes a commodity. |
| Surplus and welfare | A physical remainder permits compensation under the stated assumptions. It is not a cardinal measure of aggregate happiness. |

# 16. Visual Asset Reference

The optional asset generator creates these .svg and .png files in presentation_assets and a ZIP archive. For a single figure, use the graph export controls. Each is 1920 × 1080, white background. Use SVG for scaling and the matching PNG for compatibility. The generator inserts the live SVG geometry into a slide-sized frame, adds the legend and selected model results, then rasterizes locally. SHA-256 digests and raw numerical states are in manifest.json. Step 00 is initial.

| Asset | SVG | PNG | Graph | Scenario | Equation | Slide | Description |
|---|---|---|---|---|---|---|---|
| Pareto improvement versus welfare ambiguity | WEL-INTRO-001-step-00.svg | WEL-INTRO-001-step-00.png | utility-frontier | WEL-INTRO-001 | Unnumbered discussion | S01 | Distinguish a unanimous weak gain from a redistributive conflict. |
| Pareto improvement versus welfare ambiguity | WEL-INTRO-001-step-01.svg | WEL-INTRO-001-step-01.png | utility-frontier | WEL-INTRO-001 | Unnumbered discussion | S01 | Move vertically to the frontier. II receives the unused units and I keeps 40. |
| Pareto improvement versus welfare ambiguity | WEL-INTRO-001-step-02.svg | WEL-INTRO-001-step-02.png | utility-frontier | WEL-INTRO-001 | Unnumbered discussion | S01 | Move southeast along the frontier. I gains only by taking units from II. |
| Ordinal utility and interpersonal comparison | WEL-UTILITY-001-step-00.svg | WEL-UTILITY-001-step-00.png | ordinal-ranking | WEL-UTILITY-001 | (7-1) | S02 | Separate a ranking from its numerical representation. |
| Ordinal utility and interpersonal comparison | WEL-UTILITY-001-step-01.svg | WEL-UTILITY-001-step-01.png | ordinal-ranking | WEL-UTILITY-001 | (7-1) | S02 | Rescale the ranking. The blue optimum remains in place. |
| Ordinal utility and interpersonal comparison | WEL-UTILITY-001-step-02.svg | WEL-UTILITY-001-step-02.png | ordinal-ranking | WEL-UTILITY-001 | (7-1) | S02 | Translate the index. The displayed levels change again without moving demand. |
| Consumer utility maximization | WEL-CONS-001-step-00.svg | WEL-CONS-001-step-00.png | utility-maximization | WEL-CONS-001 | (7-1), (7-2) | S03 | Derive the interior choice and verify its budget. |
| Consumer utility maximization | WEL-CONS-001-step-01.svg | WEL-CONS-001-step-01.png | utility-maximization | WEL-CONS-001 | (7-1), (7-2) | S03 | The budget expands parallel to itself and the optimal bundle moves out. |
| Consumer utility maximization | WEL-CONS-001-step-02.svg | WEL-CONS-001-step-02.png | utility-maximization | WEL-CONS-001 | (7-1), (7-2) | S03 | The budget rotates inward around the Y intercept. The consumer buys less X. |
| Equality of marginal rates of substitution | WEL-CONS-002-step-00.svg | WEL-CONS-002-step-00.png | common-prices | WEL-CONS-002 | (7-2), (7-3) | S04 | Separate equality of marginal rates from equality of quantities. |
| Equality of marginal rates of substitution | WEL-CONS-002-step-01.svg | WEL-CONS-002-step-01.png | common-prices | WEL-CONS-002 | (7-2), (7-3) | S04 | Move II to a higher parallel budget line. Both slopes stay aligned. |
| Equality of marginal rates of substitution | WEL-CONS-002-step-02.svg | WEL-CONS-002-step-02.png | common-prices | WEL-CONS-002 | (7-2), (7-3) | S04 | Both budgets flatten. Compare the new common substitution rate. |
| Construction of the consumption Edgeworth box | WEL-EDGE-001-step-00.svg | WEL-EDGE-001-step-00.png | consumption-edgeworth | WEL-EDGE-001 | (7-1), (7-5) | S05 | Read resources from opposite origins. |
| Construction of the consumption Edgeworth box | WEL-EDGE-001-step-01.svg | WEL-EDGE-001-step-01.png | consumption-edgeworth | WEL-EDGE-001 | (7-1), (7-5) | S05 | Read the new width in units. The two X quantities still add to the width. |
| Construction of the consumption Edgeworth box | WEL-EDGE-001-step-02.svg | WEL-EDGE-001-step-02.png | consumption-edgeworth | WEL-EDGE-001 | (7-1), (7-5) | S05 | Read II from the northeast. The two Y quantities sum to the new height. |
| Inefficient initial allocation | WEL-EDGE-002-step-00.svg | WEL-EDGE-002-step-00.png | consumption-edgeworth | WEL-EDGE-002 | (7-3), (7-5) | Backup P1 | Locate the gains that remain at the endowment. |
| Inefficient initial allocation | WEL-EDGE-002-step-01.svg | WEL-EDGE-002-step-01.png | consumption-edgeworth | WEL-EDGE-002 | (7-3), (7-5) | Backup P1 | Move D left. The two rates separate. |
| Inefficient initial allocation | WEL-EDGE-002-step-02.svg | WEL-EDGE-002-step-02.png | consumption-edgeworth | WEL-EDGE-002 | (7-3), (7-5) | Backup P1 | D coincides with A. Follow the opposing contours into the lens. |
| Mutually beneficial exchange | WEL-EDGE-003-step-00.svg | WEL-EDGE-003-step-00.png | consumption-edgeworth | WEL-EDGE-003 | (7-4), (7-5) | S06 | Demonstrate a trade from A to an interior core point. |
| Mutually beneficial exchange | WEL-EDGE-003-step-01.svg | WEL-EDGE-003-step-01.png | consumption-edgeworth | WEL-EDGE-003 | (7-4), (7-5) | S06 | Move horizontally as a coordinate edit. This intermediate bundle harms II. |
| Mutually beneficial exchange | WEL-EDGE-003-step-02.svg | WEL-EDGE-003-step-02.png | consumption-edgeworth | WEL-EDGE-003 | (7-4), (7-5) | S06 | Finish the joint trade. Compare both levels with A, not just the preceding edit. |
| Pareto-improvement region | WEL-EDGE-004-step-00.svg | WEL-EDGE-004-step-00.png | consumption-edgeworth | WEL-EDGE-004 | (7-4), (7-5) | Backup P1 | Identify what determines the lens and core. |
| Pareto-improvement region | WEL-EDGE-004-step-01.svg | WEL-EDGE-004-step-01.png | consumption-edgeworth | WEL-EDGE-004 | (7-4), (7-5) | Backup P1 | Shift the endowment left. The initial utility floors and lens change. |
| Pareto-improvement region | WEL-EDGE-004-step-02.svg | WEL-EDGE-004-step-02.png | consumption-edgeworth | WEL-EDGE-004 | (7-4), (7-5) | Backup P1 | Restore opposing scarcity. The lens widens around the diagonal. |
| Contract curve and tangency | WEL-EDGE-005-step-00.svg | WEL-EDGE-005-step-00.png | consumption-edgeworth | WEL-EDGE-005 | (7-4), (7-5) | Backup P1 | Explain why a contract point may be rejected. |
| Contract curve and tangency | WEL-EDGE-005-step-01.svg | WEL-EDGE-005-step-01.png | consumption-edgeworth | WEL-EDGE-005 | (7-4), (7-5) | Backup P1 | Move D closer to the gold locus. A rate gap remains. |
| Contract curve and tangency | WEL-EDGE-005-step-02.svg | WEL-EDGE-005-step-02.png | consumption-edgeworth | WEL-EDGE-005 | (7-4), (7-5) | Backup P1 | D reaches the diagonal. Both rates are one, but D falls outside the core. |
| Efficient but unequal allocation | WEL-EDGE-006-step-00.svg | WEL-EDGE-006-step-00.png | consumption-edgeworth | WEL-EDGE-006 | (7-5) | Backup P1 | Distinguish efficiency from fairness in the box. |
| Efficient but unequal allocation | WEL-EDGE-006-step-01.svg | WEL-EDGE-006-step-01.png | consumption-edgeworth | WEL-EDGE-006 | (7-5) | Backup P1 | Move right. This is only the first coordinate of the proposed split. |
| Efficient but unequal allocation | WEL-EDGE-006-step-02.svg | WEL-EDGE-006-step-02.png | consumption-edgeworth | WEL-EDGE-006 | (7-5) | Backup P1 | Reach the upper part of the diagonal. Test efficiency and participation separately. |
| Production and marginal products | WEL-PROD-001-step-00.svg | WEL-PROD-001-step-00.png | net-output | WEL-PROD-001 | (7-6), (7-7) | S07 | Translate positive inputs into signed net quantities. |
| Production and marginal products | WEL-PROD-001-step-01.svg | WEL-PROD-001-step-01.png | net-output | WEL-PROD-001 | (7-6), (7-7) | S07 | The target isoquant shifts outward. The conditional input bundle expands. |
| Production and marginal products | WEL-PROD-001-step-02.svg | WEL-PROD-001-step-02.png | net-output | WEL-PROD-001 | (7-6), (7-7) | S07 | Higher productivity brings the isoquant back inward and raises marginal products at the same input mix. |
| Cost minimization | WEL-PROD-002-step-00.svg | WEL-PROD-002-step-00.png | cost-minimum | WEL-PROD-002 | (7-7), (7-9) | S08 | Derive conditional demand and minimum cost. |
| Cost minimization | WEL-PROD-002-step-01.svg | WEL-PROD-002-step-01.png | cost-minimum | WEL-PROD-002 | (7-7), (7-9) | S08 | The isocost flattens. At tangency labor replaces capital. |
| Cost minimization | WEL-PROD-002-step-02.svg | WEL-PROD-002-step-02.png | cost-minimum | WEL-PROD-002 | (7-7), (7-9) | S08 | Shift to a higher isoquant along the expansion ray. Unit cost remains fixed. |
| Equality of technical substitution rates | WEL-PROD-003-step-00.svg | WEL-PROD-003-step-00.png | common-rates | WEL-PROD-003 | (7-7), (7-8) | S09 | Compare two local transformation conditions. |
| Equality of technical substitution rates | WEL-PROD-003-step-01.svg | WEL-PROD-003-step-01.png | common-rates | WEL-PROD-003 | (7-7), (7-8) | S09 | Bring the two test points together. Local slopes still differ. |
| Equality of technical substitution rates | WEL-PROD-003-step-02.svg | WEL-PROD-003-step-02.png | common-rates | WEL-PROD-003 | (7-7), (7-8) | S09 | Align the two isoquants and both price slopes at the test point. |
| Production Edgeworth box | WEL-PROD-004-step-00.svg | WEL-PROD-004-step-00.png | production-edgeworth | WEL-PROD-004 | (7-8), (7-9) | Backup P2 | Read input feasibility and gains from specialization. |
| Production Edgeworth box | WEL-PROD-004-step-01.svg | WEL-PROD-004-step-01.png | production-edgeworth | WEL-PROD-004 | (7-8), (7-9) | Backup P2 | Transfer labor to I. Capital shares are unchanged. |
| Production Edgeworth box | WEL-PROD-004-step-02.svg | WEL-PROD-004-step-02.png | production-edgeworth | WEL-PROD-004 | (7-8), (7-9) | Backup P2 | Transfer capital in the opposite direction. Both outputs exceed the initial 40. |
| Production contract curve | WEL-PROD-005-step-00.svg | WEL-PROD-005-step-00.png | production-edgeworth | WEL-PROD-005 | (7-9) | S10 | Eliminate the multiplier and test the factor mix. |
| Production contract curve | WEL-PROD-005-step-01.svg | WEL-PROD-005-step-01.png | production-edgeworth | WEL-PROD-005 | (7-9) | S10 | Bring labor shares to equality. The capital gap remains. |
| Production contract curve | WEL-PROD-005-step-02.svg | WEL-PROD-005-step-02.png | production-edgeworth | WEL-PROD-005 | (7-9) | S10 | Reach the efficient diagonal and compare both MRTS values. |
| Production possibility frontier | WEL-PPF-001-step-00.svg | WEL-PPF-001-step-00.png | production-frontier | WEL-PPF-001 | (7-9), (7-11) | S11 | Map feasible factor allocations to output pairs. |
| Production possibility frontier | WEL-PPF-001-step-01.svg | WEL-PPF-001-step-01.png | production-frontier | WEL-PPF-001 | (7-9), (7-11) | S11 | Watch the output point move inside the feasible triangle. |
| Production possibility frontier | WEL-PPF-001-step-02.svg | WEL-PPF-001-step-02.png | production-frontier | WEL-PPF-001 | (7-9), (7-11) | S11 | The point reaches the frontier. Total output rises from 80 at the start to 100. |
| Mismatch between RCS and RPT | WEL-GENERAL-001-step-00.svg | WEL-GENERAL-001-step-00.png | product-mix | WEL-GENERAL-001 | (7-2), (7-7), (7-11) | Backup P2 | Read the direction of a beneficial product conversion. |
| Mismatch between RCS and RPT | WEL-GENERAL-001-step-01.svg | WEL-GENERAL-001-step-01.png | product-mix | WEL-GENERAL-001 | (7-2), (7-7), (7-11) | Backup P2 | Steepen the production line. The vertical gap turns positive. |
| Mismatch between RCS and RPT | WEL-GENERAL-001-step-02.svg | WEL-GENERAL-001-step-02.png | product-mix | WEL-GENERAL-001 | (7-2), (7-7), (7-11) | Backup P2 | Steepen the indifference line beyond the transformation rate. The gain changes sign. |
| Restoration of product-mix efficiency | WEL-GENERAL-002-step-00.svg | WEL-GENERAL-002-step-00.png | product-mix | WEL-GENERAL-002 | (7-11) | Backup P2 | Restore equality of the rates. |
| Restoration of product-mix efficiency | WEL-GENERAL-002-step-01.svg | WEL-GENERAL-002-step-01.png | product-mix | WEL-GENERAL-002 | (7-11) | Backup P2 | The red segment shortens. |
| Restoration of product-mix efficiency | WEL-GENERAL-002-step-02.svg | WEL-GENERAL-002-step-02.png | product-mix | WEL-GENERAL-002 | (7-11) | Backup P2 | The two lines coincide and the surplus vanishes. |
| Three units for two · page 206 | WEL-GENERAL-003-step-00.svg | WEL-GENERAL-003-step-00.png | product-mix | WEL-GENERAL-003 | (7-11) | S12 | Reconstruct the authors’ constant-rate example. |
| Three units for two · page 206 | WEL-GENERAL-003-step-01.svg | WEL-GENERAL-003-step-01.png | product-mix | WEL-GENERAL-003 | (7-11) | S12 | Move B one more unit left. Both vertical changes scale linearly. |
| Three units for two · page 206 | WEL-GENERAL-003-step-02.svg | WEL-GENERAL-003-step-02.png | product-mix | WEL-GENERAL-003 | (7-11) | S12 | Mark two units produced, one required and one left over. |
| Competitive marginal cost pricing | WEL-PRICE-001-step-00.svg | WEL-PRICE-001-step-00.png | competitive-pricing | WEL-PRICE-001 | (7-10), (7-11) | S13 | Check two value products at a common factor price. |
| Competitive marginal cost pricing | WEL-PRICE-001-step-01.svg | WEL-PRICE-001-step-01.png | competitive-pricing | WEL-PRICE-001 | (7-10), (7-11) | S13 | Set j at unit cost. Its value product now equals the wage. |
| Competitive marginal cost pricing | WEL-PRICE-001-step-02.svg | WEL-PRICE-001-step-02.png | competitive-pricing | WEL-PRICE-001 | (7-10), (7-11) | S13 | The price point reaches MC. Both factor conditions hold. |
| Proportional pricing distortion | WEL-PRICE-002-step-00.svg | WEL-PRICE-002-step-00.png | proportional-pricing | WEL-PRICE-002 | (7-12), (7-13), (7-14) | S14 | Show why one output ratio cannot identify absolute marginal cost pricing. |
| Proportional pricing distortion | WEL-PRICE-002-step-01.svg | WEL-PRICE-002-step-01.png | proportional-pricing | WEL-PRICE-002 | (7-12), (7-13), (7-14) | S14 | Move P out along the cost ray. The relative price is unchanged. |
| Proportional pricing distortion | WEL-PRICE-002-step-02.svg | WEL-PRICE-002-step-02.png | proportional-pricing | WEL-PRICE-002 | (7-12), (7-13), (7-14) | S14 | Triple both prices. Compare the unchanged ratio with the lower real wage. |
| Labor–leisure choice | WEL-LABOR-001-step-00.svg | WEL-LABOR-001-step-00.png | work-choice | WEL-LABOR-001 | (7-1), (7-2) | Backup P3 | Compute optimal hours under a time endowment. |
| Labor–leisure choice | WEL-LABOR-001-step-01.svg | WEL-LABOR-001-step-01.png | work-choice | WEL-LABOR-001 | (7-1), (7-2) | Backup P3 | The line pivots about full leisure. At this calibration hours rise. |
| Labor–leisure choice | WEL-LABOR-001-step-02.svg | WEL-LABOR-001-step-02.png | work-choice | WEL-LABOR-001 | (7-1), (7-2) | Backup P3 | Lower the intercept. With no other income these equal weights imply half the time in work. |
| One additional hour · page 207 | WEL-LABOR-002-step-00.svg | WEL-LABOR-002-step-00.png | labor-wedge | WEL-LABOR-002 | (7-13), (7-14) | S15 | Quantify the retained-factor distortion. |
| One additional hour · page 207 | WEL-LABOR-002-step-01.svg | WEL-LABOR-002-step-01.png | labor-wedge | WEL-LABOR-002 | (7-13), (7-14) | S15 | Separate compensation from production at one hour left of A. |
| One additional hour · page 207 | WEL-LABOR-002-step-02.svg | WEL-LABOR-002-step-02.png | labor-wedge | WEL-LABOR-002 | (7-13), (7-14) | S15 | The real wage falls to two. Read the red four-unit segment. |
| Failure of second-order conditions | WEL-LIMIT-001-step-00.svg | WEL-LIMIT-001-step-00.png | stationary-points | WEL-LIMIT-001 | (7-2), (7-7) | S16 | Reject stationarity as a sufficient test. |
| Failure of second-order conditions | WEL-LIMIT-001-step-01.svg | WEL-LIMIT-001-step-01.png | stationary-points | WEL-LIMIT-001 | (7-2), (7-7) | S16 | Flatten the quadratic completely. Every feasible point ties. |
| Failure of second-order conditions | WEL-LIMIT-001-step-02.svg | WEL-LIMIT-001-step-02.png | stationary-points | WEL-LIMIT-001 | (7-2), (7-7) | S16 | Reverse curvature. The old maximum becomes a minimum. |
| Corner solutions | WEL-LIMIT-002-step-00.svg | WEL-LIMIT-002-step-00.png | utility-maximization | WEL-LIMIT-002 | (7-2) | S17 | Compare utility per dollar at both endpoints. |
| Corner solutions | WEL-LIMIT-002-step-01.svg | WEL-LIMIT-002-step-01.png | utility-maximization | WEL-LIMIT-002 | (7-2) | S17 | The linear contour coincides with the budget. All budget points tie. |
| Corner solutions | WEL-LIMIT-002-step-02.svg | WEL-LIMIT-002-step-02.png | utility-maximization | WEL-LIMIT-002 | (7-2) | S17 | The best bundle switches to the horizontal intercept. |
| Efficiency versus equity | WEL-LIMIT-003-step-00.svg | WEL-LIMIT-003-step-00.png | utility-frontier | WEL-LIMIT-003 | (7-5) | S18 | Contrast resource exhaustion and distributive judgments. |
| Efficiency versus equity | WEL-LIMIT-003-step-01.svg | WEL-LIMIT-003-step-01.png | utility-frontier | WEL-LIMIT-003 | (7-5) | S18 | Move along the frontier while reducing II’s level. |
| Efficiency versus equity | WEL-LIMIT-003-step-02.svg | WEL-LIMIT-003-step-02.png | utility-frontier | WEL-LIMIT-003 | (7-5) | S18 | Near the corner the minimum falls to one. The total stays fixed. |
| Multiple Pareto-efficient allocations | WEL-LIMIT-004-step-00.svg | WEL-LIMIT-004-step-00.png | utility-frontier | WEL-LIMIT-004 | (7-5) | Backup P3 | Show that no split on the frontier dominates another. |
| Multiple Pareto-efficient allocations | WEL-LIMIT-004-step-01.svg | WEL-LIMIT-004-step-01.png | utility-frontier | WEL-LIMIT-004 | (7-5) | Backup P3 | Reach the extreme endpoint with zero for II. |
| Multiple Pareto-efficient allocations | WEL-LIMIT-004-step-02.svg | WEL-LIMIT-004-step-02.png | utility-frontier | WEL-LIMIT-004 | (7-5) | Backup P3 | Return to equality. Compare the losses and gains across people. |
| Three efficiency conditions | WEL-SUMMARY-001-step-00.svg | WEL-SUMMARY-001-step-00.png | three-margins | WEL-SUMMARY-001 | (7-5), (7-9), (7-11) | S19 | Check consumption, production and mix separately. |
| Three efficiency conditions | WEL-SUMMARY-001-step-01.svg | WEL-SUMMARY-001-step-01.png | three-margins | WEL-SUMMARY-001 | (7-5), (7-9), (7-11) | S19 | Align household rates. Production and mix gaps remain. |
| Three efficiency conditions | WEL-SUMMARY-001-step-02.svg | WEL-SUMMARY-001-step-02.png | three-margins | WEL-SUMMARY-001 | (7-5), (7-9), (7-11) | S19 | Align factory rates. The mix gap remains. |
| Three efficiency conditions | WEL-SUMMARY-001-step-03.svg | WEL-SUMMARY-001-step-03.png | three-margins | WEL-SUMMARY-001 | (7-5), (7-9), (7-11) | S19 | Close the product gap. All three diagnostics are now zero. |
| Competitive market clearing | WEL-MARKET-001-step-00.svg | WEL-MARKET-001-step-00.png | commodity-market | WEL-MARKET-001 | (7-10) | Backup P2 | Locate the competitive intersection. |
| Competitive market clearing | WEL-MARKET-001-step-01.svg | WEL-MARKET-001-step-01.png | commodity-market | WEL-MARKET-001 | (7-10) | Backup P2 | The trial price now gives excess supply. |
| Competitive market clearing | WEL-MARKET-001-step-02.svg | WEL-MARKET-001-step-02.png | commodity-market | WEL-MARKET-001 | (7-10) | Backup P2 | The trial line crosses E. Demand and supply both equal 60. |
| Marginal and average cost | WEL-COST-001-step-00.svg | WEL-COST-001-step-00.png | cost-schedules | WEL-COST-001 | (7-7), (7-10) | Backup P2 | Separate sunk cost and marginal incentives. |
| Marginal and average cost | WEL-COST-001-step-01.svg | WEL-COST-001-step-01.png | cost-schedules | WEL-COST-001 | (7-7), (7-10) | Backup P2 | Read the lower average fixed cost at a larger output. |
| Marginal and average cost | WEL-COST-001-step-02.svg | WEL-COST-001-step-02.png | cost-schedules | WEL-COST-001 | (7-7), (7-10) | Backup P2 | The wage raises unit variable cost and marginal cost. |

# 17. Verification and Limitations

All fourteen printed equations were checked against the selected DjVu images in the project source register. Original partial-derivative indices and the ambiguous k are explained in sections 2 and 3. The application uses positive own marginals, positive slope magnitudes, and κ in modern notation. The two numerical examples use constant rates. No additional diagrams or parameter choices are attributed to the authors.

The local script harness calculates 30 initial states and 61 cumulative actions with the actual laboratory functions. It checks active fields, domain admission, graph selection, numerical replay and export consistency. The VM uses a minimal document substitute. It cannot certify pointer behavior, focus and clipping in a full browser. Chrome startup is restricted in this environment. A real four-resolution browser rehearsal remains necessary. The presentation package includes stills for every scripted state.

Custom functions use a finite grid and numerical derivatives. Kinks, ties, singular matrices, zero prices and non-convex technologies require separate arguments. The plotted contract curve for nonsmooth cases is sampled and may omit parts of a set-valued locus. The heatmap uses finite sampling. Slider windows can be narrower than feasible domains. The guide covers the model families and default axes, not every possible custom expression. The summary combines three separate experiments, without claiming a jointly solved general equilibrium. Source verification covers the selected material only.

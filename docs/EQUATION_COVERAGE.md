# Equation coverage

Henderson & Quandt, Chapter 7, Welfare Economics, §7-1, The Efficiency of Perfect Competition. Page references use printed numbers. All fourteen originals were compared with the DjVu images. Displayed slash notation groups the numerator and denominator. For the parallel MathML and scope restrictions see data/atlas.js.

Page | Equation | Original | Modern | Lab | Visualization | Prerequisites | Status
---|---|---|---|---|---|---|---
p. 203 | (7-1) | Uᵢ = Uᵢ(qᵢ₁, … , qᵢₘ) | uᵢ(xᵢ),  xᵢ ∈ ℝ₊ᵐ | vector | N-good slice, contour and surface | Ordinal rankings, Resource feasibility | Source verified · JS view tested
p. 203 | (7-2) | −∂qᵢₖ/∂qᵢⱼ = pⱼ/pₖ | MRSⱼₖ = MUⱼ/MUₖ = pⱼ/pₖ | consumer | Budget, Marshallian choice, gradient | MRS · RCS, Common prices, Curvature tests | Source verified · JS view tested
p. 203 | (7-3) | −∂qᵢₖ/∂qᵢⱼ = −∂qₕₖ/∂qₕⱼ | MRSⁱⱼₖ = MRSʰⱼₖ | pair | Two independent optimizers | (7-2) Consumer optimization | Source verified · JS view tested
p. 203 | (7-4) | ∂U₁*/∂q₁₁ = ∂U₁/∂q₁₁ − λ ∂U₂/∂q₁₁ = 0<br>∂U₁*/∂q₁₂ = ∂U₁/∂q₁₂ − λ ∂U₂/∂q₁₂ = 0<br>∂U₁*/∂λ = U₂(q₁⁰−q₁₁, q₂⁰−q₁₂) − U₂⁰ = 0 | ∇u₁(x) = λ∇u₂(Q−x),  u₂(Q−x) = ū₂ | plan | Planner and multiplier | (7-1) Individual utility, Resource feasibility, Lagrange method | Source verified · JS view tested
p. 203 | (7-5) | (∂U₁/∂q₁₁)/(∂U₁/∂q₁₂) = (∂U₂/∂q₁₁)/(∂U₂/∂q₁₂) | MU₁₁/MU₁₂ = MU₂₁/MU₂₂ | exchange | Figure 7-1 and exchange test | (7-3) Common substitution rates, (7-4) Constrained exchange | Source verified · JS view tested
p. 205 | (7-6) | Fₕ(qₕ₁, … , qₕₘ) = 0 | Fₕ(−L, −K, Q) = Q − fₕ(L,K) = 0 | net | Isoquant, net vector and cost | Resource feasibility | Source verified · JS view tested
p. 205 | (7-7) | −∂qₕₖ/∂qₕⱼ = pⱼ/pₖ | Fⱼ/Fₖ = pⱼ/pₖ | rates | Three signed rate cases | (7-6) Signed net output, Technical substitution, Lagrange method, Common prices | Source verified · JS view tested
p. 205 | (7-8) | −∂qₕₖ/∂qₕⱼ = −∂qᵢₖ/∂qᵢⱼ | RTSʰ = RTSⁱ,  RPTʰ = RPTⁱ or MPʰ = MPⁱ | firms | Technology comparison | (7-7) Producer optimization | Source verified · JS view tested
p. 206 | (7-9) | (∂f₁/∂x₁₁)/(∂f₁/∂x₁₂) = (∂f₂/∂x₁₁)/(∂f₂/∂x₁₂) | MP₁₁/MP₁₂ = MP₂₁/MP₂₂ | production | Production box and output frontier | (7-8) Common producer rates, Resource feasibility, Lagrange method | Source verified · JS view tested
p. 207 | (7-10) | pⱼ = r/MPⱼ     pₖ = r/MPₖ | pᵢ MPᵢ = r = MCᵢ MPᵢ | pricing | Price ray and input demand | (7-7) Producer optimization, Marginal cost | Source verified · JS view tested
p. 207 | (7-11) | RCS = pⱼ/pₖ = (r/MPⱼ)/(r/MPₖ)<br>= (1/MPⱼ)/(1/MPₖ) = (marginal cost of Qⱼ in terms of X)/(marginal cost of Qₖ in terms of X) = RPT | MRS = pⱼ/pₖ = MCⱼ/MCₖ = MRT | chain | Animated cost chain | (7-2) Consumer optimization, (7-7) Producer optimization, (7-10) Competitive factor pricing, Common prices | Source verified · JS view tested
p. 207 | (7-12) | pⱼ/pₖ = (r/MPⱼ)/(r/MPₖ) | pⱼ/pₖ = MCⱼ/MCₖ | relative | Output ratios and wedge | (7-11) The efficiency chain | Source verified · JS view tested
p. 207 | (7-13) | pⱼ = k r/MPⱼ    (j = 1, … , m) | pⱼ = κ MCⱼ | markup | Multiplier and cost ray | (7-12) Relative marginal costs | Source verified · JS view tested
p. 207 | (7-14) | r/pⱼ = (1/k) MPⱼ | w/p = MPᴸ/κ | labor | One-hour compensation diagram | (7-13) Proportional pricing, (7-2) Consumer optimization | Source verified · JS view tested

## Commentary and qualifications

### (7-1) Individual utility

i identifies a consumer. qᵢₖ is consumption of good k. The first s of m goods are retained primary factors.

Start with the endowment of each factor. Subtract sales and add purchases. Append the quantities of produced goods. Apply the individual ranking function to this vector. This is a definition.

Static, independent preferences. Scales may differ across people.

### (7-2) Consumer optimization

i consumes quantities q of goods j and k at prices p. MU is own marginal utility.

Maximize U with p·q ≤ I. Local nonsatiation exhausts income. Form U+λ(I−p·q). Differentiate to obtain Uⱼ=λpⱼ and Uₖ=λpₖ. Divide. Along dU=0, Uⱼdqⱼ+Uₖdqₖ=0, giving the printed slope.

Interior differentiable optimum, positive prices and MUₖ, sufficient curvature. At corners use one-sided conditions.

### (7-3) Common substitution rates

i,h are any of n consumers. j,k index the same two goods among m.

Apply (7-2) separately to i and h. Both ratios equal pⱼ/pₖ even when incomes differ. Eliminate the common price ratio by transitivity. Market clearing is a separate test.

Both households optimize at smooth interior bundles. Rationing or different taxes can break the result.

### (7-4) Constrained exchange

qⱼ⁰ is total supply. q₁ⱼ goes to I. U₂⁰ is II’s utility floor. λ is the cost in I’s utility per unit increase in the floor.

Substitute q₂ⱼ=qⱼ⁰−q₁ⱼ. Form U₁*=U₁+λ[U₂(Q−x)−ū₂]. For each j the residual quantity changes by −1, so ∂U₂(Q−x)/∂xⱼ=−MU₂ⱼ. Set both quantity derivatives and the multiplier derivative to zero. The printed second-agent subscripts denote argument positions after extracting the sign.

Feasible regular constraint. For a weak floor λ ≥ 0 and λ(u₂−ū₂)=0. Boundaries require inequalities.

### (7-5) Consumption efficiency

MUᵢⱼ is the derivative with respect to person i’s own good j. In print the second ratio uses the coordinates of I.

From (7-4), MU₁₁=λMU₂₁ and MU₁₂=λMU₂₂. Divide the first by the second and cancel nonzero λ. For Cobb–Douglas preferences solve (a/b)y/x=(c/d)(Y−y)/(X−x) for y. Compare this condition with (7-3).

Positive marginal utilities and regularity. Global efficiency requires ruling out feasible improvements. Kinks need a direct test.

### (7-6) Signed net output

h indexes firms. qₕₖ=−xₕₖ for input k ≤ s. Outputs k > s are positive.

Write Q=f(L,K). Move f to the left. Replace L and K by the negatives of their net outputs. Then p·q=pQ−wL−rK. This is a change of variables.

A differentiable frontier represents technical efficiency. Interior feasible points may have slack.

### (7-7) Producer optimization

h is a firm. q are signed net quantities. Fⱼ is the jth partial. p are output or input prices.

Maximize Σpᵢqᵢ subject to F=0. Form J=p·q+λF. Set pⱼ+λFⱼ=pₖ+λFₖ=0 and divide. Since Fⱼdqⱼ+Fₖdqₖ=0 the derivative is −Fⱼ/Fₖ. For an input, dqⱼ=−dxⱼ changes the sign once.

Regular smooth interior profit maximum at common positive prices. Check existence and curvature.

### (7-8) Common producer rates

h,i are two of N firms. j,k are the same pair of activities among m.

For each firm set its signed slope equal to the same ratio by (7-7). Eliminate prices. For two inputs this equates MP ratios. For two outputs it equates opportunity costs. For a single input and output it equates marginal products.

Both activities must be used at interior optima by both firms. Specialization changes equalities to inequalities.

### (7-9) Production efficiency

xᵢⱼ is firm i’s input j. xⱼ⁰ is its total supply. q₂⁰ fixes firm II’s output. fᵢ gives output.

Maximize f₁(x) with f₂(X−x)=q₂⁰. Form L=f₁+λ[f₂(X−x)−q₂⁰]. Each residual input has derivative −1. Thus L₁=MP₁₁−λMP₂₁=0, L₂=MP₁₂−λMP₂₂=0, Lλ=f₂−q₂⁰=0. Divide to eliminate λ. The book sums outputs of the same good. Distinct goods give the frontier extension.

Smooth interior, positive products and suitable curvature. The printed second ratio uses firm I’s coordinates.

### (7-10) Competitive factor pricing

r prices the common factor X. MPⱼ and MPₖ are its marginal products in each use. p prices output.

Differentiate πᵢ=pᵢfᵢ(Xᵢ)−rXᵢ. Set pᵢfᵢ′−r=0. Divide by fᵢ′=MPᵢ. Since dXᵢ/dqᵢ=1/MPᵢ, marginal cost is r/MPᵢ.

Interior variable input, price taking and positive MP. Fixed constraints can introduce scarcity rents.

### (7-11) The efficiency chain

RCS is willingness to trade j for k in k per j. RPT is the technological cost in the same units. X costs r.

Start from (7-2). Insert both output prices from (7-10). Cancel r. Producing one more j uses 1/MPⱼ units of X, losing MPₖ/MPⱼ of k. This is the negative frontier slope from (3-47).

Shared factor price, clearing markets, no unpriced spillovers. Other feasibility and optimality tests still apply.

### (7-12) Relative marginal costs

j,k index outputs. r is factor price and MP denotes output per extra input.

Write pⱼ=κⱼMCⱼ and pₖ=κₖMCₖ. Divide to obtain (κⱼ/κₖ)(MCⱼ/MCₖ). Equality with the marginal cost ratio requires κⱼ=κₖ. See the page 207 footnote.

Strictly positive marginal costs and prices. Separate distortions need not cancel.

### (7-13) Proportional pricing

k here is a multiplier, written κ to distinguish it from a commodity index. j ranges over m outputs.

Fix a reference output b. Cross-multiply (7-12) for each j against b. Then pⱼ/MCⱼ=pᵦ/MCᵦ≡κ. Multiply by MCⱼ and substitute r/MPⱼ.

The text treats k ≠ 1. Include k = 1 as the competitive benchmark. Hold the nominal factor price fixed.

### (7-14) Labor and leisure

r is the money wage, pⱼ the good price, MPⱼ output per hour. k is the multiplier.

Invert (7-13) to obtain 1/pⱼ=MPⱼ/(κr). Multiply by r. At an interior choice RCS of leisure for consumption is r/pⱼ. Compare with technological MPⱼ. Subtract to obtain MPⱼ(1−1/κ).

Variable hours and interior choice. Exact one-hour arithmetic assumes constant rates and feasible compensation. Fixed labor supply removes this margin.

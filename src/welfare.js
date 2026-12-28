function exchange(prod = false, plan = false) {
    const k = prod ? 'f' : 'e', P = (a, ...args) => param(k + a, ...args);
    let fx = plan?50:P('x', prod ? 'L₁ · Labor share' : 'x₁ · Good X share', 32, 0, 100, .1, '%'), fy = plan?50:P('y', prod ? 'K₁ · Capital share' : 'y₁ · Good Y share', 71, 0, 100, .1, '%');
    let ex = P('ex', 'A · Initial ' + (prod ? 'labor' : 'X'), 19, 0, 100, .1, '%'), ey = P('ey', 'A · Initial ' + (prod ? 'capital' : 'Y'), 84, 0, 100, .1, '%');
    let X = P('X', prod ? 'L · Total labor' : 'X · Total supply', 100, 5, 250, 1), Y = P('Y', prod ? 'K · Total capital' : 'Y · Total supply', 100, 5, 250, 1);
    let A = pref(k + 'I', prod, true, 'I'), B = pref(k + 'II', prod, true, 'II', [0, .4, .6]), model = box(A, B, X, Y);
    let E = model.at(ex * X / 100, ey * Y / 100), D = model.at(fx * X / 100, fy * Y / 100), ce = prod ? null : model.equilibrium(E), start = model.test(E);
    let target = P('target', prod ? 'q₂⁰ · Output target' : 'U₂⁰ · Utility target', B.f(X, Y) * .45, 0, B.f(X, Y), .01, prod ? 'units' : 'index'), weak = select(k + 'weak', 'Promise', ['Equality', 'Weak lower bound'], 1);
    let sol = model.solve(target, false, !!weak), cur = plan ? sol : D, t = model.test(cur);
    let { x, y, a, b } = cur, ratio = prod ? 'MRTS' : 'MRS', value = prod ? 'Output' : 'Utility', ca = prod ? teal : blue, cb = prod ? purple : orange;
    if (plan) {
        active = active.filter(key => !['ex', 'ey', 'etrial', 'etarget', 'eweak'].includes(key));
        active.unshift('etarget', 'eweak');
    }
    let p = plot(prod ? 'Production Edgeworth box' : 'Exchange Edgeworth box', X, Y, prod ? 'Labor (hours)' : 'Good X (units)', prod ? 'Capital (units)' : 'Good Y (units)', 0, 0, true);
    let frontier = model.smooth ? seq(0, X, 140).map(model.curve) : seq(0, B.f(X, Y), 130).reverse().map(v => model.solve(v));
    let core = frontier.filter(h => h.a.z >= E.a.z - 1e-8 && h.b.z >= E.b.z - 1e-8);
    function shade(o, color, label) {
        let l = [], h = [];
        for (let u of seq(0, X, 400)) {
            let v = A.need(u, o.a.z), w = Y - B.need(X - u, o.b.z);
            if (w >= v) {
                l.push([u, v]);
                h.push([u, w]);
            }
        }
        if (l.length > 1)
            p.path(l.concat(h.reverse()), color, label, '', 0, color, .16);
    }
    shade(E, green, prod ? 'Gains from A' : 'Gains from trade');
    if (!t.efficient)
        shade(cur, green, 'Improvement from D');
    if (ce)
        p.line(u => E.y + ce.p * (E.x - u), gray, 'Budget', '7 6');
    if (!plan) {
        contour(p, A, E.a.z, X, Y, ca, '', '3 6');
        contour(p, B, E.b.z, X, Y, cb, '', '3 6', true);
    }
    contour(p, A, a.z, X, Y, ca, prod ? 'Firm I' : 'Consumer I');
    contour(p, B, b.z, X, Y, cb, prod ? 'Firm II' : 'Consumer II', '9 3', true);
    p.path(frontier.map(o => [o.x, o.y]), gold, 'Contract curve', '', 3);
    if (!model.smooth && core.length > 1)
        p.path(core.map(o => [o.x, o.y]), green, 'Sampled core', '5 3', 4);
    if (model.smooth && start.N.x > start.M.x)
        p.path([start.M, ...core, start.N].map(o => [o.x, o.y]), green, prod ? 'Efficient gains' : 'Core', '', 5);
    function move(a, b) { return (x, y) => { if (!state.locks[k + a])
        state.p[k + a] = clamp(x / X * 100, 0, 100); if (!state.locks[k + b])
        state.p[k + b] = clamp(y / Y * 100, 0, 100); }; }
    function put(o, c, l, fn, shape) { p.dot(o.x, o.y, c, l, fn, shape); }
    if (model.smooth) {
        put(model.curve(.07 * X), gold, 'C');
        put(model.curve(.95 * X), gold, 'C′');
        put(model.curve(.84 * X), gold, 'B');
        put(start.M, green, 'M');
        put(start.N, green, 'N');
    }
    if (ce)
        put(ce.a, green, 'E', null, 'diamond');
    put(E, gray, 'A', move('ex', 'ey'), 'diamond');
    put(cur, prod ? teal : blue, plan ? 'S' : 'D', plan ? null : move('x', 'y'));
    function goto(o) { if (plan) {
        state.p.etarget = o.b.z;
        return render();
    } apply({ [k + 'x']: 100 * o.x / X, [k + 'y']: 100 * o.y / Y }); }
    let shortcuts = plan ? action('fromA', 'Target from A', () => goto(E)) + action('openBox', 'Use S in the box', () => { state.p.ex = 100 * sol.x / X; state.p.ey = 100 * sol.y / Y; jump('exchange'); }) : action('solve', 'Apply target', () => goto(sol)) + action('improve', 'Protect II', () => goto(t.N)) + action('protect', 'Protect I', () => goto(t.M));
    if (ce && !plan)
        shortcuts += action('ce', 'Equilibrium E', () => goto(ce.a));
    if (model.smooth && !plan)
        shortcuts += action('unequal', 'Unequal B', () => goto(model.curve(.84 * X)));
    let ir = a.z + 1e-8 >= E.a.z && b.z + 1e-8 >= E.b.z, interior = min(x, y, X - x, Y - y) > 1e-7;
    let gain = t.efficient ? 'No feasible improvement found' : 'Pareto improvement available';
    check('Resource balance', near(x + b.x, X) && near(y + b.y, Y) && min(x, y, b.x, b.y) >= -1e-8, 'Allocation exceeds resources.', pair(x + b.x, y + b.y));
    check(ratio + ' equality', interior && finite(a.m + b.m) ? near(a.m, b.m) : null, 'At a boundary or kink use direct optimization. Otherwise the two slopes differ.');
    check('Pareto test', t.efficient ? model.smooth ? true : 'review' : false, t.efficient ? 'Numerical result at a kink or flat segment.' : 'Holding one level fixed permits a gain for the other.', 'Two constrained optima checked for these monotone, quasi-concave preferences or technologies.');
    check('Individual rationality from A', ir, 'At least one party falls below its initial level.');
    if (!prod)
        check('Clearing at E', ce ? near(ce.dx, 0) && near(ce.dy, 0) : 'review', 'No positive clearing price verified. A zero price or set-valued demand may be needed.');
    let graph = p.show(plan ? 'Drag A to move the endowment. S solves the promise.' : 'Drag D to reallocate or A to change the starting point.');
    if (state.page === 0 || state.page === 13) {
        let measure = (label, value, color) => '<div><small>' + label + '</small><strong style="color:' + color + '">' + F(value, 3) + '</strong></div>';
        graph = graph.replace('<div class="legend">', '<div class="readings">' + measure(ratio + ' · I', a.m, ca) + measure(ratio + ' · II', b.m, cb) + measure(prod ? 'Output · I' : 'Utility · I', a.z, ca) + measure(prod ? 'Output · II' : 'Utility · II', b.z, cb) + '</div><div class="legend">');
    }
    let panel = card('Current allocation ' + `<span class="pill ${t.efficient ? 'good' : ''}">${t.efficient ? 'On frontier' : 'Gains possible'}</span>`, table(['Agent', prod ? '(L, K)' : '(X, Y)', value, ratio], [[`<b style="color:${ca}">I</b>`, pair(x, y), F(a.z), F(a.m)], [`<b style="color:${cb}">II</b>`, pair(b.x, b.y), F(b.z), F(b.m)]]) + row(shortcuts));
    results.push(['I x', x], ['I y', y], ['II x', b.x], ['II y', b.y], ['I level', a.z], ['II level', b.z], ['I ' + ratio, a.m], ['II ' + ratio, b.m], ['Possible gain I', t.da], ['Possible gain II', t.db]);
    let s = graph + panel + insight(gain + '. ' + (ir ? 'Both meet their starting levels.' : 'Someone loses relative to A.'), gain + '. Holding II fixed, I can gain ' + F(max(0, t.da)) + ' ' + (prod ? 'output units' : 'index units') + '. Holding I fixed, II can gain ' + F(max(0, t.db)) + '.', ratio + ' values are ' + F(a.m) + ' and ' + F(b.m) + '. We maximize in both directions. The largest feasible index gains are ' + pair(t.da, t.db) + '.');
    s += card(prod ? 'Production frontier' : 'Reading Figure 7-1', `<p>A is the initial allocation. The dotted curves pass through A. Solid or long-dashed contours describe the current allocation. Shading marks simultaneous weak gains. A strict gain for at least one party makes a Pareto improvement.</p>${model.smooth ? `<p>C and C′ mark the contract curve. M ${pair(start.M.x, start.M.y)} protects I. N ${pair(start.N.x, start.N.y)} protects II. The segment between them is individually rational and efficient, the two-party core. B gives I 84% of the first resource. Efficiency alone cannot select B.</p>` : 'Flat segments may give multiple solutions. The gold trace samples efficient candidates. Core endpoints and tangent labels are suppressed.'}
 ${ce ? `<p>Normalize pᵧ = 1. Only a price line through A supporting both optima decentralizes a trade. E = ${pair(ce.a.x, ce.a.y)} clears at pₓ/pᵧ = ${F(ce.p)}. The core generally contains more points than this equilibrium.</p>` : ''}
 ${table(['Agent', 'Specification', prod ? 'MP vector' : 'MU vector'], [['I', esc(A.formula), pair(a.u, a.v)], ['II', esc(B.formula), pair(b.u, b.v)]])}`);
    if (ce) {
        results.push(['Equilibrium price',ce.p],['E X',ce.a.x],['E Y',ce.a.y])
        let trial = P('trial', 'pₓ · Trial price', 1, .05, 10, .05, 'Y/X'), da = demand(A, trial * E.x + E.y, trial, 1), db = demand(B, trial * (X - E.x) + Y - E.y, trial, 1);
        s += card('Excess demand · numeraire Y', stats([['Trial X', da.x + db.x - X], ['Trial Y', da.y + db.y - Y], ['E residuals', pair(ce.dx, ce.dy)]]) + '<p>Relative price bisection on log p ∈ [−25, 25], 90 iterations or exact tie clearing. Trial demand splits indifferent income equally.</p>');
    }
    if (!prod && ce) {
        let IA = ce.p * E.x + E.y, IB = ce.p * (X - E.x) + Y - E.y;
        let atE = near(ce.a.x, x) && near(ce.a.y, y);
        s += details('Decentralization and budget residuals', table(['Agent', 'pₓωₓ + ωᵧ', 'Demand at E', 'Unspent at E', 'Unspent at current'], [['I', F(IA), pair(ce.a.x, ce.a.y), F(IA - ce.p * ce.a.x - ce.a.y), F(IA - ce.p * x - y)], ['II', F(IB), pair(ce.b.x, ce.b.y), F(IB - ce.p * ce.b.x - ce.b.y), F(IB - ce.p * b.x - b.y)]]) + '<p>' + (atE ? 'Current allocation coincides with the computed equilibrium.' : 'The computed equilibrium differs from the current allocation. Other equilibrium selections may exist.') + '</p>');
    }
    if (prod) {
        let pp = plot('Output possibilities', A.f(X, Y), B.f(X, Y), 'Firm I · units', 'Firm II · units');
        pp.path(frontier.map(o => [o.a.z, o.b.z]), teal, 'Efficient pairs');
        pp.dot(a.z, b.z, purple, 'D');
        s += pp.show('Interpret outputs as distinct goods for a product frontier.');
    }
    let i = sol.a, j = sol.b, lambda = div(i.u, j.u), rx = i.u - lambda * j.u, ry = i.v - lambda * j.v, rz = j.z - target;
    let q = prod ? 'f' : 'U', d = prod ? 'MP' : 'MU', ok = finite(rx + ry) && min(i.x, i.y, j.x, j.y) > 1e-6 && j.v > 0;
    let norm = Math.hypot(j.u, j.v), u = j.v / norm, v = -j.u / norm, soc = curvature(A.f, i.x, i.y, u, v) + lambda * curvature(B.f, j.x, j.y, u, v);
    results.push(['Target', target], ['S x', sol.x], ['S y', sol.y], ['Multiplier', ok ? lambda : '—'], ['Target residual', rz]);
    s += details('Solver diagnostics · S', table(['Method', 'Start', 'Iterations', 'Objective', 'Target gap'], [[model.smooth ? 'Bisection' : 'Contour search', '[0, ' + X + ']', model.smooth ? target === 0 ? 'Endpoint' : 60 : 80, F(i.z), F(rz)]]) + '<p>Interval length bound before floating-point error ≈ ' + F(X * (model.smooth ? 2 ** -60 : (2 / 3) ** 80)) + '. This is a coordinate bound. The constraint and stationarity residuals provide separate numerical diagnostics.</p>');
    check('Target feasibility at S', weak ? rz >= -1e-6 : near(rz, 0), 'A flat segment may leave slack. Use the weak promise or a smooth family.');
    check('Stationarity at S', ok ? near(rx, 0) && near(ry, 0) : null, 'Check boundary or kink conditions.');
    check('Tangent curvature at S', ok && finite(soc) ? soc < 0 ? true : 'review' : null, 'A strict local maximum is unverified.');
    s += steps([
        `Maximize ${q}₁(x,y) with x₂ = ${X} − x, y₂ = ${Y} − y. Require ${q}₂(x₂,y₂) ${weak ? '≥' : '='} ${F(target)}.`,
        `ℒ = ${q}₁(x,y) + λ[${q}₂(${X}−x, ${Y}−y) − ${F(target)}]. ${weak ? 'λ ≥ 0, λ(' + q + '₂ − target) = 0.' : ''}`,
        `∂x₂/∂x = ∂y₂/∂y = −1. Cross derivatives of the resource map vanish. Hence ℒₓ = ${d}₁₁ − λ${d}₂₁, ℒᵧ = ${d}₁₂ − λ${d}₂₂.`,
        `For a binding promise ℒλ = ${q}₂ − target = 0. Divide the two interior equations to remove λ. Solve the contour and promise jointly.`,
        `${model.smooth ? 'Nested bisection on [0, ' + X + '], 60 steps per root with analytic Cobb–Douglas slope when possible' : 'Contour search on the feasible interval, 80 ternary iterations'} → S = ${pair(i.x, i.y)}. Residual bundle ${pair(j.x, j.y)}.`,
        `${q}₁(S) = ${F(i.z)}. ${q}₂ − target = ${F(j.z)} − ${F(target)} = ${F(rz)}.`,
        ok ? `λ = ${F(i.u)} / ${F(j.u)} = ${F(lambda)}. ℒₓ = ${F(i.u)} − λ(${F(j.u)}) = ${F(rx)}. ℒᵧ = ${F(i.v)} − λ(${F(j.v)}) = ${F(ry)}.` : 'A kink or boundary precludes the regular multiplier calculation.',
        ok ? `Along the unit tangent ${pair(u, v)}, tᵀ(H₁ + λH₂)t ≈ ${F(soc)}. Negative curvature supports a strict local maximum.` : '',
        `${ratio} at S · ${F(i.u)}/${F(i.v)} = ${F(i.m)} versus ${F(j.u)}/${F(j.v)} = ${F(j.m)}. Dashes denote undefined derivatives or ratios.`
    ]);
    return s;
}
function mix() {
    let m = param('rcs', 'RCS · Compensation', 1 / 3, .01, 2, .01, 'k/j'), r = param('rpt', 'RPT · Conversion', 2 / 3, .01, 2, .01, 'k/j'), z = param('units', 'Δj · Units surrendered', 3, .1, 10, .1), q = trade(m, r, z);
    let p = plot('Product mix · one consumer', 12, 12 * max(r, m), 'Qⱼ (units)', 'Qₖ (units)');
    p.line(x => r * (12 - x), teal, 'Production frontier');
    p.line(x => 2 * r + m * (10 - x), blue, 'Indifference curve', '6 4');
    p.path([[10 - z, 2 * r + q.need], [10 - z, 2 * r + q.made]], red, 'Net gain', '', 5);
    p.dot(10, 2 * r, gray, 'A');
    p.dot(10 - z, 2 * r + q.made, green, 'B');
    check('RCS equals RPT', near(m, r), 'A change in the output mix can raise utility.');
    return p.show('Linear rates make the finite comparison exact.') + stats([['Output gained', q.made], ['Compensation', q.need], ['Surplus', q.gain, green]]) + insight(q.gain > 0 ? 'The conversion leaves extra k.' : q.gain < 0 ? 'Reverse the conversion to gain.' : 'The consumer is indifferent.', `With U=mQⱼ+Qₖ and Qₖ=r(12−Qⱼ), the chosen change yields ${F(q.gain)} extra k after compensation. For curved frontiers use an integral or a local approximation. No aggregation of individual utilities is assumed.`) + steps([`Give up ${F(z)} j. Technology releases ${F(z)} × ${F(r)} = ${F(q.made)} k.`, `Keep utility constant with ${F(z)} × ${F(m)} = ${F(q.need)} k.`, `Net = ${F(q.made)} − ${F(q.need)} = ${F(q.gain)} k.`]);
}
function pricing(type) {
    let r = param('r', 'r · Factor price', 12, 1, 60, .5, '$/h');
    let tech = type === 'pricing' ? select('priceTech', 'Technology', ['Constant MP', 'Diminishing · A√X']) : 0;
    let j = tech ? param('prodJ', 'Aⱼ · Productivity', 24, 1, 40, .5, 'j/√h') / (2 * sqrt(param('inputJ', 'Xⱼ · Input', 4, .1, 25, .1, 'h'))) : param('mp', 'MPⱼ · Productivity', 6, 1, 20, .25, 'j/h');
    let b = type === 'labor' ? 4 : tech ? param('prodK', 'Aₖ · Productivity', 16, 1, 40, .5, 'k/√h') / (2 * sqrt(param('inputK', 'Xₖ · Input', 4, .1, 25, .1, 'h'))) : param('mpb', 'MPₖ · Productivity', 4, 1, 20, .25, 'k/h');
    let distorted = ['relative', 'markup', 'labor'].includes(type), k = distorted ? param('k', 'κ · Common multiplier', 3, .1, 6, .05, '×') : 1;
    let C = r / j, D = r / b, p = k * C, q = k * D, { real, gap } = wedge(j, k), s = '';
    if (type === 'labor') {
        let T = param('T', 'T · Available time', 16, 2, 24, 1, 'h'), L = param('leisure', 'L · Leisure', 8, 1, T, .25, 'h'), V = param('V', 'V · Other income', 8, 0, 100, 1, '$'), c = real * (T - L) + V / p;
        let g = plot('Labor–leisure wedge', T, c + max(real, j) * L + 1, 'Leisure L (h)', 'Consumption (units)');
        g.line(x => c + (L - x) * real, blue, 'Budget and compensation');
        g.line(x => c + (L - x) * j, teal, 'Technology through A', '7 4');
        g.path([[L - 1, c + real], [L - 1, c + j]], red, 'Wedge', '', 5);
        g.dot(L, c, blue, 'A', (x) => state.p.leisure = clamp(x, 1, T));
        g.dot(L - 1, c + j, teal, 'B');
        s = g.show('One additional hour · local technology anchored at A') + stats([['Hours worked', T - L], ['Consumption', c], ['Real wage', real], ['Surplus / h', gap, gap > 0 ? green : red]]);
        check('Factor margin', near(real, j), 'The value of leisure differs from output per hour.');
        s += insight(`One hour yields ${F(j)} units and costs ${F(real)} in compensation.`, `With constant MRS = ${F(real)}, the household is indifferent along its budget. At the selected point ${gap > 0 ? 'working more releases a surplus' : gap < 0 ? 'an extra hour costs more than it produces. Less work can help if feasible' : 'there is no wedge'}. The technology line measures changes, with other resources fixed.`);
    }
    else {
        let t = type === 'pricing' ? param('pj', 'pⱼ · Offered price', 2, .001, 600, .01, '$/j') : p, h = type === 'pricing' ? param('pk', 'pₖ · Offered price', 3, .001, 600, .01, '$/k') : q;
        let g = plot('Relative prices and costs', max(D, h) * 1.3, max(C, t, C / D * h) * 1.3, 'Price of k ($/unit)', 'Price of j ($/unit)');
        g.line(x => C / D * x, teal, 'MC ratio');
        g.dot(D, C, green, 'MC');
        g.dot(h, t, blue, 'P', type === 'pricing' ? (x, y) => { state.p.pj = y; state.p.pk = x; } : null);
        s = g.show('The ray preserves the output price ratio.') + stats([['MCⱼ', C], ['MCₖ', D], ['pⱼ / pₖ', t / h], ['MCⱼ / MCₖ', C / D]]);
        results.push(['Price j',t],['Price k',h],['Real wage',r/t]);
        check('Marginal cost pricing', near(t, C) && near(h, D), 'A price differs from marginal cost.');
        check('Output ratio', near(t / h, C / D), 'The offered relative price is distorted.');
        s += insight(`The price of j buys ${F(t / h)} units of k.`, `At these prices the value products are ${pair(t * j, h * b)} against a wage of ${F(r)}. ${k !== 1 ? 'The common multiplier cancels between outputs but changes the real wage.' : 'Both value products must equal the wage at an interior competitive optimum.'}`);
    }
    if (type === 'pricing') {
        let offered = state.p.pj, second = state.p.pk;
        let solution = (P, A, MP) => tech ? 'X* = (pA/2r)² = ' + F((P * A / (2 * r)) ** 2) : near(P * MP, r) ? 'Scale indifferent' : P * MP > r ? 'Unbounded profit' : 'Zero input';
        s += card('Hiring decisions at offered prices', table(['Good', 'MP', 'p MP − r', 'Optimal input'], [['j', F(j), F(offered * j - r), solution(offered, state.p.prodJ, j)], ['k', F(b), F(second * b - r), solution(second, state.p.prodK, b)]]) + '<p>' + (tech ? 'For Q=A√X, MP=A/(2√X). The marginal product falls with input.' : 'For Q=MP × X, each additional hour earns the same net return. A positive return gives unbounded profit without a capacity limit.') + '</p>');
        extraControls = action('support', 'Set prices to MC', () => apply({ pj: C, pk: D }));
    }
    if (type === 'labor')
        s += link('hours', 'Compare with optimizing labor supply →');
    if (distorted)
        extraControls = row(action('benchmark', 'κ = 1', () => apply({ k: 1 })) + action('book', 'Book example', () => apply({ k: 3, mp: 6, r: 12, T: 16, leisure: 8, V: 8 })));
    return s + steps([`dπᵢ/dXᵢ = pᵢ MPᵢ − r. At a competitive interior optimum set this to zero.`, `MCⱼ = ${r} / ${j} = ${F(C)}. MCₖ = ${r} / ${b} = ${F(D)}.`, `Consumer optimum at competitive prices gives RCS = pⱼ/pₖ = ${F(C)}/${F(D)} = ${F(C / D)}.`, `Substitute (${r}/${j}) / (${r}/${b}) = ${F(C / D)}.`, `Cancel r to get (1/${j}) / (1/${b}) = ${F(b / j)}.`, `MCⱼ/MCₖ = ${F(b / j)} = RPT. This checks the product mix given factor clearing and interior choices.`, distorted && `Multiply both costs by ${F(k)}. pⱼ = ${F(k)} × ${F(C)} = ${F(p)}, pₖ = ${F(q)}. Their ratio remains ${F(p / q)}.`, distorted && `r/pⱼ = ${r}/${F(p)} = ${j}/${F(k)} = ${F(real)}. MP − RCS = ${F(gap)} units/hour.`]);
}

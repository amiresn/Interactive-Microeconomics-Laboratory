function vector() {
    let n = param('n', 'm · Goods', 3, 2, 16, 1, 'goods') | 0, type = select('vtype', 'Utility', ['Geometric mean', 'Linear', 'Leontief', 'Log sum']);
    let labels = range(n, i => i ? 'Good ' + (i + 1) : 'Leisure (h)'), j = select('vj', 'Horizontal slice', labels), k = select('vk', 'Vertical slice', labels, 1);
    let v = labels.map((l, i) => param('v' + i, 'q' + (i + 1) + ' · ' + l, 8 + i, 1, 50, .5,i?'units':'h'));
    requireValue(j !== k, 'Select two different axes.');
    let f = (x, y) => { let a = v.slice(); a[j] = x; a[k] = y; return [a.reduce((p, q) => p * q, 1) ** (1 / n), sum(a), min(...a), sum(a.map(log))][type]; };
    let z = f(v[j], v[k]), p = plot('Two-good slice', 60, 60, labels[j], labels[k]);
    for (let l of [z * .85, z, z * 1.15])
        march(p, f, l, 60, 60, l === z ? blue : gray, 'U = ' + F(l));
    p.dot(v[j], v[k], blue, 'q', (x, y) => { state.p['v' + j] = x; state.p['v' + k] = y; });
    check('Domain', finite(z), 'Logarithms require positive arguments.');
    return p.show('Other coordinates are held fixed.') + stats([['Goods', n], ['Utility', z]]) + steps(['q = (' + v.map(x => F(x)).join(', ') + ')', 'Retain ' + F(v[0]) + ' hours of leisure. Treat the other entries as purchases.', ['(∏qᵢ)^(1/' + n + ')', 'Σqᵢ', 'min qᵢ', 'Σln qᵢ'][type] + ' = ' + F(z)]) + surface(f, 60, 60, 'Utility surface', [labels[j], labels[k], 'U']);
}
function consumer(two = false) {
    let s = pref('c'), I = param('I', 'I · Income', 120, 5, 500, 1, '$'), p = param('px', 'pₓ · Price', 4, .5, 20, .1, '$/X'), q = param('py', 'pᵧ · Price', 2, .5, 20, .1, '$/Y');
    let o = demand(s, I, p, q), { x, y, z, u, v, m, res } = o, interior = x > 1e-8 && y > 1e-8, soc = curvature(s.f, x, y, 1, -p / q);
    if(o.tie)outcome('Valid · non-unique','Identical returns per dollar produce a whole budget line of optima.','ctype');
    else if(!interior)outcome('Valid · corner','Check one-sided improvements along the feasible boundary.','ctype');
    if(s.kind===3)outcome('Undefined derivative','The optimum is a kink. Use equal effective quantities.','ctype');
    requireValue(finite(z), 'No finite utility at the chosen bundle. Check the function domain.');
    let B = two ? pref('c2', false, false, 'II', [0, .7, .3]) : null, J = two ? param('I2', 'II · Income', 100, 5, 500, 1, '$') : I, h = two ? demand(B, J, p, q) : null;
    if(two)requireValue(finite(h.z),'II has no finite sampled utility. Review the second expression.')
    let X = max(I, J) / p * 1.12, Y = max(I, J) / q * 1.12, g = plot('Utility maximization', X, Y, 'Good X (units)', 'Good Y (units)');
    g.path([[0, 0], [0, I / q], [I / p, 0]], blue, 'Budget set', '', 1, blue, .1);
    g.line(t => (I - p * t) / q, gray, 'Budget');
    if (!two && s.kind !== 6)
        for (let f of [.65, 1.3])
            contour(g, s, demand(s, I * f, p, q).z, X, Y, gray, 'Other utility levels', '3 5');
    contour(g, s, z, X, Y, blue, 'I · utility');
    g.dot(x, y, blue, 'I', (a, b) => state.p.I = clamp(p * a + q * b, 5, 500));
    if (two) {
        g.line(t => (J - p * t) / q, orange, 'II · budget', '5 5');
        contour(g, B, h.z, X, Y, orange, 'II · utility');
        g.dot(h.x, h.y, orange, 'II');
        check('Two ratios', finite(m + h.m) && min(x, y, h.x, h.y) > 0 ? near(m, h.m) : null, 'One ratio differs or cannot be evaluated at a kink or corner.');
    }
    check('Budget and domain', res >= -1e-6 && finite(z) && min(x, y) >= 0, 'Budget or domain violation.');
    check('Interior FOC', interior && finite(m) ? near(m, p / q) : null, 'A corner, kink or numerical solution may lack tangency.');
    check('Along-budget SOC', interior && finite(soc) && s.kind !== 3 ? soc < 0 ? true : 'review' : null, 'Check global rankings or ties.');
    if (interior && s.kind !== 3 && s.kind !== 6) {
        let gx = diff(t => s.f(t, y), x), gy = diff(t => s.f(x, t), y);
        check('Analytic gradient', near(gx, u, 1e-4) && near(gy, v, 1e-4), 'Check the domain or numerical step.', 'Central difference check at 10⁻⁴.');
    }
    if (s.kind === 6)
        check('Custom maximum', 'review', 'Best of a 61 × 61 feasible grid only. Derivatives use central differences.');
    let rule = [`x = Iα/[pₓ(α+β)] = ${I}·${s.a}/[${p}(${s.a}+${s.b})]`, 'x/y = [αpᵧ/((1−α)pₓ)]^(1/(1−ρ)). Use Cobb–Douglas when ρ=0.', o.tie ? 'Equal utility per dollar. Every budget point maximizes.' : 'Compare α/pₓ and β/pᵧ and spend on the greater return.', 'Set αx=βy at the kink.', 'x = min(I/pₓ, αpᵧ/(βpₓ)).', 'x = Iα/[pₓ(α+β)].', 'Check the budget interior and boundary on a triangular grid.'][s.kind];
    let out = g.show('Drag I to change income.') + stats([['Optimal x', x], ['Optimal y', y], ['Utility', z], ['MRS', m]]) +
        insight(`The bundle ${pair(x, y)} costs ${F(I - res)}.`, `${interior ? s.kind === 3 ? 'The kink fixes proportions.' : o.tie ? 'All budget bundles tie.' : 'An interior candidate trades Y for X at ' + F(m) + '.' : 'A boundary choice replaces tangency.'} The opportunity cost is ${F(p / q)} Y per X. ${two ? 'II chooses ' + pair(h.x, h.y) + ' with MRS ' + F(h.m) + '.' : ''}`, `∇U = ${pair(u, v)}, tangent direction (1, −${F(p / q)}). Curvature ≈ ${F(soc)}. Budget residual ${F(res)}.`);
    out += steps([`U(x,y) = ${esc(s.formula)}.`, `${p}x + ${q}y ≤ ${I}.`, 'For a smooth interior solution, ℒ = U + λ(I − pₓx − pᵧy).', `ℒₓ = Uₓ − ${p}λ, ℒᵧ = Uᵧ − ${q}λ, ℒλ = ${I} − ${p}x − ${q}y.`, 'Set all three derivatives equal to zero when applicable.', 'Solve λ = Uₓ/pₓ = Uᵧ/pᵧ.', 'Divide to obtain MRS = Uₓ/Uᵧ = pₓ/pᵧ.', `pₓ/pᵧ = ${p}/${q} = ${F(p / q)}.`, rule + ' → ' + pair(x, y), `Spending = ${p}(${F(x)}) + ${q}(${F(y)}) = ${F(I - res)}.`, `U${pair(x, y)} = ${F(z)}.${s.kind === 0 && s.a === .5 && s.b === .5 ? ' This is ' + s.A + '√(' + F(x * y) + ').' : ''}`, `MUₓ = ${F(u)}, MUᵧ = ${F(v)}. λ from X = ${F(u / p)}.`, `Ratio gap = ${F(m - p / q)}. A dash means undefined.`, `Uₓₓ − 2(pₓ/pᵧ)Uₓᵧ + (pₓ/pᵧ)²Uᵧᵧ ≈ ${F(soc)}. At kinks use the proportional rule.`, two ? `II · ${esc(B.formula)} with ${J} income gives ${pair(h.x, h.y)}, MU = ${pair(h.u, h.v)}, MRS = ${F(h.m)}. Common prices alone do not ensure market clearing.` : `One more X costs ${F(p / q)} Y. This is the absolute slope of the budget line.`]);
    if(two)results.push(['II x',h.x],['II y',h.y],['II MRS',h.m]);
    if (two)
        return out + card('Individual budget checks', table(['Household', 'Budget residual', 'MU vector', 'RCS', 'Price ratio'], [['I', F(res), pair(u, v), F(m), F(p / q)], ['II', F(h.res), pair(h.u, h.v), F(h.m), F(p / q)]])) + row(link('exchange', 'Open exchange economy →'));
    let mode = select('dpath', 'Demand diagram', ['Individual demand', 'Engel curve', 'Income consumption', 'Price consumption']), p2 = param('px2', 'New price of X', 6, .5, 20, .1, '$/X');
    let after = demand(s, I, p2, q), comp = demand(s, I + (p2 - p) * x, p2, q);
    let points = seq(.2, 2, s.kind === 6 ? 35 : 100).map(t => { let h = demand(s, [1, 2].includes(mode) ? I * t : I, [0, 3].includes(mode) ? p * t : p, q); return [[h.x, p * t], [I * t, h.x], [h.x, h.y], [h.x, h.y]][mode]; });
    if (s.kind === 6)
        out += details('Search diagnostics', math('Initial point (0,0) · 3,721 trials · best finite U = ' + F(z) + ' · slack = ' + F(res)) + 'Grid complete. Refinement and global convergence have not been established. A feasible sample can miss isolated peaks.');
    let d = plot(definitions.dpath.choices[mode], max(1, ...points.map(a => a[0])) * 1.1, max(1, ...points.map(a => a[1])) * 1.1, mode === 1 ? 'Income ($)' : 'X (units)', ['Price ($)', 'X (units)', 'Y (units)', 'Y (units)'][mode]);
    d.path(points, teal, 'Marshallian choices');
    return out + d.show() + card('Finite Slutsky decomposition', math(`Δx = (${F(comp.x)} − ${F(x)}) + (${F(after.x)} − ${F(comp.x)}) = ${F(after.x - x)}`) + `Restore the old bundle’s purchasing power with income ${F(I + (p2 - p) * x)}. Substitution contributes ${F(comp.x - x)} and income contributes ${F(after.x - comp.x)}.`) + surface(s.f, X, Y);
}
function hours() {
    let T = param('time', 'T · Total time', 24, 1, 24, 1, 'h'), w = param('wage', 'w · Wage', 4, .5, 25, .5, '$/h'), V = param('other', 'V · Non-labor income', 0, 0, 100, 1, '$'), p = param('pc', 'p · Consumption price', 1, .5, 10, .5, '$/unit'), s = pref('hour');
    let I = w * T + V, o = demand(s, I, w, p, T), g = plot('Work and consumption', T, I / p * 1.1, 'Leisure (h)', 'Consumption (units)');
    g.line(x => (I - w * x) / p, gray, 'Time budget');
    contour(g, s, o.z, T, I / p * 1.1, blue, 'Utility');
    g.dot(o.x, o.y, blue, 'L');
    requireValue(finite(o.z),'No finite utility in the sampled time budget. Check the custom function domain.')
    if(near(T,o.x)||near(o.x,0))outcome('Valid · corner','Time bounds are active. Use feasible one-sided changes.','wage')
    check('Time and spending', o.x <= T && o.res >= -1e-6 && finite(o.z), 'Check consumption domain.');
    return g.show() + stats([['Leisure', o.x], ['Hours', T - o.x], ['Consumption', o.y], ['Real wage', w / p]]) + steps([`T = L + H = ${T}. pC ≤ wH + V = ${w}H + ${V}.`, `Full income = ${w} × ${T} + ${V} = ${I}. Apply demand with L ≤ T.`, `H = ${T} − ${F(o.x)} = ${F(T - o.x)}, C = ${F(o.y)}. MRS = ${F(o.m)} versus ${F(w / p)}.`]);
}
function firm(type = 'firm') {
    let s = pref('t', true), Z = param('Q', 'Q · Target', 10, .1, 60, .1), w = param('w', 'w · Wage', 2, .5, 20, .5, '$/h'), r = param('rent', 'r · Rental', 8, .5, 20, .5, '$/unit'), p = param('out', 'p · Output price', 9, .5, 40, .5, '$/unit'), fc = param('fc', 'b · Fixed cost', 0, 0, 100, 1, '$');
    let o = cost(s, Z, w, r), { x, y, c, z, m, u, v } = o, pr = profit(s, p, w, r), X = max(1, c / w, x) * 1.13, Y = max(1, c / r, y) * 1.13;
    requireValue(finite(c + x + y + z), 'Scale exceeds floating-point range. Reduce the target or adjust technology.');
    let g = plot('Cost minimization', X, Y, 'Labor L (h)', 'Capital K (units)');
    if (s.kind !== 6)
        for (let v of [.6 * Z, 1.3 * Z])
            contour(g, s, v, X, Y, gray, 'Other output levels', '3 5');
    contour(g, s, Z, X, Y, teal, 'Target isoquant');
    g.line(l => (c - w * l) / r, gray, 'Isocost', '6 4');
    g.dot(x, y, teal, 'C', (l, k) => { let z = s.f(l, k); if (finite(z))
        state.p.Q = clamp(z, .1, 60); });
    if (s.d > 0)
        g.path([[0, 0], [x * 2, y * 2]], purple, 'Expansion path', '4 5');
    let mc = s.d ? c / (s.d * Z) : s.kind === 7 ? (abs(u) + abs(v) < 1e-7 ? Infinity : x > 0 ? w / u : r / v) : NaN;
    let signed = type === 'net' ? select('sign', 'Input notation', ['Signed net outputs', 'Positive inputs']) : 0;
    let line = `${signed ? '(L,K,Q)' : '(−L,−K,Q)'} = (${F(signed ? x : -x)}, ${F(signed ? y : -y)}, ${F(z)})`;
    if(pr.status.startsWith('Any scale'))outcome('Valid · non-unique','Price equals constant unit cost. The firm is indifferent over output scales.','out')
    if(pr.status==='Shutdown')outcome('Valid · corner','At this output price the operating optimum is zero. The cost example still conditions on a fixed target.','out')
    if(s.kind===3)outcome('Undefined derivative','At the Leontief kink conditional proportions replace the marginal test.','ttype')
    check('Output target', near(z, Z), 'Grid may overproduce or target may be infeasible.');
    check('Tangency', finite(m) && x * y > 0 ? near(m, w / r) : null, 'Check corner, kink or numerical accuracy.');
    check('Finite profit optimum', s.kind === 6 ? 'review' : pr.z !== Infinity, pr.status);
    if (s.kind === 6)
        check('Custom cost', 'review', 'Approximate 151 × 151 grid over [0,100]². Unrestricted maximum unknown.');
    results.push(['Output',z],['MPL',s.grad(x,y)[0]],['MPK',s.grad(x,y)[1]]);
    let result = g.show('Labor is the horizontal input.') + stats([['Labor', x], ['Capital', y], ['Variable cost', c], ['MRTS', m]]) + insight(pr.status + ' at p = ' + F(p) + '.', `${pr.status}. ${finite(pr.z) ? 'Output choice ' + F(pr.z) + ' with sunk fixed costs.' : ''} The last dollar produces ${F(u / w)} via labor and ${F(v / r)} via capital. ${s.kind === 7 ? 'Quadratic domain L ≤ 50α and K ≤ 50β.' : ''}`);
    result += steps([`Q = ${esc(s.formula)}, x=L, y=K. Minimize ${w}L + ${r}K for Q ≥ ${F(Z)}.`, s.d ? `Maximize output at one dollar by the demand rule. Scale both inputs by (Q / f₁$)^(1/${F(s.d)}) = ${F(c)}.` : s.kind === 7 ? 'Use L=50 max(0,α−wt), K=50 max(0,β−rt). Bisect from 0 to max(α/w,β/r) for 60 steps.' : 'Keep the cheapest feasible grid point.', line, `F = Q − f = ${F(z)} − ${F(s.f(x, y))} = 0. Target gap = ${F(z - Z)}.`, `MPL = ${F(u)}, MPK = ${F(v)}. RTS = ${F(m)}, w/r = ${F(w / r)}.`, `VC = ${w} × ${F(x)} + ${r} × ${F(y)} = ${F(c)}. TC = ${F(c + fc)}.`, `π at this target = ${p} × ${F(z)} − ${F(c)} − ${fc} = ${F(p * z - c - fc)}. ${pr.status}.`]);
    if (s.d) {
        let unit = cost(s, 1, w, r).c;
        result += card('Scale decision', math('VC(Q) = ' + F(unit) + ' Q^(1/' + F(s.d) + ')') + '<p>' + (near(s.d, 1) ? 'Compare p = ' + F(p) + ' with unit variable cost ' + F(unit) + '.' : s.d > 1 ? 'Variable cost grows more slowly than revenue as Q rises.' : 'Set p = MC to get Q* = (pd/VC(1))^[d/(1−d)] = ' + F(pr.z) + '.') + '</p>');
    }
    result += stats([['AP labor', div(z, x)], ['AP capital', div(z, y)], ['Scale degree', s.d], ['Elasticity σ', [1, 1 / (1 - s.rho), Infinity, 0][s.kind] ?? '—'], ['AC', (c + fc) / Z], ['AVC', c / Z], ['AFC', fc / Z], ['MC', mc]]);
    let h = plot('Total and marginal product', max(2, 2 * x), max(2, 3 * z), 'Labor (h)', 'Output or units/h');
    h.line(l => s.f(l, y), teal, 'Total');
    h.line(l => s.grad(l, y)[0], purple, 'Marginal', '6 3');
    h.line(l => div(s.f(l, y), l), gold, 'Average');
    result += h.show('Hold K fixed. Falling MPL indicates diminishing returns.');
    if (s.kind !== 6) {
        let t = plot('Cost schedules', 2 * Z, max(2, c * 2 + fc, finite(mc) ? mc * 2 : 0), 'Output (units)', 'Cost ($ or $/unit)');
        let pts = seq(.01, 2 * Z, 120).map(q => { try {
            let o = cost(s, q, w, r);
            return [q, o.c + fc, o.c, fc, (o.c + fc) / q, o.c / q, fc / q, s.d ? o.c / (s.d * q) : o.x > 0 ? w / o.u : r / o.v];
        }
        catch {
            return [q];
        } });
        ['TC', 'VC', 'FC', 'AC', 'AVC', 'AFC', 'MC'].forEach((l, i) => t.path(pts.map(a => [a[0], a[i + 1]]), [blue, teal, gray, purple, orange, gold, red][i], l, i % 2 ? '6 4' : ''));
        result += t.show();
    }
    extraControls = action('tech', 'Animate technology', () => animate('tA', state.p.tA, state.p.tA > 2 ? 1 : 3));
    return result + surface(s.f, X, Y, 'Production surface', ['L', 'K', 'Q']);
}
function rates(two = false) {
    let mode = select('rateMode', 'Activities', ['Two inputs · RTS', 'Two outputs · RPT', 'One input and output · MP']), p = param('r1', 'pⱼ · First price', 2, .5, 15, .1, '$'), q = param('r2', 'pₖ · Second price', 4, .5, 15, .1, '$');
    let g = plot(['Isoquants', 'Joint production', 'Total product'][mode], 24, 35, 'Activity j (units)', 'Activity k (units)'), slopes = [];
    let lines = range(two ? 2 : 1, i => {
        let a = param('tech' + i, 'Firm ' + (i + 1) + ' · A', 1 + i, .5, 4, .1, '×'), x = param('rx' + i, 'Firm ' + (i + 1) + ' · j', 6 + i, 1, 19, .1), y = param('ry' + i, 'Firm ' + (i + 1) + ' · k or scale', 10, 1, 20, .1);
        let f = [t => y * (x / t) ** a, t => a * y * sqrt(1 - (t / 20) ** 2), t => a * sqrt(t * y)][mode], m = [a * y / x, a * y * x / (400 * sqrt(1 - (x / 20) ** 2)), a * sqrt(y / x) / 2][mode];
        slopes.push(m);
        g.line(f, i ? purple : teal, 'Firm ' + (i + 1));
        g.line(t => f(x) + (mode === 2 ? 1 : -1) * p / q * (t - x), gray, 'Price slope', '6 5');
        g.dot(x, f(x), i ? purple : teal, i ? 'II' : 'I');
        return `Firm ${i + 1} · ${['k = y(x/j)^A → RTS = Ay/x', 'k = Ay√(1−(j/20)²) → RPT = Ayj/(400√(1−(j/20)²))', 'k = A√(jy) → MP = A√(y/j)/2'][mode]} = ${F(m)} at ${pair(x, f(x))}. Gap = ${F(m - p / q)}.`;
    });
    check('Individual slopes at prices', slopes.every(m => near(m, p / q)), 'Adjust activity choices to align marginal rates.');
    if (two)
        check('Cross-firm equality', near(...slopes), 'Marginal transformations differ.');
    return g.show() + stats([['pⱼ / pₖ', p / q], ...slopes.map((m, i) => ['Firm ' + (i + 1), m])]) + steps(['Signed output slope = −Fⱼ/Fₖ. For a positive input quantity the input sign reverses.', ...lines, `Compare with ${p} / ${q} = ${F(p / q)}. These are local tests. Use the production box for a feasible reallocation.`]) + link('production', 'Production Edgeworth box →');
}
function markets(type) {
    let factor = type === 'factor', mono = type === 'monopoly';
    if (factor) {
        let P = param('fp', 'P · Output price', 5, 1, 20, .5, '$'), A = param('fa', 'A · Productivity', 4, 1, 12, .1, '×'), n = param('fn', 'N · Firms', 3, 1, 20, 1, 'firms'), L = param('fl', 'L · Labor supply', 40, 5, 150, 1, 'h'), K = param('fk', 'K · Capital supply', 70, 5, 150, 1), mode = select('fm', 'Factor', ['Labor', 'Capital']), price = param('ft', 'Trial factor price', 2, .1, 30, .1, '$');
        let X = mode ? K : L, Z = P * A / 3 * (L * K / n / n) ** (1 / 3) * n, r = Z / X, D = X * (r / price) ** 1.5;
        let g = plot('Factor-market clearing', X * 2, 3 * r, 'Total factor (units)', 'Factor price ($)');
        g.line(x => r * (X / x) ** (2 / 3), teal, 'Value product');
        g.path([[X, 0], [X, 3 * r]], orange, 'Fixed supply');
        g.dot(X, r, green, 'E');
        check('Trial market clearing', near(D, X), 'Excess demand = ' + F(D - X));
        return g.show() + stats([['Wage', Z / L], ['Rental', Z / K], ['Trial demand', D]]) + steps([`Each firm produces A(LᵢKᵢ)^(1/3) using ${pair(L / n, K / n)}. Identical firms divide resources equally.`, `w = P·MPL = PQ/(3L) = ${F(Z / L)}, r = P·MPK = PQ/(3K) = ${F(Z / K)}.`, `Hold the other factor fixed. Demand at ${price} = ${X}(${F(r)}/${price})^(3/2) = ${F(D)}.`]);
    }
    let a = param('ma', 'a · Demand intercept', 100, 20, 300, 1), b = param('mb', 'b · Demand slope', 2, .5, 6, .1, 'units/$');
    if (mono) {
        let mc = param('mm', 'MC · Unit cost', 10, 0, a / b, .1, '$'), qc = a - b * mc, qm = qc / 2, pm = (a - qm) / b, dwl = (pm - mc) * (qc - qm) / 2;
        let g = plot('Monopoly comparison', a, a / b * 1.1, 'Quantity', 'Price ($)');
        g.path([[qm, mc], [qm, pm], [qc, mc]], red, 'Lost surplus', '', 1, red, .2);
        g.line(x => (a - x) / b, blue, 'Demand');
        g.line(x => (a - 2 * x) / b, purple, 'MR', '5 4');
        g.line(() => mc, teal, 'MC');
        g.dot(qm, pm, red, 'M');
        g.dot(qc, mc, green, 'C');
        check('Allocative pricing', near(pm, mc), 'The monopolist restricts supply.');
        return g.show('Supplementary · Chapter 6') + stats([['P monopoly', pm], ['Markup', pm - mc], ['Deadweight loss', dwl]]) + steps([`P = (${a}−Q)/${b}. MR = P + QP′ = (${a}−2Q)/${b}.`, `MR = MC → Qₘ = ${F(qm)} versus Q꜀ = ${F(qc)} at P = MC.`, `½(Pₘ−MC)(Q꜀−Qₘ) = ${F(dwl)}. A single monopoly need not apply a common proportional markup.`]) + row(eqLink(12) + eqLink(13) + eqLink(14));
    }
    let c = param('mc0', 'c · Supply intercept', 20, -30, 50, 1), d = param('md', 'd · Supply slope', 2, .5, 6, .1, 'units/$'), n = param('mn', 'N · Firms', 1, 1, 10, 1, 'firms'), t = param('mt', 'P · Trial price', 15, 0, 100, .5, '$');
    let { p, q, cs, ps } = market(a, b, c, d, n), g = plot('Commodity market', a * 1.14, max(t, a / b) * 1.12, 'Quantity (units)', 'Price ($)', 0, min(0, -c / d)), ex = max(0, a - b * t) - n * max(0, c + d * t);
    g.path([[0, p], [0, a / b], [q, p]], blue, 'Consumer surplus', '', 1, blue, .12);
    g.path([[0, p], [0, -c / d], [q, p]], teal, 'Producer surplus', '', 1, teal, .13);
    g.line(x => (a - x) / b, blue, 'Demand');
    g.line(x => (x / n - c) / d, teal, 'Supply');
    g.line(() => t, gray, 'Trial', '6 5');
    g.dot(q, p, green, 'E', (x, y) => { state.p.ma = clamp(x + b * y, 20, 300); state.p.mc0 = clamp(x / n - d * y, -30, 50); });
    check('Market clearing at E', near(a - b * p, n * (c + d * p)), 'Residual above tolerance.');
    results.push(['Trial price',t],['Excess demand',ex]);
    check('Trial clearing', near(ex, 0), ex > 0 ? 'Excess demand. Price faces upward pressure.' : 'Excess supply. Price faces downward pressure.');
    return g.show('Drag E to shift intercepts. Surplus includes negative MC when c > 0.') + stats([['Price', p], ['Quantity', q], ['CS', cs], ['PS', ps]]) + steps([`Price takers face a common P. MCᵢ = (qᵢ−${c})/${d}. Above shutdown P = MCᵢ. Sum N identical supplies.`, `${a} − ${b}P = ${n}(${c} + ${d}P).`, `P* = (${a} − ${n}×${c})/(${b}+${n}×${d}) = ${F(p)}, Q* = ${F(q)}.`, `At P = ${t}, D − S = ${F(ex)}. CS = Q²/2b = ${F(cs)}, PS = Q²/(2Nd) = ${F(ps)}.`]);
}
function equity() {
    let a = param('share', 'I · Resource allocation', 90, 0, 100, 1), waste = param('waste', 'Unused resources', 0, 0, 100 - a, 1), b = 100 - a - waste, weight = param('ethic', 'θ · Ethical weight', .5, 0, 1, .05, 'ratio');
    let g = plot('Utility possibility frontier', 100, 100, 'I · utility index', 'II · utility index');
    g.line(x => 100 - x, gold, 'Efficient allocations');
    g.dot(a, b, blue, 'D', (x, y) => { state.p.share = clamp(x, 0, 100); state.p.waste = max(0, 100 - x - y); });
    check('Exhaustion', waste === 0, 'Give the slack to either consumer.');
    return g.show() + row([50, 90, 99, 100].map(t => action('split' + t, pair(t, 100 - t), () => apply({ share: t, waste: 0 }))).join('')) + stats([['I', a], ['II', b], ['Minimum', min(a, b)], ['Weighted index', weight * a + (1 - weight) * b]]) + insight(waste ? 'Both can gain from the unused stock.' : 'A gain for either requires a loss for the other.', `With identity utility for each person, ${pair(a, b)} ${waste ? 'leaves ' + waste + ' unused' : 'exhausts 100 units'}. The minimum or θU₁+(1−θ)U₂ imposes additional comparability and ethical assumptions. Pareto comparisons alone give no unique distribution.`) + card('Static efficiency and its limits', '<p>An economic state specifies resource use, ownership, institutions and who receives the proceeds. Prices can clear at different distributions. A Pareto improvement helps at least one person and harms nobody. A Pareto optimum admits no such feasible move.</p><p>An ordinal index ranks one person’s bundles. Even cardinal measurement within a person does not establish a common unit across people. The textbook limits its evaluation to economic welfare in one period and rules out external effects.</p><p>The smooth argument assumes appropriate second-order conditions. In the modern First Welfare Theorem, global household and firm optimization, local nonsatiation, common prices, market clearing, complete relevant markets and no unpriced externalities suffice in the standard private-goods model. Convexity is not universally required. A preferred feasible allocation would need strictly greater total expenditure, contradicting budgets and profit maximization.</p>' + row(link('single', 'Stationary minima') + link('exchange', 'Compare distributions')));
}
function ordinal() {
    let s = pref('ord'), t = pref('otherU', false, false, 'Alternative', [0, .75, .25]), I = param('I', 'I · Income', 120, 5, 500, 1, '$'), p = param('px', 'pₓ · X price', 4, .5, 20, .1, '$'), q = param('py', 'pᵧ · Y price', 2, .5, 20, .1, '$');
    let a = param('affine', 'a · Scale', 2, .1, 8, .1, '×'), b = param('shift', 'b · Shift', 3, -10, 10, .5, 'index'), f = select('transform', 'Transformation', ['aU+b', 'a asinh(U)+b', 'aU³+b']), share = param('ordShare', 'Trial X spending', 25, 1, 99, 1, '%');
    let W = x => a * [x, Math.asinh(x), x ** 3][f] + b, o = demand(s, I, p, q), alt = demand(t, I, p, q), x = share * I / (100 * p), y = (I - x * p) / q, z = s.f(x, y);
    requireValue(finite(o.z)&&finite(alt.z)&&finite(z)&&finite(W(z))&&finite(W(o.z)), 'The trial bundle or transformed preference has no finite utility. Check its domain and scale.')
    let g = plot('The same budget, different rankings', I / p * 1.1, I / q * 1.1, 'Good X (units)', 'Good Y (units)');
    g.line(u => (I - u * p) / q, gray, 'Budget');
    contour(g, s, o.z, I / p * 1.1, I / q * 1.1, blue, 'U and W');
    contour(g, t, alt.z, I / p * 1.1, I / q * 1.1, orange, 'Alternative', '5 4');
    g.dot(o.x, o.y, blue, 'U');
    g.dot(alt.x, alt.y, orange, 'V');
    g.dot(x, y, gray, 'D', u => state.p.ordShare = clamp(100 * p * u / I, 1, 99));
    results.push(['Optimal x',o.x],['Optimal y',o.y],['Trial U',z],['Maximum U',o.z],['Maximum W',W(o.z)]);
    check('Preserved ranking', finite(o.z + z + W(o.z) + W(z)) ? Math.sign(o.z - z) === Math.sign(W(o.z) - W(z)) : 'review', 'Undefined or numerically indistinguishable ranking.');
    return g.show() + card('Ordinal and cardinal information', table(['Index', 'Trial', 'Chosen bundle', 'Maximum', 'Difference'], [['U', F(z), pair(o.x, o.y), F(o.z), F(o.z - z)], ['W(U)', F(W(z)), pair(o.x, o.y), F(W(o.z)), F(W(o.z) - W(z))], ['V', F(t.f(x, y)), pair(alt.x, alt.y), F(alt.z), F(alt.z - t.f(x, y))]])) + insight('U and W select ' + pair(o.x, o.y) + ' even though their numbers differ.', `The gap changes from ${F(o.z - z)} to ${F(W(o.z) - W(z))}. Ordinal preferences preserve ordering under strictly increasing transformations. Cardinal interpretations of differences need stronger restrictions such as positive affine transformations. Comparing people requires a common scale. Neither the ordinal index nor individual cardinal measurement supplies it.`) + steps([`U = ${esc(s.formula)}, V = ${esc(t.formula)}.`, `W = ${definitions.transform.choices[f]}, a = ${a}, b = ${b}. W(U*) = ${F(W(o.z))}.`, 'U(A) ≥ U(B) iff W(U(A)) ≥ W(U(B)). The feasible set is unchanged, so the entire argmax set is unchanged. For W′>0 its factor cancels from the MRS.']);
}
function integrated() {
    // Two consumers with identical homothetic preferences and one productive factor.
    let T = param('geTime', 'T · Total time', 40, 8, 100, 1, 'h'), e = param('geShare', 'θ · I’s time', .55, .05, .95, .05, 'share'), a = param('geA', 'A · Technology', 3, .5, 10, .1, 'units/h'), w = param('geW', 'r · Wage', 6, 1, 20, .1, '$/h'), u = param('geL', 'α · Leisure weight', .4, .1, .9, .05, 'share');
    let p = w / a, rows = [e * T, (1 - e) * T].map((t, i) => { let o = demand(spec(0, u, 1 - u), t * w, w, p, t); return [i ? 'II' : 'I', t, t * w, o.x, t - o.x, o.y]; }), L = sum(rows.map(r => r[4])), Q = a * L, C = sum(rows.map(r => r[5]));
    let g = plot('Production and exchange', T, T * a, 'Aggregate leisure (hours)', 'Total consumption (units)');
    g.line(x => a * (T - x), teal, 'Production frontier');
    let U = spec(0, u, 1 - u);
    contour(g, U, U.f(T - L, Q), T, T * a, blue, 'Homothetic aggregate', '6 5');
    g.dot(T - L, C, green, 'E');
    check('Goods clearing', near(Q, C), 'Output differs from aggregate demand.');
    check('Zero profit', near(p * Q, w * L), 'Revenue differs from the factor bill.');
    return g.show('Constant returns · common homothetic Cobb–Douglas preferences') + card('Endowed households', table(['Agent', 'Time', 'Full income', 'Retained', 'Sold', 'Consumed'], rows.map(r => r.map(x => F(x))))) + steps([`Firm profit (pA−r)H is zero at p = r/A = ${F(p)}. Supply is scale-indifferent. Clearing selects H.`, `For each i, rLᵢ+pCᵢ=rTᵢ. Choose Lᵢ=αTᵢ. Total labor sold = ${F(L)}.`, `Q = AH = ${F(Q)}. Excess demand = ${F(C - Q)}. Normalize by p to get real wage ${F(w / p)}.`]) + insight('The wage buys ' + F(a) + ' units per hour.', `With identical homothetic preferences, summing linear income demands gives demand at aggregate full income. The contour represents this demand system. No interpersonal utility addition is used. At fixed T, θ redistributes consumption without changing total output ${F(Q)}.`);
}
function solver() {
    let mode = select('unknown', 'Solve for', ['Real wage r/p', 'Marginal product MP', 'Multiplier κ', 'Output price p', 'Factor price r']);
    let mp = mode === 1 ? undefined : param('solveMP', 'MP · Productivity', 6, .1, 25, .1, 'units/h'), k = mode === 2 ? undefined : param('solveK', 'κ · Multiplier', 3, .1, 8, .1, '×'), r = [3].includes(mode) ? param('solveR', 'r · Wage', 12, .1, 50, .1, '$/h') : undefined, p = mode === 4 ? param('solveP', 'p · Price', 6, .1, 40, .1, '$/unit') : undefined;
    let u = [1, 2].includes(mode) ? param('solveU', 'r/p · Real wage', 2, .1, 30, .1, 'units/h') : mp / k;
    if (mode === 1)
        mp = u * k;
    if (mode === 2)
        k = mp / u;
    if (mode === 3)
        p = r / u;
    if (mode === 4)
        r = p * u;
    let result = [u, mp, k, p, r][mode], g = plot('Factor pricing identity', max(8, k * 1.2), u * 2.5, 'Multiplier κ', 'Real wage (units/h)');
    g.line(x => mp / x, blue, 'Real wage', '', .01, max(8, k * 1.2));
    g.dot(k, u, green, 'S');
    check('Identity', near(u * k, mp), 'Check the solved ratio.');
    return g.show() + stats([[definitions.unknown.choices[mode], result]]) + steps(['p = κr/MP. Divide both sides by pκ to isolate r/p = MP/κ.', [`MP / κ = ${mp} / ${k}`, `(r/p)κ = ${u} × ${k}`, `MP / (r/p) = ${mp} / ${u}`, `κr / MP = ${k} × ${r} / ${mp}`, `p MP / κ = ${p} × ${mp} / ${k}`][mode] + ' = ' + F(result)]) + eqLink(14);
}

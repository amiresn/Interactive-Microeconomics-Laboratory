const modes = ['Simple textbook example', 'Beginner numbers', 'Illustrative economy', 'Competitive equilibrium', 'Inefficient allocation', 'Pareto-efficient allocation', 'Unequal efficient allocation', 'Corner solution', 'Non-convex technology', 'Perfect substitutes', 'Perfect complements', 'Labor distortion', 'Monopoly comparison', 'Advanced random', 'Custom ranges'];
let historyList = [], historyIndex = -1, baseline = null, scenarioLab = 'exchange';
function randomize(keys, all = false) {
    let random = rng(++state.seed);
    for (let k of keys) {
        let d = definitions[k];
        if (!d || d.field || d.choices || !all && state.locks[k])
            continue;
        let [l, h, s] = state.ranges[k] || [d.lo, d.hi, d.step];
        let x = clamp(l + s * Math.floor((1 + Math.floor((h - l) / s)) * random()), d.lo, d.hi);
        let y=suggestion(d,+x.toPrecision(10));if(finite(y))state.p[k]=y;
    }
    if (keys.includes('mc0')) {
        let p = state.p;
        if ((p.mc0 || 0) * (p.mn || 1) >= (p.ma || 100) && !state.locks.mc0)
            p.mc0 = 0;
        if (p.ma * p.md + p.mb * p.mn * p.mc0 <= 0 && !state.locks.mc0)
            p.mc0 = 0;
    }
    if (state.p.vj === state.p.vk && keys.includes('n') && state.p.n > 1&&!state.locks.vj&&!state.locks.vk) {
        state.p.vj = 0;
        state.p.vk = 1;
    }
    if (state.p.ttype === 4 && keys.includes('Q') && !state.locks.Q)
        state.p.Q = min(state.p.Q, 25 * (state.p.tA || 1) * ((state.p.ta || .5) ** 2 + (state.p.tb || .5) ** 2));
}
function generated(mode, seed) {
    let r = rng(seed), int = (l, h) => Math.floor(r() * (h - l + 1)) + l;
    let z = int(15, 80), p = { I: 10 * int(5, 32), px: int(1, 8), py: int(1, 8), Q: int(3, 25), w: int(1, 8), rent: int(2, 10), ma: int(90, 180), mb: int(1, 5), mc0: int(1, 25), md: int(1, 5), eX: int(60, 130), eY: int(60, 130), eex: int(10, 30), eey: int(65, 90), eIIa: .5, eIIb: .5, ex: z, ey: z, fx: z, fy: 100 - z, k: int(2, 5), mp: int(3, 12) };
    let lab = ['mix', 'consumer', 'factor', 'exchange', 'exchange', 'exchange', 'exchange', 'consumer', 'single', 'consumer', 'consumer', 'labor', 'monopoly', 'production', 'exchange'][mode];
    if (!mode)
        p = {};
    if (mode === 1)
        Object.assign(p, { I: 120, px: 4, py: 2 });
    if (mode === 2)
        Object.assign(p, { fa: int(2, 7), fl: int(50, 130), fk: int(40, 100) });
    if (mode === 3)
        p.ex = p.ey = (p.eex + p.eey) / 2;
    if (mode === 4) {
        p.ex = int(10, 35);
        p.ey = int(70, 95);
    }
    if (mode === 6)
        p.ex = p.ey = int(95, 99);
    if (mode === 7 || mode === 9)
        Object.assign(p, { ctype: 2, ca: 1.5, cb: .3, px: 2, py: 4 });
    if (mode === 8)
        p.function = 5;
    if (mode === 10)
        p.ctype = 3;
    if (mode === 11)
        Object.assign(p, { mp: 6, k: 3 });
    if (mode === 13)
        Object.assign(p, { fItype: 1, fIrho: -r(), fIIa: r() * .5 + .2, fX: int(45, 180), fY: int(40, 130) });
    return { p, lab, mode, seed };
}
function snapshot() { return JSON.parse(JSON.stringify({ demonstration:journey, p: state.p, seed: state.seed, lab: state.page === 10 ? scenarioLab : state.lab, mode: state.mode, locks: state.locks, ranges: state.ranges })); }
function saveScenario() {
    state.saves.push(snapshot());
    persist();
    toast('Preset saved · ' + state.saves.length);
}
function restore(o, open = true) {
    requireValue(o && Object.hasOwn(labs, o.lab) && o.p && Number.isInteger(o.seed), 'Invalid scenario file.');
    let p = {}, ranges = {}, locks = {};
    for (let [k, v] of Object.entries(o.p)) {
        requireValue(/^[A-Za-z][A-Za-z0-9]*$/.test(k) && !Object.hasOwn(Object.prototype, k) && (finite(v) || typeof v === 'string' && v.length <= 160), 'Invalid parameter.');
        p[k] = v;
        let a = o.ranges?.[k];
        if (Array.isArray(a) && a.length === 3 && a.every(finite) && a[1] > a[0] && a[2] > 0)
            ranges[k] = a;
        if (o.locks?.[k])
            locks[k] = true;
    }
    Object.assign(state, { p, ranges, locks, seed: o.seed, mode: Number.isInteger(o.mode) ? clamp(o.mode, 0, 14) : 0 });
    scenarioLab = o.lab;
    if(open&&o.demonstration&&demoById(o.demonstration.id)?.lab===o.lab){
        let s=demoById(o.demonstration.id)
        playStep(s.id,o.demonstration.step)
        Object.assign(state,{p,locks,ranges,seed:o.seed}); render()
    }
    else if (open)
        jump(o.lab);
    else
        render();
}
function scenario() {
    let id = 'HQ-' + state.mode + '-' + state.seed;
    function run(delta = 0) {
        let mode = +$('#mode').value, seed = $('#seed').valueAsNumber + delta;
        requireValue(Number.isSafeInteger(seed), 'Use an integer seed.');
        let o = generated(mode, seed);
        if (mode === 14) {
            let r = rng(seed);
            o = snapshot();
            o.mode = mode;
            o.seed = seed;
            for (let [k, [a, b, s]] of Object.entries(o.ranges))
                if (!o.locks[k])
                    o.p[k] = a + Math.floor(r() * (Math.floor((b - a) / s) + 1)) * s;
        }
        historyList.splice(++historyIndex);
        historyList.push(o);
        restore(o, false);
    }
    let opts = (a, i) => a.map((v, j) => `<option value="${j}" ${i === j ? 'selected' : ''}>${esc(v)}</option>`).join('');
    return card('Scenario generator · illustrative calibrations', `<label>Scenario<select id="mode">${opts(modes, state.mode)}</select></label><p>Seed <input type="number" id="seed" value="${state.seed}"> &nbsp; ${id}</p>` + row(action('run', 'Regenerate scenario', () => run(), 'primary') + action('fresh', 'Randomize all', () => run(1)) + action('prev', 'Previous', () => historyIndex > 0 ? restore(historyList[--historyIndex], false) : run(-1)) + action('next', 'Next', () => historyIndex + 1 < historyList.length ? restore(historyList[++historyIndex], false) : run(1))) + row(action('openScenario', 'Open ' + (titles[scenarioLab] || scenarioLab), () => jump(scenarioLab), 'primary') + btn('save', 'Save scenario') + action('copy', 'Copy scenario ID', () => navigator.clipboard?.writeText(id).catch(() => modal('Scenario ID', id)) || modal('Scenario ID', id))) +
        '<p>Generate to replace inputs with a seeded demonstration. For custom ranges, use ··· beside each model parameter before returning here. Shuffle unlocked in a model preserves its locked parameters. IDs reproduce generator defaults. JSON retains manual edits.</p>') + card('Local presets', state.saves.map((o, i) => row(action('load' + i, 'Load ' + (i + 1) + ' · ' + esc(o.lab) + ' · ' + o.seed, () => restore(o)))).join('') + row(action('export', 'Export JSON', () => download(id + '.json', JSON.stringify(snapshot(), null, 2), 'application/json')) + action('import', 'Import JSON', () => $('#importer').click()))) + card('Current inputs', table(['Parameter', 'Value'], Object.entries(state.p).map(([k, v]) => [esc(definitions[k]?.title || k), esc(v)])));
}
function animate(k, a, b) {
    clearInterval(animation);
    let i = 0;
    animation = setInterval(() => { state.p[k] = a + (b - a) * ++i / 45; render(true); if (i === 45) {
        clearInterval(animation);
        animation = null;
    } }, 50);
}
function compare() {
    const types = ['Consumer choice', 'Cost minimization', 'Endowments', 'Product pricing', 'Linear substitutes', 'Profit existence'];
    const t = select('cmp', 'Model', types);
    const params = [
        [['I', 120, 5, 300], ['px', 4, .5, 20], ['py', 2, .5, 15], ['α', .5, .1, 1], ['β', .5, .1, 1]],
        [['Q', 10, 1, 50], ['w', 2, .5, 12], ['r', 8, .5, 20], ['A', 1, .5, 4], ['α', .5, .1, 1]],
        [['X', 100, 10, 200], ['Y', 100, 10, 200], ['ωₓ %', 20, 5, 95], ['ωᵧ %', 80, 5, 95], ['α', .5, .1, .9]],
        [['MP', 6, 1, 12], ['κ', 3, .5, 5], ['r', 12, 1, 40]],
        [['I', 120, 5, 300], ['px', 4, .5, 20], ['py', 2, .5, 15], ['α', .5, .1, 1], ['β', .5, .1, 1]],
        [['p', 5, 1, 15], ['w', 2, .5, 12], ['r', 8, .5, 20], ['A', 1, .5, 4], ['α', .5, .1, 1]]
    ][t];
    let names = params.map(x => x[0]), i = select('vary', 'Horizontal parameter', names), j = select('vary2', 'Heatmap vertical', names, 1);
    let key = 'cmp' + t + 'p', B = params.map(([l, v, a, b], i) => param(key + i, l, v, a, b, .05, 'model units'));
    if (!baseline || baseline.t !== t)
        baseline = { t, A: B.slice() };
    let A = baseline.A, labels = [['x', 'y', 'MRS'], ['VC', 'L', 'K'], ['Price X/Y', 'X₁', 'Y₁'], ['Real wage', 'Price', 'Wedge'], ['x', 'y', 'MRS'], ['Finite optimum (1=yes)', 'Unit cost', 'Price']][t];
    function calc([a, b, c, d, e]) {
        if (t === 0 || t === 4) {
            let o = demand(spec(t === 4 ? 2 : 0, d, e), a, b, c);
            return [o.x, o.y, o.m];
        }
        if (t === 1) {
            let o = cost(spec(0, e, .5, 0, d), a, b, c);
            return [o.c, o.x, o.y];
        }
        if (t === 2) {
            let p = (e * d / 100 + .5 * (1 - d / 100)) * b / ((1 - e) * c / 100 + .5 * (1 - c / 100)) / a, x = e * (c * a / 100 + d * b / (100 * p));
            return [p, x, (1 - e) * (p * c * a / 100 + d * b / 100)];
        }
        if (t === 5) {
            let s = spec(0, e, .5, 0, d);
            return [+(profit(s, a, b, c).z !== Infinity), cost(s, 1, b, c).c, a];
        }
        return [a / b, c * b / a, wedge(a, b).gap];
    }
    let old = calc(A), now = calc(B), [l, , lo, hi] = params[i], f = (v, x) => calc(v.map((u, h) => h === i ? x : u))[0], xs = seq(lo, hi), a = xs.map(x => [x, f(A, x)]), b = xs.map(x => [x, f(B, x)]);
    let p = plot(labels[0] + ' sensitivity', hi, max(1, ...a.concat(b).map(v => v[1])) * 1.1, l, labels[0], lo);
    p.path(a, gray, 'A · original', '7 5', 5);
    p.path(b, blue, 'B · modified');
    p.dot(A[i], old[0], gray, 'A');
    p.dot(B[i], now[0], blue, 'B');
    let dx = diff(x => f(B, x), B[i]), threshold = b.find((v, i) => i > 0 && (!v[1]) !== (!b[i - 1][1]));
    let rows = names.concat(labels).map((s, i) => { let a = A.concat(old)[i], b = B.concat(now)[i], d = b - a; return [s, F(a), F(b), F(d), a ? pct(d / a) : '—', near(a, b) ? 'Stable' : d > 0 ? '↑ Higher' : '↓ Lower']; });
    extraControls = row(action('capture', 'Set A from B', () => { baseline.A = B.slice(); render(); }) + action('animate', 'Animate A → B', () => animate(key + i, A[i], B[i])));
    let out = card('Original and modified outcomes', table(['Value', 'A', 'B', 'Δ', '%', 'Direction'], rows)) + p.show() + insight(labels[0] + ' changes by ' + F(now[0] - old[0]) + '.', `Local derivative ≈ ${F(dx)}. Elasticity ≈ ${F(div(dx * B[i], now[0]))}. ${threshold ? 'Zero transition near ' + F(threshold[0]) + '.' : 'No zero transition in this grid.'} At jumps disregard point derivatives. Utility levels are excluded from percentage comparisons.`);
    if (i === j)
        return out + 'Select distinct parameters for the heatmap.';
    let [l2, , u, v] = params[j], h = plot(labels[0] + ' heatmap', hi, v, l, l2, lo, u), cells = [];
    for (let x of seq(lo, hi, 22).slice(0, -1))
        for (let y of seq(u, v, 22).slice(0, -1)) {
            let a = B.slice();
            a[j] = y;
            cells.push([x, y, f(a, x)]);
        }
    h.legendItem('Low', gray);
    h.legendItem('High', blue);
    let M = max(...cells.map(a => a[2])) || 1;
    cells.forEach(([x, y, z]) => h.add(`<rect x="${h.sx(x)}" y="${h.sy(y + (v - u) / 22)}" width="${abs(h.sx(lo + (hi - lo) / 22) - h.sx(lo)) + .3}" height="${abs(h.sy(u + (v - u) / 22) - h.sy(u)) + .3}" fill="hsl(214,70%,${96 - 60 * z / M}%)"><title>${pair(x, y)} → ${F(z)}</title></rect>`));
    return out + h.show('Light to dark · 0 to ' + F(M));
}

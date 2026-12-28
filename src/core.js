const $ = s => document.querySelector(s), $$ = s => Array.from(document.querySelectorAll(s));
const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const blue = '#2961da', orange = '#d96a27', green = '#10855f', red = '#cc434f', gold = '#c18b16', gray = '#758398', teal = '#008582', purple = '#8956c9';
const glyphs = [
    'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    'M4 5h16M4 12h16M4 19h16M8 3v4M16 10v4M10 17v4',
    'M20 5H8l-3 15-3-7H1M11 10l7 7m0-7-7 7',
    'M8 8a4 4 0 1 0 8 0 4 4 0 1 0-8 0M4 21a8 7 0 0 1 16 0',
    'M3 21V4h4l1 9 6-5v5l7-5v13zM7 17h1m4 0h1m4 0h1',
    'M3 3v18h18M6 17 20 5M6 6l14 11',
    'M2 5h20v14H2zM3 8q9 0 17 11M4 5q8 11 17 11',
    'M12 3v17m-5 1h10M3 6l18-1M6 6l-4 9q4 4 8 0L6 6M18 5l-4 9q4 4 8 0L18 5',
    'M8 3h8m-6 0v7L4 20h16l-6-10V3M8 14h8',
    'M9 3h6v5H9zM2 16h6v5H2zm14 0h6v5h-6zM12 8v4H5v4m7-4h7v4',
    'M4 7h16M4 17h16M9 4v6m6 4v6',
    'M4 21V9h5v12zm10 0V3h5v18z',
    'M6 19c8 2 3-17 11-15M5 10h12',
    'M3 4h18v13H3zM12 17v4m-5 0h10M10 8l5 3-5 2z',
    'M12 6Q8 3 2 5v15q6-2 10 0 4-2 10 0V5q-6-2-10 1v14',
    'M5 4h14v17H5zM8 12l3 3 5-6',
    'M5 3h10l4 4v14H5zM9 11h6m-6 5h6',
    'M3 5h18M3 12h18M3 19h18M8 3v4m8 3v4m-7 3v4',
    'M17 17l5 5M3 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0',
    'M20 15a9 9 0 0 1-11-12A9 9 0 1 0 20 15Z',
    'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
    'M4 10a8 8 0 1 1 1 7M4 4v6h6',
    'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
    'M5 3h14v18l-7-5-7 5z', 'M5 12h14m-6-6 6 6-6 6', 'M3 6h18M3 12h18M3 18h18', 'M4 6h16M4 18h16M7 3v18M17 3v18'
];
const icon = i => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${glyphs[i]}"/></svg>`;
const btn = (a, t, c = '', tip = '') => `<button type="button" class="${c}" data-act="${esc(a)}" ${tip ? 'title="' + esc(tip) + '" aria-label="' + esc(tip) + '"' : ''}>${t}</button>`;
const ib = (a, i, t) => btn(a, icon(i), 'icon', t), link = (l, t) => btn('lab:' + l, t, 'link'), eqLink = n => btn('eq:' + n, '(7-' + n + ')', 'tag');
const card = (title, s, cls = '') => `<section class="card ${cls}">${title ? '<h3>' + title + '</h3>' : ''}${s}</section>`;
const row = s => '<div class="row">' + s + '</div>', math = s => '<div class="math">' + s + '</div>', details = (t, s, o = false) => `<details ${o ? 'open' : ''}><summary>${t}</summary>${s}</details>`;
const table = (heads, rows) => `<div class="scroll"><table><thead><tr>${heads.map(h => '<th>' + h + '</th>').join('')}</tr></thead><tbody>${rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('')}</tbody></table></div>`;
let state = { page: 0, lab: 'exchange', eq: 0, p: {}, locks: {}, ranges: {}, theme: 0, precision: 5, level: 1, notes: {}, marks: [], done: [], seed: 712, layout: 0, scene: 0, step: 0, mode: 0, format: 0, frac: false, saves: [], matrix: null };
try {
    Object.assign(state, JSON.parse(localStorage.getItem('microLab4') || '{}'));
}
catch { }
function persist() { try {
    localStorage.setItem('microLab4', JSON.stringify(state));
}
catch { } }
function fmt(x, d = state.precision) {
    if (typeof x !== 'number')
        return x;
    if (!finite(x))
        return x === Infinity ? '∞' : '—';
    if (abs(x) < 1e-12)
        return '0';
    if (state.frac && abs(x) < 1e6)
        for (let k = 1; k <= 500; k++)
            if (abs(x * k - Math.round(x * k)) < 1e-12)
                return Math.round(x * k) + (k === 1 ? '' : '/' + k);
    return abs(x) >= 1e7 || abs(x) < 10 ** (-d) ? x.toExponential(min(5, d)) : String(+x.toFixed(d));
}
const F = fmt, pair = (x, y) => '(' + F(x) + ', ' + F(y) + ')', pct = x => F(100 * x, 2) + '%';
let definitions = {}, active = [], results = [], plots = [], actions = {}, statusList = [], animation, changed = '', extraControls = '', lastGraph = 0;
function rng(seed) { let x = seed >>> 0; return () => ((x = Math.imul(x, 1664525) + 1013904223 >>> 0) / 4294967296); }
function param(key, title, value, lo, hi, step = .01, unit = 'units', hint = '') {
    const spec = { key, title, value, lo, hi, step, unit, hint, lab: state.lab };
    definitions[key] = spec;
    if (!active.includes(key))
        active.push(key);
    return numericParameter(spec);
}
function select(key,title,choices,value=0){
    active.push(key);
    return numericParameter(definitions[key]={key,title,choices,value,lo:0,hi:choices.length-1,step:1,unit:'option',lab:state.lab});
}
function field(key, title, value) {
    let v = typeof state.p[key] === 'string' ? state.p[key] : value;
    state.p[key] = v;
    definitions[key] = { key, title, value, field: true, lab: state.lab };
    active.push(key);
    return v;
}
function stats(items) {
    results.push(...items);
    return '<div class="stats">' + items.map(([t, v, c]) => `<div class="${priorResults.some(([l,x])=>l===t&&finite(x)&&finite(v)&&!near(x,v,1e-10))?'refreshed':''}"><small>${t}</small><strong style="color:${c || 'inherit'}">${F(v)}</strong></div>`).join('') + '</div>';
}
function check(label, pass, why = '', ok = '') {
    statusList.push([label, pass, pass === true ? ok : why]);
}
function insight(b, g, m) { return `<div class="insight"><b>${['Intuition', 'Economic interpretation', 'Mathematical interpretation'][state.level]}</b><div>${[b, g, m][state.level] || g || b}</div></div>`; }
let stepCount = 1;
function steps(lines) {
    stepCount = lines.filter(Boolean).length;
    let items = lines.filter(Boolean), n = state.page === 13 ? max(0, state.step - 1) : state.reveal || items.length;
    let show = state.format === 2 ? items.slice(-1) : state.format === 1 ? items.filter(t => /[0-9]/.test(t)).slice(0, n) : items.slice(0, n);
    if (state.page === 13 && state.step === 4)
        show = items;
    return card('Calculation steps ' + row(btn('reveal', state.reveal ? 'Next step' : 'Start steps') + btn('play', '▷ Play') + btn('all', 'Show all')), `<ol class="steps">${show.map(x => '<li>' + x + '</li>').join('')}</ol>`, 'calc');
}
function pref(k, prod = false, boxMode = false, who = '', defaults = [0, .5, .5]) {
    let choices = prod ? technologies : families;
    const key = (a) => k + a, title = a => who ? who + ' · ' + a : a;
    let type = select(key('type'), title(prod ? 'Technology' : 'Preferences'), boxMode ? choices.slice(0, 4) : choices, defaults[0]);
    let a = type === choices.length - 1 ? 1 : param(key('a'), title('α · First weight'), defaults[1], .05, type === 1 ? .95 : 2, .05, 'ratio');
    let b = type === 1 ? 1 - a : type === choices.length - 1 ? 1 : param(key('b'), title('β · Second weight'), defaults[2], .05, 2, .05, 'ratio');
    let rho = type === 1 ? param(key('rho'), title('ρ · Substitution'), 0, -3, .95, .05, 'index') : 0;
    let A = prod || type < 4 ? param(key('A'), title('A · Scale'), 1, .2, 5, .05, '×') : 1;
    let expr = type === choices.length - 1 ? field(key('custom'), 'Expression · x, y', 'sqrt(x*y)') : '';
    return spec(type, a, b, rho, A, expr, prod);
}
function on(a, fn) { actions[a] = fn; }
function action(a, label, fn, cls = '') { on(a, fn); return btn(a, label, cls); }
function apply(p) { for (let [k, v] of Object.entries(p))
    if (!state.locks[k])
        state.p[k] = v; render(); }

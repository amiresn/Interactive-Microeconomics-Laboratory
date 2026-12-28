let count = 0;
function ok(x, msg) { assert.ok(x, msg); count++; }
function close(x, y, msg) { ok(near(x, y), msg || x + ' ≠ ' + y); }
const baseSpec = spec(), o0 = demand(baseSpec, 120, 4, 2);
close(o0.x, 15);
close(o0.y, 30);
close(o0.z, sqrt(450));
close(o0.m, 2);
let cost0 = cost(baseSpec, 10, 2, 8);
close(cost0.x, 20);
close(cost0.y, 5);
close(cost0.c, 80);
let box0 = box(baseSpec, baseSpec, 100, 100);
for (let x of seq(1, 99))
    close(box0.curve(x).y, x);
let m0 = market(100, 2, 20, 2);
close(m0.p, 20);
close(m0.q, 60);
let tr = trade(1 / 3, 2 / 3, 3);
close(tr.need, 1);
close(tr.made, 2);
close(tr.gain, 1);
close(wedge(6, 3).real, 2);
close(wedge(6, 3).gap, 4);
close(demand(spec(2, 2, 1), 20, 1, 1).x, 20);
let kink = demand(spec(3, 2, 1), 30, 1, 1);
close(kink.x, 10);
close(kink.y, 20);
ok(!finite(kink.m));
assert.throws(() => demand(baseSpec, 120, -1, 2));
assert.throws(() => cost(baseSpec, -1, 2, 5));
assert.throws(() => box0.solve(101));
ok(!finite(spec(5).f(-1, 1)));
ok(!finite(div(1, 0)));
close(parser('sqrt(x*y)+min(1,2)^2')(2, 8), 5);
for (let s of ['eval(1)', 'x;y', 'constructor(x)', 'window.x', 'max(x)', 'exp(x,x)'])
    assert.throws(() => parser(s));
close(spec(1, .4, .6, 0).f(6, 3), spec(0, .4, .6).f(6, 3));
ok(profit(baseSpec, 9, 2, 8).z === Infinity);
ok(profit(spec(0, .8, .8), .1, 10, 10).z === Infinity);
let sym = matrixOps([[2, 1], [1, 2]], [[1, 0], [0, 1]], [3, 3]);
close(sym.det, 3);
close(sym.eigen[0], 1);
close(sym.eigen[1], 3);
close(sym.sol[0], 1);
for (let i = 0; i < 150; i++) {
    let { p } = generated(3, i + 1729), { p: p2 } = generated(3, i + 1729);
    ok(JSON.stringify(p) === JSON.stringify(p2));
    let r = rng(i * 85719), s = spec(i % 4, .2 + .6 * r(), .2 + .6 * r(), r() * 1.8 - 1), d = demand(s, p.I, p.px, p.py);
    close(d.res, 0);
    ok(d.x >= 0 && d.y >= 0 && finite(d.z));
    let c = cost(s, p.Q, p.w, p.rent);
    close(c.z, p.Q);
    let b = box(baseSpec, baseSpec, p.eX, p.eY), e = b.at(p.eex * p.eX / 100, p.eey * p.eY / 100), eq = b.equilibrium(e);
    close(eq.dx, 0);
    close(eq.dy, 0);
    close(eq.a.x, p.ex * p.eX / 100);
    ok(b.test(b.curve(.3 * p.eX)).efficient);
    let m = market(p.ma, p.mb, p.mc0, p.md);
    close(m.q, p.mc0 + p.md * m.p);
    let productionBox = box(s, baseSpec, 100, 100), sol = productionBox.solve(40);
    close(sol.b.z, 40);
    ok(sol.x >= 0 && sol.y >= 0 && sol.x <= 100 && sol.y <= 100);
}
console.log('numerical assertions', count);
ok(new Set(nodes.map(t => t.id)).size === nodes.length);
ok(order().length === nodes.length);
ok(edges.every(([a, b]) => node(a) && node(b)));
ok(nodes.every(t => labs[t.lab]));
ok(atlas.length === 14);
let charts = 0, viewsTested = 0;
function inspect(tag, save = false) {
    let html = $('#main').innerHTML;
    ok(!html.includes('Check inputs'), tag + ' failed domain check');
    ok(!html.match(/NaN|undefined[<"]|Infinity/), tag + ' invalid number');
    for (let [_, a] of html.matchAll(/data-act="([^"]+)"/g)) {
        if (a.startsWith('lab:'))
            ok(labs[a.slice(4)], tag + ' ' + a);
        if (a.startsWith('eq:'))
            ok(node(a.slice(3)));
    }
    let svg = Array.from(html.matchAll(/<svg xmlns="http[^]*?<\/svg>/g), m => m[0]);
    if (save)
        svg.forEach((s, i) => fs.writeFileSync('tests/output/' + tag + i + '.svg', s));
    charts += svg.length;
    viewsTested++;
}
fs.mkdirSync('tests/output', { recursive: true });
for (let i = 0; i < 18; i++) {
    go(i);
    inspect('page' + i, i === 0 || i === 9);
}
for (let n of atlas) {
    equation(+n.id);
    inspect('eq' + n.id, true);
}
for (let lab of Object.keys(labs)) {
    jump(lab);
    inspect(lab);
}
for (let i = 0; i < scenes.length; i++) {
    state.page = 13;
    sceneJump(i);
    inspect('scene' + i);
}
for (let n = 0; n < 15; n++) {
    let s = generated(n, 77);
    restore(s);
    inspect('scenario' + n);
}
for (let [lab, key, size] of [['consumer', 'ctype', 7], ['firm', 'ttype', 6], ['graph', 'layout', 5], ['compare', 'cmp', 6], ['single', 'function', 6], ['rates', 'rateMode', 3]]) {
    for (let i = 0; i < size; i++) {
        state.p = { [key]: i };
        jump(lab);
        inspect(lab + i);
    }
}
for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++) {
        state.p = { eItype: i, eIItype: j };
        jump('exchange');
        inspect('box' + i + j);
    }
console.log({ viewsTested, charts, count });
let violations = [];
for (let i = 0; i < 180; i++) {
    const r = rng(i * 983 + 23), make = () => spec(Math.floor(r() * 4), .15 + .7 * r(), .15 + .7 * r(), 1.7 * r() - .9);
    let s = make(), t = make(), b = box(s, t, 100, 100);
    let p = b.at(100 * r(), 100 * r()), { M, N } = b.test(p);
    if (N.b.z + 1e-5 < p.b.z || M.a.z + 1e-5 < p.a.z || N.a.z + 1e-5 < p.a.z || M.b.z + 1e-5 < p.b.z)
        violations.push([i, s.kind, t.kind, M.a.z - p.a.z, M.b.z - p.b.z, N.a.z - p.a.z, N.b.z - p.b.z]);
}
console.log('Violations', violations.length, violations.slice(0, 5));
assert.equal(violations.length, 0);
for (let i = 0; i < 60; i++) {
    let random = rng(i * 193), make = () => spec(i % 4, .2 + .6 * random(), .2 + .6 * random(), 1.7 * random() - .9);
    let s = make(), t = spec(Math.floor(random() * 4), .5, .4, -.5), b = box(s, t, 100, 90);
    for (let z of [0, .5 * t.f(100, 90), t.f(100, 90)]) {
        let x = b.solve(z, false, false);
        close(x.b.z, z);
    }
}
ok(generalSpectrum([[0, -1], [1, 0]], []).includes('i'));
close(cost(spec(4, .5, .5, 0, 1, '', true), 10, 2, 8).z, 10);
assert.throws(() => cost(spec(4, .5, .5, 0, 1, '', true), 13, 2, 8));
for (let i = 0; i < 14; i++) {
    equation(i + 1);
    fs.writeFileSync('tests/output/equation-' + (i + 1) + '.html', $('#main').innerHTML);
}
for (let i = 0; i < 5; i++) {
    state.p = {};
    jump('matrix');
    actions['generate' + i]();
    inspect('matrix generator ' + i);
}
state.p = {};
go(0);
let ex1 = state.p.ex;
plots[0].handles[Object.keys(plots[0].handles).at(-1)](73, 24);
render();
close(state.p.ex, 73);
close(state.p.ey, 24);
handle('save');
let saved = state.saves.at(-1);
handle('reset');
close(state.p.ex, ex1);
restore(JSON.parse(JSON.stringify(saved)));
close(state.p.ex, 73);
go(13);
advance(1);
close(state.step, 1);
advance(-1);
close(state.step, 0);
for (let i = 0; i < scenes.length; i++)
    for (let j of [2, 3, 4]) {
        state.scene = i;
        state.step = j;
        setScene();
        render();
        inspect('build' + i + '-' + j);
    }
console.log('Final checks', { viewsTested, charts, count });

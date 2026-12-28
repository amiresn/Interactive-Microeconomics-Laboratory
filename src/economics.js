const { abs, min, max, sqrt, exp, log, pow, sin, cos, PI } = Math, finite = Number.isFinite, clamp = (x, a, b) => max(a, min(b, x)), range = (n, f) => Array.from({ length: n }, (_, i) => f(i)), sum = a => a.reduce((x, y) => x + y, 0);
const seq = (a, b, n = 100) => range(n + 1, i => a + (b - a) * i / n), near = (a, b, t = 1e-6) => finite(a) && finite(b) && abs(a - b) <= t * max(1, abs(a), abs(b)), div = (a, b) => b === 0 ? NaN : a / b;
function requireValue(ok, msg) { if (!ok)
    throw Error(msg); }
function parser(s) {
    const t = s.match(/(?:\d+\.?\d*|\.\d+)|[a-z]+|\S/g) || [];
    requireValue(t.length > 0 && t.length <= 100, 'Use 1–100 expression tokens.');
    const ops = { '+': (a, b) => a + b, '-': (a, b) => a - b, '*': (a, b) => a * b, '/': div, '^': pow }, fn = { sin, cos, exp, ln: log, log, sqrt, abs, min, max };
    let i = 0;
    function read(p = 0) {
        let a = t[i++], f;
        if (a === '-') {
            let g = read(3);
            f = (x, y) => -g(x, y);
        }
        else if (a === 'x' || a === 'y')
            f = (x, y) => a === 'x' ? x : y;
        else if (finite(+a))
            f = () => +a;
        else {
            requireValue(a === '(' || Object.hasOwn(fn, a) && t[i++] === '(', 'Use x, y, numbers, + − * / ^ and supported functions.');
            let g = read(), h;
            if (a === 'min' || a === 'max') {
                requireValue(t[i++] === ',', 'Expected two arguments.');
                h = read();
            }
            requireValue(t[i++] === ')', 'Missing closing parenthesis.');
            f = a === '(' ? g : (x, y) => h ? fn[a](g(x, y), h(x, y)) : fn[a](g(x, y));
        }
        while (i < t.length) {
            let o = t[i], k = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 3 }[o];
            if (!k || k < p)
                break;
            i++;
            let g = f, h = read(k + (o !== '^'));
            f = (x, y) => ops[o](g(x, y), h(x, y));
        }
        return f;
    }
    let f = read();
    requireValue(i === t.length, 'Unexpected token. Write multiplication with *.');
    return (x, y) => { let v = f(x, y); return finite(v) ? v : NaN; };
}
function diff(f, x, h = 1e-5 * max(1, abs(x))) { return (f(x + h) - f(x - h)) / (2 * h); }
function curvature(f, x, y, u, v) {
    const h = 1e-4 * min(1, x / (abs(u) || 1), y / (abs(v) || 1));
    return h > 0 ? (f(x + h * u, y + h * v) - 2 * f(x, y) + f(x - h * u, y - h * v)) / (h * h) : NaN;
}
function bisect(f, l, r, n = 60) {
    requireValue(f(l) <= 1e-9 && f(r) >= -1e-9, 'No feasible root in the search interval.');
    for (let i = 0; i < n; i++) {
        let m = (l + r) / 2;
        if (f(m) < 0)
            l = m;
        else
            r = m;
    }
    return (l + r) / 2;
}
const families = ['Cobb–Douglas', 'CES', 'Perfect substitutes', 'Perfect complements', 'Quasi-linear', 'Logarithmic', 'Custom'], technologies = ['Cobb–Douglas', 'CES', 'Linear', 'Leontief', 'Quadratic', 'Custom'];
function spec(kind = 0, a = .5, b = .5, rho = 0, A = 1, expression = 'sqrt(x*y)', prod = false) {
    if (prod)
        kind = [0, 1, 2, 3, 7, 6][kind];
    requireValue(a > 0 && b > 0 && A > 0 && (kind !== 1 || a < 1 && rho < 1), 'Positive coefficients required. CES needs 0 < α < 1 and ρ < 1.');
    let g = kind === 6 ? parser(expression) : null;
    const d = [a + b, 1, 1, 1, NaN, NaN, NaN, NaN][kind];
    function f(x, y) {
        if (x < 0 || y < 0)
            return NaN;
        switch (kind) {
            case 0: return A * x ** a * y ** b;
            case 1: return A * (rho === 0 ? x ** a * y ** (1 - a) : rho < 0 && x * y === 0 ? 0 : (a * x ** rho + (1 - a) * y ** rho) ** (1 / rho));
            case 2: return A * (a * x + b * y);
            case 3: return A * min(a * x, b * y);
            case 4: return x > 0 ? a * log(x) + b * y : NaN;
            case 5: return x * y > 0 ? a * log(x) + b * log(y) : NaN;
            case 6: return A * g(x, y);
            case 7: return x <= 50 * a + 1e-9 && y <= 50 * b + 1e-9 ? A * (a * x + b * y - .01 * (x * x + y * y)) : NaN;
        }
    }
    function grad(x, y) {
        const z = f(x, y);
        if (!finite(z))
            return [NaN, NaN];
        switch (kind) {
            case 0: return [div(a * z, x), div(b * z, y)];
            case 1: return [A * a * (x / (z / A)) ** (rho - 1), A * (1 - a) * (y / (z / A)) ** (rho - 1)];
            case 2: return [A * a, A * b];
            case 3: return near(a * x, b * y, 1e-9) ? [NaN, NaN] : a * x < b * y ? [A * a, 0] : [0, A * b];
            case 4: return [a / x, b];
            case 5: return [a / x, b / y];
            case 7: return [A * (a - .02 * x), A * (b - .02 * y)];
            default: return [diff(t => f(t, y), x), diff(t => f(x, t), y)];
        }
    }
    // Minimum second quantity needed for a weak target, holding the first fixed.
    function need(x, z) {
        const q = z / A;
        if (f(x, 0) >= z)
            return 0;
        if (kind === 0 || kind === 1 && rho === 0)
            return x === 0 ? Infinity : (q / x ** a) ** (1 / (kind === 0 ? b : 1 - a));
        if (kind === 1) {
            const v = (q ** rho - a * x ** rho) / (1 - a);
            return v <= 0 ? Infinity : v ** (1 / rho);
        }
        if (kind === 2)
            return max(0, (q - a * x) / b);
        if (kind === 3)
            return a * x + 1e-12 >= q ? q / b : Infinity;
        if (kind === 4 || kind === 5)
            return x <= 0 ? Infinity : kind === 4 ? max(0, (z - a * log(x)) / b) : exp((z - a * log(x)) / b);
        if (kind === 7) {
            let D = b * b - .04 * (q - a * x + .01 * x * x);
            return D < 0 ? Infinity : 50 * (b - sqrt(D));
        }
        return NaN;
    }
    const formula = [A + ' x^' + a + ' y^' + b, A + ' [' + a + ' x^ρ + (1−' + a + ') y^ρ]^(1/ρ), ρ = ' + rho + (rho === 0 ? ' → x^α y^(1−α) times A' : ''), A + ' (' + a + 'x + ' + b + 'y)', A + ' min(' + a + 'x, ' + b + 'y)', a + ' ln x + ' + b + 'y', a + ' ln x + ' + b + ' ln y', A + ' (' + expression + ')', A + ' (' + a + 'x + ' + b + 'y − 0.01(x²+y²))'][kind];
    return { kind, a, b, rho, A, f, grad, need, d, formula };
}
function demand(s, I, p, q, cap = Infinity) {
    requireValue(min(p, q) > 0 && I >= 0, 'Income must be nonnegative and prices strictly positive.');
    let { kind: k, a, b, rho, f } = s, x = 0, y, tie = false;
    if (k === 0 || k === 5)
        x = I / p * a / (a + b);
    if (k === 1) {
        let l = (log(a * q / ((1 - a) * p))) / (1 - rho);
        x = I / (p + q * exp(-l));
    }
    if (k === 2) {
        tie = near(a * q, b * p, 1e-11);
        x = I / p * (tie ? .5 : a * q > b * p ? 1 : 0);
    }
    if (k === 3)
        x = I / (p + q * a / b);
    if (k === 4)
        x = a * q / (b * p);
    x = clamp(x, 0, min(cap, I / p));
    y = max(0, (I - x * p) / q);
    if (k === 1 && x < cap)
        y = I / (q + p * exp(log(a * q / ((1 - a) * p)) / (1 - rho)));
    if (k === 6) {
        let best = -Infinity;
        for (let u of seq(0, min(cap, I / p), 60))
            for (let v of seq(0, max(0, (I - p * u) / q), 60)) {
                let z = f(u, v);
                if (finite(z) && z > best) {
                    best = z;
                    x = u;
                    y = v;
                }
            }
    }
    return point(s, x, y, { tie, res: I - x * p - y * q });
}
function point(s, x, y, extra = {}) {
    let z = s.f(x, y), [u, v] = s.grad(x, y);
    return { x, y, z, u, v, m: div(u, v), ...extra };
}
function cost(s, Z, w, r) {
    requireValue(min(w, r) > 0 && Z >= 0, 'Check target and factor prices.');
    let { kind: k, f, a, b, A } = s, x = 0, y = 0;
    if (k === 7) {
        requireValue(Z <= f(50 * a, 50 * b) + 1e-10, 'Infeasible target. Maximum quadratic output is ' + f(50 * a, 50 * b));
        let t = bisect(t => f(50 * max(0, a + w * t), 50 * max(0, b + r * t)) - Z, -max(a / w, b / r), 0);
        x = 50 * max(0, a + w * t);
        y = 50 * max(0, b + r * t);
    }
    else if (k === 6) {
        let best = Infinity;
        for (let u of seq(0, 100, 150))
            for (let v of seq(0, 100, 150))
                if (f(u, v) >= Z && w * u + r * v < best) {
                    best = w * u + r * v;
                    x = u;
                    y = v;
                }
        requireValue(finite(best), 'No feasible grid point on [0,100]². Global feasibility unknown.');
    }
    else if (Z > 0) {
        let t = demand(s, 1, w, r), scale = (Z / t.z) ** (1 / s.d);
        x = t.x * scale;
        y = t.y * scale;
    }
    return point(s, x, y, { c: x * w + y * r });
}
function profit(s, p, w, r) {
    if (s.kind === 6)
        return { status: 'Unknown globally · arbitrary technology' };
    if (s.kind === 7) {
        let x = 50 * max(0, s.a - w / (p * s.A)), y = 50 * max(0, s.b - r / (p * s.A));
        return { status: 'Finite · concave technology', z: s.f(x, y) };
    }
    let c = cost(s, 1, w, r).c;
    if (s.d > 1 + 1e-12 || near(s.d, 1, 1e-12) && p > c + 1e-10)
        return { status: 'Unbounded profit', z: Infinity };
    if (near(s.d, 1, 1e-12))
        return near(p, c, 1e-10) ? { status: 'Any scale · price equals unit cost' } : { status: 'Shutdown', z: 0 };
    return { status: 'Finite · decreasing returns', z: (p * s.d / c) ** (s.d / (1 - s.d)) };
}
function market(a, b, c, d, n = 1) {
    requireValue(min(a, b, d, n) > 0, 'Positive demand intercept, slopes and firm count required.');
    let p = (a - n * c) / (b + n * d), q = a - b * p;
    requireValue(p >= 0 && q >= 0, 'No positive interior intersection. Check for excess supply at zero price or no trade.');
    return { p, q, cs: q * q / (2 * b), ps: q * q / (2 * n * d) };
}
function wedge(mp, k) { requireValue(min(mp, k) > 0, 'MP and multiplier must be positive.'); return { real: mp / k, gap: mp - mp / k }; }
function trade(a, b, z) { return { made: z * b, need: z * a, gain: z * (b - a) }; }
function box(A, B, X, Y) {
    const at = (x, y) => ({ a: point(A, x, y), b: point(B, X - x, Y - y), x, y });
    const smooth = [A, B].every(s => s.kind < 2);
    // Negative slopes are monotone in y at fixed x for smooth families.
    const ratio = (s, x, y) => s.kind === 0 ? s.a * y / (s.b * x) : s.a / (1 - s.a) * (y / x) ** (1 - s.rho);
    function curve(x) {
        if (x === 0 || x === X)
            return at(x, x === 0 ? 0 : Y);
        let y = A.kind === 0 && B.kind === 0 ? Y * B.a * A.b * x / (A.a * B.b * (X - x) + B.a * A.b * x) : bisect(y => ratio(A, x, y) - ratio(B, X - x, Y - y), 0, Y);
        return at(x, y);
    }
    function solve(z, swap = false, weak = true) {
        let C = swap ? B : A, D = swap ? A : B;
        requireValue(z >= 0 && z <= D.f(X, Y) + 1e-8, 'The promised level exceeds feasible output or utility.');
        if (smooth) {
            if (z === 0)
                return curve(swap ? 0 : X);
            return curve(bisect(x => { let p = curve(x); return swap ? p.a.z - z : z - p.b.z; }, 0, X));
        }
        // Optimize C along the lower contour of D, allocating all slack to C.
        let lo = 0, hi = X;
        if (D.f(0, Y) < z)
            lo = bisect(x => D.f(x, Y) - z, 0, X);
        let val = t => C.f(max(0, X - t), clamp(Y - D.need(t, z), 0, Y));
        for (let i = 0; i < 80; i++) {
            let l = (2 * lo + hi) / 3, r = (lo + 2 * hi) / 3;
            if (val(l) < val(r))
                lo = l;
            else
                hi = r;
        }
        let u = (lo + hi) / 2, v = clamp(D.need(u, z), 0, Y);
        if (C.kind === 3 && weak) {
            let c = val(u) / C.A;
            u = clamp(X - c / C.a, 0, X);
            v = clamp(Y - c / C.b, 0, Y);
        }
        if (!weak && D.kind === 2)
            u = min(u, z / (D.A * D.a));
        if (!weak && D.kind === 1 && D.rho > 0 && D.f(u, 0) > z)
            u = bisect(t => D.f(t, 0) - z, 0, u);
        if (!weak) {
            v = clamp(D.need(u, z), 0, Y);
            if (z === 0 && D.kind === 3)
                v = 0;
        }
        return swap ? at(u, v) : at(X - u, Y - v);
    }
    function test(p) {
        let N = solve(p.b.z), M = solve(p.a.z, true);
        const da = N.a.z - p.a.z, db = M.b.z - p.b.z;
        return { N, M, da, db, efficient: da <= 1e-6 * max(1, p.a.z) && db <= 1e-6 * max(1, p.b.z) };
    }
    function equilibrium(e) {
        function excess(p) {
            let a = demand(A, e.x * p + e.y, p, 1), b = demand(B, (X - e.x) * p + Y - e.y, p, 1);
            if (a.tie) {
                a.x = clamp(X - b.x, 0, (p * e.x + e.y) / p);
                a.y = e.y + p * (e.x - a.x);
            }
            if (b.tie) {
                b.x = clamp(X - a.x, 0, (p * (X - e.x) + Y - e.y) / p);
                b.y = Y - e.y + p * (X - e.x - b.x);
            }
            if (a.tie)
                a = point(A, a.x, max(0, a.y), { tie: true });
            if (b.tie)
                b = point(B, b.x, max(0, b.y), { tie: true });
            return { p, a, b, dx: a.x + b.x - X, dy: a.y + b.y - Y };
        }
        for (let s of [A, B])
            if (s.kind === 2) {
                let t = excess(s.a / s.b);
                if (abs(t.dx) < 1e-8)
                    return t;
            }
        let l = -25, h = 25;
        if (excess(exp(l)).dx < 0 || excess(exp(h)).dx > 0)
            return null;
        let t = excess(exp(bisect(v => -excess(exp(v)).dx, l, h, 90)));
        return abs(t.dx) + abs(t.dy) < 1e-5 ? t : null;
    }
    return { at, solve, test, curve, smooth, equilibrium };
}

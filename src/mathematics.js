function single() {
    let mode = select('function', 'Function', ['Linear', 'Quadratic', 'Power', 'Logarithm', 'Exponential', 'Non-convex technology'], 1), a = param('slope', 'a · Coefficient', 1, -3, 3, .1, '×'), b = param('bend', 'b · Shape', 3, .5, 5, .1, '×'), x = param('arg', 'x · Evaluation', 3, .1, 6, .1);
    let f = t => [a * t + b, a * (t - b) ** 2, a * t ** b, a * log(t), a * exp(t / b), 10 + .2 * t * t + 2 * cos(3 * t) + a * t][mode];
    let m = diff(f, x), h = .0001, d = (f(x + h) - 2 * f(x) + f(x - h)) / h ** 2;
    let pts = seq(.1, 6, 900).concat([b]).sort((a, b) => a - b), zs = pts.map(f), lo = min(...zs), hi = max(...zs), delta = max(.5, (hi - lo) * .15);
    let g = plot('Stationary points and boundaries', 6, hi + delta, 'x (units)', 'f(x)', .1, lo - delta);
    g.line(f, blue, ['ax+b', 'a(x−b)²', 'axᵇ', 'a ln x', 'a exp(x/b)', '10 + .2x² + 2 cos(3x) + ax'][mode]);
    g.line(t => f(x) + m * (t - x), orange, 'Tangent', '6 4');
    g.dot(x, f(x), blue, 'x', t => state.p.arg = t);
    let local = pts.filter((x, i) => i > 0 && i < pts.length - 1 && (zs[i] - zs[i - 1]) * (zs[i + 1] - zs[i]) < 0);
    local.forEach(t => g.dot(t, f(t), purple, ''));
    let xmin = pts[zs.indexOf(lo)], xmax = pts[zs.indexOf(hi)];
    check('Stationary maximum', abs(m) < 1e-6 ? d < 0 ? true : d > 0 ? false : 'review' : null, 'Positive curvature means a local minimum. A flat point requires further tests.');
    return g.show('Domain [0.1, 6] · extrema estimated using 901 samples plus b.') + stats([['f(x)', f(x)], ['First derivative', m], ['Second derivative', d]]) + insight('Highest value ' + F(hi) + ' at ' + F(xmax) + '.', `Sample minimum ${pair(xmin, lo)}, maximum ${pair(xmax, hi)}. ${abs(m) < 1e-6 ? d > 0 ? 'Tangency gives a minimum here.' : d < 0 ? 'A strict local maximum still needs a global check.' : 'Second-order test inconclusive.' : 'The slope is nonzero.'} Local turning points near ${local.map(x => F(x, 3)).join(', ') || 'none on grid'}.`) + steps(['f′ ≈ [f(x+h)−f(x−h)]/(2h), h = ' + F(1e-5 * max(1, x)), `Tangent y = ${F(f(x))} + ${F(m)}(t−${F(x)}).`, `Second central difference at h = 0.0001 gives ${F(d)}.`]);
}
function multi() {
    let a = param('h1', 'a · x curvature', 2, -4, 4, .1), b = param('h2', 'b · y curvature', 2, -4, 4, .1), c = param('h3', 'c · Cross effect', .5, -4, 4, .1), x = param('hx', 'x · Allocation', 3, 0, 10, .1), y = param('hy', 'y · Allocation', 4, 0, 10, .1), r = param('hr', 'R · Total', 8, 1, 10, .1), angle = param('dir', 'Direction', 30, 0, 360, 1, '°') * PI / 180;
    let f = (x, y) => 6 * x + 4 * y - (a * x * x + b * y * y) / 2 + c * x * y, u = 6 - a * x + c * y, v = 4 - b * y + c * x, z = f(x, y), H = [[-a, c], [c, -b]], det = a * b - c * c, d = a + b + 2 * c, star = div(2 + (b + c) * r, d), points = [0, r, clamp(star || 0, 0, r)].sort((x, y) => f(y, r - y) - f(x, r - x)), best = points[0], slope = 2 + (b + c) * r - d * best;
    let p = plot('Quadratic contours', 10, 10, 'x (units)', 'y (units)');
    for (let i of [-10, 0, 10])
        march(p, f, z + i, 10, 10, i ? gray : blue, 'Level ' + F(z + i));
    p.line(t => r - t, teal, 'Resource limit');
    p.dot(x, y, blue, 'D', (u, v) => { state.p.hx = u; state.p.hy = v; });
    p.dot(best, r - best, green, 'S');
    check('Current equality', near(x + y, r), 'The trial point is off the constraint.');
    check('KKT at S', best === 0 ? slope <= 1e-6 : best === r ? slope >= -1e-6 : near(slope, 0), 'Directional signs fail.');
    return p.show() + math('f = 6x + 4y − (ax²+by²)/2 + cxy') + stats([['Gradient', pair(u, v)], ['dy/dx', div(-u, v)], ['Directional rate', u * cos(angle) + v * sin(angle)], ['det H', det]]) + steps([`df = ${F(u)}dx + ${F(v)}dy. On a level curve set df=0. The tangent plane at D adds df to ${F(z)}.`, `H = [${pair(-a, c)}, ${pair(c, -b)}]. ${det > 0 ? a > 0 ? 'Strictly concave, hence quasi-concave.' : 'Strictly convex.' : det < 0 ? 'Indefinite.' : 'Singular.'} Unconstrained stationary point = ${pair(div(6 * b + 4 * c, det), div(4 * a + 6 * c, det))} when invertible.`, `ℒ = f + λ(R−x−y). Set fₓ=fᵧ=λ at an interior optimum. Border H by (−1,−1) and 0. Its determinant is a+b+2c = ${F(d)}.`, `Along y=R−x the derivative is 2+(b+c)R−(a+b+2c)x. Compare both endpoints and feasible stationary candidates.`, `S = ${pair(best, r - best)}, f = ${F(f(best, r - best))}. Reduced derivative ${F(slope)} must be ≤ 0 at the left endpoint, ≥ 0 at the right, zero inside. These are the bound KKT conditions.`]) + surface(f, 10, 10, 'Surface and tangent plane', ['x', 'y', 'f'], (i, j) => z + u * (i - x) + v * (j - y));
}
const mat = (m, n, f) => range(m, i => range(n, j => f(i, j))), dotProduct = (a, b) => sum(a.map((x, i) => x * b[i]));
function matrixOps(A, B, v) {
    let m = A.length, n = A[0].length, trace = [], M = A.map((r, i) => r.concat(range(m, j => +(i === j)), v[i])), det = 1;
    let product = mat(m, m, (i, j) => { let b = B.map(r => r[j]), z = dotProduct(A[i], b); trace.push('AB[' + (i + 1) + ',' + (j + 1) + '] = ' + A[i].map((x, k) => x + '×' + b[k]).join(' + ') + ' = ' + F(z)); return z; });
    if (m !== n)
        return { product, trace };
    for (let i = 0; i < n; i++) {
        let k = i;
        for (let j = i + 1; j < n; j++)
            if (abs(M[j][i]) > abs(M[k][i]))
                k = j;
        if (k !== i) {
            [M[i], M[k]] = [M[k], M[i]];
            det *= -1;
            trace.push('Swap rows ' + (i + 1) + ' and ' + (k + 1));
        }
        let p = M[i][i];
        if (abs(p) < 1e-10) {
            det = 0;
            trace.push('Small pivot. Unique solution unavailable.');
            break;
        }
        det *= p;
        M[i] = M[i].map(x => x / p);
        trace.push('Divide row ' + (i + 1) + ' by ' + F(p) + ' → ' + M[i].map(x => F(x)).join(', '));
        for (let j = 0; j < n; j++)
            if (i !== j) {
                let u = M[j][i];
                M[j] = M[j].map((x, k) => x - u * M[i][k]);
                trace.push('R' + (j + 1) + ' − ' + F(u) + 'R' + (i + 1) + ' → ' + M[j].map(x => F(x)).join(', '));
            }
    }
    let eigen = [], symmetric = A.every((r, i) => r.every((x, j) => x === A[j][i]));
    if (symmetric) {
        let D = A.map(r => r.slice());
        for (let iter = 0; iter < 200; iter++) {
            let x = 0, y = 0, z = 0;
            D.forEach((r, i) => r.forEach((u, j) => { if (j > i && abs(u) > z) {
                x = i;
                y = j;
                z = abs(u);
            } }));
            if (z < 1e-10)
                break;
            let angle = Math.atan2(2 * D[x][y], D[y][y] - D[x][x]) / 2, c = cos(angle), s = sin(angle);
            function rotate(r, i, j) { let t = r[i]; r[i] = c * t - s * r[j]; r[j] = s * t + c * r[j]; }
            D.forEach(r => rotate(r, x, y));
            for (let j = 0; j < n; j++) {
                let col = D.map(r => r[j]);
                rotate(col, x, y);
                D[x][j] = col[x];
                D[y][j] = col[y];
            }
            trace.push('Jacobi (' + (x + 1) + ',' + (y + 1) + ') angle ' + F(angle) + ' rad → ' + D.map((r, i) => F(r[i])).join(', '));
        }
        eigen = D.map((r, i) => r[i]);
    }
    return { det, trace, product, inv: det ? M.map(r => r.slice(n, 2 * n)) : null, sol: det ? M.map(r => r[2 * n]) : null, eigen, symmetric };
}
function matrix() {
    let m = param('rows', 'Rows', 2, 1, 6, 1, 'rows') | 0, n = param('cols', 'Columns', 2, 1, 6, 1, 'columns') | 0;
    let old = state.matrix || {}, A = mat(m, n, (i, j) => old.A?.[i]?.[j] ?? (i === j ? 3 : 1)), B = mat(n, m, (i, j) => old.B?.[i]?.[j] ?? +(i === j)), v = mat(m, 1, i => old.v?.[i]?.[0] ?? 1);
    state.matrix = { A, B, v };
    let edit = (a, k) => table(a[0].map((_, i) => k + (i + 1)), a.map((r, i) => r.map((t, j) => `<input type="number" step="any" aria-label="${k} ${i + 1} ${j + 1}" data-cell="${k},${i},${j}" value="${t}">`)));
    let display = a => table(a[0].map((_, i) => i + 1), a.map(r => r.map(x => F(x))));
    let ops = matrixOps(A, B, v.flat()), { trace, product, inv, eigen, det, sol } = ops;
    function generate(type) {
        let r = rng(++state.seed);
        if (type)
            state.p.rows = state.p.cols = m = max(m, 2);
        let C = mat(m, type ? m : n, (i, j) => Math.floor(10 * r()) - 5);
        if (type === 1 || type === 2)
            C = mat(m, m, (i, j) => (dotProduct(C[i], C[j]) + (i === j ? 1 : 0)) * (type === 1 ? 1 : -1));
        if (type === 3)
            C = mat(m, m, (i, j) => i === j ? (i ? 1 : -1) * (1 + Math.floor(r() * 6)) : 0);
        if (type === 4)
            C[1] = C[0].slice();
        state.matrix.A = C;
        render();
    }
    let out = card('Edit A, B and vector v', row(['Random', 'Positive definite', 'Negative definite', 'Indefinite', 'Singular'].map((l, i) => action('generate' + i, l, () => generate(i))).join('')) + edit(A, 'A') + edit(B, 'B') + edit(v, 'v'));
    out += card('Matrix product AB', display(product));
    if (m === n) {
        let add = mat(m, n, (i, j) => { trace.push('Sum ' + A[i][j] + ' + ' + B[i][j] + ' = ' + F(A[i][j] + B[i][j])); return A[i][j] + B[i][j]; });
        out += card('A + B', display(add)) + stats([['det A', det], ['Eigenvalues', eigen.length ? eigen.map(x => F(x)).join(', ') : generalSpectrum(A, trace)], ['Ax = v', sol ? sol.map(x => F(x)).join(', ') : 'No unique solution']]);
        if (inv)
            out += card('Inverse of A', display(inv));
        if (eigen.length)
            out += math(min(...eigen) > 1e-8 ? 'Positive definite · local minimum at stationarity' : max(...eigen) < -1e-8 ? 'Negative definite · local maximum at stationarity' : min(...eigen) < -1e-8 && max(...eigen) > 1e-8 ? 'Indefinite · saddle' : 'Semidefinite · higher-order tests needed');
        check('Invertibility', !!det, 'Zero or small pivot. Test consistency separately.');
    }
    return out + details('Elimination, products and rotations', trace.join('<br>'));
}
// Faddeev–LeVerrier coefficients, then simultaneous polynomial roots for small nonsymmetric examples.
function generalSpectrum(A, trace) {
    let n = A.length, I = mat(n, n, (i, j) => +(i === j)), B = I, c = [1];
    for (let k = 1; k <= n; k++) {
        let C = mat(n, n, (i, j) => sum(A[i].map((x, r) => x * B[r][j])));
        c[k] = -sum(C.map((r, i) => r[i])) / k;
        trace.push('c' + k + ' = −tr(AB' + (k - 1) + ') / ' + k + ' = ' + F(c[k]));
        B = mat(n, n, (i, j) => C[i][j] + I[i][j] * c[k]);
    }
    if (A.every((r, i) => r.every((x, j) => i <= j || x === 0)) || A.every((r, i) => r.every((x, j) => i >= j || x === 0)))
        return A.map((r, i) => F(r[i])).join(', ');
    let mul = ([a, b], [x, y]) => [a * x - b * y, a * y + b * x], sub = ([a, b], [x, y]) => [a - x, b - y], poly = z => c.reduce((a, b) => sub(mul(a, z), [-b, 0]), [0, 0]);
    let R = 1 + max(...c.map(abs)), roots = range(n, i => [R * cos((2 * i + .25) * PI / n), R * sin((2 * i + .25) * PI / n)]);
    let show = ([x, y]) => F(x) + (abs(y) > 1e-7 ? (y < 0 ? ' − ' : ' + ') + F(abs(y)) + 'i' : '');
    for (let it = 0; it < 160; it++) {
        let next = roots.map((z, i) => {
            let [u, v] = roots.reduce((a, w, j) => i === j ? a : mul(a, sub(z, w)), [1, 0]), d = u * u + v * v;
            return d < 1e-28 ? z : sub(z, mul(poly(z), [u / d, -v / d]));
        });
        let err = max(...next.map((z, i) => Math.hypot(...sub(z, roots[i]))));
        roots = next;
        trace.push('Durand–Kerner ' + (it + 1) + ' · ' + roots.map(show).join(', '));
        if (err < 1e-10)
            break;
    }
    let residual = max(...roots.map(z => Math.hypot(...poly(z))));
    trace.push('Maximum characteristic residual ' + F(residual));
    return residual < 1e-6 ? '≈ ' + roots.map(show).join(', ') : 'Unresolved roots';
}

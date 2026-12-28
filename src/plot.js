let views = {}, drag = null;
function plot(title, X, Y, xlabel, ylabel, x0 = 0, y0 = 0, box = false) {
    const id = plots.length, key = state.lab + id, W = 740, H = 438, L = 76, T = box ? 57 : 32, R = box ? 674 : 709, B = 380;
    const base = [x0, X, y0, Y], v = views[key] || {}, bounds = v.bounds || base, [a, b, c, d] = bounds;
    const sx = x => L + (x - a) * (R - L) / (b - a), sy = y => B - (y - c) * (B - T) / (d - c);
    const pos = (x, y) => [a + (x - L) * (b - a) / (R - L), c + (B - y) * (d - c) / (B - T)];
    const ink = state.theme === 1 ? '#dae4f6' : '#344563', grid = state.theme === 1 ? '#344158' : '#e0e6ee';
    const txt = (x, y, s, anchor = 'middle', color = ink, size = 14) => `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}">${esc(s)}</text>`;
    let points=[],series=[];
    let axis = '', content = [], marks = [], legend = [], occupied = [], handles = {};
    function legendItem(label, color, dash, fill) {
        if (label && !legend.some(t => t.label === label))
            legend.push({ label, color, dash, fill });
    }
    function path(pts, color, label = '', dash = '', width = 2.6, fill = '', alpha = 1) {
        if(label&&!fill)series.push({pts,color,label});
        let pen = false, s = '';
        for (let [x, y] of pts) {
            if (!finite(x) || !finite(y) || abs(sx(x)) > 1e6 || abs(sy(y)) > 1e6) {
                pen = false;
                continue;
            }
            s += (pen ? 'L' : 'M') + sx(x).toFixed(2) + ' ' + sy(y).toFixed(2);
            pen = true;
        }
        if (s)
            content.push(`<path d="${s}" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash || 'none'}" stroke-linejoin="round" fill="${fill || 'none'}" opacity="${alpha}"><title>${esc(label)}</title></path>`);
        legendItem(label, color, dash, fill);
    }
    const line = (f, color, label, dash = '', lo = a, hi = b) => path(seq(lo, hi, 360).map(x => [x, f(x)]), color, label, dash);
    function dot(x, y, color, label = '', fn = null, shape = 'circle', tip = '') {
        if (!finite(x) || !finite(y) || x < a - 1e-8 || x > b + 1e-8 || y < c - 1e-8 || y > d + 1e-8)
            return;
        points.push({x,y,label,color,shape});
        let u = sx(x), w = sy(y), r = fn ? 8 : 5, i = marks.length;
        if (fn)
            handles[i] = fn;
        let tx = clamp(u + 13, L + 8, R - 16), ty = clamp(w - 12, T + 16, B - 4);
        if (label === 'C′') {
            tx = u - 20;
            ty = w - 4;
        }
        for (let j = 0; j < 10 && occupied.some(([p, q]) => abs(tx - p) < 26 && abs(ty - q) < 17); j++)
            ty = ty + 19 > B ? w - 32 - j * 3 : ty + 19;
        if (label)
            occupied.push([tx, ty]);
        marks.push(`<g><g fill="${color}" stroke="white" stroke-width="2.4" ${fn ? 'class="handle" data-h="' + i + '"' : ''}><title>${esc(tip || label)} ${pair(x, y)}</title>${shape === 'circle' ? `<circle cx="${u}" cy="${w}" r="${r}"/>` : `<rect x="${u - r}" y="${w - r}" width="${2 * r}" height="${2 * r}" transform="rotate(45 ${u} ${w})"/>`}</g><g font-weight="bold" pointer-events="none" style="paint-order:stroke;stroke:${state.theme === 1 ? '#162234' : 'white'};stroke-width:3">${txt(tx, ty, label, 'middle', color, 16)}</g></g>`);
    }
    function show(sub = '') {
        if(state.trail && trail[key])for(let t of trail[key])path(t.pts,t.color,'','6 5',1.8,'',.48);
        for (let i = 0; i <= 5; i++) {
            let x = a + (b - a) * i / 5, y = c + (d - c) * i / 5, u = sx(x), w = sy(y);
            if (!v.hide)
                axis += `<path d="M${u} ${B}V${T} M${L} ${w}H${R}" fill="none" stroke="${grid}" stroke-dasharray="4 4"/>`;
            let tick = z => abs(z) >= 10000 ? z.toExponential(1) : +z.toPrecision(4);
            axis += txt(u, B + 22, tick(x)) + txt(L - 12, w + 5, tick(y), 'end');
            if (box)
                axis += txt(u, T - 12, tick(X - x)) + txt(R + 12, w + 5, tick(Y - y), 'start');
        }
        axis += `<path d="M${L} ${T}V${B}H${R}${box ? 'V' + T + 'Z' : ''}" stroke="${ink}" stroke-width="1.5" fill="none"/>`;
        axis += txt((L + R) / 2, H - 7, xlabel) + `<g transform="translate(17 ${(T + B) / 2}) rotate(-90)">${txt(0, 0, ylabel)}</g>`;
        if (box)
            axis += txt((L + R) / 2, 17, 'II · ' + xlabel + '  ←') + `<g transform="translate(730 ${(T + B) / 2}) rotate(-90)">${txt(0, 0, 'II · ' + ylabel + '  ↓')}</g>` + txt(L - 22, B + 22, 'O') + txt(R + 24, T - 12, 'O′');
        let st = state.page === 13 ? state.step : 50;
        let svg = `<svg xmlns="http://www.w3.org/2000/svg" class="chart" data-chart="${id}" viewBox="0 0 ${W} ${H}" font-family="Arial, sans-serif" role="img" aria-label="${esc(title)}"><defs><clipPath id="crop${id}"><rect x="${L}" y="${T}" width="${R - L}" height="${B - T}"/></clipPath></defs>${axis}<g clip-path="url(#crop${id})">${content.slice(0, st === 0 ? 1 : st === 1 ? Math.ceil(content.length / 2) : undefined).join('')}</g>${st >= 2 ? marks.join('') : ''}</svg>`;
        let labels = legend.map(({ label, color, dash, fill }) => `<span><i style="border-color:${color};border-style:${dash ? 'dashed' : 'solid'};background:${fill || 'none'}"></i>${esc(label)}</span>`).join('');
        return frame(id, title, svg, labels, sub);
    }
    const obj = { points,series,legend,xlabel,ylabel,id, key, base, bounds, pos, path, line, dot, legendItem, show, add: s => content.push(s), sx, sy, handles, title };
    plots.push(obj);
    return obj;
}
function frame(id, title, svg, labels = '', sub = '') {
    let gid=graphId(state.lab,id,title);
    Object.assign(plots[id],{gid,svg,labels,sub,title});
    const tool = (a, i, t) => ib('plot:' + a + ':' + id, i, t);
    return card('', `<div class="between"><h3>${title}</h3><div class="tools">${btn("focusGraph:"+id,"Focus mode")}${helpButton("graph"+id)}${btn('plot:in:' + id, '+', 'icon', 'Zoom in')}${btn('plot:out:' + id, '−', 'icon', 'Zoom out')}${tool('grid', 26, 'Toggle grid')}${tool('reset', 21, 'Reset view')}${tool('full', 20, 'Fullscreen')}${tool('export', 22, 'Export or edit bounds')}</div></div><div class="legend">${labels}</div>${svg}<div class="caption"><span>${sub}</span><output id="coords${id}"></output></div>`, 'plot').replace('<section ', '<section data-graph="'+gid+'" ');
}
function contour(p, s, z, X, Y, color, label, dash = '', flip = false) {
    if (s.kind === 6) {
        march(p, s.f, z, X, Y, color, label);
        return;
    }
    let pts = [];
    if (s.kind === 3)
        pts = [[z / s.A / s.a, Y], [z / s.A / s.a, z / s.A / s.b], [X, z / s.A / s.b]];
    else
        pts = seq(0, X, 501).map(x => { let y = s.need(x, z); return [x, y === 0 && s.f(x, 0) > z + 1e-8 ? NaN : y]; });
    p.path(pts.map(([x, y]) => flip ? [X - x, Y - y] : [x, y]), color, label, dash);
}
function march(p, f, z, X, Y, color, label) {
    const n = 48, m = range(n + 1, i => range(n + 1, j => f(X * i / n, Y * j / n) - z));
    let d = '';
    for (let i = 0; i < n; i++)
        for (let j = 0; j < n; j++) {
            const pts = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1], [i, j]], cross = [];
            for (let k = 0; k < 4; k++) {
                let [u, v] = pts[k], [x, y] = pts[k + 1], a = m[u][v], b = m[x][y];
                if (finite(a) && finite(b) && (a >= 0) !== (b >= 0)) {
                    let t = a / (a - b);
                    cross.push([p.sx(X * (u + t * (x - u)) / n), p.sy(Y * (v + t * (y - v)) / n)]);
                }
            }
            if (cross.length >= 2)
                d += 'M' + cross[0] + 'L' + cross[1];
        }
    p.add(`<path d="${d}" stroke="${color}" stroke-width="2" fill="none"/>`);
    p.legendItem(label, color);
}
function surface(f, X, Y, title = 'Utility surface', labels = ['x', 'y', 'U'], plane) {
    let angle = param('angle', 'θ · Rotation', 35, 0, 360, 1, '°') * PI / 180, tilt = param('tilt', 'φ · Elevation', 32, 5, 85, 1, '°') * PI / 180;
    let p = plot(title, 1, 1, '', ''), n = 25, polys = [], zs = [];
    Object.assign(plots[p.id],{xlabel:labels[0],ylabel:labels[1],zlabel:labels[2],extent:[X,Y]});
    let grid = range(n + 1, i => range(n + 1, j => { let z = f(X * i / n, Y * j / n); if (finite(z))
        zs.push(z); return z; }));
    if (!zs.length)
        return '';
    let lo = min(...zs), hi = max(...zs), span = hi - lo || 1;
    const project = (x, y, z) => { let u = (x - .5) * cos(angle) - (y - .5) * sin(angle), v = (x - .5) * sin(angle) + (y - .5) * cos(angle); return [p.sx(.5 + .55 * u), p.sy(.5 + .52 * v * sin(tilt) + .54 * ((z - lo) / span - .5) * cos(tilt))]; };
    for (let i = 0; i < n; i++)
        for (let j = 0; j < n; j++) {
            let points = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], z = grid[i][j];
            if (points.some(([x, y]) => !finite(grid[x][y])))
                continue;
            let a = points.map(([x, y]) => project(x / n, y / n, grid[x][y]));
            polys.push([i * sin(angle) + j * cos(angle), `<polygon stroke="#ffffff" stroke-width=".55" fill="hsl(${218 - 54 * (z - lo) / span},65%,${38 + 24 * (z - lo) / span}%)" points="${a.join(' ')}"><title>${pair(X * i / n, Y * j / n)} → ${F(z)}</title></polygon>`]);
        }
    p.add(polys.sort((a, b) => b[0] - a[0]).map(q => q[1]).join(''));
    if (plane)
        p.add(`<polygon fill="${orange}" opacity=".37" points="${[[0, 0], [1, 0], [1, 1], [0, 1]].map(([x, y]) => project(x, y, plane(x * X, y * Y))).join(' ')}"/>`);
    for (let [x, y, z, t] of [[1, 0, lo, labels[0]], [0, 1, lo, labels[1]], [0, 0, hi, labels[2]]]) {
        let [u, v] = project(x, y, z);
        p.add(`<path d="M${project(0, 0, lo)}L${u} ${v}" stroke="${gray}"/><text x="${u}" y="${v}" text-anchor="middle" fill="${red}">${esc(t)}</text>`);
    }
    p.legendItem(title, teal);
    if (plane)
        p.legendItem('Tangent plane', orange);
    return p.show('Projected coordinates · ' + labels[0] + ' ∈ [0, ' + F(X) + '], ' + labels[1] + ' ∈ [0, ' + F(Y) + '], ' + labels[2] + ' ∈ [' + F(lo) + ', ' + F(hi) + ']');
}

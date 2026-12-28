let graphPos = {}, graphFocus = '5', graphQuery = '', graphCollapsed = new Set();
function visit(start, back = false, deep = true, E = edges) {
    let paths = { [start]: [start] }, queue = [start];
    for (let x of queue)
        for (let [s, t] of E) {
            if (back)
                [s, t] = [t, s];
            if (x === s && !paths[t]) {
                paths[t] = paths[x].concat(t);
                if (deep)
                    queue.push(t);
            }
        }
    return paths;
}
function order() {
    let sorted = [];
    for (let i = 0; i < nodes.length; i++) {
        let n = nodes.find(t => !sorted.includes(t) && t.parents.every(id => sorted.includes(node(id))));
        requireValue(n, 'Dependency cycle or unknown node.');
        sorted.push(n);
    }
    return sorted;
}
function layout(mode) {
    const sorted = order(), pos = {}, levels = {}, bins = {};
    sorted.forEach(n => {
        let l = levels[n.id] = max(0, ...n.parents.map(k => levels[k] + 1));
        if (mode === 2)
            l = ['A', 2, 3, 4, 5, 6, 7].indexOf(n.ch);
        if (mode === 3)
            l = n.original ? Math.floor((+n.id - 1) / 2) + 1 : 0;
        if (mode === 4)
            l = Math.floor(sorted.indexOf(n) / 4);
        (bins[l] ??= []).push(n);
    });
    let w = 1100, h = 690;
    Object.entries(bins).forEach(([l, items]) => items.forEach((n, j) => {
        let cols = mode === 3 ? 4 : mode === 2 ? 3 : mode === 4 ? 4 : items.length;
        if (mode === 2 || mode === 3) {
            let group = Object.values(bins), rows = group.reduce((a, t) => a + Math.ceil(t.length / cols), 0), offset = group.slice(0, +l).reduce((a, t) => a + Math.ceil(t.length / cols), 0);
            pos[n.id] = [w * (j % cols + 1) / (cols + 1), h * (offset + Math.floor(j / cols) + .5) / rows];
        }
        else
            pos[n.id] = [w * (j + 1) / (items.length + 1), 30 + (h - 60) * l / max(...Object.keys(bins).map(Number))];
    }));
    if (mode === 1)
        for (let it = 0; it < 140; it++) {
            for (let n of nodes) {
                let a = pos[n.id], dx = 0, dy = 0;
                for (let t of nodes)
                    if (t !== n) {
                        let b = pos[t.id], x = a[0] - b[0], y = a[1] - b[1], d = max(1, Math.hypot(x, y)), f = 2000 / d ** 2 - ((n.parents.includes(t.id) || t.parents.includes(n.id)) ? .032 : 0);
                        dx += x * f;
                        dy += y * f;
                    }
                a[0] = clamp(a[0] + dx, 85, w - 85);
                a[1] = clamp(a[1] + dy, 24, h - 24);
            }
        }
    return pos;
}
function network() {
    let mode = select('layout', 'Layout', ['Hierarchical', 'Force-directed', 'Chapter groups', 'Derivation tree', 'Learning order']), c = select('chapter', 'Chapter', ['All', 'Appendix', '2', '3', '4', '5', '6', '7']), types = ['All', ...new Set(edges.map(e => e[2]))], type = select('edge', 'Relationship', types), focus = select('focus', 'Highlight', ['Prerequisites', 'Consequences', 'Direct neighbors', 'Shortest path', 'All']), isolate = select('isolate', 'Scope', ['All visible', 'Focus only']);
    let target = select('to', 'Path destination', nodes.map(name), 10);
    let n = node(graphFocus), E = edges.filter(e => !type || types[type] === e[2]), prev = visit(n.id, true, focus !== 2, E), next = visit(n.id, false, focus !== 2, E);
    let path = next[nodes[target].id] || [], hot = focus === 3 ? path : focus === 4 ? nodes.map(t => t.id) : Object.keys(focus === 2 ? { ...prev, ...next } : focus ? next : prev);
    let shown = nodes.filter(t => (!c || String(t.ch) === (c === 1 ? 'A' : String(c))) && (!isolate || hot.includes(t.id)) && ![...graphCollapsed].some(k => k !== t.id && visit(k)[t.id]));
    let visible = new Set(shown.map(t => t.id)), pos = { ...layout(mode), ...graphPos }, id = plots.length, key = 'graph' + id, base = [0, 1100, 0, 690], v = views[key] || {}, bounds = v.bounds || base, [a, b, y, z] = bounds, handles = {};
    let svg = `<svg xmlns="http://www.w3.org/2000/svg" class="chart" data-chart="${id}" viewBox="${a} ${y} ${b - a} ${z - y}" font-family="Arial,sans-serif"><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="${gray}"/></marker><pattern id="grid" width="25" height="25" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="${gray}" opacity=".28"/></pattern></defs>${v.hide ? '' : '<rect width="1100" height="690" fill="url(#grid)"/>'}`;
    for (let [s, t, label] of E)
        if (visible.has(s) && visible.has(t)) {
            let [x1, y1] = pos[s], [x2, y2] = pos[t], h = hot.includes(s) && hot.includes(t) && (focus !== 3 || path.indexOf(t) === path.indexOf(s) + 1);
            let d = max(abs(x2 - x1) / 74, abs(y2 - y1) / 18, 1);
            svg += `<path d="M${x1} ${y1}L${x2 - (x2 - x1) / d} ${y2 - (y2 - y1) / d}" fill="none" stroke="${h ? blue : gray}" stroke-width="${h ? 2.7 : 1.4}" opacity="${h ? 1 : .45}" marker-end="url(#arrow)"><title>${label} · ${node(s).title} → ${node(t).title}</title></path>`;
        }
    shown.forEach((t, i) => {
        let [x, y] = pos[t.id], active = t === n || graphQuery && name(t).toLowerCase().includes(graphQuery), lit = hot.includes(t.id), l = t.original ? '7-' + t.id + ' · ' + ['Utility', 'Choice', 'Common MRS', 'Planner', 'Exchange', 'Net output', 'Firm choice', 'Common RTS', 'Production', 'Pricing', 'RCS = RPT', 'Cost ratio', 'Markup', 'Leisure'][+t.id - 1] : t.title.replace('Technical substitution', 'MRTS').replace('Resource feasibility', 'Feasibility');
        svg += `<g class="handle" data-h="${i}" data-act="node${t.id}" transform="translate(${x} ${y})"><title>${name(t)}</title><rect x="-73" y="-17" width="146" height="34" rx="8" fill="${active ? blue : lit ? '#e1edff' : '#fff'}" stroke="${lit ? blue : gray}"/><text text-anchor="middle" y="5" font-size="14" fill="${active ? 'white' : '#152b46'}">${l.length > 20 ? l.slice(0, 18) + '…' : l}</text></g>`;
        handles[i] = (x, y) => { graphPos[t.id] = [x, y]; };
        on('node' + t.id, () => { graphFocus = t.id; render(); });
    });
    plots.push({ key, id, net: true, base, bounds, pos: (x, y) => [x, y], handles, title: 'Dependency graph' });
    extraControls = row(action('collapse', graphCollapsed.has(n.id) ? 'Expand' : 'Collapse', () => { if (graphCollapsed.has(n.id))
        graphCollapsed.delete(n.id);
    else
        graphCollapsed.add(n.id); render(); }) + action('clearGraph', 'Clear filters', () => { graphPos = {}; graphCollapsed.clear(); graphQuery = ''; reset(); }));
    let line = focus === 3 ? path.length ? path.map(k => node(k).title).join(' → ') : 'No directed path under these filters.' : 'Drag a node, pan the background or select an equation.';
    return card('', row('<input id="findNode" placeholder="Find a node" value="' + esc(graphQuery) + '">' + action('find', 'Find', () => { graphQuery = $('#findNode').value.toLowerCase(); graphFocus = nodes.find(t => name(t).toLowerCase().includes(graphQuery))?.id || graphFocus; render(); }))) + frame(id, 'Equation dependencies', svg + '</svg>', 'Prerequisite → dependent result · blue indicates the selected relationships', line) + card(name(n) + ' · p. ' + n.page, `<p>${n.meaning}</p>${n.original ? math(n.original) + '<p>' + n.vars + '</p>' + n.assume : ''}${table(['From', 'Relation', 'To'], edges.filter(([s, t]) => s === n.id || t === n.id).map(([s, t, r]) => [name(node(s)), r, name(node(t))]))}${row(n.original ? btn('eq:' + n.id, 'Open interactive model', 'primary') : link(n.lab, 'Open interactive model'))}`) + details('Learning order', order().map(name).join(' → '));
}

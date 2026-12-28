const tabs = [
    ['exchange', 'production', 'mix', 'labor'], ['road'], ['single', 'multi', 'matrix'], ['consumer', 'pair', 'ordinal', 'vector', 'hours'], ['firm', 'net', 'rates', 'firms', 'production'], ['market', 'factor', 'monopoly'], ['exchange', 'plan', 'production', 'integrated'], atlas.map(n => n.lab), ['exchange', 'plan', 'production', 'mix', 'labor', 'solver', 'equity', 'single','resources','synthesis'], ['graph'], ['scenario'], ['compare'], atlas.map(n => n.lab), ['present'], ['formulas'], ['quiz'], ['sources'], ['settings']
];
const titles = { resources:'Resource constraints',synthesis:'Three margins', ordinal: 'Utility indices', integrated: 'Production & exchange', solver: 'Solve for a variable', exchange: 'Exchange', production: 'Production', mix: 'Product mix', labor: 'Labor & leisure', consumer: 'Consumer choice', pair: 'Two consumers', hours: 'Work & leisure', vector: 'Consumption vector', firm: 'Cost & profit', net: 'Net output', rates: 'Producer rates', firms: 'Two firms', market: 'Commodity market', factor: 'Factor markets', monopoly: 'Monopoly', single: 'One variable', multi: 'Constrained optimization', matrix: 'Matrices', plan: 'Planner', equity: 'Efficiency & equity' };
const labs = { resources,synthesis, ordinal, integrated, solver, exchange: () => exchange(), production: () => exchange(true), plan: () => exchange(false, true), mix, equity, consumer: () => consumer(), pair: () => consumer(true), vector, hours, firm: () => firm(), net: () => firm('net'), rates: () => rates(), firms: () => rates(true), market: () => markets('market'), factor: () => markets('factor'), monopoly: () => markets('monopoly'), single, multi, matrix, graph: network, scenario, compare, road, formulas, quiz, sources, settings };
for (let t of ['pricing', 'chain', 'relative', 'markup', 'labor'])
    labs[t] = () => pricing(t);
function go(page, lab = tabs[page][0], eq = 0) {
    if(!loadingDemo&&typeof location!=='undefined'&&!routing&&location.hash)changeFragment('');
    if(!loadingDemo){journey=null;focusGraph=null;stopDemo();trail={};priorResults=[];editing='';}
    if (page === 10 && ![10, 13, 16, 17].includes(state.page))
        scenarioLab = state.lab;
    if (page !== 13 && state.beforeCorner) {
        Object.assign(state.p, state.beforeCorner);
        delete state.beforeCorner;
    }
    if (page !== 13) {
        document.body.classList.remove('hideExplain', 'hideSolutions');
        clearInterval(timerId);
        timerStart = 0;
    }
    if (page === 13 && state.page !== 13)
        state.scene = 0;
    if (!Object.hasOwn(labs, lab) && lab !== 'present')
        return;
    clearInterval(animation);
    animation = null;
    changed = '';
    state.reveal = 0;
    Object.assign(state, { page, lab, eq });
    if ([7, 12].includes(page) && !eq)
        state.eq = atlas.find(t => t.lab === lab)?.id || 1;
    if (page === 13) {
        state.step = 0;
        setScene();
    }
    $('#dialog').close();
    document.body.classList.remove('menu');
    render();
    window.scrollTo(0, 0);
}
function jump(l) { let p = [2, 3, 4, 5, 6, 8, 7, 9, 10, 11, 15, 16, 17, 1, 14, 13].find(i => tabs[i].includes(l)); if (p)
    go(p, l); }
function equation(i, page = 7) { let n = node(i); if (n)
    go(page, n.lab, +i); }
function eqCard(n) {
    const kids = nodes.filter(t => t.parents.includes(n.id));
    let nav = a => a.map(t => t.original ? eqLink(t.id) : link(t.lab, t.title)).join(' ');
    let original = typeset(n), modern = math(esc(n.modern));
    return card('Equation (7-' + n.id + ') ' + `<small>p. ${n.page}</small>`, `<small>TEXTBOOK NOTATION</small>${original}<small>MODERN EQUIVALENT</small>${modern}<p>${n.meaning}</p>` +
        details('Variables, proof and assumptions', `<p>${n.vars}</p><p><b>Derivation</b> · ${n.proof}</p><p><b>Scope</b> · ${n.assume}</p>Prerequisites ${nav(n.parents.map(node))}<br>Leads to ${nav(kids) || link('equity', 'Conclusions')}`, state.page === 12 || state.format === 3 || state.level === 2), 'proof');
}
function shell() {
    const labels = ['Dashboard', 'Learning roadmap', 'Mathematics', 'Consumer theory', 'Theory of the firm', 'Market equilibrium', 'General equilibrium', 'Welfare economics', 'Pareto efficiency', 'Dependency graph', 'Scenario simulator', 'Comparative statics', 'Derivations', 'Presentation mode', 'Formula reference', 'Exercises', 'Sources & docs', 'Settings'];
    const groups = { 0: 'Overview', 2: 'Foundations', 7: 'Welfare economics', 9: 'Lab tools', 13: 'Study & present', 16: 'Resources' };
    $('#rail').innerHTML = `<div class="brand"><svg viewBox="0 0 42 42" width="38" height="38"><rect width="42" height="42" rx="11" fill="#255ad5"/><path d="M9 10V32H33M12 14Q16 28 32 28M12 28Q24 27 31 10" stroke="white" fill="none" stroke-width="2"/><circle cx="21" cy="24" r="3" fill="#95f0db"/></svg><div>Microeconomics<small>Interactive Laboratory</small></div></div><nav>${labels.map((t, i) => (groups[i] ? '<h6>' + groups[i] + '</h6>' : '') + btn('page:' + i, icon(i) + t, state.page === i ? 'active' : '', sections[i])).join('')}</nav>`;
    $('#bar').innerHTML = row(ib('menu', 25, 'Toggle navigation') + `<b>${sections[state.page]}</b>`) + row(btn('search', icon(18) + 'Search the lab <kbd>/</kbd>', 'search') + ib('theme', 19, 'Change theme') + ib('bookmark', 23, 'Bookmark current view') + btn('page:13', icon(13) + 'Present', 'primary'));
}
function render(live = false) {
    issues=[];outcomes=[];active = [];
    actions = {};
    results = [];
    plots = [];
    statusList = [];
    extraControls = '';
    let { page, lab, eq } = state, main = $('#main'), opens = $$('details[open]').map(t => t.querySelector('summary')?.textContent), focus = document.activeElement, was = focus?.dataset?.p;
    document.body.dataset.theme = state.theme;
    document.body.classList.toggle('present', page === 13);
    document.body.classList.toggle('compact', !!state.layout);
    shell();
    let n = eq ? node(eq) : null;
    let heading = page === 0 ? 'The efficiency of perfect competition' : page === 13 ? scenes[state.scene][1] : n ? n.title : sections[page];
    let eyebrow = page === 0 ? 'Chapter 7  /  Welfare economics' : page === 13 ? 'Presenter ' + scenes[state.scene][0] + '   ·   Scene ' + (state.scene + 1) + ' / ' + scenes.length : n ? 'Welfare economics   /   Section 7-1   /   (7-' + n.id + ')' : 'Interactive Microeconomics Laboratory';
    let head = `<div class="title"><div><div class="overline">${eyebrow}</div><h1>${heading}</h1></div>${page === 0 ? btn('eq:1', 'Explore equations ' + icon(24), 'outline') : ''}</div>`;
    if (page === 0)
        head += `<p class="subtitle">Henderson &amp; Quandt &nbsp; · &nbsp; Section 7-1 &nbsp; · &nbsp; pp. 201–208</p>`;
    if (tabs[page].length > 1)
        head += '<div class="tabs">' + tabs[page].map((t, i) => btn('tab:' + i, [7, 12].includes(page) ? '7-' + (i + 1) : titles[t], t === lab ? 'selected' : '')).join('') + '</div>';
    let body = '';
    try {
        body = labs[lab]();
    }
    catch (e) {
        if (!(e instanceof Error) || e.name !== 'Error')
            throw e;
        classifyFailure(e);
        body = card('Check inputs', esc(e.message));
    }
    evaluation();
    if(issues.length)body=card('Review inputs · results withheld',issues.map(problemHTML).join(''),'invalid');
    else if(active.length)lastGood[lab]=snapshotLab();
    let right=active.length?controls():statusList.length?validate():'';
    head=workspaceBar()+head;
    let sub = page === 13 ? presentBar() : '';
    let eqs = n ? eqCard(n) : '', related = atlas.filter(t => t.lab === lab);
    if (page === 13 && state.step < 2)
        eqs = '';
    if (page === 13 && state.step >= 2 && n) {
        let parts = n.proof.split(/(?<=\.) /);
        eqs += card('', parts.slice(0, state.step === 4 ? undefined : state.step - 1).join(' '), 'build');
    }
    if (state.format === 4 && page !== 13)
        body = '<div class="symbolic">' + (n ? math(esc(n.modern)) + n.proof : 'Symbolic relations are listed in the formula reference. ' + btn('page:14', 'Formula reference')) + '</div>' + body;
    if (page === 7 && +eq === 1)
        head += details('Chapter introduction · pp. 201–202', '<p>Economic states differ in resources, institutions, prices and distribution. Welfare economics asks which changes are desirable. A Pareto improvement helps someone without hurting anyone. Opposing gains and losses require an additional value judgment. The comparison here is static and excludes external effects.</p>' + link('equity', 'Experiment with distribution') + link('ordinal', 'Compare utility indices'), true);
    if (page === 7 && +eq === 9)
        body += row(link('mix', 'Continue to the general condition on p. 206 →'));
    if (page === 7 && +eq === 14)
        body += row(link('solver', 'Solve for a variable') + link('equity', 'Limits and distribution · p. 208'));
    if (!eq && !pageIsStudy(page) && related.length)
        body += card('Related equations', row(related.map(t => btn('eq:' + t.id, name(t), 'link')).join('')));
    let tools = pageIsStudy(page) ? '' : row(btn('format', 'Calculation options') + btn('csv', 'CSV') + btn('html', 'Printable HTML') + btn('print', 'Print / PDF') + btn('note', 'Notes'));
    let left = intro()+comparison()+eqs + body + tools;
    let newHtml = sub + head + ('<small class="change">' + esc(changed) + '</small>') + (right ? `<div class="workspace"><article>${left}</article><div class="side">${right}</div></div>` : left);
    // Keep live controls mounted during pointer movement.
    let sideScroll=loadingDemo||main.dataset.current!==lab?0:main.querySelector('.side')?.scrollTop||0;
    main.dataset.current=lab;
    let old = main.querySelector('.controls'), temp = document.createElement('div');
    temp.innerHTML = newHtml;
    let fresh = temp.querySelector('.controls');
    if (live && old && fresh && [...old.querySelectorAll('[data-p]')].every((t,i)=>t.dataset.p===fresh.querySelectorAll('[data-p]')[i]?.dataset.p) && main.querySelector('article') && temp.querySelector('article') && old.querySelectorAll('[data-p]').length === fresh.querySelectorAll('[data-p]').length) {
        const current = document.fullscreenElement;
        if (current?.classList.contains('plot')) {
            let id = current.querySelector('.chart')?.dataset.chart, freshPlot = temp.querySelector('[data-chart="' + id + '"]')?.closest('section');
            if (freshPlot)
                current.innerHTML = freshPlot.innerHTML;
            else {document.exitFullscreen();main.innerHTML=newHtml;}
        }
        else
            main.querySelector('article').innerHTML = temp.querySelector('article').innerHTML;
        let change = main.querySelector('.change');
        if (change)
            change.textContent = changed;
        for(let sel of ['.validation','.docktitle','.controlmeta','.resetline']){
            let newer=fresh.querySelectorAll(sel);
            old.querySelectorAll(sel).forEach((el,i)=>{if(newer[i])el.replaceWith(newer[i])});
        }
        fresh.querySelectorAll('[data-p]').forEach(el => {
            let prev = old.querySelector('[data-p="' + el.dataset.p + '"][type="' + el.type + '"]');
            if (prev) {
                for (let a of ['min', 'max', 'step'])
                    prev[a] = el[a];
                if (prev !== focus || prev.type === 'range')
                    prev.value = el.value;
                prev.style.cssText = el.style.cssText;
                prev.setAttribute('aria-invalid',el.getAttribute('aria-invalid'));
            }
        });
    }
    else {
        main.innerHTML = newHtml;
        if (live && was)
            main.querySelector('[data-p="'+was+'"][type="'+focus.type+'"]')?.focus({ preventScroll: true });
    }
    if (live||!loadingDemo&&experience()!=='Presentation')
        for (let t of $$('details'))
            if (opens.includes(t.querySelector('summary')?.textContent))
                t.open = true;
    if (page === 13)
        syncShow();
    if(typeof location!=='undefined')decorate(sideScroll);
    persist();
}
function pageIsStudy(p) { return [1, 9, 10, 13, 14, 15, 16, 17].includes(p); }
function modal(t, s) { let d = $('#dialog'); if(typeof location!=='undefined'&&d.querySelector('#hint'))document.body.append($('#hint')); d.innerHTML = '<div class="between"><h3>' + t + '</h3>' + btn('close', '×', 'icon', 'Close') + '</div>' + s; if (!d.open)
    d.showModal(); if(typeof location!=='undefined')addHelp(d); }
let notice;
function toast(s) { $('#toast').textContent = s; clearTimeout(notice); notice = setTimeout(() => $('#toast').textContent = '', 2900); }
function tune(k) {
    let { title, lo, hi, step, choices, field } = definitions[k], v = state.ranges[k] || [lo, hi, step];
    modal(title, (!choices && !field ? `<p>Domain ${describeDomain(domain(definitions[k]))} · slider window only</p>${['Minimum', 'Maximum', 'Step'].map((l, i) => `<label>${l}<input id="rg${i}" type="number" step="any" value="${v[i]}"></label>`).join('')}${btn('range:' + k, 'Apply range')}` : '') + row(btn('lock:' + k, state.locks[k] ? 'Unlock' : 'Lock') + btn('default:' + k, 'Reset') + (field ? '' : btn('rand:' + k, 'Randomize'))));
}
function formatOptions() { modal('Calculation options', row(['Full steps', 'Substitution', 'Final only', 'Advanced proof', 'Symbolic'].map((s, i) => btn('formatSet:' + i, s, state.format === i ? 'primary' : ''))) + row(btn('frac', state.frac ? 'Decimals' : 'Show small fractions') + btn('page:17', 'Precision and explanations'))); }
function reset() { clearInterval(animation); animation = null; if (state.lab === 'matrix')
    state.matrix = null; for (let k of active) {
    delete state.p[k];
    delete state.ranges[k];
    delete state.locks[k];
} state.reveal = 0; state.step = 0; if (state.page === 13 && state.scene === 18)
    Object.assign(state.p, { ctype: 2, ca: 1, cb: .3 }); changed = ''; views = {}; render(); }
function play() {
    if (animation) {
        clearInterval(animation);
        animation = null;
        return;
    }
    if (state.page !== 13) {
        state.reveal = 1;
        render(true);
    }
    animation = setInterval(() => { if (state.page === 13)
        advance(1);
    else if (state.reveal >= stepCount) {
        clearInterval(animation);
        animation = null;
    }
    else {
        state.reveal++;
        render(true);
    } }, 1350);
}
function search() {
    modal('Search the laboratory', '<input id="query" placeholder="Equation, chapter, variable or concept"><div id="matches"></div>');
    let el = $('#query');
    el.focus();
    let list = Object.entries({ consumer: 'demand curves Engel income substitution Slutsky indifference curve marginal utility budget Marshallian px py', firm: 'isoquant CES Leontief quadratic cost Cobb Douglas scale profit total average marginal productivity w r', integrated: 'Chapter 5 production and exchange numeraire', equity: 'Pareto optimality distribution social welfare equity inequality theorem', market: 'supply demand excess price taking consumer surplus producer surplus', multi: 'Hessian KKT direction convexity optimization', matrix: 'eigenvalues inversion determinant', single: 'derivative tangent local global minimum maximum', labor: 'labor leisure distortion real wage', ordinal: 'cardinal preferences monotone transformations', exchange: 'Edgeworth box endowment core contract curve general equilibrium q11 q12', mix: 'general Pareto optimality RCS RPT' }).map(([k, t]) => [titles[k], 'lab:' + k, t]).concat(sections.map((s, i) => [s, 'page:' + i, ''])).concat(nodes.map(n => [name(n), 'lab:' + n.lab, [n.original, n.modern, n.vars, n.meaning, n.proof, 'Chapter ' + n.ch].join(' ')]), Object.entries(titles).map(([k, t]) => [t, 'lab:' + k, k]), Object.entries(definitions).map(([k, v]) => [v.title, 'lab:' + (v.lab || state.lab), k]));
    el.oninput = () => { let q = el.value.toLowerCase(); $('#matches').innerHTML = list.filter(([s, a, t]) => (s + ' ' + t).toLowerCase().includes(q)).map(([s, a]) => btn(s.startsWith('(7-') ? 'eq:' + parseInt(s.slice(3)) : a, esc(s), 'link')).join(''); };
    el.oninput();
}
function handle(a, el) {
    let [cmd, k, arg] = a.split(':'), d = $('#dialog');
    if(extension(a,el))return;
    if(active.length&&(actions[a]||['lock','default','range','rand','reset','random'].includes(cmd)))checkpoint();
    if (actions[a])
        return actions[a](el);
    switch (cmd) {
        case 'menu':
            if (window.innerWidth <= 1020)
                document.body.classList.toggle('menu');
            else {
                state.layout = +!state.layout;
                render();
            }
            return;
        case 'page': return go(+k);
        case 'lab':
            d.close();
            return jump(k);
        case 'eq': return equation(+k);
        case 'tab': return [7, 12].includes(state.page) ? equation(+k + 1, state.page) : go(state.page, tabs[state.page][k]);
        case 'close': return d.close();
        case 'theme':
            state.theme = state.theme === 1 ? 0 : 1;
            break;
        case 'search': return search();
        case 'bookmark':
            state.marks.push([state.page, state.lab, state.eq]);
            toast('Bookmark added to roadmap');
            break;
        case 'format': return formatOptions();
        case 'formatSet':
            state.format = +k;
            break;
        case 'frac':
            state.frac = !state.frac;
            break;
        case 'note': return modal('Notes · ' + esc(state.lab), '<textarea id="notes">' + esc(state.notes[state.lab] || '') + '</textarea>' + btn('noted', 'Save notes'));
        case 'noted':
            state.notes[state.lab] = $('#notes').value;
            break;
        case 'tune': return tune(k);
        case 'lock':
            state.locks[k] = !state.locks[k];
            break;
        case 'default':
            delete state.p[k];
            delete state.ranges[k];
            break;
        case 'range': {
            let [l, h, s] = range(3, i => $('#rg' + i).valueAsNumber), def = definitions[k];
            requireValue(validWindow(def,l,h,s) && s > 0 && h > l && s <= h - l, 'Use an ordered range inside the domain with a positive step.');
            state.ranges[k] = [l, h, s];

            break;
        }
        case 'rand':
            randomize([k]);
            break;
        case 'reset': return reset();
        case 'random':
            randomize(active);
            break;
        case 'save':
            saveScenario();
            break;
        case 'reveal':
            if (state.page === 13)
                return advance(1);
            state.reveal = (state.reveal || 0) % stepCount + 1;
            break;
        case 'all':
            if (state.page === 13)
                state.step = 4;
            state.reveal = 0;
            clearInterval(animation);
            animation = null;
            break;
        case 'play': return play();
        case 'plot': return plotAction(k, +arg);
        case 'print': return window.print();
        case 'html': return download('calculations.html', '<!doctype html><meta charset="utf-8"><style>body{max-width:960px;margin:auto;font:16px/1.6 sans-serif}button,.tools,.controls{display:none}svg{max-width:100%}.math{white-space:pre-line}</style>' + $('#main').innerHTML.replaceAll('<details', '<details open'), 'text/html');
        case 'csv': return download('results.csv', [['Measure', 'Value'], ...results, ...active.map(k => [definitions[k].title, state.p[k]])].map(r => r.slice(0, 2).map(c => '"' + String(c).replaceAll('"', '""') + '"').join(',')).join('\n'), 'text/csv');
        default: return;
    }
    d.close();
    render();
}
document.addEventListener('click', e => { if (document.body.classList.contains('menu') && !e.target.closest('#rail'))
    document.body.classList.remove('menu'); let b = e.target.closest('[data-act]'); if (!b)
    return; try {
    handle(b.dataset.act, b);
}
catch (err) {
    toast(err.message);
    if ($('#dialog').open)
        $('#dialog').querySelector('h3').textContent = err.message;
} });
function update(e) {
    let t = e.target, k = t.dataset.p;
    if (!k || state.locks[k])
        return;
    let def=definitions[k],v=def.field||t.value===''?t.value:+t.value;
    if(state.p[k]===v){if(e.type==='change')gesture=null;return;}
    if(gesture!==k)checkpoint();
    gesture=e.type==='change'?null:k;
    editing=k;
    if (k === 'layout')
        graphPos = {};
    changed = def.title + ' · ' + state.p[k] + ' → ' + v;
    state.p[k] = v;
    if(def.choices)gesture=null;
    render(!def.choices);
}
document.addEventListener('input', update);
document.addEventListener('change', update);
function download(name, data, type) {
    let a = document.createElement('a');
    a.href = URL.createObjectURL(data instanceof Blob ? data : new Blob([data], { type }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
function zoom(p, z) { let [a, b, c, d] = p.bounds, x = (a + b) / 2, y = (c + d) / 2; views[p.key] = { ...views[p.key], bounds: [x + (a - x) * z, x + (b - x) * z, y + (c - y) * z, y + (d - y) * z] }; render(true); }
function plotAction(k, id) {
    let p = plots[id], svg = $('[data-chart="' + id + '"]'), v = views[p.key] ||= {};
    if (k === 'full')
        return fullscreen(svg.closest('section'));
    if (k === 'in' || k === 'out')
        return zoom(p, k === 'in' ? .8 : 1.25);
    if (k === 'grid')
        v.hide = !v.hide;
    if (k === 'reset') {
        delete views[p.key];
        if (p.net)
            graphPos = {};
        render(true);
        return;
    }
    if (k === 'export') {
        modal('Graph export', row(btn('svg', 'SVG') + btn('png', 'PNG ×3') + '<label><input id="transparent" type="checkbox"> Transparent</label>') + '<h4>View bounds</h4>' + ['X min', 'X max', 'Y min', 'Y max'].map((l, i) => `<label>${l}<input type="number" step="any" id="bound${i}" value="${p.bounds[i]}"></label>`).join('') + btn('bounds', 'Apply'));
        on('bounds', () => { let b = range(4, i => $('#bound' + i).valueAsNumber); requireValue(b[0] < b[1] && b[2] < b[3], 'Check bounds.'); views[p.key] = { ...v, bounds: b }; $('#dialog').close(); render(true); });
        for (let ext of ['svg', 'png'])
            on(ext, () => {
                let copy = svg.cloneNode(true), { width: w, height: h } = svg.viewBox.baseVal;
                copy.setAttribute('width', w);
                copy.setAttribute('height', h);
                if (!$('#transparent').checked)
                    copy.insertAdjacentHTML('afterbegin', '<rect width="100%" height="100%" fill="' + (state.theme === 1 ? '#172235' : 'white') + '"/>');
                let s = new XMLSerializer().serializeToString(copy);
                let legend = [...svg.closest('section').querySelectorAll('.legend span')];
                if (legend.length && !p.net) {
                    let bottom = 30 * Math.ceil(legend.length / 3);
                    let extra = legend.map((el, i) => {
                        let x = 15 + (i % 3) * 240, y = h + 19 + 30 * Math.floor(i / 3), style = el.querySelector('i').style;
                        return '<path d="M' + x + ' ' + y + 'h23" stroke="' + style.borderColor + '" stroke-width="3" stroke-dasharray="' + (style.borderStyle === 'dashed' ? '5 3' : 'none') + '"/><text x="' + (x + 30) + '" y="' + (y + 5) + '" font-size="14" fill="' + (state.theme === 1 ? 'white' : '#152b46') + '">' + esc(el.textContent) + '</text>';
                    }).join('');
                    h += bottom;
                    copy.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
                    copy.setAttribute('height', h);
                    s = new XMLSerializer().serializeToString(copy).replace('</svg>', extra + '</svg>');
                }
                if (ext === 'svg')
                    download(p.title + '.svg', s, 'image/svg+xml');
                else {
                    let im = new Image();
                    im.onload = () => { let c = document.createElement('canvas'); c.width = w * 3; c.height = h * 3; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); c.toBlob(b => download(p.title + '.png', b, 'image/png')); };
                    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
                }
                $('#dialog').close();
            });
        return;
    }
    render(true);
}
function coords(svg, e) { let m = svg.getScreenCTM().inverse(), pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(m); return plots[svg.dataset.chart].pos(pt.x, pt.y); }
document.addEventListener('pointerdown', e => {
    let svg = e.target.closest('[data-chart]');
    if (!svg)
        return;
    let p = plots[svg.dataset.chart], i = e.target.closest('[data-h]')?.dataset.h;
    drag = { id: p.id, start: coords(svg, e), handle: p.handles[i], key: p.key, b: p.bounds, matrix: svg.getScreenCTM().inverse(), pos: p.pos };
    e.preventDefault();
});
document.addEventListener('pointermove', e => {
    if (!drag) {
        let s = e.target.closest('[data-chart]');
        if (s)
            $('#coords' + s.dataset.chart).textContent = coords(s, e).map(x => F(x, 2)).join(' , ');
        return;
    }
    let t = drag, v = new DOMPoint(e.clientX, e.clientY).matrixTransform(t.matrix), [x, y] = t.pos(v.x, v.y);
    if (!t.moved && Math.hypot(x - t.start[0], y - t.start[1]) < (plots[t.id]?.net ? 5 : 1e-8))
        return;
    if(!t.moved && t.handle)checkpoint();
    t.moved = true;
    if (t.handle) {
        let locks = active.filter(k => state.locks[k]).map(k => [k, state.p[k]]);
        let oldP={...state.p};t.handle(x, y);editing=active.find(k=>oldP[k]!==state.p[k])||'';
        for (let [k, u] of locks)
            state.p[k] = u;
    }
    else
        views[t.key] = { ...views[t.key], bounds: t.b.map((u, i) => u + t.start[i % 2] - (i % 2 ? y : x)) };
    render(true);
});
for (let k of ['pointerup', 'pointercancel', 'blur'])
    window.addEventListener(k, () => drag = null);
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement)
    render(true); });
document.addEventListener('keydown',e=>{if(!workspaceKey(e))shortcuts(e)});
if (state.page === 13)
    setScene();
if(typeof location==='undefined'||!routeHash(location.hash))render();

const scenes = [
    [1, 'Which economic states can we rank?', 'equity', 'Compare 50/50 and 90/10. Ask whether one person’s gain can offset another’s loss without an ethical rule. Introduce static welfare and retained factors.'],
    ...atlas.slice(0, 5).map(n => [1, n.title, n.lab, n.meaning + ' ' + n.assume, +n.id]),
    [1, 'The contract curve and the core', 'exchange', 'Drag A, then D. M and N protect different initial utility levels. Point B need not be fair. Hand off to factor allocation.'],
    ...atlas.slice(5, 9).map(n => [2, n.title, n.lab, n.meaning + ' ' + n.assume, +n.id]),
    [2, 'General Pareto optimality', 'mix', 'At constant rates give up three j. Two k are produced and one k suffices. Tie product choice to factor pricing.'],
    ...atlas.slice(9).map(n => [3, n.title, n.lab, n.meaning + ' ' + n.assume, +n.id]),
    [3, 'Why tangency can fail', 'single', 'The quadratic opens upward. Compare the stationary minimum with the endpoints. Change curvature and discuss global optimization.'],
    [3, 'Kinks and corner solutions', 'consumer', 'Choose perfect substitutes. Compare utility per dollar. Change to complements and explain why a derivative is unavailable.'],
    [3, 'Efficiency leaves distribution open', 'equity', 'Move from equality to 99/1. Conclude with the roles of endowments, complete markets, global optimization and value judgments.']
];
let notesWindow, timerStart = 0, timerId;
function setScene() {
    let s = scenes[state.scene];
    state.lab = s[2];
    state.eq = s[4] || 0;
    if (state.scene === 18 && !state.beforeCorner) {
        state.beforeCorner = { ctype: state.p.ctype ?? 0, ca: state.p.ca ?? .5, cb: state.p.cb ?? .5 };
        Object.assign(state.p, { ctype: 2, ca: 1, cb: .3 });
    }
}
function advance(d) {
    if (state.step + d > 4 || state.step + d < 0) {
        if (!scenes[state.scene + d]) {
            clearInterval(animation);
            animation = null;
            return;
        }
        if (state.scene === 18 && state.beforeCorner) {
            Object.assign(state.p, state.beforeCorner);
            delete state.beforeCorner;
        }
        state.scene += d;
        state.step = d === 1 ? 0 : 4;
        setScene();
    }
    else
        state.step += d;
    render();
    window.scrollTo(0, 0);
}
function sceneJump(i) { if (state.scene === 18 && state.beforeCorner) {
    Object.assign(state.p, state.beforeCorner);
    delete state.beforeCorner;
} state.scene = i; state.step = 0; setScene(); render(); window.scrollTo(0, 0); }
function fullscreen(el = document.documentElement) {
    if (document.fullscreenElement)
        return document.exitFullscreen();
    el.requestFullscreen?.().catch(() => toast('Fullscreen is unavailable in this browser'));
}
function syncShow() {
    if (notesWindow && !notesWindow.closed) {
        let s = scenes[state.scene];
        notesWindow.document.body.textContent = 'Presenter ' + s[0] + ' · ' + s[1] + '\n\n' + s[3] + '\n\n' + (state.notes[state.lab] || '') + '\n\nNext · ' + (scenes[state.scene + 1]?.[1] || 'End');
    }
}
function presentBar() {
    let list = scenes.map(([p, t], i) => `<option value="${i}" ${i === state.scene ? 'selected' : ''}>${p} · ${t}</option>`).join('');
    return '<div class="row showbar"><select style="width:235px" id="scene">' + list + '</select>' + action('back', '←', () => advance(-1)) + ' Build ' + (state.step + 1) + '/5 ' + action('nextStep', 'Next →', () => advance(1), 'primary') + action('sceneNext', state.scene === scenes.length - 1 ? 'Finish' : 'Skip build', () => state.scene === scenes.length - 1 ? go(0) : sceneJump(state.scene + 1)) + btn('play', '▷ / Ⅱ') + btn('reset', 'Reset') + action('explain', 'Explain', () => document.body.classList.toggle('hideExplain')) + action('solutions', 'Solutions', () => document.body.classList.toggle('hideSolutions')) +
        action('speaker', 'Notes ↗', () => { notesWindow = window.open('', 'labnotes', 'width=490,height=510'); if (!notesWindow)
            return toast('Allow a separate notes window.'); notesWindow.document.body.style.cssText = 'font:21px/1.6 sans-serif;padding:26px;white-space:pre-wrap'; syncShow(); }) +
        action('timer', 'Timer', () => { if (timerStart) {
            clearInterval(timerId);
            timerStart = 0;
            return;
        } timerStart = Date.now(); timerId = setInterval(() => { let t = $('#elapsed'); if (t)
            t.textContent = Math.floor((Date.now() - timerStart) / 1000) + ' s'; }, 500); }) + '<span id="elapsed"></span>' + action('full', 'Fullscreen', () => fullscreen()) + action('preset', 'Recall', () => modal('Saved demonstrations', state.saves.length ? state.saves.map((o, i) => action('preset' + i, esc(o.lab) + ' · ' + o.seed, () => { let index = scenes.findIndex(s => s[2] === o.lab); if (index < 0)
        return restore(o); state.p = { ...o.p }; state.seed = o.seed; $('#dialog').close(); sceneJump(index); })).join(' ') : 'Use Save preset below the demonstration parameters.')) + btn('library','Scenario library') + action('deck', 'Print scenes', printDeck) + btn('page:0', 'Exit') + '</div>';
}
function printDeck() {
    let d = $('#main'), p = d.innerHTML, s = { ...state, p: { ...state.p } };
    let slides = scenes.map(([i, title, l, n, id], index) => {
        state.step = 5;
        state.lab = l;
        if (title.startsWith('Kinks'))
            state.p.ctype = 2;
        plots = [];
        active = [];
        let body = '';
        try {
            body = labs[l]();
        }
        catch (e) {
            body = esc(e.message);
        }
        return `<section style="break-before:page"><h2>Presenter ${i} · ${title}</h2>${id ? eqCard(node(id)) : ''}<p>${n}</p>${body.replaceAll(/crop(\d+)/g, 'deck' + index + 'plot$1')}</section>`;
    });
    state = s;
    d.innerHTML = slides.join('');
    window.print();
    d.innerHTML = p;
    render();
}
function shortcuts(e) {
    if (e.target.closest?.('input,textarea,select,[contenteditable]') || e.ctrlKey || e.altKey || e.metaKey || $('#dialog').open)
        return;
    let k = e.key.toLowerCase(), show = state.page === 13;
    if (k === '/') {
        e.preventDefault();
        search();
    }
    else if (k === 'g')
        go(9);
    else if (k === 'h')
        modal('Keyboard shortcuts', '← / → move one build · Space play/pause · R reset · F fullscreen · G graph · C calculations · / search · Escape leave presentation. Use sliders with arrow keys.');
    else if (k === 'c') {
        $('.calc')?.classList.remove('hidden');
        document.body.classList.remove('hideSolutions');
        state.step = 4;
        state.reveal = 0;
        render();
        $('.calc')?.scrollIntoView();
    }
    else if (k === 'r')
        reset();
    else if (k === 'f')
        fullscreen();
    else if (show) {
        if (k === 'escape')
            go(0);
        if (k === 'arrowright' || k === 'arrowleft') {
            e.preventDefault();
            advance(k === 'arrowright' ? 1 : -1);
        }
        if (k === ' ') {
            e.preventDefault();
            play();
        }
    }
}
function road() {
    return card('Study sequence', '<p>Work from feasible choices to marginal rates, then test global efficiency and distribution.</p>' + order().map(n => row(action('done' + n.id, state.done.includes(n.id) ? '✓' : '○', () => { state.done = state.done.includes(n.id) ? state.done.filter(t => t !== n.id) : state.done.concat(n.id); render(); }) + (n.original ? btn('eq:' + n.id, name(n), 'link') : link(n.lab, n.title)) + '<small>p. ' + n.page + '</small>')).join('')) + card('Bookmarks', state.marks.map(([p, l, i], j) => action('mark' + j, sections[p] + ' · ' + l, () => go(p, l, i))).join(' ') || 'Use the bookmark icon to save a view.');
}
function formulas() {
    return row(btn('print', 'Print formula sheet') + btn('html', 'Save HTML')) + atlas.map(n => card(name(n) + ' · p. ' + n.page, typeset(n) + math(esc(n.modern)) + n.vars + row(eqLink(n.id)))).join('') + card('Prerequisites', extra.map(n => '<p>' + link(n.lab, n.title) + ' · ' + n.meaning + '</p>').join(''));
}
function sources() {
    const notes = [
        ['SOURCE_INDEX', 'Reading guide for pages 201–208'],
        ['EQUATION_INDEX', 'Equations by page'],
        ['EQUATION_COVERAGE', 'Notation and derivations'],
        ['PREREQUISITES', 'Prerequisites'],
        ['DEPENDENCY_MAP', 'Dependency map'],
        ['MATHEMATICAL_MODELS', 'Mathematical models'],
        ['NUMERICAL_METHODS', 'Numerical methods'],
        ['LIMITATIONS', 'Model and interaction limits'],
        ['DEVELOPMENT', 'Development and verification'],
    ];
    const link = (path, text) => `<a href="${path}" target="_blank" rel="noopener">${text} ↗</a>`;
    return card('Primary reference', `<p>James M. Henderson and Richard E. Quandt, <i>Microeconomic Theory: A Mathematical Approach</i>, McGraw-Hill, 1958. Chapter 7, Welfare Economics, pp. 201–208. Section 7-1 starts on p. 202.</p>
        <p>Page references use the printed edition. The textbook and its scans are separate from the lab. The numerical calibrations and reconstructed diagrams are teaching examples. The transformation on p. 206 follows the arithmetic of giving up three units of j to produce two units of k.</p>`)
        + card('Presentations', [
            ['Presentation_Links.html', 'Demonstrations, equations and graphs'],
            ['docs/Presentation.html', 'Printable handout for three presenters'],
            ['docs/PRESENTATION_GUIDE.md', 'Presentation guide'],
            ['docs/PRESENTATION_HANDOFF.md', 'Detailed scripts and teaching notes'],
            ['docs/Welfare_Live_FA.pdf', 'Persian live script (PDF)'],
            ['docs/Welfare_Guide_FA.pdf', 'Persian study guide (PDF)'],
        ].map(([file, label]) => '<p>' + link(file, label) + '</p>').join(''))
        + card('Local documentation', '<p>' + link('README.md', 'Getting started') + '</p>' +
            notes.map(([file, label]) => '<p>' + link('docs/' + file + '.md', label) + '</p>').join(''))
        + card('Expression syntax', 'Use x, y, decimal constants, parentheses, + - * / ^, ln, log, exp, sin, cos, sqrt, abs, min or max. Example <code>sqrt(x*y)</code>. Only finite grid values are considered. A custom result is exploratory.');
}
function settings() {
    return card('Display', row(['Light', 'Dark', 'High contrast'].map((l, i) => action('theme' + i, l, () => { state.theme = i; render(); }, state.theme === i ? 'primary' : '')).join('')) + row(action('wide', 'Toggle wide layout', () => { state.layout = +!state.layout; render(); }))) + card('Explanations and calculations', row(['Beginner', 'Graduate economics', 'Mathematical derivation'].map((l, i) => action('level' + i, l, () => { state.level = i; render(); }, state.level === i ? 'primary' : '')).join('')) + row('Decimal places ' + range(8, i => action('prec' + i, '' + (i + 2), () => { state.precision = i + 2; render(); }, state.precision === i + 2 ? 'primary' : '')).join('')) + row(btn('format', 'Calculation options'))) + card('Personal notebook', Object.entries(state.notes).map(([k, v]) => '<p><b>' + esc(k) + '</b> ' + esc(v) + '</p>').join('') + 'Storage is local to this browser and file location. Use scenario JSON for portable model inputs.');
}
let challenge = 0, questionSeed = 19;
function quiz() {
    let n = 2 + Math.floor(rng(questionSeed * 993)() * 7), q = [
        ['Maximize √(xy) with I = ' + (40 * n) + ', prices 4 and 2. Find x.', 5 * n, 'Equal expenditure shares.', 'x = I/(2pₓ) = ' + (40 * n) + '/8.'],
        ['Minimize cost for √(LK) = ' + n + ', w=2, r=8. Find L.', 2 * n, 'Set K/L=w/r.', 'K=L/4. Hence Q=L/2.'],
        ['D = ' + (20 + 4 * n) + ' − 2P, S = 20 + 2P. Find P.', n, 'Set D=S.', 'Move the price terms to one side. Divide ' + (4 * n) + ' by four.'],
        ['From (2,8) in a 10×10 symmetric √(xy) box move to (5,5). Find I’s utility gain.', 1, 'II initially has (8,2).', 'Both rise from √16 to √25.'],
        ['In a symmetric square Cobb–Douglas box, x₁=' + n + '. Find efficient y₁.', n, 'Set both MRS values equal.', 'Cross-multiply and cancel x₁y₁. The diagonal remains.'],
        ['For (2,8) in that 10×10 box, what is MRS I minus MRS II?', 3.75, 'Compute y/x for each.', '8/2 − 2/8. A positive gap supports trade.'],
        ['Two identical √(LK) firms share ' + 2 * n + ' of each input. Firm I has ' + n + ' labor. Find efficient K₁.', n, 'Equalize K/L.', 'Equal labor and total capital imply equal capital.'],
        ['RPT=' + n + '/3. What interior MRS restores product-mix efficiency?', n / 3, 'Use a common price ratio.', 'Set RCS = RPT.'],
        ['U=3x+y, equal prices of 1, income ' + n + '. Find x.', n, 'Compare returns per dollar.', '3 > 1, so purchase only X.'],
        ['p=' + 2 * n + ', MC=2. Find κ.', n, 'Divide price by cost.', 'κ=p/MC. Check the real wage separately.'],
        ['MP=' + 3 * n + ', κ=3. Find the surplus per extra hour.', 2 * n, 'Subtract real pay.', 'Real pay is MP/3. Surplus is 2MP/3.'],
        ['Identity utilities, 100 units split 99/1. How many units can I gain without harming II?', 0, 'Can total consumption rise?', 'The stock is exhausted. An unequal split can be efficient.']
    ][challenge], oral = select('oral', 'Mode', ['Numerical exercises', 'Graduate oral examination']);
    let prompt = oral ? ['Why can an efficient allocation fail to be fair?', 'When does the price-ratio argument fail?', 'Why can equal output markups distort labor?', 'Is convexity necessary for the First Welfare Theorem?'][challenge % 4] : q[0];
    let answer = oral ? ['Efficiency excludes unilateral gains without harm. Ranking incompatible distributions needs an ethical criterion.', 'Corners require inequalities, and local stationarity may describe a minimum. Global optimality is essential.', 'The multiplier cancels between outputs but reduces real compensation below marginal product when it exceeds one.', 'No. Given competitive equilibrium with global optima and local nonsatiation, the expenditure contradiction does not need convexity.'][challenge % 4] : q[3] + ' Answer ≈ ' + F(q[1]);
    return card('Challenge ' + (challenge + 1) + ' · ' + (oral ? 'Graduate' : challenge < 3 ? 'Foundation' : challenge < 8 ? 'Intermediate' : 'Advanced'), `<p>${prompt}</p>${oral ? '' : '<input id="answer" type="number" step="any">' + action('verify', 'Check answer', () => { $('#verdict').textContent = near($('#answer').valueAsNumber, q[1], 1e-4) ? 'Correct within tolerance.' : 'Try again. Check the units.'; }) + '<p id="verdict"></p>' + details('Hint', q[2])}${details('Show solution', answer)}` + row(action('new', 'Randomize', () => { questionSeed++; challenge = Math.floor(rng(questionSeed * 381)() * 12); render(); }) + action('nextQ', 'Next', () => { challenge = (challenge + 1) % 12; render(); }))) + row(range(12, i => action('quiz' + i, '' + (i + 1), () => { challenge = i; render(); })).join(''));
}
document.addEventListener('change', e => {
    let t = e.target;
    if (t.id === 'scene')
        sceneJump(+t.value);
    if (t.dataset.cell && finite(t.valueAsNumber)) {
        let [k, i, j] = t.dataset.cell.split(',');
        state.matrix[k][i][j] = t.valueAsNumber;
        render();
    }
    if (t.id === 'importer' && t.files[0]) {
        t.files[0].text().then(x => restore(JSON.parse(x))).catch(err => toast(err.message));
        t.value = '';
    }
});

// Check the same file paths that a user gets after downloading a clean checkout.
{
    const readText = file => fs.readFileSync(file, 'utf8');
    const paths = markup => Array.from(markup.matchAll(/(?:src|href)="([^"]+)"/g), m => m[1]);
    const seen = new Set();
    function checkLink(url, base = '') {
        const [file, hash] = url.replaceAll('&amp;', '&').split('#');
        assert.ok(file && !/^[a-z]+:|^[/]/i.test(file), url);
        const local = (base + file).replace(/^docs[/][.][.][/]/, '');
        assert.ok(!local.includes('..') && fs.existsSync(local) && fs.statSync(local).isFile(), url);
        if (hash && local === 'index.html' && !seen.has(hash)) {
            state.p = {};
            assert.ok(routeHash('#' + hash), hash);
            assert.equal(issues.length, 0, hash);
            seen.add(hash);
        }
    }

    for (const file of ['index.html','Presentation_Links.html']) {
        for (const url of paths(readText(file))) checkLink(url);
    }
    const launcher = paths(readText('Presentation_Links.html'));
    assert.equal(launcher.length, 94);
    assert.equal(seen.size, 30 + 42 + 14);
    for (const url of paths(sources())) checkLink(url);

    const docs = fs.readdirSync('docs').filter(f => f.endsWith('.md')).map(f => 'docs/' + f);
    for (const file of ['README.md', ...docs]) {
        for (const [,url] of readText(file).matchAll(/\]\(([^)\s]+)\)/g)) {
            if (!/^(?:#|https?:)/.test(url)) checkLink(url, file.startsWith('docs/') ? 'docs/' : '');
        }
    }
    for (const file of fs.readdirSync('src'))
        assert.doesNotMatch(readText('src/' + file), /\b(?:fetch|XMLHttpRequest|eval)\s*\(/);
    for (let i = 1; i <= 14; i++) {
        const page = readText('tests/output/equation-' + i + '.html');
        assert.equal((page.match(/<math\b/g) || []).length, 1);
        assert.ok(page.includes('<svg') && page.includes('<ol'));
        for (const url of paths(page)) checkLink(url);
    }
    const handout = readText('docs/Presentation.html');
    assert.equal((handout.match(/<section>/g) || []).length, 20);
    assert.equal((handout.match(/<svg\b/g) || []).length, 20);
    assert.equal((handout.match(/<math\b/g) || []).length, 14);
    assert.ok(!handout.includes('<script'));
    console.log('Checked', launcher.length, 'launcher links,', seen.size, 'distinct routes, docs and printable handout.');
}

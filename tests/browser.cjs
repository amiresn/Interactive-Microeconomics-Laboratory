// Run from the project directory with Playwright Core and local Chrome.
const launch = require('./launch.cjs'), assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url'), path = require('node:path'), fs = require('node:fs');
(async () => {
    const b = await launch(), errors = [];
    try {
        fs.mkdirSync('tests/output', { recursive: true });
        const ctx = await b.newContext({ offline: true, acceptDownloads: true });
        const p = await ctx.newPage();
        p.setDefaultTimeout(4500);
        p.on('pageerror', e => errors.push(e.message));
        p.on('request', r => { if (/^https?:/.test(r.url()))
            errors.push(r.url()); });
        await p.goto(pathToFileURL(path.resolve('index.html')).href);
        const click = a => p.locator('[data-act="' + a + '"]').first().click();
        const number = k => p.locator('input[type=number][data-p="' + k + '"]');
        const capture = async (tag) => { assert(await p.evaluate(() => document.body.scrollWidth <= innerWidth + 2)); await p.screenshot({ path: 'tests/output/' + tag + '.png' }); };
        for (let width of [1366, 1920]) {
            await p.setViewportSize({ width, height: width === 1366 ? 768 : 1080 });
            await capture('dashboard' + width);
        }
        assert.equal(await p.locator('.chart').count(), 1);
        await number('ex').fill('40');
        await p.locator('input[type=range][data-p=ex]').press('ArrowRight');
        assert(+await number('ex').inputValue() > 40);
        const dot = p.locator('.handle').last(), r = await dot.boundingBox();
        await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2);
        await p.mouse.down();
        await p.mouse.move(r.x + 80, r.y + 20, { steps: 5 });
        await p.mouse.up();
        assert(+await number('ex').inputValue() > 42);
        await click('save');
        await click('reset');
        assert.equal(+await number('ex').inputValue(), 32);
        await click('page:10');
        await click('load0');
        assert(+await number('ex').inputValue() > 42);
        for (const ext of ['svg', 'png']) {
            await click('plot:export:0');
            let file = p.waitForEvent('download');
            await click(ext);
            let download = await file;
            assert((await download.suggestedFilename()).endsWith(ext));
            assert(fs.statSync(await download.path()).size > 500);
        }
        for (let i = 0; i < 18; i++) {
            if (i === 13)
                continue;
            await click('page:' + i);
            assert(await p.locator('main h1').count());
        }
        await click('page:7');
        for (let i = 0; i < 14; i++) {
            await click('tab:' + i);
            assert((await p.locator('.proof').innerText()).includes('(7-' + (i + 1) + ')'));
            assert(await p.locator('.chart').count() > 0);
            assert(!/NaN|undefined<|Check inputs/.test(await p.locator('main').innerText()));
        }
        await click('page:9');
        await click('node11');
        assert((await p.locator('main').innerText()).includes('The efficiency chain'));
        await capture('graph-browser');
        await click('page:13');
        await p.keyboard.press('ArrowRight');
        assert((await p.locator('.showbar').innerText()).includes('2/5'));
        await p.selectOption('#scene', '16');
        await p.keyboard.press('ArrowRight');
        await capture('presentation-browser');
        await p.keyboard.press('Escape');
        assert(await p.locator('#rail').isVisible());
        assert.deepEqual(errors, []);
        console.log('File, interactions, graph, scenes and offline checks passed');
    }
    finally {
        await b.close();
    }
})().catch(err => { console.error(err); process.exitCode = 1; });

// Run the same classic scripts as index.html, in document order, in a fresh context.
// This adapter supports the model and markup tests. Layout needs an actual browser.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const read = path => fs.readFileSync(path, 'utf8');

function element() {
    return {
        dataset: {}, innerHTML: '', style: { setProperty() {} },
        addEventListener() {}, classList: { add() {}, remove() {}, toggle() {} },
        querySelector() { return null; }, querySelectorAll() { return []; },
        close() {}, showModal() {}
    };
}

function run(files, refreshReference = false) {
    const scripts = Array.from(read('index.html').matchAll(/<script src="([^"]+)"/g), m => m[1]);
    const elements = new Map();
    const document = {
        ...element(), body: element(), createElement: element,
        querySelector(selector) {
            if (!elements.has(selector)) elements.set(selector, element());
            return elements.get(selector);
        }
    };
    const ctx = vm.createContext({
        document, window: { ...element(), scrollTo() {} }, console, assert, fs,
        clearInterval, setInterval, setTimeout, clearTimeout, URLSearchParams, refreshReference
    });
    for (const file of [...scripts, ...files])
        vm.runInContext(read(file), ctx, { filename: file });
}
module.exports = run;
if (require.main === module) {
    const files = process.argv.slice(2);
    run(files.filter(f => f !== '--refresh'), files.includes('--refresh'));
}

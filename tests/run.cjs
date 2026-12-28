// Requires only Node.js. All temporary results live in ignored paths.
const run = require('../tools/init.cjs');
process.chdir(require('node:path').resolve(__dirname, '..'));
run(['tests/suite.js']);
run(['tools/collect.js']);
run(['tests/extension.js']);
run(['tests/distribution.js']);

// Optional end-to-end tests. Use Playwright's Chromium or a user-selected executable.
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright-core');
module.exports = () => chromium.launch({ executablePath: process.env.CHROME || undefined });
if (require.main === module)
    module.exports().then(async b => { console.log(b.version()); await b.close(); });

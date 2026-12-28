# Development and verification

Start at the repository root. Students and presenters can open `index.html` directly. The commands below are for contributors.

## Test a clean checkout

Use Node.js 20 or newer. The main suite uses Node built-ins only.

```sh
node tests/run.cjs
```

The suite loads the scripts in the order listed in `index.html`, then runs each stage in a fresh JavaScript context.

| Stage | What it checks |
| --- | --- |
| `tests/suite.js` | Consumer and producer optima, curvature, corner cases, exchange, market clearing, numerical examples, seeded economies and generated markup |
| `tools/collect.js` | Current inputs, calculations and SVG for each step, compared with the saved offline reference data |
| `tests/extension.js` | Input errors and fixes, history, mode changes, state restoration, routes and agreement between manual and scripted actions |
| `tests/distribution.js` | Entry assets, local documentation links, the quick launcher, equation cards and the script-free handout |

The generated capture in `tools/capture.json` and the reports in `tests/output/` are ignored. The GitHub Actions workflow runs this suite for pushes and pull requests. The document adapter exercises application logic and markup. Browser rendering, file permissions, pointer events and viewport dimensions need the separate browser checks below.

## Optional offline browser checks

Run the main suite first. Install Playwright Core as a local test tool, then install its Chromium browser. Internet access is needed for this initial installation.

```sh
npm install --no-save --package-lock=false playwright-core
npx playwright-core install chromium
node tests/browser.cjs
node tests/viewport.cjs
```

If you already have a browser, set `CHROME` to the full path of its executable instead of installing Chromium. Set `PLAYWRIGHT` if the library lives outside the local Node module directory. The checks open the application via a local file URL in an offline browser context. They cover graph exports, allocation dragging, presets, equation navigation, live controls and four display sizes. Output screenshots stay under `tests/output/`.

For a manual check, disconnect the network, open `index.html`, drag the allocation, load `WEL-EDGE-003`, and press **Apply Step** twice. Check that both utility indices reach 50. Export a graph and reopen a saved JSON file. Rehearse printing and presenter notes in the browser you intend to use.

## Edit models and data

- Keep the classic script order in `index.html`. Scripts share a JavaScript context so file URLs work on desktops without a server.
- Change model logic in `src/economics.js` and the corresponding model view. Preserve the units, domain, controls and explanation in `src/constraints.js` and `src/guidance.js`.
- Edit the concept and equation registry in `data/atlas.js` and the demonstration definitions in `data/demonstrations.js`. Stable IDs appear in the launcher, reference data, lecture notes and shared links.
- After an intentional model or scenario change, inspect the numerical differences. Rebuild the reference table and handout only if the changes are expected.

```sh
node tools/init.cjs tools/collect.js --refresh
node tools/init.cjs tools/handout.js
node tests/run.cjs
git diff --stat
```

Review `data/verified.js` and `docs/Presentation.html` before committing. Update the quick links and relevant English or Persian guides if a published path or example changes. The reference table provides help and expected values. Live results still come from the calculation engine.

## Optional batch export

To reproduce the full slide asset pack mentioned in the [presentation handoff](PRESENTATION_HANDOFF.md), run the main tests followed by `python3 tools/assets.py`. This optional script requires Python 3.9+, PyGObject, GdkPixbuf and an SVG loader. It writes a manifest and SVG/PNG pairs under `presentation_assets/`, plus a local `PRESENTATION_ASSETS.zip`. These outputs are excluded from Git. For one diagram, use the download menu on the diagram itself.

## Public distribution

Keep textbook files, page scans, credentials, editor settings, personal configurations, archives and generated test output outside commits. Review `git status --short` and `git diff --cached --stat` before publishing. To create a portable snapshot from a clean commit, use `git archive --format=zip --prefix=microeconomics-lab/ --output=lab.zip HEAD`. Directly extracting the archive is enough to use the lab.

# Interactive Microeconomics Laboratory

**Welfare economics and the efficiency of perfect competition**

Can two people trade and both end up better off? Move a bundle in the Edgeworth box, compare their marginal rates of substitution, and test whether a competitive price supports the allocation. Follow the same argument through production, product choice and the decision to work.

This browser-based lab is designed for graduate microeconomics courses, independent study and live teaching. It covers 14 numbered relationships from Henderson and Quandt, 42 interactive diagrams and 30 reproducible demonstrations.

## Run it offline

1. On GitHub, select **Code → Download ZIP**. If you already cloned the repository, skip to step 3.
2. Extract the **entire** archive. On Windows, right-click the ZIP and choose **Extract All**.
3. Open **`index.html`** from the extracted folder with a current desktop browser such as Chrome, Edge or Firefox.

The application runs directly from disk on Windows, macOS and Linux. JavaScript must be enabled. It needs no package installation, build step, local server, account or internet connection. Keep `assets/`, `data/`, `src/` and `docs/` beside `index.html` when copying the lab.

**For a lecture**, open **`Presentation_Links.html`** in the same folder. It lists eight suggested demonstrations followed by all equations, scenarios and diagrams. GitHub displays the source of HTML files. Open the downloaded copy in your browser to interact with it.

<div dir="rtl">

### شروع سریع فارسی

از منوی **Code** گزینهٔ **Download ZIP** را بزن. کل فایل را از حالت فشرده خارج کن و **<code>index.html</code>** را در مرورگر باز کن. برای اجرای مرحله‌به‌مرحلهٔ ارائه، **<code>Presentation_Links.html</code>** را باز کن و از هشت لینک اول شروع کن.

</div>

[متن فارسی روخوانی در ۹ صفحه](docs/Welfare_Live_FA.pdf) · [راهنمای جامع فارسی در ۱۷۵ صفحه](docs/Welfare_Guide_FA.pdf)

## Try one exchange

Open **Scenario library**, search for **`WEL-EDGE-003`** and select it. Both consumers have the utility index $U(x,y)=\sqrt{xy}$. The economy has 100 units of each good. Read consumer I from the bottom left and consumer II from the top right.

![An Edgeworth box with the initial allocation at (20,80), the green region of mutual gains, and the equilibrium at (50,50)](docs/exchange.png)

| Action | Consumer I | Consumer II | Utility I | Utility II |
| --- | --- | --- | ---: | ---: |
| Open the demonstration | (20, 80) | (80, 20) | 40 | 40 |
| Press **Apply Step** once | (50, 80) | (50, 20) | 63.25 | 31.62 |
| Press **Apply Step** again | (50, 50) | (50, 50) | 50 | 50 |

The first edit hurts consumer II. The complete trade improves each person's position relative to the starting allocation. Compare each index across time for the same person. The comparison requires no common measure of happiness between people.

Try **Reset Demonstration**, then **Exit Tutorial**. Drag **D** to change the trial allocation or **A** to change the initial endowment. **Protect II** maximizes the first person's utility while preserving the second person's current level. **Equilibrium E** uses the budget through the endowment.

## Choose a learning path

| Topic | Where to go | What to try |
| --- | --- | --- |
| Calculus and optimization | Mathematical Prerequisites | Compare stationary points and endpoints, rotate a tangent plane, or edit a Hessian. |
| Consumer choice | Consumer Theory | Change income and prices, compare preferences, or separate substitution and income effects. |
| Production | Theory of the Firm | Find a least-cost input bundle, compare isoquants, and check when profit has no finite maximum. |
| Markets | Market Equilibrium | Move the trial price, clear a factor market, or compare monopoly and competition. |
| Exchange | General Equilibrium | Compare the contract curve, the core and the allocation supported by market prices. |
| Welfare | Welfare Economics · Pareto Efficiency Laboratory | Explore (7-1) through (7-14), product mix, real wages and distribution. |
| Connections | Learning Roadmap · Equation Dependency Graph · Mathematical Derivations | Trace the assumptions and steps behind a result. |
| Experiments | Scenario Simulator · Comparative Statics | Save a baseline, vary an input and compare the curves or a two-parameter heatmap. |
| Teaching and review | Presentation Mode · Formula Reference · Exercises and Challenges | Rehearse a scene, print formulas, solve a numerical exercise or practice oral questions. |

**Dashboard** opens the main experiments. **Sources and Documentation** contains reference materials. **Settings** controls the theme, precision and explanations. Press `/` to search across the lab.

### Explore a model

- Switch between **Learning**, **Research** and **Presentation** to adjust how much detail is visible. Use **Research** to open the parameter groups.
- Drag a slider, enter a number, or use the increment buttons. The **···** menu adjusts the slider range, step and lock. A slider's teaching range and the mathematical domain can differ.
- Open **Validation** to distinguish infeasibility, an unmet equilibrium condition, a valid corner and a numerical warning. A feasible allocation can still be inefficient.
- Use **Focus mode** on a figure to keep its controls, calculations, interpretation or checks in view. Drag the background to pan. The download menu offers SVG and high-resolution PNG.
- Use **Save preset** and **Compare saved** to compare runs. **Reset** restores the active model's defaults. **Reset Demonstration** returns to the scripted starting point.

### Reproducible links

After opening the file, replace the part of the address beginning with `#` with a fragment below. For example, the last part of the address can read `index.html#equation=7-11`.

| Fragment | Destination |
| --- | --- |
| `#model=consumer` | Consumer choice |
| `#graph=consumption-edgeworth` | Exchange diagram in focus |
| `#equation=7-11` | The efficiency chain |
| `#scenario=WEL-EDGE-003&step=2` | The finished trade above |
| `#scene=12` | Presenter 2's product-mix scene |

A script link recreates the selected step. To transfer manual changes between machines, use **Export JSON** and load the saved file through **Scenario Simulator → Import JSON**. Browser storage for local files can differ across browsers and folders. Keep your own copy of important presets. Personal notes, bookmarks and interface preferences stay in the local browser profile.

## Teach a three-part seminar

The **Present** player contains 20 scenes with five stages each. The independent **Scenario library** offers 30 shorter, fixed experiments. The presentation guide describes both workflows.

| Presenter | Scenes | Equations | Demonstrations to rehearse |
| --- | --- | --- | --- |
| 1 · Consumption | 1–7 | (7-1)–(7-5) | `WEL-CONS-001`, `WEL-EDGE-003`, `WEL-EDGE-005` |
| 2 · Production and product mix | 8–12 | (7-6)–(7-9) | `WEL-PROD-005`, `WEL-PPF-001`, `WEL-GENERAL-003` |
| 3 · Pricing and limits | 13–20 | (7-10)–(7-14) | `WEL-PRICE-002`, `WEL-LABOR-002`, `WEL-LIMIT-003` |

| Shortcut | Action |
| --- | --- |
| Left / Right | Previous or next stage in a presentation or tutorial |
| Space | Play or pause the active sequence |
| R | Reset the model or return to the beginning of a tutorial |
| F / G / C / H | Fullscreen / dependency graph / calculations / help |
| Ctrl+Z / Ctrl+Shift+Z | Undo / redo a model edit |
| Esc | Leave the current tutorial, focus view or presentation |

Click outside editable fields before using shortcuts. For screen sharing, share the lab window and keep the notes in a separate window or on another device. Open `docs/Presentation.html` for the script-free handout. It also works as a printable fallback.

## Academic scope

The primary reference is James M. Henderson and Richard E. Quandt, *Microeconomic Theory: A Mathematical Approach*, McGraw-Hill, 1958, Chapter 7, introduction and §7-1, printed pages 201–208. The public repository contains the teaching software, reconstructed diagrams, original explanations and references. The textbook, OCR text and page scans are excluded.

Two numerical examples help connect the formulas to the figures.

- **Page 206.** Giving up three units of good *j* yields two units of good *k*. Compensation costs one, leaving one unit of *k*.
- **Page 207.** With marginal product 6 and a common price multiplier of 3, the real wage is 2. One additional hour can release four units after compensation.

These finite changes use constant rates. Tangency alone does not establish global optimality. Check feasibility, corners, curvature and the assumptions for each model. The lab distinguishes Pareto efficiency from a judgment about fair distribution. Its scenarios are illustrative calibrations. Custom expressions use a restricted parser and bounded numerical searches.

## Guides and references

| Resource | Contents |
| --- | --- |
| [Presentation guide](docs/PRESENTATION_GUIDE.md) · [Full handoff](docs/PRESENTATION_HANDOFF.md) | Live scripts, alternatives, sample slides, numerical tables and oral questions |
| [Reading guide](docs/SOURCE_INDEX.md) · [Prerequisites](docs/PREREQUISITES.md) | Page map and supporting relationships from earlier chapters |
| [Equation index](docs/EQUATION_INDEX.md) · [Coverage](docs/EQUATION_COVERAGE.md) · [Dependencies](docs/DEPENDENCY_MAP.md) | Original notation, modern equivalents, model links and derivations |
| [Mathematical models](docs/MATHEMATICAL_MODELS.md) · [Numerical methods](docs/NUMERICAL_METHODS.md) · [Limitations](docs/LIMITATIONS.md) | Assumptions, solver behavior, conventions and boundaries |
| [Development and verification](docs/DEVELOPMENT.md) | Tests, optional browser checks, data refresh and batch slide exports |

## Troubleshooting

| Symptom | What to do |
| --- | --- |
| Blank page or missing styles | Extract the whole ZIP, keep directory names unchanged and open the root `index.html` in a browser with JavaScript enabled. |
| A scenario starts with unexpected numbers | Open the scenario by ID and use **Reset Demonstration**. A model opened without a scenario can retain earlier inputs. |
| A control is missing | Leave focus with **Exit focus**, select **Research** and check the selected function family. On a narrow display open **Parameters**. |
| An input hides the results | Read the constraint under **Validation**. Apply the proposed correction or restore the previous valid state. |
| A preset disappears after moving folders | Import the JSON exported from the original browser. |
| Notes, clipboard or fullscreen do not open | Use the visible controls and check the browser's local file and popup permissions. A copied link can also be reconstructed from its fragment. |

## Contributing

The application is plain HTML, CSS and JavaScript. The shipped `index.html` loads local scripts in order. There is no separate production build.

| Path | Responsibility |
| --- | --- |
| `src/` | Economic models, numerical routines, SVG plots, validation and interaction |
| `data/` | Equation registry, scenario definitions and checked reference values |
| `assets/` | Layout, themes and print styles |
| `docs/` | Study materials, presenter PDFs and the standalone handout |
| `tests/` · `tools/` | Model checks, optional browser tests and reproducible exports |

For development, create a branch from `master`. With Node.js 20 or newer, run `node tests/run.cjs` at the repository root. The default suite has no npm dependencies. Include a reproducible scenario or a regression test with changes to a mathematical result. See [development notes](docs/DEVELOPMENT.md) for the optional tools.

# Tally clickable mockups

Every screen in the concept (S01–S84), drawn on the sample world (Mopanie Gardens, 24 units; Protea Place under an agent).
"Today" in the prototype is **Thursday 17 December 2026**. Everything shown is **sample data**, and the bar at the top says so on every screen.

## How to open

Open `index.html` straight from disk (double-click it, or `open docs/concept/mockups/index.html`). You don't need a server, a build or a network connection.
Routes are hashes: `index.html#/S01-today`, `#/S12-owner-account/sec-07`, `#/S23-final-notice/fn-2026-011`.

Screens marked **●** also work in the steel-thread app. Start it with `node apps/tally/server.mjs`, then open http://localhost:4417/. Each ● screen has an "Open in the working app ↗" link.

## Files

| File | What it holds | Screen ids |
|---|---|---|
| `index.html` | Shell markup and a sequential script loader. A missing file is skipped, not fatal | — |
| `data/world-*.js` | The sample world (`window.WORLD`), loaded in the order in `data/README.md` | — |
| `assets/shell.css` | Design tokens, layout and every UI-kit class | — |
| `assets/ui.js` | `window.UI` UI kit (formatting, lookups, components, drawer/modal/toast) | — |
| `assets/shell.js` | `window.Tally` registry, router, menu, top bar, notes panel, quick capture, doors | — |
| `assets/money.js` | `window.Money` shared in-memory money actions (allocate a receipt, sample bank import) | — |
| `screens/global.js` | Today, schemes, tasks, set-up, settings | S01 S02 S03 S05 S06 (there is no S04 in the concept) |
| `screens/levies.js` | Money › Levies | S10–S14 |
| `screens/bank.js` | Money › Bank | S15–S20 |
| `screens/arrears.js` | Money › Arrears | S21–S27 |
| `screens/payments-plan.js` | *other agent:* Money › Payments, Plan | S28–S34 |
| `screens/building.js` | *other agent:* Building › Maintenance, Insurance | S35–S45 |
| `screens/governance.js` | *other agent:* Governance › Meetings, Rules | S46–S60 |
| `screens/records.js` | *other agent:* Governance › Records | S61–S67 |
| `screens/people-portal.js` | *other agent:* People › Owners, Handover; owner and tenant portal | S68–S77 |
| `screens/agent-rooms.js` | *other agent:* People › Agent (oversight); bookkeeper, auditor and broker rooms | S78–S84 |

Any id in `Tally.catalog` with no `Tally.screen` registered shows a "To be drawn" placeholder that names the file it belongs in. To add a screen file, put it in `screens/` and add it to the list in `index.html` (the placeholders are already listed).

## Shell API

```js
Tally.screen({
  id: 'S99-example',                  // must match an id in Tally.catalog (shell.js) to appear in the menu
  title: 'Example',
  defaultParam: 'sec-07',             // optional: #/S99-example opens #/S99-example/sec-07
  journeys: ['J1 The levy month (step 3)'],
  concepts: ['StatementLine', 'Allocation'],
  persona: 'Pieter van Wyk',
  rules: ['PMR 25(2)'],               // rule chips in the notes panel
  reads: ['ownerAccounts', 'ageAnalyses["2026-12-17"]'],   // world records the screen reads
  notes: 'What to try on this screen.',
  render(ctx) {                       // returns HTML; ctx = { W, id, params, param, persona, personId, oversight, state, go, refresh, sectionId() }
    const acc = ctx.W.ownerAccounts[ctx.sectionId() || 'SEC-07'];
    return UI.pageHeader({ crumbs: ['Money', 'Example'], kicker: 'S99', title: 'Example', actions: [{ label: 'Do it', kind: 'primary', action: 'ex:do', arg: 'SEC-07' }] }) +
      UI.stats([{ label: 'Balance', value: UI.money(acc.balance), dark: true }]) +
      UI.table({ columns: [{ label: 'Date', render: (e) => UI.date(e.date) }, { label: 'Amount', num: true, render: (e) => UI.money(e.debit - e.credit) }],
                 rows: acc.entries.slice(-5), rowGo: (e) => '#/S12-owner-account/sec-07' });
  },
  mount(el, ctx) {},                  // optional: wire inputs after render
});
Tally.action('ex:do', (arg, el, ctx) => { UI.toast('Done (in memory only).'); Tally.refresh(); });
```

- **Navigation:** `data-go="#/S12-owner-account/sec-07"` on any element, or `Tally.go(hash)`. Table rows take `rowGo`.
- **Actions:** `data-action="name" data-arg="…"` calls `Tally.actions[name](arg, el, ctx)`. An unknown action shows an amber "drawn only" toast.
- **State:** `Tally.state` holds the session state. Persona, scheme, notes on or off and the active tab are remembered in localStorage (`tally.*`). `Tally.personId()` gives the acting person; `Tally.oversight()` is true when Protea Place is selected.
- **References:** `UI.ref('FN-2026-011')` renders a chip that links to the right screen (patterns in `UI.refRoutes`, which other files can extend). `UI.rule('PMR 25(2); TR-2026-07')` renders rule chips, and `UI.docChip(id)` opens a document.
- **Kit:** `UI.pageHeader, display, sectionLabel, stat/stats, card, callout, dl, table, tabs, seg, timeline, checklist, empty, spark, bars, meter, hbars, field/fields, badge (domain states in UI.STATES), button/buttons, dropzone, drawer.open, modal.open, confirm, toast`.
- **Formats:** `UI.money(n)` gives `R 3 379.39` (a no-break space after R, narrow no-break spaces between thousands, a decimal point; negatives `−R …`). `UI.date(iso, 'short'|'long'|'month'|'dm'|'dmy')` formats dates; the default is `Tue 10 Nov 2026`.
- **Errors:** a render error is caught and drawn as "failed to draw", and any JS error is written into `#js-errors` at the bottom of the page.

## Design tokens (assets/shell.css)

Calm on purpose: deep forest green and ink on warm paper, with colour kept for meaning.

| Token | Value | Use |
|---|---|---|
| `--ink` / `--ink-2` / `--muted` | #17231f / #3c4a44 / #6e6f66 | text, secondary, metadata |
| `--green-950` / `--green-700` / `--green-100` | #0c241c / #22604a / #e4f0e8 | sidebar / primary action / positive tint |
| `--paper` / `--card` / `--line` | #f6f3ec / #fffdf9 / #e2dacb | background / surfaces / hairlines |
| amber 700/500/100 | #8a5a0b / #c98a1b / #fbefd5 | needs attention, held, waiting |
| red 700/500/100 | #9b2c22 / #c4453a / #f7e0dc | legal deadline, overdue, refused |
| blue 700/100 | #285a85 / #e1ebf4 | information, in progress |
| violet 700/100 | #5b3f86 / #ece6f5 | agent, CSOS, confirmed by owner |
| `--font-display` | Iowan Old Style, Palatino, Georgia | page titles, big numbers, letters |
| `--font-sans` / `--font-mono` | system UI stack / SF Mono, Menlo | body text / ids and references |
| type scale | display 36 · h1 28 · h2 19 · h3 15.5 · body 14.5 · small 12.75 · label 11 (uppercase) · numbers 44/30/21 | |
| radius / shadow | 6 · 10 · 14 px; two soft shadows | |

## Decisions taken (headless run, no questions asked)

- **No Tailwind and no framework.** The mockups use their own small CSS utilities and plain JS, so they open from `file://` with no build or CDN.
- **Money format:** `R 3 379.39`. A no-break space after the R reads better at large sizes than the narrow space used between thousands.
- **Everything is in memory.** Actions change `window.WORLD`, so allocating a receipt updates the owner's account, the age analysis, the levy roll, the arrears file and the December pack. A reload resets everything; only shell preferences persist.
- **Sample bank file** `FNB_62xx4418_2026-12-17.csv` is dated 17 Dec (not after "today"). It holds three credits: Mr Steyn's MG12, the conveyancer's R 3 340.00 for section 1's clearance, and Menlyn Rentals paying section 10's January levy early. Importing it twice is refused.
- **January 2027 levy run** is due Mon 4 Jan 2027 (1 Jan is a public holiday and the 2nd and 3rd fall on the weekend).
- **Protea Place** (oversight) has its own Today and Agent screens. Elsewhere the screens show Mopanie's data under a note, because the world models Protea only at oversight level.
- **Section 12's final notice** is drawn as a draft (R 2 045.72, R 0.98 a day, action after 31 Dec) next to the policy's wait to 11 Jan. Giving it is allowed, but the reason has to be recorded.
- **CSOS lodging** is refused while AOD-2026-001 is current. To see the other path, record a short instalment on S24.
- **Clearance certificate** (S26) can be signed only after the conveyancer's payment is matched. It needs the two named trustees, so switch persona to the chair to add the second signature.
- **Persona** changes Today's ranking and wording: Lerato is chair, Pieter is finance and Anele is maintenance.

## Checked

Every built route was rendered in headless Chrome with no JS errors. Screenshots were reviewed for S01, S12, S16, S20, S22 and S23. The levy-month walk (S11 → S15 → S16 → S17 → S12 → S21 → S23 → S18 → S20) and an in-memory flow (import → confirm three matches → balances and age analysis update → section 12's case settles → clearance signature 1 of 2) ran without errors.

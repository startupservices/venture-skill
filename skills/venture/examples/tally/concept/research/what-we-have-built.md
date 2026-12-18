# What we have already built that Tally can use

**Short answer: no product code, no client work and no partner data.** Tally starts from a clean folder on 2026-12-17. There were no earlier reports, code, sessions, mail or chat for this field to read. This note says so plainly, so the concept does not claim assets that do not exist.

## What this run has produced, and what it is worth

| Asset | Where | What it gives the product |
|---|---|---|
| A rule-by-rule digest of the law, with 117 obligations as rows | `data/law/` | The compliance engine's rule table: each obligation already has its rule number, who, deadline, threshold and consequence. It can load straight into a rules table |
| An annual compliance calendar for a 28 February year-end | `data/law/calendar.csv` | The "year" screen and its reminders, shifted by each scheme's year-end |
| 92 sourced figures on the money | `data/money/figures.csv` | The rates and caps: CSOS levy, interest cap, Reg 2 tiers, R50,000 tax exemption, fees |
| A 47-line budget structure, each line tagged by fund and behaviour | `data/money/sample-budget-structure.csv` | The default chart of accounts for a 10 to 40 unit scheme |
| 34 maintenance-plan components with lives and responsibility | `data/property/components.csv` | The starting template for a 10-year plan, and the responsibility lookup ("who fixes this?") |
| The 14 steps of a geyser or water-damage claim | `data/property/claims-process.csv` | The claim checklist |
| Six CSOS orders and six real stories | `data/property/csos-cases.md`, `data/market/stories.md` | The hard cases to design for and test against |
| A domain model of ten contexts, tested against one month | `docs/domain/model.md`, `one-case.md` | The software's structure, its states and its invariants |
| A modelled 24-unit scheme with figures that agree to the cent | `docs/domain/one-case.md` | The prototype's sample world and the steel thread's test case |
| A glossary of 152 terms | `docs/domain/glossary.md` | The words on every screen |

## What a team would usually bring and Tally does not have yet

- A real scheme's books to test the levy roll and the bank matching against.
- Interviews with trustees of small self-managed schemes.
- A relationship with a broker, an auditor or a bank.
- Code for bank statement import in South African formats. The steel thread builds a first CSV importer.

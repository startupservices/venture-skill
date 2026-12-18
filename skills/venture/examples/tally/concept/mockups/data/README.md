# The sample world: Mopanie Gardens on Thursday 17 December 2026

> **SAMPLE DATA.** Mopanie Gardens, its people, contractors and every amount are fictional. The rules cited are real. Every screen that shows this data must carry the banner in `WORLD.meta.banner`.

This folder holds the data behind the Tally prototype screens (S01-S84). It is one scheme, Mopanie Gardens (24 units, Lynnwood, Pretoria, SS 412/1998), on one day: **Thursday 17 December 2026**, month 10 of FY2026/27 (year-end 28 February). The November 2026 levy month reproduces `docs/domain/one-case.md` to the cent. A second scheme, Protea Place, exists only to show oversight mode (S78-S81).

## Load order

Each file adds to one global, `window.WORLD`. Load them in this order (later files read earlier ones):

```html
<script src="data/world-core.js"></script>
<script src="data/world-ledgers.js"></script>   <!-- generated: do not edit -->
<script src="data/world-money.js"></script>
<script src="data/world-building.js"></script>
<script src="data/world-governance.js"></script>
<script src="data/world-comms.js"></script>
<script src="data/world-agent.js"></script>
```

| File | What is in it |
|---|---|
| `world-core.js` | `meta` (today, banner, demo users, decisions), `scheme`, `organisations`, `people`, `sections`, `ownerships`, `occupancies`, `bondholders`, `trusteeBoard`, `contractors` |
| `world-ledgers.js` | **Generated** by `build-ledgers.mjs`: `levyRuns`, `levyRolls`, `ownerAccounts` (every entry 1 Mar-17 Dec 2026), `receiptAllocations`, `ageAnalyses` (31 Oct, 30 Nov, 17 Dec), `bankStatements` (admin and reserve, every line with running balance), `payments`, `csosLevyControl`, `unallocatedReceipts`, `ledgerMeta` |
| `world-money.js` | `bankAccounts`, `funds`, `interFund`, `budgetLines`, `budgets` (incl. the FY2027/28 draft), `levySchedules`, `levyNotices`, `levyCertificates`, `interestRules`, `collectionPolicy`, `delegations` (D1-D3), `reminders`, `finalNotices`, `arrearsCases`, `paymentArrangements`, `csosApplications`, `clearances`, `specialLevies`, `monthEndPacks`, `budgetVsActual` |
| `world-building.js` | `components`, `maintenancePlans` (MRRP-2026 and the 2027 draft), `reserveTests`, `fidelityChecks`, `incidents`, `workOrders`, `scopes`, `quotes`, `repairDemands`, `improvements`, `policy`, `valuations`, `claims` (with the geyser claim step by step), `claimsRegister` |
| `world-governance.js` | `meetings`, `resolutions` (the register), `directions`, `actions`, `rules`, `ruleAmendments`, `consents`, `conductCases`, `disputes`, `obligations` (compliance year), `csosReturns`, `audits`, `taxReturns`, `documents`, `accessRequests`, `registers`, `keys`, `handovers` |
| `world-comms.js` | `communications`, `deliveries`, `messages` (WhatsApp, email, calls), `ownerQuestions`, `rulesAnswers`, `tasks`, `today` (per trustee), `schemesList`, `outsideRooms` (bookkeeper, auditor, broker), `portal` |
| `world-agent.js` | `oversight`: Protea Place, its managing agent, mandate, FFC, scorecard, approvals and the bank-versus-agent money view |

Records have stable ids and refer to each other by id, never by name. A screen finds a record with, for example, `WORLD.resolutions.find(r => r.id === 'TM-2026-11/3')` or `WORLD.ownerAccounts['SEC-07']`.

## The people to follow

| Id | Who | Why they matter |
|---|---|---|
| `per-lerato-mokoena` | Chair, section 21 | Runs meetings, signs, releases payments; demo user "chair" |
| `per-pieter-vanwyk` | Finance trustee, section 5 | The levy month, matching, collections; signed in by default |
| `per-anele-dube` | Maintenance trustee, section 16 | Elected 18 Jun 2026; incidents, claims, MRRP; declared interest in Volt Electrical |
| `per-suresh-naidoo` | Landlord, section 7 | October and November unpaid; final notice; acknowledgement of debt |
| `per-palesa-mahlangu` | Tenant, section 7 | Owes nothing; never gets arrears letters |
| `per-riana-botha` / `per-jabulani-molefe` | Sections 14 and 9 | The geyser above, the ceiling below |
| `per-themba-nkosi` / `per-danie-smit` | Sections 11 and 18 | "NOV LEVY" and "MG81": the matching stories |
| `per-anand-reddy` | Section 22 | Overpaid R490 in November; credit used in December |
| `per-werner-steyn` | Section 12 | Disputed the July adjustment; December unpaid |
| `per-kgomotso-ledwaba`, `per-refilwe-sebego`, `per-elmarie-joubert` | Bookkeeper, auditor, broker | The outside rooms |
| `per-jabu-ngcobo` | Chair of Protea Place | Oversight mode |

## Key ids by story

**The November levy month (one-case.md).** `LR-2026-11` (run), `ROLL-2026-11`, statement lines `ADM-2026-11-001..034`, payments `PAY-2026-11-01..09` (one-case P1-P9), month-end pack `P-2026-11`, age analysis `WORLD.ageAnalyses['2026-11-30']`, unallocated `UNR-2026-11-01` ("NOV LEVY", section 11) and `UNR-2026-11-02` ("MG81", section 18), meeting `TM-2026-11` with resolutions `TM-2026-11/1` to `/5`.

**Section 7 arrears.** `ownerAccounts['SEC-07']`, reminders `REM-2026-10-01` and `REM-2026-11-01`, final notice `FN-2026-011` (pay now R3,379.39; deliveries `DLV-2026-11-021/022`), case `ARR-2026-007`, decision `TM-2026-11/3`, offer `COM-2026-11-25`, arrangement `AOD-2026-001` (signed 4 Dec, instalment 1 paid 7 Dec), held CSOS application `CSOS-APP-2026-001`, contingent dispute `DSP-2026-001`.

**The geyser claim.** Incident `INC-2026-031`, work orders `WO-2026-018` (plumber) and `WO-2026-019` (ceiling), claim `CLM-2026-002` (insurer ref LB-26-4471), acceptance of loss on `TM-2026-11/2`, excess `ER-2026-031`, payments `PAY-2026-11-08` and `PAY-2026-12-06`, control account at zero on 15 Dec.

**December so far.** `LR-2026-12`, `P-2026-12` (in progress), `ageAnalyses['2026-12-17']` (sections 7, 12, 15 owe R6,273.03), `UNR-2026-12-01` (R2,030 from Menlyn Rentals, probably section 15), payments awaiting release `PAY-2026-12-09` (Volt), `PAY-2026-12-10` (City), `PAY-2026-12-11` (Fixit), round robin `TR-2026-12` (valuation, 2 of 3 signed).

**The year and the rules.** `AGM-2026` (quorum 0.4300; resolutions `AGM-2026-01..10`), `TR-2026-06` (levies), `TR-2026-07` (interest), `TR-2026-08` (delegations D1-D3), `SGM-2026-01` and rule change `RA-2026-01` (rule 15, at CSOS), consents `CON-2026-003..006`, conduct cases `CC-2026-001..003`, dispute `DSP-2026-002`, compliance year `obligations`, `CS2-2026`, `AUD-2026-27`, `TAX-2026-ITR14`.

**The building and the plan.** `MRRP-2026` and `MRRP-2027-DRAFT`, reserve tests `RT-2026-27` and `RT-2027-28-DRAFT`, fidelity `FID-2027-28-EST` (above cover), painting quotes `QT-2026-020-A/B/C` (B has an expired COIDA letter), repair demand `RD-2026-001`, improvements `IMP-2026-001` and `IMP-2026-002`, policy `POL-2026-27`, valuation `VAL-2027-01`.

**Hand-over and oversight.** `HO-2025-01` (from the agent), `HO-2026-01` (Johan to Anele), `HO-LIVE`; `WORLD.oversight` for Protea Place.

**Today (S03).** `WORLD.today.byPerson[<person id>]` and `WORLD.tasks` (`TASK-L-*`, `TASK-P-*`, `TASK-A-*`).

## Figures that must hold

| Figure | Value |
|---|---|
| PQs | 8 x 0.0350 + 12 x 0.0425 + 4 x 0.0525 = 1.0000 |
| Monthly levy roll from July | R47,760.00 (admin R40,000, reserve R7,200, CSOS R560) |
| November receipts | R46,580.00 |
| Owners owe at 30 Nov | R2,927.39 (section 7 R3,413.03; section 3 R4.36; section 22 credit R490.00) |
| Admin / reserve bank at 30 Nov | R38,295.00 / R165,480.00 |
| Final notice FN-2026-011 | R3,379.39 |
| Owners owe at 17 Dec | R6,273.03 |
| Admin / reserve bank at 17 Dec | R61,439.36 / R172,680.00 |
| Claim control account CLM-2026-002 | R0.00 |

## Checking and regenerating

```sh
node build-ledgers.mjs   # regenerates world-ledgers.js from the facts in the script
node check.mjs           # 64 checks; exits 1 on any failure
```

`check.mjs` loads all seven files as a browser would and asserts: PQs sum to 1.0000; every owner ledger rolls forward month by month (opening + charges - receipts + interest = closing) with running balances; the November figures above; both bank statements' running balances and monthly roll-forward; every levy receipt allocated once and equal to the ledger receipts; age analyses equal the ledgers; the back-dated adjustment, CSOS levy control and claim control account; AGM and SGM quorum and the special resolution test; month-end packs equal the ledgers; and that every id mentioned anywhere, in fields or text, resolves to a record.

Never edit `world-ledgers.js` by hand: change `build-ledgers.mjs` and rerun it.

## Decisions taken while building the world

The sample-world decisions (things the canonical case did not settle) are listed in `WORLD.meta.decisions` in `world-core.js`, so screens can show them. In short: the AGM was quorate and not adjourned; Mopanie stays self-managed and oversight uses Protea Place; Mr Naidoo signed the acknowledgement of debt on 4 Dec; the geyser claim settled on 15 Dec; final notice ids carry the month; the tax return is the ITR14; no CSOS levy on the July adjustment; no December trustee meeting; the year raises R0.20 less admin levy than budgeted through rounding; written resolutions need every trustee's signature; reminders go on the second business day.

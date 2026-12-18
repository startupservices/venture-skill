# One case, start to finish: a levy month at Mopanie Gardens (November 2026)

*Tally domain file 1 of 4 · written 2026-12-17*

> **SAMPLE DATA. READ THIS FIRST.** There are no partner records for Tally (see `data/MAP.md`). Mopanie Gardens is a **modelled scheme**. It, its units, its owners, its trustees, its bookkeeper, auditor, broker and contractors are **fictional**. Every rand amount that belongs to Mopanie Gardens is a **sample amount**, chosen to be plausible and to add up. It is not a statistic and must not be quoted as one. What is **not** sample is the law: every rule, rate ceiling, cap, threshold and period below comes from `data/law/law.md`, `data/law/obligations.csv`, `data/law/calendar.csv`, `data/money/money.md`, `data/money/figures.csv` or `data/property/*`, with its rule number. Where a source marks something `[CONFLICT]` or `[UNVERIFIED]`, so does this file.

**Why this case.** One levy month happens twelve times a year in every scheme, and it touches nearly every record a trustee keeps: the sections and their participation quotas, the owners' accounts, both bank accounts, the CSOS levy, the trustees' resolutions, the collection steps, a maintenance incident, an insurance claim, payment approvals, the reserve fund and the minutes. The public record says these are exactly the joins that fail (`docs/concept/research/how-they-live.md` §3.4, joins 1 to 4). If the model holds one month, it holds most of the year.

**How to read it.** Part 1 sets up the scheme. Part 2 walks the month day by day. Parts 3 to 9 take each thread (the levy run, the bank, the arrears, the claim, the payments, the reserve transfer, the month-end pack) with every document, entry, amount, date and person. Part 10 lists what must agree with what. Part 11 runs the same month going wrong and prices each failure against the real stories. Part 12 lists what is still uncertain.

---

## Part 1. The scheme (sample)

### 1.1 Mopanie Gardens at a glance

| Fact | Value | Basis |
|---|---|---|
| Name | Mopanie Gardens (fictional) | sample |
| Place | Lynnwood, Pretoria (City of Tshwane) | sample |
| Sections | 24 primary sections (residential), no utility sections, no exclusive use areas | sample. With no EUAs there is no STSMA s3(1)(c) EUA levy |
| Layout | Two-storey walk-up blocks. Section 14 (first floor) is directly above section 9 (ground floor) on the sectional plan | sample |
| Floor areas | Sections 1–8: 70 m² each; 9–20: 85 m² each; 21–24: 105 m² each. Total 2,000 m² | sample |
| Participation quotas (PQ) | 0.0350 / 0.0425 / 0.0525. Sum = 1.0000 | STA s32(1): floor area ÷ total floor area, 4 decimals. Taken from the registered plan, not calculated by Tally (law.md §5) |
| Financial year | 1 March to 28 February (FY2026/27 runs 1 Mar 2026 – 28 Feb 2027) | PMR 21(1) allows an older scheme to keep its year-end; calendar.csv is built on 28 Feb |
| AGM | Thursday 18 June 2026 (within four months of 28 Feb 2026, deadline 30 June) | PMR 17(1); PMR 26(4) |
| Management | Self-managed since 2025, when the trustees declined to renew the managing agent's agreement | PMR 28(8) (ordinary resolution to decline renewal); records handed over within 10 days, PMR 27(7) |
| Bookkeeper | Kgomotso Ledwaba (fictional), external, paid monthly. Captures the books; has view-only bank access; cannot release payments | sample. A paid bookkeeper may be a "managing agent" under Regs reg 1 (law.md §2, §7) `[UNVERIFIED whether a PPA Fidelity Fund Certificate is needed]` |
| Auditor | Jacaranda Audit Inc. (fictional), appointed at the 2026 AGM, independent of the bookkeeper | PMR 17(6)(j)(vi); PMR 26(5)(a) |
| Broker | Lynnwood Insurance Brokers (fictional) | sample |
| Bank accounts | (1) **Admin account**: interest-bearing current account in the name of "Body Corporate of Mopanie Gardens". (2) **Reserve account**: interest-bearing call account in the same name | PMR 21(4) (interest-bearing, in the body corporate's name); PMR 26(1)(b) (separate bank accounts per fund) |
| Bank mandate | Every payment from either account is loaded by one trustee and released by a second (dual authorisation) | practice (money.md §6.2, Bauer 2011); CSOS media statement 11 May 2023 ("authorise all payments themselves") |
| CSOS registration | Registered; number on file (format YEAR/PROVINCE/6 digits) | CSOS Regs reg 18(3); PD 2025 cl 1.4 |

### 1.2 The people (all fictional)

| Role | Person | Section | Notes |
|---|---|---|---|
| Trustee and chairperson | Lerato Mokoena | 21 | Elected chair at the first trustee meeting after the AGM (PMR 12) |
| Trustee, finance ("treasurer") | Pieter van Wyk | 5 | Runs the levy roll, matching, reminders and final notices under delegation D3 |
| Trustee, maintenance | Anele Dube | 16 | Holds emergency authority D2 |
| Bookkeeper | Kgomotso Ledwaba | — | Not a trustee; not a signatory |
| Owner, section 3 | Ms N. Khumalo | 3 | Pays part of November late |
| Owner, section 7 | Mr S. Naidoo | 7 | Lets the unit. Tenant: Ms P. Mahlangu. Owner's service address is an email address he elected in writing (PMR 4(5)) |
| Owner, section 9 | Mr J. Molefe | 9 | His ceiling is damaged from above |
| Owner, section 11 | Mr T. Nkosi | 11 | Pays with the wrong reference |
| Owner, section 14 | Ms R. Botha | 14 | Her geyser bursts |
| Owner, section 18 | Mr D. Smit | 18 | Pays with a mistyped reference |
| Owner, section 22 | Dr A. Reddy | 22 | Overpays |

Three trustees: the trustee quorum is 50% by number but not less than two, so **two** (PMR 13(1)). The chair has a casting vote because there are more than two trustees (PMR 14). More than four members own primary sections, so the AGM decided the number of trustees (PMR 5(3); PMR 17(6)(j)(vii)).

### 1.3 Resolutions in force on 1 November 2026 (sample register)

| No. | Date | Body | What it says | Rule it rests on |
|---|---|---|---|---|
| AGM-2026-04 | 18 Jun 2026 | General meeting, ordinary resolution | Approves the FY2026/27 admin fund budget (R483,600 expenditure) and reserve fund budget (R86,400 contribution) | PMR 17(6)(j)(iv); PMR 26(1)(e); PMR 20(1) |
| AGM-2026-05 | 18 Jun 2026 | General meeting | Approves the maintenance, repair and replacement plan (MRRP) 2026–2036 | PMR 22(1), (3) |
| AGM-2026-06 | 18 Jun 2026 | General meeting | Approves the insurance replacement value schedule; public liability R10 million; fidelity cover R250,000 | PMR 17(6)(j)(ii)–(iii); PMR 23(4), (6), (7); CSOS Regs reg 15 |
| TR-2026-06 | 25 Jun 2026 | Trustees, written | Raises the FY2026/27 contributions per the approved budget, by PQ, monthly in advance; back-dated adjustment for March–June charged 1 July 2026 | STSMA s3(1)(e)–(f), s3(2) (liability accrues from the trustees' resolution) |
| TR-2026-07 | 25 Jun 2026 | Trustees, written | Interest on overdue amounts at **1.5% per month**, compounded monthly in arrear; collection policy (below) | PMR 21(3)(c) (written trustee resolution; not above the NCA maximum). 1.5% is below the 2%-a-month ceiling read from CSOS PD 2025 and NCR reg 42 (figures.csv F013, F014) `[CONFLICT on which NCA class applies; law.md §3 PMR 21]` |
| TR-2026-08 | 25 Jun 2026 | Trustees, written | Delegations D1–D3 with spending caps; standing trustee meetings on the last Thursday of each month | PMR 21(3)(g) (delegation in writing with a maximum amount); PMR 11(2) (standing dates) |

**The levy notice.** On Friday 26 June 2026, eight days after the AGM, every owner was sent the PMR 25(1) notice: what they must pay, that they must pay it, the due date ("in advance on the 1st of each month; where the 1st is not a business day, on the next business day"), the interest rate of 1.5% a month, and the dispute route (internal dispute to the trustees first, then CSOS, CSOS Act s38, s40). Deadline was 2 July (14 days after 18 June). The STSMA s3(5) levy certificate for each owner went with it.

**Delegations (TR-2026-08), sample.**

| Code | Holder | Power | Cap |
|---|---|---|---|
| D1 | Any trustee | Load a payment for a budgeted admin line or an insurer-approved claim cost. Release needs a **second trustee** | R15,000 per payment. Above that, or unbudgeted, needs a trustee resolution. **Reserve payments are never delegated**: they need a trustee resolution under PMR 24(5) |
| D2 | Maintenance trustee | Order emergency make-safe work without prior approval | R5,000 per incident; report at the next trustee meeting |
| D3 | Finance trustee | Send reminders and PMR 25(2) final notices under the collection policy | No spend. Any recovery action (attorney, CSOS application) needs a trustee resolution |

**Collection policy (TR-2026-07), sample.** (1) Reminder on the second business day after the due date. (2) PMR 25(2) final notice on the 10th of the month to every account that is overdue for a second instalment, or overdue for more than 30 days. (3) If unpaid 14 days after the final notice: trustees decide, by minuted resolution, on an acknowledgement of debt and payment arrangement, or a CSOS application under CSOS Act s39(1)(e), or an attorney. (4) Payments are allocated to interest first, then legal costs, then the oldest unpaid levy (money.md §4.1 says this order is a scheme choice; the common-law default is `[UNVERIFIED]`). (5) Applied the same way to every owner. Part 11 and `model.md` show why step (2) is weaker than it looks.

### 1.4 The budget behind the levy (sample amounts, real structure)

The line items and their funds come from `data/money/sample-budget-structure.csv`. The only published amounts in that file belong to a large R4.11m scheme with lifts and staff, so **none of them is used**. Mopanie's amounts are sample figures for a 24-unit walk-up with no staff, no lift and no managing agent. The published example's proportions are used only as a sense check: there, insurance is 5.6% and the reserve provision 22.4% of admin levies (figures.csv F075, F077).

**Admin fund budget FY2026/27 (sample).**

| Line (structure from sample-budget-structure.csv) | Fund | Annual R | Monthly R |
|---|---|---:|---:|
| Insurance premium: buildings, public liability (min R10m, PMR 23(6)), fidelity | admin | 120,000 | 10,000 |
| Electricity – common areas | admin | 36,000 | 3,000 |
| Water – common | admin | 24,000 | 2,000 |
| Refuse removal | admin | 12,000 | 1,000 |
| Security (armed response, gate) | admin | 60,000 | 5,000 |
| Garden services | admin | 54,000 | 4,500 |
| Cleaning services | admin | 42,000 | 3,500 |
| Pest control | admin | 4,800 | periodic |
| Repairs & maintenance – general | admin | 24,000 | as incurred |
| Repairs & maintenance – plumbing | admin | 12,000 | as incurred |
| Repairs & maintenance – electrical | admin | 9,000 | as incurred |
| Repairs & maintenance – security/gates | admin | 9,000 | as incurred |
| Repairs & maintenance – fire equipment | admin | 3,000 | annual |
| Audit fee (PMR 26(4)–(5)) | admin | 18,000 | annual |
| Accounting / bookkeeping fee | admin | 30,000 | 2,500 |
| Income tax return fee (ITR14; IN64 para 12.1) | admin | 1,500 | annual |
| Bank charges | admin | 4,800 | 400 |
| Legal and collection costs (recoverable only as PMR 25(4) allows) | admin | 6,000 | as incurred |
| Printing, stationery, postage, meetings | admin | 3,000 | as incurred |
| Consumables | admin | 2,400 | as incurred |
| Sundry / contingency | admin | 8,100 | as incurred |
| **Total admin expenditure** | | **483,600** | |
| Less: interest received on the admin account (PMR 24(3): all income other than reserve items goes to admin) | admin | (3,600) | |
| **Admin levy to be raised by PQ** | | **480,000** | **40,000** |

Repairs and maintenance of common property in the admin budget total **R57,000** (the figure Reg 2(c) would use).

**The reserve contribution: two tests, take the higher (money.md §5.1; law.md §2 Reg 2; PMR 22(2)).**

*Test 1: the Reg 2 floor.* Reserve balance at 28 Feb 2026 = R96,000 (sample). Total admin fund contributions for FY2025/26 = R452,000 (sample). Ratio = 96,000 ÷ 452,000 = **21.2%**, which is below 25%, so Reg 2(a) applies: the budgeted reserve contribution must be at least 15% of the total budgeted admin contribution = 15% × R480,000 = **R72,000**. (Had the ratio been exactly 25%, Reg 2 would not say which tier applies `[DRAFTING GAP]`; Tally applies (a).)

*Test 2: the plan.* PMR 22(2): for each major capital item, (estimated cost − past contribution) ÷ expected life, where "expected life" is the years until the cost will be incurred (law.md §3 PMR 22). The MRRP approved on 18 June 2026 (sample):

| MRRP item (major capital item, PMR 2) | Estimated cost R | Past contribution R (held in reserve, 28 Feb 2026) | Years until cost | Annual contribution R |
|---|---:|---:|---:|---:|
| Exterior painting and waterproofing | 420,000 | 60,000 | 6 | 60,000 |
| Gate motor, access control and security systems | 36,000 | 12,000 | 3 | 8,000 |
| Roofs, gutters and downpipes | 96,000 | 24,000 | 8 | 9,000 |
| Paving and driveways | 47,000 | 0 | 5 | 9,400 |
| **Total** | 599,000 | **96,000** | | **86,400** |

The past contributions add up to the reserve balance of R96,000, so the reserve fund is fully allocated to plan items, as the PMR 26(1)(c)(iv) per-item disclosure needs.

*Result.* R86,400 (plan) is higher than R72,000 (floor), so the reserve budget is **R86,400 a year = R7,200 a month**. Reserve levy as a share of admin levy: 86,400 ÷ 480,000 = 18%.

**The CSOS levy per section.** Reg 11(3)(a) of the CSOS Regs (and Levy Regs): the lesser of R40.00, or 2% of the amount by which the monthly levy exceeds R500.00. CSOS reads the base as the **admin levy only**, excluding the reserve portion, special levies and EUA levies (PD 2025 cl 11.24, 11.26; figures.csv F037–F040) `[CONFLICT: the regulation text does not split the funds; Tally follows CSOS and keeps the rule configurable]`.

| Section size | Admin levy | 2% × (admin − 500) | CSOS levy (cap R40) | Reserve levy | Total monthly charge |
|---|---:|---:|---:|---:|---:|
| 70 m² (PQ 0.0350) | 1,400.00 | 18.00 | 18.00 | 252.00 | **1,670.00** |
| 85 m² (PQ 0.0425) | 1,700.00 | 24.00 | 24.00 | 306.00 | **2,030.00** |
| 105 m² (PQ 0.0525) | 2,100.00 | 32.00 | 32.00 | 378.00 | **2,510.00** |

Monthly totals: admin 8 × 1,400 + 12 × 1,700 + 4 × 2,100 = **R40,000**; reserve 8 × 252 + 12 × 306 + 4 × 378 = **R7,200**; CSOS 8 × 18 + 12 × 24 + 4 × 32 = **R560**. **Levy roll total R47,760.** Because the PQs are exact to four decimals and the totals are round, there is no rounding cent to allocate this year (money.md §3.1 warns that usually there is).

**Fidelity cover check.** CSOS Regs reg 15(3) minimum = reserves at the end of the last financial year (R96,000) + 25% of the current operational budget (25% × R483,600 = R120,900) = **R216,900**. Cover approved: R250,000 (sample). Passes.

### 1.5 Balances at the start of the month (sample)

| Item | 1 Nov 2026 |
|---|---:|
| Admin account (bank) | R42,315.00 |
| Reserve account (bank) | R157,500.00 = R96,000 (28 Feb) + R57,600 transferred Mar–Oct (eight months at R7,200, including the July back-dated adjustment) + R3,900 interest Mar–Oct |
| Owners' accounts: total owed | R1,694.24, all of it section 7 (October levy R1,670.00 + October interest R24.24) |
| CSOS levy control | Q3 of CSOS's year (Oct–Dec) paid in advance on Thu 29 Oct 2026: 3 × R560 = R1,680. October's charge recovered R560. Still to recover from owners: **R1,120** |
| Reserve spend so far this year | R0 |
| Open insurance claims | none |

---

## Part 2. The month, day by day

| Date (2026) | Day | What happens | Who | Document or entry | Thread |
|---|---|---|---|---|---|
| 1 Nov | Sun | Levy run LR-2026-11 raises 24 charges of admin + reserve + CSOS levy | System on TR-2026-06; checked by Pieter van Wyk | Levy roll; 24 levy charges; CSOS levy control entry | 3 |
| 2 Nov | Mon | Due date (1 Nov is a Sunday, so the notice's next-business-day wording applies). 23 credits land in the admin account. Insurance premium debit order R10,000 | Owners; insurer | Bank statement lines | 4, 7 |
| 3 Nov | Tue | Statement imported. 21 credits matched by reference; 2 not matched (sections 11 and 18). Section 3 flagged as a part payment, section 22 as an overpayment | Pieter van Wyk; Kgomotso Ledwaba | Receipt allocations; unallocated list | 4 |
| 3 Nov | Tue | Section 18's credit (reference "MG81") matched on the suggestion: no section 81 exists, amount and payer match six months' history | Pieter van Wyk | Allocation, value date 2 Nov | 4 |
| 4 Nov | Wed | Reminders (policy step 1) to section 3 (R670 short) and section 7 (two instalments) | Pieter van Wyk under D3 | Reminder emails, logged | 5 |
| 5 Nov | Thu | Section 11 identified after an email to Mr Nkosi: the "NOV LEVY" credit is his. Allocated with value date 2 Nov | Pieter van Wyk | Allocation; note on the owner's record | 4 |
| 5 Nov | Thu | Monthly contract payments loaded and released: garden R4,500, cleaning R3,500, security R5,000, bookkeeper R2,500 | Loaded by Pieter van Wyk, released by Lerato Mokoena | Four payment approvals under D1 | 7 |
| 10 Nov | Tue | Reserve transfer R7,200 admin → reserve, loaded and released | Pieter van Wyk, Lerato Mokoena | Inter-account transfer; fund entries | 8 |
| 10 Nov | Tue | PMR 25(2) final notice to Mr Naidoo (section 7): R3,340.00 levies + R39.39 interest to date = R3,379.39 due immediately; R1.68 a day from 11 Nov; recovery action if unpaid within 14 days | Pieter van Wyk under D3 | Final notice FN-2026-011 | 5 |
| 12 Nov | Thu 06:40 | Section 14's geyser bursts in the roof space. Water through section 14's floor into section 9's ceiling | Ms Botha (owner 14) | — | 6 |
| 12 Nov | Thu 06:50 | Ms Botha switches off the geyser isolator and closes the water, takes photos | Ms Botha | Photos | 6 |
| 12 Nov | Thu 07:05 | Incident reported to the maintenance trustee | Ms Botha → Anele Dube | Incident INC-2026-031 (origin: section 14; affected: section 9) | 6 |
| 12 Nov | Thu | Policy schedule checked: geyser and resultant water damage covered; excess R2,000 per geyser event (sample schedule); broker hotline. Claim lodged with the broker the same day | Anele Dube | Claim notification form; broker claim ref LB-26-4471 (fictional) | 6 |
| 13 Nov | Fri | Insurer's preferred plumber (Bulwer Plumbing, fictional) replaces the 150-litre geyser to SANS 10254, issues a new plumbing Certificate of Compliance, reports the cause as a burst inner tank | Plumber | Plumber's report; CoC; installation photos; invoice R11,800 to the body corporate | 6 |
| 16 Nov | Mon | Ceiling contractor (Moot Ceilings, fictional) quotes for section 9's ceiling: R6,400 | Anele Dube, Mr Molefe | Quote | 6 |
| 16 Nov | Mon | Ms Khumalo (section 3) pays the R670 balance | Owner 3 | Bank credit | 4, 5 |
| 17 Nov | Tue | Assessor inspects; checks SANS 10254 compliance and the 2019 CoC on file for the old installation | Insurer's assessor | Assessor's report | 6 |
| 19 Nov | Thu | Notice and agenda for the 26 Nov trustee meeting (standing date, so delivery of the agenda is enough; PMR 11(1)–(2)) | Lerato Mokoena | Agenda | 9 |
| 20 Nov | Fri | City of Tshwane common-area account R6,000 (electricity R3,000, water R2,000, refuse R1,000) loaded and released | Pieter van Wyk, Anele Dube | Payment approval under D1 | 7 |
| 24 Nov | Tue | Day 14 after the final notice. Section 7 still unpaid | — | Arrears step: final notice expired | 5 |
| 25 Nov | Wed | Insurer approves: R18,200 (geyser R11,800 + ceiling R6,400) less R2,000 excess = R16,200, payable on receipt of the signed acceptance of loss (AOL) and invoices | Insurer → broker | Approval letter | 6 |
| 26 Nov | Thu | Trustee meeting (all three present; quorum two). Five resolutions (Part 9). AOL signed by two trustees and sent with the plumber's invoice, CoC and ceiling quote. Written request to Ms Botha for the R2,000 excess, proof within 7 days | Trustees | Minutes TM-2026-11; signed AOL; excess request ER-2026-031 | 6, 9 |
| 27 Nov | Fri | Plumber paid R11,800 | Pieter van Wyk, Anele Dube | Payment approval under D1 | 6, 7 |
| 30 Nov | Mon | Interest posted (sections 3 and 7). Bank interest credited: admin R300, reserve R780. Bank charges R400. Month closed | System; Pieter van Wyk | Interest entries; bank lines | 5, 9 |
| 1 Dec | Tue | Month-end pack issued to the three trustees | Pieter van Wyk | Pack P-2026-11 | 9 |
| 3 Dec | Thu | Minutes of 26 Nov distributed (7-day limit, PMR 9(e)). Ms Botha's 7-day proof deadline. Ceiling repair booked | Lerato Mokoena; Ms Botha; contractor | Minutes; proof of excess payment | 6, 9 |

---

## Part 3. Thread (a): the levy run on the 1st

**Trigger.** Sunday 1 November 2026. The trustees' resolution TR-2026-06 (25 June 2026) raised the FY2026/27 contributions "monthly in advance". Under STSMA s3(2), liability accrues from that resolution; the levy run only posts the month's instalment of a liability that already exists. The run must point to the resolution and to the approved budget, or it has no legal basis (money.md §2.2: "Each levy run must point to its trustee resolution").

**What the run does.** For each of the 24 sections it posts three charges, tagged by type because the type decides where the money goes and how it is treated:

| Charge type | Goes to | Tagged because |
|---|---|---|
| Admin levy = PQ × R40,000 | Admin fund | It is the CSOS levy base (PD 2025 cl 11.24); levy income exempt from income tax (ITA s10(1)(e)(i), IN64) |
| Reserve levy = PQ × R7,200 | Reserve fund (PMR 24(3)(a)) | Must reach the reserve bank account (PMR 26(1)(b)); excluded from the CSOS base |
| CSOS levy = min(R40, 2% × (admin − R500)) | CSOS levy control (a liability, not income) | Collected monthly, paid quarterly (Levy Regs reg 2(1); CSOS Regs reg 11(1)) |

**The levy roll, November 2026 (sample).** Opening balance is the owner's account at 1 November; receipts and interest are the month's (Parts 4 and 5). Amounts in rand.

| Unit | m² | PQ | Admin levy | Reserve levy | CSOS levy | Raised 1 Nov | Opening 1 Nov | Receipts | Interest 30 Nov | Closing 30 Nov |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 70 | 0.0350 | 1 400.00 | 252.00 | 18.00 | 1 670.00 | 0.00 | 1 670.00 | 0.00 | 0.00 |
| 2 | 70 | 0.0350 | 1 400.00 | 252.00 | 18.00 | 1 670.00 | 0.00 | 1 670.00 | 0.00 | 0.00 |
| 3 | 70 | 0.0350 | 1 400.00 | 252.00 | 18.00 | 1 670.00 | 0.00 | 1 670.00 | 4.36 | 4.36 |
| 4 | 70 | 0.0350 | 1 400.00 | 252.00 | 18.00 | 1 670.00 | 0.00 | 1 670.00 | 0.00 | 0.00 |
| 5 | 70 | 0.0350 | 1 400.00 | 252.00 | 18.00 | 1 670.00 | 0.00 | 1 670.00 | 0.00 | 0.00 |
| 6 | 70 | 0.0350 | 1 400.00 | 252.00 | 18.00 | 1 670.00 | 0.00 | 1 670.00 | 0.00 | 0.00 |
| 7 | 70 | 0.0350 | 1 400.00 | 252.00 | 18.00 | 1 670.00 | 1 694.24 | 0.00 | 48.79 | 3 413.03 |
| 8 | 70 | 0.0350 | 1 400.00 | 252.00 | 18.00 | 1 670.00 | 0.00 | 1 670.00 | 0.00 | 0.00 |
| 9 | 85 | 0.0425 | 1 700.00 | 306.00 | 24.00 | 2 030.00 | 0.00 | 2 030.00 | 0.00 | 0.00 |
| 10 | 85 | 0.0425 | 1 700.00 | 306.00 | 24.00 | 2 030.00 | 0.00 | 2 030.00 | 0.00 | 0.00 |
| 11 | 85 | 0.0425 | 1 700.00 | 306.00 | 24.00 | 2 030.00 | 0.00 | 2 030.00 | 0.00 | 0.00 |
| 12 | 85 | 0.0425 | 1 700.00 | 306.00 | 24.00 | 2 030.00 | 0.00 | 2 030.00 | 0.00 | 0.00 |
| 13 | 85 | 0.0425 | 1 700.00 | 306.00 | 24.00 | 2 030.00 | 0.00 | 2 030.00 | 0.00 | 0.00 |
| 14 | 85 | 0.0425 | 1 700.00 | 306.00 | 24.00 | 2 030.00 | 0.00 | 2 030.00 | 0.00 | 0.00 |
| 15 | 85 | 0.0425 | 1 700.00 | 306.00 | 24.00 | 2 030.00 | 0.00 | 2 030.00 | 0.00 | 0.00 |
| 16 | 85 | 0.0425 | 1 700.00 | 306.00 | 24.00 | 2 030.00 | 0.00 | 2 030.00 | 0.00 | 0.00 |
| 17 | 85 | 0.0425 | 1 700.00 | 306.00 | 24.00 | 2 030.00 | 0.00 | 2 030.00 | 0.00 | 0.00 |
| 18 | 85 | 0.0425 | 1 700.00 | 306.00 | 24.00 | 2 030.00 | 0.00 | 2 030.00 | 0.00 | 0.00 |
| 19 | 85 | 0.0425 | 1 700.00 | 306.00 | 24.00 | 2 030.00 | 0.00 | 2 030.00 | 0.00 | 0.00 |
| 20 | 85 | 0.0425 | 1 700.00 | 306.00 | 24.00 | 2 030.00 | 0.00 | 2 030.00 | 0.00 | 0.00 |
| 21 | 105 | 0.0525 | 2 100.00 | 378.00 | 32.00 | 2 510.00 | 0.00 | 2 510.00 | 0.00 | 0.00 |
| 22 | 105 | 0.0525 | 2 100.00 | 378.00 | 32.00 | 2 510.00 | 0.00 | 3 000.00 | 0.00 | -490.00 |
| 23 | 105 | 0.0525 | 2 100.00 | 378.00 | 32.00 | 2 510.00 | 0.00 | 2 510.00 | 0.00 | 0.00 |
| 24 | 105 | 0.0525 | 2 100.00 | 378.00 | 32.00 | 2 510.00 | 0.00 | 2 510.00 | 0.00 | 0.00 |
| **Total** | **2000** | **1.0000** | **40 000.00** | **7 200.00** | **560.00** | **47 760.00** | **1 694.24** | **46 580.00** | **53.15** | **2 927.39** |

A negative closing balance is a credit held for the owner (section 22).

**Checks the run must pass before it posts.**

1. Sum of PQs = 1.0000 (STA s32; PMR 27(2)(c) list of sections with PQ).
2. Admin total R40,000.00 = approved admin levy R480,000 ÷ 12 (AGM-2026-04; STSMA s3(1)(e)–(f)).
3. Reserve total R7,200.00 = approved reserve budget R86,400 ÷ 12, and R86,400 ≥ the higher of Reg 2 (R72,000) and PMR 22(2) (R86,400).
4. CSOS total R560.00 = Σ min(R40, 2% × (admin_i − R500)).
5. Raised total R47,760.00 = 40,000 + 7,200 + 560 = Σ of the 24 units.
6. Every section has exactly one registered owner on the run date (PMR 27(2)(c)); no transfer is pending (a new owner would be liable pro rata from transfer, STSMA s3(2)).
7. No charge type other than a contribution or charge under the Act or rules is posted (PMR 25(5)).

**CSOS levy control after the run.** R1,120 still to recover − R560 charged in November = **R560** still to recover (December's charge will clear it). The next CSOS payment, Q4 of CSOS's year (Jan–Mar 2027), is due by 30 January 2027 under PD 2025 cl 11.40 (figures.csv F048 notes the CSOS FAQ says the 7th of the month after the quarter `[CONFLICT]`). 30 January 2027 is a Saturday, so the pack schedules payment for Friday 29 January.

---

## Part 4. Thread (b): the bank statement and the matching

**The documents.** The admin account statement for 1–30 November (imported daily as a CSV; the bookkeeper also downloads the PDF for the audit file) and the reserve account statement. All levies are paid into the admin account; the owner pays one amount and the reserve share moves later (Part 8).

**Credits on the admin account, November 2026 (sample).** References follow the scheme's convention "MG" + two-digit section number.

| # | Value date | Bank reference | Payer on statement | Amount R | Matched to | How | Note |
|---|---|---|---|---:|---|---|---|
| 1–19 | 2 Nov | MG01, MG02, MG04, MG05, MG06, MG08 | various | 6 × 1,670.00 = 10,020.00 | Sections 1, 2, 4, 5, 6, 8 | Reference + exact amount | clean |
| | 2 Nov | MG09, MG10, MG12, MG13, MG14, MG15, MG16, MG17, MG19, MG20 | various | 10 × 2,030.00 = 20,300.00 | Sections 9, 10, 12–17, 19, 20 | Reference + exact amount | clean |
| | 2 Nov | MG21, MG23, MG24 | various | 3 × 2,510.00 = 7,530.00 | Sections 21, 23, 24 | Reference + exact amount | clean |
| 20 | 2 Nov | MG03 | N KHUMALO | 1,000.00 | Section 3 | Reference | **part payment**: R670.00 short |
| 21 | 2 Nov | MG22 | A REDDY | 3,000.00 | Section 22 | Reference | **overpayment**: R490.00 more than the charge; held as a credit |
| 22 | 2 Nov | MG81 | D SMIT | 2,030.00 | Section 18 (on 3 Nov) | Suggested: no section 81; amount = an 85 m² charge; payer name and amount match the last six months of section 18 | **wrong reference** (digits transposed) |
| 23 | 2 Nov | NOV LEVY | T NKOSI | 2,030.00 | Section 11 (on 5 Nov) | Amount fits twelve sections, so no safe suggestion. Payer name matches the owner register; confirmed by email with Mr Nkosi | **wrong reference** |
| 24 | 16 Nov | MG03 | N KHUMALO | 670.00 | Section 3 | Reference + outstanding amount | clears the short payment |
| 25 | 30 Nov | INTEREST | bank | 300.00 | Admin fund income: interest received | Bank line type | not a levy receipt |
| | | | **Total credits** | **46,880.00** | | | |

Levy receipts = 10,020 + 20,300 + 7,530 + 1,000 + 3,000 + 2,030 + 2,030 + 670 = **R46,580.00**. Bank interest R300.00. 46,580 + 300 = 46,880. **Every credit is allocated; nothing is left unallocated at month-end.**

**Rules that govern the matching.**

- **Value date, not match date.** Sections 11 and 18 paid on 2 November, the due date. Their money was matched on 5 and 3 November because of their own wrong references, but they were not late, so the allocation carries the **value date of 2 November** and no interest or reminder is triggered. Interest may only be charged on an "overdue amount" (PMR 21(3)(c)); money in the scheme's account on the due date is not overdue.
- **Unmatched is not unpaid.** Until a credit is matched it sits in an "unallocated receipts" list on the admin account, visible to every trustee. Reminders run only after the list is cleared or each unallocated item has been reviewed, so no reminder goes to someone whose money is sitting there.
- **Part payments** are allocated by the collection policy order (interest, then legal costs, then the oldest levy). Section 3 had no older debt, so R1,000 went against the November charge.
- **Overpayments** stay on the owner's account as a credit and are used against the next charge. The rules do not say how to refund an overpayment. PMR 21(2)(b) bars refunding a contribution "that was lawfully levied and paid", and an overpayment was never levied, but no source in the data says how schemes handle it. Tally holds the credit and lets the trustees decide on a refund by resolution `[practice not found in data]`.
- **Every owner's account is individual** (PMR 26(1)(a)(iii)) and every credit and debit must be explainable line by line, because the owner may ask for "a full and detailed account of all amounts debited and credited" (PMR 25(7)), and an adjudicator will (Monte Carlo, CSOS 6733/KZN/22).

**What must agree after matching.**

| Check | Figure A | Figure B | Agrees |
|---|---|---|---|
| Levy receipts on the levy roll = levy credits on the admin bank statement | R46,580.00 (levy roll "Receipts" column) | R46,880.00 − R300.00 bank interest = R46,580.00 | yes |
| Count of credits | 24 levy credits (23 on 2 Nov + 1 on 16 Nov) | 24 receipt allocations | yes |
| Unallocated receipts at 30 Nov | R0.00 | — | yes |

---

## Part 5. Thread (c): section 7's arrears, the interest and the final notice

### 5.1 How section 7 got here

Mr Naidoo lets section 7 to Ms Mahlangu. He did not pay the October levy (R1,670.00, due Thursday 1 October). Under the policy he was sent a reminder on 5 October and a phone message on 12 October (both logged). No final notice went in October, because the policy (TR-2026-07 step 2) waits for a second instalment or 30 days. He has not paid November either.

### 5.2 Interest, by the resolution

The rule: interest only on the authority of a **written trustee resolution**, at a rate no higher than the NCA maximum, **compounded monthly in arrear** (PMR 21(3)(c)). The rate must also be **stated in the levy notice** (PMR 25(1)(c)). Mopanie has both: TR-2026-07 (1.5% a month) and the notice of 26 June 2026.

How Tally applies it (a scheme convention recorded in TR-2026-07; the PMR does not prescribe the day count): interest accrues for each day an amount is still unpaid at the end of the day, from the day after the due date, at 1.5% ÷ the number of days in that month; the month's accrual is rounded to the cent and **posted on the last day of the month**, after which it is itself part of the overdue balance (that is the monthly compounding).

| Period | Overdue amount | Days | Calculation | Interest R |
|---|---|---:|---|---:|
| October (levy due 1 Oct) | 1,670.00 | 30 (2–31 Oct) | 1,670.00 × 1.5% × 30/31 | 24.24 (posted 31 Oct) |
| November, on the October balance | 1,694.24 | 30 (1–30 Nov) | 1,694.24 × 1.5% × 30/30 | 25.41 |
| November, on the November levy (due 2 Nov) | 1,670.00 | 28 (3–30 Nov) | 1,670.00 × 1.5% × 28/30 | 23.38 |
| **November total** (rounded once, on the unrounded sum 25.4136 + 23.3800 = 48.7936) | | | | **48.79** (posted 30 Nov) |

In-duplum check: interest to date R73.03 against capital R3,340.00; far below the cap where interest may not exceed the capital (money.md §4.2, *Nautica v Mispha* [2021] ZAWCHC 259).

### 5.3 Section 7's statement for November

| Date | Entry | Debit R | Credit R | Balance R |
|---|---|---:|---:|---:|
| 1 Nov | Opening balance (October levy 1,670.00 + October interest 24.24) | | | 1,694.24 |
| 1 Nov | Admin levy November (TR-2026-06) | 1,400.00 | | 3,094.24 |
| 1 Nov | Reserve levy November (TR-2026-06) | 252.00 | | 3,346.24 |
| 1 Nov | CSOS levy November (CSOS Regs reg 11(3)(a)) | 18.00 | | 3,364.24 |
| 30 Nov | Interest at 1.5% per month (TR-2026-07) | 48.79 | | **3,413.03** |

Opening + charges − receipts + interest = 1,694.24 + 1,670.00 − 0.00 + 48.79 = **3,413.03**.

### 5.4 The PMR 25(2) final notice (FN-2026-011)

Sent Tuesday 10 November 2026 by email to Mr Naidoo's elected service address (PMR 4(5)) and, as a belt-and-braces practice, by hand to the section (his service address before the election). **Not** sent to the tenant: the debt is the owner's, and the tenant's service address is the section only for occupier matters (PMR 4(6)).

The notice must say three things (PMR 25(2)):

| PMR 25(2) requires | FN-2026-011 says | How the figure is built |
|---|---|---|
| (a) pay the overdue contributions and interest **immediately** | "Pay R3,379.39 immediately" | Levies R3,340.00 (Oct R1,670 + Nov R1,670) + interest R39.39 |
| (b)(i) the interest payable at the date of the notice | "Interest to 10 November 2026: R39.39" | Posted 31 Oct R24.24 + accrued 1–10 Nov: 1,694.24 × 0.05% × 10 = 8.47, plus 1,670.00 × 0.05% × 8 (3–10 Nov) = 6.68; total accrued 15.15 |
| (b)(ii) the interest that will accrue **daily** until payment | "R1.68 a day from 11 November 2026 (the daily figure is 1.5% divided by the days in the month, so it changes each month)" | 3,364.24 × 1.5% ÷ 30 = 1.6821 |
| (c) action to recover the debt if not paid **within 14 days** after the date the notice is given | "If you have not paid in full by Tuesday 24 November 2026, the body corporate intends to take action to recover the debt, including an application to the Community Schemes Ombud Service" | 10 Nov + 14 days = 24 Nov |

It also names the interest resolution (TR-2026-07, 25 June 2026) and repeats the dispute route from the levy notice. Check: the notice's own figures foot to the month-end posting: accrued 1–10 Nov R15.15 + 20 days × R1.6821 (11–30 Nov) = R33.64 → R48.79, the interest posted on 30 November.

### 5.5 Section 3: a late part, cleared

Ms Khumalo paid R1,000 of R1,670 on the due date. A reminder went on 4 November (R670 overdue). She paid R670 on 16 November. Interest: R670 × 1.5% × 13/30 (3–15 November) = **R4.36**, posted 30 November. No final notice went: under TR-2026-07 she was neither a second instalment nor 30 days behind. Her closing balance of R4.36 appears as current in the age analysis and will be collected with December's levy. It is not waived, because the policy is applied the same way to every owner.

### 5.6 The arrears age analysis at 30 November 2026

PMR 26(1)(c)(i) requires the annual statements to show amounts owed "by member and by period owed"; Tally keeps it monthly so it is never built from scratch.

| Section | Owner (fictional) | Current R | 30 days R | 60 days R | 90 days R | 120+ days R | Total R | Of which interest R | Status |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| 7 | Mr S. Naidoo | 1,718.79 | 1,694.24 | 0.00 | 0.00 | 0.00 | 3,413.03 | 73.03 | Final notice expired 24 Nov; recovery authorised (Part 9) |
| 3 | Ms N. Khumalo | 4.36 | 0.00 | 0.00 | 0.00 | 0.00 | 4.36 | 4.36 | Interest only |
| 22 | Dr A. Reddy | -490.00 | 0.00 | 0.00 | 0.00 | 0.00 | -490.00 | 0.00 | Credit |
| **Total** | | **1,233.15** | **1,694.24** | **0.00** | **0.00** | **0.00** | **2,927.39** | **77.39** | |

Current for section 7 = November levy R1,670.00 + November interest R48.79. Thirty days = October levy R1,670.00 + October interest R24.24. The total R2,927.39 equals the levy roll's closing total. The arrears are shown to **trustees only**; owners see their own account (money.md §4.4: the body corporate "cannot publicly shame or disclose the names of those in arrears", TPN 2024).

Section 7 is in arrears, but **he keeps his vote** on every resolution: only an unpaid court or adjudicator judgment or order removes the vote on ordinary resolutions, and never on special or unanimous ones (PMR 20(2)(a)). The same is true for any trustee in arrears without such an order (PMR 6(4)).

---

## Part 6. Thread (d): the geyser in section 14 and the ceiling of section 9

### 6.1 Who is responsible for what

| Thing | Whose to maintain | Who insures | Rule |
|---|---|---|---|
| The geyser serving section 14 (in the roof space) | Owner of section 14 must "maintain, repair and replace" it | The body corporate's building policy | PMR 31(1). It serves only section 14, so it is hers even though it sits on common property (IHFM 2012, maintenance-insurance-meetings.md §1.2) |
| Section 9's ceiling (inside the section) | Owner of section 9 | The body corporate's building policy covers resultant water damage if there was no negligence and the installation complied (IHFM 2012) | STSMA s13(1)(c) |
| The excess on the claim | The member responsible for the part the damage relates to; proof of payment within 7 days of a written request | — | PMR 23(2)(b); PMR 23(1)(e) allows excesses |

Mopanie's policy schedule (sample) states **one excess of R2,000 per geyser event**, covering the geyser and the resultant damage in the same claim. The event relates to section 14's geyser, which Ms Botha must maintain, so the excess is hers. Whether a policy with a different wording could ask Mr Molefe for a second excess for his ceiling is exactly the dispute owners complain about ("How can one justifying paying two excesses for a burst geyser?", a reviewer, Hellopeter, 9 May 2022; client-list item 19). Tally records the excess wording from the schedule on the claim and shows the owner the rule. `[Policy wording governs; no CSOS order on a geyser excess was found, csos-cases.md]`

### 6.2 The claim, step by step (the 14 steps of `data/property/claims-process.csv`)

| Step | Date | Who | Document | Mopanie detail (sample) |
|---|---|---|---|---|
| 1. Make safe | Thu 12 Nov 06:50 | Ms Botha | Photos before anything is removed | Isolator off, water off |
| 2. Notify the body corporate | 12 Nov 07:05 | Ms Botha → Anele Dube | Incident report INC-2026-031: time, section 14 (origin), section 9 (affected), description, photos | Owners claim through the body corporate, never directly (Santam 2022) |
| 3. Does the policy respond? Sign-off | 12 Nov | Anele Dube | Policy schedule: geyser cover yes; excess R2,000; preferred-supplier hotline | The claim "must be signed off by a trustee or the managing agent" (Santam 2022) |
| 4. Lodge with the broker | 12 Nov | Anele Dube via the broker | Claim notification form (insured, policy, broker claim no. LB-26-4471, date and time of loss, address, description, estimate R18,000; burst yes; ceilings yes; installed in the last year no) | AIG form fields (claims-process.csv) |
| 5. Plumber attends | Fri 13 Nov | Bulwer Plumbing (insurer's preferred supplier) | Plumber's report: burst inner tank, no sign of neglect | Using the insurer's supplier may reduce the excess (IHFM 2012); here it did not |
| 6. Assessment | Tue 17 Nov | Insurer's assessor | Evidence of SANS 10254 compliance; the old installation's CoC (2019) from Tally's component record for section 14 | Non-compliance can lead to rejection (Kwikot) |
| 7. Quotes for resultant damage | Mon 16 Nov | Anele Dube, Mr Molefe | Moot Ceilings quote R6,400 for section 9's ceiling | |
| 8. Approval and excess confirmed | Wed 25 Nov | Insurer → broker | Approval: R18,200 − R2,000 excess = R16,200, on receipt of signed AOL and invoices | Kalbarri (CSOS06276/KZN/22): a claim failed because the AOL and invoices "were not forthcoming" |
| 9. Geyser to SANS 10254 with a new CoC | 13 Nov | Plumber | New CoC; warranty card; photos of drip tray, TPR valve, vacuum breakers, isolator, PCV | CoC filed on section 14's geyser record; the next claim will ask for it |
| 10. Resultant damage repaired, signed off | booked Thu 3 Dec | Moot Ceilings; Mr Molefe signs off | Completion photos; invoice | Open at month-end |
| 11. Excess to the responsible owner | Thu 26 Nov | Pieter van Wyk | Written request ER-2026-031 to Ms Botha, proof by 3 Dec (7 days) | See 6.3 |
| 12. Payout through the body corporate's books | expected Dec | Insurer → admin account | Remittance R16,200 | |
| 13. Recovery from a negligent party | n/a | — | — | Burst tank, no negligence found |
| 14. Claims register | 26 Nov and at the AGM | Trustees | Register entry: date, sections 14 and 9, peril "geyser burst", gross R18,200, excess R2,000, payer owner 14 | Insurers ask for five years of detailed claims history (MiWay) |

### 6.3 The excess: a separate debt, not a levy

The request ER-2026-031 cites PMR 23(2)(b) and the schedule's excess clause, encloses the insurer's approval showing the R2,000 deducted, and offers Ms Botha two ways to settle within 7 days:

1. **Pay R2,000 to the admin account with reference "MG14-EXCESS".** It is receipted against the claim, not against her levy account.
2. **Consent in writing** to the R2,000 being debited to her levy account. Without her consent, or a judgment or order, the body corporate "must not debit a member's account with any amount that is not a contribution or a charge levied in terms of the Act or these rules" (PMR 25(5); money.md §3.3: "fines and damage recoveries cannot simply be posted to the levy account").

PMR 23(2)(b) speaks of "written proof from the insurer" that the member paid the excess. That wording fits a flow where the member pays the insurer or its supplier. Here the insurer deducted the excess from the settlement, so the body corporate's receipt is the practical proof. `[Fit of the "proof from the insurer" wording to a net settlement: confirm with the broker]`

### 6.4 The money of the claim

| Entry | Account | R |
|---|---|---:|
| 27 Nov: plumber paid | Claim INC-2026-031 control (a receivable in the admin fund), not the "R&M – plumbing" budget line | 11,800.00 |
| Dec (expected): ceiling contractor paid | Claim control | 6,400.00 |
| Dec (expected): insurer settles | Claim control | −16,200.00 |
| Dec (expected): Ms Botha pays the excess | Claim control | −2,000.00 |
| **Claim control after settlement** | | **0.00** |

At 30 November the claim control shows **R11,800.00** paid out, against R16,200 receivable from the insurer (once the AOL is processed) and R2,000 receivable from Ms Botha, with R6,400 committed to the ceiling contractor: 11,800 + 6,400 = 18,200 = 16,200 + 2,000.

**Which fund?** PMR 24(3)(b) sends to the reserve fund "insurance proceeds for damage to property the body corporate is responsible for". The damaged parts here are a geyser the owner must maintain (PMR 31(1)) and the inside of a section (STSMA s13(1)(c)), so the proceeds are not for property the body corporate is responsible for, and they settle in the admin fund, where the plumber was paid. Had a common-property roof been damaged, the proceeds would go to the reserve fund. `[Reading of PMR 24(3)(b) for owner-maintained but body-corporate-insured parts: confirm with the auditor]`

---

## Part 7. Thread (e): the payments the trustees approved

Every payment from either account in November was loaded by one trustee and released by another in the bank's dual authorisation, each tagged to its funding basis: a budget line, an approved claim, an MRRP item or a resolution (money.md §6.2: payments need a basis; PMR 24(4) admin payments follow trustee resolutions and the approved budget). Contracts with the garden, cleaning and security contractors and the bookkeeper are signed written contracts (PMR 9(d); PMR 21(3)(e)).

| # | Date | Payee (fictional) | Account | R | Funding basis | Delegation and cap | Loaded by | Released by |
|---|---|---|---|---:|---|---|---|---|
| P1 | 2 Nov | Building insurer (debit order) | Admin | 10,000.00 | Budget: insurance premium (R120,000/12) | Debit order mandate approved by trustee resolution at renewal | — | standing mandate |
| P2 | 5 Nov | Garden contractor | Admin | 4,500.00 | Budget: garden services | D1 (≤ R15,000) | Pieter van Wyk | Lerato Mokoena |
| P3 | 5 Nov | Cleaning contractor | Admin | 3,500.00 | Budget: cleaning | D1 | Pieter van Wyk | Lerato Mokoena |
| P4 | 5 Nov | Armed response company | Admin | 5,000.00 | Budget: security | D1 | Pieter van Wyk | Lerato Mokoena |
| P5 | 5 Nov | Kgomotso Ledwaba (bookkeeper) | Admin | 2,500.00 | Budget: bookkeeping | D1 | Pieter van Wyk | Lerato Mokoena |
| P6 | 10 Nov | Transfer to reserve account | Admin → Reserve | 7,200.00 | Reserve budget (AGM-2026-04); PMR 24(3)(a) | Standing monthly transfer in TR-2026-08 | Pieter van Wyk | Lerato Mokoena |
| P7 | 20 Nov | City of Tshwane | Admin | 6,000.00 | Budget: electricity R3,000, water R2,000, refuse R1,000 | D1 | Pieter van Wyk | Anele Dube |
| P8 | 27 Nov | Bulwer Plumbing | Admin | 11,800.00 | Insurer-approved claim INC-2026-031 (approval 25 Nov) | D1 (≤ R15,000; approved claim cost) | Pieter van Wyk | Anele Dube |
| P9 | 30 Nov | Bank charges | Admin | 400.00 | Budget: bank charges | bank debit | — | — |
| | | | | **50,900.00** | | | | |

Checks: no payment above R15,000; no reserve payment except the transfer in; no payment to a trustee or to anyone in whom a trustee has an interest (if there were, that trustee would declare it and not take part, PMR 6(3), PMR 14, STSMA s8(2)(b)); every release by a second trustee. The payments to the bookkeeper are approved by trustees, not by the bookkeeper. Budget to date for each line is shown in the pack (Part 9).

---

## Part 8. Thread (f): the reserve transfer

On Tuesday 10 November, after matching was complete, R7,200.00 moved from the admin account to the reserve account (P6).

- **Why it must move.** The reserve levy is reserve fund money (PMR 24(3)(a)), and the funds need separate bank accounts as well as separate books (PMR 26(1)(b)).
- **Why R7,200 and not the reserve share of what was collected.** Mopanie's trustees chose (TR-2026-08) to transfer the full reserve levy **raised** each month, so the reserve fund gets its budget whatever happens to collections; the admin fund carries the shortfall from section 7's unpaid reserve levy (R252). The other choice, transferring only the reserve share actually collected, is also defensible. Either way the choice is written down and applied each month, and any shortfall shows as a balance between the funds, which the auditor reports on (PMR 26(5)(c)(ii); money.md §5.2).
- **Interest on the reserve account** (R780 on 30 November) is reserve fund income (PMR 24(3)(c)) and stays there.
- **No reserve spend** in November. Any reserve payment would need a trustee resolution and an approved MRRP item, or an urgent-expense resolution reported to members as soon as possible (PMR 24(5)–(6)).

| Reserve account | R |
|---|---:|
| Opening 1 Nov | 157,500.00 |
| Transfer from admin, 10 Nov | 7,200.00 |
| Interest, 30 Nov | 780.00 |
| Payments | 0.00 |
| **Closing 30 Nov** | **165,480.00** |

Year to date: transfers R64,800 (nine months × R7,200) = 9/12 of the R86,400 reserve budget. On plan.

---

## Part 9. Thread (g): the trustee meeting and the month-end pack

### 9.1 Trustee meeting, Thursday 26 November 2026 (minutes TM-2026-11)

Present: Lerato Mokoena (chair), Pieter van Wyk, Anele Dube. Quorum: 3 of 3 (minimum 2, PMR 13(1)). No interests declared (PMR 6(3); STSMA s8(2)(b)). Attending as an observer: none (members may attend and speak but not vote, PMR 11(3)). Each motion decided by a majority of trustees present and voting, one vote each (PMR 14); votes recorded (PMR 27(2)(a)(iv)).

| No. | Resolution | Votes | Rule |
|---|---|---|---|
| TM-2026-11/1 | Note the October month-end pack and both October bank reconciliations; note November matching complete with no unallocated receipts | 3–0 | PMR 9(a)–(c) |
| TM-2026-11/2 | Claim INC-2026-031: ratify the lodging on 12 Nov; authorise Lerato Mokoena and Anele Dube to sign the acceptance of loss for the body corporate; request the R2,000 excess from the owner of section 14; pay the plumber (R11,800) and, on completion and sign-off, the ceiling contractor (R6,400) from the admin fund against the claim | 3–0 | PMR 10(1)(b) (a document binds the body corporate only if signed by two trustees on a trustee resolution); PMR 23(2)(b) |
| TM-2026-11/3 | Section 7: the final notice FN-2026-011 of 10 Nov expired on 24 Nov unpaid. Offer the owner a written acknowledgement of debt with a payment arrangement, to be signed by Monday 7 December 2026. If not signed by then, or if an instalment is missed, the chair and the finance trustee are authorised to lodge a CSOS application under CSOS Act s39(1)(e) for the amount owed as at the date of lodging, with the statement history, the levy notice, TR-2026-07 and the final notice | 3–0 | PMR 25(2)(c); CSOS Act s38, s39(1)(e); a lodging resolution is evidence CSOS asks for (csos-cases.md lesson 11) |
| TM-2026-11/4 | Section 22: hold the R490 credit against December's levy unless Dr Reddy asks for a refund in writing, in which case the trustees will decide | 3–0 | — |
| TM-2026-11/5 | Approve the December payment schedule; schedule the CSOS Q4 levy payment (R1,680) for Friday 29 January 2027; start the AGM pack: update the MRRP and obtain quotes for the replacement valuation, last done March 2024 (sample), due by March 2027 | 3–0 | PMR 22(1), 26(1)(d); PD 2025 cl 11.40; PMR 23(3) (valuation at least every three years); calendar.csv month −3 |

Minutes distributed Thursday 3 December 2026, seven days after the meeting (PMR 9(e)). Each resolution enters the resolution register with its number, date, text, votes, the rule relied on, the action owner, the due date and (for standing resolutions) a review date.

### 9.2 The month-end pack P-2026-11 (issued Tuesday 1 December 2026)

**1. Levy roll.** The 24-row table in Part 3. Raised R47,760.00 (admin R40,000.00 / reserve R7,200.00 / CSOS R560.00).

**2. Receipts and matching.** The table in Part 4. Levy receipts R46,580.00 in 24 credits; R0.00 unallocated; two wrong references (sections 11, 18) resolved by 5 November with value date 2 November; one part payment (section 3), cleared 16 November; one overpayment (section 22), R490 credit.

**3. Owners' accounts in total.**

| | R |
|---|---:|
| Opening balance 1 Nov (owed to the body corporate) | 1,694.24 |
| + Charges raised 1 Nov | 47,760.00 |
| + Interest posted 30 Nov (section 7 R48.79, section 3 R4.36) | 53.15 |
| − Receipts | 46,580.00 |
| **= Closing balance 30 Nov** | **2,927.39** |
| Made up of: section 7 R3,413.03 + section 3 R4.36 + section 22 −R490.00 | 2,927.39 |

**4. Arrears.** The age analysis in Part 5.6. One account in arrears (section 7, R3,413.03, 30 days + current), final notice expired, recovery authorised by TM-2026-11/3. Arrears as a share of one month's levy roll: 3,413.03 ÷ 47,760 = 7.1%.

**5. Cash in both accounts.**

| Admin account | R | | Reserve account | R |
|---|---:|---|---|---:|
| Opening 1 Nov | 42,315.00 | | Opening 1 Nov | 157,500.00 |
| + Levy receipts | 46,580.00 | | + Transfer from admin | 7,200.00 |
| + Interest | 300.00 | | + Interest | 780.00 |
| − Payments P1–P5, P7–P9 | 43,700.00 | | − Payments | 0.00 |
| − Transfer to reserve (P6) | 7,200.00 | | | |
| **Closing 30 Nov (= bank statement)** | **38,295.00** | | **Closing 30 Nov (= bank statement)** | **165,480.00** |

Payments P1–P5, P7–P9: 10,000 + 4,500 + 3,500 + 5,000 + 2,500 + 6,000 + 11,800 + 400 = 43,700. With the transfer: 50,900. Both cash books agree with the bank statements to the cent, with no reconciling items, because every line was posted from the statement.

**What the admin cash is committed to** (so trustees see more than a balance): CSOS levy is prepaid, R560 still to recover from owners (no cash owed to CSOS until 29 Jan 2027); ceiling contractor R6,400 when done; December contracts and municipal account. Expected in: insurer R16,200; excess R2,000; section 7 R3,413.03 (doubtful until the arrangement is signed).

**6. Budget against actual, November (admin fund, sample).**

| Line | Budget Nov R | Actual Nov R | Note |
|---|---:|---:|---|
| Admin levy income | 40,000.00 | 40,000.00 | Raised in full; R1,400 of it unpaid (section 7) |
| Interest received | 300.00 | 300.00 | |
| Interest on arrear levies | — | 53.15 | Not levy income for tax (IN64 para 9.2); posted to its own income account |
| Insurance | 10,000.00 | 10,000.00 | |
| Electricity / water / refuse | 6,000.00 | 6,000.00 | |
| Security / garden / cleaning | 13,000.00 | 13,000.00 | |
| Bookkeeping | 2,500.00 | 2,500.00 | |
| Bank charges | 400.00 | 400.00 | |
| R&M plumbing | 1,000.00 | 0.00 | The geyser is not here: it is in the claim control |
| Transfer to reserve | 7,200.00 | 7,200.00 | Reserve budget |

**7. Claims open.**

| Claim | Opened | Sections | Status 30 Nov | Paid out | Due in | Next step | Deadline |
|---|---|---|---|---:|---:|---|---|
| INC-2026-031 / LB-26-4471 geyser burst | 12 Nov | 14 (origin), 9 (affected) | Approved; AOL sent 26 Nov | 11,800.00 | 16,200.00 (insurer) + 2,000.00 (excess, owner 14) | Ceiling repair and owner 9 sign-off | Excess proof 3 Dec; repair 3 Dec |

**8. Decisions minuted.** TM-2026-11/1 to /5 (9.1), with actions: AOL (done 26 Nov), excess request (done 26 Nov), arrangement offer to section 7 (by 7 Dec), December payments, Q4 CSOS payment (29 Jan 2027), MRRP update and valuation quotes (before the AGM pack, calendar.csv months −3 and −2).

**9. Compliance calendar, next 90 days (from calendar.csv for a 28 February year-end).** Dec: update the MRRP; check whether the 3-yearly replacement valuation is due (it is) (PMR 22(1), 23(3)). Jan: draft the admin and reserve budgets for FY2027/28 and test the reserve contribution against Reg 2 and PMR 22(2) (Regs reg 2; PMR 26(1)(e)); review insurance schedules and the fidelity minimum (PMR 23(4), (6), (7); CSOS Regs reg 15); pay CSOS Q4 by 30 January. 28 Feb 2027: year-end; optional interim increase of up to 10% by written trustee resolution (PMR 21(3)(b)), otherwise levies carry over (PMR 25(3)).

---

## Part 10. What must agree with what

Every one of these is a check Tally runs, and every one held in the clean month.

| # | Must agree | November figures | Rule or reason |
|---|---|---|---|
| 1 | Σ PQ of all sections = 1.0000 | 8 × 0.0350 + 12 × 0.0425 + 4 × 0.0525 = 1.0000 | STA s32; PMR 27(2)(c) |
| 2 | Levy roll total = Σ of the units' charges | 47,760.00 = Σ 24 rows | integrity |
| 3 | Admin levies raised = approved admin budget ÷ 12 | 40,000.00 = 480,000 ÷ 12 | STSMA s3(1)(e)–(f); PMR 24(4) |
| 4 | Reserve levies raised = approved reserve budget ÷ 12, and the annual reserve budget ≥ max(Reg 2 floor, Σ PMR 22(2) items) | 7,200.00 = 86,400 ÷ 12; 86,400 ≥ max(72,000, 86,400) | Regs reg 2; PMR 22(2) |
| 5 | Each unit's admin and reserve levy = PQ × total | e.g. 0.0350 × 40,000 = 1,400.00 | STSMA s3(1)(f); s11(1) |
| 6 | CSOS levy per unit = min(40, 2% × (admin − 500)); total recovered = total due to CSOS for the month | 560.00 | CSOS Regs reg 11(3)(a); PD 2025 cl 11.24 |
| 7 | Levy receipts = bank credits that are levy payments | 46,580.00 = 46,880.00 − 300.00 interest | PMR 21(4) (all money received goes into the account) |
| 8 | Unallocated receipts at month-end = 0, or every item listed and aged | 0.00 | PMR 26(1)(a)(ii) (disclose all amounts recovered from members) |
| 9 | Per owner: opening + charges + interest − receipts = closing | section 7: 1,694.24 + 1,670.00 + 48.79 − 0.00 = 3,413.03 | PMR 26(1)(a)(iii); PMR 25(7) |
| 10 | In total: opening + charges + interest − receipts = closing = Σ owners' closing = age analysis total | 1,694.24 + 47,760.00 + 53.15 − 46,580.00 = 2,927.39 | PMR 26(1)(c)(i) |
| 11 | Interest is charged only where a written trustee resolution and the levy notice both state the rate, and the rate ≤ the configured ceiling | TR-2026-07 1.5%/month; notice 26 Jun; ceiling 2%/month | PMR 21(3)(c); PMR 25(1)(c); CSOS PD 2025 |
| 12 | Interest to date + capital in the final notice = the account at that date; daily figure × remaining days + accrued = month-end posting | 3,340.00 + 39.39 = 3,379.39; 15.15 + 20 × 1.6821 = 48.79 | PMR 25(2)(b) |
| 13 | Recovery action only on or after final notice date + 14 days | notice 10 Nov; earliest action after 24 Nov; resolution 26 Nov | PMR 25(2)(c) |
| 14 | Nothing on a levy account that is not a contribution or charge without consent or an order | excess kept off the levy account | PMR 25(5) |
| 15 | Each bank account's cash book closing = its bank statement closing | admin 38,295.00; reserve 165,480.00 | PMR 26(1)(b) |
| 16 | Reserve levies raised in the month = transfer to the reserve account (Mopanie's policy) | 7,200.00 = 7,200.00 | PMR 24(3)(a); 26(1)(b) |
| 17 | Reserve account payments only with a resolution and an MRRP item or an urgent resolution | none | PMR 24(5) |
| 18 | Every payment: two different trustees, within a written delegation cap, tagged to a funding basis | P2–P8; none above R15,000 | PMR 21(3)(g); CSOS 11 May 2023 |
| 19 | Claim control: paid out + committed = insurer settlement + excess | 11,800 + 6,400 = 16,200 + 2,000 = 18,200 | PMR 23(2)(b); claims-process.csv step 12 |
| 20 | Documents signed for the body corporate carry two trustee signatures and a resolution | AOL: Mokoena and Dube, TM-2026-11/2 | PMR 10(1)(b) |
| 21 | Trustee meeting quorate; minutes out within 7 days | 3 of 3; minutes 3 Dec | PMR 13(1); PMR 9(e) |
| 22 | Fidelity cover ≥ reserves at last year-end + 25% of the operational budget | 250,000 ≥ 216,900 | CSOS Regs reg 15(3) |

---

## Part 11. The same month going wrong

Same scheme, same owners, same events. Each failure below is one the public record shows happening (`docs/concept/research/how-they-live.md` §3.4; `data/market/stories.md`; `data/property/csos-cases.md`). Mopanie's figures stay sample; the real stories' figures are quoted from their sources.

### 11.1 Wrong references left unmatched for months

**What happens.** Mr Nkosi (section 11) pays R2,030 on time every month with the reference "LEVY" or "NOV LEVY". Nobody matches it. The credits pile up as "unknown deposits" in a spreadsheet column, and section 11 shows as unpaid.

**What it costs (sample, computed with TR-2026-07).** By 31 January 2027 section 11's account shows **R6,267.51** "owing": three levies of R2,030 (R6,090) plus **R177.51** of interest charged on money the scheme already had. Mr Nkosi gets a reminder, then a final notice, for a debt he does not owe. Interest charged on an amount that was not overdue has no basis (PMR 21(3)(c) allows interest only on an "overdue amount"), and debiting it breaches PMR 25(5). The R6,090 sits unexplained in the books; the auditor must report whether the books protect against theft and fraud (PMR 26(5)(c)). The real arrears (section 7) are hidden among false ones, so the trustees stop trusting the arrears list.

**The real-world echo.** CSOS warns that "incorrect referencing leads to allocation issues" (CSOS levies presentation 2025, money.md §4.1). A scheme whose old agent "allowed owners to fall 3 or 4 years behind... More than R1m was owing" (a forum member, MyBroadband, 21 Oct 2024) could not tell real arrears from noise.

### 11.2 Interest charged without a resolution

**What happens.** The trustees "always charged 2%" because the previous managing agent did. There is no written trustee resolution, and the levy notice does not state the rate.

**What it costs.** At Mopanie, section 7's interest to 30 November (R73.03) has no basis, and if nothing changes, the R922.02 of interest by May 2027 (11.3) is all unauthorised. Worse, the whole claim becomes uncertain. In **Monte Carlo BC v an owner** (CSOS 6733/KZN/22, 18 Dec 2022) a sectional title scheme claimed **R115,580.46**. The adjudicator asked for the written trustee resolution on interest; none was produced, so "the interest debited is unauthorised", PMR 25(5) made "it is not clear what the actual arrear amount is", and the **whole claim was refused**, levies included. The unpaid R115,580.46 stayed with every other owner.

### 11.3 No final notice, so recovery stalls

**What happens.** Reminders go out by WhatsApp; nobody sends the PMR 25(2) final notice, because nobody owns the step. Months later the trustees hand section 7 to an attorney.

**What it costs (sample).** If section 7 pays nothing from October 2026 to May 2027, and levies carry over unchanged from 1 March 2027 until the next AGM (PMR 25(3)), the account at 31 May 2027 is **R14,282.02**: eight levies of R1,670 (R13,360) plus R922.02 interest. Every month the admin fund carries section 7's share, including the R252 a month already sent to the reserve account. Recovery action without a compliant final notice is open to challenge (obligations.csv OB029), so the first thing the attorney does is send one, and the 14 days start again. The debt also ages towards prescription: each instalment prescribes three years after it fell due unless interrupted (Prescription Act s11(d), figures.csv F016; money.md §4.7).

**The real-world echo.** **Bondi, Roodepoort** (stories.md §2): eight months of levies, **R50,974.31**, Oct 2018–May 2019; summons Oct 2019; default judgment; a writ with nothing to attach; executability ruled on in Sept 2022; a refused offer of R2,000 a month; and a High Court order allowing a sale, suspended three months, in January 2025. More than **six years**, with interest and legal costs not reported. **The Straight** (stories.md §A): **R107,940.63** over 25 months including **R16,610.68** of electricity the scheme had already paid. The first missed month is the cheapest month to act.

### 11.4 The excess debited to the levy account without consent

**What happens.** The finance trustee posts "Excess – geyser – R2,000" to Ms Botha's levy account on 26 November, and next month's interest run charges 1.5% on it. If the trustees also read the policy as one excess per damaged section, Mr Molefe (section 9) gets a second R2,000 for his ceiling.

**What it costs.** The debit breaches PMR 25(5): the excess is not "a contribution or a charge levied in terms of the Act or these rules", and there is no consent and no order. Interest on it (R30 a month at 1.5%) is unauthorised on top. CSOS will not approve rules that allow debiting costs without consent or an order (PD 2025, undesirable rules). If Ms Botha disputes it and the account later goes to CSOS, the adjudicator meets the Monte Carlo problem: an account whose true balance is unclear. And charging two owners R4,000 for one burst is the complaint owners make in public: "How can one justifying paying two excesses for a burst geyser?" (a reviewer, Hellopeter, 9 May 2022). Owners may not withhold levies in protest (Van Deventer & Van Deventer 2025, money.md §4.4), but they can and do go to CSOS.

### 11.5 The claim lodged late, or left half-done

**What happens.** The maintenance trustee is away. Ms Botha pays a plumber herself and sends the invoice on WhatsApp. Nobody lodges the claim for two weeks; when the insurer approves, nobody signs and returns the AOL or sends the invoices. Meanwhile section 9's ceiling sags.

**What it costs (sample).** If the claim is rejected, the scheme has paid R11,800 for a geyser that is the owner's to replace (PMR 31(1)) and owes R6,400 for a ceiling inside section 9: **R18,200 out of the admin fund**, 45.5% of one month's admin levies and one and a half times the whole year's R12,000 plumbing budget. Recovering the R11,800 from Ms Botha now needs her consent or an order (PMR 25(5)). No SA reporting deadline was found; the policy wording governs (claims-process.csv step 3).

**The real-world echo.** **Kalbarri** (an owner v the trustees of Kalbarri BC, CSOS06276/KZN/22, 26 Dec 2022): a storm claim was rejected because "the signed AOL and repairs invoices were not forthcoming"; the claim had straddled a change of trustees and portfolio manager, and CSOS said it had no jurisdiction over the insurer's decision. **Bay Ridge** (one owner v another, CSOS 8183/KZN/23): a leak from the unit above was diagnosed in January 2021 and the order came in February 2024, **37 months** later; the downstairs owner sold with **R70,000** held back until the repair was done, and the order notes "It is uncertain from the facts herein if a claim was lodged with the insurance".

### 11.6 Payments approved by one trustee

**What happens.** To save time, the finance trustee gets the bank to drop dual authorisation "for small amounts", then for all amounts. He pays the plumber before the insurer approves, and pays a "plumber" invoice that arrived on WhatsApp.

**What it costs (sample).** At 30 November one person can move **R203,775** (admin R38,295 + reserve R165,480), the reserve included, though reserve payments need a resolution and an MRRP item (PMR 24(5)). A payment document signed by one trustee does not bind the body corporate (PMR 10(1)(b)), and a delegation without a written cap is not a valid delegation (PMR 21(3)(g)). The fidelity cover of R250,000 is the backstop, and only if the insurer accepts the claim; commentators warn a scheme's own fidelity policy may not respond where signing authority was handed to someone else (money.md §6.1).

**The real-world echo.** **Constantia Sectional Title Managers** (stories.md §3): about **450** bodies corporate; **R20m–R40m** estimated missing in 2011, later put by CSOS at **about R80m**; about **R10m** of municipal money never paid over; sales blocked because clearance certificates could not be issued; Fidelity Fund claims that "can take 4 to 7 years". In 2023 a West Rand agent managing about **114** schemes "has done the same thing!", and CSOS told every body corporate to keep its money in "a bank account that is in its own name" and to have trustees "authorise all payments themselves" (CSOS media statement, 11 May 2023).

### 11.7 The reserve transfer skipped

**What happens.** November is tight, the plumber has to be paid, and the R7,200 stays in the admin account "until things settle". It stays there for the rest of the year.

**What it costs (sample).** Each skipped month breaks PMR 26(1)(b) (separate bank accounts) and PMR 24(3)(a) (reserve levies go to the reserve fund); the auditor reports it (PMR 26(5)(c)(ii)). The money gets spent on running costs, which the reserve fund may not pay (Paddocks 2021, money.md §5.2). Reserve interest (R780 in November) is lost to the reserve fund (PMR 24(3)(c)). If no transfer had been made all year, the reserve at 28 February 2027 would be roughly the R96,000 it started with plus interest: about 21% of the year's R480,000 admin contributions (below 25%), so the **Reg 2(a) 15% floor applies again** for FY2027/28, and the painting and waterproofing item (R420,000 in six years) arrives with the money not there. That is the special levy owners resent: "your levies should have been at a level to take this into account anyways" (a forum member, MyBroadband, 12 Sep 2017). A special levy is only for a necessary expense that cannot reasonably wait for the next budget (PMR 21(3)(a)), and it cannot be used to top up a budgeted line that has overrun (Intersect 2021, money.md §3.4).

### 11.8 Self-help against the tenant

**What happens.** A trustee remembers a 2018 resolution from the old managing agent's time and removes Ms Mahlangu's gate access to "make Mr Naidoo pay".

**What it costs.** The tenant owes the scheme nothing; the debt is the owner's. CSOS will not approve rules that deny access for arrears (PD 2025, undesirable rules). The lawful route is a CSOS order directing the tenant to pay rent to the body corporate until the arrears are cleared (CSOS Act s39(1)(f)). **Parklands, Cape Town** (TimesLIVE, 14 July 2024, stories.md §B): a paying tenant was locked in for more than 24 hours ("We are literally prisoners in our own home") on a 2018 trustee resolution passed on the previous agent's advice; access was restored after press questions, and CSOS said "outstanding levy amounts should not affect the tenant". The cost is reputational, legal and avoidable, and it starts with a resolution nobody had reviewed in six years.

### 11.9 What the failures cost, side by side

| Failure | Rule broken | Mopanie cost (sample) | Real story |
|---|---|---|---|
| Wrong references unmatched | PMR 21(3)(c); PMR 25(5) | R177.51 false interest; R6,090 unexplained by Jan 2027; a final notice to a paying owner | CSOS 2025 on referencing; "3 or 4 years behind" |
| Interest without a resolution | PMR 21(3)(c); PMR 25(1)(c), 25(5) | R922.02 interest unenforceable by May 2027; whole claim at risk | Monte Carlo: R115,580.46 refused |
| No final notice | PMR 25(2) | R14,282.02 owed by May 2027, clock restarts | Bondi: R50,974.31, six years; The Straight: R107,940.63 |
| Excess debited without consent | PMR 25(5); PMR 23(2)(b) | R2,000 unlawful debit (R4,000 if two excesses) + interest | "two excesses for a burst geyser" |
| Claim late or incomplete | PMR 23; STSMA s3(1)(h) | Up to R18,200 from the admin fund | Kalbarri (rejected); Bay Ridge (37 months, R70,000 held back) |
| One-trustee payments | PMR 10(1)(b); PMR 21(3)(g) | R203,775 exposed | Constantia STM: ~R80m, ~450 schemes; West Rand 2023 |
| Reserve transfer skipped | PMR 24(3), 26(1)(b); Regs reg 2 | R7,200 a month; Reg 2(a) floor returns; special levy later | Owners' special-levy anger |
| Self-help against a tenant | CSOS Act s39(1)(f); PD 2025 | Liability and reputation | Parklands 2024 |

---

## Part 12. Still uncertain (carry into the model and the interviews)

1. **Interest ceiling.** PMR 21(3)(c) points to the NCA maximum without saying which class; CSOS PD 2025 reads it as 24% a year. Mopanie's 1.5% a month is under both readings `[CONFLICT]`.
2. **Payment allocation order.** No PMR rule; the common-law default is `[UNVERIFIED]`. Mopanie's order is a recorded policy.
3. **Refund of overpayments.** Not covered by the data.
4. **The excess when the insurer nets it off.** PMR 23(2)(b) "proof from the insurer" against a net settlement. Confirm with a broker.
5. **Fund for insurance proceeds** on owner-maintained but body-corporate-insured parts (PMR 24(3)(b)). Confirm with an auditor.
6. **CSOS levy payment dates.** PD 2025 cl 11.40 lists 30 Apr / 30 Jul / 30 Oct / 30 Jan; the CSOS FAQ says the 7th of the month after the quarter `[CONFLICT]`. CSOS's board was dissolved on 6 November 2026 and an administrator appointed (law.md §9), which may delay any change.
7. **Bookkeeper as "managing agent".** Regs reg 1 may catch a paid bookkeeper; PPA consequences `[UNVERIFIED]`.
8. **Real numbers.** Every Mopanie amount is sample. A partner scheme's levy roll, bank statements and claims history would replace them (data/MAP.md, "Gaps a partner would fill").

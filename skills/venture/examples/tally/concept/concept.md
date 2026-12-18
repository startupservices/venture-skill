# Tally

*The concept, written 2026-12-17 in a headless run. No lead, partner or client has reviewed it yet. Every figure below either names its source or is marked as sample data from the modelled scheme Mopanie Gardens.*

> **A note on the running example.** Mopanie Gardens is a **fictional, modelled 24-unit scheme** in Lynnwood, Pretoria (see [one-case.md](../domain/one-case.md)). Its people, units and rand amounts are **sample data**, chosen to be plausible and to add up to the cent. They are never statistics. The law, the rule numbers, the market figures and the public quotations are real and sourced.

## Tally on one page

**What it is.** Tally is software that lets the two to five volunteer trustees of a small South African sectional title scheme (10 to 40 units) run it properly in an evening a week. It holds the levy roll and the owners' accounts, matches the bank statement, takes arrears from the first missed levy to a CSOS order the same way for every owner, keeps the two funds and two bank accounts apart, makes every payment need two trustees, builds the budget and the 10-year maintenance, repair and replacement plan, runs maintenance jobs and insurance claims with the evidence an insurer or adjudicator will ask for, prepares and runs the AGM, keeps the rules and the resolution register, and makes the statutory year arrive on time. It works the same whether the trustees do it all themselves or supervise a managing agent.

**What it does.**

- **The levy month, done for you.** The levy run from the approved budget and the participation quotas, statement import and matching by reference at the bank's value date, owner statements that explain every line, interest only on the written trustee resolution, the reserve transfer, a month-end pack that agrees to the cent.
- **Arrears, lawfully and early.** A reminder, the PMR 25(2) final notice at the first missed payment, the 14-day clock, the trustees' decision with its options and costs, the payment arrangement, the CSOS application pack, rent redirection from a tenant, and the clearance certificate at sale.
- **Money that two people control.** Every payment tagged to a budget line, claim, plan item or resolution, within a written delegation, loaded by one trustee and released by another; the admin and reserve accounts in the body corporate's own name, visible to every trustee.
- **The plan and the reserve.** The 10-year plan item by item, the Regulation 2 floor and the PMR 22(2) need tested side by side, and owners shown what the reserve is for.
- **The building.** A who-fixes-what lookup with the rule behind each answer, incidents, quotes, work orders, contractor compliance, certificates, and a dated route from notice to repair to recovery when an owner's neglect damages a neighbour.
- **Insurance.** The policy schedule, the three-yearly valuation, the fidelity minimum, and each claim from the first photo to the signed acceptance of loss, the excess charged to the right owner by the rule, and a control account that nets to zero.
- **Decisions that stand up.** Notices with the right periods, proxies within the limits, quorum by value counted live, votes by value and number, minutes in 7 days, and a numbered resolution register with review dates and a law check.
- **The year, the records and the handover.** The compliance calendar, the CSOS levy and CS 2 return, the audit pack, the tax return, record requests answered in 10 days, and a handover pack that lets a new trustee see what they are signing.
- **Owners who can see.** Their own itemised statement, the notices, minutes, budget and rules, a place to report a problem and ask a question, by email or WhatsApp.

**The promise.** *Run your complex well in an evening a week, and be able to prove every decision you made.*

**Why it can exist now.** The 2016 management rules made the job precise enough to compute and hard enough that volunteers fail at it; CSOS has become an active regulator that receives 16,576 disputes a year, 66% of them about money, and checks compliance in the field; agents are now regulated property practitioners; instant payments, WhatsApp at about 94% of internet users and document-reading AI make a cheap product possible (see [Why now](#why-now)).

**Why us.** Honestly: not yet because of anything already built. There is no code, no client and no partner data (see [what-we-have-built.md](research/what-we-have-built.md)). What exists is a deep reading of the field: 117 obligations as rows with their rule numbers, 92 sourced figures, a domain model of ten contexts tested against one full levy month to the cent, six CSOS orders and six real stories read in full, and 133 public statements from owners and trustees. That is the core asset of a compliance-first product, and it is what the competitors we found do not show.

## How this document is built

The document follows Lean Startup for the business, Design Thinking for the people and Domain-Driven Design for the software. Each step leaves an artefact, and each artefact has a home below.

| Step | Method | Artefact | Where it is |
|---|---|---|---|
| The leap-of-faith assumptions | Lean Startup | The business model canvas, with the riskiest blocks marked | [The business model canvas](#the-business-model-canvas), [Risks and what must be true](#risks-and-what-must-be-true) |
| Why now, and how big | Lean Startup | Changes in law, regulator, payments and channels; segments, counts, prices | [Why now](#why-now), [The market opportunity](#the-market-opportunity) |
| Understand the work | Design Thinking: empathise | The field for a newcomer and one month worked end to end | [How the work is really done](#how-the-work-is-really-done) |
| Feel the pain | Design Thinking: empathise | The real cases and what they cost; personas; empathy maps | [Empathise](#empathise-what-they-live-with), [Personas](#personas) |
| Name the problem | Design Thinking: define | Jobs to be done, problem statements, how-might-we questions | [Define](#define-jobs-to-be-done) |
| Shape the answer | Design Thinking: ideate | The value proposition canvas and statement | [Ideate](#ideate-the-value-proposition) |
| The language and the parts | Domain-Driven Design | Core concepts, bounded contexts, the context map | [Core concepts](#core-concepts) |
| What it does | Design Thinking: ideate; DDD | Nineteen capabilities, each with its hard cases | [The capabilities, one by one](#the-capabilities-one-by-one) |
| Where things live | Design Thinking: prototype | Information architecture, menu, the "today" home | [Information architecture](#information-architecture) |
| How people move | Design Thinking: prototype | Journeys from trigger to result | [User journeys](#user-journeys) |
| How it is built | DDD | Architecture in outline; the missing joins | [Architecture in outline](#architecture-in-outline), [Existing systems](#existing-systems-and-the-missing-joins) |
| The minimum lovable product | Lean Startup | Package, tiers, prices, alternatives | [Delivering 80% of the value at 20% of the cost](#delivering-80-of-the-value-at-20-of-the-cost) |
| The build-measure-learn loop | Lean Startup; DDD | The steel thread and its test figures | [The steel thread](#the-steel-thread) |
| The screens | Design Thinking: prototype | Every screen with a stable id | [The product, screen by screen](#the-product-screen-by-screen) |
| Learn | Lean Startup; Design Thinking: test | Design partners, success measures, interviews | [Test](#test-how-we-learn-whether-it-works) |
| Check against the client | All | The client's list, item by item | [Checked against the client's list](#checked-against-the-clients-list) |

The words on every screen and in this document are the field's own, from the [glossary](../domain/glossary.md): *body corporate*, *section*, *owner*, *levy*, *participation quota*, *trustee resolution*, *reserve fund*, *excess*. Never "HOA", "strata", "condo", "dues", "board" or "deductible".

## The business model canvas

The nine blocks below are a first statement of the model. The riskiest assumptions (marked ⚠) are tested in [Test](#test-how-we-learn-whether-it-works).

<div class="canvas bmc">
<div class="cell kp">

#### Key partners

- **Bookkeepers and small accounting practices** who already do the books and year-end for self-managed schemes: a channel and a daily user
- **Auditors** of small schemes: the audit pack saves them hours
- **Insurance brokers** who place building policies: want maintenance evidence and clean claim files (Santam calls itself "an insurance partner, not just a provider")
- **Sectional title attorneys** for the hard collection cases and rule drafting
- **Payment providers** with PayShap Request and pay-by-bank (Ozow, Stitch, Peach): rails, later
- **WhatsApp Business Platform** provider
- **CSOS** as the body whose forms, dates and data formats Tally outputs ⚠
- **Trustee trainers** (Paddocks/UCT course at R4,000 a student; CSOS's free sessions)

</div>
<div class="cell ka">

#### Key activities

- Encode the law as configurable rules: 117 obligations, the Reg 2 tiers, PMR 22(2), interest, notice periods, quorum
- Keep the rules current: CSOS practice directives, a CSOS Amendment Bill when it comes, insurer wordings
- Build and run the levy month, arrears ladder, meetings and claims flows
- Import statements from the five big banks' formats
- Onboard schemes from a spreadsheet or an outgoing agent's handover
- Support trustees by WhatsApp and email, in plain words
- Publish trustee guides that bring schemes in

</div>
<div class="cell kr">

#### Key resources

- The rules engine and its data (law digest, obligations, figures, calendar)
- The domain model and its invariants, tested against worked months
- Templates that hold up before an adjudicator: levy notice, final notice, acknowledgement of debt, CSOS pack, AOL resolution, excess request, repair demand, minutes, Form B pack
- Trust: hosting in South Africa, POPIA-careful handling, two-person controls built in
- A growing library of real (anonymised) cases from design partners

</div>
<div class="cell vp">

#### Value propositions

- **For the self-managing trustees:** the agent's work done in an evening a week, the law built in, and a paper trail that wins at CSOS
- **For the finance trustee:** the levy roll, matching, interest and month-end pack that agree to the cent without a spreadsheet
- **For trustees with an agent:** see your own money, approve every payment, hold the agent to the mandate
- **For a new trustee:** see what you are signing, with every open matter handed over
- **For owners:** an itemised statement, the reason for every charge, and the minutes, budget and rules in one place
- **For the bookkeeper and auditor:** clean, complete books and an audit pack in the shape PMR 26 asks for

</div>
<div class="cell cr">

#### Customer relationships

- Self-service set-up with a guided import of the levy roll, the sectional plan quotas and the bank history
- A "today" home that tells trustees what to do next
- Human help by WhatsApp and email during set-up and the first AGM
- Year-round prompts from the compliance calendar
- A trustee community and guides (how to run an AGM, how to collect lawfully)
- The handover pack keeps the scheme when trustees change ⚠

</div>
<div class="cell ch">

#### Channels

- Search and guides where trustees look for answers ("can we charge interest", "who pays the geyser excess")
- Bookkeepers and auditors who serve several small schemes
- Brokers who want better-documented risks
- Owners who join through the portal and later stand as trustees
- Trustee courses and CSOS information sessions ⚠
- Schemes leaving an agent (the handover flow is the door)

</div>
<div class="cell cs">

#### Customer segments

1. **Self-managed schemes of 10 to 40 units.** Two to five volunteer trustees, often a bookkeeper. The core buyer
2. **Agent-managed schemes of 10 to 40 units** whose trustees want oversight of the agent and the money
3. **Micro schemes under 10 units** wanting minimum compliance at near-zero cost (a lite tier)
4. **Small managing agencies** (one to five people) running many small schemes: later, as users of the same engine ⚠

</div>
<div class="cell co">

#### Cost structure

- A small product team: engineering, a sectional title domain lead, support
- Hosting in South Africa, document storage, email and WhatsApp messages (about USD 0.0076–0.0095 per utility message, why-now.md §6)
- Legal review of templates and rules each year
- Statement-format maintenance for each bank
- Customer acquisition through content and partners, not sales staff
- Insurance: professional indemnity for the product

</div>
<div class="cell rs">

#### Revenue streams

- **Self-managed:** flat monthly fee per scheme for 10 to 40 units (R599 excl. VAT proposed)
- **Oversight (with an agent):** a lower flat fee (R349 excl. VAT proposed)
- **Lite:** under 10 units (R249 excl. VAT proposed)
- **Later:** per-transaction fees on PayShap Request collections; paid CSOS-pack review by a partner attorney; broker partnerships ⚠
- Annual payment at ten months' price

</div>
</div>

**How the blocks hang together.** The segment that pays is the body corporate, through its trustees; owners are users who never pay Tally directly. The value is set against two prices the trustees already know: the managing agent's fee (about R30,000 to R40,000 a year excluding VAT for a 20-unit scheme, [market.md](research/market.md) §5.1) and the cost of failure (a R115,580.46 arrears claim refused in *Monte Carlo*, a R70,000 hold-back at Bay Ridge, an R18,200 geyser claim paid from the admin fund when it should have been the insurer's). The channel leans on the people who already serve many small schemes: bookkeepers, auditors and brokers. The cost is mostly people who know the law and keep the rules current, which is also the moat.

## Why now

Ten things have changed. The research behind them is in [why-now.md](research/why-now.md); the strongest are the first two.

| # | What changed | Since | What it makes possible for Tally |
|---|---|---|---|
| 1 | **The STSMA rules of 2016** made the job precise: the Regulation 2 reserve floor, the PMR 22 10-year plan with a per-item formula, separate admin and reserve accounts (PMR 26(1)(b)), the AGM within four months (PMR 17(1)), a three-yearly valuation (PMR 23(3)), interest only on a written trustee resolution (PMR 21(3)(c)), the PMR 25(2) final notice | 7 Oct 2016 | The rules are computable, so they can be a product: a reserve calculator, a guided plan, an AGM-in-a-box, two-account money from day one. No SA product we found does all four as one guided flow |
| 2 | **CSOS is an active regulator and ombud.** About 38,000 schemes registered; 16,576 new disputes in 2025/26, of which 10,930 (66%) were "financial issues", mainly arrear levies; field verification teams issued 8,298 letters and 732 non-compliance notices; CSOS levy billed R414.3m, up 33%; R184.7m of prior-year CSOS levy payments unallocated because of wrong references (CSOS AR 2025/26) | 2017→2026 | A clear "why pay": stay off the non-compliance list and win arrears cases. An arrears pipeline that ends in a CSOS application with the evidence an adjudicator wants. Clean levy schedules and references, which CSOS has publicly said it lacks |
| 3 | **Managing agents are regulated property practitioners** (PPA since 1 Feb 2022; a separate managing-agent Fidelity Fund Certificate since Feb 2024; 1,119 managing-agent FFCs issued in 2025/26) | 2022→ | Trustees can check the agent's FFC and hold them to the mandate. We found **no evidence** that agents are leaving small schemes; the gap is oversight, not an exodus |
| 4 | **Insurance is dearer and wants maintenance evidence.** Building rates "from 0,065% of the insured value right up to 1%" in 2024; insurers expect proof of roof and waterproofing maintenance and may refuse water-ingress claims without it (Trafalgar, Aug 2024); Santam R430m net weather losses in Q1 2026 | 2022→2026 | The maintenance log, the plan, the valuation and the claim file become a premium and a claims lever, and a reason for brokers to partner |
| 5 | **Instant payments at scale.** PayShap passed 1 billion transactions on 18 June 2026, at more than 60 million a month; PayShap Request since late 2024. Open finance is not mandated; bank feeds from the big four are not available | 2023→2026 | Levy collection that reconciles itself by unit reference, later. Today: statement import (CSV/OFX/MT940), never a promise of live feeds |
| 6 | **WhatsApp is how South Africa talks** (about 94% of internet users); per-message pricing since 1 July 2025 makes utility messages cost about USD 0.0076–0.0095 each | Jul 2025 | Statements, reminders, notices, maintenance updates and trustee approval prompts where people already are, for well under USD 1 a month for a 20-unit scheme |
| 7 | **AI that reads documents** is now standard in competing products (PayHOA, Vantaca, Unitify, MyStrata) | 2024→2026 | A photographed invoice coded to the budget line and plan item; a policy wording searched for "who pays the excess", with the clause cited; draft minutes. Always with a trustee's sign-off |
| 8 | **Remote meetings and electronic records are lawful.** Remote attendance counts as present if accessible, two-way and identifiable (PMR 17(10)–(11)); records may be electronic (PMR 27(8)); WhatsApp round-robin resolutions can be valid if "properly documented and archived" (Estate Living, 2024) | 2016→ | Run the AGM, proxies, quorum and votes online, and keep the record that survives |
| 9 | **Energy:** load shedding is over (560+ days by 30 Nov 2026) but tariffs rise about 9% a year | 2025→2026 | Utility recovery and solar decisions still need governance; power cuts are **not** a driver any more |
| 10 | **A wave of new SA trustee tools** (VulaKomplex R499/month, MyStrata R15–R35/unit, Regalis from R45/unit, Lexpro, Unitify) | 2025–26 | Proof of demand and a race. Tally must win on compliance depth, arrears-to-CSOS, insurer-grade records, two-person money control and agent oversight, not on price |

One more change matters and is not in the research table because it happened in the last six weeks: **CSOS's board was dissolved on 6 November 2026 and an administrator appointed** (law.md §9). Expect slower CSOS processes in 2027. That makes evidence that settles disputes before CSOS more valuable, not less.

## The market opportunity

**How many.** CSOS registers about 38,000 community schemes (37,585 on its billing system at 31 March 2026); CSOS puts the whole universe at "around 70 000" but calls that number unreliable. Sectional title schemes are the largest type, privately estimated at about 56,000 (2023) to about 66,000 including commercial (2022). There are about 870,000 sectional title units (derived from Lightstone's 12.4% of about 7 million residential properties). The last official count, 44,052 schemes and 626,926 units in 2005, gives **an average of about 14 units per scheme**. Tally's 10 to 40 band is therefore the typical scheme, not a niche ([market.md](research/market.md) §1).

**What we do not know.** No public source splits schemes by size or by self-managed versus agent-managed. The size split sits in the Deeds sectional-scheme register (resold by Lightstone and AfriGIS); the management split sits in CSOS Connect's agency profiles. Both are cheap to buy or request, and both come before a pricing commitment ([Test](#test-how-we-learn-whether-it-works)).

**Who buys and what they pay today.**

| Segment | Who decides | What they use today | What it costs | What it leaves undone |
|---|---|---|---|---|
| **A. Self-managed, 10–40 units** (core) | 2–5 volunteer trustees; one "does the books" | Bank app, Excel or Google Sheets, a bookkeeper on Xero (R485–R1,195/month) or Sage, WhatsApp, a broker, an auditor at year-end | Bookkeeper (Mopanie sample: R30,000 a year); audit "around R10k" ([V 9.3]); Xero subscription | No PQ levies, no admin/reserve split, no interest by resolution, no final notice, no plan, no AGM, no claims trail. Everything joins in one tired person's head |
| **B. Agent-managed, 10–40 units** | Trustees appoint the agent; the agent chooses the software | The agent's portal (WeconnectU, MRI) and monthly pack | R95–R170+ per unit per month; Earthzone published R105/unit under 50 units with a R2,500 monthly minimum, excl. VAT. For 24 units: R2,520 + VAT = **R2,898 a month, about R34,776 a year**, before extras (course.md §11.1, derived) | No independent trustee view of the money, the arrears by owner, the payments or the agent's FFC |
| **C. Micro, under 10 units** | One or two owners | Ad hoc; often unregistered | Near zero | Compliance |
| **D. Small agencies** | Principal of a 1–5 person agency | WeconnectU, MRI, Sage + Excel; now VulaKomplex, MyStrata, Regalis | Agent-side tools | A later segment for the same engine |

**Software that already exists** (competitors.csv, verified 2026-12-17):

| Product | For whom | Price | What we did not see |
|---|---|---|---|
| WeconnectU | Managing agents | Not published | A trustee or self-managed tier |
| MRI (Property Central / PMX) | Managing agents | Not published | Same |
| VulaKomplex | Self-managed and agents | R499/month up to 50 units + R5/unit above | Reserve test, PMR 22 plan, final notice, CSOS pack, claims |
| MyStrata | Trustees, self-managed, agents | R15 / R25 / R35 per unit per month | The arrears route to CSOS; AGM by the PMR |
| Regalis | Agents and trustees | From R45/unit/month excl. VAT | Meetings, claims, maintenance responsibility |
| Lexpro (trustee push, Apr 2026) | Volunteer trustees | Not published | Not verifiable |
| Unitify | Managers and trustees | Free; $1; $3 per unit | STSMA and CSOS depth |
| PayHOA (US), StrataBody (AU), BlockHub52 (UK) | Self-managed abroad | USD 49–54/month (1–25 units); A$49–69/month up to 14 lots; £5/flat/month | South African law |

**The size of the prize, honestly.** If even 20,000 small sectional title schemes exist and 10% adopt at R400 a month, that is R9.6m a year ([market.md](research/market.md) §9, arithmetic on assumptions, not a forecast). Software alone is a modest business. The levers that make it larger are the money flowing through schemes (an illustrative R16–R26 billion a year of sectional title levies, resting on an assumed average levy), collections on that flow, insurance partnerships and agent oversight. This concept prices for the software and keeps the levers as later options.

**Where the market is not served** ([market.md](research/market.md) §7): trustee-first, compliance-first software is new and thin; the jobs that cause CSOS non-compliance (no AGM, unapproved or unaudited AFS, unsigned minutes) are not what products lead with; arrears are 66% of disputes but tools stop at reminders; insurance and maintenance are disconnected; and agent-managed schemes have no independent trustee view.

**Who else could close the gap.** The new SA entrants are already trying and are the real competition; Tally must win on depth and trust, not price. WeconnectU or MRI could add a trustee tier but would undercut their agent customers. Banks have no product and open finance is not mandated. Insurers, brokers, payment providers and accounting firms are more likely partners than rivals. CSOS sets the formats and, through its legislative review, may raise the compliance bar, which helps a compliance-first product ([market.md](research/market.md) §8).

## How the work is really done

### The field, for a newcomer

A **sectional title scheme** is a building or group of buildings divided into **sections** that people own, plus the **common property** they own together in undivided shares: the land, the roof, the outside walls, the gardens, the driveways, the shared pipes. A section together with its share of the common property is a **unit**. Each section has a **participation quota** (PQ), a percentage to four decimals fixed on the registered sectional plan (for a residential scheme, its floor area divided by the total). The PQ decides three things: an owner's share of the levies, the value of their vote, and their share of the common property (STA s32; STSMA s11).

Every owner is automatically a **member** of the **body corporate**, a legal person that comes into being when the developer sells the first unit (STSMA s2). The body corporate must keep an **administrative fund** for running costs and a **reserve fund** for future maintenance, repair and replacement, with separate books and separate interest-bearing bank accounts in its own name (STSMA s3(1)(a)–(b); PMR 21(4), 26(1)(b)). It raises **levies** from the owners by PQ, insures the buildings to replacement value, maintains the common property, keeps records and enforces the rules.

The owners elect **trustees** at the **annual general meeting** (AGM), which must be held within four months of the financial year-end (PMR 17(1)). The trustees exercise the body corporate's powers. They need not be owners, are usually unpaid volunteers, stand in a fiduciary relationship to the body corporate and are personally liable for losses caused by a breach of that duty (STSMA s8). Many powers can be used only "on the authority of a written trustee resolution": charging interest, raising a special levy, delegating a power with a rand cap (PMR 21(3)). Trustees may hire a **managing agent**, a registered property practitioner who works "under the supervision of the trustees" (PMR 28(5)). The agent does the work; the responsibility stays with the trustees. "the managing agent only manages but ultimate responsibility stays with the trustees" (a forum member, MyBroadband, 15 Apr 2015).

Five bodies of law govern the work: the **Sectional Titles Act** 95 of 1986 (property and registration), the **Sectional Titles Schemes Management Act** 8 of 2011 (STSMA, how schemes are run) and its 2016 Regulations with the **Prescribed Management Rules** (PMR 1 to 31) and **Prescribed Conduct Rules** (PCR 1 to 8), the **Community Schemes Ombud Service Act** 9 of 2011 (CSOS, which resolves disputes, approves rule changes and collects its own levy and annual return), the **Property Practitioners Act** 22 of 2019 (agents) and **POPIA** (personal information). The research digests them in law.md and lists 117 concrete obligations in obligations.csv. The [field course](../domain/course.md) teaches the job from the beginning.

**The rhythm of a small scheme.**

- **Every week, an evening:** check both bank accounts, post receipts, log new maintenance reports and move open ones on, answer owners in writing, file invoices and photos, approve payments as second signatory.
- **Every month:** the levy run on the 1st; match the bank statement to the levy roll; send statements, reminders and final notices; pay the municipality, contractors and insurance; move the reserve levy to the reserve account; reconcile both accounts; quarterly, pay the CSOS levy.
- **Every month or two:** a trustee meeting: arrears owner by owner, open work orders and claims, budget against actual, reserve spending against the plan, resolutions due for review.
- **Every year** (for a 28 February year-end): update the 10-year plan and check the valuation (Nov–Dec), draft budgets and test the reserve (Dec–Jan), CSOS levy (30 Jan, 30 Apr, 30 Jul, 30 Oct), optional interim increase of up to 10% (Feb), year-end (28 Feb), books to the auditor (Mar), AFS signed and the AGM notice (Apr–May), the AGM, the CS 2 return and the audited AFS by the end of June, minutes within 7 days, the levy notice within 14 days of the budget, the tax return.

### One real case, start to finish: the November 2026 levy month at Mopanie Gardens (sample)

Mopanie Gardens (sample) is a 24-unit walk-up in Lynnwood, Pretoria: eight 70 m² sections (PQ 0.0350), twelve 85 m² (0.0425) and four 105 m² (0.0525), summing to 1.0000. Its financial year runs from 1 March to the end of February. Three trustees run it: **Lerato Mokoena** (chair, section 21), **Pieter van Wyk** (finance, section 5) and **Anele Dube** (maintenance, section 16). It has been self-managed since 2025, when the trustees declined to renew the agent's agreement; an external bookkeeper, **Kgomotso Ledwaba**, captures the books with view-only bank access. All of them are fictional. The full case, checked to the cent, is [one-case.md](../domain/one-case.md).

**What was already decided.** At the AGM on 18 June 2026 the owners approved an admin budget of R483,600 (R480,000 to be raised by levy after R3,600 of bank interest) and a reserve budget of R86,400 (AGM-2026-04), the 10-year plan (AGM-2026-05) and the insurance schedule with R10 million public liability and R250,000 fidelity cover (AGM-2026-06). The reserve figure is the higher of two tests: the Regulation 2 floor (the reserve of R96,000 was 21.2% of last year's R452,000 admin contributions, below 25%, so at least 15% × R480,000 = R72,000) and the plan's need under PMR 22(2) (four items: painting and waterproofing R60,000 a year, gates and security R8,000, roofs R9,000, paving R9,400; total R86,400). On 25 June the trustees raised the levies by written resolution (TR-2026-06), set interest at 1.5% a month with a collection policy (TR-2026-07) and granted three delegations with rand caps (TR-2026-08). The PMR 25(1) levy notice went to every owner the next day.

**The levy.** Each month a 70 m² section pays R1,400.00 admin + R252.00 reserve + R18.00 CSOS levy = **R1,670.00**; an 85 m² section R1,700.00 + R306.00 + R24.00 = **R2,030.00**; a 105 m² section R2,100.00 + R378.00 + R32.00 = **R2,510.00**. The CSOS levy is the lesser of R40 or 2% of the admin levy above R500 (CSOS Regs reg 11(3)(a), on CSOS's admin-only reading). The month's levy roll totals **R47,760.00**: R40,000 admin, R7,200 reserve, R560 CSOS.

**The month, day by day.**

| Date | What happens | Document or entry |
|---|---|---|
| Sun 1 Nov | The levy run posts 72 charges (24 sections × admin, reserve, CSOS) on the authority of TR-2026-06. Seven checks pass first: PQs sum to 1.0000; admin = R480,000 ÷ 12; reserve = R86,400 ÷ 12 and ≥ both tests; CSOS by formula; totals foot; one registered owner per section; only lawful charge types | Levy run LR-2026-11, R47,760.00 |
| Mon 2 Nov | Due date: the 1st was a Sunday, and the levy notice said "next business day". 23 credits land in the admin account. The insurance debit order of R10,000 goes out | Bank statement lines |
| Tue 3 Nov | Statement imported. 21 credits match by reference and amount. Section 3 paid R1,000 of R1,670 (part payment); section 22 paid R3,000 against R2,510 (R490 overpayment). "MG81" (no section 81 exists) is suggested as section 18 from the payer name and six months' history, and confirmed. "NOV LEVY" from T NKOSI fits twelve sections by amount and is left unallocated | Allocations at value date 2 Nov; unallocated list |
| Wed 4 Nov | Reminders to section 3 (R670 short) and section 7 (two instalments behind) | Logged reminders |
| Thu 5 Nov | Mr Nkosi confirms by email that "NOV LEVY" is section 11's. Allocated at value date 2 Nov: he was not late. Four contract payments loaded by Pieter, released by Lerato | Allocation; payments P2–P5 under D1 |
| Tue 10 Nov | Reserve transfer of R7,200 loaded and released. **PMR 25(2) final notice** to Mr Naidoo (section 7) at his elected email address, not to his tenant: pay R3,379.39 immediately (R3,340.00 levies + R39.39 interest to date), interest of R1.68 a day from 11 November, recovery action if unpaid by 24 November | P6; FN-2026-011 |
| Thu 12 Nov | 06:40: section 14's geyser bursts in the roof space; water comes through section 9's ceiling. Made safe, photographed, reported at 07:05. Policy checked: geysers covered, one R2,000 excess per geyser event. Claim lodged the same day | INC-2026-031; broker claim LB-26-4471 |
| Fri 13 Nov | The insurer's plumber replaces the 150-litre geyser to SANS 10254 with a new certificate of compliance | Invoice R11,800 |
| Mon 16 Nov | Ceiling quote for section 9: R6,400. Section 3 pays the R670 balance | Quote; credit |
| Tue 17 Nov | The assessor inspects and is shown the old installation's 2019 CoC from section 14's component record | Assessor's report |
| Fri 20 Nov | City of Tshwane account R6,000 paid | P7 |
| Tue 24 Nov | Day 14 after the final notice. Section 7 still unpaid | Final notice expired |
| Wed 25 Nov | Insurer approves R18,200 − R2,000 excess = R16,200 on receipt of the signed acceptance of loss and invoices | Approval letter |
| Thu 26 Nov | Trustee meeting, 3 of 3 present. Five resolutions: note October's pack; ratify the claim, two trustees to sign the AOL, request the excess from section 14's owner, pay the contractors against the claim; offer section 7 an acknowledgement of debt by 7 December, failing which lodge a CSOS application; hold section 22's credit; start the AGM pack and valuation quotes | TM-2026-11/1 to /5; signed AOL; excess request ER-2026-031 |
| Fri 27 Nov | Plumber paid R11,800 to the claim control account, not the plumbing budget line | P8 |
| Mon 30 Nov | Interest posted: section 7 R48.79, section 3 R4.36. Bank interest: admin R300, reserve R780. Bank charges R400. Month closed | Interest entries |
| Tue 1 Dec | Month-end pack issued to the trustees | P-2026-11 |
| Thu 3 Dec | Minutes distributed (7 days, PMR 9(e)). Ms Botha's 7-day proof deadline for the excess. Ceiling repair booked | Minutes TM-2026-11 |

**Where the month ends.** Every figure agrees: levy receipts R46,580.00 equal the bank's levy credits (R46,880.00 less R300.00 interest); nothing is unallocated; the owners together owe R2,927.39 (section 7 R3,413.03, section 3 R4.36, section 22 a credit of R490.00), which equals the age analysis; the admin account closes at **R38,295.00** and the reserve account at **R165,480.00**, both equal to the bank statements; the reserve has received nine months of R7,200 (on plan); the claim control shows R11,800 paid out against R16,200 due from the insurer and R2,000 from Ms Botha, with R6,400 committed, so it will net to zero. Twenty-two separate checks pass ([one-case.md](../domain/one-case.md) Part 10).

### Where it gets hard

The clean month hides eight decisions where a volunteer, alone with a spreadsheet, usually goes wrong. Each one is a requirement for Tally, and each has a real-world price ([one-case.md](../domain/one-case.md) Part 11).

1. **Value date, not match date.** Sections 11 and 18 paid on time with wrong references. If interest runs from the day someone matched the money, two paying owners are charged interest and sent reminders. Left unmatched for three months, section 11 would show R6,267.51 "owing", R177.51 of it interest on money the scheme already had.
2. **Interest needs its paper.** Without the written trustee resolution (TR-2026-07) and the rate in the levy notice, interest is unauthorised. In *Monte Carlo BC v an owner* (CSOS 6733/KZN/22) the scheme claimed **R115,580.46**; no interest resolution was produced, "it is not clear what the actual arrear amount is", and the whole claim was refused.
3. **The final notice is the gate.** Recovery action needs a PMR 25(2) notice with three exact statements and 14 days. Mopanie's own policy waited for a second missed instalment, which cost a month. If nobody sends it, section 7 owes **R14,282.02** by May 2027 and the clock restarts when the attorney finally sends one. *Bondi* (R50,974.31 of levies, Oct 2018–May 2019) took more than six years to reach a sale order.
4. **The excess is not a levy.** Posting the R2,000 to Ms Botha's levy account without her written consent breaches PMR 25(5), and interest on it is unauthorised too. Charging Mr Molefe a second excess for his ceiling is exactly what owners complain of: "How can one justifying paying two excesses for a burst geyser?" (a reviewer, Hellopeter, 9 May 2022).
5. **The claim must be finished.** If the AOL and invoices do not go back, the scheme pays R18,200 from the admin fund: 45.5% of a month's admin levies, one and a half times the year's plumbing budget. In *an owner v Kalbarri BC* (CSOS06276/KZN/22) a claim was rejected because "the signed AOL and repairs invoices were not forthcoming".
6. **Two people move money.** If the bank's dual authorisation is dropped "for small amounts", one person can move R203,775 at month-end, reserve included. Constantia Sectional Title Managers held money for about 450 schemes; CSOS later put the loss at about R80 million.
7. **The reserve transfer happens every month.** Skip it and the money is spent on running costs, the auditor reports it, the Reg 2 15% floor returns next year, and the R420,000 painting item arrives with the money not there. That is the special levy owners resent: "your levies should have been at a level to take this into account anyways" (a forum member, MyBroadband, 12 Sep 2017).
8. **The tenant is not the debtor.** Removing Ms Mahlangu's gate access to "make Mr Naidoo pay" is unlawful self-help. At Parklands in 2024 a paying tenant was locked in for more than 24 hours on a 2018 trustee resolution nobody had reviewed: "We are literally prisoners in our own home." The lawful route is a CSOS order redirecting the rent (CSOS Act s39(1)(f)).

The case also did not exercise several things the product must handle, and that this concept designs for: a special levy, an interim increase and back-dated adjustment, a sale with a clearance certificate, a CSOS dispute to an order, a rule change to the CSOS certificate, an AGM without quorum, an urgent reserve payment, and a scheme with a managing agent ([model.md](../domain/model.md) §14).

## Empathise: what they live with

### The real cases, with what they cost

| Case | What happened | Elapsed | What it cost | The broken join |
|---|---|---|---|---|
| **Bay Ridge, Ballito** (CSOS 8183/KZN/23) | A leak-detection report named unit 34's balcony and drain in January 2021. The rule already made balconies the owner's. The agent "informed respondent"; nothing happened. The owner below went to CSOS herself in October 2023 | 37 months to an order (28 Feb 2024), repair deadline 30 Apr 2024 | **R70,000** held back from the downstairs owner's sale; "uncertain … if a claim was lodged with the insurance" | Incident → notice → deadline → repair → recovery |
| **Bondi, Roodepoort** | Eight months of unpaid levies, summons, default judgment, *nulla bona*, executability, a refused R2,000-a-month offer, the High Court | Oct 2018 → Jan 2025, more than six years | **R50,974.31** of levies, plus interest and legal costs not reported; every other owner carried the gap | Arrears → notice → decision → legal, across years |
| **Monte Carlo BC v an owner** (CSOS 6733/KZN/22) | Arrears claim; no written interest resolution; no full statement history | — | **R115,580.46** refused in full | Resolution → interest → statement |
| **Kalbarri** (CSOS06276/KZN/22) | Storm claim straddled a change of trustees and portfolio manager; AOL and invoices never sent | Apr–Dec 2022 | Claim rejected; CSOS had no jurisdiction over the insurer | Claim → handover |
| **an owner v a trustee** (CSOS 5370/KZN/22) | A meeting adjourned for "no quorum"; nobody had the signed attendance register | Sep–Dec 2022 | Owner could not prove 57% had attended | Meeting → register → minutes |
| **Zelrich BC v an owner** (CSOS5461/FS/22) | Consent to a balcony louvre with a photo of the scheme standard attached; owner built something else | 2021–2023 | Scheme **won**: removal in 60 days | Consent with conditions, on file |
| **Constantia STM; West Rand agent** | Agent spent money held for about 450 schemes; again in 2023 with about 114 | 2010–2011; 2023 | About **R80 million** (CSOS); R10m of municipal money not paid over; sales blocked; Fidelity Fund claims "can take 4 to 7 years" | Agent's system → trustees' view |
| **The Straight** ([2025] ZAGPJHC 2) | 25 months of arrears including electricity the scheme had already paid Eskom | Feb 2021 → Jan 2025 | **R107,940.63**, of which R16,610.68 electricity; risk of "a disconnection of electricity supply to all the units" | Levy and utility arrears, tracked apart and together |
| **Parklands, Cape Town** | A 2018 resolution used in 2024 to lock in a paying tenant over her landlord's arrears | 6 years unreviewed | Reputation, liability; reversed after press questions | Resolution register → review → law check |
| **Charlemagne's** (IOL, Feb 2026) | A debt since at least 2011 grew past R1.4m; the scheme chose sequestration; dismissed with costs | 15 years | **R1.4m** owed and adverse costs | Arrears history → next sensible step |

### The daily struggles

**Nobody wants the job, and those who take it burn out.** "The others just don't want the responsibility anymore especially since we self manage." (a forum member, MyBroadband, 25 Nov 2021). "For the last 5 years I have been the sole active trustee with two other "ghost" trustees" (a forum member, MyBroadband, 8 Jan 2025). New demands make it worse: "SARS now requires personal and specific information about each trustee" … "The frustrating part is that it's already difficult getting people to volunteer their time for a thankless job." (a forum member, MyBroadband, 13 Jul 2026). And the reply: "I would also pull out." (a forum member, MyBroadband, 13 Jul 2026).

**They do not know the law, and the law is unforgiving.** "Problem with trustee boards is that they're volunteers...with mixed skillsets and limited time." (a forum member, MyBroadband, 12 Sep 2017). "Trustees generally don't know all the ins-outs of laws & regulations" (a forum member, MyBroadband, 12 Sep 2017). Owners disagree in public about the rule itself: "The trustees can decide on the special levy without the other owners." against "Special general meeting or extraordinary general meeting required for a special levy." (two forum members, MyBroadband, Nov 2011). The trustees were right; neither side could be sure.

**Arrears grow unseen.** "The old managing agent allowed owners to fall 3 or 4 years behind with their levy." … "More than R1m was owing." (a forum member, MyBroadband, 21 Oct 2024). Paying owners feel it as unfairness: "Pay the special levy but make sure that non-payers pay their levies." (a forum member, MyBroadband, 21 Nov 2011). Debtors feel it as coldness: "No communication whatssoever but can send you letter of demand for late payments" (a reviewer, Hellopeter, 18 Jun 2022).

**Owners cannot see where the money goes.** "I would like to reiterate my request for a clear and fully itemised breakdown of all expenses." (a reviewer, Hellopeter, 4 May 2026). "At this stage I have no idea what they are doing with the funds and no justification." (a forum member, MyBroadband, 12 Sep 2017). "Also, can the managing agent just add new charges to the statements." (a forum member, MyBroadband, 12 Sep 2017). "the math is not math-ing." (a reviewer, Hellopeter, 23 Oct 2026).

**The building falls between owners.** "the boundary of common vs non-common property is sometimes very vague" (a forum member, MyBroadband, 17 Jan 2022). "Top floor didn't chose to have the shower leak, bottom floor needs things fixed." (a forum member, MyBroadband, 15 Feb 2022). "It helps to get photos and monitor every step in the process." (a forum member, MyBroadband, 17 Jan 2022). "For R4500, it may just be less hassle to pay it (in anger, no doubt) than to contest it." (a forum member, MyBroadband, 17 Jan 2022).

**Meetings fail.** "Last AGM only 8 people turned up. The quorum is 10." (a forum member, MyBroadband, 20 Feb 2022). "incredibly low owner participation with proxies given to the 5 or 6 people who attend" (a forum member, MyBroadband, 2 Jun 2024). "my complaint is that my requests to be notified of meetings are ignored" (a forum member, MyBroadband, 2 Jun 2024).

**Handover breaks.** "Auditors have presented financials that were a shambles" … "because the AGM was not held when it should have been" … "the new Trustees were expected to sign off on numbers" (a forum member, MyBroadband, 21 Oct 2024). When the last trustee goes, the bank writes: "As there is no remaining trustee left, the owners of this sectional title property must elect new trustees." (quoted by a forum member, MyBroadband, 13 Jan 2016).

**With an agent, trustees lose sight.** "they drag their feet and take weeks or months to complete even the most simple of tasks." (a forum member, MyBroadband, 15 Apr 2015). "Calls and Emails go unanswered." (a reviewer, Hellopeter, 31 Aug 2026). "the same company that drafts and circulates the records also decides who may see them" (Annerize Kolbé, Daily Maverick, 15 Nov 2025). With a pooled account "it is impossible for trustees to exercise direct control." (Graham Paddock, 2014, expert).

### Where the systems do not join up

A small scheme runs on a bank app, a spreadsheet or a bookkeeper's package built for businesses, a WhatsApp group, an email inbox, a lever-arch file in a trustee's spare room and the memory of whoever has been there longest. None of them knows about the others. Six joins fail ([how-they-live.md](research/how-they-live.md) §3.4, §4.3):

1. **Bank ↔ levy roll ↔ arrears ↔ letters ↔ legal.** The bank knows who paid, but not whose section a reference belongs to. The spreadsheet knows the levy, but not the value date. Nobody knows which notice went when.
2. **Plan ↔ reserve ↔ budget ↔ special levy.** The building's condition is in photos and contractors' heads; the plan, if any, is a one-page table; the reserve is set to the minimum; the special levy arrives as a shock.
3. **Incident ↔ claim ↔ repair ↔ excess.** The report is on WhatsApp, the policy with the broker, the invoice in an inbox, the excess in a dispute.
4. **Meeting ↔ minutes ↔ resolution ↔ action.** Decisions are taken in a meeting or a WhatsApp thread and nobody tracks them to done or reviews them.
5. **Rule ↔ complaint ↔ notice ↔ hearing ↔ CSOS.** Enforcement depends on evidence nobody filed.
6. **Agent's system ↔ trustees' view.** Trustees are legally responsible for money and work they cannot see.

Underneath all six is **evidence**: who, when, with what proof, which notice, on what date. Today it leaves when the trustee leaves.

## Personas

Ten roles, one persona each. Each persona is an archetype: the Mopanie people are fictional (sample), and the others are composites. Their words in quotation marks are **real public statements** quoted exactly with their source (public-voices.md); the headline line of each persona is the thing they would say, written for this document. No interviews have been held, so every persona is a hypothesis to test.

### The self-managing chair: "If it isn't written down, I can't defend it"

**Lerato Mokoena (sample), chair of Mopanie Gardens, owner of section 21.** Mid-forties, works full-time in HR for a provincial department, owns her flat with a bond, has been a trustee for three years and chair since the 2025 decision to drop the managing agent. She became chair because she asked the most questions at an AGM.

**Her working life.** She is the scheme's phone number. Owners WhatsApp her at 21:00 about the gate, the dog in block B, the water on the stairs. She chairs the monthly trustee meeting on the last Thursday, signs as second trustee on payments, signs the AOL on claims and the clearance certificate on sales, writes the trustees' report for the AGM, deals with the broker at renewal, and calls the general meetings.

**A typical week.** Monday: approve four contractor payments on the bank app that Pieter loaded. Wednesday evening: two owner complaints (a parking dispute; a leak) answered by WhatsApp because there is nowhere else. Thursday: chase a minute she promised to sign. Saturday: walk the property with Anele because the painting item in the plan needs re-pricing.

**Pains.** She cannot find the 2023 resolution on pets when a new owner asks. She worries that a decision taken on the trustees' WhatsApp group will not hold. She dreads the AGM because quorum is never certain and the proxy forms come back wrong. She knows an owner could ask CSOS to void a decision within 60 days and is not sure every decision would survive.

**Goals.** Decisions that stand up; owners who trust the trustees; an AGM on time; enough help that someone will stand as chair after her.

**What she uses.** WhatsApp (two groups: trustees and owners), Gmail, the bank's app as second signatory, a Google Drive folder the old agent handed over, Word for minutes.

**What she decides.** The agenda, whether a matter needs a resolution, how to answer a complaint, when to call an SGM, who signs.

**What she is judged on.** By owners: whether the levy goes up and whether the building looks cared for. By CSOS: whether the meeting was quorate, the notice right and the minutes signed. By herself: whether she would be embarrassed if it all came out.

### The trustee-treasurer: "Who paid, who didn't, and can I prove it?"

**Pieter van Wyk (sample), finance trustee of Mopanie Gardens, owner of section 5.** Fifty-eight, a retired bank credit manager. He is "the money one" because he was the only volunteer who could read a reconciliation.

**His working life.** He runs the levy roll, imports the bank statement, matches 24 credits by eye against a spreadsheet, sends reminders and final notices under his delegation (D3), loads every payment for a second trustee to release, moves the reserve levy each month, keeps the CSOS levy schedule, prepares the month-end pack, briefs the bookkeeper and answers the auditor.

**A typical month.** 3rd: download the CSV, match, chase two wrong references. 4th: reminders. 10th: final notices and the reserve transfer. Mid-month: municipal account and contractors. Month-end: interest, close, pack. Four to six evenings, more in AGM season.

**Pains.** Wrong references ("MG81", "NOV LEVY") that cost an evening. Interest he has to calculate by hand to the day for a final notice. The fear that he sent a reminder to someone whose money was already in the bank. Owners who query R4.36 of interest. A bookkeeper who sees only the bank statement and not the arrangement agreed on WhatsApp. The age analysis rebuilt from scratch for the auditor every March.

**Goals.** Books that agree to the cent every month; arrears that never grow unseen; a pack the other trustees actually read; not being the only one who understands the numbers.

**What he uses.** The bank's business app and CSV export, a ten-year-old Excel workbook with one tab per year, Word templates for notices copied from the old agent, email.

**What he decides.** Allocations, when a reminder goes, the figures in a final notice, which payments to load, what goes in the pack. He proposes; the trustees resolve.

**What he is judged on.** The audit opinion; whether an adjudicator accepts the statement; whether owners believe the numbers. "the math is not math-ing." (a reviewer, Hellopeter, 23 Oct 2026) is the review he never wants written about his scheme.

### The trustee in a scheme with a managing agent: "It's our money and our liability, but I can't see it"

**Jabu Khoza (composite), trustee of a 32-unit block in Durban with a managing agent.** Forty, an engineer, elected after complaining about the gardens. The agent bills, collects, pays suppliers and prepares the AGM pack. The trustees meet the portfolio manager four times a year.

**His working life.** He reads the agent's monthly pack (a PDF with a total arrears figure), approves quotes the agent forwards, fields owners' complaints that the agent does not answer, and sits in the AGM the agent chairs.

**Pains.** He cannot see the bank balance himself; the money may sit in the agent's trust account. The pack shows total arrears but not who, how old or what was done. Maintenance "drag[s] their feet and take weeks or months to complete even the most simple of tasks." (a forum member, MyBroadband, 15 Apr 2015). He has read about Constantia and the West Rand agent and knows CSOS said trustees must "authorise all payments themselves" (CSOS media statement, 11 May 2023). He does not know whether the agent's Fidelity Fund Certificate is current.

**Goals.** See the scheme's own money; approve every payment; know the arrears owner by owner; hold the agent to dates; decide on renewal with facts.

**What he uses.** The agent's owner portal (read-only, the agent's view), email, WhatsApp.

**What he decides.** Approvals, the mandate, renewal, escalation, whether to go self-managed.

**What he is judged on.** By owners, for anything the agent does wrong: "the managing agent only manages but ultimate responsibility stays with the trustees" (a forum member, MyBroadband, 15 Apr 2015).

### The newly elected trustee: "Don't make me sign numbers I can't check"

**Thandi Mthembu (composite), elected at her first AGM in a 16-unit townhouse complex in Centurion.** Thirty-two, a pharmacist, two years in the scheme. Two of the three trustees resigned at the AGM; she and one remaining trustee now hold it.

**Her first month.** She inherits a box of files, a WhatsApp group, a bank mandate still in the old chair's name, an AGM whose minutes nobody has written, an open geyser claim, two owners in arrears with no notes on what was done, and the trustees' report she must sign for a year she was not there.

**Pains.** "Auditors have presented financials that were a shambles" … "the new Trustees were expected to sign off on numbers" (a forum member, MyBroadband, 21 Oct 2024). She does not know which resolutions are still in force, what the delegations are, when the CSOS return is due, or what the insurer is waiting for.

**Goals.** A handover she can check; a list of what is open; to learn the job without a R4,000 course; not to be personally liable for her predecessors' mistakes.

**What she decides.** Whether to sign; what to fix first; whether to appoint an agent.

**What she is judged on.** Getting the scheme through its first year with her name on it.

### The owner: "Just show me what I'm paying for"

**Ms N. Khumalo (sample), owner of section 3 at Mopanie Gardens.** Lives in her flat, pays by EFT on the 1st, occasionally short when money is tight. In November she paid R1,000 of R1,670 and the rest on the 16th, and was charged R4.36 of interest.

**What she lives with.** Statements she cannot read; a levy that rises each June without a clear reason; WhatsApp group arguments; a feeling that "Everything is done by the trustees which I am not happy about." (a forum member, MyBroadband, 30 Mar 2015).

**Goals.** An itemised statement; to know why the levy went up; to report a problem and see it fixed; to know what was decided; not to be shamed.

**When the owner is in arrears.** Some owners cannot pay. "can the body corporate switch off the electricity" asked one owner of a pensioner able to pay only half the levy (a forum member, MyBroadband, 20 Apr 2024); the answer the law gives is no. The owner in arrears needs to be told clearly and privately what is owed and why, offered an arrangement, and treated the same as everyone else. They keep their vote unless an order has gone unpaid (PMR 20(2)(a)), and nobody may post their name in the group (TPN 2024, in money.md §4.4).

**What she is judged on.** Nothing, which is why she rarely comes to the AGM.

### The owner-landlord and the tenant: "I live elsewhere" / "I pay my rent, leave me out of it"

**Mr S. Naidoo (sample), owner of section 7, a landlord who lives in Johannesburg,** and **Ms P. Mahlangu (sample), his tenant.** Sectional title was the choice of 66% of individual buy-to-let investors applying for home loans in Q4 2025 (ooba, in why-now.md §8), so landlords are a large part of every scheme.

**Mr Naidoo.** He elected an email service address in writing. He has not paid October or November. He rarely reads scheme emails, never attends meetings and gives no proxy. He wants the rental left alone and the debt kept between him and the trustees. He receives the final notice by email and on paper at the section.

**Ms Mahlangu.** She pays her rent in full to Mr Naidoo. She reports most of the maintenance problems because she lives there. She must keep the conduct rules "notwithstanding any provision to the contrary contained in any lease" (PCR 7(4)) and gets occupier notices at the section (PMR 4(6)). She owes the body corporate nothing. If CSOS orders it, she pays her rent to the body corporate instead of her landlord until the arrears are cleared, and that discharges her lease obligation (CSOS Act s39(1)(f)). What she fears is Parklands: "We are literally prisoners in our own home." (Yvette Olivier, tenant, TimesLIVE, 14 Jul 2024).

**What they need from Tally.** For him: a private statement, a clear notice, an arrangement offer, a proxy by link. For her: the rules, a way to report a problem, the notices that concern occupiers, and never a debt that is not hers.

### The external bookkeeper: "Give me clean data and I'll give you clean books"

**Kgomotso Ledwaba (sample), freelance bookkeeper for Mopanie Gardens and six other small schemes.** Paid R2,500 a month by Mopanie. View-only bank access; no payment rights; never holds proxies (she may count as a "managing agent" under Regs reg 1, so she must not, PMR 20(6)).

**Her working life.** She captures each scheme's bank statements into Xero or Sage, keeps the trial balance, prepares the year-end file for the auditor. Her tools were built for businesses: no PQ levies, no per-owner statements, no interest at the scheme's rate, no reserve fund split. She only sees the bank statement: "Does not know about the leak, the AGM resolution or the payment arrangement agreed on WhatsApp" ([how-they-live.md](research/how-they-live.md) §3.3).

**Goals.** One place per scheme with the levy roll, the allocations, the funding basis of each payment and the resolutions; a journal export to her ledger; fewer queries to trustees.

**What she is judged on.** The auditor's queries and the trustees' trust. **What Tally means for her:** a workbench across her schemes, and a reason to recommend it.

### The managing agent: "Small schemes are a lot of work for the fee"

**Riaan Botes (composite), portfolio manager at a five-person agency managing about 40 schemes in Pretoria east.** He bills levies, chases arrears through a panel attorney, pays suppliers, administers insurance, prepares AGM packs and chairs meetings. His firm's fee for a small scheme is about R105 per unit per month with a R2,500 minimum (the Earthzone schedule, in market.md §5.1); a practitioner wrote the fee "should be no less than R170" (TVDM, 2023). "Our managing agents are usually on top of compliance related things." (a forum member, MyBroadband, 13 Jul 2026), says a satisfied owner elsewhere.

**As a user of the trustee-facing view.** In oversight mode he loads payments for trustees to release, uploads his monthly report, answers the trustees' questions in one place, and shows the bank balance in the scheme's own account. If he is good, Tally is his proof; if he is not, it is the trustees' evidence.

**As competitor and partner.** Every self-managed scheme Tally serves is one he does not; but small schemes are the ones agents "weigh the financial benefit before accepting" (Private Property, 2012). Later, a small agency could run many schemes on the same engine (segment D).

**What he is judged on.** Renewal, complaints on Hellopeter, his FFC, and not being the next Constantia.

### The auditor: "Show me the books, the bank and the resolutions"

**Ayesha Moosa (composite), registered auditor at Jacaranda Audit Inc. (fictional), the independent auditor of Mopanie Gardens.** Audits about twenty small schemes a year, mostly from March to June. Fees for a small scheme are "around R10k for an independant opinion" (a forum member, MyBroadband, 30 Mar 2015); Mopanie's budget carries R18,000 (sample).

**Her work.** PMR 26(5) asks her to say whether the statements reflect the position, whether PMR 21, 24 and 26 were complied with, whether the books protect against theft and fraud, and whether the finances appear effectively managed. She needs both bank reconciliations, the levy roll and owner ledgers, the age analysis by owner, creditors with municipal debts prominent, the reserve per plan item with % funded and shortfall, premiums and claims, and amounts due to CSOS (PMR 26(1)(c)). She gets a shoebox.

**What she fears.** Being one of the auditors who "rubberstamp what ever is prepared for them by the managing agents" (a forum member, MyBroadband, 2 Jun 2024). **What Tally gives her:** a read-only audit room with the pack in PMR 26 order, every entry traceable to a statement line and a basis.

### The broker: "Send me the photos, the report, the CoC and the signed AOL"

**Marelize Fourie (composite), at Lynnwood Insurance Brokers (fictional).** Places the building policy for Mopanie and about sixty other schemes; handles claims; is paid by commission out of the premium (commission on buildings cover up to 20%, Trafalgar FAQ, in course.md §7.4).

**Her work.** At renewal she needs the schedule of replacement values, the last valuation, the construction and roof details, geyser counts, and "five years detailed claims history" (MiWay quote form). For each claim she needs the notification, photos, the plumber's report, the CoC, quotes, the assessor's report, the signed AOL and invoices. Trustees send them in pieces, late, by WhatsApp.

**Pains.** Claims stuck waiting for an AOL; insurers who want evidence of roof and waterproofing maintenance and may refuse water-ingress claims without it; a market that is hardening. "One of the trustees is an insurance broken and manages our blocks insurance (massive conflict of interest)." (a forum member, MyBroadband, 17 Jan 2022) is the suspicion she works against.

**What Tally gives her.** A claim room with the document checklist and a renewal pack with the maintenance log, and a reason to bring schemes to Tally.

### Empathy maps

Five maps for the five people who decide whether Tally is used: the chair, the treasurer, the trustee with an agent, the new trustee and the owner. Quotations are exact, with sources; the rest is inference from the cases and the field, to be tested.

#### The self-managing chair

<div class="canvas empathy">
<div class="cell says">

#### Says

- "The others just don't want the responsibility anymore especially since we self manage." (a forum member, MyBroadband, 25 Nov 2021)
- "You have to be very smart to run a sectional title place like this with no outside help." (a forum member, MyBroadband, 25 Nov 2021)
- "Your complaint needs to be on the agenda - before it can be handled at the meeting." (a forum member, MyBroadband, 2 Jun 2024)

</div>
<div class="cell who">

Lerato Mokoena (sample), chair of a 24-unit self-managed scheme

</div>
<div class="cell thinks">

#### Thinks

- Will this decision stand if an owner goes to CSOS?
- Did we take that on WhatsApp, and is it in a minute anywhere?
- If I step down, nobody will take this on
- I am personally liable and I don't know all the rules

</div>
<div class="cell does">

#### Does

- Answers owners on WhatsApp at night
- Signs as second trustee on every payment
- Writes minutes in Word, late
- Calls the broker, the auditor, the plumber

</div>
<div class="cell feels">

#### Feels

- Exposed and alone
- Resented by some owners, thanked by none
- Anxious before every AGM

</div>
<div class="cell pains">

#### Pains

- Quorum and proxies that fail
- Decisions she cannot find later
- No time; no training

</div>
<div class="cell gains">

#### Gains

- Decisions that hold up
- An AGM that runs itself
- A successor who says yes

</div>
</div>

#### The trustee-treasurer

<div class="canvas empathy">
<div class="cell says">

#### Says

- "the trustees keep a keen eye on the defaulters and slow payers" (a forum member, MyBroadband, 4 Nov 2011)
- "A complex/block of flats is essentially a business. It needs to make sure cash reserves are high" (a forum member, MyBroadband, 16 Apr 2015)
- "You should also be able to request a breakdown of any of the line items in the finances." (a forum member, MyBroadband, 30 Mar 2015)

</div>
<div class="cell who">

Pieter van Wyk (sample), finance trustee

</div>
<div class="cell thinks">

#### Thinks

- Whose is "NOV LEVY"?
- Did I just send a reminder to someone who paid?
- Is our interest resolution even on file?
- What will the auditor ask for this year?

</div>
<div class="cell does">

#### Does

- Matches the CSV by eye against Excel
- Calculates daily interest by hand for final notices
- Loads payments for a second trustee
- Rebuilds the age analysis every March

</div>
<div class="cell feels">

#### Feels

- Proud when it balances; sick when it doesn't
- Irritated by queries over R4.36
- Afraid of being the only one who understands

</div>
<div class="cell pains">

#### Pains

- Wrong references and part payments
- Spreadsheets with broken formulas
- Bookkeeper who sees only the bank

</div>
<div class="cell gains">

#### Gains

- A month-end pack that agrees to the cent
- Arrears acted on in week one
- Time back

</div>
</div>

#### The trustee with a managing agent

<div class="canvas empathy">
<div class="cell says">

#### Says

- "the managing agent only manages but ultimate responsibility stays with the trustees" (a forum member, MyBroadband, 15 Apr 2015)
- "Communication is consistently poor, with delays and a lack of meaningful responses." (a reviewer, Hellopeter, 6 Aug 2026)
- "for an extra R3.00 per unit per month the new managing agent" (a forum member, MyBroadband, 16 Apr 2015)

</div>
<div class="cell who">

Jabu Khoza (composite), trustee of a 32-unit block with an agent

</div>
<div class="cell thinks">

#### Thinks

- Is our money in our own account or a bucket account?
- Who exactly is in arrears, and what has the agent done?
- Is the agent's FFC current?
- Should we renew, or go it alone?

</div>
<div class="cell does">

#### Does

- Reads a PDF pack four times a year
- Approves quotes by email
- Forwards owners' complaints to the agent
- Sits in an AGM the agent chairs

</div>
<div class="cell feels">

#### Feels

- Responsible without control
- Suspicious after reading about Constantia
- Embarrassed when owners ask and he cannot answer

</div>
<div class="cell pains">

#### Pains

- No direct view of the bank
- Totals instead of owner-by-owner arrears
- Slow maintenance

</div>
<div class="cell gains">

#### Gains

- Approve every payment himself
- A scorecard to judge the agent
- Facts for the renewal decision

</div>
</div>

#### The newly elected trustee

<div class="canvas empathy">
<div class="cell says">

#### Says

- "the new Trustees were expected to sign off on numbers" (a forum member, MyBroadband, 21 Oct 2024)
- "up to the maximum number agreed at the previous AGM (it should be in the minutes)." (a forum member, MyBroadband, 30 Nov 2021)
- "You need a minimum of two trustees to have a quorum." (a forum member, MyBroadband, 25 Nov 2021)

</div>
<div class="cell who">

Thandi Mthembu (composite), trustee for three weeks

</div>
<div class="cell thinks">

#### Thinks

- What is still open, and what is mine now?
- Which resolutions are in force?
- What am I liable for from before I came?
- When is everything due?

</div>
<div class="cell does">

#### Does

- Reads a box of files and a WhatsApp history
- Phones the previous chair
- Changes the bank mandate (certified minutes, IDs)
- Googles the rules

</div>
<div class="cell feels">

#### Feels

- Overwhelmed
- Wary of signing
- Keen to do it properly

</div>
<div class="cell pains">

#### Pains

- No handover pack
- Open claims and arrears with no notes
- No idea of the year's calendar

</div>
<div class="cell gains">

#### Gains

- One list of everything open
- The year laid out
- Confidence to sign

</div>
</div>

#### The owner

<div class="canvas empathy">
<div class="cell says">

#### Says

- "I would like to reiterate my request for a clear and fully itemised breakdown of all expenses." (a reviewer, Hellopeter, 4 May 2026)
- "In short, your levies should have been at a level to take this into account anyways." (a forum member, MyBroadband, 12 Sep 2017)
- "How can one justifying paying two excesses for a burst geyser?" (a reviewer, Hellopeter, 9 May 2022)
- "I have no way to directly contact the trustees" (a forum member, MyBroadband, 16 Apr 2015)

</div>
<div class="cell who">

Ms N. Khumalo (sample), owner-occupier; and the owner in arrears

</div>
<div class="cell thinks">

#### Thinks

- Why did the levy go up again?
- Who decided that, and when?
- Will they shame me in the group if I'm late?
- Is the reserve really there?

</div>
<div class="cell does">

#### Does

- Pays by EFT, sometimes late or short
- Reads (or ignores) the WhatsApp group
- Skips the AGM; sometimes gives a proxy
- Reports leaks to whoever answers

</div>
<div class="cell feels">

#### Feels

- Distrustful of trustees
- Powerless over special levies
- Relieved when something is simply explained

</div>
<div class="cell pains">

#### Pains

- Unreadable statements; surprise charges
- No way to see minutes or budgets
- Disputes about who pays for what

</div>
<div class="cell gains">

#### Gains

- Her own itemised statement any time
- The rule behind every charge
- A problem reported and tracked

</div>
</div>

## Define: jobs to be done

| When… | I want to… | So I can… | Today | Served by |
|---|---|---|---|---|
| the 1st of the month arrives | raise every owner's levy from the approved budget by PQ, with the resolution it rests on | know each owner's charge is lawful and the roll foots | Copy last month's spreadsheet row | C1 Levies & the levy roll |
| the bank statement comes in | match every credit to a section at its value date, and see what is left | never chase someone who paid, and never miss someone who didn't | Tick by eye; "unknown deposits" column | C2 Bank matching & receipts |
| a levy is unpaid after its due date | send the reminder and the PMR 25(2) final notice with the right figures, the same way for everyone | start the 14-day clock in week one and be able to prove it | WhatsApp nudge; Word letter from last year; interest by hand | C3 Arrears & collections |
| a final notice has expired unpaid | see the options, the costs so far and the evidence, and decide by resolution | choose an arrangement, CSOS or an attorney on facts, and minute why | An attorney months later | C3 |
| an owner sells | issue clearance figures to a date and sign the certificate properly | collect everything owed before transfer | The agent charges a fee; self-managed trustees guess | C3, C16 |
| an owner who lets is in arrears | reach the rent lawfully | collect without touching the tenant's access | Self-help (Parklands) | C3 |
| a payment needs to go out | load it with its budget line, claim or plan item and have a second trustee release it within the delegation | keep the money safe and every rand explainable | Bank app, invoice on WhatsApp | C4 Funds, banking & payment approvals |
| the month ends | close both accounts, move the reserve levy, and issue a pack that agrees to the cent | give trustees and the auditor the same true picture | Bookkeeper's trial balance weeks later | C4, C2 |
| the year-end approaches | draft the admin and reserve budgets, test the reserve, and set next year's levies | table a budget that is lawful and defensible at the AGM | Last year's spreadsheet + inflation | C5 Budget & the AGM levy cycle |
| the building ages | keep a 10-year plan item by item with costs and lives, and see the reserve against it | avoid the special-levy shock and report implementation at the AGM | A one-page table, if any | C6 Reserve fund & the 10-year plan |
| something breaks | know at once whose it is to fix, by which rule, and start the right route | stop the argument and the damage | WhatsApp debate | C7 Maintenance & works |
| an owner's neglect damages a neighbour | send a dated demand with a deadline and escalate when it passes | get it repaired in weeks, not 37 months | An agent's email, then nothing (Bay Ridge) | C7 |
| a geyser bursts | open a claim with the checklist, lodge, get the AOL signed by two trustees, and charge the excess to the right owner by the rule | get the claim paid and the excess settled without a fight | Owner pays a plumber and sends an invoice on WhatsApp | C8 Insurance & claims |
| renewal comes round | check the schedule, the valuation date, public liability and the fidelity minimum | stay properly insured and get a fair premium | Broker renews; valuation forgotten | C8 |
| the AGM is due | build the pack in PMR 17 order, send notice with the right period, collect proxies, count quorum by value, vote, minute in 7 days | hold a meeting that will stand up, on time | Agent or chair, in Word and email | C9 Meetings & resolutions |
| the trustees decide anything | record it as a numbered resolution with its type, basis, actions and review date | find it, act on it and review it later | Minutes in Word, WhatsApp threads | C9 |
| a neighbour complains | see what the rules say and run the due process | apply the rules fairly and consistently | Guess; fines without hearings | C10 Rules & conduct |
| the rules need to change | pass the right resolution, lodge Form B in 10 days and track to the CSOS certificate | enforce the new rule lawfully | Unlodged "house rules" | C10 |
| a deadline approaches | see the year's statutory dates for our year-end and what each needs | never miss the AGM, audit, CS 2, CSOS levy, valuation or tax return | Memory | C11 Records & compliance |
| an owner asks for records | provide what they are entitled to within 10 days (rules in 5), redacted | comply without exposing other owners | Refuse or overshare | C11 |
| I am an owner | see my statement, the notices, minutes, budget and rules, and report a problem | trust the trustees and pay what is right | Ask on WhatsApp | C12 Owners' portal & communication |
| trustees change | hand over everything open, in force and due | let the new trustee see what they are signing | A box of files | C13 Handover |
| we have an agent | see our own bank balance, approve every payment, track arrears and work against the mandate | supervise the agent as the law expects | The agent's PDF pack | C14 Working with a managing agent |
| we start using Tally | load the sections, PQs, owners, balances and history from a spreadsheet or the old agent | begin on true opening balances | Months of reconstruction | C15 Scheme set-up & registers |
| a special project is needed | raise a special levy or run an improvement through PMR 29 properly | fund it lawfully without a revolt | Disputed special levy | C17 Special levies & improvements |
| the scheme recovers water or electricity | bill each unit's share and keep utility arrears apart from levy arrears | protect the bulk account | Meter sheet → spreadsheet | C18 Utilities recovery |
| I don't know the rule | ask in plain words and get the answer from our rules and the PMR, with the clause | act confidently and show owners the rule | Forums | C19 The rules assistant |

### Problem statements

1. **The volunteer trustee** of a small scheme needs to do a managing agent's work correctly in a few evenings a month, because the law holds them personally responsible, but the work is spread across a bank app, a spreadsheet, WhatsApp and memory, and the rules are too many to hold in one head.
2. **The finance trustee** needs every rand matched, every charge explained and every arrear acted on in the first week, because a missing resolution or a late final notice can lose a six-figure claim (*Monte Carlo*: R115,580.46), but matching and interest are manual and the evidence is scattered.
3. **Trustees with a managing agent** need to see their own money and approve every payment, because they stay liable and agents have stolen from hundreds of schemes, but they see only the agent's report.
4. **A new trustee** needs to know everything open, in force and due, because they will sign the next AFS and act on the old resolutions, but the handover is a box and a phone call.
5. **Owners** need to see what they pay for and why, and to be treated alike, because distrust drives disputes and non-payment, but statements are opaque and decisions invisible.
6. **The building** needs someone to own every problem from report to sign-off, with the rule that says whose it is, because leaks and claims stall for years (Bay Ridge, 37 months; Kalbarri, a lost claim), but nobody holds the dated route.

### How might we…

- …make the levy month a 30-minute review instead of four evenings of matching?
- …make it impossible to charge interest, debit a charge or start recovery without the paper that makes it lawful?
- …act on the first missed levy every time, for every owner, without the trustee having to remember?
- …turn every trustee decision into a numbered, findable, reviewable record, even when it was taken on WhatsApp?
- …let trustees with an agent see their own bank balance and approve every payment without becoming the agent?
- …answer "whose is it to fix?" and "who pays the excess?" in one tap, with the rule shown to the owner?
- …turn the AGM from a dreaded event into a guided four-month countdown that reaches quorum?
- …make the reserve fund visible against the plan so owners see the painting coming six years ahead?
- …hand a scheme to a new trustee in an afternoon?
- …make the trustee's job small enough that people will take it on?

## Ideate: the value proposition

### Pains to relievers, gains to creators

Each reliever answers the pain with the same number.

<div class="canvas vpc">
<div class="cell side offer">

#### What we offer

- The levy month: levy run, statement import, matching at value date, interest by resolution, month-end pack
- The arrears ladder from reminder to CSOS order, with every document
- Two-person payment approval with delegations and funding basis
- Budget, reserve test and the 10-year plan
- Maintenance with who-fixes-what, work orders and repair demands
- Insurance schedule, valuation and claims with checklists
- Meetings, proxies, quorum, votes, minutes and the resolution register
- Rules library, rule changes, consents, conduct cases, disputes
- The year calendar, CSOS levy and return, audit pack, records and access requests
- Owner and tenant portal; email and WhatsApp with proof
- Handover pack; agent oversight mode; rules assistant

#### How it relieves pains

1. Matching by reference and payer history at the bank's value date; an unallocated list that holds reminders until reviewed
2. Interest, charges and recovery steps blocked until the resolution, notice or order exists
3. The final notice drafted on the day with interest to date and daily, the 14-day clock started, the decision put on the agenda with options and costs
4. One register of resolutions with type, basis, actions and review date; WhatsApp round robins captured properly
5. Trustees see the scheme's own bank balance and release every payment; the agent's report checked against it
6. Who-fixes-what lookup with the rule; dated demand, deadline and escalation (the Bay Ridge route)
7. Claim checklist (photos, report, CoC, AOL, invoices); excess by the schedule and the rule, never on the levy account without consent
8. Quorum by value counted live, Form C proxies checked (max two, never the agent), the adjourned-meeting rule applied
9. A handover pack built continuously: open matters, standing resolutions, delegations, logins to change
10. The year's dates computed from the scheme's year-end, each with what it needs

#### How it creates gains

1. A month-end pack that agrees to the cent, every month
2. An evidence pack CSOS will accept, built as you go
3. Owners who can see their itemised statement and the rule behind each charge
4. A reserve shown against the plan, years ahead
5. A job small enough that someone will stand for it next year

</div>
<div class="cell side">

#### What the customer does

- Raise and collect levies; chase arrears lawfully
- Pay suppliers with two signatures; keep two funds apart
- Budget, set the reserve, plan the building's next ten years
- Get things fixed; run insurance claims
- Hold meetings; take and record decisions
- Apply and change the rules; deal with disputes
- File with CSOS, SARS and the auditor on time
- Tell owners; answer their questions
- Hand over to the next trustees; supervise an agent

#### Pains

1. Hours matching wrong references, part payments and overpayments; reminders to people who paid
2. Interest and charges that will not survive an adjudicator
3. Arrears noticed months late; no final notice; no record of steps
4. Decisions lost in WhatsApp and Word; old resolutions applied blindly (Parklands)
5. No view of the money when an agent holds it
6. Leaks that fall between owners; demands with no deadline
7. Claims lost for a missing AOL; fights over two excesses
8. Failed quorum; defective proxies; minutes weeks late
9. Handover in a box; new trustees signing what they cannot check
10. Missed AGM, audit, CS 2, valuation and tax dates

#### Gains

1. Books that balance without a spreadsheet
2. Winning arrears cases
3. Owners who trust the trustees
4. No special-levy shock
5. Time back, and a successor

</div>
</div>

### The value proposition statement

**For** the volunteer trustees of South African sectional title schemes of 10 to 40 units, **who** must do a managing agent's work correctly while staying personally responsible, **Tally** is the trustee's workbench and record **that** runs the levy month, the arrears ladder, the two-person payments, the plan and reserve, the building, insurance claims, meetings and the rules by the STSMA and the PMR, and keeps the evidence as it goes. **Unlike** generic accounting packages that know nothing of participation quotas or the PMR, agent software built for the agent, and the new self-managed tools that stop at billing and reminders, **Tally** makes the lawful step the easy step, keeps every decision with its basis, and shows trustees their own money whether or not an agent handles it.

**In one line:** *Run your complex well in an evening a week, and be able to prove every decision you made.*

## Core concepts

The concepts come from the domain model ([model.md](../domain/model.md)) and keep its names and the glossary's words. They sit in ten bounded contexts. Three are the **core domain**, where Tally must be better than anyone: Levies & Collections, Funds & Banking, and Plan & Reserve. Meetings & Resolutions is the **open host** whose resolutions are the basis for acts everywhere else.

**Scheme & Ownership.**

- **Scheme** — the body corporate's identity: name, sectional scheme number, CSOS registration number, domicilium (effective only from Form A with CSOS, PMR 4(3)), financial year-end, management mode (`SELF_MANAGED`, `MANAGING_AGENT`, `EXECUTIVE_MANAGING_AGENT`), the agent engagement.
- **Section** — number, kind (primary or utility), floor area, the **registered PQ** (imported from the plan, never calculated), the **levy quota** (differs only under a special-resolution rule with affected owners' consent, STSMA s11(2)), the vote value, exclusive use areas, components, replacement value.
- **Ownership** and **Occupancy** — kept apart: who owns a section between which dates (person, spouses, trust, company, estate; bondholders), and who lives there (owner, tenant, other). Debts, votes and notices follow the owner; occupier matters go to the section.
- **Person** — name, masked ID number, contacts, **service address** with the written election and its evidence (PMR 4(5)).
- **TrusteeBoard** — the trustees' terms, offices, declared interests, and the derived quorum (50%, at least two, PMR 13(1)).

**Levies & Collections.**

- **LevySchedule** — one per financial year: admin and reserve totals from the approved budget, per-section levies, the raising resolution, the levy notice, the due-date rule, the interest rule, the rounding policy. States from `CARRIED_FORWARD` through `INTERIM_INCREASED`, `APPROVED`, `NOTIFIED`, `ADJUSTED` to `CLOSED`.
- **LevyRun** — a month's posting: `DRAFT → CHECKED → POSTED` (or `REVERSED`), with its seven checks.
- **Charge** — a typed amount with a basis. The closed list of **ChargeType** (admin, reserve, EUA, special, CSOS levy, interest, legal costs, utility recovery, common property rental, fine, consented debit, ordered debit) decides the fund, the CSOS base, the tax treatment and whether it may be posted at all (PMR 25(5)).
- **OwnerAccount** — one per section and owner: every entry with its value date and basis, a balance that may be a credit, the ageing (current, 30, 60, 90, 120+, of which interest), the interest accrued to date and per day, the collection state, the arrangement, and a vote bar derived only from an unpaid order.
- **InterestRule** — rate per month, monthly compounding in arrear, day count, accrual start, posting day, the configurable ceiling, the in duplum cap, and two required links: the written trustee resolution and the levy notice that stated the rate.
- **CollectionPolicy** — ordered steps with triggers (reminder, final notice, decision), the allocation order, the resolution, and `appliesToAll`.
- **FinalNotice**, **ArrearsCase**, **PaymentArrangement**, **SpecialLevy**, **ClearanceCertificate** — the documents and files of collection, each with its rule and dates.

**Funds & Banking.**

- **Fund** (admin, reserve) with its ledger and the balance owed between funds; **BankAccount** in the body corporate's name with its mandate and viewers.
- **StatementImport** and **StatementLine** (`NEW → SUGGESTED → ALLOCATED`, or `UNALLOCATED → REVIEWED → ALLOCATED`, or `NOT_LEVY`), each allocation carrying the bank's **value date** and how it was matched; the **UnallocatedReceipt** list visible to all trustees.
- **Payment** — payee, account, amount, **funding basis** (budget line, claim, plan item + resolution, urgent reserve resolution), invoice, **loaded by** and **released by** two different trustees, the delegation and its cap, the conflict check; `PROPOSED → APPROVED → RELEASED → CLEARED`.
- **Delegation** — holder, power, maximum amount, conditions, resolution, dates (PMR 21(3)(g)).
- **InterFundTransfer** (the monthly reserve transfer) and **CsosLevyControl** (a liability by CSOS quarter, never income); **BankReconciliation** each month per account.

**Plan & Reserve.**

- **Budget** per fund per year, from a chart of 47 lines tagged by fund and behaviour (sample-budget-structure.csv); `DRAFT → TESTED → TABLED → APPROVED | NOT_APPROVED → REVISED …`.
- **MaintenancePlan (MRRP)** with **PlanItems**: the major capital item, components, condition, year needed, estimated cost, past contribution, expected life, the PMR 22(2) annual contribution, funded % and shortfall.
- **ReserveTest** — the Regulation 2 tier and floor against the plan's sum; the higher is required. **FidelityMinimum** — reserves at last year-end plus 25% of the operational budget.

**Maintenance & Works.**

- **Component** — a part of the building with location, which sections it serves, **responsibility** (body corporate, owner, shared or disputed, with the rule), useful life and source, certificates such as a plumbing CoC.
- **Incident** — reported by whom, when, origin and affected locations, photos, made safe, cause, responsibility, insured or not, and its outcomes: a work order, a claim or a repair demand.
- **WorkOrder**, **Contractor** (with COIDA, public liability and trade registration and their expiry), **RepairDemand** (the PMR 31(2) step-in right), **ImprovementProposal** (PMR 29).

**Insurance & Claims.**

- **Policy** — insurer, broker, renewal, premium, the schedule of unit replacement values summing to the total, risks, excess schedule (per event or per section), geyser cover, public liability, fidelity; **Valuation** with its next-due date.
- **Claim** — one incident, sections affected, peril, the document checklist, gross, excess, settlement, the excess payer and rule, the settlement fund, a control account that nets to zero, the AOL signatories; **ExcessRecovery** inside it, with three routes (paid direct, consented debit, order).

**Meetings & Resolutions.**

- **Meeting** — kind (AGM, SGM, trustee, adjourned, first), notice with recipients, method and period, attendance register, proxies, quorum by value and persons, motions with votes by value and number, minutes with their distribution date.
- **Resolution** — number, body, type (trustee, written trustee, interim, ordinary, special, unanimous, written members), exact text, votes, the rule relied on, effective date, **review date**, condition, actions, what it supersedes, and a **law check**.
- **ResolutionRegister**, **Action**, **Direction** (restrictions a general meeting places on trustees).

**Rules & Disputes.** **RuleSet** (management and conduct rules, consolidated), **RuleAmendment** (to the s10 certificate), **Consent** (with conditions and reference images), **ConductCase** (notice, second notice and hearing, decision, fine only under an approved rule), **Dispute** (internal attempt, CSOS stages, order, appeal window).

**Records & Compliance.** **Record** with retention, **Register** (the PMR 27(2) lists), **Obligation** (one per applicable row of the 117), **AccessRequest**, **AnnualCycle**, **Handover**, and two read models that change nothing: the **MonthEndPack** and the **AuditPack**.

**Communication.** **Communication**, **Delivery** to a service address with proof, the owner's **Statement**, and the **OwnerView** of what an owner may see.

**The rules that run through everything.** Every act that needs authority carries a `basis` (a resolution, a rule, a consent or an order), because in this field an act without a basis is the commonest way to lose. Where the law is uncertain, the model carries a **configurable rule with the conservative default**, never a hard-coded fact: the interest ceiling, the CSOS levy base and dates, the special-resolution notice period, the 60-day void period, the exact-25% Reg 2 tier.

### How the concepts connect

The concept model: the main things and how each feeds the next. A resolution is the basis for charges, payments, interest and delegations; an incident becomes a claim or a work order; the claim's excess cannot reach an owner's account except by consent or an order.

<div id="flow-model" class="flow"></div>

The context map: the ten bounded contexts and the outside parties, with what flows between them. Levies & Collections and Funds & Banking are partners that must agree to the cent every month (levy roll = budget ÷ 12; receipts = bank credits; reserve raised = reserve transferred). Insurance and Maintenance never write to an owner's account (the deliberate missing link, PMR 25(5)). The bank, the insurer and a managing agent's system come in through translation layers, so their formats and words never leak into the owners' accounts.

<div id="flow-context" class="flow"></div>

The words that change meaning at the borders are the ones that cause real mistakes ([map.md](../domain/map.md) §2): *levy* (one charge, a year's total, or income, but the CSOS levy is never income), *account* (an owner's account or a bank account), *excess* (a claim's uninsured part, never a levy), *resolution* (a decision or the basis for an act), *days* (calendar or business). Tally names them in full on every screen.

## The capabilities, one by one

Nineteen capabilities cover the whole idea: the fourteen the brief names and five inferred from the cases (C15 to C19). Each has the problem it solves, its features, how it handles the hard cases, its screens (ids from [the product, screen by screen](#the-product-screen-by-screen)) and what exists already. **What exists already is the same for all nineteen: research and a model, no code.** The rules, figures and templates named under each are in `data/` and `docs/domain/`; the steel thread will build the first working path through C1, C2, C3 and C4.

### C1. Levies & the levy roll

**The problem.** The levy roll is "the heart of the scheme and the weakest link" ([how-they-live.md](research/how-they-live.md) §3.1): one trustee keeps it in a spreadsheet, nobody checks it, and every charge on it must rest on an approved budget and a trustee resolution (STSMA s3(2)). Part payments, interest, special levy instalments and utility recharges all have to be tracked separately but shown together, and owners ask why: "Adding all the new line items to the statement should be something explained at the AGM before it happens." (a forum member, MyBroadband, 12 Sep 2017).

**Features.**

- **The levy schedule for the year** (S13): built from the approved budget (C5), apportioned by each section's levy quota, with the raising resolution, the due-date rule ("1st of the month; next business day if not one"), the interest rule and the rounding policy. The rounding cent is placed by a written policy so the roll always foots.
- **The levy notice and levy certificate** (S13): the PMR 25(1) notice generated from the schedule — what to pay, that it must be paid, each due date, the interest rate, the dispute route — sent within 14 days of budget approval with a countdown, and each owner's STSMA s3(5) levy certificate with it.
- **The levy run** (S11): on the charge date the run drafts every section's charges by type (admin, reserve, EUA, CSOS, special-levy instalment, utility recovery), runs the seven checks — PQs sum to 1.0000; admin = budget ÷ 12; reserve = budget ÷ 12 and ≥ the reserve test; CSOS levy by formula; totals foot; one registered owner per section and no pending transfer; only lawful charge types — and posts only when a trustee confirms. A posted run is reversible only by a reversing run with a reason.
- **The levy roll** (S10): the month's table — every section, PQ, each charge type, opening balance, receipts, interest, closing — with totals, the variance against budget and a drill-down to the owner's account.
- **The owner's account** (S12): every debit and credit with its date, value date, type and basis (the resolution number, the rule), the running balance, the ageing, interest accrued to date and per day, and a "full and detailed account" export on request (PMR 25(7)).
- **Carry-over, interim increase and back-dated adjustment.** After year-end the schedule stays `CARRIED_FORWARD` until the new levy is notified (PMR 25(3)); an interim increase of at most 10% needs a written trustee resolution at year-end and notice (PMR 21(3)(b)); after the AGM the back-dated difference is charged per unit from the start of the year in one adjustment run with its own line on every statement.
- **Early-payment discount**, if budgeted, at most 10% of annual contributions (PMR 26(1)(e)).

**The hard cases.**

- *1 November 2026 was a Sunday.* The due date comes from the notice's rule, not the calendar, so owners who paid on Monday 2 November were on time (model change M1).
- *An owner sells mid-month.* The run refuses to post to a section with a pending transfer until the transfer date is recorded; the old owner's account closes on that date and the new owner is liable pro rata from it (STSMA s3(2)).
- *A charge with no basis.* A trustee tries to add an "admin fee" to an owner's account. The charge types are a closed list; anything outside it needs a consent or an order (PMR 25(5)) and is refused with the rule shown.
- *The CSOS levy base.* CSOS reads it as the admin levy only; the regulation text does not split funds `[CONFLICT]`. Tally follows CSOS's reading by default and keeps the rule configurable; at Mopanie an 85 m² section pays R24.00, not the R30.12 of the wider reading.
- *The rounding cent.* Mopanie's PQs are exact and its totals round, so there is no cent to place this year; most schemes are not so lucky (money.md §3.1), so the policy is set at set-up.

**What exists already.** The levy arithmetic and the seven checks, worked to the cent for 24 sections ([one-case.md](../domain/one-case.md) Part 3); the `LevySchedule`, `LevyRun`, `Charge` and `OwnerAccount` aggregates with invariants LC1–LC16; the 47-line budget structure; the CSOS levy rule with its conflict marked.

### C2. Bank matching & receipts

**The problem.** Owners pay by EFT with their unit number, surname or nothing at all as the reference. Matching is done by eye; "unknown deposits" pile up; a payer whose money is sitting there gets a reminder; interest is charged on money the scheme already had. CSOS itself had R184.7m of its own levy payments unallocated because of wrong references (CSOS AR 2025/26). No big bank offers a body-corporate feed, and open finance is not mandated, so the realistic path is statement import ([market.md](research/market.md) §5.3).

**Features.**

- **Statement import** (S15): CSV, OFX or MT940 from FNB, Standard Bank, Absa, Nedbank and Capitec, for the admin and reserve accounts; duplicate-line detection; opening and closing balances checked against the last import; the PDF statement attached for the audit file.
- **Matching** (S16): reference + exact amount first; then reference + a different amount (part or over); then a **suggestion** from payer name and the last six months' history, which a trustee confirms; then the rest goes to the unallocated list. Each allocation records the bank's **value date** and how it was matched (reference exact, reference partial, suggested from history, confirmed by owner, manual) and who confirmed it.
- **The unallocated list** (S17): every unmatched credit with its age, the actions taken (email to a likely payer, a note) and a one-tap allocation. **Reminders wait** until the list is empty or every item has been reviewed, so no reminder goes to someone whose money is in the bank.
- **Part payments** are allocated by the collection policy's order (interest, then legal costs, then the oldest levy); **overpayments** stay on the account as a credit against the next charge, with refund only by trustee decision.
- **Non-levy lines** (bank interest, charges, transfers, supplier refunds, the insurer's settlement) are classified to the right fund and ledger line, never to an owner.
- **Reference hygiene**: each section gets a fixed reference ("MG07"), printed on every statement and notice; owners who use a wrong reference twice get a friendly nudge with the right one.
- **Later: self-reconciling collection.** A monthly PayShap Request or pay-by-bank link per section, so payments arrive tagged; offered through a licensed provider, never holding the scheme's money.

**The hard cases.**

- *"MG81"* (transposed digits): no section 81 exists; the amount equals an 85 m² levy and the payer name and amount match section 18's last six months. Tally suggests section 18; Pieter confirms; value date 2 November.
- *"NOV LEVY"*: the amount fits twelve sections, so there is no safe suggestion. The credit waits, visible to all trustees; Pieter emails the likely payer; Mr Nkosi confirms on 5 November; allocated at value date 2 November; no interest, no reminder (model change M2, M3).
- *Section 3's R1,000 of R1,670*: allocated to November's charge (no older debt), R670 shown as overdue; the reminder goes; the R670 on 16 November clears it; interest R4.36 for 3–15 November is posted on the 30th and not waived, because the policy applies to everyone.
- *Section 22's R3,000 against R2,510*: a credit of R490 held against December, refunded only if the owner asks and the trustees decide (TM-2026-11/4) `[refund practice not in data]`.
- *Left unmatched for three months* (Part 11.1): section 11 would show R6,267.51 "owing", R177.51 of it false interest. The unallocated list and the value-date rule make this impossible.

**What exists already.** The November statement with every line and its match ([one-case.md](../domain/one-case.md) Part 4); the `StatementImport`, `StatementLine`, `Allocation` and `UnallocatedReceipt` model; the three checks that must agree after matching (receipts = levy credits; count of credits = count of allocations; unallocated = 0). No importer yet: the steel thread builds the first, for one bank's CSV.

### C3. Arrears & collections

**The problem.** Arrears are two-thirds of everything CSOS hears (10,930 of 16,576 disputes in 2025/26). They grow because nobody owns the next step: "The old managing agent allowed owners to fall 3 or 4 years behind with their levy." (a forum member, MyBroadband, 21 Oct 2024). When trustees finally act, they lose on paper: no interest resolution, no full statement history, no final notice, no lodging resolution (*Monte Carlo*). Or they act unlawfully: cutting power, locking out a tenant, barring a vote, naming debtors in the WhatsApp group.

**Features.**

- **The collection policy** (S27): adopted by written trustee resolution, with the interest rule, the steps and their triggers (by default: reminder two business days after the due date; **final notice at the first missed payment**; decision 14 days later), the allocation order, and `appliesToAll`. Tally shows what each month of delay costs, so a scheme that chooses a later trigger does so knowingly (model change M5).
- **The age analysis** (S21): by owner and period (current, 30, 60, 90, 120+), of which interest, with status and next step; shown to trustees only. Warnings at 30 months (prescription at 36 unless interrupted, Prescription Act s11(d)) and when accrued interest reaches 80% of capital (in duplum).
- **The arrears file** (S22) for each account: every charge, payment, reminder, call, notice, offer, decision and cost, dated, with its document — the trail that *Bondi* needed for six years and that survives any change of trustees or agent.
- **The final notice** (S23): PMR 25(2) wording with the three required statements — pay immediately; interest at the date of the notice and the interest that will accrue daily; recovery action if not paid within 14 days — the figures computed to the day from the interest rule, the resolution and levy notice cited, sent to the owner's service address (never the tenant), proof of delivery kept, the 14-day clock started.
- **The decision** (on S22, into S54): when the clock expires unpaid, the account goes on the next trustee agenda with three options and their evidence — an acknowledgement of debt with a payment arrangement (the internal step CSOS looks for, CSOS Act s40), a CSOS application, or an attorney — and the cost so far. The resolution can be conditional ("if no arrangement is signed by 7 December"), and the dependent action waits for the condition (model change M20).
- **Payment arrangements** (S24): acknowledgement of debt with the amount at a date, instalments, the requirement to keep the current levy paid, the default clause; instalments tracked; a missed instalment raises the next step. A signed acknowledgement interrupts prescription (Prescription Act s14).
- **The CSOS application pack** (S25): an s39(1)(e) claim framed as a **fixed amount at a stated date** (CSOS will not order future levies, *Albertsdal*), with the lodging resolution, the levy notice, the full ledger history separating capital, interest and charges, the interest resolution, the final notice and proof of delivery, the log of reminders and calls, and the arrangement offered. Optional s39(1)(f) **rent redirection**: the tenant pays rent to the body corporate until the arrears are cleared, and the body corporate credits the landlord's account.
- **The attorney route** (S22): a handover file for summons, with the same evidence; steps and costs recorded as they come back; legal costs debited only as taxed or agreed (PMR 25(4)).
- **Orders**: a granted order is recorded with its compliance date; if unpaid, the owner's vote on ordinary resolutions is barred (PMR 20(2)(a)) and, if a trustee, disqualification is flagged (PMR 6(4)). Arrears alone never do either.
- **Clearance figures and certificate** (S26): on a sale, everything owed to a date (levies in advance, interest, taxed or agreed legal costs, CSOS levy), valid to a date, then the certificate signed by two trustees or the managing agent on a trustee resolution (PMR 10(1)(a); STA s15B(3)). No clearance fee; the certificate secures money only, never rule compliance.
- **What Tally will not do.** No reminders in the owners' group; no debtor names to owners; no access, water or power cut without a court order; no vote bar for arrears alone; no interest above the configured ceiling (2% a month by default, CSOS PD 2025 reading `[CONFLICT]`).

**The hard cases.**

- *Section 7 in November (sample).* October unpaid; reminder on 5 October; Mopanie's own policy waited for a second instalment, so the final notice went on 10 November: R3,340.00 levies + R39.39 interest to date (R24.24 posted for October + R15.15 accrued 1–10 November) = **R3,379.39**, then **R1.68 a day** (R3,364.24 × 1.5% ÷ 30), action after **24 November**. The notice's figures foot to the month-end posting: R15.15 + 20 × R1.6821 = **R48.79**. Expired unpaid; on 26 November TM-2026-11/3 offered an acknowledgement of debt by 7 December, failing which a CSOS application for the amount at the date of lodging. Mr Naidoo keeps his vote. His tenant is untouched.
- *No final notice* (Part 11.3): R14,282.02 by May 2027 and a restart. Tally puts the notice in Pieter's "today" list on the trigger date with the figures already computed.
- *Interest without a resolution* (*Monte Carlo*): the interest rule cannot be switched on without a linked written resolution and a levy notice that stated the rate.
- *An offer of R2,000 a month* (*Bondi*): the decision screen asks for the facts trustees usually lack (income, bond, other debts) and minutes the reasons, so the next board understands it.
- *The wrong remedy* (*Charlemagne's*): sequestration and execution are not one-click options; the screen shows the proportionate next step and flags "take advice" for anything drastic.
- *A pensioner who can pay only half* (V 2.4): an arrangement for the arrears with the current levy covered, recorded and applied the same way for anyone in the same position.

**What exists already.** The interest arithmetic to the cent, the final notice table, the age analysis ([one-case.md](../domain/one-case.md) Part 5); the collection state machine from `CURRENT` to `SETTLED` with its guard ("no recovery state without a final notice more than 14 days old"); twelve CSOS design lessons (csos-cases.md); *Bondi*, *The Straight* and *Charlemagne's* timelines.

### C4. Funds, banking & payment approvals

**The problem.** The scheme's money must sit in interest-bearing accounts in the body corporate's own name, one for each fund (PMR 21(4), 26(1)(b)), and every payment needs a basis. In practice one trustee holds the app login, the bank's dual authorisation gets dropped "for small amounts", invoices arrive as photos on WhatsApp, and the reserve transfer is skipped when the month is tight. When an agent holds the money, trustees cannot see it at all.

**Features.**

- **Funds and accounts** (S18): the admin and reserve accounts with their balances from the last import, the cash book against the statement (reconciled each month with no reconciling items, because every line is posted from the statement), the balance owed between funds, the interest each earned (reserve interest stays in the reserve, PMR 24(3)(c)), and what the admin cash is committed to (contractors, claims, CSOS, municipal account).
- **Payments** (S28, S29): a payment is proposed with its payee, account, amount, invoice and **funding basis** — a budget line (admin), an approved claim, a plan item plus a resolution (reserve), or an urgent reserve resolution — then **loaded by one trustee and released by a different one**. Tally checks the delegation cap, the budget remaining on the line, a declared conflict (the conflicted trustee cannot approve) and the payee's verified banking details; anything over a cap or without a basis routes to a resolution. The release mirrors the bank's dual authorisation; when the statement shows the debit, the payment is `CLEARED`.
- **Delegations and the bank mandate** (S30): the written delegations with power, maximum amount, conditions and the resolution (PMR 21(3)(g)); the bank signatories and online-banking users; a warning when a trustee leaves office and is still a signatory.
- **The reserve transfer**: proposed on the transfer day by the scheme's written basis (`RAISED` or `COLLECTED`), for two-trustee release, with any shortfall shown as a balance between the funds for the auditor.
- **Reserve payments**: only with a trustee resolution and an approved plan item, or an urgent-spend resolution (a court or adjudicator order, safety or significant loss, an unforeseeable repair, adequate insurance), limited to what is necessary, which raises an obligation to report to members as soon as possible (PMR 24(5)–(6)).
- **The CSOS levy control** (S19): charged by month, owed by CSOS quarter (April–March), the payment proposed with the registration number as reference and the per-unit schedule for levypayments@csos.org.za; a liability, never income. Due dates configurable (PD 2025 says 30 Apr / Jul / Oct / Jan; the FAQ says the 7th after quarter-end `[CONFLICT]`).
- **Month-end** (S20): close both accounts, post interest, check the cross-context invariants, issue the pack (C11).

**The hard cases.**

- *The plumber before the insurer.* The R11,800 geyser invoice has no budget line; its basis is the insurer-approved claim INC-2026-031 and it goes to the claim's control account, not "R&M plumbing" (model change M12).
- *"Just this once, one signature."* There is no one-signature path. If a scheme turns off dual authorisation at the bank, Tally cannot stop it, but the month-end pack shows every payment without a second trustee in red, and the exposure ("one person can move R203,775", sample) on the home screen.
- *Section 7's unpaid reserve share.* Mopanie transfers the reserve levy raised (R7,200), so the admin fund carries section 7's R252; the gap shows as an inter-fund balance and is reported.
- *A related-party contractor.* A trustee's brother-in-law quotes; the trustee declares the interest and cannot approve or release the payment (PMR 6(3), 14; STSMA s8(2)(b)).
- *A changed bank account on an invoice.* Banking details changes are verified with the contractor by phone and logged before any payment.

**What exists already.** The nine November payments with their bases, delegations and loaders ([one-case.md](../domain/one-case.md) Part 7); the reserve transfer and its two policies (Part 8); the `Payment`, `Delegation`, `InterFundTransfer` and `CsosLevyControl` model with invariants FB1–FB11.

### C5. Budget & the AGM levy cycle

**The problem.** The budget is usually last year's spreadsheet plus an inflation figure. It must be two itemised budgets, admin and reserve (PMR 26(1)(e)), tabled at the AGM, and it drives every levy for the year. Owners then ask why the levy went up 20% while "the books are in the black" (MyBroadband, 2017, paraphrased in search).

**Features.**

- **The budget builder** (S31): the chart of 47 lines tagged by fund, cost behaviour and timing; last year's actuals and this year's to date beside each line; notes per line ("insurance: broker's renewal quote, +12%"); other income (bank interest) netted off; the levy required for each fund; the effect per section size in rand ("an 85 m² section pays R2,030 now; R2,191 next year").
- **The reserve test** (S32) runs on the draft (C6), so the reserve budget is never below the higher of the floor and the plan.
- **The levy cycle**: at year-end − 2 months the draft; at year-end the rerun with actual reserve and contributions; the optional interim increase of up to 10% (written resolution, notice) to reduce the back-dated adjustment; the budget tabled in the AGM pack (C9); approval or non-approval with reasons and resubmission (PMR 17(8)), with levies carried over meanwhile (PMR 25(3)); the raising resolution; the levy notice within 14 days; the back-dated adjustment run (C1).
- **Budget against actual** each month, line by line, in the pack, with a note where a cost was booked elsewhere (the geyser in the claim control, not plumbing).
- **Fidelity minimum** computed from the budget and the reserve (CSOS Regs reg 15(3)), passed to insurance (C8).

**The hard cases.** *A budget not approved:* reasons recorded, a revised budget to a further general meeting, the schedule stays `CARRIED_FORWARD`. *A special levy to top up an overspent line:* refused, because a special levy is only for a necessary expense that cannot wait for the next budget, not to cover an overrun (Intersect 2021, money.md §3.4); the screen says so and offers the lawful alternatives. *The first-meeting budget of a new scheme:* Reg 2 does not apply; the test is skipped with the reason shown.

**What exists already.** Mopanie's budget (R483,600 expenditure; R480,000 levy; R86,400 reserve) and its derivation ([one-case.md](../domain/one-case.md) §1.4); the budget structure CSV; the `Budget` aggregate and its states.

### C6. Reserve fund & the 10-year maintenance, repair and replacement plan

**The problem.** The 10-year plan, if it exists, is a one-page table written years ago; the reserve is set to the minimum; then the painting falls due and owners get the special levy they resent. The law asks for two separate things that most trustees confuse: a **floor** (Regulation 2, by the reserve's ratio to last year's admin contributions) and a **need** (PMR 22(2), item by item). The higher one wins. "the 25% is a trigger, not a target" ([glossary.md](../domain/glossary.md) §4).

**Features.**

- **The plan** (S33): items by major capital item (PMR 2: electrical, plumbing and drainage, roofing, painting and waterproofing, paving, security systems…), started from a template of 34 components with useful lives and responsibility (components.csv), each with present condition, photos, year needed, estimated cost and its source (quote, inspector, trustee estimate), past contribution, expected life, and the PMR 22(2) annual contribution = (cost − past contribution) ÷ years.
- **The plan item** (S34): its components, condition history, quotes, the reserve allocated to it, funded % and shortfall (PMR 26(1)(c)(iv)), its state (`PLANNED → DUE → QUOTED → APPROVED_FOR_SPEND → IN_PROGRESS → DONE → RENEWED`, or `DEFERRED` with reason), and the payments made against it.
- **The reserve test** (S32): R (reserve at last year-end), A (last year's admin contributions), B (this year's budgeted admin), M (budgeted admin R&M of common property), the tier, the floor, the plan sum and the required contribution, with the arithmetic shown. Exactly 25% applies tier (a) `[DRAFTING GAP]`.
- **The reserve is fully allocated**: the sum of past contributions equals the reserve balance (invariant X6), so per-item funding can be disclosed.
- **Owners see it**: a chart of the reserve against the plan's items by year, in the owner portal and the AGM pack. "At this stage I have no idea what they are doing with the funds and no justification." (a forum member, MyBroadband, 12 Sep 2017) is the sentence this answers.
- **Implementation report** for every AGM (PMR 22(4)): what was planned, done, deferred and why.
- **Item due and short**: the options shown — defer with reason, a special levy under PMR 21(3)(a), borrowing by special resolution (STSMA s4(e)) — with the per-section cost of each.

**The hard cases.** *Mopanie's test (sample):* R96,000 ÷ R452,000 = 21.2% → tier (a) → floor 15% × R480,000 = R72,000; plan R86,400; required R86,400 (R7,200 a month). *The transfer skipped all year* (Part 11.7): the ratio falls back below 25% and the floor returns; the R420,000 painting item in six years arrives unfunded. Tally shows on the home screen any month the reserve transfer did not happen. *A non-maintenance item* (a "nice to have" carport): excluded from the plan and routed to an improvement (C17).

**What exists already.** The Mopanie plan of four items totalling R599,000 with past contributions summing to the R96,000 reserve; the Reg 2 and PMR 22(2) arithmetic ([course.md](../domain/course.md) ch. 5); the components CSV; the `MaintenancePlan`, `PlanItem` and `ReserveTest` model.

### C7. Maintenance & works

**The problem.** Requests arrive in the owners' WhatsApp group; the maintenance trustee calls a contractor from their own phone; quotes are not compared on one scope; nobody checks the contractor's COIDA letter; certificates are not filed; and when an owner's neglect damages a neighbour, nobody holds the dated route. "the boundary of common vs non-common property is sometimes very vague" (a forum member, MyBroadband, 17 Jan 2022). Bay Ridge took 37 months.

**Features.**

- **Who fixes what** (S37): pick a thing (a geyser, a balcony drain, a shower trap, a gutter, a window in a boundary wall, a garage door, a pipe inside a wall) and a location, and Tally answers **who must maintain it, who insures it and which rule says so**, from the PMR and the scheme's own rules, with the grey areas marked "depends on your rules" and the clause to check. The answer can be sent to an owner with the rule.
- **Incidents** (S35, S36): reported by a trustee, an owner or a tenant (portal or WhatsApp), with photos, origin and affected locations, made-safe prompts for water and electrical emergencies, cause (sudden event, wear and tear, negligence, unknown), responsibility derived from the component and the rules (overridable with a reason), and "insured?" from the policy schedule. Then one of three routes: a **work order** (body corporate's to fix), a **claim** (insured), or a **repair demand** (owner's to fix and damaging others).
- **Work orders** (S38): scope of work first, then quotes against the same scope (three is practice, not law), the contractor compliance check, approval within a delegation or by resolution (conflicted trustees recuse), the written order (and an OHS s37(2) agreement for construction work), progress, snag list and sign-off with photos, certificates filed, the invoice paid against its budget line, plan item or claim, and the component's next-due date updated.
- **Contractors** (S39): trade, registrations (e.g. a registered plumber who can issue a CoC), COIDA letter and public liability with expiry dates, verified banking details, a related-party flag, past jobs and sign-off quality.
- **Components** (S40): the building's parts with location, sections served, responsibility, installation date, life and its source, certificates (the geyser CoC that the next claim will ask for), and links to plan items.
- **Repair demands** (S41), the Bay Ridge route: log → contain (access on notice, none in an emergency, STSMA s13(1)(a)) → find the cause (a leak-detection or plumber's report naming the source) → decide responsibility by trustee resolution citing the rule → check insurance → **written demand** under PMR 31(2) with the report, the work and a **deadline** → follow up on the deadline → if the PMR 31(2) test is met (stability, safety or material prejudice), the body corporate **must** step in, do the work and recover the reasonable cost → recovery by written consent to a debit, or a CSOS order to repair or pay (s39(6)(b)(i), s39(1)(e)) → sign-off with photos → close and report.
- **Improvements** (S42; C17).

**The hard cases.** *Bay Ridge, replayed:* the January 2021 report is attached on day one; the demand goes the same week with a 30-day deadline; on day 31 the file is on the trustee agenda with the step-in option and the CSOS s39(6) pack. The downstairs owner never has to go to CSOS herself, and nobody's sale has R70,000 held back. *The shower leak* (course.md §6.7): inside the section, gradual, the owner's, probably not insured; demand with 14 days for the seal and 30 for the ceiling below; closed when the trustees sign off. *An unregistered contractor:* the work order cannot be approved until the COIDA letter is on file, because the body corporate is the "client" and would be "deemed to be the employer" (Les Reynard, The Herald, 2013). *A contractor's guarantee:* filed against the component with its expiry.

**What exists already.** The responsibility table and grey areas ([course.md](../domain/course.md) §6.1), the Bay Ridge process, the 12-step work order lifecycle, the contractor checklist, the components CSV, and the `Component`, `Incident`, `WorkOrder`, `Contractor`, `RepairDemand` model.

### C8. Insurance & claims

**The problem.** Geysers and storm damage are the commonest sectional title claims (Santam, 2021). Owners pay a plumber first and send the invoice later; the policy wording on excesses is unread; the AOL never goes back; the downstairs neighbour gets a second excess; the replacement valuation is forgotten; fidelity cover lags the growing reserve. Insurers now want proof of roof and waterproofing maintenance.

**Features.**

- **The policy** (S43): insurer, broker, renewal date, premium, the risks (the Regulation 3 list plus member-resolved and bondholder-required risks), the **excess schedule** as the wording states it (per event or per section; preferred supplier or not), geyser cover and caps, public liability (≥ R10 million, PMR 23(6)), fidelity cover against the computed minimum, the bondholder clause, broker commission disclosed.
- **The schedule and valuation**: replacement value per unit summing to the total (PMR 23(4)), the last valuation date and the next due (three years, PMR 23(3)), indexation between valuations, approval at the AGM (C9).
- **Cover checks** at renewal − 2 months: schedule total, valuation date, public liability, fidelity minimum (at Mopanie: R216,900 required against R250,000 cover; re-checked as the reserve grows past R165,480).
- **The claim** (S44): opened from the incident; the policy's answer (covered? cap? excess? preferred plumber?); the **document checklist** — photos before removal, the notification form fields, the plumber's report, the CoC and SANS 10254 fittings, quotes for resultant damage in every affected section, the assessor's report, the approval letter, the **signed AOL** (two trustees on a resolution, PMR 10(1)(b)), invoices, completion photos — each with who owes it and by when; the claim's **control account** (paid out, committed, due from the insurer, due from the excess payer) which must net to zero at close.
- **The excess** (inside S44): the payer set by the responsibility rule and the schedule's wording (PMR 23(2)(b)), a written request with the rule and the insurer's letter attached and **7 days** for proof, and three routes — pay to the admin account with a claim reference, consent in writing to a debit, or an order. **Never posted to the levy account without consent or an order** (PMR 25(5)). Overdue proof goes to the trustee agenda, never an automatic debit.
- **The claims register** (S45): date, sections, peril, gross, excess, payer, outcome; five years kept for the next insurer's quote; premiums, claims and expiry dates for the AFS (PMR 26(1)(c)(v)).
- **The renewal pack**: schedule, valuation, maintenance log of roof and waterproofing work, the plan, the claims history, for the broker (S84).
- **A declined claim**: the route is the National Financial Ombud Scheme, not CSOS (*Kalbarri*); Tally says so.

**The hard cases.** *The geyser in section 14 (sample):* the burst geyser is section 14's to maintain (PMR 31(1)) but insured by the body corporate; section 9's ceiling is inside section 9 (s13(1)(c)); one excess of R2,000 per geyser event, charged to Ms Botha; R18,200 − R2,000 = R16,200 settlement; AOL signed by Mokoena and Dube on TM-2026-11/2; plumber R11,800 paid to the claim control; ceiling R6,400 committed; nets to zero. *A policy that charges per section:* the wording is recorded on the claim, the trustees decide by resolution, the same way every time, and the owner is shown the rule — the answer to "How can one justifying paying two excesses for a burst geyser?" (a reviewer, Hellopeter, 9 May 2022). *Which fund?* Proceeds for damage to property the body corporate must maintain go to the reserve (PMR 24(3)(b)); for owner-maintained parts Tally settles in admin and flags "confirm with the auditor" `[reading uncertain]`. *A claim across a change of trustees* (*Kalbarri*): every open claim and its missing documents is on the handover list. *The owner paid the plumber herself:* the invoice is attached to the claim, the reimbursement routed through the claim control, never through her levy account.

**What exists already.** The 14 claim steps with documents and timings (claims-process.csv); the full Mopanie claim ([one-case.md](../domain/one-case.md) Part 6); the `Policy`, `Valuation`, `Claim`, `ExcessRecovery` model with invariants IC1–IC11.

### C9. Meetings & resolutions

**The problem.** CSOS names "the failure to hold annual general meetings, the failure to approve and audit financial statements, and the failure to sign minutes and scheme governance documents" as the main causes of non-compliance (CSOS AR 2025/26 p.22). Quorum fails ("Last AGM only 8 people turned up. The quorum is 10.", a forum member, MyBroadband, 20 Feb 2022); proxy forms default to the chair; minutes take weeks; decisions taken on WhatsApp are never archived; resolutions outlive their reasons (Parklands).

**Features.**

- **The AGM builder** (S47): a countdown from year-end (four months, PMR 17(1)) with the PMR 17(6) order of business generated — proxies, quorum, chair, proof of notice, agenda, previous minutes, unfinished and requisitioned business, then the AGM business: trustees' report, insurance replacement value schedule, cover decisions, admin and reserve budgets, the AFS, the auditor, the number of trustees, the election, the rule amendments report, directions to the trustees — plus the 10-year plan and its implementation report (PMR 22(3)–(4)). Each item links its document (budget from C5, plan from C6, schedule from C8, AFS from the auditor) and its motion text.
- **Notice** (S48): the period computed from what is proposed — 14 days; **30 days with the exact wording** if a special or unanimous resolution is on the agenda (the longer reading where PD 2025 says business days `[CONFLICT]`); 7 days if urgent with reasons; trustee meetings 7 days — to members, registered bondholders, development-right holders and the managing agent, by each person's valid method (hand or registered post for special and unanimous resolutions unless the member elected email in writing), with Form C, nominations (in writing with consent, 48 hours before) and proof of delivery.
- **Proxies and attendance** (S49): Form C lodged 48 hours before or handed to the chair; checks — not the managing agent or an employee, not the bookkeeper who may be one, no holder with more than two members; joint owners through one person; the signed attendance register with each person's section, PQ and capacity (*an owner v a trustee*).
- **The meeting room** (S50): in person, remote or hybrid (remote attendance counts if accessible, two-way and identifiable, PMR 17(10)); **quorum counted live** by value and persons (one-third of votes in value and at least two persons, developer excluded); if no quorum in 30 minutes, the meeting **stands adjourned** to the same day next week, same time and place, and Tally sends that notice; votes recorded **by value and by number** (ordinary by value; special 75% by both of votes represented; unanimous with 80% present); results announced with votes for and against; vote bars only from unpaid orders.
- **Minutes** (S51): drafted from the agenda, attendance and votes (and, optionally, a recording), with the PMR 27(2)(a) contents, signed electronically, distributed within **7 days** with a countdown (PMR 9(e)).
- **Trustee meetings** (S54): standing dates, an agenda assembled from what is due (expired final notices with options, payments over cap, open claims and their AOLs, work orders to approve, resolutions due for review, obligations due), quorum (50%, at least two), interests declared and recusals, the chair's casting vote, interim resolutions when inquorate (no effect until confirmed, PMR 13(4)).
- **Round robins** (S53): a written trustee resolution sent by email or WhatsApp with the exact text and a closing date, each trustee's reply captured unconditionally and archived as the record (Estate Living, 2024).
- **The resolution register** (S52): every resolution numbered (AGM-2026-04, TR-2026-07, TM-2026-11/3), its type, exact text, votes, the rule relied on, effective date (later for some special resolutions, PMR 20(9); from the CSOS certificate for rule changes), conditions, actions with owners and due dates, what it supersedes, a **review date** for standing resolutions, and a **law check** that flags wording CSOS treats as undesirable (deny access for arrears, block votes, fines without due process, interest above the cap). The 60-day window to void a decision (CSOS Act s41) is shown on each.

**The hard cases.** *The AGM with no quorum* (Mopanie model): 0.2950 present at 19:00 → adjourned to Thursday 25 June 2026 at 18:30, still within four months, where those present form the quorum. *A proxy holder with three forms:* the third is rejected with the rule (STSMA s6(5)). *A special resolution passed by less than 50% of total value:* held one week; 25% may demand reconsideration within 7 days (PMR 20(9)). *Parklands:* the 2018 "remove access for arrears" resolution is flagged by the law check and reaches its review date. *An owners' requisitioned SGM* (25% of quotas): if the trustees do not call it within 14 days, the requesters may, with their motions unamended; Tally gives requesters the notice template. "But our Managing agent is refusing to announce it" (a forum member, MyBroadband, 15 Aug 2024) is simply wrong.

**What exists already.** The Mopanie AGM of 18 June 2026 with its quorum worked (0.4300 present) and the trustee meeting of 26 November with five resolutions ([course.md](../domain/course.md) §8.4; [one-case.md](../domain/one-case.md) Part 9); the `Meeting`, `Resolution`, `ResolutionRegister`, `Action` model with invariants MR1–MR10; the notice-period conflicts carried as configurable rules.

### C10. Rules & conduct

**The problem.** Trustees do not know what the rules say when a neighbour complains; "house rules" never lodged with CSOS are enforced; fines are imposed without a hearing; rule changes are voted and never filed; consents are given in a WhatsApp message without conditions. "Ignorance about BC rules is a pain." (a forum member, MyBroadband, 20 Feb 2022).

**Features.**

- **The rules library** (S55): the management and conduct rules in force (the prescribed rules, or the scheme's own with their s10 certificates), consolidated, indexed and searchable, with flags for rules that confer exclusive use, vary PQ effects or impose financial or maintenance obligations (PMR 27(1)(b)); delivered to every new owner and occupier (STSMA s10(6)) and on request within 5 days free (PMR 27(5)–(6)).
- **Rule changes** (S56): draft, the right resolution (special for conduct rules, unanimous for management rules), 30 days' notice of the exact wording, then **Form B within 10 days** with the attachments CSOS lists (consolidated rules, signed minutes or round-robin record, the resolution, the notice, the attendance register), CSOS quality assurance, a referral back amended within 30 business days, the **s10 certificate** (effective only from its date), owners told within 7 business days, and the consolidated rules delivered. A pre-check flags the "undesirable" rules CSOS will not approve.
- **Consents** (S57): pets (consent not unreasonably withheld; assistance dogs deemed), parking outside a bay, marking common property, external appearance (awnings, louvres, satellite dishes), flammables, EUA structures — each a small file with the request, the decision by resolution, **written conditions with reference images**, validity, and withdrawal on breach (*Zelrich*).
- **Conduct cases** (S58): complaint with evidence → first notice citing the rule → second notice with an invitation to a hearing → the hearing (the person's side, witnesses) → the decision minuted and sent → a fine **only** under a CSOS-approved fining rule, smaller than the monthly levy, after warning and second notice → compliance, or a CSOS application (s39(2)). Barking may also be a municipal noise matter; Tally says so.
- **Disputes** (S59): the internal attempt with proof (CSOS Act s40), the CSOS application with its s39 prayers and a lodging resolution, the stages (notice, conciliation, adjudication, order), the order's compliance date, the 30-day appeal window on a point of law, enforcement through the Magistrate's Court (s56).

**The hard cases.** *An Airbnb restriction:* needs a specific, reasonable conduct rule approved by CSOS; Tally runs the rule change and refuses to enforce before the certificate. *A R500 parking fine with no hearing:* not possible without the steps; the fine cannot reach the account (PMR 25(5)). *Solar on the common-property roof:* EUA rights by special resolution or a body-corporate-led installation, plus SSEG registration; a consent file and an improvement (C17). *The louvre that does not match the photo:* the consent's condition and image are the evidence; the removal application is prepared.

**What exists already.** The PCR 1–8 digest, the rule amendment steps, the undesirable-rules list from PD 2025 (law.md §4), *Zelrich*, *the register case*, and the `RuleSet`, `RuleAmendment`, `Consent`, `ConductCase`, `Dispute` model.

### C11. Records & compliance

**The problem.** The statutory year is long and unforgiving, and nobody holds it: the AGM within four months, the audit within four, the CS 2 return within four with the AFS, draft minutes and levy schedule, the CSOS levy quarterly, the ITR14 every year, the valuation every three, records for six. The records themselves live in a spare room. "Owners requesting records must route the request through the very entity whose practices may be questioned" (Annerize Kolbé, Daily Maverick, 15 Nov 2025).

**Features.**

- **The year** (S61): the 117 obligations filtered to those that apply to this scheme and shifted to its year-end, as a calendar and a list — each with its rule, who acts, the deadline, the threshold, the consequence, its status (upcoming, due, done, overdue, not applicable) and the evidence that it was done. Triggers come from dates and from events (a trustee leaves → Form CS 1A; a rule resolution → Form B in 10 days; a reserve urgent spend → report to members).
- **The month-end pack** (S20): a read model frozen on issue — levy roll, receipts and unallocated items, owners' accounts in total, the age analysis, both bank reconciliations, the CSOS levy control, budget against actual, open claims, payments released, decisions and actions (with "minutes due by…" where not yet distributed), and the next 90 days — with the cross-context checks X1–X8 shown green or red.
- **The CSOS return** (S62): Form CS 2 assembled with the signed AFS, the draft AGM minutes, the approved resolutions and the levy schedule, signed by two trustees or a trustee and the agent; the CSOS levy payments and schedules; the CSOS Connect login holder recorded.
- **The audit pack** (S63): in PMR 26(1)(c) order — both bank statements and reconciliations, the levy roll and owner ledgers, the age analysis by owner and period, creditors with municipal debts prominent, loans and guarantees, the reserve per plan item with % funded and shortfall, premiums, claims and expiry dates, amounts due to CSOS — every entry traceable to a statement line and its basis; shared with the auditor (S83), who must be independent of whoever prepared the books.
- **Tax** (S64): levy income separated from other income (interest on investments and arrears, fines, rentals), the R50,000 exemption tracked (IN64), the ITR14 figures; trustees' personal details asked for by SARS held under POPIA.
- **Documents** (S65): every record with its kind, links, date, retention (financial records six years after the transaction, PMR 26(3)), personal-information flag and access log; electronic is fine (PMR 27(8)); purge proposed after retention, never automatic.
- **Access requests** (S66): a member's or bondholder's written request, a 10-day clock (5 for the rules), the records assembled with other owners' personal information redacted, a reasonable copying fee except for the rules, proof of provision; refusal with reasons.
- **Registers** (S67): the PMR 27(2) lists — trustees, members and tenants (ID numbers masked by default), sections with kind, PQ and owner, EUAs, bondholders — always current.
- **POPIA**: an information officer named, a processing notice, ID numbers masked, debts communicated only to the debtor, access logged. Whether a body corporate must register with the Information Regulator is `[UNVERIFIED]`; Tally behaves as if it must.

**The hard cases.** *An AGM that slipped:* the year view shows the 30 June deadline in red from April and the steps behind it, so new trustees are not "expected to sign off on numbers" from a late year. *An owner who wants the member list to requisition an SGM:* POPIA is not a reason to refuse; Tally provides names and sections with contact details withheld unless consented, and records the request. *The small-scheme audit:* no exemption since 2016 (CSOS was reported to be considering one for ten units or fewer; nothing enacted by December 2026).

**What exists already.** obligations.csv (117 rows), calendar.csv (35 events for a 28 February year-end), the month-end pack worked for November ([one-case.md](../domain/one-case.md) Part 9.2), and the `Obligation`, `AnnualCycle`, `AccessRequest`, `MonthEndPack`, `AuditPack` model.

### C12. Owners' portal & communication

**The problem.** Owners cannot see their own statement, the minutes or the budget; they "have no way to directly contact the trustees" (a forum member, MyBroadband, 16 Apr 2015); notices go to stale email addresses; the WhatsApp group mixes tenants and owners and invites defamation; and a notice is only a notice if it went to the address the law recognises, with proof.

**Features.**

- **The owner portal** (S71–S75), on the phone first: *my statement* with every line, its type and its reason ("Interest at 1.5% a month, trustee resolution TR-2026-07 of 25 June 2026"), receipts with dates, the balance and how to pay with the right reference; *notices* addressed to me; *documents* — minutes, budgets, the plan and reserve chart, the rules, the insurance summary and what to do when a geyser bursts; *report a problem* with photos; *ask a question*; *meetings* — the notice, the pack, a proxy by link, remote attendance, and votes where the meeting allows.
- **The tenant view** (S76): the conduct rules, occupier notices, report a problem; never the owner's account.
- **Sending** (S69): any communication (levy notice, statement, reminder, final notice, meeting notice, minutes, excess request, repair demand, consent decision, conduct notice, general news) to the right audience, by each person's **service address** — the section unless an address was elected in writing (PMR 4(5)) — with email, WhatsApp, registered post or hand delivery, and proof kept; bounces retried on the next valid address and the trustee told.
- **WhatsApp**: statements, reminders, notices, maintenance updates and trustee approval prompts as utility templates; replies captured into the record. Arrears messages only to the debtor; **never** to the owners' group.
- **Questions inbox** (S70): owners' questions answered in writing by a named trustee, with a target time, kept as part of the record; common answers linked to the rules assistant (C19).
- **Monthly scheme news**: the reserve against the plan, work done, decisions taken, in plain words.

**The hard cases.** *Mr Naidoo's elected email:* the final notice goes there and, as practice, by hand to the section; never to the tenant. *A special resolution notice:* hand or registered post unless email was elected (STSMA s6(3)–(4) `[CONFLICT]`); Tally lists who still needs paper. *An owner who posts a debtor's name in the group:* Tally cannot moderate WhatsApp, but it gives trustees the TPN warning to share and never produces a list that could be posted.

**What exists already.** The `Communication`, `Delivery`, `Statement`, `OwnerView` model with invariants CM1–CM4; the WhatsApp pricing figures (why-now.md §6).

### C13. Handover

**The problem.** Trustees change every year or two. When they do, the records, the decisions and the open matters must survive the person. *Kalbarri* lost a claim across a change of trustees; The register case turned on a register nobody had; a former trustee and agent allegedly kept the records; the last trustee resigns and the bank writes to the owners.

**Features.**

- **The handover pack** (S77), kept current all year and frozen on the day: the rules and any pending Form B; the resolution register and minute book; the registers; the bank mandate, signatories and online-banking users **to change**; the levy roll, age analysis and every arrears file with its next step; the budget, plan and reserve by item; the policy, schedule, valuation date, claims register and every **open claim with its missing documents**; open work orders, repair demands and contractor papers; CSOS registration, Connect login holder, last CS 2 and levy payments; SARS number and last return; delegations that lapse with the term; and a list of logins to hand over and then change.
- **The new trustee's first week**: a guided tour of what is open, in force and due, with the year view; a "sign-off" checklist for the incoming trustee to confirm each item, so nobody signs what they cannot see.
- **Role changes**: delegations expire with the term (PMR 7(6)); Tally revokes access of a trustee who leaves, flags the bank mandate and Form CS 1A, recomputes the trustee quorum and, if below quorum, limits the board to appointing replacements or calling a general meeting (PMR 13(2)).
- **From an agent**: the PMR 27(7) 10-day records demand (C14, C15).

**The hard cases.** *Two of three trustees resign at the AGM* (Thandi's scheme): quorum is still two, so the remaining trustee and Thandi can act; the pack is already there. *The last trustee resigns:* Tally tells the owners how to call a general meeting to elect trustees, and keeps the records with the body corporate, not the person.

**What exists already.** The handover checklist ([course.md](../domain/course.md) §2.11) and the `Handover` aggregate.

### C14. Working with a managing agent (oversight mode)

**The problem.** Trustees with an agent stay legally responsible but see only the agent's pack. The worst cases are theft across hundreds of schemes (Constantia; West Rand, 2023); the common ones are arrears left for years, slow maintenance, unanswered emails and records the agent controls. CSOS's advice is close to a product requirement: money in "a bank account that is in its own name", trustees who "not only have signing power on the account, but authorise all payments themselves" (CSOS media statement, 11 May 2023).

**Features.**

- **The agent overview** (S78): who the agent is, the mandate's term (≤ 3 years; two months' notice, PMR 28(7)), the **FFC** in the managing-agent category with its expiry, the agent's fidelity cover, what reports are due and whether they came, and a monthly scorecard (statement received on time; reconciliation matches the bank; approvals turned around; arrears acted on; work orders on time; owner questions answered).
- **The mandate** (S79): the services and fees, the extras (demand letters, handovers, clearance certificates, extra meetings), the delegations given to the agent with caps, and the renewal date with a decision prompt three months before.
- **Approvals** (S80): the agent loads payments with invoices and bases; **a trustee releases** each one (or the agent's share of a two-signature release); nothing over the agent's cap goes without a resolution.
- **The money** (S81): the scheme's own admin and reserve balances from statements the trustees import or receive directly from the bank, side by side with the agent's reported figures; a red flag when they differ, when money sits in the agent's trust account rather than the body corporate's (PMR 21(4)(b)), or when reserve interest is not credited to the reserve.
- **The agent's monthly pack checked**: the levy roll, the age analysis by owner (not just a total), collections steps per account, open claims and work orders, compared with what Tally holds.
- **Two ways to work.** *Light:* the trustees use Tally alone and upload the agent's pack and statements. *Shared:* the agent works in Tally on the scheme (loading payments, sending notices, running the levy month) and the trustees supervise; a later step is an import from the agent's system through a translation layer.
- **Leaving the agent**: the resolution (ordinary to decline renewal, special for early cancellation), the notice, the PMR 27(7) records demand with a 10-day clock and the checklist of what must come back, then set-up from the handover (C15).

**The hard cases.** *A bucket trust account:* there is no balance in the scheme's name to check; Tally says so plainly, shows the CSOS advice, and puts "open an account in the body corporate's name" on the agenda. *An agent who will not co-operate:* the light mode still works from bank statements and the agent's PDF. *The agent as proxy holder:* rejected (PMR 20(6)). *The agent drafting the minutes:* the trustees approve and sign them in Tally.

**What exists already.** The agent duties and checks ([course.md](../domain/course.md) ch. 11), the CSTM story (stories.md §3), and the anticorruption layer for an agent's system in the context map.

### C15. Scheme set-up & registers (inferred)

**Why it is needed.** Nothing works until the scheme is in: sections and PQs from the sectional plan, owners and tenants, service addresses, opening balances, the budget, resolutions in force, the bank history. Schemes arrive from a spreadsheet or from an outgoing agent's handover, and the opening balances must agree to the last audited AFS.

**Features.** A set-up wizard (S05): the scheme's identity and CSOS number; sections and PQs imported from the plan (never calculated) with the sum checked to 1.0000; owners (person, trust, company, estate), occupiers and bondholders; service addresses with written elections; trustees and offices; financial year-end and management mode; the budget and the resolutions in force (raising levies, interest, delegations), each attached; opening balances per owner with their ageing, checked against the AFS; six months of bank statements to learn payer patterns; the policy schedule; the plan. Each gap is a task on "today". Owners are invited to the portal and asked to elect an email address in writing.

**Hard cases.** *No interest resolution on file:* interest is off until one is passed and notified. *An outgoing agent's balances that do not reconcile:* opening balances are held as "unconfirmed" and shown as such until the trustees resolve them.

### C16. Sales, transfers and owner changes (inferred)

**Why it is needed.** Every sale touches the levy roll, the registers, the vote and the rules. The clearance certificate is the body corporate's strongest security (*Marsh Rose*, R312,903.21 demanded before transfer).

**Features.** A conveyancer's request logged; clearance figures to a date (S26); the certificate signed by two trustees on a resolution; the transfer date recorded; the old account closed and the new one opened pro rata; the new owner added to the registers, sent the rules and a levy notice and asked for a service address; the bondholder updated. Tenants starting or ending a lease: occupier records and rules delivered (STSMA s10(6)).

### C17. Special levies, improvements & projects (inferred)

**Why it is needed.** "I also do not want to be hit with an extra ordinary levy down the line to right any past ills!" (a forum member, MyBroadband, 17 Feb 2015). Owners argue about whether trustees may raise one at all (they may, by written resolution, PMR 21(3)(a)). Improvements are not repairs and have their own rules (PMR 29).

**Features.** The special levy builder (S14): purpose, why it cannot wait for the next budget, amount, apportionment by PQ, instalments, the written trustee resolution, due on passing (STSMA s3(3)–(4)), and a refusal if it is topping up an overspent line. The improvement file (S42): reasonably necessary or not; for a necessary one, **30 days' written notice** to all members with cost, funding and drawings, and a special resolution if any member asks for a meeting; otherwise a unanimous resolution; prepaid meters with a special resolution and **60 days' notice** to members and occupiers (PMR 29(4)). Solar and fibre as worked examples.

### C18. Utilities recovery (inferred)

**Why it is needed.** Many small schemes buy water or electricity in bulk and recover per unit. "Payment for water in our sectional title complex is based on readings taken from the main water meter." (reader, Property24, 9 Jul 2009). One owner's utility arrears can put the bulk account for every unit at risk (*The Straight*: R16,610.68 of electricity in R107,940.63).

**Features.** Meter readings by unit (photo or import), each unit's share by meter or by PQ as the scheme resolved, a `UTILITY_RECOVERY` charge on the levy run, utility arrears tracked apart from levy arrears but on the same statement, and the bulk account's payment and arrears watched in the month-end pack. A disconnection only ever with a court order.

### C19. The rules assistant (inferred)

**Why it is needed.** Volunteers "generally don't know all the ins-outs of laws & regulations" (a forum member, MyBroadband, 12 Sep 2017), and owners dispute the rule itself.

**Features.** "Ask" (S60): a question in plain words ("can we charge the downstairs owner an excess?", "can we stop a tenant's gate access?", "how much notice for a special resolution?") answered from the scheme's own rules, the PMR, the PCR and CSOS directives, **with the clause cited**, the uncertainty marked where the sources conflict, and a link to the screen that does it. It can read an uploaded policy wording or invoice and propose, never decide. Every legal or financial act still needs a trustee. Answers are logged.

## Information architecture

**What a person meets first: Today (S01).** Every trustee signs in to the same question answered three ways:

1. **Where you are.** The scheme's month and year in one strip: "November 2026 · month 9 of FY2026/27 · AGM in 6 months (by 30 June 2027) · 2 of 24 accounts in arrears · reserve R165,480 (on plan)". In oversight mode: "Agent report for October received · bank matches agent · 1 payment to release".
2. **What matters now.** Cards ranked by deadline and risk, each with its rule: "2 receipts unallocated — reminders are waiting"; "Final notice due today for section 7 — figures ready"; "Claim INC-2026-031: insurer approved; AOL needs two signatures"; "Ms Botha's excess proof due 3 Dec"; "Minutes of 26 Nov due by 3 Dec"; "Reserve transfer R7,200 to release"; "TR-2026-07 due for review in June". Red when a legal deadline is near or past.
3. **What to do next.** One primary button per card that opens the screen with the work already prepared, and a short "your tasks" list for this trustee (as loader, as releaser, as maintenance trustee).

Owners meet a different first screen (S71): their balance, the next due date, the latest notice, and "report a problem". Bookkeepers, auditors and brokers meet a room for their job (S82–S84).

**The menu.** Every capability has a place. The left-hand menu has five groups, shown in the same order to every trustee; the Agent group appears only in a scheme with a managing agent.

| Menu group | Place | The question it answers | Capabilities | Screens |
|---|---|---|---|---|
| — | **Today** | Where are we, what matters, what next? | all | S01, S03 |
| **Money** | Levies | What does each owner owe, and on what basis? | C1, C17 (special levies), C18 | S10–S14 |
| | Bank | Who paid, what is unmatched, do the books agree? | C2, C4 (funds), C11 (month-end) | S15–S20 |
| | Arrears | Who is behind, what was done, what next? | C3, C16 (clearance) | S21–S27 |
| | Payments | What is going out, on what basis, who released it? | C4 | S28–S30 |
| | Plan | What will the year cost, what will the building need, is the reserve enough? | C5, C6 | S31–S34 |
| **Building** | Maintenance | What is broken, whose is it, who is fixing it? | C7, C17 (improvements) | S35–S42 |
| | Insurance | Are we properly insured, and where is each claim? | C8 | S43–S45 |
| **Governance** | Meetings | Was it decided properly, and is it done? | C9 | S46–S54 |
| | Rules | What do the rules say, and are we applying them fairly? | C10, C19 | S55–S60 |
| | Records | What is due, and can we prove it? | C11 | S61–S67 |
| **People** | Owners | Who owns and lives here, and what have we told them? | C12, C15 (registers), C16 | S68–S70 |
| | Agent *(with-agent mode)* | Is the agent doing what we pay for, with our money in sight? | C14 | S78–S81 |
| | Handover | What must the next trustee know? | C13 | S77 |
| **Settings** | Scheme, set-up, schemes, tasks | How is this scheme set up? | C15 | S02, S05, S06 |

**How people move.** From Today, every card opens its place with the work prepared, and every place links sideways along the joins the field breaks: an owner's account (S12) links to its arrears file (S22), its notices (S69) and its allocations (S16); an incident (S36) links to its claim (S44), work order (S38) or repair demand (S41); every resolution (S53) links to what it authorised, and every charge, payment or notice links back to its resolution. A global search finds a section, an owner, a resolution number, a claim or an amount. The breadcrumb always shows the scheme and the financial year.

**The owner portal and the outside rooms** are separate front doors on the same records: the portal shows an owner only their own account and the scheme's shared documents; the rooms give the bookkeeper (several schemes), the auditor (read-only, one year) and the broker (one claim or one renewal) exactly what their job needs.

<div id="flow-ia" class="flow"></div>

## User journeys

Four journeys are drawn; three more are written. Each goes from a trigger to a result, with its screens.

### Journey 1: the November levy month (finance trustee, second trustee, owners)

**Trigger:** 1 November. **Result:** a month-end pack that agrees to the cent on 1 December.

1. **1 Nov.** Today shows "Levy run for November ready". Pieter opens S11; the seven checks are green; he posts LR-2026-11 (R47,760.00).
2. **2 Nov.** Owners pay; the due date is the 2nd because the 1st was a Sunday.
3. **3 Nov.** Pieter uploads the admin account CSV (S15). Tally matches 21 credits, flags section 3 (part) and section 22 (over), suggests MG81 → section 18, and leaves NOV LEVY unallocated (S16, S17). He confirms section 18 and emails Mr Nkosi from S17.
4. **4 Nov.** Reminders to sections 3 and 7 are released once the unallocated item is reviewed (S21).
5. **5 Nov.** Mr Nkosi replies; NOV LEVY allocated to section 11 at value date 2 Nov. Four payments loaded by Pieter, released by Lerato on her phone (S29).
6. **10 Nov.** Today: "Reserve transfer R7,200" (Pieter loads, Lerato releases) and "Final notice due for section 7" (S23: R3,379.39; R1.68 a day; act after 24 Nov). Sent to the elected address, proof kept.
7. **30 Nov.** Interest posted (S12): R48.79 and R4.36. Bank interest and charges classified.
8. **1 Dec.** Pieter closes the month (S20): X1–X8 green; the pack goes to the trustees.

<div id="flow-journey-levy" class="flow"></div>

### Journey 2: the burst geyser (owner above, owner below, maintenance trustee, trustees, broker)

**Trigger:** 12 November, 06:40. **Result:** the claim closed with the control account at zero and the excess paid by the right owner.

1. Ms Botha switches off the isolator and water, photographs, and reports in the portal (S73); Tally opens INC-2026-031 with origin 14 and affected 9 (S36).
2. Anele sees it on Today; "who fixes what" (S37) answers: the geyser is section 14's to maintain (PMR 31(1)) and the body corporate's to insure; the schedule says one R2,000 excess per geyser event.
3. Anele opens the claim (S44), lodges with the broker (LB-26-4471); the checklist shows what is outstanding; the broker sees the claim room (S84).
4. 13–17 Nov: plumber's report, new CoC (filed on section 14's geyser component, S40), ceiling quote R6,400, assessor shown the 2019 CoC.
5. 25 Nov: approval R16,200. Today: "AOL needs two signatures and a resolution". 26 Nov: TM-2026-11/2 passes (S54); Lerato and Anele sign; excess request ER-2026-031 to Ms Botha with the rule, proof in 7 days; **not** on her levy account.
6. 27 Nov: plumber paid R11,800 against the claim (S29). 3 Dec: ceiling repaired, Mr Molefe signs off in the portal; R6,400 paid; insurer settles; excess received; the control account nets to zero; the register updated (S45).

<div id="flow-journey-geyser" class="flow"></div>

### Journey 3: the AGM (trustees, owners, auditor)

**Trigger:** month −3 before year-end. **Result:** a quorate AGM within four months, minutes in 7 days, the levy notice in 14, the CS 2 return filed.

1. Dec: update the plan (S33), get valuation quotes (S43). Jan: draft budgets and run the reserve test (S31, S32).
2. 28 Feb: year-end; the audit pack goes to the auditor (S63, S83). Apr: AFS signed; trustees' report and plan implementation report drafted.
3. May: the AGM builder (S47) assembles the PMR 17(6) agenda and documents; notice with the right period (S48) to every member, bondholder and the agent; Form C and nominations.
4. Owners lodge proxies online (S75); Tally checks the two-member limit and rejects the agent.
5. The meeting room (S50) counts quorum by value; if short after 30 minutes, the adjourned meeting is noticed for the same day next week. Votes by value and number; results announced.
6. Minutes drafted and signed (S51) within 7 days; resolutions registered with review dates (S52); the levy notice within 14 days (S13); the CS 2 return with the AFS, draft minutes and levy schedule (S62); the handover pack for new trustees (S77).

<div id="flow-journey-agm" class="flow"></div>

### Journey 4: from one missed levy to a CSOS order (owner-landlord, tenant, trustees)

**Trigger:** a due date passes unpaid. **Result:** the debt paid, under an arrangement, or ordered, without touching the tenant.

Reminder → final notice at the first miss (S23) → 14 days → agenda item with options and cost (S22, S54) → acknowledgement of debt offered (S24) → if signed, instalments tracked; if not, the CSOS pack for a fixed amount at the lodging date (S25), with optional rent redirection → conciliation, adjudication, order → an unpaid order bars the ordinary vote → at sale, the clearance certificate secures the rest (S26). Warnings for prescription and in duplum all the way.

<div id="flow-journey-arrears" class="flow"></div>

### Journey 5: a new trustee takes over (written)

Thandi is elected; her access opens on the day the minutes record her election. Today shows "Welcome: 14 things are open". She walks the handover pack (S77): two arrears files, one open claim missing an AOL, a work order, three standing resolutions with review dates, the delegations that lapsed with the old term, the bank mandate to change and the logins to rotate. She confirms each item; the old chair's access ends. The year view (S61) shows the AGM minutes due in 7 days and the CS 2 return in four months.

### Journey 6: trustees supervise their agent (written)

Jabu's scheme turns on oversight mode. The agent loads October's payments (S80); Jabu releases them on his phone. He imports the scheme's own bank statement; S81 shows the agent's reported balance matches. The scorecard (S78) shows the age analysis by owner came late and one account has had no step for 90 days; he raises it in the questions thread and adds it to the trustee agenda. Three months before renewal, S79 prompts the decision with a year of scorecards.

### Journey 7: a neighbour's leak, the Bay Ridge route (written)

The downstairs tenant reports stains (S73). Anele logs the incident with photos (S36), arranges access, gets a plumber's report naming the upstairs shower trap, and "who fixes what" confirms it is the upstairs owner's (s13(1)(c)). The trustees resolve responsibility by round robin (S53). The repair demand (S41) goes with the report and deadlines of 14 and 30 days. On day 15 Today shows "Deadline passed: step in or extend?"; the owner has fixed the seal; the ceiling below is signed off on day 28; the file closes and is reported at the next meeting.

## Architecture in outline

**Shape.** One application with ten modules, one per bounded context, in a hexagonal arrangement: the domain core holds the aggregates and invariants of [model.md](../domain/model.md); ports define what the core needs from the world; adapters plug in banks, messaging, documents and signatures. A modular monolith is right for a small team and a few thousand schemes; the module boundaries are the bounded contexts, so any one can be split out later.

- **The core.** The ten modules, each owning its tables and its language. Cross-module effects travel as domain events through an **outbox** (`LevyRunPosted` → Funds proposes the reserve transfer; `FinalNoticeExpired` → Meetings adds an agenda item; `ClaimApproved` → Meetings drafts the AOL resolution). Read models (the levy roll, the age analysis, the month-end pack, the audit pack, the owner view) are built from events and frozen where the law needs a dated version.
- **The rules table.** The 117 obligations, the 92 figures, the calendar and the configurable conflicts (interest ceiling, CSOS levy base and dates, notice periods, the Reg 2 exact-25% tier) are data, versioned, with an effective date and a source, not code. A rule change ships as a data release with a note to schemes.
- **Ports and adapters.** `StatementSource` (CSV, OFX and MT940 importers for FNB, Standard Bank, Absa, Nedbank and Capitec; a bank API where one exists, such as Investec's); `PaymentsGateway` (later: PayShap Request and pay-by-bank through a licensed provider; Tally never holds scheme money); `Messaging` (email with delivery logs; the WhatsApp Business Platform; registered-post and hand-delivery records); `DocumentStore` (object storage in a South African region); `SignatureService` (electronic signatures for minutes, AOLs, round robins, certificates); `AccountingExport` (journals for Xero and Sage); `CsosForms` (CS 2, Form B, s39 applications as packs, because CSOS Connect has no API); `DocumentReader` (AI reading of invoices, quotes, policies and minutes, always proposing, never posting).
- **Front doors.** The trustee web app (desktop and phone), the owner and tenant portal, a WhatsApp bot for reports, approvals and statements, the outside rooms (bookkeeper, auditor, broker), and the scheduler that runs the calendar's clocks.
- **Trust and safety.** Two-person controls enforced in the core, not the UI; every state change audited with who and when; personal information minimised and masked; each scheme's data separated; backups in South Africa; access ends when a trustee's term does.

<div id="flow-arch" class="flow"></div>

## Existing systems and the missing joins

| Gap | Between | What it costs today | What closes it in Tally |
|---|---|---|---|
| A credit has no section | Bank ↔ levy roll | Hours of matching; reminders and interest on money already paid (R177.51 false interest on section 11 by January, sample); CSOS's own R184.7m unallocated | Reference + history matching at value date; the unallocated list that holds reminders (C2) |
| A charge has no paper | Levy roll ↔ resolutions | Claims refused (*Monte Carlo*, R115,580.46) | Every charge typed with its basis; interest locked without resolution and notice (C1, C3) |
| An arrear has no next step | Levy roll ↔ letters ↔ legal | Years (*Bondi*, six; *Charlemagne's*, fifteen); arrears "3 or 4 years behind" | The collection policy as a state machine with the final notice at the first miss (C3) |
| The bookkeeper sees only the bank | Bank ↔ ledger ↔ decisions | Wrong postings; claim costs in R&M; an excess on the levy account | Payments tagged to their basis; journal export with the basis attached (C4, S82) |
| The plan is not the budget | Building ↔ plan ↔ reserve ↔ budget | Special-levy shock; the Reg 2 floor mistaken for a target | The reserve test on the draft budget; the plan item by item (C5, C6) |
| A leak has no owner | Incident ↔ responsibility ↔ demand | 37 months and R70,000 held back (Bay Ridge) | Who-fixes-what with the rule; the dated repair demand (C7) |
| A claim has no checklist | Incident ↔ claim ↔ AOL ↔ excess | A lost claim (*Kalbarri*); up to R18,200 from the admin fund (sample); two excesses | The claim file, the AOL resolution, the excess by the rule, the control account (C8) |
| A decision has no register | Meeting ↔ minutes ↔ actions ↔ review | A tenant locked in on a six-year-old resolution (Parklands) | The resolution register with actions, review dates and the law check (C9) |
| Quorum has no register | Meeting ↔ attendance | A meeting that cannot be proven (*the register case*) | Live quorum by value; signed attendance and proxies (C9) |
| The year has no owner | Calendar ↔ people | Non-compliance: no AGM, unaudited AFS, unsigned minutes (CSOS AR 2025/26) | The year from the 117 obligations (C11) |
| The records leave with the person | Trustees ↔ trustees | New trustees signing what they cannot check | The handover pack (C13) |
| Trustees cannot see the agent's work | Agent's system ↔ trustees | About R80m lost across about 450 schemes (CSTM) | Oversight mode: own balances, every payment released by a trustee, scorecard (C14) |

## Delivering 80% of the value at 20% of the cost

**Where the 80% is.** Most of the value, and most of the risk, sits in five places: the levy month (C1, C2, C4), the arrears ladder to the final notice and the decision (C3), the resolution register (C9), the year calendar (C11) and the claim checklist (C8). They answer the commonest CSOS dispute (arrears, 66%), the commonest non-compliance (AGM, audit, minutes), the commonest claim (geysers) and the commonest loss of a case (a missing resolution). Each is mostly rules and records, cheap to build once the model is right.

**Where the 20% of cost goes, and how it is kept small.**

| Expensive thing | Cheap way that keeps most of the value |
|---|---|
| Live bank feeds | Statement import (CSV/OFX/MT940); feeds only where a bank offers an API |
| Collecting money (PayShap, debit orders) | References and matching now; a licensed provider's PayShap Request later, priced per transaction |
| A full general ledger | Two fund ledgers and owner accounts in Tally; journals exported to the bookkeeper's Xero or Sage for the AFS |
| Integrations with agents' systems | Light oversight mode from the scheme's own bank statements and the agent's pack |
| CSOS integration | Packs and forms ready to upload to CSOS Connect |
| Video meeting software | Use any video tool; Tally does notice, attendance, quorum, votes and minutes |
| AI | Bounded uses only (reading invoices and policies; drafting minutes; the rules assistant), always proposing, never deciding |
| Native apps | A phone-first web app and WhatsApp |

**The package and the tiers.** One product, three tiers by the scheme's situation, flat per scheme within a size band, which suits small schemes better than per-unit pricing (PayHOA, StrataBody and VulaKomplex price this way, [market.md](research/market.md) §9). Prices are **proposals to test**, anchored to the figures below.

| Tier | For | What is in it | Proposed price |
|---|---|---|---|
| **Tally Self-managed** | Schemes of 10–40 units run by their trustees | All nineteen capabilities; owner and tenant portal; bookkeeper, auditor and broker rooms; email; WhatsApp at a fair-use allowance | **R599 a month excl. VAT** (R689 incl.); R5,990 a year if paid annually. Above 40 units, +R15 per unit |
| **Tally Oversight** | Schemes of 10–40 units with a managing agent | Today, the money view and payment release, arrears by owner, claims and work-order tracking, meetings and the resolution register, the year, handover, the agent scorecard and mandate; the agent may work in it | **R349 a month excl. VAT** (R401 incl.) |
| **Tally Lite** | Schemes under 10 units | Levy roll and matching, final notices, payments with two trustees, the year, the resolution register, owner statements | **R249 a month excl. VAT** (R286 incl.) |
| **Founding schemes** | The first 30 design partners | Self-managed at half price for 12 months in exchange for interviews and anonymised cases | R299 a month excl. VAT |

**The anchors.**

- **Against the agent.** Mopanie (sample) would pay an agent at the published R105 per unit with a R2,500 minimum about **R34,776 a year incl. VAT**, before extras. Tally Self-managed is **R8,268 a year incl. VAT** (R689 × 12), about 1.7% of Mopanie's R480,000 admin levy against the agent's 7.2%. Honesty requires the other half: Mopanie also pays a bookkeeper R30,000 a year, so the comparison is "trustees + bookkeeper + Tally" against "agent". The claim to test is that Tally makes the bookkeeper faster and the trustees' evenings shorter, not that it replaces either.
- **Against the software.** VulaKomplex R499 a month up to 50 units; MyStrata R15–R35 per unit (R360–R840 for 24 units); Regalis from R45 per unit excl. VAT (R1,080 for 24 units). R599 sits inside that range; Tally must earn it on depth (the reserve test, the plan, the final notice and CSOS pack, claims, meetings by the PMR), not on price.
- **Against failure.** One refused arrears claim (*Monte Carlo*, R115,580.46), one claim paid from the admin fund (sample R18,200) or one year of R70,000 held back (Bay Ridge) costs more than ten years of Tally.
- **Levies carry no VAT**, so the VAT on Tally and on an agent is a real cost to the scheme; prices are shown both ways.

**The alternatives considered.**

1. **Per-unit pricing** (R20–R30 per unit). Fairer across sizes, but small schemes pay little and the bill moves with each unit; kept only above 40 units.
2. **A percentage of collections** (as Manage.Management's 3% in the UK). At Mopanie 3% of about R573,000 a year of levies is about R17,000: too close to an agent's fee, and it ties Tally to handling money. Kept as an option for a later collections service.
3. **Free software, paid payments.** Attractive with PayShap Request, but it needs a licensed partner and puts Tally between owners and their money before trust is earned.
4. **Sold through brokers or bookkeepers** as part of their service. Likely a channel (a bookkeeper or broker bundles Tally), not a replacement for direct pricing.
5. **A managing-agent tier** for small agencies (segment D). Later: the same engine across many schemes, priced per scheme.

## The steel thread

**What already works.** Nothing runs yet: there is no code (see [what-we-have-built.md](research/what-we-have-built.md)). What exists is the model, the rules data and one month worked to the cent. The steel thread turns that month into the first thing that really works.

**The thread.** *The November 2026 levy month for Mopanie Gardens (sample)*, the thinnest path that touches every layer — screens, use cases, domain aggregates and their invariants, persistence, an import adapter, a document renderer — and ends in a month-end pack whose figures are the test.

| # | Step | Screen | Use case → aggregate | Invariants it must keep | Expected result (one-case.md) |
|---|---|---|---|---|---|
| 1 | Set up Mopanie from a seed file: 24 sections and PQs, owners, the budget, TR-2026-06/07/08, the levy notice, opening balances at 1 Nov (section 7 owes R1,694.24), bank openings (admin R42,315.00; reserve R157,500.00) | S05 (seed only) | `ImportScheme` | SO1 (Σ PQ = 1.0000), SO2 | Scheme loaded |
| 2 | **Levy run** for November: draft, seven checks, post | S11, S10 | `PostLevyRun` → LevyRun, OwnerAccount | LC1, LC2, LC4, X1 | 72 charges; **R47,760.00** = 40,000.00 + 7,200.00 + 560.00; due date **2 Nov** (1 Nov a Sunday) |
| 3 | **Import the bank statement CSV** for the admin account, 1–30 Nov (24 levy credits, interest, debits P1–P9, the transfer) | S15 | `ImportStatement` → StatementImport | FB8 (opening = last closing) | 34 lines (25 credits, 9 debits); opening R42,315.00 |
| 4 | **Match receipts** by reference: 21 exact; section 3 **part** (R1,000 of R1,670); section 22 **over** (R3,000, credit R490); MG81 **suggested** → section 18, confirmed; NOV LEVY **unallocated**, then confirmed → section 11; 16 Nov R670 → section 3. All at **value date** | S16, S17 | `SuggestAndAllocate` → StatementLine, OwnerAccount | LC6 (value date), M3 (reminders held), X2 | Levy receipts **R46,580.00** = credits R46,880.00 − interest R300.00; unallocated at month-end **R0.00** |
| 5 | **Owner balances and age analysis** | S12, S21 | read models | LC10, LC14 | Section 7 current R1,718.79 + 30 days R1,694.24; section 3 R4.36; section 22 −R490.00 |
| 6 | **Interest by the trustee resolution**: accrual daily at 1.5% ÷ days in month from the day after the due date, rounded once, posted 30 Nov | S12 | `PostInterest` → OwnerAccount, InterestRule | LC5 (resolution + notice + ceiling), LC6, in duplum | Section 7 **R48.79** (25.4136 + 23.3800); section 3 **R4.36**; total **R53.15** |
| 7 | **PMR 25(2) final notice** for section 7, dated 10 Nov, to the elected email, rendered as PDF, delivery logged (email stubbed) | S23, S22 | `GiveFinalNotice` → FinalNotice | LC9, CM1, CM4 | Pay **R3,379.39** now (R3,340.00 + **R39.39**); **R1.68 a day** from 11 Nov; act after **24 Nov**; foots to R48.79 at month-end |
| 8 | **Reserve transfer**: proposed by policy (raised), loaded by one user, released by a different user; matched to the statement debit | S29 | `ProposeTransfer`, `Release` → InterFundTransfer, Payment | FB6 (two different trustees), X4 | **R7,200.00**; reserve account closes **R165,480.00** with R780 interest |
| 9 | **Month-end pack**: close, check X1–X4 and FB8, freeze and issue | S20, S01 | `CloseMonth`, `IssuePack` → MonthEndPack | X1, X2, X3, X4, FB8 | Owners: 1,694.24 + 47,760.00 + 53.15 − 46,580.00 = **R2,927.39** = age analysis; admin cash **R38,295.00**; reserve **R165,480.00**; both = statement |

**What the thread proves.** That the model's hardest small rules work together: the due-date rule (M1), value dates (M2), the unallocated list holding reminders (M3), credits (M4), accrual versus posting (M6), the CSOS levy as a pass-through (M8), the reserve transfer basis (M9), the final notice to the owner and not the tenant (M15), the pack as a read model (M19). And that a volunteer can do the month in a handful of screens.

**The layers it touches.** Screens S01, S10, S11, S12, S15, S16, S17, S20, S21, S22, S23, S29 (working); use cases as above; aggregates LevyRun, OwnerAccount, StatementImport, InterestRule, FinalNotice, InterFundTransfer, Payment (transfer only), MonthEndPack; a Postgres store; a CSV importer for one bank's format; a PDF renderer; an email adapter that logs instead of sending; the rules table for the interest ceiling and the CSOS levy formula.

**The test.** The expected figures above are the acceptance tests, taken from [one-case.md](../domain/one-case.md) Parts 3 to 10, and the thread passes only if all of them hold to the cent: levy roll R47,760.00; receipts R46,580.00; unallocated R0.00; interest R48.79 and R4.36; owners' closing R2,927.39 made up of R3,413.03, R4.36 and −R490.00; final notice R3,379.39 with R39.39 and R1.68 a day; transfer R7,200.00; admin R38,295.00; reserve R165,480.00. Two negative tests go with them: a reminder must not go to section 11 while NOV LEVY is unallocated, and interest must refuse to post if TR-2026-07 is unlinked.

**Drawn, but not working, in the prototype.** Every other screen in the [screen list](#the-product-screen-by-screen) is drawn with sample data and does not act: payment approvals beyond the transfer (the contract payments come in as classified bank debits), delegations and caps, the CSOS levy payment, budgets, the reserve test and plan, maintenance, who-fixes-what, insurance and the geyser claim, meetings, proxies, quorum and the resolution register, rules, consents, conduct and disputes, the year, the CSOS return, audit pack and tax, documents and access requests, the owner and tenant portal, sending by email and WhatsApp, handover, the agent mode and the outside rooms, the arrangement and CSOS pack, clearance, set-up beyond the seed file, and the rules assistant.

<div id="flow-steel" class="flow"></div>

## The product, screen by screen

Each screen has a stable id. The prototype draws every one; the steel thread makes the ones marked ● work.

### Global

| Id | Screen | Purpose | What it shows | Actions | Serves |
|---|---|---|---|---|---|
| S01-today ● | Today | Where we are, what matters now, what to do next | The month and year strip; ranked cards with rules and deadlines; my tasks; exposure warnings | Open the prepared work; snooze with reason | Every trustee; all journeys |
| S02-schemes | My schemes | Switch scheme | Each scheme with its alerts | Switch | Bookkeeper, agent, trustee of two schemes |
| S03-tasks | Tasks and approvals | Everything waiting for me | Payments to release, signatures, actions due | Approve, sign, complete | All trustees |
| S05-setup | Scheme set-up | Bring the scheme in | Wizard steps and gaps | Import plan PQs, owners, balances, statements, resolutions | New schemes, new trustees (C15) |
| S06-settings | Scheme settings | How this scheme runs | Year-end, mode, references, rounding, transfer basis, configurable rules with sources | Change with a resolution reference | Chair, finance trustee |

### Money

| Id | Screen | Purpose | What it shows | Actions | Serves |
|---|---|---|---|---|---|
| S10-levy-roll ● | Levy roll | The month at a glance | Every section: PQ, charges by type, opening, receipts, interest, closing; totals against budget | Drill into an owner; export | Treasurer; journey 1 |
| S11-levy-run ● | Levy run | Post the month's levies | Draft charges; the seven checks; the resolution | Post; reverse with reason | Treasurer; steel thread |
| S12-owner-account ● | Owner's account | One owner's full story | Every entry with value date, type, basis; balance; ageing; interest to date and per day | Statement; full account (PMR 25(7)); note | Treasurer, owner queries |
| S13-levy-schedule | Levy schedule and notice | The year's levies and the PMR 25(1) notice | Per-section levies; notice status and 14-day countdown; levy certificates | Generate and send; interim increase; back-dated run | Treasurer, chair; AGM journey |
| S14-special-levy | Special levy | Raise one lawfully | Purpose, necessity, apportionment, instalments | Draft resolution; raise | Trustees (C17) |
| S15-bank-import ● | Bank import | Bring in a statement | Upload, format detected, lines, opening/closing check | Import; attach PDF | Treasurer, bookkeeper |
| S16-matching ● | Matching | Allocate credits | Matched, part, over, suggested, unallocated; value dates | Confirm, re-allocate, mark not-levy | Treasurer |
| S17-unallocated ● | Unallocated receipts | Money not yet matched | Each credit, age, actions | Email likely payer; allocate | All trustees |
| S18-funds | Funds and accounts | Where the money is | Both accounts, reconciliations, inter-fund balance, commitments | Reconcile | Trustees |
| S19-csos-levy | CSOS levy | The pass-through | Charged by month, due by quarter, payments, schedules | Propose payment; send schedule | Treasurer |
| S20-month-end ● | Month-end | Close and issue the pack | Checks X1–X8; the pack's nine sections | Close; issue; reopen with reason | Treasurer, trustees, auditor |
| S21-arrears ● | Arrears | Who is behind | Age analysis by owner; status; next step; warnings | Open file; send reminders | Treasurer; journey 4 |
| S22-arrears-file ● | Arrears file | One account's collection story | Every step, document, cost, decision | Add step; put on agenda; hand over | Treasurer, trustees |
| S23-final-notice ● | Final notice | The PMR 25(2) notice | Figures to the day; wording; address; proof | Send; print | Treasurer; steel thread |
| S24-arrangement | Payment arrangement | Acknowledgement of debt | Amount at date, instalments, status | Offer; record signature; track | Trustees, owner in arrears |
| S25-csos-application | CSOS application | The s39 pack | Claim at a date, evidence list, lodging resolution, rent redirection | Assemble; export | Trustees |
| S26-clearance | Clearance | Figures and certificate on sale | Amounts to a date; signatures | Issue figures; sign | Trustees, conveyancer (C16) |
| S27-collection-policy | Collection policy and interest | The rules of collection | Interest rule with resolution and notice; steps; allocation order | Adopt by resolution | Trustees |
| S28-payments | Payments | What goes out | Proposed, approved, released, cleared; by basis | Propose; filter | Treasurer, trustees |
| S29-payment ● | Payment | Approve one payment | Payee, invoice, basis, cap, budget left, conflict check, loader and releaser | Load; release; reject | Second trustee; steel thread (transfer) |
| S30-delegations | Delegations and mandate | Who may do what | Delegations with caps; bank signatories | Grant, revoke (by resolution) | Chair |
| S31-budget | Budget | Next year's two budgets | Lines with actuals; levy per section size | Draft; table | Chair, treasurer; AGM journey |
| S32-reserve-test | Reserve test | Floor against need | R, A, B, M; tier; floor; plan sum; required | Run; explain | Treasurer |
| S33-plan | 10-year plan | The MRRP | Items by year; reserve against plan; funded % | Add item; table; report | Chair, maintenance trustee |
| S34-plan-item | Plan item | One major capital item | Condition, quotes, allocation, spend | Update; approve for spend | Maintenance trustee |

### Building

| Id | Screen | Purpose | What it shows | Actions | Serves |
|---|---|---|---|---|---|
| S35-maintenance | Maintenance | What is open | Incidents, work orders, demands by state and age | Open; assign | Maintenance trustee |
| S36-incident | Incident | Report and triage | Origin, affected, photos, cause, responsibility, insured | Route to work order, claim or demand | Maintenance trustee; journeys 2, 7 |
| S37-who-fixes | Who fixes what | Settle whose it is | Thing + place → maintain / insure / rule | Send answer to owner | Trustees, owners |
| S38-work-order | Work order | One job to payment | Scope, quotes, compliance, approval, sign-off, certificates | Approve; order; sign off | Maintenance trustee |
| S39-contractors | Contractors | Who may work here | Trades, COIDA, liability, expiries | Add; verify bank details | Maintenance trustee |
| S40-components | Components | The building's parts | Responsibility, life, certificates, plan links | Update; file CoC | Maintenance trustee, broker |
| S41-repair-demand | Repair demand | The Bay Ridge route | Evidence, demand, deadline, step-in, recovery | Send; escalate | Trustees; journey 7 |
| S42-improvement | Improvement | PMR 29 properly | Necessity, notice period, resolution needed | Send notice; table | Trustees (C17) |
| S43-insurance | Insurance | Cover and schedule | Policy, excesses, schedule, valuation due, fidelity check | Update; renewal pack | Chair, broker |
| S44-claim | Claim | One claim to close | Checklist, control account, excess route, AOL | Lodge; request; sign; close | Maintenance trustee; journey 2 |
| S45-claims-register | Claims register | Five years of claims | Date, sections, peril, amounts, payer | Export | Broker, auditor, AGM |

### Governance

| Id | Screen | Purpose | What it shows | Actions | Serves |
|---|---|---|---|---|---|
| S46-meetings | Meetings | All meetings | Upcoming and past, with status | Plan a meeting | Chair |
| S47-agm-builder | AGM builder | The AGM in PMR 17 order | Countdown, agenda, documents, motions | Assemble; approve pack | Chair; journey 3 |
| S48-notice | Notice | Send it right | Period, recipients, methods, proof | Send; record delivery | Chair |
| S49-attendance | Proxies and attendance | Who may vote | Form C proxies, checks, register | Accept, reject with rule | Chair |
| S50-meeting-room | Meeting room | Run the meeting | Live quorum by value; motions; votes by value and number | Open; adjourn; record votes | Chair |
| S51-minutes | Minutes | Record it in 7 days | Draft, signatures, countdown | Sign; distribute | Chair |
| S52-resolutions | Resolution register | Every decision | Number, type, basis, actions, review date, law check | Search; review | All trustees; journey 5 |
| S53-resolution | Resolution | One decision | Text, votes, effect, conditions, actions | Round robin; supersede | Trustees |
| S54-trustee-meeting | Trustee meeting | Agenda from what is due | Items with evidence; interests | Hold; minute | Chair; journeys 1, 2, 4 |
| S55-rules | Rules library | What the rules say | Rules in force, flags, certificates | Search; deliver | Chair, owners |
| S56-rule-change | Rule change | To the s10 certificate | Resolution, Form B clock, CSOS status | Lodge; record certificate | Chair |
| S57-consents | Consents | Permissions with conditions | Requests, conditions, images | Decide; withdraw | Trustees |
| S58-conduct-case | Conduct case | Fair enforcement | Complaint, notices, hearing, decision | Send notice; hold hearing | Trustees |
| S59-disputes | Disputes | CSOS matters | Internal attempt, stage, order, appeal window | Lodge; record order | Trustees |
| S60-ask | Ask | The rules assistant | Answer with clause; uncertainty | Ask; open the screen it names | All (C19) |
| S61-year | The year | Every statutory date | Obligations by month with status and evidence | Mark done with evidence | All trustees |
| S62-csos-return | CSOS return | Form CS 2 | Pack contents and signatures | Assemble; record filing | Chair, treasurer |
| S63-audit-pack | Audit pack | PMR 26 in order | Every schedule, traceable | Share with auditor | Treasurer, auditor |
| S64-tax | Tax | ITR14 figures | Levy and other income; exemption | Export | Treasurer |
| S65-documents | Documents | Every record | Kind, links, retention, access log | Upload; propose purge | All trustees |
| S66-access-requests | Access requests | Owners' record requests | Clock, records, redactions | Provide; refuse with reason | Chair |
| S67-registers | Registers | PMR 27(2) lists | Trustees, members, tenants, sections, EUAs, bondholders | Update | Chair, auditor |

### People, agent and handover

| Id | Screen | Purpose | What it shows | Actions | Serves |
|---|---|---|---|---|---|
| S68-owners | Owners | Who owns and lives here | Sections, owners, occupiers, service addresses, portal status | Invite; record election | Chair |
| S69-send | Send | Notices and messages with proof | Audience, method by address, deliveries | Send; retry | All trustees |
| S70-questions | Owner questions | Answer in writing | Threads, targets, links to rules | Reply; assign | Chair |
| S71-owner-home | Owner home | The owner's first screen | Balance, due date, latest notice | Pay; report; ask | Owner, landlord |
| S72-owner-statement | My statement | Itemised and explained | Every line with its reason | Download | Owner |
| S73-owner-report | Report a problem | Start an incident | Photos, place, urgency, make-safe help | Report | Owner, tenant |
| S74-owner-documents | Documents | What owners may see | Minutes, budget, plan chart, rules, insurance summary | Read | Owner |
| S75-owner-meeting | Meeting | Take part | Notice, pack, proxy, attend, vote | Give proxy; vote | Owner, landlord |
| S76-tenant-home | Tenant home | What concerns occupiers | Rules, occupier notices, report | Report | Tenant |
| S77-handover | Handover | What the next trustee must know | Open matters, standing resolutions, logins to change | Confirm items; freeze | Outgoing and new trustee; journey 5 |
| S78-agent | Agent overview | Is the agent performing? | FFC, mandate, reports due, scorecard | Raise a query | Trustee with agent; journey 6 |
| S79-agent-mandate | Mandate | What we pay for | Services, fees, extras, caps, renewal | Record; decide renewal | Trustees |
| S80-agent-approvals | Agent approvals | Release what the agent loads | Payments with basis | Release; reject | Trustee with agent |
| S81-agent-money | Our money | Balances against the agent's report | Own statements vs reported; flags | Import statement | Trustee with agent |
| S82-bookkeeper | Bookkeeper's workbench | Many schemes, one place | Imports, matching, exports, queries | Import; export journals | Bookkeeper |
| S83-auditor | Audit room | Read-only year | Audit pack, ledgers, evidence | Query; download | Auditor |
| S84-broker | Broker room | One claim or one renewal | Claim checklist or renewal pack | Upload; request | Broker |

## Test: how we learn whether it works

**Design partners.** Twelve schemes in the first round: six self-managed (two of them recently left an agent), four with an agent whose trustees want oversight, two where trustees have just changed. Gauteng first (Pretoria and Johannesburg), then the Western Cape and KwaZulu-Natal, where schemes concentrate. Founding price in return for interviews and anonymised records. Recruit through two bookkeepers and one broker who each serve several small schemes, and through trustee guides.

**Before building beyond the steel thread.** Run the interview guide in workshops/README.md with at least eight trustees, each walking one real open problem (an arrear, a repair or a claim) and their last levy roll. Buy a one-off Lightstone or AfriGIS extract for the size distribution of schemes. Ask CSOS (by PAIA or partnership) for the split of self-managed and agent-managed schemes held in CSOS Connect.

**What counts as success.**

| Measure | Target in the first six months | Why it matters |
|---|---|---|
| Time for the levy month (import to pack) | Under 60 minutes, from four to six evenings | The core promise |
| Receipts matched without a manual step | 90% of credits | Matching is the hated job |
| Final notice sent within 3 days of the trigger | 100% of eligible accounts | Arrears acted on early |
| Month-end pack issued with X1–X8 green | Every month in every partner | The books agree |
| Trustee meetings with minutes out in 7 days | 90% | Decisions that stand |
| Claims with all documents (incl. AOL) by approval + 7 days | 90% | Claims that pay |
| Owners who open their statement in a month | 40% | Trust |
| Partners renewing at full price after 12 months | 8 of 12 | Willingness to pay |
| A trustee in a partner scheme says the job is now "manageable" | Most | The job small enough to take on |

**Interviews to run (who, what to learn).** Trustees of self-managed schemes (hours, tools, what they fear being blamed for, would they let software send final notices or only prepare them); trustees with agents (would they import their own statements; how the agent reacts); new trustees (what the last handover looked like); bookkeepers (would they work in Tally and export journals); auditors (what the audit pack must contain to save them time); brokers (whether a claim room and renewal pack would make them recommend Tally); owners and tenants (what they want to see; whether WhatsApp is welcome); a sectional title attorney (review of the final notice, acknowledgement of debt, CSOS pack and excess request templates).

**Experiments.** A landing page with the three tiers and prices, measuring sign-ups per tier; a free "is your interest lawful?" and "reserve test" calculator as a lead magnet; a concierge month for two partners (the team runs their levy month in the prototype) before the product does.

## Risks and what must be true

- **Trustees must want to do it themselves, with help.** The public voices skew to angry owners; only a handful clearly come from trustees of small self-managed schemes. If trustees would rather pay an agent and forget, the Self-managed tier shrinks to the Oversight tier. *Test:* the interviews; the tier sign-up split.
- **The segment must be big enough.** No public split by size or management exists; the "about 14 units per scheme" average and the 56,000–66,000 estimates are derived and old. *Test:* the Lightstone/AfriGIS extract and the CSOS request.
- **The law must be read right.** Several points are uncertain or in conflict: the NCA interest class, the CSOS levy base and dates, 30 days or 30 business days, 60 days or 60 business days, the excess when the insurer nets it off, the fund for owner-maintained insurance proceeds, whether a paid bookkeeper is a "managing agent", POPIA registration. Tally carries each as a configurable rule with the safer default, and needs an attorney's annual review. A wrong template would damage trust fast.
- **CSOS is in administration** (since 6 November 2026), and a CSOS Amendment Bill is being drafted. Delays help the case for settling disputes before CSOS; changes could move rules. The rules table must be data, not code.
- **Owners must accept transparency, and trustees must accept it too.** Owner portals expose mistakes. *Test:* do partner trustees switch it on?
- **Agents may resist oversight.** Light mode works without them; whether trustees will import their own statements is untested.
- **Bank statement formats change** and live feeds are not available; matching quality depends on references owners type.
- **The competition is moving** (VulaKomplex, MyStrata, Regalis, Lexpro, Unitify). Depth and trust must show in the first month of use, not the first year.
- **Software alone is a modest market** (about R9.6m a year on stated assumptions). The larger levers (collections, payments, insurance partnerships) need licences, partners and trust that do not exist yet.
- **No data from a real scheme yet.** Every Mopanie figure is sample. A partner's levy roll, bank statements and claims history must replace it before the steel thread is called proven.

## Checked against the client's list

Each of the 24 items in client-list.md, and where the concept answers it. Where the first draft missed or answered weakly, the rework is noted.

| # | Item | Where the concept answers it | Rework made |
|---|---|---|---|
| 1 | Software for the trustees; the user is the trustee, not the agent | Personas (trustees first); Today (S01) built around the trustee; the agent is a supervised user (C14) | — |
| 2 | Levies and arrears | C1, C2, C3; steel thread | — |
| 3 | The reserve fund | C6 (reserve test, plan, owners' view); C4 (monthly transfer) | — |
| 4 | Maintenance and repairs | C7 (who fixes what, incidents, work orders, contractors, components, repair demands) | — |
| 5 | Insurance claims | C8 (policy, valuation, claims, excess, register) | — |
| 6 | Meetings and the rules | C9, C10 | — |
| 7 | 10 to 40 units, with or without an agent; both modes first-class | Tiers Self-managed and Oversight; C14; menu shows the Agent group only in with-agent mode; Today has an oversight strip | Added the oversight strip to Today and the "light" and "shared" agent modes |
| 8 | Stay compliant without being an expert: AGM in 4 months, budget, audited statements, reserve minimum, 10-year plan, CSOS levy and return, insurance valuation | C11 (the year from 117 obligations), C5, C6, C8, C9, S62, S63 | — |
| 9 | Hand over cleanly when trustees change | C13, S77, journey 5 | — |
| 10 | With an agent, see what they do with the money and hold them to the mandate; without one, the agent's work in an evening a week | C14 (S78–S81); the promise; success measure "levy month under 60 minutes" | — |
| 11 | Collect fairly and lawfully: statements, reminders, interest within the rules, arrangements, CSOS or court, owners alike | C3 (collection policy `appliesToAll`, S23–S27), C12 (statements) | Made the default final notice trigger the first missed payment (model M5) and showed the cost of a later trigger |
| 12 | Know who pays what: policy, excess, owner's responsibility, the claim to payout and repair | C7 (S37), C8 (S44) | — |
| 13 | Know the rules when a neighbour complains; apply them consistently; change them properly and file with CSOS | C10 (S55–S59), C19 (S60) | Added the rules assistant (C19) |
| 14 | Owners can see their statement, notices, minutes, budget | C12 (S71–S75) | — |
| 15 | Keep the records the Act requires, for as long as it requires, and give owners what they may see | C11 (S65–S67), POPIA | — |
| 16 | Make the trustee's job small enough that people take it on | Today; the steel thread's 60-minute month; handover; the "manageable" success measure | Added the success measure explicitly |
| 17 | Never let an arrear grow unseen; act on the first missed month, the same way for everyone | C3 (first-miss final notice; prescription and in duplum warnings; Today cards) | As item 11 |
| 18 | Itemised statement; show where the money goes | C1 (S12), C12 (S72 with the reason for every line), C6 (reserve chart), monthly scheme news | — |
| 19 | Settle who pays the excess by the rule, and show the owner the rule | C8 (excess payer by rule and wording; request shows the rule; never on the levy account without consent) | — |
| 20 | Get a quorum: proxies, remote attendance, the adjourned-meeting rule | C9 (S49, S50, S75; automatic adjourned-meeting notice) | — |
| 21 | A new trustee must see what they are signing | C13 (sign-off checklist); C11 (audit pack and month-end packs) | — |
| 22 | With an agent, trustees see their own bank balance and approve every payment | C14 (S80, S81); C4 two-person release | — |
| 23 | Past resolutions listed and dated; warn when one is out of line with the law | C9 resolution register with review dates and the law check (S52) | — |
| 24 | When an owner's neglect damages a neighbour or the common property, a dated route from notice to repair to recovery | C7 repair demand (S41), journey 7 | — |

**Not on the list, added by inference:** scheme set-up and migration (C15), sales and transfers (C16), special levies and improvements (C17), utilities recovery (C18) and the rules assistant (C19). None drops anything from the list.

## Where the evidence sits

| Evidence | File | What it holds |
|---|---|---|
| The lead's words and the 24 wants | docs/evidence/client-list.md | The brief, verbatim; inferred items with their sources |
| Public voices | docs/workshops/public-voices.md | 133 public statements, quoted exactly with source and date |
| Workshop notes and interview guide | docs/workshops/README.md | Themes; the Bondi and Bay Ridge cases; the guide for the first sessions |
| The field course | [docs/domain/course.md](../domain/course.md) | The job from the beginning, with Mopanie worked through the year |
| One case | [docs/domain/one-case.md](../domain/one-case.md) | The November 2026 month to the cent, and the same month going wrong |
| The model | [docs/domain/model.md](../domain/model.md) | Ten contexts, aggregates, states, events, invariants, the case put through it |
| Glossary and map | [docs/domain/glossary.md](../domain/glossary.md), [docs/domain/map.md](../domain/map.md) | 152 terms; where words change meaning; the context map |
| How they live | [research/how-they-live.md](research/how-they-live.md) | The routine, tools, roles and six broken joins |
| Market | [research/market.md](research/market.md) | Counts, segments, prices, competitors, gaps |
| Why now | [research/why-now.md](research/why-now.md) | Ten changes and what they make possible |
| What we have built | [research/what-we-have-built.md](research/what-we-have-built.md) | Research and model; no code |
| The law | data/law/law.md, obligations.csv, calendar.csv | Rule by rule; 117 obligations; 35 calendar events |
| Money | data/money/money.md, figures.csv, sample-budget-structure.csv | Practice; 92 figures; 47 budget lines |
| Building, insurance, meetings | data/property/ | Components, claims process, six CSOS orders |
| Market data and stories | data/market/ | Competitors, market figures, Bay Ridge, Bondi, CSTM and three short cases |
| The whole product on one page | [shape.md](shape.md) | Capabilities, screens, menu and what the buyer stops doing |

**What is not evidence.** Every Mopanie Gardens amount, person and date is **sample**. The personas are archetypes. The prices are proposals. The market size is arithmetic on assumptions. No trustee, owner, agent, bookkeeper, auditor or broker has been interviewed, and the lead has not reviewed this document.

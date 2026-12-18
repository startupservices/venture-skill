# The field course: running a small sectional title scheme in South Africa

*Tally field course · written 2026-12-17 · from public sources only*

## How to use this course

This course teaches the work of a trustee of a small sectional title scheme in South Africa, from the beginning. "Small" here means 10 to 40 units: a block of flats, a cluster of townhouses or a walk-up complex, usually run by two to five volunteers in their evenings, sometimes with a paid managing agent and sometimes without. By the end you should be able to do the job: set a budget and a levy, collect it, chase arrears lawfully, plan the reserve fund, get a roof fixed, run a geyser claim, hold an AGM that will stand up to challenge, enforce the rules fairly and file what the regulators want, on time. You should also understand a managing agent's work well enough to supervise one.

**Where the facts come from.** Every rule number, figure and case in this course comes from Tally's research files, which were compiled from public sources on 2026-12-17:

- `data/law/law.md`, `data/law/obligations.csv` and `data/law/calendar.csv`: the Acts, the 2016 Regulations, the Prescribed Management Rules and Conduct Rules, and CSOS's 2025 practice directives, read from the gazetted texts;
- `data/money/money.md`, `figures.csv` and `sample-budget-structure.csv`: budgets, levies, arrears, the reserve fund, tax and agent fees;
- `data/property/maintenance-insurance-meetings.md`, `components.csv`, `claims-process.csv` and `csos-cases.md`: maintenance, insurance, meetings, the rules and six published CSOS orders;
- `data/market/stories.md`, `docs/workshops/public-voices.md` and `docs/concept/research/how-they-live.md`: real stories and what owners and trustees say in public.

Where those files mark a point as **uncertain**, **in conflict** or a **drafting gap**, this course says so too, and tells you the safe way to act until a lawyer or the regulator settles it. Nothing in this course is legal advice. When real money or a real dispute is at stake, a sectional title attorney is worth the fee.

**The running example: Mopanie Gardens (sample data, not a real scheme).** To make the rules concrete, the course follows one modelled scheme through its year. Mopanie Gardens does not exist. It is invented for teaching, and every fact about it below is a modelling choice, not a finding:

- 24 primary (residential) sections in two-storey walk-up blocks in Lynnwood, Pretoria (City of Tshwane); no utility sections and **no exclusive use areas**;
- sections 1–8 are 70 m², sections 9–20 are 85 m² and sections 21–24 are 105 m², a total of 2,000 m²; section 14 (first floor) sits directly above section 9 (ground floor);
- financial year 1 March to 28 February;
- three trustees: Lerato Mokoena (chair, section 21), Pieter van Wyk (finance, section 5) and Anele Dube (maintenance, section 16);
- the last AGM was held on Thursday 18 June 2026;
- self-managed since 2025, when the trustees declined to renew their managing agent's agreement. They now use an external bookkeeper, Kgomotso Ledwaba, an independent auditor, Jacaranda Audit Inc., and a broker, Lynnwood Insurance Brokers (all fictional).

The canonical version of this scheme, with its full levy roll, bank statements and one month worked day by day, is `docs/domain/one-case.md`; its arithmetic was checked by script. The course uses the same figures. Amounts for Mopanie Gardens are sample amounts, chosen to be plausible and to add up; they are not statistics. Where the course needs a figure that one-case.md does not give, it is marked **[model]**. Treat the arithmetic as the lesson, not the rand amounts.

**Abbreviations used throughout.**

| Short form | Means |
|---|---|
| STA | Sectional Titles Act 95 of 1986 (property and registration law) |
| STSMA | Sectional Titles Schemes Management Act 8 of 2011 (how schemes are run) |
| Regs | STSM Regulations, GN R1231 of 7 October 2016 |
| PMR | Prescribed Management Rules, Annexure 1 to the Regs (rules 1 to 31) |
| PCR | Prescribed Conduct Rules, Annexure 2 to the Regs (rules 1 to 8) |
| CSOS | Community Schemes Ombud Service |
| CSOS Act | Community Schemes Ombud Service Act 9 of 2011 |
| CSOS Regs | GN R1233 of 2016 |
| Levy Regs | CSOS Levies and Fees Regulations, GN R1232 of 2016 |
| PD 2025 | CSOS Consolidated Practice Directives 1 of 2025 (July 2025) |
| PPA | Property Practitioners Act 22 of 2019 |
| AGM / SGM | Annual general meeting / special general meeting |
| AFS | Annual financial statements |
| MRRP | Maintenance, repair and replacement plan (the "10-year plan") |
| EUA | Exclusive use area |
| PQ | Participation quota |

A warning on the brief many people carry in their heads: several rule numbers that circulate in older articles come from the pre-2016 rules and are wrong today. The levy notice and final notice are **PMR 25**, not PMR 21. Interest, special levies, the 10% interim increase and the bank account are **PMR 21**. The reserve fund minimum is **Regulation 2**, not a management rule. The 10-year plan is **PMR 22**. The PMR stop at rule 31.

---

## Chapter 1. What a sectional title scheme is

### 1.1 The basic idea

A **sectional title scheme** is a building or group of buildings divided, on a registered plan, into separately owned parts called sections, plus everything else, which all the owners own together. The idea is simple: you own your flat outright, as you would a house, and you own a share of the roof, the walls, the driveway and the garden in common with your neighbours. Because nobody can fix a shared roof alone, the law creates a body to run the shared parts, and gives it the power to make every owner pay their share.

The physical scheme is drawn on the **sectional plan**, registered in the Deeds Office with a scheme number in the form SS 556/1999 (that is Bay Ridge in Ballito, one of the real cases in this course). The plan fixes who owns what. Everything a trustee does starts from it.

### 1.2 Sections

A **section** is a part of the building shown on the sectional plan as separately owned. Its boundary is the **median line** of its walls, floors and ceilings: you own your side up to the middle of the wall; your neighbour owns the other half; the structure in between is shared in a sense the law treats carefully (Chapter 6). A practical summary from Gauteng Management Agents (GMA, 2025) is: "Everything on the inside of your unit, is your responsibility."

The Regulations distinguish two kinds of section (Regs reg 1):

- a **primary section** is used for living or business: a flat, an office, a shop;
- a **utility section** is a garage, a parking bay, a storeroom and the like, registered as a separate section.

The difference matters in a few rules: the number of trustees (PMR 5), the quorum test for very small schemes (PMR 19(2)(a)), and the bondholders' rights to demand insurance or a managing agent (PMR 17(4), 23(1), 28(5)), which count primary sections.

A **unit** is a section together with its owner's undivided share of the common property. In daily speech people say "unit 14" and mean both.

### 1.3 Common property

**Common property** is everything in the scheme that is not a section: the land, the roof, the outer walls, the foundations, the stairwells, the driveway, the gardens, the gate, the boundary wall, and the pipes, wires and cables that serve more than one section. Every owner owns an undivided share of it, in proportion to their participation quota. Nobody can sell their share separately from their section.

The body corporate must "control, manage and administer the common property for the benefit of all owners" (STSMA s3(1)(t)) and "maintain all the common property and ... keep it in a state of good and serviceable repair" (s3(1)(l)).

### 1.4 Exclusive use areas

An **exclusive use area** (EUA) is "a part or parts of the common property for the exclusive use by the owner or owners of one or more sections" (STSMA s1). Typical EUAs are parking bays, carports, gardens in front of ground-floor flats, patios and storerooms. The area stays common property; the holder simply has the sole right to use it.

EUAs come in two forms (STA s27 and s27A):

- **registered** EUAs, created as real rights over the common property with a notarial cession and a separate plan, registered in the Deeds Office;
- **rule-based** EUAs, conferred by the scheme's rules, which must include a scaled layout plan of the numbered areas and a schedule of who holds each one (STSMA s10(7) and (8)).

Two consequences follow for the trustee. First, EUA holders must pay an **additional contribution** for the costs of their areas, unless the rules make them directly responsible (STSMA s3(1)(c)); Chapter 3 shows how. Second, the legal duty to maintain an EUA remains with the body corporate, which may recover the costs from the holder: "it is ultimately the body corporate's responsibility to maintain the exclusive use areas" (Clyde & Co, 2023; GMA, 2025). The holder must keep the area "clean and neat" (STSMA s13(1)(c)).

Creating a registered EUA needs a unanimous resolution; cancelling one needs a special resolution (STSMA s5(1)(e) and (f)). The 2022 amendment to the STA widened the definition to cover occupants "recognised by law" and added rules on cancelling a developer's EUA.

> **Mopanie Gardens.** The scheme has **no exclusive use areas**: parking and gardens are ordinary common property, used by everyone under the conduct rules. So there is no STSMA s3(1)(c) EUA levy at Mopanie. Many schemes do have EUAs; section 3.4 shows how they are levied.

### 1.5 Participation quotas

The **participation quota** (PQ) is each section's percentage share of the scheme, shown on the sectional plan. For a purely residential scheme it is the section's floor area divided by the total floor area of all the sections, expressed as a percentage to four decimal places (STA s32(1)). For mixed or non-residential schemes the developer fixes the PQs (s32(2)).

Under STSMA s11 the PQ decides three things:

1. **the value of a vote** at a general meeting (votes "in value");
2. **the owner's undivided share** of the common property;
3. **the owner's share of contributions** to the admin fund, and of any judgment debt against the body corporate.

The PQ is fixed on the registered plan. You do not recalculate it; you copy it from the plan or the title deed. A body corporate may, by special resolution, make a rule that gives a different value to votes or splits contributions differently (s11(2)); an owner who is adversely affected must consent in writing first. Some schemes use a modified "levy quota" this way (Intersect guide, 2021). Keep both numbers if your scheme has done so.

> **Mopanie Gardens.** Total section floor area is 2,000 m². As registered on the sectional plan, sections 1–8 (70 m²) each have a PQ of 70 ÷ 2,000 = **0.0350** (3.50%); sections 9–20 (85 m²) **0.0425** (4.25%); sections 21–24 (105 m²) **0.0525** (5.25%). Check: 8 × 0.0350 + 12 × 0.0425 + 4 × 0.0525 = 0.2800 + 0.5100 + 0.2100 = 1.0000. Real plans rarely come out this neatly; four-decimal PQs usually leave rounding cents to allocate deliberately (money.md §3.1).

### 1.6 The body corporate

The **body corporate** is the legal person that runs the scheme. It comes into existence automatically when the first person other than the developer becomes an owner, and every owner is a member (STSMA s2(1)). Membership ends when ownership ends (s2(3)). It is not a company: the Companies Act does not apply (s2(6)). It has perpetual succession and can sue and be sued (s2(7)).

Its job, in the Act's words, is "the enforcement of the rules and ... the control, administration and management of the common property for the benefit of all owners" (s2(5)). STSMA s3(1) lists its duties: keep an administrative fund and a reserve fund, raise levies, open a bank account, insure the buildings to replacement value, maintain the common property and the shared pipes, wires and ducts, comply with the law and with municipal notices, give owners and bondholders a copy of the insurance policy on request, and notify CSOS, the municipality and the Deeds Office of its address for service (Form A).

The body corporate acts through its **trustees** (s7(1)) and, for the big decisions, through **general meetings** of owners.

### 1.7 The instruments: which law says what

A trustee works under six instruments, plus the scheme's own rules. Knowing which one to open saves hours.

| Instrument | What it covers | When you open it |
|---|---|---|
| **Sectional Titles Act 95 of 1986 (STA)**, as amended by Act 13 of 2022 | Property law: sections, PQs (s32), EUAs (s27, s27A), extension of schemes (s25), and the levy clearance certificate before transfer (s15B(3)) | When a unit is sold, an EUA is created or a PQ is questioned |
| **Sectional Titles Schemes Management Act 8 of 2011 (STSMA)** | How schemes are run: the body corporate's duties (s3), powers (s4, s5), meetings and resolutions (s6), trustees and their fiduciary duty (s7, s8), rules (s10), owners' duties (s13) | Most weeks |
| **STSM Regulations 2016 (GN R1231)** | The reserve fund minimum (reg 2), compulsory insured risks (reg 3), the forms (reg 5: Form A address, Form B rule changes, Form C proxies) | Budget time and insurance renewal |
| **Prescribed Management Rules (PMR 1–31)**, Annexure 1 | The operating manual: trustees, meetings, money, insurance, records, managing agents, maintenance | Every time you are unsure how to do something |
| **Prescribed Conduct Rules (PCR 1–8)**, Annexure 2, or the scheme's own conduct rules | Behaviour: pets, refuse, parking, damage, appearance, flammables, noise, pests | When a neighbour complains |
| **Community Schemes Ombud Service Act 9 of 2011** and its regulations (R1232, R1233), with **PD 2025** | The regulator: registration, the CSOS levy, the annual return, rule approval, dispute resolution | Quarterly (levy), annually (return), and in any dispute |

Around these sit other laws a trustee meets less often: the **Property Practitioners Act** (managing agents), **POPIA** (personal information), the **Income Tax Act** (the body corporate's tax return), the **National Credit Act** (only for the interest-rate ceiling), the **Prescription Act** (old debts), and occupational health and safety and COIDA (contractors).

**Management rules and conduct rules.** Every scheme has both. The **management rules** govern how the scheme is run; a scheme may change them only by **unanimous resolution** (STSMA s10(2)(a)). The **conduct rules** govern how people behave; a scheme may change them by **special resolution** (s10(2)(b)), but they "may not be irreconcilable with any prescribed management rule". All rules "must be reasonable and apply equally to all owners" (s10(3)) and bind owners, the body corporate and occupiers, including tenants (s10(4)). No change takes effect until CSOS issues a certificate (s10(5)(d)); Chapter 9 explains this.

Older schemes may have rules adopted under the 1971 or 1986 Acts that were carried over. Open your scheme's file at CSOS and check what is actually registered: many trustees work from a set of "house rules" that nobody ever lodged.

**The state of the law in December 2026.** No gazetted amendment to the STSMA or the PMR has been found since October 2016. CSOS has proposed a flat-rate CSOS levy and spoken of draft amendment bills, but nothing had been gazetted by December 2026 (law.md §9; this could not be fully verified). On **6 November 2026** the Minister of Human Settlements dissolved the CSOS board and appointed an administrator, Leshabe Rampedi, pending a new board. Expect possible delays in rule approvals and disputes.

### 1.8 Who is who

A scheme is a small community with many hands in it. Here is who they are and what each one does.

**Owners (members).** The registered owners of the units. Every owner is a member of the body corporate and votes at general meetings. An owner must pay levies, keep their section in good repair, let the body corporate in to inspect or repair shared pipes, not cause a nuisance, not change the use of the section without everyone's consent, and notify the body corporate "forthwith" of a sale, a new tenant or a bond (STSMA s13(1)). Where spouses are married in community of property, either or both count as the owner. Owners may be people, trusts or companies; know which, because it affects who may sign and vote (in *an owner v Kalbarri BC* the owner's standing was queried because the unit might belong to a family trust).

**Trustees.** The people elected at the AGM to run the scheme between general meetings. They need not be owners (PMR 6(1)), but in small schemes they nearly always are. They are unpaid unless a special resolution says otherwise (PMR 8(2)). Chapter 2 covers them.

**The chairperson.** A trustee elected by the other trustees at their first meeting after the AGM (PMR 12), who chairs trustee meetings and usually the general meetings too (PMR 18). In practice the chair is "the scheme's phone number" (how-they-live.md §2).

**The managing agent.** "Any person who provides scheme management services to a body corporate for reward, whether monetary or otherwise" (Regs reg 1). The agent works "under the supervision of the trustees" (PMR 28(5)) and does the administration the trustees delegate: billing, collections, payments, insurance administration, the AGM pack. It does not take over the trustees' legal responsibility. A rarer creature, the **executive managing agent**, appointed by special resolution, takes over all of the trustees' functions and their duties (PMR 28(1) to (4)). Note the width of the reg 1 definition: a **paid bookkeeper** doing the scheme's administration may count as a managing agent. Chapter 11 covers agents.

**The bookkeeper.** In a self-managed scheme, someone paid to capture the bank statements, keep the ledger and per-owner accounts, and prepare the books for the audit. Often found by word of mouth.

**The auditor.** An independent accountant appointed each year at the AGM (PMR 17(6)(j)(vi)) who audits the annual financial statements. The auditor must be independent: they may not have prepared the statements or advised on the accounts during the year (PMR 26(5)(a)). The bookkeeper prepares; the auditor checks. They cannot be the same person.

**The insurance broker.** Arranges the body corporate's building, public liability and fidelity policies, and handles claims. Paid by commission out of the premium; Trafalgar's FAQ puts the market rate for sectional title buildings at 20%. Watch for conflicts: in one forum post "One of the trustees is an insurance broken and manages our blocks insurance (massive conflict of interest)" (a forum member, MyBroadband, 2022).

**CSOS, the Community Schemes Ombud Service.** The regulator. It registers schemes, collects the CSOS levy, receives the annual return, quality-assures and certifies rule changes, keeps governance documents and resolves disputes through conciliation and adjudication (CSOS Act s4, s38 to s57). It is not a court, but its adjudicators' orders are enforceable like court judgments (s56). 38,073 community schemes were registered by 2024/25 (CSOS APP 2026/27).

**Attorneys and debt collectors.** Used for letters of demand, summonses, sales in execution and advice on rules. Their costs can be recovered from a defaulting owner only "as taxed or agreed" (PMR 25(4)).

**Bondholders (mortgagees).** The banks holding bonds over units. They receive notice of general meetings (PMR 15(1)), may attend but not vote, and those holding bonds over 25% of the primary sections can demand insurance cover, an SGM or a managing agent (PMR 23(1)(a)(iii), 17(4)(b), 28(5)).

**Tenants and other occupiers.** People living in a unit who are not its owner. They have no vote, but they are bound by the conduct rules "notwithstanding any provision to the contrary contained in any lease" (PCR 7(4)), and the owner must take reasonable steps to make them comply (PMR 3(2)). The body corporate must give every new occupier a copy of the rules (STSMA s10(6)) and keep a list of tenants (PMR 27(2)(b)). Tenants report most maintenance problems, and in some schemes they are half the residents.

**Contractors.** The gardener, cleaner, plumber, electrician, painter, roofer and gate-motor technician. The body corporate is their client, which has legal consequences for safety and workers' compensation (Chapter 6).

**The municipality.** Supplies water, electricity, sewerage and refuse removal, often through one bulk meter for the whole scheme, and must be told the body corporate's address for service (Form A). Lynnwood falls under the City of Tshwane.

**SARS.** The body corporate must register for income tax and file a return every year, even if it owes nothing (SARS Interpretation Note 64, Issue 5).

### 1.9 The scheme as a small business

Strip away the legal language and a 24-unit scheme is a small business with no staff. Mopanie Gardens' sample budget raises R480,000 a year in admin levies (an average of about R1,667 per unit a month, in line with the low-reliability "from R1,500 upwards" range CMM Attorneys cited in 2026), plus R86,400 for the reserve fund. It insures a building worth tens of millions, pays a municipal bulk account every month, contracts a gardener and a cleaner, keeps two funds and two bank accounts, must hold an AGM within four months of year-end, have its books audited, pay CSOS every quarter, file a CSOS return and a tax return, and keep a ten-year plan for the roof and the paint.

All of that falls on two to five volunteers with "mixed skillsets and limited time" (a forum member, MyBroadband, 2017), who "generally don't know all the ins-outs of laws & regulations" (a forum member, 2017). When enough of them give up, a scheme can be left with "the sole active trustee with two other 'ghost' trustees" for five years (a forum member, MyBroadband, 2025). The rest of this course is about doing the job well enough, in the time a volunteer has, that nobody needs to fear being that last trustee.

---

## Chapter 2. Trustees

### 2.1 What trustees are for

The body corporate's "functions and powers ... shall ... be performed and exercised by the trustees", subject to the Act, the rules and "any restriction imposed or direction given at a general meeting" (STSMA s7(1)). In plain terms: the owners in general meeting set the budget, approve the plan, elect the trustees and may give them directions; between meetings, the trustees run everything else. The word **trustee** in sectional title has nothing to do with a trust in the estate-planning sense. It means a member of the scheme's executive committee. CSOS's regulations call them **scheme executives**.

### 2.2 How many trustees

PMR 5 sets the number:

- Until the end of the first general meeting, every member is a trustee (PMR 5(1)).
- If **fewer than 4** members own primary sections, every such member is a trustee without election (PMR 5(2)).
- If **more than 4** members own primary sections, the members decide from time to time how many trustees to elect (PMR 5(3)), and the AGM agenda includes "decide the number of trustees" where there is no executive managing agent (PMR 17(6)(j)(vii)).

There is no fixed minimum or maximum. But because the trustee quorum is "50 per cent of the trustees by number, but not less than two" (PMR 13(1)), a board of **two** is the practical floor and **three** is the sensible minimum: with three, one can be away or conflicted and the other two still form a quorum. Note a **drafting gap**: the rules say nothing about a scheme with **exactly 4** primary-section members. A cautious reading treats that scheme like the "more than 4" case and has the members fix the number.

> **Mopanie Gardens.** With 24 primary sections, the AGM fixes the number of trustees each year. On 18 June 2026 it fixed three: Lerato Mokoena, Pieter van Wyk and Anele Dube. That gives a quorum of two (50% of three is 1.5, but the floor is two).

### 2.3 Who may be a trustee

A trustee **need not be a member** (PMR 6(1)). That lets a scheme bring in a spouse, a relative or a skilled outsider. But a **managing agent, or an employee of the managing agent or of the body corporate, may not be a trustee unless that person is a member** (PMR 6(2)).

A trustee **stops holding office** if they (PMR 6(4)):

- resign in writing;
- are declared of unsound mind;
- have their estate sequestrated;
- are convicted of theft, fraud, forgery, perjury or another dishonesty offence;
- are sentenced to prison without the option of a fine;
- are removed from an office of trust for fraud or misappropriation;
- are disqualified as a company director under the Companies Act;
- are **removed by ordinary resolution of a general meeting**, where the notice of the meeting said the removal would be voted on;
- fail or refuse to pay an amount owed to the body corporate **after a court or adjudicator has given judgment or an order for it**.

The last point surprises people. **Being in arrears does not disqualify a trustee.** Only an unpaid judgment or CSOS order does. A trustee who is behind on levies is a governance problem and a bad look, but not automatically out of office.

### 2.4 Election, nomination and replacement

Trustees are elected at the first general meeting and then at **every AGM** (PMR 7(4)). They hold office until the end of the next AGM and may be re-elected (PMR 7(6)).

**Nominations** (PMR 7(1) to (3)):

1. Any member may nominate anyone.
2. The nomination must be **in writing**, with the **nominee's written consent**.
3. It must reach the body corporate's service address **at least 48 hours before the AGM starts**.
4. If there are too few nominations, further nominations may be taken at the meeting, with the nominees' consent.

So the AGM notice should include a nomination form, and someone must be ready to check, 48 hours out, how many valid nominations have arrived.

**Vacancies between AGMs.** If a trustee leaves, the remaining trustees or a general meeting may appoint a replacement, who serves until the next AGM (PMR 7(5)). The trustees may also appoint a qualified person as a **temporary replacement** for an absent trustee for a specified period (PMR 7(7)).

**If the board falls below a quorum** (for example, two of three resign, as happened in one self-managed scheme where "The chairperson and one of the trustees resigned with immediate effect", a forum member, MyBroadband, 2021), the remaining trustee may act **only** to appoint replacements or to call a general meeting (PMR 13(2)). Do that at once. If there are no trustees at all, the owners must elect new ones; in one six-unit block it was the bank that wrote to tell them so.

**Telling CSOS.** Changes of trustees are notified on **Form CS 1A** on CSOS Connect, and with the annual return (PD 2025 clauses 11.36, 14.12 to 14.14). PD 2025 clause 14.13 says Form CS 1A "must be accompanied by a special resolution". That requirement does not appear in the Act or the Regs and sits oddly with an ordinary AGM election. **[CONFLICT, check with CSOS.]** In practice, file the CS 1A with the AGM minutes recording the election, and be ready to supply whatever CSOS asks for. Banks will also want the minutes and identity documents before changing signatories (Chapter 3).

**The chairperson.** At the first trustee meeting after the AGM, the trustees elect a chair by majority. The chair holds office until the end of the next AGM and can be removed as chair by the trustees or a general meeting without ceasing to be a trustee (PMR 12). If the scheme has only two members, there is no chair.

### 2.5 Trustee meetings

**Calling a meeting** (PMR 11):

- Any trustee may call one by giving the others **at least 7 days' written notice** with an agenda. Shorter notice is allowed if urgent.
- The trustees may fix future dates and a standard agenda by written resolution; delivering that resolution counts as notice (PMR 11(2)). Do this at the first meeting after the AGM and the year's notices are done.
- **Members, registered bondholders, holders of development rights and the managing agent may attend and speak**, but may not propose motions or vote (PMR 11(3)). They can be excluded from discussion of rule breaches and from matters where their presence would unreasonably interfere with the body corporate's interests or someone's privacy. Anyone who asks in writing must be sent notices of trustee meetings (PMR 11(4)). Trustee meetings in a sectional title scheme are therefore **not secret**. An owner's complaint that "They have secret meetings" (a forum member, MyBroadband, 2019) was met with "They cannot have secret meetings. As per the Act, all meetings SHALL be minuted" (a forum member): the second poster had the spirit right.
- **Remote attendance** by phone or video is allowed if the method is accessible to everyone entitled to attend, lets everyone communicate, and lets the chair identify participants. Remote attendees count as present in person (PMR 11(5) and (6)).

**Quorum** (PMR 13): 50% of the trustees by number, not less than two. If no quorum is present within **30 minutes**, the trustees present (at least two) adopt **interim resolutions**, which take effect only once confirmed at the next quorate meeting or by a written resolution signed by **all** trustees.

**Voting** (PMR 14):

- Motions need no seconder.
- Decisions are by majority of trustees present and voting, **one vote each**. (Trustees do not vote by PQ.)
- The chair has a **casting vote**, unless there are only two trustees.
- A trustee may not vote on a contract or dispute they are party to, or on any matter in which they have a direct or indirect personal interest (PMR 14(3)).

**Written resolutions ("round robin")** (PMR 14(4)(b)): the proposed resolution is sent to every trustee; those who agree sign it, and the signatures must reach the body corporate before a stated closing date. The decision is by majority. This is how most small boards actually work between meetings, increasingly on WhatsApp. A press commentator advises that "The WhatsApp conversation, including each trustee's response, must be properly documented and archived" (Thando Sithole, Estate Living, 2024). In practice: put the exact wording of the resolution in the message, have each trustee answer unambiguously ("I agree to resolution TR-2026-14 as worded"), export the thread, and file it with the resolution in the minute book. A thread full of thumbs-up emojis on a vague proposal is weak evidence if the decision is later challenged.

**Minutes.** The trustees must compile minutes of **every** trustee meeting and general meeting and distribute them "as soon as reasonably possible, but not later than **7 days** after the date of the meeting" (PMR 9(e)). Minutes must show the date, time and place, who was present and in what capacity, the text of every resolution and the result of every vote (PMR 27(2)(a)). CSOS names "the failure to sign minutes" as one of the main reasons schemes fail its compliance checks (CSOS Annual Report 2025/26, p.22).

**A resolution register.** The law does not require one, but you should keep one: a numbered list of every trustee and general meeting resolution, with its date, its exact wording and, for standing resolutions, a review date. The Parklands case (TimesLIVE, 14 July 2024) shows why: trustees cut a paying tenant's gate access over her landlord's arrears on the strength of a **2018** resolution, passed on a previous agent's advice and never revisited. It was unlawful and was reversed after a journalist asked questions. In *Monte Carlo BC v an owner* (CSOS 6733/KZN/22) a R115,580.46 arrears claim failed partly because the trustees could not produce the written resolution authorising interest.

> **Mopanie Gardens.** After the 18 June 2026 AGM the board elected Lerato Mokoena as chair and, by written resolution TR-2026-08 on 25 June, fixed standing trustee meetings on the last Thursday of each month (which also serves as notice under PMR 11(2)) and granted delegations D1–D3 (2.7 below). Its resolution register numbers general-meeting resolutions AGM-2026-nn, written trustee resolutions TR-2026-nn and meeting resolutions by meeting, for example TM-2026-11/3. Each entry carries its date, text, votes, the rule relied on, an action owner, a due date and, for standing resolutions, a review date.

### 2.6 Duties and conflicts

**The fiduciary duty.** Each trustee "stands in a fiduciary relationship to the body corporate" (STSMA s8(1)). A **fiduciary** is someone trusted to act for another's benefit and not their own. Under s8(2) a trustee must:

- act honestly and in good faith in the interest of the body corporate;
- not act without or beyond their powers;
- avoid material conflicts of interest, and in particular **"not receive any personal economic benefit, direct or indirect, from the body corporate or from any other person"**;
- **notify every other trustee** of the nature and extent of any direct or indirect material interest they have in any contract of the body corporate, as soon as they become aware of it.

**Duties of a scheme executive** (CSOS Regs reg 14). On top of the fiduciary duty, every trustee must:

- inform and educate themselves about the scheme, its affairs and the law;
- get enough information to make informed decisions;
- attend all trustee meetings and the AGM unless excused;
- exercise an active, independent opinion;
- exercise due diligence.

The last three lines are why "I just signed what the agent put in front of me" is no defence.

**Conflicts in practice.** A trustee with "any direct or indirect personal interest" in a matter "must not be present at or play any part in the consideration or decision of the matter" (PMR 6(3)), and may not vote on it (PMR 14(3)). Common conflicts in small schemes:

- a trustee's relative or business quotes for the painting job;
- a trustee is the scheme's insurance broker, or the agent's affiliate is;
- a trustee is in arrears and the board is deciding the collection policy;
- a trustee owns the unit whose balcony is leaking into the one below;
- a trustee's own fine or rule breach is under discussion.

The routine is: declare the interest at the start, minute it, leave the room (or the call) for that item, and do not sign the resolution. If the board shrinks below quorum because of a conflict, use the interim-resolution route or refer the matter to a general meeting.

**Paying trustees.** Member-trustees are **not paid** "unless so determined by special resolution" (PMR 8(2)). Non-member trustees may be paid only if their pay is approved as part of the admin fund budget (PMR 8(3)). All trustees must be reimbursed reasonable out-of-pocket costs (PMR 8(1)).

### 2.7 Delegation and spending limits

Trustees may delegate powers to one of themselves, a member, an agent or an employee (PMR 21(3)(g)). The delegation must be **in writing** and must specify:

- the power or duty delegated;
- **"a maximum amount of the body corporate's funds that may be spent for a particular purpose"**;
- any conditions.

This is the legal basis for spending limits. There is no statutory rand figure; each scheme sets its own, and the AGM may also restrict the trustees under s7(1) (PMR 17(6)(m)). A delegation without a rand cap is not a valid delegation.

**Signing.** No document signed for the body corporate is valid unless signed on the authority of a trustee resolution (PMR 10):

- a **levy clearance certificate** by **two trustees or the managing agent**;
- **any other document** by **two trustees, or one trustee and the managing agent**.

> **Mopanie Gardens.** Written resolution TR-2026-08 (25 June 2026) grants three delegations:
>
> | Code | Holder | Power | Cap |
> |---|---|---|---|
> | D1 | Any trustee | Load a payment for a budgeted admin line or an insurer-approved claim cost; release needs a **second trustee** | R15,000 per payment. Above that, or unbudgeted, needs a trustee resolution. **Reserve payments are never delegated**: they need a resolution under PMR 24(5) |
> | D2 | Maintenance trustee (Anele Dube) | Order emergency make-safe work without prior approval | R5,000 per incident; report at the next trustee meeting |
> | D3 | Finance trustee (Pieter van Wyk) | Send reminders and PMR 25(2) final notices under the collection policy | No spending. Any recovery action (attorney, CSOS application) needs a trustee resolution |

### 2.8 Liability, indemnity and insurance

**Personal liability.** A trustee who breaches the fiduciary duty "is liable to the body corporate for any loss suffered" or for any benefit received (STSMA s8(3)). The breach can be cured only by the written approval of **all** members given with full knowledge of the facts, and even that does not cure a failure to act in the body corporate's interest (s8(4)). A claim against a trustee for arrears they personally owe prescribes later than the usual three years: one year after they cease to be a trustee is added (Prescription Act s13(1)(e), as recorded in a 2024 Western Cape judgment).

**Indemnity.** The body corporate must indemnify a trustee who is not a managing agent against costs and losses arising from any official act that is not a breach of fiduciary duty (PMR 8(4)). Honest mistakes, made in good faith within your powers, are the body corporate's problem, not yours.

**Where personal exposure is real.** The research flags a few places:

- **Contractors without workers' compensation.** Under the construction regulations the body corporate is the "client" and must ensure contractors are registered and in good standing with the Compensation Fund. A columnist's Durban example warned that trustees who appointed a non-compliant contractor could be sued by members and "made ... pay the award in their personal capacities" (The Herald, 2013). Chapter 6 covers this.
- **Spending outside the budget or the plan.** Applying funds other than in line with the approved budget (PMR 9(c)) or paying out of the reserve fund without an approved plan or an urgent-spend resolution (PMR 24(5)) is a breach that the auditor must report.
- **Self-help enforcement.** Cutting off a unit's water, power or access without a court order invites claims (Chapter 4).

**Trustees' liability insurance.** Insurers sell cover for claims against trustees, similar to directors' and officers' cover. Santam advertised trustee liability cover "up to R10 million" (2022). It is not compulsory, but it is cheap protection for volunteers. Decide on it at the AGM with the other insurance (Chapter 7).

### 2.9 Fidelity cover and trustees

Every scheme must carry **fidelity insurance** against the loss of its money through fraud or dishonesty by a trustee, the managing agent, an employee or anyone else with access to or control over the money (PMR 23(7); CSOS Regs reg 15). The minimum is "the total value of (a) the community scheme's investments and reserves at the end of its last financial year; and (b) 25 per cent of the community scheme's operational budget for its current financial year" (reg 15(3)). Chapter 7 works the numbers for Mopanie Gardens. The point for trustees: the policy protects the owners against you, and you against the suspicion. Keep it adequate, and make sure it covers anyone who can move money, including a bookkeeper with banking access.

### 2.10 What trustees are judged on

When things go wrong, trustees are judged, by owners, by CSOS adjudicators and by courts, on a short list of questions. Each one has a paper answer:

1. **Did you act within your powers?** Show the rule, the budget line or the resolution.
2. **Did you decide properly?** Show the notice, the quorum, the vote and the signed minutes or the signed round robin.
3. **Did you declare conflicts?** Show the minute.
4. **Did you treat owners alike?** Show the written collection policy and that you applied it to everyone, including fellow trustees.
5. **Did you act in time?** Show the dated steps: first missed levy, final notice, handover; first leak report, notice to the owner, deadline, repair.
6. **Did you keep the money safe?** Show the two accounts in the body corporate's name, dual authorisation, monthly reconciliations and the fidelity policy.
7. **Did you do the statutory things?** The AGM within four months, the audit, the budget, the 10-year plan, the CSOS return and levy, the insurance valuation.
8. **Did you tell owners?** Minutes within 7 days, the levy notice within 14 days of the AGM, urgent reserve spending reported as soon as possible.

The CSOS orders in this course were won and lost on exactly these documents. In *an owner v a trustee* (CSOS 5370/KZN/22) an owner could not prove a meeting was invalid because nobody had the signed attendance register. In *Monte Carlo* the scheme lost a six-figure arrears claim for want of an interest resolution and a full statement history. In *Zelrich BC v an owner* (CSOS 5461/FS/22) the scheme won because its written consent to an alteration had a photograph of the required standard attached. The habit that protects a trustee is simple: **if it is not written down, dated and filed where the next trustee can find it, it did not happen.**

### 2.11 Handover

Trustees change every year or two. A handover that fails leaves new trustees "expected to sign off on numbers" they cannot check (a forum member, MyBroadband, 2024). A sound handover pack, prepared before each AGM, contains:

- the current rules as registered with CSOS, and any pending Form B;
- the resolution register and the minute book;
- the member, tenant, section, EUA and bondholder lists (PMR 27(2));
- the bank mandate, the list of signatories and online-banking users, to be changed at the bank after the AGM;
- the levy roll, the age analysis and the file for every account in arrears, with each step dated;
- the approved budget, the 10-year plan and the reserve fund breakdown by item;
- the insurance policy, the schedule of values, the last valuation date, the claims register and every open claim with its document checklist;
- open work orders, contractor contacts and their compliance documents;
- CSOS registration number, CSOS Connect login holder, the last CS 2 return and levy payments;
- SARS tax number and last return;
- passwords and logins, handed over in a controlled way and then changed.

In *an owner v Kalbarri BC* (CSOS06276/KZN/22) an insurance claim failed because "the signed AOL and repairs invoices were not forthcoming"; the order records that the claim had been made "before the new board of trustees and the new portfolio manager were appointed". Open matters must survive the people.

---

## Chapter 3. The money I: funds, budget, levy and bank

### 3.1 Two funds, always

The law requires every body corporate to keep two separate pots of money:

- the **administrative fund** ("admin fund"), "reasonably sufficient to cover the estimated annual operating costs": repairs, maintenance and management of the common property, rates and municipal charges, insurance premiums and any other obligation (STSMA s3(1)(a));
- the **reserve fund**, "reasonably sufficient to cover the cost of future maintenance and repair of common property but not less than such amounts as may be prescribed by the Minister" (s3(1)(b)). The prescribed minimum is Regulation 2 (Chapter 5).

The two funds must have **separate books of account and separate bank accounts** (PMR 26(1)(b)).

**What goes into each fund** (PMR 24(3)):

- into the **reserve fund**: the part of the levies designated for reserves or the 10-year plan; **insurance proceeds for damage to property the body corporate must maintain**; **interest earned on the reserve fund**; and anything else the body corporate decides;
- into the **admin fund**: everything else, including interest on arrears, fines, rental of common property and admin fund interest.

**What may come out** (PMR 24(4) and (5)):

- the admin fund pays operating costs according to trustee resolutions and the **approved budget**;
- the reserve fund pays for items in the **approved 10-year plan** by trustee resolution, or for **urgent** work the trustees resolve is needed: complying with a court or adjudicator's order, immediate safety work or preventing significant loss, repairs that could not reasonably have been foreseen when the plan was made, or obtaining adequate insurance. Urgent spending must be no more than necessary, must respect any limit the members set, and must be **reported to members as soon as possible**.

A practitioner gloss worth remembering: rates and taxes, water, insurance and other running costs "cannot be paid from" the reserve fund, even when cash is tight (Ané de Klerk, Paddocks, 2021). No source in the research covers temporary loans between the funds; any such transfer would show as an inter-fund balance that the auditor reports on. Avoid it.

Other money rules (PMR 21(2)): the body corporate may not **lend** its funds without a **unanimous resolution**; may not **refund** a contribution that was lawfully levied and paid; and may not **distribute profits** to members, except on destruction of the buildings or where the profit is capital in nature. It may **borrow** only by **special resolution** (STSMA s4(e)).

### 3.2 The budget

Each year the trustees must prepare **itemised budgets** for the admin fund and the reserve fund for the next financial year, for presentation at the AGM (PMR 26(1)(e)). The AGM approves them by ordinary resolution (PMR 17(6)(j)(iv)). Once approved, the trustees must "apply the body corporate's funds in accordance with budgets approved by members in general meeting" (PMR 9(c)).

**When to draft it.** The Intersect trustee guide (2021) advises drafting the budget **two months before year-end**. For a 28 February year-end that means late December or early January. The reason is cash flow: the AGM can be up to four months after year-end, so a budget finished early lets the trustees apply an interim increase from the first day of the new year (3.6 below).

**The line items.** No public breakdown of small-scheme budgets exists. The structure, from Tally's `sample-budget-structure.csv`, is:

*Income*
- admin levy on sections, apportioned by PQ;
- admin levy on exclusive use areas;
- reserve fund levy;
- interest on investments (reserve interest stays in the reserve);
- interest charged on arrears;
- utility recoveries, where units are sub-metered;
- rental of common property (a parking bay let to an owner, a cell mast);
- the CSOS levy collected from owners (a **pass-through**: it belongs to CSOS, not the scheme).

*Admin fund expenses*
- insurance premium: buildings, public liability (at least R10 million), fidelity;
- common-area electricity; water and sewerage (often all water, through one bulk meter); refuse; any water connection charge;
- rates on common property (uncommon);
- garden service; cleaning; security or armed response;
- staff salaries, UIF and COIDA, if the scheme employs anyone;
- repairs and maintenance: general, plumbing, electrical, gates, fire equipment, doors and windows;
- pest control;
- managing agent fee, or bookkeeping fee if self-managed;
- audit fee; income tax return fee; bank charges;
- legal and collection costs (recoverable from defaulters only as taxed or agreed);
- printing, postage and meetings; a small itemised contingency.

*Reserve fund*
- the contribution, set as the **higher** of the Regulation 2 floor and the sum of the 10-year plan's per-item amounts (Chapter 5);
- the planned spending from the 10-year plan for the year.

**Discipline.** Practitioners give three rules:

1. "The ideal budget breaks even and does not provide for a (material) deficit or surplus" (Intersect, 2021).
2. Itemise. Owners ask for "a clear and fully itemised breakdown of all expenses" (a reviewer, Hellopeter, 2026). A large "sundry" line breeds distrust.
3. Low levies are a warning sign, not a virtue: "Low levies often lead to certain maintenance or repairs being neglected ... or special levies having to be raised" (Intersect, 2021).

**Cost pressure for 2026/27.** Eskom's increase was 8.76% for direct customers and 9.01% for municipal customers; Johannesburg raised water 12.5% and sanitation 11%; Ekurhuleni water 11% (figures.csv). With inflation around 3%, a scheme whose budget is dominated by utilities will see costs rise well above inflation. Municipal tariffs step up each **1 July**, inside a February year-end budget year, so budget four months at the old tariff and eight at the new.

**Early-payment discount.** The budget may offer a discount of up to **10%** of a member's annual contributions for members who pay everything by the due dates (PMR 26(1)(e)).

**If the AGM rejects the budget.** The resolution not to approve must give reasons; the trustees revise it and resubmit it to another general meeting "as soon as reasonably possible, until it is approved" (PMR 17(8)). Meanwhile owners keep paying the old amounts (PMR 25(3)).

> **Mopanie Gardens: the 2026/27 admin budget (sample amounts, real structure; approved as AGM-2026-04 on 18 June 2026).** The line items come from `sample-budget-structure.csv`; the amounts are one-case.md's sample figures for a 24-unit walk-up with no staff, no lift and no managing agent.
>
> | Line | Annual R |
> |---|---:|
> | Insurance premium: buildings, public liability (min R10m), fidelity | 120,000 |
> | Electricity – common areas | 36,000 |
> | Water – common | 24,000 |
> | Refuse removal | 12,000 |
> | Security (armed response, gate) | 60,000 |
> | Garden services | 54,000 |
> | Cleaning services | 42,000 |
> | Pest control | 4,800 |
> | Repairs and maintenance: general 24,000; plumbing 12,000; electrical 9,000; security/gates 9,000; fire equipment 3,000 | 57,000 |
> | Audit fee | 18,000 |
> | Bookkeeping fee | 30,000 |
> | Income tax return fee | 1,500 |
> | Bank charges | 4,800 |
> | Legal and collection costs | 6,000 |
> | Printing, stationery, postage, meetings | 3,000 |
> | Consumables | 2,400 |
> | Sundry / contingency | 8,100 |
> | **Total admin expenditure** | **483,600** |
> | Less interest received on the admin account | (3,600) |
> | **Admin levy to be raised by PQ** | **480,000** (R40,000 a month) |
>
> Repairs and maintenance of common property total **R57,000**, the figure Regulation 2(c) would use (Chapter 5). Admin contributions for the year before, 2025/26, were **R452,000**, so the levy rose about 6.2%. As a sense check against the one published (large-scheme) example: there, insurance is 5.6% of expenditure and the reserve provision 22.4% of admin levies (figures.csv F075, F077).

### 3.3 From budget to levy: PQ apportionment

A **levy** (the law says **contribution**) is each owner's share of the budget, charged monthly in advance. The body corporate raises it "by levying contributions on the owners in proportion to the quotas of their respective sections" (STSMA s3(1)(f)), unless a rule made by special resolution under s11(2) splits it differently.

The arithmetic is simple: **monthly levy for a section = PQ × (annual fund budget ÷ 12)**. Do it separately for the admin levy and the reserve levy so that statements, the CSOS levy and the tax return can tell them apart.

Rounding: with four-decimal PQs, the unit levies rarely add up exactly to the budget. Decide where the rounding cents go, and record it.

> **Mopanie Gardens (derived from the approved budgets).**
>
> | | 70 m² (PQ 0.0350) | 85 m² (PQ 0.0425) | 105 m² (PQ 0.0525) | Check |
> |---|---:|---:|---:|---|
> | Admin levy (PQ × R40,000) | R1,400.00 | R1,700.00 | R2,100.00 | 8 × 1,400 + 12 × 1,700 + 4 × 2,100 = R40,000 |
> | Reserve levy (PQ × R7,200, see Chapter 5) | R252.00 | R306.00 | R378.00 | 8 × 252 + 12 × 306 + 4 × 378 = R7,200 |
>
> Because the PQs are exact to four decimals and the totals are round, there is no rounding cent to allocate this year. The admin rate works out at R40,000 ÷ 2,000 m² = **R20 per m² per month**, which you can compare with the low-reliability per-m² ranges published online (money.md §3.5) as a sanity check, not a benchmark.

### 3.4 Exclusive use area levies

Owners with exclusive use rights must pay **additional contributions** for the rates, insurance, maintenance, electricity and water of their areas, unless the rules make them directly responsible for those costs (STSMA s3(1)(c)). EUAs are common property and carry no PQ, so they need their own method.

The Intersect guide (2021) publishes a practical one: take the section levy rate per m², and charge each type of EUA a trustee-set percentage of that rate times the area. Its example percentages are storerooms 20%, garages 25%, balconies 20%, patios 15%, gardens 15% and parking bays 10%. These are one practitioner's illustration, not a rule. Whatever method your scheme uses, write it down in a trustee resolution and apply it consistently.

EUA levies are **not** in the CSOS levy base (CSOS FAQ; CSOS levies presentation, 2025).

> **A worked illustration (not Mopanie, which has no EUAs).** In a scheme with Mopanie's admin rate of R20 per m² per month, the Intersect percentages would give a 12.5 m² parking bay 12.5 × R20 × 10% = **R25.00** a month and a 40 m² garden 40 × R20 × 15% = **R120.00** a month. The areas are illustrative.

### 3.5 Special levies

A **special levy** (the law says **special contribution**) is any levy other than the contributions in the budget approved at the AGM (STSMA s3(3)). The trustees may impose one **by written trustee resolution** "if additional income is required to meet a necessary expense that cannot reasonably be delayed until provided for in the budget for the next financial year" (PMR 21(3)(a)). It becomes due when the trustees pass the resolution (s3(4)), and may be payable at once or in instalments, as the trustees decide. It is apportioned by PQ, unless it relates only to particular EUAs.

Three things trip trustees and owners up:

1. **No general meeting is needed.** Owners widely believe otherwise. A forum thread has one owner saying "The trustees can decide on the special levy without the other owners" and another "Special general meeting or extraordinary general meeting required for a special levy" (MyBroadband, 2011); a broker blog (2022) wrongly says special levies "must be agreed by all owners". PMR 21(3)(a) settles it: the trustees decide. Show owners the rule when you raise one.
2. **A special levy cannot top up an overspent budget line.** "Trustees do not have the power to raise a special contribution when a budgeted expense exceeds the approved estimate. They can only raise a special contribution for unexpected expenses which were not included in the budget" (Intersect, 2021). If the water bill overruns, report it and fix next year's budget; if the roof blows off, that is a special levy (or an urgent reserve payment, or an insurance claim).
3. **Improvements are different.** A special levy to pay for an *improvement* rather than a repair brings in PMR 29: owners get at least 30 days' written notice with costs, funding and drawings, and if any member asks for a meeting, the improvement needs a special resolution (Chapter 6).

Special levies are **levy income** for tax (exempt) and are **excluded** from the CSOS levy base (Chapter 10). They are also the moment owners stop trusting trustees: "At this stage I have no idea what they are doing with the funds and no justification" (a forum member, MyBroadband, 2017). Send the resolution, the reason, the quotes and the arithmetic with the first special levy notice.

### 3.6 The gap between year-end and the AGM: carry-over and the 10% interim increase

Because the AGM can be four months after year-end, every scheme spends part of each year collecting levies before the new budget is approved. The rules give two tools:

1. **Carry-over.** Until members are notified of the new levies, they keep paying "the same amounts and payable in the same installments" as before (PMR 25(3)).
2. **The interim increase.** The trustees may, **by written trustee resolution**, "increase the contributions due by the members by a maximum of 10 per cent at the end of a financial year to take account of the anticipated increased liabilities", the increase remaining in effect until members receive notice of the new year's contributions (PMR 21(3)(b)). Members must be given notice of it under PMR 25.

So a levy schedule has three states in a year: the carried-over levy, the interim levy (up to +10%), and the AGM-approved levy. If the AGM approves a figure different from the interim one, the trustees must decide whether to adjust the months already charged, and must record the resolution for each levy run, because liability "accrues from the passing of a resolution to that effect by the trustees" (STSMA s3(2)). In a Gauteng scheme dominated by utility costs, the 10% cap can bind (money.md §3.6).

> **Mopanie Gardens.** The trustees did not use the interim increase in 2026: owners kept paying the 2025/26 amounts from 1 March (PMR 25(3)). After the AGM approved the new budgets on 18 June, written trustee resolution TR-2026-06 (25 June) raised the 2026/27 contributions by PQ, monthly in advance, and charged a **back-dated adjustment for March to June on 1 July 2026**. As an illustration of the admin part, assuming the carried-over admin levy was last year's R452,000 ÷ 12 apportioned by PQ [model assumption]: a 70 m² section paid 0.0350 × R37,666.67 = R1,318.33 a month, against R1,400.00 under the new budget, so its admin adjustment was 4 × R81.67 = **R326.67**. Had the trustees resolved an interim increase of up to 10% in February, most of that catch-up would have been collected month by month instead.

### 3.7 The levy notice and the levy certificate

**The levy notice (PMR 25(1)).** "As soon as possible but not later than **14 days** after the approval of the budgets" at a general meeting, each member must get **written notice** of the contributions and charges they owe. The notice must:

1. state that the member is obliged to pay;
2. specify the **due date** of each payment;
3. if interest is charged, state that interest "at a rate specified in the notice" is payable on overdue amounts;
4. include details of the **dispute resolution process** for disputed contributions and charges.

Every later step in collecting arrears rests on this notice. A final notice sent to an owner who never got a compliant levy notice is open to challenge.

**The due date.** Neither the Act nor the rules fix "the 1st of the month"; the date is whatever the notice says. Most schemes use the 1st, in advance, and the Intersect guide advises against any other date.

**The levy certificate (STSMA s3(5)).** "Annually or whenever there is a change in levy", the body corporate must certify in writing each owner's contribution, how it is payable and how much each owner has paid. Issue it with the levy notice.

**What may appear on a statement.** The admin levy, reserve levy, special levy, EUA levies, the CSOS levy, rental of leased common property, and fines under a valid fining rule (Paddocks, 2018). Nothing else may be debited without the member's consent or an order: the body corporate "must not debit a member's account with any amount that is not a contribution or a charge levied in terms of the Act or these rules without the member's consent or the authority of a judgment or order" (PMR 25(5)). On written request, a member is entitled to "a full and detailed account of all amounts debited and credited" (PMR 25(7)).

> **Mopanie Gardens: the June 2026 levy notice.** Sent on Friday 26 June 2026, eight days after the AGM (the deadline was 2 July), with each owner's STSMA s3(5) levy certificate. For section 3 (70 m², Ms N. Khumalo):
>
> | Line | Monthly | Basis |
> |---|---|---|
> | Admin levy | R1,400.00 | 0.0350 × R40,000; AGM-2026-04; TR-2026-06 |
> | Reserve levy | R252.00 | 0.0350 × R7,200; AGM-2026-04; TR-2026-06 |
> | CSOS levy | R18.00 | 2% × (R1,400 − R500), CSOS Regs reg 11(3)(a) |
> | **Total** | **R1,670.00** | due in advance on the 1st of each month; where the 1st is not a business day, on the next business day |
>
> The notice adds that interest at **1.5% a month**, compounded monthly in arrear, is payable on overdue amounts (TR-2026-07), and gives the dispute route: an internal dispute to the trustees first, then CSOS (CSOS Act s38, s40). An 85 m² section pays R1,700 + R306 + R24 = **R2,030.00**; a 105 m² section R2,100 + R378 + R32 = **R2,510.00**. The whole levy roll is **R47,760** a month: admin R40,000, reserve R7,200, CSOS R560.

### 3.8 The bank accounts

**Whose account.** "All money received by the body corporate" must go into an **interest-bearing** account that is either in the **body corporate's own name**, or a trust account opened under the Estate Agency Affairs Act or the Attorneys Act (PMR 21(4)). Both those Acts have been replaced (by the Property Practitioners Act 2019 and the Legal Practice Act 2014) and the rule has not been updated. Practice treats a PPA section 54 trust account as the successor, but how CSOS and auditors read the reference today is **[unverified]**.

**Two accounts.** One for the admin fund, one for the reserve fund (PMR 26(1)(b)). A non-interest-bearing cheque account does not comply (de Klerk, Paddocks, 2021).

**Investing the reserve.** Reserve money may be placed in "a secure investment" with a financial institution as defined in the Financial Services Board Act (PMR 21(3)(d)), on the authority of a written trustee resolution. The interest goes back into the reserve fund.

**Why your own name matters.** When Constantia Sectional Title Managers collapsed around 2010–2011, an estimated R20–40 million (CSOS later said about R80 million) went missing across roughly 450 schemes whose money sat in the agent's accounts; about R10 million collected for municipal accounts never reached the municipalities, sales stalled because clearance certificates could not be issued, and Fidelity Fund claims "can take 4 to 7 years to finalise" (stories.md, Story 3). In 2023 a West Rand agent managing about 114 schemes "has done the same thing!" CSOS's advice (11 May 2023) is the rule to live by: keep the scheme's money in "a bank account that is in its own name", and make sure trustees "not only have signing power on the account, but authorise all payments themselves".

### 3.9 Signatories and payments

**Who signs.** Documents bind the body corporate only if signed, on the authority of a trustee resolution, by two trustees or one trustee and the managing agent (PMR 10(1)(b)). Apply the same "four eyes" principle to the bank: no single person, trustee or agent, should be able to release a payment alone, and **every trustee should have view access** to both accounts at all times (Bauer, Property24, 2011).

**Every payment needs a basis:**

- an **admin fund** payment needs the cost to be in the approved budget and a trustee resolution (which can be a standing delegation with a rand cap under PMR 21(3)(g));
- a **reserve fund** payment needs an item in the approved 10-year plan and a trustee resolution, or an urgent-spend resolution under PMR 24(5)(b), followed by a report to members;
- anything else goes to the trustees for a specific decision (Alan Levy Attorneys agent template, 2017).

**The payment routine that works:** one trustee loads the payment on the bank's dual-authorisation system with the invoice attached and the budget line or plan item noted; a second trustee checks the invoice against the quote, the work and the budget, and releases it; the bookkeeper captures it from the statement and files the invoice. Nobody pays on a WhatsApp photo alone.

**After every AGM**, change the bank mandate to match the new board: remove trustees who left, add new ones, and record the change in the minutes. Banks want certified minutes and identity documents, which takes time; start the day after the AGM.

> **Mopanie Gardens.** Two interest-bearing accounts, both in the name "Body Corporate of Mopanie Gardens": an admin current account and a reserve call account. All three trustees have view access. Every payment from either account is loaded by one trustee and released by a second. The bookkeeper, Kgomotso Ledwaba, has view-only access to download statements and cannot release payments. All levies are paid into the admin account, and on the 10th of each month the full reserve levy raised (R7,200) is transferred to the reserve account, whatever was collected (a written policy in TR-2026-08). At 30 November 2026 the admin account held **R38,295.00** and the reserve account **R165,480.00**. When the scheme dropped its agent in 2025, the money was already in the body corporate's own accounts, which made the change far simpler (Chapter 11).

---

## Chapter 4. The money II: collecting levies and dealing with arrears

Arrears are the scheme's commonest and most expensive problem. In 2025/26, **65.9%** of all 16,576 new CSOS dispute applications were "financial issues", which CSOS says are mainly arrear levies (CSOS Annual Report 2025/26, Table 26). In a 24-unit scheme, two owners not paying means more than 8% of the income is missing, and there is no buffer: the other owners pay through higher levies, delayed maintenance or a special levy. "Pay the special levy but make sure that non-payers pay their levies" (a forum member, MyBroadband, 2011) is how paying owners feel about it.

This chapter follows the money from the bank statement to the courtroom.

### 4.1 The levy roll

The **levy roll** is the list of every unit, its owner, what is charged to it each month and what has been paid. It is the heart of the scheme's books. Formally, the body corporate must keep "proper books" that include "**individual accounts for each member**" and disclose all amounts recovered from members (PMR 26(1)(a)). In practice the levy roll is the summary view of those member accounts: one line per unit, showing the opening balance, the month's charges by type, the payments received, interest charged and the closing balance.

Keep the **charge types** separate on every account: admin levy, reserve levy, special levy, EUA levy, CSOS levy, interest, legal costs (only once taxed or agreed), fines (only under a valid rule), utility recoveries. Four later rules depend on that separation: the CSOS levy base, SARS's treatment of levy income, the AFS disclosures, and the in duplum rule.

### 4.2 Matching the bank statement

Every month, someone must take the bank statement for each account and match every deposit to a unit. Owners pay by EFT or debit order using their unit number or surname as the reference, or nothing at all. The routine:

1. Download the statement for the admin account (and the reserve account if any levies land there).
2. For each deposit, find the unit by reference, then by amount, then by name.
3. Post each matched payment to the unit's account.
4. Put anything you cannot identify in an **unallocated receipts** list, and chase it the same week. CSOS itself warns that "incorrect referencing leads to allocation issues" (CSOS levies presentation, 2025).
5. Post interest on overdue balances under the trustees' interest resolution (4.4).
6. Produce the **age analysis**.

The **age analysis** shows, for each unit, how much is owed and how long it has been owed: current, 30 days, 60 days, 90 days, 120 days and over. It is not optional. The AFS must include an analysis of amounts owed to the body corporate "by member and by period owed" (PMR 26(1)(c)(i)), so you need it at year-end anyway. Produce it monthly and table it at every trustee meeting. Add a warning band for anything **older than 30 months**, because debts begin to prescribe at three years (4.9).

### 4.3 Allocating payments

When an owner in arrears pays less than the full balance, which charge does the payment settle: the oldest levy, the interest, the legal costs? **Neither the STSMA nor the PMR say.** The research found no settled rule (money.md §4.1). Where the Act is silent "the common law rule must prevail" (a 2010 North Gauteng judgment, via search summary), but what that default is for levy accounts was not confirmed. Schemes set their own order; the HOA in *Albertsdal Leopards Rest* (CSOS 2581/GP/23) had a directors' resolution applying payments "first to interest, then legal costs, then capital".

What to do: adopt an allocation order by trustee resolution, put it in the written collection policy, state it on statements, and apply it to everyone. Allocating to the oldest levy first has one practical advantage: it reduces the amount at risk of prescription.

### 4.4 Interest on arrears

**The power.** The body corporate may, **on the authority of a written trustee resolution**, "charge interest on any overdue amount payable by an member to the body corporate; provided that the interest rate must not exceed the maximum rate of interest payable per annum under the National Credit Act ... compounded monthly in arrear" (PMR 21(3)(c)).

Three requirements follow:

1. **A written trustee resolution** setting the rate. Without it, interest is unauthorised. In *Monte Carlo BC v an owner* (CSOS 6733/KZN/22) the adjudicator asked for the resolution; none was produced, so "the interest debited is unauthorised by the trustees", and because of PMR 25(5) "it is not clear what the actual arrear amount is". A claim for **R115,580.46** was refused outright. The monthly levy there was R934.28 and the interest was "approximately R2,290.14" a month, "almost five times the amount of the monthly levy".
2. **The rate stated in the levy notice** (PMR 25(1)(c)).
3. **No more than the ceiling**, compounded monthly in arrear.

**What is the ceiling? [CONFLICT / UNCERTAIN].** The rule points to "the maximum rate ... under the National Credit Act" without saying which class of credit. Two positions circulate:

- CSOS PD 2025 (its list of "undesirable" rules, item 11) treats the cap as **24% a year, capitalised monthly in arrears**, which is the NCA ceiling for **incidental credit agreements**, 2% a month (National Credit Regulations reg 42, Table A).
- Some courts have held that the owner-body corporate relationship is not a credit agreement at all; *Body Corporate of Frenoleen v Dlamini* (2010) is reported as treating levies as a statutory liability outside the NCA. Commentary is divided on how much of the NCA applies since 2016. The prevailing practical reading is that the PMR imports only the NCA's rate ceiling, not its other machinery such as section 129 default notices; no source found treats those notices as required for levies.

**The safe course:** resolve a rate no higher than **2% a month (24% a year), compounded monthly**, apply it to everyone, and keep the resolution with every statement you might ever need to prove.

**In duplum.** The common-law **in duplum rule** stops interest accruing once unpaid interest equals the unpaid capital: "the current interest on debt can never exceed the capital amount of that debt" (de Klerk, Property24, 2019). On R20,000 of arrear levies, interest can reach at most R20,000. *Body Corporate of Nautica v Mispha CC* [2021] ZAWCHC 259 confirmed that a body corporate may charge compound interest on arrear levies, subject to in duplum. Watch the ratio of interest to capital on every old account.

**Tax.** Interest on arrears is **not** levy income for income tax; it counts towards the R50,000 annual exemption for non-levy income (SARS IN64). Post it to its own income account (Chapter 10).

> **Mopanie Gardens: interest on section 7.** Section 7 is a 70 m² section owned by Mr S. Naidoo, who lets it to Ms P. Mahlangu. Its monthly charge is R1,670.00. He did not pay the October levy (due Thursday 1 October) or the November levy (due Monday 2 November, the 1st being a Sunday). Written trustee resolution TR-2026-07 (25 June 2026) sets interest at **1.5% a month**, compounded monthly in arrear, inside the 2% safe ceiling. The resolution also records the day-count convention, which the PMR does not prescribe: interest accrues for each day an amount is unpaid, from the day after the due date, at 1.5% ÷ the days in that month; the month's total is rounded to the cent once and posted on the last day of the month, after which it is part of the overdue balance.
>
> | Date | Event | Amount | Balance |
> |---|---|---:|---:|
> | 1 Oct | October levy due, unpaid | R1,670.00 | R1,670.00 |
> | 31 Oct | Interest 1,670.00 × 1.5% × 30/31 (2–31 Oct) | R24.24 | R1,694.24 |
> | 2 Nov | November levy due, unpaid | R1,670.00 | R3,364.24 |
> | 30 Nov | Interest 1,694.24 × 1.5% × 30/30 (25.4136) + 1,670.00 × 1.5% × 28/30 (23.38), rounded once | R48.79 | **R3,413.03** |
>
> At 30 November 2026: capital R3,340.00, interest R73.03. Far from the in duplum limit, but two instalments behind. The rest of the levy roll is clean apart from section 3 (Ms Khumalo paid R1,000 on 2 November and R670 on 16 November, so carries R4.36 interest) and a R490 overpayment credit on section 22.

### 4.5 The final notice

If an owner does not pay on the due date, the body corporate **must** send a **final notice** (PMR 25(2)) stating:

1. that the member must pay the overdue contributions and interest **immediately**;
2. if interest applies, **the interest payable at the date of the notice** and **"the amount of interest that will accrue daily until the payment"**;
3. that the body corporate intends to take action to recover the debt if it is not paid "**within 14 days** after the date the final notice is given".

This is the second of the two documents the rules make mandatory (the first is the levy notice). Recovery action begun before a compliant final notice has run its 14 days is open to challenge. Keep a copy and proof of delivery.

**Working out the daily interest.** The rule asks for a daily figure but the rate is monthly. State your method on the notice. On a balance of R3,364.24 at 1.5% a month, a 30-day month gives 3,364.24 × 1.5% ÷ 30 = **R1.68 a day**; using 18% ÷ 365 instead gives R1.66. Either is defensible if stated and applied consistently.

> **Mopanie Gardens: final notice FN-2026-011.** The collection policy (TR-2026-07) sends a reminder on the second business day after the due date, and the PMR 25(2) final notice on the 10th of the month to any account overdue for a second instalment or by more than 30 days. Section 7 got a reminder on 5 October and a phone message on 12 October (both logged), a second reminder on 4 November, and the final notice on **Tuesday 10 November 2026**, sent to the email service address Mr Naidoo had elected in writing (PMR 4(5)):
>
> | PMR 25(2) requires | FN-2026-011 says | How it is built |
> |---|---|---|
> | pay overdue contributions and interest immediately | "Pay R3,379.39 immediately" | levies R3,340.00 (October + November) + interest R39.39 |
> | interest at the date of the notice | "Interest to 10 November 2026: R39.39" | R24.24 posted 31 Oct + R15.15 accrued 1–10 Nov |
> | interest accruing daily | "R1.68 a day from 11 November 2026 (1.5% divided by the days in the month, so it changes each month)" | 3,364.24 × 1.5% ÷ 30 |
> | action if not paid within 14 days | recovery action if unpaid by **Tuesday 24 November 2026** | 10 Nov + 14 days |
>
> A check worth copying: R15.15 accrued + 20 days × R1.6821 = R48.79, exactly the interest posted on 30 November.

### 4.6 The collection policy

No rule requires a written collection policy, but every practitioner source advises one: write the steps down, apply them to every owner without exception (including trustees), keep a record of every contact, and act early. One attorney advises acting within **60 days** of arrears arising (Johlene Wasserman, BusinessTech, 2025). A trustee who let arrears drift heard this in *Monte Carlo*: the adjudicator asked why the trustees, "in the exercise of their fiduciary duty", had let the arrears reach "such an exorbitant amount", and whether they had acted while the debt was smaller. On forums: "The old managing agent allowed owners to fall 3 or 4 years behind with their levy ... More than R1m was owing" (a forum member, 2024).

A typical ladder, with the legal steps marked (money.md §4.4):

| Step | Typical timing in practice | Legal basis |
|---|---|---|
| Levy notice | within 14 days of the AGM | **PMR 25(1)**, mandatory |
| Monthly statement | before the 1st | practice |
| Reminder by phone, SMS or email, logged | a few days after the due date | practice |
| **Final notice** | soon after the missed payment | **PMR 25(2)**, mandatory; 14 days to pay |
| Letter of demand (trustees, agent or attorney) | sources vary: 5 days, or 30 to 60 days | advised, not mandatory |
| Trustee resolution to recover: CSOS application or attorney handover | sources vary: 30 days, or 90 days | trustee decision; consistency matters |
| Credit bureau listing | any time once in arrears | TPN says levy payment profiles can be loaded without prior consent (2024) |
| CSOS adjudication order, or court judgment | months | CSOS Act s39(1)(e); court process |
| Execution: attach movables, then the unit | months to years | court process |

Write the policy as a trustee resolution, review it each year, and send it to owners with the levy notice. It turns "the trustees are picking on me" into "the policy applied to my account on day 15".

### 4.7 Payment arrangements

An owner who cannot pay will often offer instalments. There is no statutory form. It is a trustee decision, and it should be:

- **in writing**, as an **acknowledgement of debt** signed by the owner, stating the amount owed at a date, the instalments, the due dates and what happens on default (the whole balance becomes due);
- conditional on the **current levy being paid in full** each month, on top of the instalments;
- recorded by trustee resolution and diarised, so a missed instalment triggers the next step automatically.

A written acknowledgement also **interrupts prescription** (Prescription Act s14; general law).

Real decisions give a sense of the range. In *Albertsdal* CSOS ordered R7,912.10 paid in **six monthly instalments of R659.34**. In *Body Corporate The Straight v Katisi* [2025] ZAGPJHC 2 the owner offered **R8,000 a month** on R107,940.63. In the Bondi matter the body corporate refused an offer of **R2,000 a month** on R50,974.31 and the court noted the owner had not disclosed his income or bond repayments. Whether to accept is a judgement call on facts trustees often lack; ask for those facts, and minute the reasons for the decision so the next board understands it.

### 4.8 CSOS or court

Once the final notice has run out, the trustees choose a route. Pass a **trustee resolution** authorising it: one CSOS order notes that "a signed trustee resolution authorising the lodging of this application was submitted", and a search summary reports another arrears application dismissed for lack of one.

**The CSOS route.** CSOS can order "payment or re-payment of a contribution or any other amount" (CSOS Act s39(1)(e)).

1. **Try internal resolution first.** CSOS may ask for proof that internal dispute resolution was attempted and failed (s40; PD 2025 clauses 15.34 to 15.36). A dated letter offering a meeting or an arrangement is enough.
2. **Lodge the application** on CSOS Connect, stating the relief, the parties and the grounds (s38). Attach: the trustee resolution to lodge; the levy notice; the **full ledger history** of the unit, separating capital, interest and charges; the interest resolution; the final notice with proof of delivery; the record of reminders and calls; any arrangement offered.
3. **Fees [CONFLICT].** The Levy Regs set R50 for an application and R100 for adjudication; PD 2025 says "There is no application fee payable" for disputes. Expect none under the current directive, but check.
4. **Conciliation** follows if settlement looks possible (s47): usually by video or phone, about an hour, on 7 business days' notice, with no lawyers. If it fails, a certificate of non-resolution sends the matter to adjudication.
5. **Adjudication** (s48 to s54): on the papers or at a hearing, no legal representation unless all agree or the matter is complex. The adjudicator may demand the body corporate's records within 24 hours (s51(3)). The order is delivered within 14 business days of finalisation (PD 2025 clause 15.127).
6. **Enforcement.** A money order is enforced as a Magistrate's Court judgment once filed with the clerk (s56).
7. **Appeal** lies to the High Court on a question of law only, within 30 days (s57).

Two lessons from the published orders. First, **frame the claim as a fixed amount at a stated date**: CSOS refused an order for future monthly contributions in *Albertsdal* because that "does not fall within the ambit of section 39". Second, **the applicant bears the onus even if the owner never responds**: *Albertsdal* succeeded on a levy statement and a record of reminders; *Monte Carlo* failed on missing documents while the owner stayed silent.

CSOS is slow and was under administration from 6 November 2026; some owners say "I have little faith in Csos" (a forum member, 2024). It is still the cheapest route for a small scheme.

**The court route.** Summons in the Magistrate's Court (the debtor has 10 days to give notice of intention to defend; 15 in the High Court) → default judgment if undefended → a writ against movable property → if the sheriff finds nothing (*nulla bona*), an application to declare the unit specially executable → sale in execution (Schindlers, 2021). Movables must come first. Courts guard homes: "execution against a primary residence should always remain a last resort" (Judge Wanless, Bondi, 2025). The Bondi debt of R50,974.31, eight months of levies from October 2018, took **more than six years** to reach an order allowing a sale. In Charlemagne's (IOL, February 2026) a body corporate owed over R1.4 million chose sequestration instead of execution, and the court dismissed the application with costs as an abuse of process. Choose the proportionate remedy, and take advice before anything drastic.

**What an order unlocks.** Once a court or adjudicator has ordered payment and the owner still does not pay, the owner **loses the vote on ordinary resolutions** (PMR 20(2)(a)) and, if a trustee, **is disqualified** (PMR 6(4)(i)). Arrears alone do neither.

**Costs.** The owner must pay "all reasonable legal costs and disbursements, as taxed or agreed by the member" (PMR 25(4)). You **cannot** simply add a law firm's invoice to the levy account; it must be taxed by the court or agreed first. Agents' "letter of demand fees" and "handover fees" are charged to the scheme under the agency contract; whether they can be passed to the defaulter is **unsettled** (money.md §4.3). In *Albertsdal* collection charges were allowed only because the agent and its staff were shown to be registered under the Debt Collectors Act.

### 4.9 Prescription

**Prescription** is the rule that a debt is extinguished if the creditor does nothing to enforce it for long enough. Under the Prescription Act 68 of 1969:

- an ordinary debt, including each month's levy, prescribes **three years** after it fell due (s11(d)); a 2024 Western Cape judgment recorded this as common cause for levies;
- a **judgment debt** prescribes after **30 years** (s11(a)(ii); *Brompton Court BC v Khumalo* [2018] ZASCA 27). Whether a **CSOS adjudication order** gets the 30-year treatment was **not confirmed** in the research;
- prescription is **interrupted** by a written acknowledgement of the debt, or by service of a summons or (by analogy) a CSOS application.

The practical rule: treat each monthly levy as prescribing three years after its due date unless something interrupts it. Owners do argue that old arrears have prescribed; bodies corporate argue the clearance certificate embargo defeats that. A 2025 North Gauteng judgment dealt with the argument; the embargo still blocks transfer whatever the position on prescription. Do not let it come to that: the 30-month warning band in the age analysis is there so you act long before.

### 4.10 The levy clearance certificate

When a unit is sold, the Deeds Office will not register the transfer unless the conveyancer certifies that the body corporate has certified that **all money owed to it by the seller has been paid**, or that provision acceptable to the body corporate has been made (STA s15B(3)(a)(i)(aa)). This **levy clearance certificate** is the body corporate's strongest security. The Supreme Court of Appeal reaffirmed it in *Body Corporate of Marsh Rose v Steinmuller* [2023] ZASCA 143, where the body corporate demanded **R312,903.21** before transfer, even against a buyer at a sale in execution.

How it works:

1. The seller's conveyancer asks for **clearance figures**: everything owed up to a date, usually including levies in advance to the end of the month (or further, by agreement), interest, taxed or agreed legal costs and the CSOS levy.
2. The trustees (or agent) issue the figures, valid to a date.
3. On payment, the certificate is signed by **two trustees or the managing agent**, on the authority of a trustee resolution (PMR 10(1)(a)).
4. From the date of transfer the new owner is liable pro rata (STSMA s3(2)). Update the member list, send the new owner the rules (s10(6)) and a levy notice.

Limits: withholding the certificate secures **money owed**; a Pretoria High Court decision held it "cannot be used to enforce rules" (via search summary). There is no statutory basis for a clearance fee; managing agents charge one, at figures reported anywhere from R300–R400 (older source) to "from R1,300" (undated). A self-managed scheme can do this itself, for free.

### 4.11 Tenants: redirecting the rent

When an owner who lets the unit stops paying, CSOS can order **the tenant to pay the rent to the body corporate instead of the landlord** until the arrears are paid (CSOS Act s39(1)(f)). The tenant may not set off anything against it; payment to the body corporate discharges the tenant's obligation under the lease; and the body corporate credits the landlord's levy account. This is the lawful way to reach a landlord's money through the tenant, and it works.

> **Mopanie Gardens: section 7.** Final notice FN-2026-011 expired on Tuesday 24 November 2026 unpaid. At the trustee meeting on Thursday 26 November, resolution **TM-2026-11/3** (3–0) offered Mr Naidoo a written acknowledgement of debt with a payment arrangement, to be signed by **Monday 7 December 2026**: that offer is the internal step CSOS looks for (CSOS Act s40). If it is not signed by then, or an instalment is missed, the chair and the finance trustee are authorised to lodge a CSOS application under s39(1)(e) for the amount owed **as at the date of lodging**, with the statement history, the levy notice, TR-2026-07 and the final notice. The sample case stops at 30 November, so what Mr Naidoo did by 7 December is not recorded; if he did not sign, the application is the next step, and the trustees may also ask for a s39(1)(f) order redirecting Ms Mahlangu's rent, which would need its own resolution. Mr Naidoo keeps his vote: there is no order against him (PMR 20(2)). Meanwhile the scheme keeps posting interest and sending monthly statements. The tenant is not threatened or locked out: "outstanding levy amounts should not affect the tenant" (acting chief ombud, 2024). Given the CSOS administration since 6 November 2026, expect delays.

### 4.12 What you may not do

The pressure to "just do something" is real. These are the things trustees do that make the body corporate the wrongdoer:

1. **Cut off water or electricity without a court order.** TPN (2024) says utilities "cannot be disconnected without a court order". In *The Straight* (2025) the High Court did authorise disconnection of a unit's electricity if the electricity arrears were not paid within ten days, but that was a court order after a judgment, in a scheme that buys bulk power and resells it. Get the order first.
2. **Lock people out or block access.** The Parklands trustees removed a paying tenant's numbers from the gate app over her landlord's arrears; she was confined for more than 24 hours: "We are literally prisoners in our own home" (TimesLIVE, 2024). CSOS will not approve any rule denying access for arrears (PD 2025).
3. **Block an owner from voting merely for arrears.** Only an unpaid court or adjudicator order does that, and never for special or unanimous resolutions (PMR 20(2)). Rules that block votes for arrears alone are "undesirable" and CSOS will not approve them (PD 2025, item 12).
4. **Shame debtors.** The body corporate "cannot publicly shame or disclose the names of those in arrears" (TPN, 2024). Arrears lists go to trustees only; each owner sees their own account. Do not post reminders in the owners' WhatsApp group.
5. **Debit unauthorised amounts.** No fines without a valid rule and due process, no damage recoveries without consent or an order, no legal fees until taxed or agreed (PMR 25(5)).
6. **Charge interest without a resolution, or above the cap**, or beyond in duplum.
7. **Recover CSOS dispute costs from members by rule.** CSOS treats such rules as undesirable (PD 2025).
8. **Refuse the clearance certificate to force compliance with a rule.** It secures money only.
9. **Pick the drastic remedy first.** Sequestration where execution was available cost Charlemagne's its costs (2026).
10. **Treat owners differently.** A collection policy applied to some owners and not others is a fiduciary problem and a CSOS problem.

And the owners' side of the same coin: an owner may not withhold levies in protest. "Withholding levies is unlawful even if an owner believes the trustees have mismanaged funds" (Van Deventer & Van Deventer, 2025). In *an owner v a trustee* the minutes recorded an owner keeping his levies "in a special account" because he did not recognise the trustees; that is still non-payment.

---

## Chapter 5. The reserve fund and the 10-year plan

Every building wears out on a schedule. Paint lasts about a decade, waterproofing a little longer, a gate motor perhaps ten years, a roof twenty. The reserve fund is how a scheme saves for those dates so that the bill does not land on owners all at once as a special levy. Owners know this in their bones: "your levies should have been at a level to take this into account anyways" (a forum member, MyBroadband, 2017). This chapter shows the two rules that set the reserve contribution, works them for Mopanie Gardens, and explains how the plan behind them is made.

### 5.1 Two rules, one floor and one need

Two separate tests decide how much goes into the reserve fund each year:

1. **Regulation 2** sets a statutory **floor**: the minimum annual contribution, based on how big the reserve already is compared with the admin fund.
2. **PMR 22(2)** sets the **plan-based need**: the sum, item by item, of what the 10-year maintenance, repair and replacement plan says must be put aside.

Practitioners read them together: budget the **higher** of the two (money.md §5.1). Regulation 2 is only a floor; the Act still requires a reserve "reasonably sufficient" for future maintenance (STSMA s3(1)(b)).

### 5.2 Regulation 2: the floor

The exact text, in short form. For each financial year being budgeted (except the very first, set at the first general meeting), compare the **reserve fund balance at the end of the previous financial year** with **the total contributions to the admin fund for that previous year**:

- **(a) below 25%:** the budgeted reserve contribution must be at least **15% of the total budgeted contribution to the admin fund** for the new year;
- **(c) more than 25% but less than 100%:** the budgeted reserve contribution must be at least **the amount budgeted to be spent from the admin fund on repairs and maintenance to the common property** in the new year;
- **(b) 100% or more:** **no minimum**.

As an algorithm, with:

- R = reserve balance at the end of last year;
- A = total admin fund contributions for last year;
- B = budgeted admin fund contributions for the new year;
- M = budgeted admin fund spending on repairs and maintenance of the common property for the new year:

1. ratio = R ÷ A;
2. if ratio < 25%, the minimum is 0.15 × B;
3. if 25% < ratio < 100%, the minimum is M;
4. if ratio ≥ 100%, there is no minimum.

**Three traps in the wording.**

- **Exactly 25% is not covered.** Rule (a) says "less than 25 per cent" and rule (c) says "more than 25 per cent". This is a **drafting gap**. The conservative choice is to apply (a), the 15% test, at exactly 25%.
- **The denominator is admin fund contributions**, not all levies. The Intersect guide (2021) uses "total levies collected"; the regulation says admin fund contributions. Use the regulation.
- **25% is a trigger, not a target.** One source in the research describes 25% as a balance the reserve "must be equal to". That misreads the regulation. A calculator site seen in 2026 labels its reserve line "STSMA min 10%", which is also wrong (money.md §3.5).

Note also a quirk of tier (c): a scheme with a moderate reserve may have a *lower* legal floor than one with a tiny reserve, because its floor is tied to its admin repairs budget, not to 15% of the whole admin budget. That is one more reason the plan, not the floor, should drive the number.

There is **no phase-in period** in the regulations: "nothing in the act ... gives any period for achieving the required minimum amounts" (Private Property commentary, via search summary). Auditors have begun to qualify the statements of schemes without a 10-year plan or reserve fund, and non-compliance "could lead banks to refuse home loans" in the scheme (Andrew Schaefer, Trafalgar, 2020).

> **Mopanie Gardens: Regulation 2 for the 2026/27 budget (sample inputs, derived results).**
>
> | Input | Value | Source |
> |---|---|---|
> | R: reserve balance at 28 Feb 2026 | R96,000 | sample |
> | A: admin contributions 2025/26 | R452,000 | sample |
> | B: admin contributions budgeted 2026/27 | R480,000 | Chapter 3 (AGM-2026-04) |
> | M: admin R&M on common property 2026/27 | R57,000 | Chapter 3 budget |
>
> Ratio = R96,000 ÷ R452,000 = **21.2%**, below 25%. Rule (a) applies: minimum reserve contribution = 15% × R480,000 = **R72,000** for the year, R6,000 a month.
>
> What if the balance had been different?
>
> | Reserve balance at 28 Feb 2026 | Ratio | Rule | Minimum for 2026/27 |
> |---|---|---|---|
> | R96,000 | 21.2% | (a) | R72,000 |
> | R113,000 | exactly 25.0% | gap; apply (a) | R72,000 |
> | R150,000 | 33.2% | (c) | R57,000 (= M) |
> | R460,000 | 101.8% | (b) | no minimum |
>
> Because the figures that feed the test (R and A) are only final after year-end, test the budget in January with estimates and confirm the ratio once the books close at 28 February.

### 5.3 The 10-year maintenance, repair and replacement plan (PMR 22)

**What the plan must contain.** "A body corporate or trustees must prepare a written maintenance, repair and replacement plan for the common property" (PMR 22(1)) setting out:

- (a) the **major capital items** expected to need maintenance, repair or replacement **within the next 10 years**;
- (b) their **present condition**;
- (c) **when** each item or component will need work;
- (d) the **estimated cost**;
- (e) the **expected life** of the item after the work is done;
- (f) anything else the body corporate considers relevant.

**Major capital items** are defined broadly: "wiring, lighting and electrical systems, plumbing, drainage and storm-water systems, heating and cooling systems, any lifts, any carpeting and furnishings, roofing, interior and exterior painting and waterproofing, communication and service supply systems, parking facilities, roadways and paved areas, security systems and facilities and any other community and recreational facilities" (PMR 2).

**Approval and reporting.**

- The plan **takes effect only when members approve it in general meeting** (PMR 22(3)). Members may then set conditions for payments out of the reserve fund.
- The trustees must **report to every AGM** "the extent to which the approved maintenance, repair and replacement plan has been implemented" (PMR 22(4)).
- The plan must be **prepared for the AGM** each year (PMR 26(1)(d)). Practitioners agree it should be updated annually: it "must be updated at least annually for the AGM" (Mirfin, 2023).
- Reserve fund payments outside urgent cases need an approved plan (PMR 24(5)(a)). **No approved plan means no lawful non-urgent reserve spending.**

**Who prepares it.** Three routes are used (maintenance-insurance-meetings.md §1.1):

1. **The trustees themselves**, walking the property and "calling suppliers and contractors to obtain prices" (Mirfin; GMA). Feasible for a simple walk-up; get expert help for electrical, structural or lift items.
2. **Consultants or quantity surveyors**, who inspect and produce a life-cycle cost analysis and 10-year forecast for a development fee plus an annual update fee (King Price Community Insurance offers this).
3. **Valuers**, who often do the three-yearly insurance replacement valuation too, so one site visit can serve both (Mirfin).

**What a real plan looks like.** The Fynbos Park Body Corporate in Hermanus (145 units plus 71 garages) published its plan, prepared in February 2018 for ten years from April 2018. It is the best public template (maintenance-insurance-meetings.md §1.1):

- **inputs:** an opening reserve of R2,920,631; 6.75% assumed interest on invested funds; 4.5% building-cost inflation; a R30,000 annual contingency; reserve contributions rising 6.5% a year;
- **projects × years:** each item (fire escape, gutters, gate and motor, roof replacement, waterproofing of windows, structural repairs, garden paving, tar surface, cameras, lift, windows and doors) costed in the year it falls due;
- **a building data register:** for each item, quantity, unit rate, value, next due date, estimated age and "total life once repaired";
- **a cash-flow sheet:** opening balance + levies + interest − spending = closing balance, year by year;
- **a "non-maintenance" list** of items deliberately not funded in the ten years (the lift, replaced in 2015 with a 20-year life; core electrical cabling);
- an honest admission that long-life estimates are "best guess estimates".

**Useful lives.** Hard, sourced figures are scarce in South African public sources. The ones the research found (components.csv) are:

| Component | Life or interval | Source |
|---|---|---|
| Roof | 20 years | Fynbos Park plan |
| Exterior repaint | every 8–10 years | Trafalgar |
| Torch-on waterproofing | 10–15 years | ourpower.co.za, via search summary, **not verified** |
| Tar surface | 7–10 years | Fynbos Park plan |
| Line marking | 4 years | Fynbos Park plan |
| Fire hose boxes | 15 years | Fynbos Park plan |
| Lift | 20 years | Fynbos Park plan |
| Gate motor | replace if over about 10 years old and parts are scarce, or if a repair costs more than about 50–60% of a new one (a rule of thumb, not a design life) | Kandua |

For everything else, enter the life from an inspector's report or the manufacturer, and record where it came from.

**What belongs where.** Routine and small items are **admin fund**: a light bulb, a leaking tap, repairing a faulty gate motor, garden service, pool cleaning, annual roof and gutter maintenance. Big, lumpy, predictable items are **reserve fund**: exterior painting, waterproofing, roof replacement, paving, replacing the gate motor, security upgrades (Property24/Mirfin, 2020; Trafalgar, 2019). The same component can be both: repairing the gate motor is admin; replacing it is reserve.

**Insurers read the plan too.** Trafalgar warned in 2024 that insurers will expect tax-invoice proof of annual roof and waterproofing maintenance and are likely to reject water-ingress claims without it. The annual maintenance lines that sit in the admin budget are evidence for the insurance claim you have not had yet.

### 5.4 PMR 22(2): the per-item formula

"The annual contribution to the reserve fund for the maintenance, repair or replacement of each of the major capital items must be determined according to the following formula: [(estimated cost minus past contribution) divided by expected life]."

For each item:

**annual contribution = (estimated cost − past contribution) ÷ expected life**

where:

- **estimated cost** is the cost to maintain, repair or replace the item;
- **past contribution** is "the funds in the reserve fund ... in respect of the estimated cost", meaning the money already set aside for that item;
- **expected life** is, by the PMR 2 definition, "the estimated number of years before it is expected that the cost ... will be incurred": in the formula, the **years remaining until the work**.

A note on wording: PMR 22(1)(e) also uses "expected life" for how long an item lasts *after* the work. For the formula, use the PMR 2 definition (years until the cost falls due). For next cycle's planning, record the post-work life too.

The required reserve contribution is the sum over all items. Because the formula needs a "past contribution" per item, **the reserve fund is not one number**: it is a set of earmarked amounts, one per plan item, plus any unallocated balance. The AFS must show this too (5.6).

> **Mopanie Gardens: the MRRP 2026–2036 (sample amounts; approved as AGM-2026-05 on 18 June 2026).**
>
> | Major capital item (PMR 2) | Estimated cost | Past contribution (held in reserve, 28 Feb 2026) | Years until cost | Annual contribution |
> |---|---:|---:|---:|---:|
> | Exterior painting and waterproofing | R420,000 | R60,000 | 6 | (420,000 − 60,000) ÷ 6 = **R60,000** |
> | Gate motor, access control and security systems | R36,000 | R12,000 | 3 | (36,000 − 12,000) ÷ 3 = **R8,000** |
> | Roofs, gutters and downpipes | R96,000 | R24,000 | 8 | (96,000 − 24,000) ÷ 8 = **R9,000** |
> | Paving and driveways | R47,000 | R0 | 5 | 47,000 ÷ 5 = **R9,400** |
> | **Total** | **R599,000** | **R96,000** | | **R86,400** |
>
> The past contributions add up to the whole R96,000 reserve, so the fund is fully allocated to plan items, which is what the per-item AFS disclosure needs (5.6). To sense-check an estimate, compare it with the cited unit rates in Chapter 6 (for example R150/m² all-in for exterior painting, Kandua 2026, or R400/m² for torch-on waterproofing, Procompare 2026). The amounts are in today's prices and ignore interest; at the 4.5% building inflation the Fynbos Park plan assumed, the R420,000 painting and waterproofing would cost about **R546,900** in six years (420,000 × 1.045⁶). That is why the plan is updated every year.

### 5.5 Putting the two rules together: the Mopanie decision

For 2026/27 the trustees had:

- the Regulation 2 floor: **R72,000**;
- the plan need: **R86,400**.

The plan need is the higher, so the AGM on 18 June 2026 approved a reserve budget of **R86,400**, R7,200 a month (AGM-2026-04): 18% of the admin levy, and R252, R306 or R378 a month for a 70, 85 or 105 m² section.

It is worth seeing what budgeting only the floor would have cost. R72,000 is R14,400 a year short of the plan. Earmarked in proportion to need, painting and waterproofing would get 60,000 ÷ 86,400 of it, R50,000 a year, so in six years its provision would be R60,000 + 6 × R50,000 = R360,000 against R420,000 at today's prices: a **R60,000** gap. As a special levy by PQ that is R2,100 for a 70 m² section, R2,550 for 85 m² and R3,150 for 105 m². On the full plan figure the provision reaches R60,000 + 6 × R60,000 = R420,000 exactly. Even then, building inflation will open a gap (about R546,900 against R420,000 at 4.5% a year) unless the plan's costs are re-estimated each year. The trustees' report should tell owners this, so they can choose in good time: raise the reserve levy, accept a special levy later, borrow by special resolution, or defer the work and accept the risk to the walls and the insurance.

This is the core of the job. "It basically boils down to that you must have x cash available for maintenance and if you don't you must pay y levy" (a forum member, MyBroadband, 2017). The plan turns that from a shock into a decision.

### 5.6 Reporting the reserve

Three reports keep the reserve honest:

1. **At every AGM, the plan implementation report** (PMR 22(4)): what the plan said would be done this year, what was done, what it cost, what was deferred and why.
2. **In the AFS, the reserve analysis** (PMR 26(1)(c)(iv)): "the reserve fund, showing the amount available for each major capital item as a percentage of the accrued estimated cost, and the rand value of any shortfall". The rules do not define "accrued estimated cost". One reasonable reading, to agree with your auditor, is straight-line: the share of the item's cost that should have been saved by now, given how far through its life it is.
3. **To members, as soon as possible, any urgent reserve spending** (PMR 24(5)(b)), with the reason.

> **Mopanie Gardens: the reserve analysis at 28 February 2026 [straight-line reading; cycle lengths are model assumptions, the other figures are the sample MRRP].**
>
> | Item | Cost | Assumed cycle; years elapsed | Accrued cost | Available | % funded | Shortfall |
> |---|---:|---|---:|---:|---:|---:|
> | Exterior painting and waterproofing | R420,000 | 10 years (Trafalgar 8–10); 4 elapsed | R168,000 | R60,000 | 35.7% | R108,000 |
> | Gate motor, access and security | R36,000 | 10 years; 7 elapsed | R25,200 | R12,000 | 47.6% | R13,200 |
> | Roofs, gutters and downpipes | R96,000 | 20 years (Fynbos Park roof); 12 elapsed | R57,600 | R24,000 | 41.7% | R33,600 |
> | Paving and driveways | R47,000 | 10 years; 5 elapsed | R23,500 | R0 | 0% | R23,500 |
> | **Total** | R599,000 | | **R274,300** | **R96,000** | **35.0%** | **R178,300** |
>
> A sobering table, and exactly what the rule is meant to make owners see: a reserve that passes the legal floor can still hold only about a third of what the items have "used up". Agree the method with the auditor (Jacaranda Audit Inc.) before it goes into the AFS.

### 5.7 Using and protecting the reserve

- **Spend only on the approved plan, or on urgent work.** Urgent means a court or adjudicator order, immediate safety or preventing significant loss, an unforeseeable repair, or getting adequate insurance (PMR 24(5)(b)). Pass the resolution, spend no more than needed, report to members.
- **Insurance payouts for damage to property the body corporate maintains go into the reserve** (PMR 24(3)(b)), and the repair is then paid from it. This keeps the claim and the repair in one place.
- **Invest it securely** with a financial institution, by trustee resolution (PMR 21(3)(d)). Interest stays in the reserve (PMR 24(3)(c)). It is taxable above the R50,000 exemption for non-levy income; for a small scheme that is unlikely (R500,000 at 8% is R40,000 a year), but a return must still be filed (Chapter 10).
- **Keep it in its own account in the body corporate's name.** The CSTM and West Rand collapses took reserve funds with them (stories.md, Story 3).
- **Use the plan to answer buyers.** Buyers, their agents and bond originators increasingly ask about the reserve (Trafalgar, 2020). Some buyers' advice is to get "a written exemption from the BC for special levies for a minimum of 18 months" (a forum member, MyBroadband, 2011). A scheme with a funded plan has nothing to hide.

---

## Chapter 6. Maintenance and repairs

### 6.1 Who is responsible for what

The basic split is simple; the edges are not.

- **The owner maintains the section.** An owner must "repair and maintain his or her section in a state of good repair" (STSMA s13(1)(c)). GMA's summary: "Everything on the inside of your unit, is your responsibility."
- **The body corporate maintains the common property**, including plant, machinery, fixtures and fittings, and "the pipes, wires, cables and ducts" serving more than one section (STSMA s3(1)(l), (q), (r)). Roofs, outer walls, driveways, passages, shared gardens, gate motors, fencing energisers and pool pumps are all the body corporate's. It "cannot transfer responsibility" for common property maintenance to individual owners (Schaefer, Trafalgar, 2019).
- **Exclusive use areas** are kept "clean and neat" by the holder (s13(1)(c)), but the statutory duty to maintain them stays with the body corporate, which may recover the costs from the holder (GMA; Clyde & Co).
- **The geyser is special.** The water-heating installation is common property and insured by the body corporate, but **the member must maintain, repair and, when necessary, replace** the one serving their section or EUA; a shared installation is split pro rata (PMR 31(1)). A geyser in the roof space that serves one section is still that owner's.

**Owners must give access.** An owner must let a person authorised in writing by the body corporate into the section or EUA, on notice (or without notice in an emergency), to inspect, to maintain pipes, wires, cables and ducts, or to check compliance with the rules (s13(1)(a)).

**The grey areas, and how sources resolve them** (maintenance-insurance-meetings.md §1.2; components.csv):

| Item | Usual position | Note |
|---|---|---|
| Pipes | Owner: cold-water pipes within the median of the wall and all hot-water pipes in the unit. Body corporate: utility pipes (supply, sewerage) up to the median line | GMA. "the boundary of common vs non-common property is sometimes very vague" (a forum member, MyBroadband, 2022) |
| Ducts through a unit | Body corporate maintains; owner must give access | s3(1)(r), s13(1)(a) |
| Windows and doors in boundary walls | "usually split equally"; internal doors, windows and latches are the owner's | GMA, but GMA also lists external doors and windows as body corporate duties: **varies by scheme rules** |
| Roof leak into a unit | Body corporate fixes the roof; owner reports internal damage at once | GMA |
| Balcony leaking into the unit below | **Depends on the scheme's own rules** and plans | *one owner v another*: the scheme rule made the balcony the owner's |
| Garage doors | Body corporate if garages are common property or EUAs; owner if garages are utility sections | Fynbos Park |
| Solar on the common-property roof | Needs EUA rights (special resolution) or a body-corporate-led installation | Clyde & Co, 2023 |

The lesson: **read your own scheme's rules first.** In *one owner v another* (CSOS 8183/KZN/23) the scheme's conduct rule 9.5.2 said "The balcony forms part of the section and therefore is the responsibility of the owner to repair and maintain. This includes the waterproofing of the balcony and drainage outlets", and that sentence decided the case.

### 6.2 The step-in right: when an owner will not fix their section

If an owner fails to do work ordered by an authority, or to keep their section in good repair, and the failure **threatens the stability of the building or safety, or materially prejudices the body corporate or other owners**, "the body corporate must remedy the member's failure and recover the reasonable cost of doing so" after a written demand; in an emergency, no demand is needed (PMR 31(2)).

Note "must". Where a neglected section damages a neighbour or the common property, the trustees are not mere bystanders.

### 6.3 The Bay Ridge lesson: a dated route from notice to repair to recovery

The real story (stories.md, Story 1). Bay Ridge in Ballito has at least 35 sections, trustees and a managing agent. Water got into unit 31 from above. On **21 January 2021** the owners of four units agreed to a leak-detection survey; Detecta Leak CC used thermal imaging, moisture readings and a 24-hour dye-and-flood test and found the source: the balcony and drainage outlet of **unit 34**, directly above. It recommended stripping and waterproofing the balconies and replacing unit 34's drain. The scheme's rule already made balconies the owner's responsibility. The managing agent told the owner to repair. **Nothing happened for over two years.** On 11 October 2023 the owner of unit 31 applied to CSOS herself; the body corporate was not even a party. She sold in November 2023 with **R70,000 held back** from her proceeds until the work was done. On **28 February 2024** CSOS ordered unit 34's owner to repair his balcony and unit 31's damage "to the reasonable satisfaction of the trustees of Bay Ridge Body Corporate" by 30 April 2024. The order noted it was "uncertain from the facts herein if a claim was lodged with the insurance".

The trustees had the rule, the evidence and the authority. What they lacked was a **process**. Here is the one to follow:

1. **Log** the report the day it comes in: date, unit, what, photos. "It helps to get photos and monitor every step in the process" (a forum member, MyBroadband, 2022).
2. **Contain**: if water is running, arrange access to stop it (s13(1)(a)); emergencies need no notice.
3. **Find the cause.** Get a leak-detection or plumber's report naming the source. Decide, by trustee resolution, whose responsibility it is, citing the rule.
4. **Check insurance.** Is this a sudden, insured event (resultant water damage) or gradual wear (usually excluded)? If insured, open a claim now (Chapter 7). If not, it is a maintenance matter.
5. **Written demand** to the responsible owner under PMR 31(2) and the rule, with the report attached, the work required, and a **deadline** (say 30 days, or less if damage is spreading).
6. **Follow up on the deadline.** If the work is not done and the PMR 31(2) test is met, the body corporate **must** step in: get quotes, do the work, and recover the reasonable cost.
7. **Recover.** Because PMR 25(5) forbids debiting a member's account with anything other than a levy or charge without consent or an order, ask the owner to agree to the debit in writing; if they refuse, apply to CSOS for an order to repair or to pay (s39(6)(b)(i), s39(1)(e)) or sue.
8. **Sign off** the repair with photos and a contractor's guarantee.
9. **Close** the file and report it at the next trustee meeting.

With that process, Bay Ridge's 37 months could have been about three.

### 6.4 Quotes, approvals and spending limits

**Quotes.** No South African statute or rule requires "three quotes". It is practice, and good practice: "the body corporate should request quotes from a number of relevant contractors" (Laubscher, Mirfin, 2021). Write a **scope of work** first and send the same scope to each contractor; without it, quotes cannot be compared.

**Approvals.** The work must be authorised:

- **admin fund work:** in the approved budget, approved by trustee resolution or within a written delegation with a rand cap (PMR 21(3)(g));
- **reserve fund work:** an item in the approved plan and a trustee resolution, or an urgent-spend resolution with a report to members (PMR 24(5));
- **conflicted trustees** recuse themselves (PMR 14(3)).

There is no statutory rand limit on what trustees may spend; spending limits come from the budget, the plan, the AGM's directions under s7(1) and any conditions members set on reserve withdrawals (PMR 22(3)).

**Improvements are not repairs.** Repairing or replacing what exists is maintenance. Adding something new, or making something better than it was, is an **improvement** (PMR 29):

- an improvement that is **not reasonably necessary** needs a **unanimous resolution** (PMR 29(1));
- a **reasonably necessary** improvement may go ahead only after **at least 30 days' written notice** to all members with the estimated cost, how it will be paid for (including any special levy or loan) and a motivation with drawings; if **any member asks in writing for a general meeting** during the notice period, it needs a **special resolution** (PMR 29(2));
- separate **meters** for each section, if members resolve so (PMR 29(3));
- **prepaid meters** on the common property need a **special resolution** with at least **60 days' notice** to members **and occupiers**, including all costs and the estimated effect over three years (PMR 29(4)), and must not infringe occupiers' right of access to basic services (PMR 29(5)).

Older articles that speak of "luxury" and "non-luxury" improvements reflect the old Sectional Titles Act regime; use PMR 29.

### 6.5 Contractors and COIDA

When the body corporate hires a contractor for construction work, it is the **"client"** under the Occupational Health and Safety Act's Construction Regulations, and must "Ensure that every principal contractor is registered and in good standing with the compensation fund" (COIDA). If trustees appoint an unregistered contractor and a worker is hurt, "the body corporate will be deemed to be the employer and held responsible" (Les Reynard, The Herald, 2013). Under COIDA, if a contractor defaults, its employees are deemed employees of the party that hired it, which must pay the assessments, with a recovery right under s89(2) (Cliffe Dekker Hofmeyr, 2015, via search summary). A written **mandatary agreement** under OHS Act s37(2) can shift liability for the contractor's safety offences, but sources disagree on how far it protects; one calls it not a "get-out-of-jail-free card". Take advice for large jobs.

**A contractor checklist** before you appoint (maintenance-insurance-meetings.md §1.3):

- COIDA letter of good standing;
- public liability cover (public tenders often ask for R1 million; that is a public-sector norm, not body corporate law);
- trade registration where relevant: a registered plumber for geysers (who issues a plumbing **Certificate of Compliance**), an electrician who issues an electrical CoC;
- a written quote against your scope, and a written order or contract (PMR 9(d) requires agents and employees to be appointed by signed written contract; do the same for contractors);
- an s37(2) agreement for construction work;
- for solar: municipal registration of any grid-tied system, without which a claim may be repudiated (Clyde & Co, 2023).

No source makes CIDB grading mandatory for private body corporate work.

### 6.6 The work order

A **work order** is the record of one job from report to payment. Every one should carry a **responsibility** field (body corporate, owner, shared or disputed) and the rule relied on. The lifecycle (synthesised in maintenance-insurance-meetings.md §1.3):

1. **Report**, with photos.
2. **Triage**: whose responsibility; insured event or not. If insured, it becomes a claim.
3. **Scope of work.**
4. **Quotes**, typically three.
5. **Contractor compliance check.**
6. **Trustee approval** within the mandate; conflicted trustees recuse.
7. **Order**: written instruction or contract.
8. **Work.**
9. **Snag list and sign-off** with photos.
10. **Certificates and guarantees** filed: CoC, waterproofing guarantee.
11. **Invoice paid** from the admin or reserve fund, tagged to the budget line or plan item.
12. **Asset register updated** with the new next-due date.

Steps 2, 5, 10 and 12 are the ones insurers and CSOS adjudicators ask about later.

### 6.7 Typical costs, as anchors

Published prices come from price-comparison and contractor sites, not independent studies. Use them to sanity-check quotes, not as benchmarks:

| Job | Published figure | Source |
|---|---|---|
| Painting, all-in | R100–R250/m², average R150 | Kandua, 2026 |
| Exterior painting, labour only | R40–R80/m² | Procompare, via search summary |
| Torch-on waterproofing | R300–R500/m², average R400 | Procompare, 2026 |
| Gate motor repair | about R500 to R4,500+, average R1,800; battery R450–R900; call-out R500–R850 | Kandua |
| Sliding gate motor, new | R10,000–R14,000 installed (Pretoria installer, Centurion D5 Evo) | search summary, not verified |
| Geyser CoC inspection | about R850–R1,500 | Kwikot |

For Mopanie Gardens, the MRRP's exterior painting and waterproofing item (R420,000 at today's prices) is close to a year's admin levies (R480,000). That is why the plan, the reserve and the special-levy decision are one conversation.

> **A shower leak (an illustration in a scheme like Mopanie; not part of the Mopanie sample case).** The tenant of a ground-floor section reports brown stains spreading on the bathroom ceiling, below an upstairs section. The maintenance trustee logs it with photos the same day and arranges access to the upstairs section on reasonable notice under s13(1)(a). Three days later a plumber's report finds a failed shower-trap seal upstairs: inside the section, gradual, the owner's responsibility under s13(1)(c), and almost certainly not a sudden insured event. By written resolution the trustees record that the upstairs owner is responsible and send a written demand under s13(1)(c) and PMR 31(2), attaching the report, requiring the seal fixed within 14 days and the ceiling below repaired within 30, and stating that otherwise the body corporate will do the work and seek recovery. The owner has the seal replaced within the 14 days and books a ceiling contractor. The file stays open until the trustees sign off the downstairs ceiling with photos. Contrast the burst geyser in Chapter 7: sudden, insured, and run as a claim.

---

## Chapter 7. Insurance and claims

### 7.1 What the body corporate must insure

The body corporate must insure the buildings "to the replacement value thereof against fire and such other risks as may be prescribed" (STSMA s3(1)(h)), and pay the premiums (s3(1)(k)). The policy **must cover** (PMR 23(1)(a)):

- the **Regulation 3 risks**: lightning, explosion and smoke; riot, civil commotion, strikes and similar; storm, tempest, windstorm, hail and flood; earthquake and subsidence; **water escape**, including bursting or overflowing tanks, apparatus or pipes; impact by aircraft and vehicles; housebreaking. (Reg 3 says "may", but PMR 23(1)(a)(i) says the policy "must provide cover against" them, so treat them as compulsory.)
- any further risks the **members resolve** to cover;
- any risks that first bondholders over at least **25% of the primary sections** require in writing.

The policy must also (PMR 23(1)(b) to (e)):

- state a **replacement value for each unit and each EUA**, excluding the land; a member may require their unit's value to be **increased** (to cover their own improvements) and pays the extra premium (PMR 23(2)(a));
- restrict any **average clause** (the under-insurance penalty) to individual units and EUAs, never the buildings as a whole;
- remain enforceable by each bondholder unless the insurer gives **30 days' notice** of termination;
- may include **excesses**.

**Replacement value** means what it would cost to rebuild, not what the units would sell for. Land is excluded because it does not burn.

**Public liability** cover is mandatory, for injury, death, illness or property damage connected with the common property, at an amount set by the general meeting but **not less than R10 million** per claim and per period (PMR 23(6)). No higher prescribed amount was found.

**Fidelity** cover is mandatory (PMR 23(7)), against loss of the body corporate's money through fraud or dishonesty by a trustee, managing agent, employee or other agent. The minimum is set by CSOS Regs reg 15(3): **the scheme's investments and reserves at the end of its last financial year, plus 25% of its operational budget for the current year**. The policy must pay within a reasonable time after reasonable proof of loss and must **not** require criminal or civil proceedings to finish first. A managing agent with its own fidelity cover meeting the same minimum, noting the scheme's interest and with 30 days' cancellation notice, may be accepted instead (reg 15(5)). One commentator warns that if signing authority is delegated to the agent, the scheme's own fidelity policy may not respond (Property24, via search summary).

**Optional extras**, by special resolution for additional insurable interests (PMR 23(8)) or as policy add-ons: **trustees' liability** (Santam advertised up to R10 million, 2022), loss of rent, leak location, generator hire, excess waivers (Trafalgar's "Trafex" with Hollard).

**What owners insure themselves.** Contents and personal belongings are not covered by the sectional title policy and need the owner's own household policy (Trafalgar FAQ). An owner may also insure risks the body corporate's policy does not cover (STSMA s14). Owners' improvements are covered by raising the unit's replacement value.

**Owners' and bondholders' rights.** On written request, the body corporate must produce the policy and the last premium receipt (s3(1)(s)), and must record a bondholder's cession of a member's interest in insurance proceeds (PMR 23(5)).

### 7.2 Valuation and the AGM schedule

- A **replacement valuation** of everything the body corporate must insure, **at least every three years**, presented to the AGM (PMR 23(3)).
- For **every AGM**, a **schedule** estimating the replacement value of (a) the buildings and all improvements to the common property and (b) each unit, excluding land, with the unit values **adding up to** the total in (a) (PMR 23(4)).
- The AGM **approves the schedule** and **decides the extent of cover** for public liability, fidelity and extras (PMR 17(6)(j)(ii) and (iii)).

Between valuations, index the value for building costs. Broker Addsure's worked example: a R40 million valuation in January 2024, indexed by building-cost increases of 10.3% and then 3.4%, gives **R45,620,080**.

> **Mopanie Gardens.** The last replacement valuation was done in March 2024 (sample), so the next is due by March 2027; at the November trustee meeting the trustees resolved to get quotes for it (TM-2026-11/5). The sample case does not state the total replacement value; this course takes **R40 million** [model], borrowing the scale of Addsure's example. Split by PQ [model], the 2026 AGM schedule (approved as AGM-2026-06) would show each 70 m² section at R1.4 million, each 85 m² section at R1.7 million and each 105 m² section at R2.1 million: 8 × 1.4 + 12 × 1.7 + 4 × 2.1 = R40 million. A real schedule would separate common property improvements and might weight sections by construction rather than PQ; the rule only requires that the unit values add up to the total. Public liability was set at the R10 million minimum. Fidelity minimum under reg 15(3): R96,000 reserves at 28 February 2026 + 25% × R483,600 operational budget (R120,900) = **R216,900**; the AGM approved cover of **R250,000**, which passes and leaves headroom as the reserve grows. Check it again before renewal: by 30 November 2026 the reserve account already held R165,480.

### 7.3 Premiums

The historical rate was about **0.05%** of the value insured a year; 2024 renewal quotes ranged "from 0,065% of the insured value right up to 1%", worst in extreme-weather areas (Schaefer, Trafalgar, Property Wheel, 2024). Causes cited: storms and floods in the Western Cape and KwaZulu-Natal, power surges during load shedding, dearer reinsurance and, historically, geysers. The ideal **loss ratio** (claims paid ÷ premium) is 35%–55%. Some insurers have cancelled cover on 30 days' notice after adverse risk assessments caused by poor maintenance.

> **Mopanie Gardens.** The 2026/27 budget carries **R120,000** for the premium (buildings, public liability and fidelity together). On the [model] R40 million that is 0.3%, inside the 2024 quoted range. For contrast, 0.05% would be R20,000 a year and 0.065% R26,000; at 1% it would be R400,000, most of a year's admin levies (R480,000). This is why a clean claims history and proof of maintenance matter.

Insurers asking for a quote want: the SS number, any refused or cancelled cover, liability incidents in three years, construction and roof type, security, unit and common property values, extras (gates, CCTV, generator) with ages, geyser types and numbers, annual levies, the current schedule and **"five years detailed claims history"** (MiWay quote form). Keep a **claims register**.

### 7.4 The broker

Most schemes buy through a broker, paid by the insurer out of the premium. Trafalgar's FAQ says commission on buildings cover is legislated at up to 20% and that 20% is the sectional title market rate. Whether commission must be disclosed at the AGM was **not confirmed** in the research; disclose it anyway, especially if the broker is a trustee or linked to the managing agent. Insurance disputes go to the **National Financial Ombud Scheme** (which absorbed the Ombudsman for Short-Term Insurance from 1 March 2024), **not** to CSOS: in *an owner v Kalbarri BC* CSOS held it "has no jurisdiction" over an insurer's rejection.

### 7.5 Who pays the excess

The **excess** is the first part of each claim, which the insured pays. The rules:

- The **member** pays "any excess amount that relates to damage to any part of the buildings that member is obliged to repair and maintain", and must give the body corporate the insurer's written proof of payment **within 7 days** of a written request (PMR 23(2)(b)).
- The **body corporate** pays the excess on damage to **common property** (a tree falling on the gate, for example).

Read with PMR 31(1) (the owner maintains the geyser), this puts the excess for a burst geyser on the owner whose geyser it is.

**The resultant-damage question [UNCERTAIN].** When an upstairs geyser floods the unit below, who pays the excess on the downstairs damage? One owner asked "How can one justifying paying two excesses for a burst geyser?" (a reviewer, Hellopeter, 2022). Practice often treats one event as one claim with one excess, charged to the owner whose geyser burst. But the rule ties the excess to damage to parts the *member* must maintain, and the downstairs ceiling is part of the downstairs section, so a literal reading could put an excess on each owner; some policies also treat each unit as a separate claim. **No CSOS order on a geyser excess was found.** Until one is, read the policy wording, decide by trustee resolution, apply it the same way every time, and show the owner the rule. Some schemes adopt a rule or special resolution saying who pays.

Excess levels vary by policy and scheme: forum reports include R1,500 using the insurer's plumber or R3,000 using your own, and R5,000 in a 200-unit complex (MyBroadband, 2018). Insurers are raising excesses as reinsurance tightens (Property Wheel, 2024).

### 7.6 The geyser claim, step by step

Geysers have historically been the most common sectional title claim (Santam named "Geyser-related issues" and storm damage as its top two in 2021). Owners start claims **through the body corporate**; "Owners should never claim directly from insurers", and the claim "must be signed off by a trustee or the managing agent" (Santam, 2022). The steps (claims-process.csv):

1. **Make safe.** Switch off the geyser isolator at the distribution board and close the water supply. Take photos before anything is removed.
2. **Notify the body corporate** the same day: date, time, unit, what happened, units affected below. A tenant goes through the owner.
3. **A trustee checks the policy**: is the geyser covered, is there a cap, what is the excess, are there preferred suppliers? Some schemes exclude geysers. No South African reporting deadline was found: the policy wording governs.
4. **Lodge the claim** through the broker: insured, policy, broker and claim number, date and time, address, description, estimated value, and yes/no on burst, floors, ceilings, cupboards, warranty, recent installation (AIG claim form).
5. **Plumber attends**, the insurer's or the scheme's, and reports on the cause. Using the insurer's preferred supplier may reduce or remove the excess.
6. **Assessment.** The assessor checks first "whether your geyser installation complies with SANS 10254" and whether there is a valid plumbing **Certificate of Compliance** (Kwikot). Non-compliance, wear and tear, and poor maintenance are common grounds for rejection.
7. **Quotes for resultant damage** to ceilings, floors and cupboards, in this and any affected unit.
8. **Insurer approves** and confirms the excess. Where an **acceptance of loss (AOL)** form is sent, **sign and return it with the invoices**: *Kalbarri* failed because "the signed AOL and repairs invoices were not forthcoming".
9. **New geyser installed to SANS 10254** with a new CoC: drip tray with overflow piped outside, pressure-and-temperature relief valve piped outside, vacuum breakers on hot and cold lines, isolation valve and pressure control valve. File the CoC against the unit; the next claim will ask for it.
10. **Resultant damage repaired** and signed off with photos and invoices.
11. **Excess charged** to the responsible owner, with a written request for proof of payment within 7 days (PMR 23(2)(b)).
12. **Payout** through the body corporate's books: the insurer pays the contractor or the body corporate; for damage to property the body corporate maintains, proceeds go into the **reserve fund** (PMR 24(3)(b)).
13. **Recovery from a negligent third party**, if any (insurer subrogation; no South African source found on practice).
14. **Update the claims register**: date, unit, peril, amount, excess, payer; report at the AGM.

Claims rise in winter: insurers report increases of around 23% to 30% or more (search summaries, unverified).

> **Mopanie Gardens: the geyser in section 14.** At about 06:40 on Thursday 12 November 2026 the geyser in the roof space serving section 14 (Ms R. Botha, first floor) burst, and water came through the ceiling of section 9 below (Mr J. Molefe). The geyser serves only section 14, so Ms Botha must maintain it (PMR 31(1)); the ceiling of section 9 is inside his section (s13(1)(c)); the body corporate's building policy insures both.
>
> | Date | Step | Who and what |
> |---|---|---|
> | Thu 12 Nov | Make safe; notify; check the policy; lodge | Ms Botha switched off the isolator and water and took photos, then reported to Anele Dube (maintenance trustee), who opened incident INC-2026-031, checked the schedule (geysers covered; one excess of **R2,000 per geyser event**, covering the geyser and the resultant damage) and lodged through Lynnwood Insurance Brokers (claim LB-26-4471, estimate R18,000) |
> | Fri 13 Nov | Plumber; new geyser | Bulwer Plumbing (the insurer's preferred supplier) found a burst inner tank, no neglect, and fitted a new geyser to SANS 10254 with a new CoC (invoice R11,800) |
> | Mon 16 Nov | Quote for resultant damage | Moot Ceilings, R6,400 for section 9's ceiling |
> | Tue 17 Nov | Assessment | The assessor was shown the old installation's CoC (2019) from section 14's component record |
> | Wed 25 Nov | Approval | R18,200 − R2,000 excess = **R16,200**, on receipt of the signed AOL and invoices |
> | Thu 26 Nov | Trustee meeting | TM-2026-11/2 (3–0): Lerato Mokoena and Anele Dube authorised to sign the AOL, which they did (a document binds the body corporate only if two trustees sign on a resolution, PMR 10(1)(b)); excess request ER-2026-031 sent to Ms Botha, proof within 7 days (by 3 Dec): pay R2,000 to the admin account with reference "MG14-EXCESS", or consent in writing to a debit on her levy account (without consent the body corporate may not debit it, PMR 25(5)) |
> | Fri 27 Nov | Plumber paid | R11,800 from the admin account, to a claim control account, not the plumbing budget line |
> | Thu 3 Dec | Ceiling repair booked | Mr Molefe to sign off with photos; then R6,400 paid and the R16,200 settlement expected |
>
> When everything settles, the claim control account nets to nil: 11,800 + 6,400 = 18,200 = 16,200 + 2,000. One fund question remains: because the damaged parts are owner-maintained, the proceeds are treated as settling in the **admin** fund, not the reserve fund under PMR 24(3)(b) [confirm with the auditor]. The claims register records both sections, the peril, gross R18,200, excess R2,000 and the payer, for the AGM and for the next insurer's five-year claims history.

### 7.7 Other perils

- **Storm and flood:** a top claim; insurers increasingly want proof of roof and waterproofing maintenance first.
- **Power surge and lightning:** load-shedding-era claims rose sharply (Old Mutual and Dial Direct reported 80%–93% increases in rolling-blackout claims, Daily Maverick, 2023); some insurers now require surge protection or charge higher surge excesses.
- **Solar:** theft of panels is a tracked claim trend; an unregistered grid-tied system can void a claim.
- **Subsidence:** a compulsory Reg 3 risk, but no South African source on sectional title subsidence claims was found. Check the wording and note whether it is covered.

---

## Chapter 8. Meetings

### 8.1 The kinds of resolution

| Resolution | What it takes | Used for (examples) |
|---|---|---|
| **Ordinary** | A majority of votes **in value** of members present and voting (PMR 20(1)) | Budgets, AFS, auditor, trustee election and removal, insurance schedule |
| **Special** | At a meeting: at least **75% in value and in number** of the votes of members **represented**. In writing: members holding at least **75% in value and in number of all** votes (STSMA s1) | Conduct rule changes, borrowing, cancelling an EUA, extra insurance, prepaid meters, a disputed necessary improvement, cancelling an agent mid-term |
| **Unanimous** | At a meeting where at least **80% in value and in number** of all votes are present or represented, every vote cast is in favour; or in writing by **all** members (STSMA s1) | Management rule changes, lending scheme money, unnecessary improvements, creating registered EUAs |

**Value and number.** A vote "in value" is the member's total PQ; "in number" is one vote per member (s6(6), (7)). An owner of three units has three units' worth of value but one vote in number.

**Special resolutions passed by a minority of the whole.** If a special resolution passes with **less than 50%** of the total value of all votes, it may not be acted on for **one week** (unless the trustees resolve that safety or significant loss requires it), and within **7 days** members holding **25%** in value may demand an SGM to reconsider it (PMR 20(9), (10)).

**Unfair unanimous resolutions** take effect against a member they unfairly affect only if that member consents in writing within **7 days** (s6(8)). A body corporate or owner who cannot get a special or unanimous resolution may ask CSOS for relief (s6(9)).

### 8.2 Notice

- **Every general meeting:** at least **14 days'** written notice of place, date and hour to all members, registered bondholders, holders of development rights and the managing agent (PMR 15(1)), with an **agenda**, a **copy or comprehensive summary** of every document to be considered, and a **proxy form** (Form C) (PMR 15(3)). The agenda must state the business and, for special or unanimous resolutions, **the proposed wording** (PMR 17(7)).
- **Special or unanimous resolutions:** at least **30 days'** notice specifying the resolution (s6(2)). **[CONFLICT]** PD 2025 clause 4.14 says 30 *business* days. Use the longer period: about six weeks.
- **How delivered:** for special and unanimous resolutions, by hand or prepaid registered post, with fax or email **in addition** (s6(3), (4)). **[CONFLICT]** PMR 4(5) lets a member choose an email service address; commentators read that as permitting email. Safe practice: get each member's **written election** of an email address and keep it on file.
- **Urgent meetings:** 7 days, if the trustees resolve with reasons that it is urgent; not for PMR 29(2) or (4) meetings (PMR 15(7)).
- **Where:** in the local municipal area unless members resolve otherwise by special resolution (PMR 15(4)). Remote attendance is allowed if accessible, two-way and identifiable (PMR 17(10), (11)).
- **Defective notice** does not invalidate a vote if a reasonable attempt was made (PMR 15(8)).

### 8.3 The AGM agenda (PMR 17(6))

The AGM must be held **within four months** of year-end (PMR 17(1)). For a 28 February year-end the calendar data uses 30 June; a strict count from 28 February gives 28 June, so aim earlier. The order of business is prescribed:

(a) proxies and voting cards · (b) quorum · (c) chair · (d) proof of notice · (e) approve the agenda · (f) minutes of the previous general meeting · (g) unfinished business · (h) requisitioned business · (i) first-meeting business (new schemes) · (j) **AGM business**: (i) trustees' report; (ii) approve the insurance replacement value schedule; (iii) decide public liability, fidelity and other cover; (iv) approve admin and reserve fund budgets; (v) consider the AFS; (vi) appoint the auditor; (vii) fix the number of trustees; (viii) elect trustees · (k) report on rule amendments lodged with CSOS and table consolidated rules · (l) new business · (m) directions or restrictions on the trustees under s7(1) · (n) close.

Add, by PMR 22(3) and (4), **approval of the 10-year plan and the report on its implementation**. If an item is not approved, minute the reasons, revise and resubmit to another general meeting (PMR 17(8)).

**Skipping the AGM** is possible only if **all** members, before or within one month after year-end, waive it in writing **and** consent in writing to motions covering all AGM business (PMR 17(2)). Rarely achievable.

### 8.4 Quorum

For any scheme with four or more primary sections and members, the quorum is members holding **one-third of the total votes in value**, present in person or by proxy, with **at least two persons** present; developer votes and units owned by the body corporate do not count (PMR 19(2), (3)).

If there is **no quorum within 30 minutes**, the meeting stands adjourned to **the same day of the next week, same place and time**. If there is still no quorum 30 minutes after the adjourned meeting starts, **those present in person or by proxy form the quorum** (PMR 19(4)).

Keep a **signed attendance register** with each person's unit, PQ and capacity. In *an owner v a trustee* (CSOS 5370/KZN/22) an owner said a meeting adjourned for "no quorum" had in fact had 57%; he lost because there was no register.

> **Mopanie Gardens: the AGM of Thursday 18 June 2026.** The date is from the sample case; the notice date, time and attendance below are [model]. Notice went out on Friday 15 May 2026 for 18:30 at the complex, with remote attendance by video. The agenda included no special resolutions, so 14 days would have sufficed; the trustees gave 34 days anyway. Quorum needed: one-third of the total votes in value (PQs total 1.0000), so at least 0.3334. Present in person: five 85 m² owners (5 × 0.0425 = 0.2125), two 70 m² owners (0.0700) and one 105 m² owner (0.0525); by proxy, one more 85 m² owner (0.0425) and one more 105 m² owner (0.0525); total **0.4300 (43.0%)**, ten members. Quorate. Had only, say, 0.2950 arrived, the meeting would have stood adjourned to Thursday 25 June 2026 at 18:30, still inside the four-month window, where those present would form the quorum. The meeting passed AGM-2026-04 (budgets), AGM-2026-05 (the MRRP) and AGM-2026-06 (insurance schedule and cover), and fixed and elected the three trustees.

### 8.5 Proxies and who may vote

- A member may vote in person or by **proxy** (s6(5)). The appointment and acceptance must be substantially in **Form C** and delivered **48 hours before** the meeting or handed to the chair at the start (PMR 20(5)).
- A proxy need not be a member, but **must not be the managing agent or an employee of the agent or the body corporate** (PMR 20(6)). In a self-managed scheme with a paid bookkeeper who may count as a "managing agent" (Regs reg 1), do not let the bookkeeper hold proxies.
- **No one may hold proxies for more than two members** (s6(5)). Proxy forms that default to "the chairperson of the meeting or his/her nominee" (Kolbé, Daily Maverick, 2025) invite breaches of this limit.
- Joint owners vote through one person (PMR 20(7)).
- A member **loses the vote on ordinary resolutions only** if they have not paid after a court or adjudicator order, or persist in breaching a conduct rule after such an order (PMR 20(2)). Arrears alone never remove the vote.
- The chair must announce every result with the votes for and against, and minute it (PMR 20(8)).

### 8.6 Written resolutions of members

- **Special resolution in writing:** 75% in value and in number of **all** votes (s1).
- **Unanimous resolution in writing:** all members (s1).
- **Instead of an SGM:** all members waive the meeting and consent to the resolution in writing (PMR 17(9)).

### 8.7 Special general meetings

Any general meeting other than the AGM is an **SGM** (PMR 17(3)). The trustees may call one at any time, and **must** if members holding **25% of total quotas**, or bondholders over 25% of primary sections, ask in writing. If the trustees do not call it within **14 days**, the requesters may call it themselves, and their motions go on the agenda **without amendment** (PMR 17(4), (5)). A managing agent "refusing to announce" an owners' SGM (a forum member, MyBroadband, 2024) is simply wrong.

### 8.8 Trustee meetings and minutes

Trustee meetings are covered in Chapter 2: 7 days' notice, quorum of 50% but at least two, one vote each, the chair's casting vote, round robins under PMR 14(4)(b), open to members as observers. For **all** meetings, minutes must record the date, time and place, those present and their capacity including proxies, the full text of every resolution and the voting results (PMR 27(2)(a)), and go out within **7 days** (PMR 9(e)). Sign them. Number the resolutions. Keep the attendance register and proxies with them.

---

## Chapter 9. The rules

### 9.1 What the conduct rules say

Unless a scheme has its own conduct rules approved by CSOS, the eight **Prescribed Conduct Rules** apply (Annexure 2):

1. **Animals:** need the trustees' written consent, "which must not be unreasonably withheld"; guide, hearing and assistance dogs are deemed consented; trustees may set reasonable conditions and withdraw consent for breach.
2. **Refuse:** a clean, covered container of the type the trustees specify; out on collection day, back promptly.
3. **Vehicles:** no parking on common property outside your bay or visitors' bays without written consent, which must state its period.
4. **Damage to common property:** no marking, painting, nails or screws without consent; safety devices and insect screens of an approved design are deemed consented.
5. **Appearance:** no change to the outside of a section or EUA, no washing lines on common property, no visible washing, signs or adverts, without consent (minor, non-detracting changes excepted).
6. **Flammables:** none beyond domestic use without consent.
7. **Behaviour:** no noise that interferes with others' peaceful enjoyment, no obstruction, control your visitors; the rules apply "notwithstanding any provision to the contrary contained in any lease".
8. **Pests:** the **owner** keeps the section free of white ants and borer beetles; the body corporate may enter to treat and "must recover the costs" from the owner.

Owners must take reasonable steps to make tenants, family, guests and employees comply (PMR 3(2)), and the body corporate must take reasonable steps against nuisance, illegal use, harmful alterations and unapproved structures on EUAs (PMR 30).

### 9.2 Consents are workflows

Pets, alterations, solar, awnings and satellite dishes all turn on a **trustee consent**. Treat each as a small file: request, trustee resolution, **written conditions**, a reference photo or drawing, a consent register entry, and a breach notice if the conditions are broken. *Zelrich BC v an owner* (CSOS 5461/FS/22) shows why: the trustees' same-day email consent to a balcony louvre attached a photograph of "standards set at the scheme"; the owner installed something different; CSOS ordered it removed within 60 days.

### 9.3 Changing the rules

1. **Resolution:** special for conduct rules, unanimous for management rules (STSMA s10(2)), with 30 days' notice of the exact wording.
2. **Lodge Form B with CSOS within 10 days** of the resolution (PMR 27(1)(a)), signed by two trustees or a trustee and the managing agent, with the consolidated rules, the signed minutes or round robin record, the resolution, the notice of meeting and the attendance register (PD 2025 clause 6.15).
3. **CSOS quality-assures** the rules against the law. It will not approve "undesirable" rules: fines without due process, fines equal to or more than the monthly levy, debits without consent or an order, blocking votes or access for arrears, recovering CSOS dispute costs from members, trustee towing of vehicles, interest above the NCA maximum (PD 2025). If CSOS refers rules back, amend them within **30 business days** (clause 7.14).
4. **The s10 certificate.** The change takes effect **only on the date CSOS issues it** (s10(5)(d)). "If the Chief Ombud did not issue a section 10 certificate, the management or conduct rules ... are not enforceable" (PD 2025 clause 6.18). "A rule is not legally binding simply because owners voted for it" (Estate Living, 2026).
5. **Tell owners** within **7 business days** of receiving the certificate (clause 6.17), deliver the amended rules to all owners (s10(6)), and report at the next AGM with the consolidated rules (PMR 17(6)(k)).

Short-term letting and solar are the hot topics. An owner is not automatically barred from Airbnb letting in a scheme; a specific, reasonable conduct rule approved by CSOS is needed (commentary, 2020 to 2026, via search summaries).

### 9.4 Enforcement and fines

The prescribed rules contain **no fines**. Whether fines are lawful at all is debated; at minimum they need a CSOS-approved conduct rule with a schedule of offences and amounts, and CSOS says a fine may not equal or exceed the monthly levy and must follow a first warning and a second notice (PD 2025). Due process (Paddocks, 2012):

1. **Notice 1**, in writing, citing the rule and warning that a fine will follow.
2. **Notice 2**, if it continues: an invitation to a trustee hearing with time to prepare.
3. **Hearing:** the person states their side, may call witnesses and question others.
4. **Decision** by the trustees, minuted, then communicated in writing.

Without that, a fine is unenforceable and may not be debited to the account (PMR 25(5)). Trustee-made "house rules" never lodged with CSOS cannot be enforced either.

### 9.5 Disputes and CSOS

Try internal resolution first: a letter, a meeting, a hearing (s40). Then CSOS, which can order, among other things, rule compliance and removal of articles (s39(2)), declare meetings or resolutions invalid (s39(4)), order repairs (s39(6)) and release of records (s39(7)). A challenge to declare a trustee or body corporate decision **void** must be brought **within 60 days** (s41; **[CONFLICT]** PD 2025 reads 60 business days; plan on calendar days). An owner may also give the body corporate one month's written notice to act against a rule-breaker and, if it does not, approach the High Court (s9). Barking dogs may also be a municipal noise matter. In 2025/26, behavioural disputes were 5.1% of CSOS applications and meeting disputes 3.8%; common-area disputes 9.8% (CSOS Annual Report 2025/26).

---

## Chapter 10. Records, reporting and compliance

### 10.1 Records to keep

The body corporate **must** keep (PMR 27(1), (2); PMR 26(1)):

- a complete, indexed set of the **rules**, flagging rules that confer EUAs, vary PQs or impose financial or maintenance obligations, and a consolidated set after each change;
- **minutes** of all general and trustee meetings;
- lists of **trustees, members and tenants**: full names, ID or passport numbers, section and postal addresses, phone and email;
- lists of **sections** (primary or utility, PQ, owner), **EUAs** (number, purpose, whether under STA s27 or a rule) and **registered bondholders**;
- **books of account**, separate per fund, with an account per member.

It **may** keep: the sectional plan, the Act and regulations, resolutions on common property and EUAs, consents to members, contracts, orders and legal opinions, budgets and AFS, tax returns, insurance policies and claims, correspondence (PMR 27(3)). Keep them all. Electronic records are fine (PMR 27(8)).

**Retention:** financial records for **six years** after the transaction (PMR 26(3)).

**Access:** on written request from a member, bondholder or someone authorised by them, allow inspection and give copies **within 10 days**, or **5 days for the rules**; a reasonable copying fee may be charged, but not for the rules (PMR 27(4) to (6)). An outgoing managing agent or employee must hand over all records **within 10 days** of termination (PMR 27(7)). Refusing access invites a CSOS order (s39(7)(a)).

### 10.2 The audit and the AFS

- **Audited AFS** must go to a general meeting **within four months** of year-end, and the audit must be **finished** within four months (PMR 26(4), (5)(d)). The only exemption is where one person owns all sections.
- The auditor must be **independent** and must give opinions on whether the statements reflect the position, whether PMR 21, 24 and 26 were complied with, whether the books give reasonable protection against theft or fraud, and whether the finances appear effectively managed (PMR 26(5)).
- The AFS must include (PMR 26(1)(c)): the **arrears age analysis by member**; creditors, prominently showing **municipal debts**; loans and guarantees; the **reserve per plan item** as a percentage of accrued cost, with the rand shortfall; **premiums, claims and policy expiry dates**; and **amounts due to CSOS**.
- **Small schemes are not exempt.** The pre-2016 rule letting schemes of 10 units or fewer use an accounting officer is gone; CSOS was reported in 2024 to be considering reinstating it for 10 or fewer, but nothing was enacted by December 2026. Whether IRBA rules require a registered auditor specifically is **[unverified]**.

### 10.3 CSOS: registration, levy and annual return

- **Registration** on Form CS 1, now on CSOS Connect, with no fee; changes of trustees or particulars on **Form CS 1A** (see Chapter 2 on the special-resolution conflict).
- **The CSOS levy** per unit per month: **the lesser of R40 or 2% of the amount by which the monthly levy exceeds R500** (CSOS Regs reg 11(3)(a)); R0 at R500 or below; the R40 cap is reached at R2,500. CSOS says the base is the **admin levy only**, excluding the reserve portion, special levies and EUA levies (PD 2025 clauses 11.24, 11.26). **[CONFLICT]** The regulation says "monthly levy charged", with no split. Follow CSOS's admin-only base; deliberately leaving admin items out is called "an act of dishonesty". Collect it monthly; **pay quarterly** by **30 April, 30 July, 30 October and 30 January** (PD 2025 clause 11.40; the CSOS FAQ says the 7th of the month after quarter-end, **[CONFLICT]**, the dated presentation is newer), quoting the CSOS registration number and sending proof and a per-unit schedule to levypayments@csos.org.za. Late payment attracts interest and non-payment is an offence. A flat-rate levy is proposed but not gazetted.
- **The annual return**, Form **CS 2**, **within four months** of year-end, signed by two trustees (or one and the agent), with the AFS, the **draft AGM minutes**, the approved resolutions and the **approved levy schedule** (CSOS Regs reg 18(1); PD 2025 clause 14.3). **[CONFLICT]** a PD footnote suggests audited AFS may follow later; file them together.

> **Mopanie Gardens.** CSOS levy on the admin-only base: R18 for each 70 m² section (2% × (R1,400 − R500)), R24 for each 85 m² section and R32 for each 105 m² section; R560 a month, **R1,680 a quarter**. Payments run a quarter in advance: the October–December 2026 quarter was paid on Thursday 29 October 2026, and the January–March 2027 quarter (R1,680) is scheduled for **Friday 29 January 2027**, because 30 January 2027 is a Saturday (TM-2026-11/5). On the regulation's wider reading (admin plus reserve), an 85 m² section would pay 2% × (R2,006 − R500) = R30.12 instead of R24.

### 10.4 Tax

Levy income, including special levies, is **exempt** (Income Tax Act s10(1)(e)(i)). Other income (interest on investments and on arrears, fines, rentals) is exempt up to **R50,000** a year in total; the excess is taxed at the company rate, 27% in SARS's example (IN64 Issue 5, 30 December 2025). A body corporate must **register and file an ITR14 every year**, even with no tax due. Supplies to members covered by levies are VAT-exempt, so the scheme cannot claim input VAT and pays VAT-inclusive prices. In 2026 trustees reported SARS asking for each trustee's personal details (a forum member, MyBroadband, 2026).

### 10.5 POPIA

The body corporate processes personal information, much of it because PMR 27(2)(b) requires it, including ID numbers of owners and tenants. Treat the trustees (or the chair) as the information officer; whether registration with the Information Regulator and a PAIA manual are required for bodies corporate is **[unverified]**. Practical rules: mask ID numbers in anything shared, give owners only what they are entitled to, keep a processing notice, and remember that the PMR 27(4) right to inspect records sits in tension with POPIA's limits on disclosing others' details. POPIA is not a reason to refuse an owner the member list needed to requisition an SGM; it is a reason to share it carefully.

### 10.6 The year for a 28 February year-end

| When | What | Rule |
|---|---|---|
| Nov–Dec | Update the 10-year plan; check if the 3-yearly valuation is due | PMR 22, 23(3) |
| Dec–Jan | Draft budgets; test Reg 2 and PMR 22(2); review insurance and fidelity minimum | Reg 2; PMR 22(2), 23; CSOS reg 15 |
| 30 Jan | CSOS levy, Jan–Mar quarter | PD 2025 cl 11.40 |
| Feb | Optional interim increase up to 10% by written resolution, with notice | PMR 21(3)(b) |
| 28 Feb | Year-end. Close books: reserve balance, admin contributions, age analysis, creditors | PMR 26 |
| Mar | Books to the auditor | PMR 26(5) |
| 30 Apr | CSOS levy, Apr–Jun quarter | PD 2025 |
| Apr–May | Trustees' report, plan implementation report, insurance schedule, AFS signed | PMR 26(1)(f), 22(4), 23(4) |
| By mid-May / early June | AGM notice: 30 (business) days if special resolutions, else at least 14 days | s6(2); PMR 15 |
| 48 hours before | Nominations and proxies close | PMR 7(2), 20(5) |
| By 28–30 June | AGM; audited AFS; CS 2 return; minutes within 7 days; levy notice within 14 days; first trustee meeting | PMR 17, 26; CSOS reg 18 |
| Within 10 days of any rule resolution | Form B to CSOS | PMR 27(1)(a) |
| 30 Jul, 30 Oct | CSOS levy | PD 2025 |
| Monthly | Statements, final notices, reconciliations | PMR 25, 26 |
| Yearly | Destroy financial records older than six years, if you wish; file the ITR14 | PMR 26(3); IN64 |

---

## Chapter 11. Working with, or without, a managing agent

### 11.1 The mandate

A **managing agent** works "under the supervision of the trustees" (PMR 28(5)), appointed by trustee resolution under a signed written contract (PMR 9(d)); the body corporate **must** appoint one if bondholders over 25% of primary sections or a members' resolution require it. The agreement may not run **longer than three years**, and may be cancelled without penalty on **two months' notice** by the body corporate after a **special resolution**, or by the agent (PMR 28(7)); the trustees may also, by **ordinary resolution**, cancel under the contract's own terms or decline to renew (PMR 28(8)). PMR 28(6) refers to agreement requirements "in the regulations" that were never made. A published template (Alan Levy Attorneys, 2017) shows common terms to check: a 10% increase every 1 January, three-year auto-renewal, four trustee meetings a year included, and extras billed for demand letters, handovers, clearance certificates, extra meetings and CSOS attendance.

**Fees.** One firm published R105 per unit per month excluding VAT for under 50 units, with a R2,500 monthly minimum (Earthzone, via search summary). For Mopanie Gardens that is 24 × R105 = R2,520, plus 15% VAT = **R2,898 a month, about R34,776 a year**, before extras [derived]. Because levies are VAT-exempt, the VAT is a real cost.

### 11.2 What the agent does, and must report

Typically: levy billing and statements, collections and the arrears report, paying budgeted expenses (all else referred to the trustees), the owner register, insurance administration, the AGM pack, clearance certificates, and the CSOS levy and return; monthly management accounts with actual-versus-budget, balance sheet, cash flow and an age analysis (agent template; Managing Agents, 2026). An **executive managing agent** must also inspect the common property every six months and report to every member every four months, including fund balances with reconciliations (PMR 28(3), (4)).

### 11.3 Trust accounts and the PPRA

A paid managing agent is a **property practitioner** under the PPA and must hold an annual **Fidelity Fund Certificate** from the PPRA, in the managing-agent category since February 2024; unregistered agents operate illegally and schemes may be unable to claim from the Fidelity Fund (Trafalgar, 2025). Agents may hold scheme money in a PPA s54 **trust account** (the successor to PMR 21(4)(b)'s reference, **[unverified]**), but a PPRA directive reportedly splits trust interest 50:50 between practitioner and PPRA, which sits awkwardly with the rule that reserve interest belongs to the reserve. Whether a paid bookkeeper needs an FFC is **[unverified]**.

### 11.4 What trustees must still check

"The managing agent only manages but ultimate responsibility stays with the trustees" (a forum member, MyBroadband, 2015). Monthly, the trustees should:

- see the **bank balances themselves**, in accounts in the body corporate's name, and **approve every payment** (CSOS, 11 May 2023);
- reconcile the agent's reported balances to the bank statements;
- read the age analysis account by account, not just the total;
- check open work orders and claims against dates;
- confirm the agent's FFC and that fidelity cover meets reg 15(3).

### 11.5 What goes wrong

Constantia Sectional Title Managers held money for about 450 schemes; around R20–40 million (CSOS later said about R80 million) went missing, municipal money was not paid over, sales stalled without clearance certificates, and Fidelity Fund claims took years. In 2023 a West Rand agent with about 114 schemes did "the same thing!" With a pooled "bucket" account "it is impossible for trustees to exercise direct control" (Paddock, 2014). Smaller failures are commoner: arrears left "3 or 4 years behind" (a forum member, 2024), slow maintenance, unanswered emails, records controlled by the agent (Kolbé, 2025).

### 11.6 Changing agents, or going self-managed

Resolve (ordinary resolution to not renew or to cancel under the contract; special resolution for early two-month cancellation), give notice, and demand **all records within 10 days** of termination (PMR 27(7)): the ledger and every member account with history, the age analysis, arrears files, bank details, the owner and tenant lists, insurance and claims, contracts, minutes, CSOS logins. Then rebuild opening balances and check them against the last audited AFS.

> **Mopanie Gardens.** In 2025 the body corporate declined to renew its managing agent's agreement by ordinary resolution (PMR 28(8)) and became self-managed; the exact dates are not in the sample case. Because the money was already in the body corporate's own accounts, the handover was the ledger, the files and the passwords, demanded within 10 days (PMR 27(7)). The trustees appointed a bookkeeper, Kgomotso Ledwaba (view-only bank access, no payment rights, no proxies, never a trustee unless an owner), and kept the independent auditor, Jacaranda Audit Inc. Her R30,000 a year in the budget compares with roughly R34,776 for the agent quoted in 11.1, before the agent's extras.

---

## Chapter 12. The year, month and week of a trustee

**Every week (an evening).** Check both bank accounts; post receipts; log new maintenance reports and move open ones on; answer owner queries in writing; file invoices and photos; approve payments as second signatory.

**Every month.** Match the bank statement to the levy roll; post interest; send statements; reminders on the 7th, final notices on the 15th; review the age analysis and act on anything past 60 days; pay the municipality, contractors and insurance; reconcile both accounts; quarterly, pay CSOS.

**Every second month.** Trustee meeting: arrears unit by unit, open work orders and claims, budget variance, reserve spending against the plan, resolutions due for review, correspondence.

**Every year.** The calendar in Chapter 10.6.

> **Mopanie Gardens on 17 December 2026.** Mopanie's own rhythm: reminders on the second business day after the due date, final notices on the 10th, the R7,200 reserve transfer on the 10th, and a trustee meeting on the last Thursday of every month (TR-2026-07, TR-2026-08). The year is at month −3. On the list:
>
> - walk the property and update the MRRP, re-pricing the R420,000 painting and waterproofing item (TM-2026-11/5);
> - get quotes for the replacement valuation, last done March 2024 and due by March 2027;
> - draft the 2027/28 budgets in January and test Reg 2 and PMR 22(2) with estimated figures; check the fidelity minimum against the larger reserve;
> - decide by 28 February 2027 whether to resolve an interim increase of up to 10%, so that next year there is less to back-date;
> - pay the CSOS levy for January–March, R1,680, on **Friday 29 January 2027**;
> - section 7: the 7 December deadline for a signed acknowledgement of debt has passed; if Mr Naidoo did not sign, lodge the CSOS application as TM-2026-11/3 authorised, for the amount at the lodging date;
> - the geyser claim: confirm section 9's ceiling was repaired and signed off, pay Moot Ceilings R6,400, receive the insurer's R16,200, and check Ms Botha's R2,000 excess (proof was due 3 December);
> - apply Dr Reddy's R490 credit on section 22 to December's levy (TM-2026-11/4);
> - diarise the AGM for June 2027, no later than the end of June, with the notice in May.

---

## Chapter 13. Traps for a newcomer

1. Believing special levies need an owners' vote. The trustees decide (PMR 21(3)(a)).
2. Using a special levy to cover an overspent budget line.
3. Charging interest without a written trustee resolution (*Monte Carlo*: R115,580.46 lost).
4. Charging more than 2% a month, or past in duplum.
5. Skipping the PMR 25(2) final notice or its 14 days.
6. Sending no PMR 25(1) levy notice within 14 days of the AGM.
7. Letting arrears pass 60 days, or three years, without action.
8. Asking CSOS to order future levies.
9. Adding attorneys' invoices or fines straight to levy accounts.
10. Cutting off power or water, or blocking access, without a court order.
11. Barring owners in arrears from voting without an order.
12. Naming debtors in the owners' WhatsApp group.
13. Treating 25% as a reserve target, or the reserve floor as enough.
14. Spending reserve money with no approved plan or urgent resolution.
15. Paying running costs from the reserve.
16. Keeping scheme money in anyone's account but the body corporate's.
17. Letting one person release payments alone.
18. Fidelity cover below investments and reserves plus 25% of the operational budget.
19. Missing the three-yearly valuation or the AGM insurance schedule.
20. Not returning the signed AOL and invoices on a claim (*Kalbarri*).
21. Approving a geyser claim without checking the CoC and SANS 10254 fittings.
22. Charging the excess without telling the owner the rule.
23. Hiring contractors without COIDA good standing.
24. Calling an improvement a repair to skip PMR 29.
25. Accepting proxies from one person for more than two members, or giving the agent or bookkeeper proxies.
26. No signed attendance register (*an owner v a trustee*).
27. Giving 14 days' notice for a special resolution.
28. Enforcing a rule CSOS has not certified, or unlodged "house rules".
29. Fining without notices and a hearing.
30. Holding the AGM late, or skipping the audit because the scheme is small.
31. Missing the CS 2 return or the ITR14.
32. Unminuted WhatsApp decisions and unreviewed old resolutions (Parklands).
33. Voting on matters where you have an interest.
34. No handover pack.
35. Waiting, as Bay Ridge did, for someone else to fix it.

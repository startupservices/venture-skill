# The map of the field

*Tally domain file 4 of 4 · written 2026-12-17*

The parts of the field (the bounded contexts), where a word changes meaning as it crosses from one to another, how the parts connect (who is upstream, who is downstream, and what flows between them), and the context map as a table and as a plain text list. Contexts, aggregates and rule numbers are defined in `model.md`; the words in `glossary.md`; the worked month in `one-case.md` (Mopanie Gardens, **sample data**).

---

## 1. The parts of the field

Ten contexts inside Tally, and the outside parties Tally must talk to. Each internal context has one owner of its language and its invariants.

| Context | The question it answers | The trustee who lives in it (Mopanie, fictional) | Owns these words |
|---|---|---|---|
| **Scheme & Ownership** | What is this scheme, who owns and lives in each section, who are the trustees? | Chair | body corporate, section, unit, PQ, owner, occupier, tenant, bondholder, trustee, service address |
| **Levies & Collections** | What does each owner owe, what have they paid, and what do we do about arrears? | Finance trustee | levy, levy roll, owner's account, due date, arrears, interest, final notice, clearance certificate |
| **Funds & Banking** | Where is the money, who moved it, on whose authority? | Finance trustee + a second trustee | admin fund, reserve fund, admin account, reserve account, receipt, payment approval, delegation, CSOS levy control |
| **Plan & Reserve** | What will the year cost, what will the building need in ten years, is the reserve enough? | Chair and finance trustee, before the AGM | budget, MRRP, major capital item, reserve contribution, Reg 2 floor |
| **Maintenance & Works** | What is broken, whose is it to fix, who is fixing it, is it done properly? | Maintenance trustee | component, responsibility, incident, work order, quote, CoC, repair demand, improvement |
| **Insurance & Claims** | Are we properly insured, and where is each claim? | Maintenance trustee (claims), chair (renewal) | building policy, replacement value, excess, claim, AOL, fidelity cover |
| **Meetings & Resolutions** | Was the decision taken properly, what was decided, and is it done? | Chair | AGM, SGM, trustee meeting, notice, quorum, proxy, resolution types, minutes, register |
| **Rules & Disputes** | What do the rules say, have they been changed properly, and what happens when someone breaks them or disputes? | Chair | management rules, conduct rules, consent, fine, CSOS, conciliation, adjudication order |
| **Records & Compliance** | Can we prove it, can the next trustee find it, and what is due next? | All trustees; the auditor | records, registers, retention, access request, AFS, audit, CSOS return, month-end pack |
| **Communication** | Did the right person get it at the right address, and can we prove it? | Whoever sends | service address, delivery, statement, notice (as a delivered thing) |

**Outside parties** (each reached through a translation layer in Tally, never letting their model leak in): the **bank** (statements, payments), **CSOS** (levy, return, rules, disputes), the **insurer and broker** (policy, claims), the **municipality** (bulk accounts), **SARS** (ITR14), the **auditor**, the **bookkeeper's accounting package**, an **attorney**, the **conveyancer and Deeds Office** (transfers), a **managing agent's system** (when there is an agent), **contractors**.

---

## 2. Where a word changes meaning

The same word means different things in different parts of the field. Inside one context a word has one meaning; at the border it must be translated. These are the words that cause real mistakes.

| Word | In this context it means… | …and in this one it means | The mistake it causes | Tally's rule |
|---|---|---|---|---|
| **levy** | *Levies & Collections:* one owner's monthly charge of a given type (admin, reserve, CSOS, special) | *Plan & Reserve:* the year's total to be raised for a fund. *Funds & Banking:* income of a fund (but the CSOS levy is **not** income; it is a pass-through). *Records (tax):* "levy income", exempt, which excludes interest and fines (IN64) | Posting the CSOS levy as admin income; counting arrears interest as levy income for tax | Every charge carries a `ChargeType`; the type decides fund, tax and CSOS base |
| **owner** | *Scheme & Ownership:* the registered owner(s) of a unit on a date (person, spouses, trust, company, estate) | *Levies:* the debtor on one owner's account (a new owner opens a new account from transfer). *Meetings:* a **member** with a vote by value and number. *Communication:* a service address | Sending a final notice to the tenant; charging a buyer for the seller's arrears | Ownership has dates; debt follows the owner on the charge date (STSMA s3(2)) |
| **member** | *Meetings & Resolutions:* an owner entitled to notice and a vote | *Scheme:* every owner automatically (s2(1)). *Everyday speech:* anyone in the complex, tenants included | Counting tenants towards quorum; letting a proxy holder hold three members | Tally says "owner" except where a rule turns on membership |
| **account** | *Levies:* an owner's account (individual ledger, PMR 26(1)(a)(iii)) | *Funds & Banking:* a bank account (admin or reserve). *Records:* "the accounts" = the financial statements | "Debit it to his account" meaning the levy ledger when the money was meant for a claim (PMR 25(5)) | "Owner's account" and "admin account" / "reserve account", never bare "account" |
| **fund** | *Funds & Banking:* the admin fund or the reserve fund, each with its own books **and** its own bank account | *Plan & Reserve:* a budget. *Insurance:* "the Fidelity Fund" (the PPRA's fund for agents' theft). *Speech:* "we have no funds" = no cash | Treating the reserve as "the savings account" to pay running costs | Two funds; a payment's fund comes from its funding basis |
| **vote** | *Meetings (general):* a member's vote, in value (PQ) and in number (one per member) | *Meetings (trustees):* one vote per trustee; chair's casting vote unless only two | Counting heads for an ordinary resolution, which is by value (PMR 20(1)) | Ballots store both value and number |
| **resolution** | *Meetings:* a decision of a stated type (trustee, written trustee, interim, ordinary, special, unanimous) with a threshold | *Levies, Funds, Insurance:* the **basis** that makes a charge, payment, interest or signature lawful (e.g. TR-2026-07). *Rules:* the first step of a rule amendment, not yet law until the CSOS certificate | Acting on a resolution of the wrong type, or on an old one nobody reviewed (Parklands) | Every decision records its type, rule relied on, effective date and review date |
| **excess** | *Insurance & Claims:* the uninsured first part of a claim, set by the policy (per event or per section) | *Levies:* **not** a levy or charge; may reach the owner's account only by consent or order (PMR 25(5)). *Speech:* "the excess on my unit" means many things | Two excesses for one burst; excess posted to the levy account (one-case.md 11.4) | Excess lives inside the claim; payer by responsibility rule |
| **maintenance** | *Maintenance & Works:* a job | *Plan & Reserve:* an admin budget line ("repairs and maintenance", the Reg 2(c) figure) or a plan item. *Law:* a duty (s3(1)(l) body corporate; s13(1)(c) owner; PMR 31(1) geyser) | Paying an owner's geyser from the R&M line; using reserve money for routine repairs | Name which: work order, R&M line, plan item, responsibility |
| **notice** | *Communication:* a delivered document with proof | *Meetings:* the period before a meeting (14, 30 or 7 days). *Levies:* the levy notice (PMR 25(1)) or the final notice (PMR 25(2)). *Rules:* Form B lodgement | "We gave notice" when an email went to an address the member never elected | Notice = document + period + address + proof |
| **days** | *Most rules:* calendar days (PMR 25(2) 14 days; PMR 9(e) 7 days) | *CSOS directives:* business days (30 business days for rules referred back; PD 2025 reads s41's 60 days as business days) | Missing a deadline by counting the wrong days | Each deadline carries its day type; where sources conflict, the safer reading (law.md §10) |
| **interest** | *Levies:* interest on arrears (trustee resolution, PMR 21(3)(c)) | *Funds:* interest earned on a bank account (admin → admin, reserve → reserve, PMR 24(3)(c)). *Meetings:* a trustee's **personal interest** in a matter (must recuse, PMR 6(3), 14) | Reserve interest left in admin; a conflicted trustee approving a contractor | Three different things, three different names |
| **section** | *Scheme:* a part of the building on the sectional plan | *Law citations:* a section of an Act ("s39") | Ambiguous references in minutes | Tally writes "section 7" for the unit and "s39" for the Act |
| **statement** | *Levies / Communication:* an owner's statement of account | *Funds:* a bank statement. *Records:* financial statements (AFS) | Reconciling the wrong one | Owner statement, bank statement, financial statements |
| **schedule** | *Levies:* the levy schedule (per-unit levies, filed with CSOS) | *Insurance:* the replacement value schedule (approved at the AGM) and the policy schedule (cover, excesses) | Filing the wrong schedule with CSOS | Named in full |
| **plan** | *Plan & Reserve:* the MRRP | *Levies:* a payment arrangement ("payment plan") | — | MRRP; payment arrangement |
| **agent** | *Scheme / Funds:* the managing agent | *Insurance:* the broker (often called "the agent"). *PPA:* a property practitioner | Assuming the broker is independent of the managing agent | Managing agent; broker |
| **certificate** | *Levies:* levy certificate (s3(5)); levy clearance certificate (s15B(3)) | *Rules:* s10 certificate. *Works:* certificate of compliance. *CSOS:* compliance certificate for returns | — | Always qualified |
| **order** | *Rules & Disputes:* a CSOS adjudication order or court order | *Maintenance:* a work order. *Funds:* a debit order | Treating a work order as authority to debit an owner | Adjudication order, court order, work order, debit order |
| **approval** | *Funds:* releasing a payment (two trustees) | *Meetings:* a general meeting approving a budget or the MRRP. *Rules:* CSOS approving a rule (s10 certificate). *Insurance:* the insurer approving a claim. *Rules:* trustees' written consent | "Approved" in minutes without saying by whom | Approval always names its body and rule |

---

## 3. How the parts connect

### 3.1 The flows

Upstream means the context whose decisions the other must accept. Downstream contexts consume and must not change upstream facts.

| From (upstream) | To (downstream) | What flows | Relationship |
|---|---|---|---|
| **Scheme & Ownership** | Levies & Collections | Sections, levy quotas, owner of each section on each date, transfers | Customer–supplier (Levies is the main customer) |
| Scheme & Ownership | Meetings & Resolutions | Members and vote values, trustees, quorum size, bondholders for notice | Customer–supplier |
| Scheme & Ownership | Communication | Service addresses, occupiers | Customer–supplier |
| Scheme & Ownership | Insurance & Claims | Units and replacement values per unit, bondholders | Customer–supplier |
| **Meetings & Resolutions** | every context | Effective resolutions as the **basis** for charges, payments, interest, delegations, signatures, budgets, rules; general meeting directions | Upstream to all; a published register (open host) |
| **Plan & Reserve** | Levies & Collections | Approved admin and reserve totals → levy schedule | Customer–supplier |
| Plan & Reserve | Funds & Banking | Budget lines and plan items as funding bases; reserve transfer amount | Customer–supplier |
| Plan & Reserve | Insurance & Claims | Fidelity minimum inputs (reserve, operational budget) | Customer–supplier |
| **Levies & Collections** | Funds & Banking | Charges raised (incl. CSOS levy accrual, reserve share to transfer) | Partnership (they must agree to the cent: X1, X2, X4) |
| Funds & Banking | Levies & Collections | Receipts allocated with value date; credits | Partnership |
| Levies & Collections | Rules & Disputes | Arrears cases for a CSOS s39(1)(e)/(f) application, with the evidence pack | Customer–supplier |
| Rules & Disputes | Levies, Scheme, Maintenance | Orders: payment ordered, vote bar, trustee disqualification, repair deadlines | Upstream (an order binds) |
| **Maintenance & Works** | Insurance & Claims | Incidents with responsibility and evidence | Customer–supplier |
| Insurance & Claims | Funds & Banking | Claim payments, settlements, the fund they settle into | Customer–supplier |
| Insurance & Claims | Levies & Collections | Nothing, unless an excess debit has the owner's consent or an order | Separate ways (by design: PMR 25(5)) |
| Maintenance & Works | Plan & Reserve | Component condition, renewals, new costs and lives | Customer–supplier |
| Funds & Banking | Maintenance & Works | Payment released for a work order | Customer–supplier |
| **every context** | Records & Compliance | Documents and events for records, registers, the AFS, the month-end pack, the audit pack | Conformist (Records takes what the others publish) |
| Records & Compliance | Meetings & Resolutions | Obligations falling due → agenda | Customer–supplier |
| **every context** | Communication | Things to deliver | Customer–supplier |

### 3.2 The outside parties

| Outside party | Connects to | What flows | Relationship | Why |
|---|---|---|---|---|
| **The law** (STSMA, Regs, PMR, PCR, CSOS Act, PD 2025) | all | Rules, thresholds, periods | Conformist, through configurable rules | Tally cannot negotiate the law; where it conflicts, the safer reading is the default and the rule is configurable |
| **Bank** | Funds & Banking | Statements in; payments out (released in the bank's dual authorisation) | Anticorruption layer | Bank references and formats must not leak into owner accounts |
| **CSOS** | Funds (levy), Records (CS 2, CS 1A), Rules & Disputes (Form B, applications, orders) | Levy payments with per-unit schedule; returns; rule filings; orders back | Conformist; published language (the CSOS forms) | CSOS sets the forms and the dates; its board was dissolved on 6 Nov 2026 (law.md §9) |
| **Insurer and broker** | Insurance & Claims | Policy schedules; claim forms; approvals; AOL; settlements | Anticorruption layer | Each insurer's wording differs (excess per event or per section) |
| **Municipality** | Funds & Banking | Bulk utility accounts | Conformist | |
| **SARS** | Records & Compliance | ITR14 with non-levy income separated | Published language | IN64 rules |
| **Auditor** | Records & Compliance | Audit pack out; audited AFS and opinions back | Customer–supplier (Tally supplies) | Auditor must be independent (PMR 26(5)(a)) |
| **Bookkeeper's accounting package** | Funds & Banking, Records | Journals out, trial balance in | Anticorruption layer | Business ledgers lack PQ levies and two funds (how-they-live.md §3.3) |
| **Managing agent's system** | Funds & Banking, Levies (read) | Bank balance, payments for approval, arrears progress | Anticorruption layer; trustees as customer | Trustees must see their own money (stories.md §3) |
| **Conveyancer / Deeds Office** | Levies & Collections, Scheme | Clearance figures and certificate out; transfer date in | Customer–supplier | STA s15B(3) |
| **Attorney** | Levies & Collections, Rules & Disputes | Handover file out; steps, costs and judgments back | Customer–supplier | Bondi: the trail must survive the years |
| **Contractors** | Maintenance & Works | Quotes, compliance papers, invoices, certificates | Customer–supplier | |

### 3.3 The shared kernel

A small set of value objects every context uses unchanged: `Money (ZAR)`, `SectionId`, `PersonId`, `Quota` (four decimals), `RuleRef`, `ResolutionRef`, `OrderRef`, `ConsentRef`, `ServiceAddress`, `FinancialYear`, `DayCount (calendar / business)`. Changing any of them needs agreement across all contexts.

---

## 4. The context map

### 4.1 As a table

Rows are upstream, columns downstream. **U** = upstream supplier; **P** = partnership (must agree to the cent); **C** = conformist (takes what it is given); **ACL** = anticorruption layer; **OHS** = open host / published register; **—** = no direct link (by design where marked †).

| Upstream ↓ / Downstream → | Scheme | Levies | Funds | Plan | Maint. | Insur. | Meetings | Rules | Records | Comms |
|---|---|---|---|---|---|---|---|---|---|---|
| **Scheme & Ownership** | | U: sections, PQ, owners by date | U: trustees (mandates) | — | U: sections, occupiers | U: units, values, bondholders | U: members, votes, trustees | U: owners, occupiers | C | U: service addresses |
| **Levies & Collections** | — | | P: charges, reserve share, CSOS accrual | — | — | —† | U: arrears for the agenda | U: arrears cases | C | U: statements, notices |
| **Funds & Banking** | — | P: receipts at value date | | — | U: payments released | U: claim payments | U: items needing a resolution | — | C | — |
| **Plan & Reserve** | — | U: levy totals | U: budget lines, plan items, transfer | | U: plan items due | U: fidelity minimum | U: budgets and MRRP for the AGM | — | C | — |
| **Maintenance & Works** | — | —† | U: invoices for payment | U: condition, renewals | | U: incidents, evidence | U: decisions needed | U: repair demands for CSOS | C | U: owner letters |
| **Insurance & Claims** | — | —† (excess only by consent or order) | U: settlements, fund | U: insurance budget | U: approved repairs | | U: AOL resolution | — | C | U: excess request |
| **Meetings & Resolutions** | OHS: elections, removals | OHS: levy, interest, collection resolutions | OHS: delegations, payment resolutions | OHS: budget and MRRP approvals | OHS: work approvals | OHS: cover decisions, AOL | | OHS: rule resolutions, lodging resolutions | C | U: notices, minutes |
| **Rules & Disputes** | U: disqualification | U: orders to pay; vote bar | — | — | U: repair orders | — | U: voided resolutions | | C | U: conduct notices |
| **Records & Compliance** | — | — | — | — | — | — | U: obligations due | — | | U: reminders |
| **Communication** | — | — | — | — | — | — | — | — | C | |
| *Bank* (outside) | — | — | ACL: statements | — | — | — | — | — | — | — |
| *CSOS* (outside) | C: registration | — | C: levy dates | — | — | — | — | C: forms, orders | C: CS 2 | — |
| *Insurer / broker* (outside) | — | — | — | — | — | ACL: wording, approvals | — | — | — | — |
| *Managing agent's system* (outside) | — | ACL: arrears (read) | ACL: balances, payments to approve | — | — | — | — | — | — | — |

† The missing links are deliberate. Insurance and Maintenance never write to an owner's account: a claim excess or a repair cost reaches the owner's account only through a consent or an order, which Levies receives as a `ConsentRef` or `OrderRef` (PMR 25(5); one-case.md 11.4).

### 4.2 As a plain text list

1. **Scheme & Ownership** is upstream of nearly everything. It supplies sections, quotas, owners by date, occupiers, trustees and service addresses. Levies, Meetings, Insurance, Maintenance, Rules and Communication are its customers. It takes orders back from Rules & Disputes (trustee disqualification).
2. **Meetings & Resolutions** is the open host for decisions. Every other context records a `ResolutionRef` as the basis for what it does, and reads the register; none may act on a resolution that is not effective. It receives agenda items from Levies (arrears), Funds (payments outside delegation), Plan (budgets, MRRP), Maintenance (work approvals), Insurance (AOL) and Records (obligations due), and voided resolutions from Rules & Disputes.
3. **Plan & Reserve** supplies Levies with the year's totals, Funds with budget lines and plan items as funding bases and the reserve transfer, and Insurance with the fidelity minimum. It takes condition and renewal facts from Maintenance.
4. **Levies & Collections** and **Funds & Banking** are partners. Levies raises charges; Funds holds the money and allocates receipts at value date. They must agree to the cent every month: levy roll = budget ÷ 12; receipts = bank credits; reserve raised = reserve transferred.
5. **Levies & Collections** supplies arrears cases to Rules & Disputes for a CSOS application, and statements and notices to Communication. It takes orders back from Rules & Disputes.
6. **Maintenance & Works** supplies incidents and evidence to Insurance, invoices to Funds, condition to Plan, and repair demands to Rules & Disputes. It never posts to an owner's account.
7. **Insurance & Claims** takes incidents from Maintenance, sends claim payments and settlements (with their fund) to Funds, and asks Meetings for the AOL resolution. The excess stays inside the claim; it reaches Levies only as a consent or an order.
8. **Rules & Disputes** takes the rules and amendments from Meetings, arrears from Levies and repair demands from Maintenance, and sends orders upstream to Levies, Scheme and Maintenance.
9. **Records & Compliance** is a conformist to all: it keeps what the others publish, builds the AFS, the audit pack and the month-end pack, and feeds obligations back to Meetings.
10. **Communication** is a downstream service for all: it delivers to service addresses and keeps proof.
11. **Outside:** the bank comes in through an anticorruption layer into Funds; the insurer and broker through one into Insurance; a managing agent's system through one into Funds and Levies (read-only for trustees); CSOS and the law are conformed to, through configurable rules and its forms.

---

## 5. The one case across the map

The November 2026 month at Mopanie Gardens (sample) crossed every border at least once:

1. **Meetings → Levies:** TR-2026-06 and TR-2026-07 (June) were the basis for the levy run and the interest.
2. **Plan → Levies:** the approved budget (R480,000 admin, R86,400 reserve) became R40,000 + R7,200 a month.
3. **Scheme → Levies:** 24 sections, PQs summing to 1.0000, one owner each.
4. **Levies ↔ Funds:** R47,760 raised; R46,580 received at value date 2 Nov (two wrong references resolved); R7,200 transferred to the reserve account; R560 into CSOS levy control.
5. **Levies → Communication:** reminders (4 Nov), the final notice to section 7's owner at his elected email address, not to his tenant (10 Nov).
6. **Maintenance → Insurance:** the geyser incident in section 14 with damage to section 9 became claim INC-2026-031.
7. **Insurance → Meetings → Insurance:** the AOL needed a trustee resolution and two signatures (26 Nov).
8. **Insurance → Funds:** the plumber's R11,800 paid against the claim, not the R&M budget line.
9. **Insurance ↛ Levies:** the R2,000 excess was requested from the owner of section 14, not posted to her account.
10. **Levies → Meetings → Rules & Disputes:** section 7's expired final notice went to the trustee meeting, which authorised a CSOS application if no arrangement is signed by 7 December.
11. **all → Records:** the month-end pack of 1 December, checked by X1–X8.

The places the first model broke at these borders (value dates, the CSOS pass-through, the excess, the AOL signatures, the tenant) are listed in `model.md` §14.

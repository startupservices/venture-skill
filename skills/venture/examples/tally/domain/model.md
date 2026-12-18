# The domain model

*Tally domain file 2 of 4 · written 2026-12-17*

This is the domain model for Tally in the terms of Domain-Driven Design: the bounded contexts, and in each one the aggregates, entities and value objects with their fields, the states they pass through, the domain events, the invariants that must hold (each with its rule number) and the policies that react to events. It ends by putting the one case (`one-case.md`, a November levy month at the **sample** scheme Mopanie Gardens) through the model step by step, recording every place the case did not fit and how the model changed.

**Sources.** Rules: `data/law/law.md`, `data/law/obligations.csv` (cited as OB001–OB117), `data/law/calendar.csv`. Money practice: `data/money/money.md`, `data/money/figures.csv` (F001–F092), `data/money/sample-budget-structure.csv`. Building, insurance and meetings: `data/property/*`. Real failures: `data/market/stories.md`, `data/property/csos-cases.md`. Words: `glossary.md`. Where the law is uncertain, the source's `[CONFLICT]`, `[UNVERIFIED]` or `[DRAFTING GAP]` marker is carried into the model as a **configurable rule** with the conservative default, never as a hard-coded fact.

**Conventions.**
- *Aggregate* (A): a cluster changed as one unit, with one root that guards its invariants. *Entity* (E): has identity and a life. *Value object* (V): defined by its values, immutable.
- Money is a value object `Money(amount: decimal(2), currency: ZAR)`. Dates are `LocalDate` in South African time. A `RuleRef` is a value object `(instrument, rule, sub-rule)` such as `(PMR, 25, 2)`.
- Every aggregate that records a decision carries `basis: ResolutionRef | RuleRef | OrderRef`, because in this field an act without a basis is the commonest way to lose (Monte Carlo, CSOS 6733/KZN/22).
- Names are the client's words from `glossary.md`: *body corporate*, *section*, *owner* (= *member*), *levy*, *participation quota*, *trustee resolution*, never "HOA", "strata", "condo", "dues".

---

## 1. The contexts at a glance

| # | Bounded context | What it is for | Core aggregates | Main rules |
|---|---|---|---|---|
| 1 | **Scheme & Ownership** | Who and what the scheme is: sections, quotas, owners, occupants, trustees, bondholders, service addresses | Scheme, Section, Ownership, TrusteeBoard, Person | STSMA s1, s2, s11, s13; STA s32; PMR 4–8, 27(2) |
| 2 | **Levies & Collections** | What each owner owes and has paid, and getting arrears in | LevySchedule, LevyRun, OwnerAccount, ArrearsCase, PaymentArrangement, ClearanceCertificate | STSMA s3(2)–(5); PMR 21(3)(a)–(c), 25; STA s15B(3); CSOS Act s39(1)(e)–(f) |
| 3 | **Funds & Banking** | The two funds, the two bank accounts, receipts, payments, approvals, delegations, the CSOS levy pass-through | Fund, BankAccount, StatementImport, Payment, Delegation, CsosLevyControl | PMR 10, 21(3)(g), 21(4), 24, 26(1)(a)–(b); CSOS Regs reg 11 |
| 4 | **Plan & Reserve** | The budgets, the 10-year maintenance, repair and replacement plan, the reserve tests | Budget, MaintenancePlan (MRRP), ReserveTest | STSMA s3(1)(a)–(b); Regs reg 2; PMR 22, 26(1)(c)(iv), (d)–(e) |
| 5 | **Maintenance & Works** | The building's components, who must maintain each, incidents, work orders, contractors, certificates | Component, Incident, WorkOrder, Contractor, RepairDemand, ImprovementProposal | STSMA s3(1)(l), (q), (r), s13(1); PMR 29, 30, 31 |
| 6 | **Insurance & Claims** | The building policy, valuations, cover tests, claims from incident to excess recovery | Policy, Valuation, Claim, ExcessRecovery | STSMA s3(1)(h)–(k), (s), s14; Regs reg 3; PMR 23; CSOS Regs reg 15 |
| 7 | **Meetings & Resolutions** | General and trustee meetings, notices, quorum, proxies, votes, minutes, the resolution register and its actions | Meeting, Resolution, ResolutionRegister, Action | STSMA s1, s6, s7; PMR 9, 11–20, 27(2)(a) |
| 8 | **Rules & Disputes** | The management and conduct rules, amendments and CSOS filing, consents, conduct enforcement, disputes and orders | RuleSet, RuleAmendment, Consent, ConductCase, Dispute | STSMA s9, s10; PMR 3, 27(1), 30; PCR 1–8; CSOS Act s38–s57 |
| 9 | **Records & Compliance** | The scheme's own records and registers, retention, access requests, the compliance calendar, AFS, audit, CSOS return, tax, handover | Record, Register, Obligation, AccessRequest, AnnualCycle, Handover | PMR 26(1)(c), (2)–(5), 27; CSOS Act s59; CSOS Regs reg 18; POPIA |
| 10 | **Communication** | Getting a notice, statement or message to the right person at the right address, with proof | Communication, Delivery, Statement, OwnerView | STSMA s6(3)–(4); PMR 4, 15(6), 25(1)–(2), 27(4) |

`map.md` shows how they connect and where a word changes meaning between them.

---

## 2. Scheme & Ownership

**Purpose.** The stable facts everything else hangs on: the sections and their quotas, who owns each, who lives in each, who the trustees are, where each person must be served.

### 2.1 Aggregates, entities, value objects

**Scheme (A, root).**
| Field | Type | Note / rule |
|---|---|---|
| schemeId | id | |
| name | text | e.g. "Body Corporate of Mopanie Gardens" |
| ssNumber | text | sectional scheme number from the Deeds Office |
| csosRegistrationNo | text | format YEAR/PROVINCE/6 digits (law.md §6.2) |
| domicilium | ServiceAddress (V) | one of: a section, the managing agent's address, another address in the magisterial district (PMR 4(1)); alternate email (PMR 4(2)); effective only when Form A is lodged with CSOS (PMR 4(3)) |
| financialYearEnd | MonthDay | default 30 Sep for post-2016 schemes unless resolved otherwise (PMR 21(1)) |
| managementMode | enum | `SELF_MANAGED`, `MANAGING_AGENT`, `EXECUTIVE_MANAGING_AGENT` (PMR 28) |
| managingAgent | AgentEngagement (E)? | contract start, term ≤ 3 years, notice 2 months (PMR 28(7)); FFC evidence (PPA s47–48, OB079 `[PARTLY UNVERIFIED]`) |
| establishedOn | date | first non-developer owner (STSMA s2(1)) |
| sections | list of SectionId | |
| commonPropertyDescription | text | |

**Section (A).**
| Field | Type | Note / rule |
|---|---|---|
| sectionNo | int | |
| kind | enum | `PRIMARY` (residence, office, shop) or `UTILITY` (garage, bay, store) (Regs reg 1) |
| floorArea | m² | from the sectional plan |
| registeredPQ | Quota (V, 4 decimals) | fixed on the registered plan (STA s32); imported, never calculated |
| levyPQ | Quota (V) | defaults to registeredPQ; may differ only under a special-resolution rule with affected owners' prior written consent (STSMA s11(2)) |
| voteValue | Quota (V) | defaults to registeredPQ; may differ under a s10(2) rule (STSMA s6(6)) |
| exclusiveUseAreas | list of EUA (E) | purpose, number, area, conferred by STA s27 or by rule (PMR 27(2)(c)) |
| components | list of ComponentId | link to Maintenance & Works |
| replacementValue | Money | from the insurance schedule (PMR 23(1)(b)) |

**Ownership (E, inside Section).** `owners: list of PersonId` (joint owners vote through one appointed person, PMR 20(7)), `ownerType` (`NATURAL`, `SPOUSES_IN_COMMUNITY`, `TRUST`, `COMPANY`, `ESTATE`), `from`, `to`, `bondholders: list of Bondholder (E)` (registered when notified, PMR 2; s13(1)(f)). States: `PENDING_TRANSFER → REGISTERED → ENDED`.

**Occupancy (E, inside Section).** `occupant: PersonId`, `basis` (`OWNER`, `TENANT`, `OTHER`), `from`, `to`. The occupier's service address is the section (PMR 4(6)).

**Person (A).** `name`, `idNumber` (masked by default, POPIA), `contacts`, `serviceAddress: ServiceAddress (V)` with `electedOn` and `evidence` (a member may elect an email address in writing, PMR 4(5)).

**TrusteeBoard (A).** `trustees: list of TrusteeTerm (E)`, `chair`, `numberDeterminedAt: MeetingId` (PMR 5(3)), `quorum` (derived: max(2, ceil(50% × n)), PMR 13(1)).
- **TrusteeTerm (E)**: `person`, `isMember` (a trustee need not be a member, PMR 6(1)), `office` (chair, finance, maintenance: offices are practice, not law), `electedAt`, `termEndsAt` (end of next AGM, PMR 7(6)), `interestsDeclared: list of InterestDeclaration (V)` (STSMA s8(2)(b); PMR 6(3)).

### 2.2 States

- **Ownership:** `PENDING_TRANSFER` (clearance certificate requested) → `REGISTERED` → `ENDED` (transfer registered; membership ends, STSMA s2(3)).
- **TrusteeTerm:** `NOMINATED` (written, with consent, 48 h before the AGM, PMR 7(2)) → `ELECTED` → `IN_OFFICE` → one of `TERM_ENDED` (next AGM), `RESIGNED`, `REMOVED` (ordinary resolution at a general meeting with notice, PMR 6(4)), `DISQUALIFIED` (PMR 6(4) list, including an unpaid judgment or adjudicator's order, not mere arrears).

### 2.3 Events

`SectionRegistered`, `QuotaImported`, `OwnershipTransferred(section, from, to, date)`, `OccupancyStarted`, `OccupancyEnded`, `BondholderRegistered`, `ServiceAddressElected`, `DomiciliumChanged`, `TrusteeNominated`, `TrusteeElected`, `TrusteeLeftOffice(reason)`, `InterestDeclared`, `ManagingAgentAppointed`, `ManagingAgentAgreementEnded`.

### 2.4 Invariants

| # | Invariant | Rule |
|---|---|---|
| SO1 | Σ registeredPQ over all sections = 1.0000 (to four decimals) | STA s32(1) |
| SO2 | Every section has at least one registered owner on any date | STSMA s1 "owner"; s2(1) |
| SO3 | Membership exists exactly while ownership exists | STSMA s2(1), s2(3) |
| SO4 | levyPQ ≠ registeredPQ only with a special-resolution rule and the prior written consent of each owner adversely affected | STSMA s11(2) |
| SO5 | Trustee quorum = 50% of trustees by number, not less than two; below quorum, trustees may only appoint replacements or call a general meeting | PMR 13(1)–(2) |
| SO6 | A managing agent or an employee of the agent or the body corporate may not be a trustee unless a member | PMR 6(2) |
| SO7 | Arrears alone never disqualify a trustee; an unpaid judgment or order does | PMR 6(4) |
| SO8 | A domicilium change is effective only from lodgement of Form A with CSOS, with simultaneous notice to members, occupiers and bondholders | PMR 4(3)–(4); STSMA s3(1)(o) |
| SO9 | Management agreement term ≤ 3 years; cancellable on 2 months' notice | PMR 28(7) |
| SO10 | Lists of trustees, members, tenants, sections (kind, PQ, owner), EUAs and bondholders are kept current | PMR 27(2)(b)–(c) |

### 2.5 Policies

- *When* `OwnershipTransferred` *then* close the old owner's account at the transfer date and open the new owner's account liable pro rata from that date (STSMA s3(2)); deliver the rules to the new owner (STSMA s10(6)).
- *When* `OccupancyStarted` *then* deliver the rules to the occupier (STSMA s10(6)) and record the tenant on the PMR 27(2)(b) list.
- *When* `TrusteeLeftOffice` *then* recompute quorum; if below quorum, restrict the board to appointing replacements or calling a general meeting (PMR 13(2)); flag bank mandate and CSOS Form CS 1A (OB107).
- *When* `ManagingAgentAgreementEnded` *then* start a records handover with a 10-day deadline (PMR 27(7)).

---

## 3. Levies & Collections

**Purpose.** Turn an approved budget into each owner's monthly charges, record what each owner paid, and collect what is overdue, lawfully and the same way for everyone.

### 3.1 Aggregates, entities, value objects

**LevySchedule (A, root), one per financial year.**
| Field | Type | Note / rule |
|---|---|---|
| financialYear | FY | |
| state | enum | see 3.2 |
| adminLevyTotal, reserveLevyTotal | Money per month | from the approved Budget (Plan & Reserve) |
| perSection | list of SectionLevy (V): section, levyPQ, admin, reserve, euaLevy, csosLevy | admin and reserve by levyPQ (STSMA s3(1)(f)); EUA levy where applicable (s3(1)(c)); CSOS levy from the CsosLevyRule |
| raisingResolution | ResolutionRef | liability accrues from the trustees' resolution (STSMA s3(2)) |
| levyNotice | LevyNotice (E) | see below |
| dueDateRule | DueDateRule (V) | taken from the notice (PMR 25(1)(b)); e.g. "1st of the month; next business day if the 1st is not one" |
| interestRule | InterestRuleRef | |
| earlyPaymentDiscount | Percent? | ≤ 10% of annual contributions (PMR 26(1)(e)) |
| roundingPolicy | enum | how the rounding cent is placed (money.md §3.1) |

**LevyNotice (E).** `sentOn`, `recipients`, `statesObligation`, `dueDates`, `interestRate` (if any), `disputeProcess`, `levyCertificate` (STSMA s3(5)). Must go within 14 days of budget approval (PMR 25(1)).

**LevyRun (A).** `period`, `chargeDate`, `dueDate` (from DueDateRule), `scheduleRef`, `lines: list of Charge (V)`, `total`, `state: DRAFT → CHECKED → POSTED → (REVERSED)`.

**Charge (V).** `section`, `owner`, `type: ChargeType`, `amount`, `chargeDate`, `dueDate`, `basis: ResolutionRef | RuleRef | OrderRef | ConsentRef`.

**ChargeType (V, closed list).** `ADMIN_LEVY`, `RESERVE_LEVY`, `EUA_LEVY`, `SPECIAL_LEVY`, `CSOS_LEVY`, `INTEREST`, `LEGAL_COSTS` (taxed or agreed only, PMR 25(4)), `UTILITY_RECOVERY`, `COMMON_PROPERTY_RENTAL`, `FINE` (only under a CSOS-approved fining rule), `CONSENTED_DEBIT` (anything else, only with the owner's written consent), `ORDERED_DEBIT` (only with a judgment or order). The type decides: which fund, whether it is in the CSOS levy base (admin only, PD 2025 cl 11.24), whether it is levy income for tax (ITA s10(1)(e)(i); interest and fines are not, IN64 para 9.2), and whether it may be posted at all (PMR 25(5)).

**OwnerAccount (A, root), one per section and owner.**
| Field | Type | Note |
|---|---|---|
| section, owner | ids | individual account per member (PMR 26(1)(a)(iii)) |
| entries | list of AccountEntry (V): date, valueDate, type, amount, basis, allocation | every debit and credit explainable (PMR 25(7)) |
| balance | Money | may be negative (a credit) |
| ageing | Ageing (V): current, 30, 60, 90, 120+, of which interest, flag at 30+ months | PMR 26(1)(c)(i); prescription 3 years (F016) |
| interestAccrued | InterestAccrual (V): accruedToDate, dailyAmount | for final notices; posted monthly |
| collectionState | enum | see 3.2 |
| arrangement | PaymentArrangementRef? | |
| votingBar | boolean (derived) | true only with an unpaid judgment or order (PMR 20(2)(a)) |

**InterestRule (A).** `ratePerMonth`, `compounding: MONTHLY_IN_ARREAR`, `dayCount` (e.g. rate ÷ days in month), `accrualStart` (day after due date), `postingDay` (month-end), `ceiling` (configurable; default 2% a month per CSOS PD 2025 and NCR reg 42, F013 `[CONFLICT]`), `inDuplumCap` (accrued interest ≤ capital, money.md §4.2), `resolution: ResolutionRef` (required), `statedInNotice: LevyNoticeRef` (required).

**CollectionPolicy (A).** Ordered steps with triggers and who may act, e.g. `REMINDER(day +2)`, `FINAL_NOTICE(trigger)`, `DECISION(after final notice + 14 days)`, `HANDOVER | CSOS_APPLICATION | ARRANGEMENT`, `allocationOrder` (e.g. interest → legal costs → oldest levy; a scheme choice, common-law default `[UNVERIFIED]`), `resolution: ResolutionRef`, `appliesToAll: true`.

**FinalNotice (E).** `account`, `givenOn`, `deliveredTo: ServiceAddress`, `capitalOverdue`, `interestToDate`, `dailyInterest`, `actionAfter = givenOn + 14 days` (PMR 25(2)(a)–(c)).

**ArrearsCase (A).** Opened when a final notice expires unpaid. `account`, `amountAsAt(date)`, `steps: list of CollectionStep (E)` each with date, document, cost to date, `decisions: list of ResolutionRef` (accept an offer? refuse? which forum?), `forum: ATTORNEY | CSOS`, `orderRef?`, `executionSteps`. Survives any change of trustees or agent (Bondi lesson, stories.md §2).

**PaymentArrangement (A).** Acknowledgement of debt (signed), instalments, missed-instalment flag. A written acknowledgement interrupts prescription (Prescription Act s14, money.md §4.5).

**SpecialLevy (A).** Purpose, necessity reason, amount, apportionment (by PQ), instalments, `resolution` (written trustee resolution, PMR 21(3)(a); due on passing, STSMA s3(3)–(4)), `isImprovement` (then PMR 29 applies instead).

**ClearanceCertificate (A).** Section, transfer date, figures to date (levies in advance, interest, legal costs, CSOS levy), signed by two trustees or the managing agent on a trustee resolution (PMR 10(1)(a); STA s15B(3)).

### 3.2 States

**LevySchedule:** `CARRIED_FORWARD` (from year-end until the new levies are notified, same instalments, PMR 25(3)) → optional `INTERIM_INCREASED` (≤ 10% by written trustee resolution at year-end, notified, PMR 21(3)(b)) → `APPROVED` (budget approved at the AGM and raised by trustee resolution) → `NOTIFIED` (PMR 25(1) notice sent) → `ADJUSTED` (back-dated difference charged) → `CLOSED` (year-end).

**OwnerAccount.collectionState:**

```
CURRENT
  └─(an amount unpaid after its due date)→ IN_ARREARS
        ├─(paid in full)→ CURRENT
        └─(final notice given)→ FINAL_NOTICE_SENT
              ├─(paid within 14 days)→ CURRENT            ("cured")
              ├─(arrangement signed)→ UNDER_ARRANGEMENT ─(instalment missed)→ RECOVERY_AUTHORISED
              │                                         └─(paid off)→ CURRENT
              └─(14 days pass, trustees resolve)→ RECOVERY_AUTHORISED
                    ├→ HANDED_OVER (attorney: demand, summons)
                    └→ CSOS_APPLICATION (s39(1)(e); optionally s39(1)(f) rent redirection)
                          ↓ (both)
                    JUDGMENT_OR_ORDER  → (vote on ordinary resolutions lost while unpaid, PMR 20(2)(a))
                          ├→ SETTLED → CURRENT
                          └→ EXECUTION (writ → nulla bona → executability → sale) → SETTLED
```
`SETTLED` is reached by payment, by an arrangement completed, or by the proceeds of a sale (or, on transfer, through the clearance certificate). No state is skipped: a recovery state cannot be entered without a `FinalNoticeGiven` event more than 14 days old.

**ArrearsCase:** `OPEN → DEMAND_SENT → SUMMONS_ISSUED | CSOS_LODGED → CONCILIATION → ADJUDICATION → ORDER_GRANTED | ORDER_REFUSED → ENFORCEMENT → CLOSED`.

**PaymentArrangement:** `OFFERED → SIGNED → CURRENT → (MISSED → BREACHED) | COMPLETED`.

### 3.3 Events

`LevyScheduleApproved`, `LevyNoticeSent`, `InterimIncreaseResolved`, `LevyRunPosted(period, total)`, `ChargePosted`, `ReceiptAllocated(account, amount, valueDate)`, `CreditCreated`, `InterestAccrued`, `InterestPosted(account, amount, month)`, `ReminderSent`, `FinalNoticeGiven(account, givenOn, amount, interestToDate, daily)`, `FinalNoticeExpired`, `RecoveryAuthorised(resolution)`, `ArrangementSigned`, `InstalmentMissed`, `HandedOver`, `CsosApplicationLodged`, `OrderGranted`, `OrderRefused`, `AccountSettled`, `SpecialLevyRaised`, `ClearanceFiguresIssued`, `ClearanceCertificateSigned`.

### 3.4 Invariants

| # | Invariant | Rule |
|---|---|---|
| LC1 | A levy run posts only charges that rest on a trustee resolution raising contributions under an approved budget, or a special-levy resolution | STSMA s3(2)–(4); PMR 21(3)(a) |
| LC2 | Admin and reserve levies are apportioned by levyPQ; Σ section charges = schedule totals (the rounding cent placed by policy) | STSMA s3(1)(f); s11(1) |
| LC3 | The levy notice states obligation, due date of each payment, interest rate (if any) and dispute process, and is sent within 14 days of budget approval | PMR 25(1) |
| LC4 | The due date of a charge comes from the notice's DueDateRule, not from a fixed calendar day | PMR 25(1)(b) |
| LC5 | Interest is posted only if an InterestRule exists with a written trustee resolution **and** the rate was stated in the levy notice; rate ≤ configured ceiling; compounded monthly in arrear; accrued interest ≤ capital | PMR 21(3)(c); PMR 25(1)(c); in duplum (money.md §4.2) |
| LC6 | Interest accrues only on an overdue amount, judged by the receipt's **value date**, never its allocation date | PMR 21(3)(c) |
| LC7 | Nothing is debited to an owner account unless its ChargeType is a contribution or charge under the Act or rules, or there is written consent, or a judgment or order | PMR 25(5) |
| LC8 | Legal costs are debited only as taxed or agreed | PMR 25(4) |
| LC9 | A recovery state is entered only after a final notice that states pay-immediately, interest to date, daily interest and the 14-day warning, and only after 14 days | PMR 25(2) |
| LC10 | Per account and in total: opening + charges + interest − receipts ± adjustments = closing; the total = Σ accounts = ageing total | PMR 26(1)(a)(iii), 26(1)(c)(i) |
| LC11 | A lawfully levied and paid contribution is never refunded; profits are not distributed | PMR 21(2)(b)–(c) |
| LC12 | An interim increase is ≤ 10% and only by written trustee resolution at year-end, with notice | PMR 21(3)(b) |
| LC13 | Arrears never remove a vote; an unpaid judgment or order removes the vote on ordinary resolutions only | PMR 20(2)(a) |
| LC14 | Arrears are shown to trustees only; an owner sees only their own account | POPIA; TPN 2024 (money.md §4.4) |
| LC15 | A clearance certificate is signed by two trustees or the managing agent on a trustee resolution | PMR 10(1)(a); STA s15B(3) |
| LC16 | The collection policy applies to every account the same way | STSMA s10(3) (rules apply equally); practitioner advice (money.md §4.4) |

### 3.5 Policies

- *When* `LevyRunPosted` *then* update the CSOS levy control (Funds & Banking) and schedule the reserve transfer.
- *When* a due date passes and `StatementImport` for that date is complete *then* mark unpaid accounts `IN_ARREARS` and start accrual.
- *When* an account is `IN_ARREARS` *then* run the CollectionPolicy steps; the default policy gives the final notice at the **first** missed payment (see §14, change M5).
- *When* `FinalNoticeExpired` and unpaid *then* put the account on the next trustee agenda with the options and the cost of each so far.
- *When* `OwnershipTransferred` *then* produce clearance figures and block the certificate until paid or provision is accepted (STA s15B(3); *Marsh Rose* [2023] ZASCA 143).
- *When* the oldest unpaid instalment reaches 30 months *then* warn: prescription at 36 months unless interrupted (F016; money.md §4.7).
- *When* accrued interest reaches 80% of capital *then* warn: in duplum.

---

## 4. Funds & Banking

**Purpose.** Keep the scheme's money where the law says, in two funds and two bank accounts in the body corporate's own name, and make every rand in and out traceable to a statement line, an owner, a budget line or a resolution, approved by two people.

### 4.1 Aggregates, entities, value objects

**Fund (A).** `kind: ADMIN | RESERVE`, `ledger` (income, expenditure, assets, liabilities), `bankAccount: BankAccountId`, `interFundBalance: Money` (owed to or by the other fund). Admin fund: operating costs (PMR 24(1)). Reserve fund: the MRRP and urgent items (PMR 24(2), (5)).

**BankAccount (A).** `bank`, `accountNo` (masked), `holderName` (must be the body corporate, or a PPA/LPA trust account, PMR 21(4)), `interestBearing: true`, `fund`, `mandate: Mandate (V)` (signatories, dual authorisation on/off, limits), `viewers` (every trustee has view access, money.md §6.2).

**StatementImport (A).** `account`, `period`, `lines: list of StatementLine (E)` (date, valueDate, amount, reference, payerText, bankType), `openingBalance`, `closingBalance`, `state: IMPORTED → MATCHING → RECONCILED`.

**StatementLine (E).** States: `NEW → SUGGESTED → ALLOCATED` or `NEW → UNALLOCATED → (REVIEWED) → ALLOCATED` or `→ NOT_LEVY` (bank interest, charges, transfers, supplier refunds). An allocated line produces one or more `Allocation (V)`: account or ledger, amount, valueDate, method (`REFERENCE_EXACT`, `REFERENCE_PARTIAL`, `SUGGESTED_HISTORY`, `CONFIRMED_BY_OWNER`, `MANUAL`), who, when.

**UnallocatedReceipt (E).** Line, age in days, actions taken. A first-class list, visible to all trustees.

**Payment (A, root).**
| Field | Type | Note / rule |
|---|---|---|
| payee | ContractorId / Authority / Person | |
| fromAccount | BankAccountId | |
| amount | Money | |
| fundingBasis | one of: BudgetLineRef, ClaimRef, MaintenancePlanItemRef + ResolutionRef, UrgentReserveResolutionRef, ResolutionRef | admin: approved budget + trustee resolution (PMR 9(c), 24(4)); reserve: MRRP + resolution or urgent resolution (PMR 24(5)) |
| invoice | DocumentRef | |
| loadedBy, releasedBy | TrusteeId (different) | four eyes (money.md §6.2; CSOS 11 May 2023) |
| delegation | DelegationRef | cap checked (PMR 21(3)(g)) |
| conflictCheck | none / declared interest + recusal | PMR 6(3); PMR 14; STSMA s8(2)(b) |
| state | enum | `PROPOSED → APPROVED → RELEASED → CLEARED` or `→ REJECTED`; `CLEARED` when the debit appears on the statement |

**Delegation (A).** `holder`, `power`, `maxAmount` (per payment, per purpose), `conditions`, `resolution`, `from`, `to`. All three of power, maximum amount and conditions must be written (PMR 21(3)(g)).

**InterFundTransfer (E).** `from`, `to`, `amount`, `reason` (`RESERVE_LEVY_MONTHLY`, `RESERVE_INTEREST`, `REPAYMENT`), `basis`.

**CsosLevyControl (A).** `quarter` (CSOS year 1 Apr–31 Mar), `charged` (Σ CSOS levy charges), `paid`, `dueDate` (PD 2025 cl 11.40 `[CONFLICT with FAQ]`), `registrationNoAsReference`, `scheduleSentTo` (levypayments@csos.org.za or CSOS Connect). A liability (or a prepayment), never income.

**BankReconciliation (V).** Per account per month: cash book closing, statement closing, reconciling items (should be none if every line is posted from the statement).

### 4.2 States

- **StatementLine:** as above.
- **Payment:** `PROPOSED → APPROVED → RELEASED → CLEARED`; `REJECTED` at any point before release.
- **Delegation:** `ACTIVE → EXPIRED` (end of the trustee's term or on revocation) `→ REVOKED`.
- **CsosLevyControl (per quarter):** `ACCRUING → DUE → PAID → SCHEDULE_FILED`.

### 4.3 Events

`StatementImported`, `ReceiptSuggested`, `ReceiptAllocated`, `ReceiptLeftUnallocated`, `ReceiptReclassified`, `BankInterestReceived(fund)`, `BankChargesDebited`, `PaymentProposed`, `PaymentApproved`, `PaymentReleased`, `PaymentCleared`, `PaymentRejected`, `ReserveTransferMade`, `InterFundBalanceChanged`, `CsosLevyAccrued`, `CsosLevyPaid`, `AccountReconciled`, `DelegationGranted`, `DelegationRevoked`.

### 4.4 Invariants

| # | Invariant | Rule |
|---|---|---|
| FB1 | All money received goes into an interest-bearing account in the body corporate's name (or a qualifying trust account) | PMR 21(4) |
| FB2 | Separate books and separate bank accounts for the admin fund and the reserve fund | PMR 26(1)(b) |
| FB3 | Reserve fund receives: reserve levies, insurance proceeds for damage to property the body corporate is responsible for, interest on the reserve fund, other amounts decided; everything else goes to admin | PMR 24(3) |
| FB4 | Reserve payments only per a trustee resolution and the approved MRRP, or an urgent resolution (court/adjudicator order, safety or significant loss, unforeseeable repair, adequate insurance), limited to what is necessary and reported to members as soon as possible | PMR 24(5)–(6) |
| FB5 | Admin payments only per trustee resolutions and the approved budget | PMR 9(c); PMR 24(4) |
| FB6 | Every payment has a funding basis, a loader and a different releaser, and is within a written delegation's cap | PMR 21(3)(g); money.md §6.2; CSOS 11 May 2023 |
| FB7 | A document signed for the body corporate is valid only if signed by two trustees, or one trustee and the managing agent, on a trustee resolution | PMR 10(1)(b) |
| FB8 | Each account's cash book closing = statement closing every month | PMR 26(1)(a) |
| FB9 | No loan from body corporate funds without a unanimous resolution; no borrowing without a special resolution | PMR 21(2)(a); STSMA s4(e) |
| FB10 | CSOS levy is collected monthly and paid quarterly; it is a liability, never income | Levy Regs reg 2(1); CSOS Regs reg 11(1) |
| FB11 | Reserve investments only in a secure investment with a financial institution | PMR 21(3)(d) |

### 4.5 Policies

- *When* `StatementImported` *then* suggest matches (reference + amount, then payer history), allocate at **value date**, list the rest as unallocated, and hold reminders until the unallocated list is reviewed.
- *When* `LevyRunPosted` *then* propose the reserve transfer per the scheme's transfer policy (raised or collected), for two-trustee release.
- *When* a payment would exceed its delegation cap, or has no funding basis *then* route it to a trustee resolution.
- *When* a reserve payment is released under PMR 24(5)(b) *then* create a members' report obligation "as soon as possible" (Records & Compliance).
- *When* a CSOS quarter closes *then* propose the payment with the registration number as reference and the per-unit schedule.

---

## 5. Plan & Reserve

**Purpose.** Make the budgets and the 10-year plan, test the reserve contribution against both the regulation's floor and the plan's need, and show owners what the reserve is for.

### 5.1 Aggregates, entities, value objects

**Budget (A, root), one per fund per year.** `fund`, `financialYear`, `lines: list of BudgetLine (E)` (code from the chart in `sample-budget-structure.csv`, name, fund, cost behaviour, timing, annual amount, monthly phasing), `otherIncome`, `levyRequired`, `state`, `approvalMeeting`, `nonApprovalReasons` (PMR 17(8)), `earlyPaymentDiscount` (≤ 10%, PMR 26(1)(e)).

**MaintenancePlan (A, root), the MRRP.** `horizon: 10 years` (PMR 22(1)(a)), `items: list of PlanItem (E)`, `approvedAt: MeetingId` (takes effect on approval, PMR 22(3)), `withdrawalConditions` (members may set, PMR 22(3)), `implementationReports: list` (to each AGM, PMR 22(4)).
- **PlanItem (E):** `majorCapitalItem` (PMR 2 list: wiring and electrical, plumbing and drainage, roofing, painting and waterproofing, paving, security systems, …), `components: list of ComponentId`, `presentCondition`, `whenNeeded` (year), `estimatedCost`, `pastContribution` (reserve money allocated to the item), `expectedLife` (years until the cost; and life after the work), `annualContribution = (estimatedCost − pastContribution) ÷ expectedLife` (PMR 22(2)), `fundedPercent = pastContribution ÷ accruedEstimatedCost` and `shortfall` (PMR 26(1)(c)(iv)), `source` (quote, inspector, manufacturer, trustee estimate).

**ReserveTest (V).** Inputs `R` (reserve balance at last year-end), `A` (total admin contributions last year), `B` (budgeted admin contributions this year), `M` (budgeted admin R&M of common property this year), `planSum` (Σ PlanItem.annualContribution). Output `tier` (a / b / c), `floor`, `required = max(floor, planSum)`. Exactly 25% → tier (a) `[DRAFTING GAP]`. Not applied to the first-meeting budget (Reg 2).

**FidelityMinimum (V).** `reservesAndInvestmentsAtLastYearEnd + 25% × operationalBudget` (CSOS Regs reg 15(3)). Consumed by Insurance & Claims.

### 5.2 States

- **Budget:** `DRAFT → TESTED` (reserve test passed) `→ TABLED` (in the AGM notice pack) `→ APPROVED` or `NOT_APPROVED` (reasons recorded) `→ REVISED → TABLED …` (PMR 17(8)) `→ IN_FORCE → CLOSED`.
- **MaintenancePlan:** `DRAFT → TABLED → APPROVED (in effect) → REPORTED_ON` (each AGM) `→ SUPERSEDED` (by the next approved plan).
- **PlanItem:** `PLANNED → DUE → QUOTED → APPROVED_FOR_SPEND → IN_PROGRESS → DONE → RENEWED` (new cost, new life, new due year) or `DEFERRED` (with reason) or `EXCLUDED` (a "non-maintenance" item, as in the Fynbos Park plan).

### 5.3 Events

`BudgetDrafted`, `ReserveTestRun(tier, floor, planSum, required)`, `BudgetTabled`, `BudgetApproved`, `BudgetNotApproved(reasons)`, `MaintenancePlanApproved`, `PlanItemDue`, `PlanItemCompleted`, `PlanItemDeferred`, `ImplementationReported`, `ReserveAllocatedToItem`.

### 5.4 Invariants

| # | Invariant | Rule |
|---|---|---|
| PR1 | Admin fund budget is reasonably sufficient for the year's operating costs, including reasonable provision for future maintenance | STSMA s3(1)(a) |
| PR2 | Annual reserve contribution ≥ max(Reg 2 floor, Σ PMR 22(2) items); floor by tier: R/A < 25% → 15% × B; 25% < R/A < 100% → M; ≥ 100% → none; exactly 25% → tier (a) | STSMA s3(1)(b); Regs reg 2; PMR 22(2) |
| PR3 | Separate itemised budgets for the admin fund and the reserve fund are tabled at the AGM | PMR 26(1)(e); PMR 17(6)(j)(iv) |
| PR4 | An AGM item not approved carries reasons and is revised and resubmitted until approved; meanwhile levies carry over | PMR 17(8); PMR 25(3) |
| PR5 | The MRRP covers major capital items over 10 years with condition, timing, cost and life; it takes effect only on approval in general meeting | PMR 22(1), (3) |
| PR6 | Σ PlanItem.pastContribution = reserve fund balance (the reserve is fully allocated, so per-item funding can be disclosed) | PMR 26(1)(c)(iv) |
| PR7 | Trustees report MRRP implementation at every AGM | PMR 22(4) |
| PR8 | Trustees spend only in line with the approved budgets; special levies only for necessary expenses that cannot wait for the next budget, not to top up an overspent line | PMR 9(c); PMR 21(3)(a); Intersect 2021 (money.md §3.4) |

### 5.5 Policies

- *At* year-end − 3 months *then* open the MRRP update; *at* − 2 months *then* draft budgets and run the ReserveTest with estimates; *at* year-end *then* rerun with actual R and A (calendar.csv).
- *When* `BudgetNotApproved` *then* raise a resubmission obligation and keep the LevySchedule in `CARRIED_FORWARD` (PMR 25(3)).
- *When* `PlanItemDue` and the item's reserve allocation is short *then* show the shortfall and the options (defer with reason, special levy under PMR 21(3)(a), borrowing by special resolution under STSMA s4(e)).

---

## 6. Maintenance & Works

**Purpose.** Know every part of the building, who must maintain it by which rule, and take each problem from report to sign-off, certificate and payment with the evidence an insurer or adjudicator will ask for.

### 6.1 Aggregates, entities, value objects

**Component (A).** `name` (from `components.csv`, e.g. roof, gate motor, geyser), `location: COMMON_PROPERTY | SECTION(n) | EUA(n)`, `serves: list of SectionId`, `responsibility: Responsibility (V)` = `{party: BODY_CORPORATE | OWNER | SHARED | DISPUTED, ruleRef, schemeRuleRef?, note}` (e.g. geyser serving one section: OWNER to maintain, BODY_CORPORATE to insure, PMR 31(1)), `installedOn`, `usefulLife` (entered with its source; no hard-coded default, maintenance-insurance-meetings.md §1.1), `lastDone`, `nextDue`, `certificates: list of Certificate (V)` (e.g. plumbing CoC under SANS 10254, waterproofing guarantee), `planItem: PlanItemRef?`.

**Incident (A).** `reportedBy`, `reportedAt`, `originLocation`, `affected: list of (SectionId | COMMON_PROPERTY)`, `description`, `photos`, `madeSafeAt`, `cause` (sudden event / wear and tear / negligence / unknown), `responsibility` (derived from components and rules, overridable with reason), `insuredQuestion: YES | NO | UNKNOWN`, `outcomes: list of (WorkOrderRef | ClaimRef | RepairDemandRef)`.

**WorkOrder (A, root).** `incident?`, `planItem?`, `scope`, `quotes: list of Quote (E)` (contractor, amount, date, same scope), `selectedQuote`, `contractor`, `complianceChecks` (COIDA letter of good standing, public liability, trade registration, e.g. PIRB plumber), `approval: ResolutionRef | DelegationRef`, `instruction` (written order or contract; OHS s37(2) agreement for construction work), `fund: ADMIN | RESERVE | CLAIM`, `signOff` (who, when, photos), `certificatesFiled`, `invoice`, `paymentRef`.

**Contractor (A).** Name, trade, registrations, COIDA letter (with expiry), public liability (with expiry), banking details (verified, change-controlled), related-party flag (a trustee's interest, PMR 6(3)).

**RepairDemand (A).** For an owner's failure to repair their section that threatens stability or safety or materially prejudices others: `owner`, `section`, `demandSentOn`, `deadline`, `evidence` (e.g. a leak-detection report), `state`, `costRecovered`. The body corporate **must** remedy after written demand and recover the cost; no demand in an emergency (PMR 31(2); STSMA s13(1)(c)).

**ImprovementProposal (A).** `reasonablyNecessary: boolean`, `estimatedCost`, `funding`, `motivation`, `drawings`, `noticeSentOn` (≥ 30 days, PMR 29(2)), `meetingRequested`, `resolutionRequired: UNANIMOUS | SPECIAL | NONE`.

### 6.2 States

- **Incident:** `REPORTED → MADE_SAFE → TRIAGED` (responsibility; insured?) `→ ROUTED` (to work order, claim or repair demand) `→ CLOSED` (all outcomes closed).
- **WorkOrder:** `REPORTED → TRIAGED → SCOPED → QUOTED → APPROVED → ORDERED → IN_PROGRESS → COMPLETED → SIGNED_OFF → CERTIFIED → PAID → CLOSED`; `CANCELLED` with reason (maintenance-insurance-meetings.md §1.3, steps 1–12).
- **RepairDemand:** `DRAFT → SENT → DEADLINE_PASSED → BC_REMEDYING → COST_RECOVERY → CLOSED`, or `→ OWNER_REPAIRED → VERIFIED → CLOSED`; escalation to a CSOS s39(6) application where recovery fails.
- **ImprovementProposal:** `DRAFT → NOTICE_SENT → (MEETING_REQUESTED → RESOLUTION_VOTED) → APPROVED | REJECTED → IMPLEMENTED`.

### 6.3 Events

`IncidentReported`, `IncidentMadeSafe`, `ResponsibilityDetermined`, `WorkOrderRaised`, `QuoteReceived`, `WorkApproved`, `WorkOrdered`, `WorkCompleted`, `WorkSignedOff`, `CertificateFiled`, `ComponentRenewed(nextDue)`, `RepairDemandSent`, `RepairDeadlinePassed`, `ImprovementNoticeSent`.

### 6.4 Invariants

| # | Invariant | Rule |
|---|---|---|
| MW1 | The body corporate maintains the common property, plant and fixtures, and pipes, wires, cables and ducts serving more than one section or the common property | STSMA s3(1)(l), (q), (r) |
| MW2 | The owner maintains the section in good repair; the owner maintains, repairs and replaces the geyser serving their section (shared geysers pro rata), though it is insured by the body corporate | STSMA s13(1)(c); PMR 31(1) |
| MW3 | Every incident and work order carries a responsibility with the rule (and scheme rule) relied on | maintenance-insurance-meetings.md §1.2; Bay Ridge (CSOS 8183/KZN/23) |
| MW4 | The owner must give access on notice (no notice in an emergency) | STSMA s13(1)(a) |
| MW5 | Where an owner's failure threatens stability or safety or materially prejudices others, the body corporate remedies after written demand and recovers the cost | PMR 31(2) |
| MW6 | Improvements not reasonably necessary need a unanimous resolution; reasonably necessary ones need 30 days' written notice with costs, funding and drawings, and a special resolution if any member asks for a meeting | PMR 29(1)–(2) |
| MW7 | A trustee with an interest in a contractor does not take part in the decision | PMR 6(3); PMR 14; STSMA s8(2)(b) |
| MW8 | Reserve-funded work is linked to an approved PlanItem or an urgent resolution | PMR 24(5) |

### 6.5 Policies

- *When* `IncidentReported` with water damage *then* prompt "make safe" steps and check the policy schedule; if insured, open a Claim; if not, a WorkOrder or a RepairDemand.
- *When* `CertificateFiled` *then* attach it to the Component (the next claim will ask for it).
- *When* `WorkSignedOff` for a PlanItem *then* renew the item (new cost, life, due year).
- *When* a RepairDemand deadline passes *then* put it on the trustee agenda with the evidence and the CSOS s39(6) option.

---

## 7. Insurance & Claims

**Purpose.** Keep the building properly insured, valued and evidenced, and take every claim from incident to settlement and excess recovery without losing a document.

### 7.1 Aggregates, entities, value objects

**Policy (A, root).** `insurer`, `broker`, `period`, `renewalDate`, `premium`, `schedule: list of UnitValue (V)` (replacement value per unit and EUA, excluding land; Σ = total buildings value, PMR 23(1)(b), 23(4)), `risksCovered` (Reg 3 list + member-resolved + bondholder-required, PMR 23(1)(a)), `averageClause: UNITS_ONLY` (PMR 23(1)(c)), `bondholderClause` (30 days' notice, PMR 23(1)(d)), `excessSchedule: list of Excess (V)` (peril, amount, "per event" or "per section", PMR 23(1)(e)), `geyserCover` (yes/no, cap), `publicLiability` (≥ R10m, PMR 23(6)), `fidelity` (≥ FidelityMinimum, CSOS Regs reg 15(3); amount set by the general meeting, PMR 23(7)), `additionalInterests` (special resolution, PMR 23(8)), `commissionDisclosed?` `[disclosure rule unconfirmed]`, `bondCessions` (PMR 23(5)).

**Valuation (A).** `valuer`, `date`, `total`, `perUnit`, `nextDue = date + 3 years` (PMR 23(3)).

**Claim (A, root).**
| Field | Type | Note / rule |
|---|---|---|
| incident | IncidentRef | one incident, one claim (unless the policy says otherwise) |
| sectionsAffected | list | origin and affected |
| peril | enum | e.g. water escape / burst pipes (Regs reg 3(e)), storm, lightning |
| brokerRef, insurerRef | text | |
| lodgedOn | date | |
| documents | checklist of ClaimDocument (V): photos, notification form, plumber's report, CoC, quotes, assessor's report, approval letter, signed AOL, invoices, completion photos | Kalbarri: a missing AOL and invoices lost a claim (CSOS06276/KZN/22) |
| gross, excess, settlement | Money | settlement = gross − excess |
| excessPayer | PartyRef + RuleRef | member responsible for the damaged part (PMR 23(2)(b)); body corporate for common property |
| settlementFund | ADMIN / RESERVE | reserve if the proceeds are for damage to property the body corporate is responsible for (PMR 24(3)(b)) |
| controlAccount | ledger | paid out and received; nets to zero at close |
| aolSignatories | 2 trustees + resolution | PMR 10(1)(b) |

**ExcessRecovery (E, inside Claim).** `payer`, `amount`, `requestSentOn`, `proofDueOn = requestSentOn + 7 days` (PMR 23(2)(b)), `route: PAID_DIRECT | CONSENTED_DEBIT | ORDER`, `consentRef?`, `state`.

**ClaimsRegister (V, projection).** Date, sections, peril, gross, excess, payer, outcome; five years kept for quotes (MiWay); premiums, claims and policy expiry dates feed the AFS (PMR 26(1)(c)(v)).

### 7.2 States

- **Claim:** `INCIDENT → NOTIFIED` (to the body corporate) `→ LODGED` (with broker or insurer) `→ ASSESSED → APPROVED | DECLINED` → (if approved) `AOL_SIGNED → REPAIRED → SETTLED → EXCESS_RECOVERED → CLOSED`; (if declined) `DECLINED → DISPUTED` (Ombud for short-term insurance / National Financial Ombud Scheme, not CSOS) `| ACCEPTED → CLOSED`.
- **ExcessRecovery:** `NOT_DUE → REQUESTED → PROOF_RECEIVED | CONSENT_RECEIVED → PAID → CLOSED`, or `OVERDUE → ESCALATED` (CSOS s39(1)(e) or court).
- **Policy:** `QUOTED → IN_FORCE → RENEWAL_DUE → RENEWED | LAPSED`.

### 7.3 Events

`PolicyRenewed`, `ValuationObtained`, `ScheduleApproved` (AGM), `ClaimLodged`, `AssessorAppointed`, `ClaimApproved(gross, excess)`, `ClaimDeclined(reason)`, `AolSigned`, `ClaimDocumentsSent`, `ClaimSettled(amount, fund)`, `ExcessRequested`, `ExcessProofReceived`, `ExcessPaid`, `ClaimClosed`.

### 7.4 Invariants

| # | Invariant | Rule |
|---|---|---|
| IC1 | Buildings insured to replacement value against fire and the Reg 3 risks; premiums paid | STSMA s3(1)(h), (k); Regs reg 3; PMR 23(1)(a) |
| IC2 | Σ unit replacement values = total buildings value in the AGM schedule | PMR 23(4) |
| IC3 | Replacement valuation at least every three years, presented to the AGM | PMR 23(3) |
| IC4 | Public liability ≥ R10 million per claim and per period | PMR 23(6) |
| IC5 | Fidelity cover ≥ reserves and investments at last year-end + 25% of the current operational budget | CSOS Regs reg 15(3) |
| IC6 | The member pays the excess for damage to parts they must maintain, with proof within 7 days of written request; the body corporate pays for common property | PMR 23(2)(b) |
| IC7 | An excess is never posted to a levy account without the owner's written consent or an order | PMR 25(5) |
| IC8 | Insurance proceeds for damage to property the body corporate is responsible for go to the reserve fund | PMR 24(3)(b) |
| IC9 | Insurance money for building damage is applied forthwith to rebuilding and repair | STSMA s3(1)(j) |
| IC10 | An owner or registered mortgagee who asks in writing is shown the policy and last premium receipt | STSMA s3(1)(s) |
| IC11 | A claim's control account nets to zero at close (paid out = settlement + excess recovered) | claims-process.csv step 12 |

### 7.5 Policies

- *When* `IncidentReported` and the schedule covers the peril *then* open a Claim with the document checklist and the insurer's deadlines from the wording.
- *When* `ClaimApproved` *then* create the AOL for two-trustee signature on a resolution, and the ExcessRecovery request.
- *When* `ExcessRequested` and 7 days pass without proof *then* escalate to the trustee agenda (never auto-debit).
- *At* renewal − 2 months *then* check the schedule total, the valuation date, public liability and the fidelity minimum (calendar.csv).
- *When* trustees or the managing agent change *then* every open claim appears on the handover list (Kalbarri).

---

## 8. Meetings & Resolutions

**Purpose.** Hold valid meetings and take valid decisions, record them so they survive the people who made them, and track each decision to done.

### 8.1 Aggregates, entities, value objects

**Meeting (A, root).**
| Field | Type | Note / rule |
|---|---|---|
| kind | enum | `AGM`, `SGM`, `TRUSTEE`, `ADJOURNED` (of another meeting), `FIRST_GENERAL` |
| calledBy | trustees / requisitioning members (25% of quotas, PMR 17(4)) | |
| notice | Notice (V): sentOn, recipients (members, bondholders, development-right holders, managing agent, PMR 15(1)), method per recipient, period, agenda, documents or summaries, Form C proxy form (PMR 15(3)) | 14 days (PMR 15(1)); 30 days if a special or unanimous resolution is proposed (STSMA s6(2)) `[CONFLICT: PD 2025 says 30 business days; use the longer]`; 7 days if urgent with reasons, not for PMR 29(2)/(4) (PMR 15(7)); trustee meetings 7 days (PMR 11(1)) |
| place, time, remoteMethod | | local municipal area unless special resolution (PMR 15(4)); remote attendance counts as present if accessible, two-way and identifiable (PMR 11(5), 17(10)) |
| attendance | AttendanceRegister (E): person, section(s), vote value, in person / remote / proxy, signature | an owner v a trustee: no register, no case (CSOS 5370/KZN/22) |
| proxies | list of Proxy (E): grantor, holder, Form C, lodgedAt | 48 h before or handed to the chair at the start (PMR 20(5)); holder not the managing agent or its or the body corporate's employee (PMR 20(6)); ≤ 2 members per holder (STSMA s6(5)) |
| quorum | Quorum (V): required, present (by value and persons), achievedAt | general: ⅓ of votes in value and ≥ 2 persons, developer excluded (PMR 19(2)(b)); trustees: 50%, ≥ 2 (PMR 13(1)) |
| motions | list of Motion (E): text, proposer, type, votesFor/Against by value and number, outcome | announced and minuted with votes for and against (PMR 20(8)) |
| minutes | Minutes (E): date/time/place, present and roles, proxies' authority, text of resolutions, voting results (PMR 27(2)(a)); signed; distributedOn | ≤ 7 days after the meeting (PMR 9(e)) |

**Resolution (A, root).**
| Field | Type | Note / rule |
|---|---|---|
| number | text | e.g. TR-2026-07 |
| body | `TRUSTEES`, `MEMBERS` | |
| type | `TRUSTEE` (majority present and voting, PMR 14), `TRUSTEE_WRITTEN` (round robin, PMR 14(4)(b)), `TRUSTEE_INTERIM` (no quorum; effective only when confirmed, PMR 13(3)–(4)), `ORDINARY` (majority by value present and voting, PMR 20(1)), `SPECIAL` (75% by value and number of votes represented, or 75% of all votes in writing; STSMA s1), `UNANIMOUS` (all at a meeting with 80% present, or all in writing; STSMA s1), `WRITTEN_MEMBERS` (all members waive and consent, PMR 17(9)) | |
| text | text | the exact wording |
| passedOn, meeting | date, MeetingId? | |
| votes | Tally (V) | |
| basis | RuleRef | the power relied on (e.g. PMR 21(3)(c)) |
| effectiveFrom | date | may be later: special resolution with < 50% of total value held 1 week (PMR 20(9)); rule amendments only from the CSOS certificate (STSMA s10(5)(d)) |
| reviewOn | date? | standing resolutions get a review date (Parklands lesson) |
| condition, effectiveWhen | text, event? | a resolution may take effect only when a condition is met (e.g. "if no arrangement is signed by 7 December") |
| actions | list of ActionRef | |
| supersedes, supersededBy | ResolutionRef? | |
| lawCheck | LawCheck (V): ruleRefs, warnings, checkedOn | e.g. "deny access for arrears" flagged against PD 2025 undesirable rules |

**ResolutionRegister (A).** All resolutions, numbered, searchable by subject, with status. Handed to every new trustee.

**Action (E).** `resolution`, `owner`, `dueOn`, `status: OPEN → DONE | OVERDUE | CANCELLED`, `evidence`.

**Direction (E).** A restriction or direction from a general meeting that binds the trustees (STSMA s7(1); PMR 17(6)(m)), e.g. a spending cap or reserve withdrawal condition (PMR 22(3)).

### 8.2 States

- **Meeting:** `PLANNED → NOTICE_SENT → OPENED → QUORATE → (BUSINESS) → CLOSED → MINUTED → MINUTES_DISTRIBUTED`; or `OPENED → NOT_QUORATE (30 min) → ADJOURNED` to the same day next week, same time and place, where members present form a quorum after 30 minutes (PMR 19(4)); trustee meetings: `NOT_QUORATE → INTERIM_RESOLUTIONS` (PMR 13(3)).
- **Resolution:** `PROPOSED → PASSED | FAILED`; `PASSED → HELD` (1 week, PMR 20(9)) `→ RECONSIDERATION_DEMANDED` (25% within 7 days, PMR 20(9)(b)) `| EFFECTIVE`; `EFFECTIVE → IMPLEMENTED → (REVIEWED) → SUPERSEDED | RESCINDED | EXPIRED`; `TRUSTEE_INTERIM: PASSED → CONFIRMED | LAPSED`; any state `→ VOIDED` by a CSOS order (s39(4)) within 60 days of the decision (CSOS Act s41) `[CONFLICT: PD 2025 reads 60 business days; Tally warns on calendar days]`.

### 8.3 Events

`MeetingCalled`, `NoticeSent`, `ProxyLodged`, `ProxyRejected(reason)`, `QuorumAchieved`, `QuorumFailed`, `MeetingAdjourned(to)`, `MotionVoted`, `ResolutionPassed`, `ResolutionFailed`, `ResolutionHeld`, `ReconsiderationDemanded`, `ResolutionEffective`, `ResolutionSuperseded`, `ResolutionDueForReview`, `MinutesSigned`, `MinutesDistributed`, `ActionCreated`, `ActionOverdue`, `ActionDone`, `DirectionGiven`.

### 8.4 Invariants

| # | Invariant | Rule |
|---|---|---|
| MR1 | Notice periods: general 14 days; special/unanimous 30 days with the proposed wording, by hand or registered post (email in addition, or to an elected email address); urgent 7 days with reasons; trustee 7 days | PMR 15(1), (3), (7); STSMA s6(2)–(4); PMR 4(5); PMR 11(1); PMR 17(7) |
| MR2 | No business without quorum; adjournment rule applied automatically | PMR 19(2), (4); PMR 13 |
| MR3 | Proxies valid only in Form C, lodged in time, not held by the managing agent or employees, ≤ 2 per holder | PMR 20(5)–(6); STSMA s6(5) |
| MR4 | Vote counted by value (and by number where required); arrears alone do not bar a vote; an unpaid judgment or order bars ordinary-resolution votes only | STSMA s6(6)–(7); PMR 20(1)–(2) |
| MR5 | AGM within four months of year-end, with the PMR 17(6)(j) business: report, insurance schedules and cover, budgets, AFS, auditor, number of trustees, election | PMR 17(1), (6) |
| MR6 | Minutes show date, time, place, those present and their roles, proxies' authority, resolution texts and voting results, and go out within 7 days | PMR 27(2)(a); PMR 9(e) |
| MR7 | A trustee with a personal interest neither attends that item nor votes | PMR 6(3); PMR 14 |
| MR8 | A trustee interim resolution has no effect until confirmed at a quorate meeting or by all trustees in writing | PMR 13(4) |
| MR9 | Every decision that relies on a power records the rule relied on | PMR 21(3) (written trustee resolution powers); Monte Carlo lesson |
| MR10 | Trustees act within general meeting directions and restrictions | STSMA s7(1) |

### 8.5 Policies

- *When* `QuorumFailed` (general) *then* generate the adjourned-meeting notice for the same day next week.
- *When* `ResolutionPassed` *then* create actions with owners and due dates and enter the register.
- *When* a standing resolution reaches `reviewOn` *then* put it on the next trustee agenda with a law check.
- *When* `MeetingClosed` *then* start the 7-day minutes clock.
- *When* a special resolution passes with < 50% of total value *then* hold it 1 week and open the 7-day reconsideration window (PMR 20(9)).

---

## 9. Rules & Disputes

**Purpose.** Know the scheme's rules, change them properly, apply them the same way to everyone, grant and police consents, and take disputes through CSOS when the internal route fails.

### 9.1 Aggregates, entities, value objects

**RuleSet (A).** `managementRules`, `conductRules`: list of Rule (E): number, text, `source: PRESCRIBED | SCHEME`, flags (confers EUA; varies PQ effect; imposes financial or maintenance obligations, PMR 27(1)(b)), `certificateRef`, `effectiveFrom`. `consolidatedVersion` (PMR 27(1)(c)).

**RuleAmendment (A).** `ruleSet`, `changes`, `resolution` (unanimous for management rules, special for conduct rules, STSMA s10(2)), `formBLodgedOn` (≤ 10 days after the resolution, PMR 27(1)(a)), `attachments` (consolidated rules, signed minutes or round-robin record, resolution, notice, attendance register, PD 2025 cl 6.15), `csosStatus`, `referredBackOn` (amend within 30 business days, PD 2025 cl 7.14), `certificateIssuedOn` (effective from this date, STSMA s10(5)(d)), `ownersInformedOn` (≤ 7 business days, PD 2025 cl 6.17), `deliveredToAllOwners` (STSMA s10(6)).

**Consent (A).** `kind` (pet, PCR 1; parking outside bay, PCR 3; marking common property, PCR 4; external appearance, PCR 5; flammables, PCR 6; EUA structure, PMR 30; debit to levy account, PMR 25(5)), `requestedBy`, `section`, `decision`, `conditions` (with reference images: Zelrich, CSOS5461/FS/22), `validUntil`, `withdrawnOn`, `basis`.

**ConductCase (A).** `complaint` (who, when, evidence), `rule`, `notices` (first notice citing the rule; second notice with an invitation to a hearing), `hearing` (date, the person's side, witnesses), `decision`, `fine?` (only under a CSOS-approved fining rule, smaller than the monthly levy, after warning and second notice, PD 2025), `orderRef?`.

**Dispute (A).** `parties`, `subject`, `internalAttempt` (proof required, CSOS Act s40; PD 2025 cl 15.34–15.36), `csosRef`, `reliefSought: list of s39 prayers`, `lodgingResolution` (for the body corporate), `stage`, `order` (text, compliance date), `appealDeadline = delivery + 30 days` (s57), `enforcement` (Magistrate's Court via s56).

### 9.2 States

- **RuleAmendment:** `PROPOSED → RESOLVED → LODGED (≤ 10 days) → UNDER_QA → REFERRED_BACK → RELODGED → CERTIFIED (effective) → OWNERS_INFORMED → DELIVERED`; or `REJECTED`.
- **Consent:** `REQUESTED → GRANTED (with conditions) | REFUSED → (BREACHED → WITHDRAWN)`.
- **ConductCase:** `COMPLAINT → FIRST_NOTICE → SECOND_NOTICE_HEARING_INVITED → HEARD → DECIDED → (FINED) → COMPLIED | ESCALATED_TO_CSOS → ORDER → COMPLIED | VOTE_BARRED (PMR 20(2)(b))`.
- **Dispute:** `INTERNAL → LODGED (s38) → NOTICE_TO_PARTIES (s43–44) → CONCILIATION (s47) → RESOLVED | NON_RESOLUTION_CERTIFICATE → ADJUDICATION (s48–52) → ORDER (s54) | DISMISSED (s53) → APPEAL_WINDOW (30 days, s57) → FINAL → ENFORCED (s56)`.

### 9.3 Events

`RuleAmendmentResolved`, `FormBLodged`, `RuleReferredBack`, `RuleCertified`, `OwnersInformedOfRules`, `ConsentRequested`, `ConsentGranted`, `ConsentWithdrawn`, `ComplaintLogged`, `ConductNoticeSent`, `HearingHeld`, `FineImposed`, `DisputeLodged`, `ConciliationFailed`, `OrderGranted`, `OrderDismissed`, `AppealLodged`, `OrderEnforced`.

### 9.4 Invariants

| # | Invariant | Rule |
|---|---|---|
| RD1 | Rules are reasonable and apply equally to all owners | STSMA s10(3) |
| RD2 | Management rules change by unanimous resolution; conduct rules by special resolution; conduct rules may not conflict with management rules | STSMA s10(2); Regs reg 6(6) |
| RD3 | An amendment is unenforceable until CSOS issues the s10 certificate | STSMA s10(5)(d); PD 2025 cl 6.18 |
| RD4 | Form B lodged within 10 days of the resolution | PMR 27(1)(a) |
| RD5 | Rules delivered to every new owner and occupier; amended rules to all owners; copies on request within 5 days | STSMA s10(6); PMR 27(5) |
| RD6 | No fine without a CSOS-approved fining rule and due process; no fine equal to or more than the monthly levy; no rule that denies access, blocks votes or charges interest above the NCA maximum for arrears | PD 2025 undesirable rules (law.md §4) |
| RD7 | An application to void a decision within 60 days; appeal on a question of law within 30 days of the order | CSOS Act s41, s57 |
| RD8 | Internal dispute resolution attempted before CSOS, unless an exception applies | CSOS Act s40; PD 2025 |
| RD9 | Consents state their conditions in writing; a breach of condition allows withdrawal | PCR 1, 5; Zelrich |

### 9.5 Policies

- *When* `RuleAmendmentResolved` *then* start the 10-day Form B clock and assemble the attachments.
- *When* `RuleCertified` *then* inform owners within 7 business days and deliver the consolidated rules.
- *When* a body corporate dispute is to be lodged *then* require a lodging resolution and the evidence pack (statement history, notices, resolutions).
- *When* `OrderGranted` against a member for money and unpaid *then* set the member's vote bar on ordinary resolutions (PMR 20(2)(a)) and, if a trustee, flag disqualification (PMR 6(4)).

---

## 10. Records & Compliance

**Purpose.** Keep the scheme's own records in the scheme's hands, for as long as the law says, open to those entitled to see them and closed to those who are not, and make the year's statutory work arrive on time.

### 10.1 Aggregates, entities, value objects

**Record (A).** `kind` (minutes, resolution, statement, invoice, contract, policy, claim form, certificate, order, correspondence, tax return, AFS, MRRP, rules, sectional plan), `relatesTo` (any aggregate), `date`, `retainUntil` (financial records 6 years after the transaction completes, PMR 26(3)), `containsPersonalInfo`, `accessLog` (POPIA).

**Register (projection).** The PMR 27(2) lists: trustees, members and tenants (names, ID or passport numbers masked by default, addresses, phone, email); sections (kind, PQ, owner); EUAs; bondholders; development rights.

**Obligation (A).** One per row of `obligations.csv` that applies to the scheme: `id` (OB001–OB117), `rule`, `who`, `trigger` (date or event), `deadline`, `threshold`, `status: UPCOMING → DUE → DONE | OVERDUE | NOT_APPLICABLE`, `evidence: RecordRef`.

**AnnualCycle (A), one per financial year.** The calendar.csv events from month −3 to +12: MRRP update, valuation check, budgets and reserve test, insurance review, year-end close, auditor handover, audit within 4 months (PMR 26(5)(d)), AGM within 4 months (PMR 17(1)), AFS with the PMR 26(1)(c) analyses, CSOS annual return CS 2 within 4 months with AFS, draft AGM minutes, resolution and levy schedule (CSOS Regs reg 18(1); PD 2025 cl 14.3), Form CS 1A on trustee change, ITR14 (IN64 para 12.1), records retention sweep.

**AccessRequest (A).** `requester` (member, bondholder, or their authorised person), `receivedOn`, `records`, `deadline` (10 days; rules 5 days, PMR 27(4)–(5)), `fee` (reasonable copying fee except for rules, PMR 27(6)), `redactions` (POPIA), `state: RECEIVED → PREPARED → PROVIDED | REFUSED(reason)`.

**Handover (A).** `from` (outgoing trustee or managing agent), `to`, `deadline` (10 days for an agent or employee, PMR 27(7)), `checklist` (bank mandates, passwords, records, open arrears cases, open claims, open actions, standing resolutions, delegations), `state`.

**MonthEndPack (read model).** Built from events in all ten contexts and frozen when issued: levy roll, receipts and unallocated items, owner ledgers total, age analysis, both bank reconciliations, CSOS levy control, budget against actual, open claims, payments released, resolutions and actions, the next 90 days of obligations; with the cross-context checks X1–X8 (§12). It changes nothing.

**AuditPack (V).** Bank statements and reconciliations for both accounts, levy roll and owner ledgers, age analysis, creditors (municipal debts prominent), reserve per MRRP item with % funded and shortfall, insurance premiums, claims and expiry dates, amounts due to CSOS (PMR 26(1)(c)); auditor independent of the preparer (PMR 26(5)(a)).

### 10.2 States, events, invariants, policies

States: Obligation and AccessRequest as above; Handover `OPENED → IN_PROGRESS → COMPLETE | OVERDUE`; AnnualCycle `OPEN → AGM_PACK → AGM_HELD → RETURN_FILED → CLOSED`.

Events: `ObligationDue`, `ObligationMet`, `ObligationOverdue`, `AccessRequested`, `RecordsProvided`, `HandoverStarted`, `HandoverCompleted`, `AuditCompleted`, `AfsSigned`, `CsosReturnFiled`, `TaxReturnFiled`, `RecordsPurged`.

| # | Invariant | Rule |
|---|---|---|
| RC1 | Proper books with individual member accounts; all amounts recovered from members disclosed | PMR 26(1)(a) |
| RC2 | Financial records kept 6 years after the transaction completes | PMR 26(3) |
| RC3 | Audited AFS presented within 4 months of year-end; audit complete within 4 months; auditor independent | PMR 26(4)–(5) |
| RC4 | CSOS annual return within 4 months of year-end | CSOS Act s59(b); CSOS Regs reg 18(1) |
| RC5 | Records available within 10 days of a written request (rules within 5) | PMR 27(4)–(5) |
| RC6 | An outgoing agent or employee hands over all records within 10 days | PMR 27(7) |
| RC7 | Records may be electronic if easily converted to writing | PMR 27(8) |
| RC8 | Personal information processed lawfully; ID numbers masked; access logged | POPIA (OB117 `[details UNVERIFIED]`) |

Policies: *when* any obligation's trigger fires *then* create the task with its rule and deadline; *when* a trustee leaves *then* open a Handover; *when* the 6-year retention passes *then* propose purge (never automatic).

---

## 11. Communication

**Purpose.** Get the right document to the right person at the address the law recognises, and be able to prove it.

### 11.1 Aggregates, entities, value objects

**Communication (A).** `kind` (levy notice, statement, reminder, final notice, meeting notice, minutes, excess request, repair demand, consent decision, conduct notice, general news), `audience` (one owner, all owners, all occupiers, bondholders, trustees), `content`, `legalBasis: RuleRef?`, `sourceAggregate`.

**Delivery (E).** `recipient`, `address: ServiceAddress` (owner: primary section unless they elected another address, PMR 4(5); occupier: the section, PMR 4(6)), `channel` (hand, registered post, email, fax, portal), `sentAt`, `proof` (signature, registered-post slip, email log), `state: QUEUED → SENT → DELIVERED | BOUNCED → RETRIED`.

**Statement (V).** Per owner per month: opening balance, each charge by type with its basis, receipts with dates, interest with rate and resolution, closing balance, ageing; available on request in full (PMR 25(7)).

**OwnerView (projection).** What an owner may see: their statement, notices, minutes, budgets, rules, the scheme's fund balances; never another owner's arrears (LC14).

### 11.2 Invariants and policies

| # | Invariant | Rule |
|---|---|---|
| CM1 | Notices go to each person's service address; an email address counts only if the member elected it in writing | PMR 4(5)–(6); PMR 15(6) |
| CM2 | Special and unanimous resolution notices go by hand or registered post, with email only in addition, unless the member elected email `[CONFLICT, law.md §1 s6]` | STSMA s6(3)–(4) |
| CM3 | Debts are communicated to the debtor only; arrears are never posted to an owners' group | POPIA; TPN 2024 |
| CM4 | Every legally required notice keeps proof of delivery | PMR 15(8) (a reasonable attempt saves a vote); PMR 25(2) |

Policies: *when* a Delivery bounces *then* retry on the next valid address and tell the trustee; *when* an owner changes their service address in writing *then* record the evidence and the effective date (PMR 4(5)).

---

## 12. Cross-context rules and the event backbone

**The events that cross contexts** (publisher → subscribers):

| Event | From | To |
|---|---|---|
| `QuotaImported`, `OwnershipTransferred`, `OccupancyStarted`, `TrusteeLeftOffice` | Scheme & Ownership | Levies, Funds (mandates), Meetings (voters' roll, quorum), Records (registers, handover), Communication |
| `BudgetApproved`, `ReserveTestRun` | Plan & Reserve | Levies (schedule), Funds (budget lines as funding basis) |
| `ResolutionEffective` | Meetings & Resolutions | every context: each decision is a basis somewhere |
| `LevyRunPosted` | Levies | Funds (CSOS control, reserve transfer), Communication (statements) |
| `ReceiptAllocated` | Funds | Levies (account, arrears state) |
| `FinalNoticeExpired`, `RecoveryAuthorised` | Levies | Meetings (agenda), Rules & Disputes (CSOS application) |
| `OrderGranted` | Rules & Disputes | Levies (settle, vote bar), Scheme (trustee disqualification), Maintenance (repair deadline) |
| `IncidentReported`, `ResponsibilityDetermined` | Maintenance | Insurance (claim), Levies (no posting) |
| `ClaimApproved`, `ClaimSettled`, `ExcessRequested` | Insurance | Funds (control account, fund), Meetings (AOL resolution), Communication |
| `PaymentReleased` | Funds | Maintenance (work order paid), Insurance (claim control), Plan (plan item spend) |
| `ObligationDue` | Records | Meetings (agenda), Communication (reminders) |

**The invariants that only hold across contexts.**

| # | Invariant | Contexts | Rule |
|---|---|---|---|
| X1 | Levy roll total = Σ owner charges = budget ÷ 12 per fund | Levies ↔ Plan | STSMA s3(1)(e)–(f); PMR 24 |
| X2 | Levy receipts = levy credits on the bank statement; unallocated listed | Levies ↔ Funds | PMR 21(4); PMR 26(1)(a) |
| X3 | Owner ledgers total = control total = age analysis | Levies ↔ Records | PMR 26(1)(c)(i) |
| X4 | Reserve levies raised reach the reserve bank account under the transfer policy | Levies ↔ Funds | PMR 24(3)(a); PMR 26(1)(b) |
| X5 | Every posting, payment and notice points to a resolution, rule, consent or order that was effective on its date | all ↔ Meetings | STSMA s3(2); PMR 21(3); PMR 25(5) |
| X6 | Σ PlanItem past contributions = reserve fund balance | Plan ↔ Funds | PMR 26(1)(c)(iv) |
| X7 | Fidelity cover ≥ reg 15(3) minimum computed from the reserve and the budget | Insurance ↔ Plan ↔ Funds | CSOS Regs reg 15(3) |
| X8 | Claim control nets to zero; excess never on a levy account without consent | Insurance ↔ Funds ↔ Levies | PMR 23(2)(b); PMR 25(5) |

---

## 13. Putting the one case through the model

The November 2026 month at Mopanie Gardens (`one-case.md`, all amounts **sample**), step by step. Sections 2 to 12 above already show the model **after** the changes in §14; this walk records how the first version met the case. Each row is a command on an aggregate, the events it emits and the invariants it must pass. The last column says whether the first version of the model handled it (**fits**) or not (**M-number**, explained in §14).

| # | Date | What happens in the case | Command → aggregate (context) | Events | Invariants checked | Fit |
|---|---|---|---|---|---|---|
| 1 | 25–26 Jun | Trustees raise FY2026/27 levies; levy notice sent; interest resolution; delegations | `RaiseContributions` → LevySchedule (Levies); `SendLevyNotice`; `AdoptInterestRule` → InterestRule; `GrantDelegation` → Delegation (Funds) | `LevyScheduleApproved`, `LevyNoticeSent`, `ResolutionEffective` ×3, `DelegationGranted` | LC1, LC3, LC5, FB6, MR9 | fits |
| 2 | 1 Nov (Sun) | Levy run: 24 sections × admin + reserve + CSOS = R47,760 | `PostLevyRun(Nov)` → LevyRun (Levies) | `LevyRunPosted(47,760)`, 72 × `ChargePosted`, `CsosLevyAccrued(560)` | SO1, LC1, LC2, X1 (40,000 = 480,000/12; 7,200 = 86,400/12) | **M1** (due date on a Sunday), **M8** (CSOS levy as income) |
| 3 | 2 Nov | 23 credits land; insurance debit order R10,000 | `ImportStatement` → StatementImport (Funds) | `StatementImported` | FB1 | fits |
| 4 | 3 Nov | 21 matched by reference; section 3 part, section 22 over | `AllocateReceipt` ×21 → OwnerAccount (Levies) | `ReceiptAllocated` ×21, `CreditCreated(22, 490)` | LC10 | **M4** (negative balance) |
| 5 | 3–5 Nov | "MG81" suggested → section 18; "NOV LEVY" confirmed → section 11 | `SuggestMatch`, `ConfirmAllocation` (value date 2 Nov) | `ReceiptSuggested`, `ReceiptAllocated` ×2 | LC6, X2 | **M2** (value date), **M3** (unallocated list) |
| 6 | 4 Nov | Reminders to sections 3 and 7 | `RunCollectionStep(REMINDER)` → OwnerAccount; `Send` → Communication | `ReminderSent` ×2 | LC14, CM1, CM3 | fits (after M3: reminders held until unallocated reviewed) |
| 7 | 5 Nov | Four contract payments, loaded by one trustee, released by another | `ProposePayment`, `ApprovePayment`, `ReleasePayment` → Payment (Funds) | `PaymentReleased` ×4 | FB5, FB6 | **M14** (delegation cap) |
| 8 | 10 Nov | Reserve transfer R7,200 | `TransferToReserve` → InterFundTransfer (Funds) | `ReserveTransferMade(7,200)` | FB2, FB3, X4 | **M9** (raised vs collected) |
| 9 | 10 Nov | Final notice to section 7: R3,340 + R39.39 to date, R1.68 a day, 14 days | `GiveFinalNotice` → OwnerAccount (Levies); `Send` → Communication | `FinalNoticeGiven`, `Delivery.SENT` | LC5, LC9, CM1, CM4 | **M5** (trigger), **M6** (accrual vs posting), **M15** (owner, not tenant) |
| 10 | 12 Nov | Geyser bursts in section 14; damage to section 9; made safe; reported | `ReportIncident` → Incident (Maintenance) | `IncidentReported`, `IncidentMadeSafe`, `ResponsibilityDetermined(geyser: owner 14, PMR 31(1))` | MW2, MW3 | **M11** (two sections, one event) |
| 11 | 12 Nov | Policy checked; claim lodged with broker | `OpenClaim` → Claim (Insurance) | `ClaimLodged` | IC1 | fits |
| 12 | 13–17 Nov | Plumber replaces geyser with CoC; quote for ceiling; assessor | `AddClaimDocument` ×n; `FileCertificate` → Component | `CertificateFiled`, `QuoteReceived` | — | fits |
| 13 | 16 Nov | Section 3 pays R670 | `AllocateReceipt` | `ReceiptAllocated`, account `CURRENT` | LC6 | fits |
| 14 | 20 Nov | Municipal account R6,000 | `ProposePayment` … `ReleasePayment` | `PaymentReleased` | FB5, FB6 | fits (after M14) |
| 15 | 24 Nov | Final notice expires unpaid | (clock) → OwnerAccount | `FinalNoticeExpired` | LC9 | fits |
| 16 | 25 Nov | Insurer approves: 18,200 − 2,000 = 16,200 | `RecordApproval` → Claim | `ClaimApproved(18,200, 2,000)` | IC6 | **M12** (which fund; claim control) |
| 17 | 26 Nov | Trustee meeting: five resolutions; AOL signed by two trustees; excess requested | `HoldMeeting`, `PassResolution` ×5 → Meeting, Resolution (Meetings); `SignAol` → Claim; `RequestExcess` → ExcessRecovery | `QuorumAchieved`, `ResolutionPassed` ×5, `AolSigned`, `ExcessRequested` | MR2, MR6, MR7, FB7, IC6, IC7 | **M10** (excess not a levy), **M13** (AOL needs two signatures), **M20** (conditional resolution), **M16** (vote of section 7) |
| 18 | 27 Nov | Plumber paid R11,800 against the claim | `ReleasePayment` (fundingBasis = ClaimRef) | `PaymentReleased` → Claim control | FB6, IC11 | **M12** |
| 19 | 30 Nov | Interest posted: section 7 R48.79, section 3 R4.36; bank interest admin R300, reserve R780; charges R400 | `PostInterest` → OwnerAccount; `ImportStatement` | `InterestPosted` ×2, `BankInterestReceived` ×2, `BankChargesDebited` | LC5, LC6, FB3 (reserve interest to reserve) | **M7** (small interest, uniformity) |
| 20 | 30 Nov | Month closes: ledgers, ageing, both bank recs | `CloseMonth` | `AccountReconciled` ×2 | LC10, FB8, X2, X3 | fits |
| 21 | 1 Dec | Month-end pack issued | `IssuePack` → MonthEndPack (Records) | `PackIssued` | X1–X8 | **M19** (pack is a projection), **M18** (minutes not yet out) |
| 22 | 3 Dec | Minutes distributed; excess proof due | `DistributeMinutes` → Meeting; clock → ExcessRecovery | `MinutesDistributed` | MR6, IC6 | fits |
| 23 | — | Standing resolutions TR-2026-06/07/08 carried into the pack with no review date | — | — | — | **M17** (review dates) |

The month's numbers pass every cross-context invariant: X1 levy roll 47,760.00 = 40,000 + 7,200 + 560; X2 receipts 46,580.00 = credits 46,880.00 − interest 300.00, unallocated 0.00; X3 owner ledgers 1,694.24 + 47,760.00 + 53.15 − 46,580.00 = 2,927.39 = age analysis; X4 reserve 7,200 raised = 7,200 transferred; X6 MRRP past contributions 96,000 = reserve at 28 Feb 2026; X7 fidelity 250,000 ≥ 216,900; X8 claim control 11,800 + 6,400 = 16,200 + 2,000.

---

## 14. Where the case did not fit, and how the model changed

| # | The misfit | What the case showed | Change to the model | Rule |
|---|---|---|---|---|
| M1 | **Due date fixed at the 1st** | 1 November 2026 was a Sunday; every owner "paid late" on Monday 2 November | `Charge` now has `chargeDate` and `dueDate`; the due date comes from a `DueDateRule` stated in the levy notice ("next business day") | PMR 25(1)(b) (the notice specifies the due date) |
| M2 | **Interest from the match date** | Sections 11 and 18 paid on time with bad references and were matched 1–3 days later | `Allocation.valueDate` (the bank's date) drives interest and arrears; `allocatedOn` is kept only for audit | PMR 21(3)(c) ("overdue amount") |
| M3 | **No home for unmatched money** | Two credits sat between "received" and "allocated" | New entity `UnallocatedReceipt`, visible to all trustees; collection steps wait until it is reviewed | PMR 26(1)(a)(ii); CSOS on referencing (money.md §4.1) |
| M4 | **Owner balance assumed ≥ 0** | Section 22 overpaid R490 | Balance may be negative (a credit); `CreditCreated` event; refund only by trustee decision, separate from the bar on refunding levied contributions | PMR 21(2)(b) `[refund practice not in data]` |
| M5 | **Final notice on the second missed month** | Section 7 missed October with only a reminder; the 14-day clock could not start until 10 November | Default CollectionPolicy gives the final notice at the **first** missed payment; a scheme may choose a later step, but recovery states are guarded by "final notice given and 14 days passed", and Tally shows what each month's delay costs | PMR 25(2) ("If payment is late... must send a final notice"); OB029 |
| M6 | **Interest only as a month-end posting** | The final notice needs interest "at the date of the notice" and "daily" | New value object `InterestAccrual` (accrued to date, daily amount) separate from the posted `INTEREST` charge; `InterestRule` gained `dayCount`, `accrualStart`, `postingDay`; check that accrued + daily × remaining days = the posting | PMR 25(2)(b)(i)–(ii); PMR 21(3)(c) |
| M7 | **Tiny interest amounts tempt waivers** | Section 3 owed R4.36 interest after paying the levy in full | `CollectionPolicy.appliesToAll`; a waiver is a recorded trustee decision applied to everyone in the same position | STSMA s10(3); money.md §4.4 |
| M8 | **CSOS levy posted as admin income** | R560 charged, prepaid to CSOS on 29 Oct for a quarter of CSOS's own year | New aggregate `CsosLevyControl` (liability or prepayment) on CSOS quarters (Apr–Mar); `CSOS_LEVY` charge type outside the levy-income account; due dates configurable | CSOS Regs reg 11; Levy Regs reg 2; PD 2025 cl 11.40 `[CONFLICT]` |
| M9 | **Reserve transfer amount undefined** | Section 7 did not pay his R252 reserve share; was it transferred? | Scheme setting `reserveTransferBasis: RAISED | COLLECTED`; `InterFundTransfer` and `Fund.interFundBalance` record any gap | PMR 24(3)(a); PMR 26(1)(b) |
| M10 | **Excess posted to the levy account** | The first model followed claims-process.csv step 11 ("Levy-account debit") | Excess lives in `ExcessRecovery` inside `Claim`; routes `PAID_DIRECT`, `CONSENTED_DEBIT` (needs a `Consent`), `ORDER`; `ChargeType` became a closed list that rejects anything else | PMR 25(5); PMR 23(2)(b) |
| M11 | **One section per claim** | One burst damaged section 14 (origin) and section 9 (affected) | `Incident.originLocation` + `affected[]`; one Claim per incident; `excessPayer` set by the responsibility rule and the schedule's wording (per event or per section) | PMR 23(2)(b); PMR 31(1); client-list item 19 |
| M12 | **Claim money had no fund or account** | The plumber was paid before the insurer paid; the geyser is not a budget line | `Claim.controlAccount` and `Claim.settlementFund`; `Payment.fundingBasis` accepts a `ClaimRef`; the claim nets to zero at close | PMR 24(3)(b); claims-process.csv step 12 |
| M13 | **AOL treated as a trustee's own act** | The insurer needed a signed acceptance of loss | Any document signed for the body corporate gets a `SignatureRequirement` (two trustees, or trustee + managing agent) and a `ResolutionRef` | PMR 10(1)(b) |
| M14 | **"Two trustees" without limits** | Payments went through without checking a written cap | New aggregate `Delegation` (power, maximum amount, conditions, resolution); payments beyond a cap or with no funding basis route to a resolution | PMR 21(3)(g) |
| M15 | **Notices to "the occupant"** | Section 7 is let; the debt is the owner's | `Ownership` and `Occupancy` are separate; debts go to the owner's service address; occupiers get occupier matters only; the lawful route to the rent is a CSOS s39(1)(f) order | PMR 4(5)–(6); CSOS Act s39(1)(f); Parklands |
| M16 | **Arrears removed the vote** | The first `OwnerAccount` set a voting bar on `IN_ARREARS` | `votingBar` is derived only from an unpaid judgment or order, and only for ordinary resolutions | PMR 20(2)(a); PD 2025 undesirable rules |
| M17 | **Standing resolutions never reviewed** | TR-2026-06/07/08 run all year with no review | `Resolution.reviewOn` and `LawCheck`; a review event puts them on the agenda | Parklands (stories.md §B) |
| M18 | **Pack assumed minutes were out** | The 26 Nov meeting's minutes were due on 3 Dec, after the 1 Dec pack | `Minutes.distributedOn`; the pack shows each decision as "minuted, distribution due …" | PMR 9(e) |
| M19 | **Month-end pack modelled as an aggregate** | The pack only reads from eight contexts and must not change them | `MonthEndPack` is a **read model** in Records & Compliance, built from events and frozen at issue, with the X1–X8 checks | PMR 26(1)(a); good practice |
| M20 | **Resolutions assumed unconditional** | TM-2026-11/3 authorises a CSOS application only if no arrangement is signed by 7 December | `Resolution.condition` and `effectiveWhen`; the dependent action waits for the condition | CSOS Act s38; csos-cases.md lesson 11 |

**What did not need to change.** The two-fund, two-account structure; PQ-based apportionment; the reserve test; the claim lifecycle steps from `claims-process.csv`; quorum and minutes rules; the resolution register. The case touched all of them and they held.

**What the case did not exercise** (to test with the next case): a special levy, an interim 10% increase and back-dated adjustment, a transfer with clearance certificate, a CSOS dispute through to an order, a rule amendment through to the s10 certificate, an AGM with a failed quorum, a reserve payment under PMR 24(5)(b), a managing-agent scheme.

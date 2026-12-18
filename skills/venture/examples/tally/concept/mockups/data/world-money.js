/* world-money.js — bank accounts, funds, budgets, levy schedules and notices, interest rule, collection policy, delegations,
 * final notices, arrears files, the arrangement, the CSOS application pack, clearance, the month-end packs.
 * SAMPLE DATA (fictional scheme, sample amounts). Transactions themselves are in world-ledgers.js (generated). */
window.WORLD = window.WORLD || {};
Object.assign(window.WORLD, {
  bankAccounts: [
    { id: 'BA-ADMIN', fund: 'ADMIN', bank: 'org-fnb', product: 'FNB Business Current Account (interest-bearing)', holderName: 'Body Corporate of Mopanie Gardens', accountNo: '62•• ••• 4418', branchCode: '250655', interestBearing: true, rule: 'PMR 21(4); PMR 26(1)(b)', openingBalance: { date: '2026-03-01', amount: 18514.93, source: 'Audited AFS FY2025/26 (bank at 28 Feb 2026)' }, balanceAt: { '2026-10-31': 42315.00, '2026-11-30': 38295.00 }, importFormat: 'FNB CSV (daily)', lastImport: '2026-12-17T07:12:00+02:00',
      mandate: { dualAuthorisation: true, signatories: ['per-lerato-mokoena', 'per-pieter-vanwyk', 'per-anele-dube'], loaders: ['per-pieter-vanwyk', 'per-anele-dube', 'per-lerato-mokoena'], releasers: ['per-lerato-mokoena', 'per-pieter-vanwyk', 'per-anele-dube'], debitOrders: [{ payee: 'org-kudu-insurance', amount: 10000, day: 'first business day', resolution: 'TR-2026-02' }], lastChanged: '2026-06-29', change: 'Johan Pretorius removed, Anele Dube added (TM-2026-06/3)' },
      viewers: ['per-lerato-mokoena', 'per-pieter-vanwyk', 'per-anele-dube', 'per-kgomotso-ledwaba'] },
    { id: 'BA-RESERVE', fund: 'RESERVE', bank: 'org-fnb', product: 'FNB Business Call Account (interest-bearing; tiered rate)', holderName: 'Body Corporate of Mopanie Gardens', accountNo: '62•• ••• 7730', branchCode: '250655', interestBearing: true, rule: 'PMR 21(4); PMR 26(1)(b); PMR 21(3)(d)', openingBalance: { date: '2026-03-01', amount: 96000.00, source: 'Audited AFS FY2025/26 (reserve at 28 Feb 2026)' }, balanceAt: { '2026-10-31': 157500.00, '2026-11-30': 165480.00 }, rateNote: 'Moved to the higher tier from 1 Nov 2026 once the balance passed R150,000 (sample), so November interest is R780', importFormat: 'FNB CSV (monthly)', lastImport: '2026-12-11T08:01:00+02:00',
      mandate: { dualAuthorisation: true, signatories: ['per-lerato-mokoena', 'per-pieter-vanwyk', 'per-anele-dube'], note: 'Payments out of the reserve account need a trustee resolution and an MRRP item, or an urgent-expense resolution (PMR 24(5)); never under a delegation (D1).' },
      viewers: ['per-lerato-mokoena', 'per-pieter-vanwyk', 'per-anele-dube', 'per-kgomotso-ledwaba'] },
  ],

  funds: [
    { id: 'FUND-ADMIN', kind: 'ADMIN', bankAccount: 'BA-ADMIN', purpose: 'Operating costs (PMR 24(1)); receives all income that is not reserve income (PMR 24(3))' },
    { id: 'FUND-RESERVE', kind: 'RESERVE', bankAccount: 'BA-RESERVE', purpose: 'MRRP items and urgent expenditure (PMR 24(2), (5)); receives reserve levies, reserve interest and insurance proceeds for property the body corporate maintains (PMR 24(3))' },
  ],
  interFund: {
    basis: 'RAISED (TR-2026-08): the full reserve levy raised is transferred each month; the admin fund carries any reserve levy not yet collected.',
    balances: [
      { asAt: '2026-10-31', reserveOwesAdmin: 252.00, why: 'Section 7: October reserve levy R252.00 transferred but not collected' },
      { asAt: '2026-11-30', reserveOwesAdmin: 504.00, why: 'Section 7: October and November reserve levies (2 x R252.00)' },
      { asAt: '2026-12-17', reserveOwesAdmin: 1116.00, why: 'Section 7 November R252.00 + December R252.00; sections 12 and 15 December R306.00 each (section 15\'s probably sitting in UNR-2026-12-01)' },
    ],
    auditNote: 'Reported by the auditor under PMR 26(5)(c)(ii) (money.md 5.2).',
  },

  budgetLines: [
    { id: 'BL-INS', name: 'Insurance premium: buildings, public liability, fidelity', fund: 'ADMIN', behaviour: 'FIXED', timing: 'MONTHLY', annual: 120000, monthly: 10000 },
    { id: 'BL-ELEC', name: 'Electricity: common areas', fund: 'ADMIN', behaviour: 'VARIABLE', timing: 'MONTHLY', annual: 36000, monthly: 3000 },
    { id: 'BL-WATER', name: 'Water: common', fund: 'ADMIN', behaviour: 'VARIABLE', timing: 'MONTHLY', annual: 24000, monthly: 2000 },
    { id: 'BL-REFUSE', name: 'Refuse removal', fund: 'ADMIN', behaviour: 'FIXED', timing: 'MONTHLY', annual: 12000, monthly: 1000 },
    { id: 'BL-SECURITY', name: 'Security (armed response, gate)', fund: 'ADMIN', behaviour: 'CONTRACT', timing: 'MONTHLY', annual: 60000, monthly: 5000 },
    { id: 'BL-GARDEN', name: 'Garden services', fund: 'ADMIN', behaviour: 'CONTRACT', timing: 'MONTHLY', annual: 54000, monthly: 4500 },
    { id: 'BL-CLEAN', name: 'Cleaning services', fund: 'ADMIN', behaviour: 'CONTRACT', timing: 'MONTHLY', annual: 42000, monthly: 3500 },
    { id: 'BL-PEST', name: 'Pest control', fund: 'ADMIN', behaviour: 'PERIODIC', timing: 'MAR, DEC', annual: 4800 },
    { id: 'BL-RM-GEN', name: 'Repairs and maintenance: general', fund: 'ADMIN', behaviour: 'AS_INCURRED', annual: 24000, commonPropertyRM: true },
    { id: 'BL-RM-PLUMB', name: 'Repairs and maintenance: plumbing', fund: 'ADMIN', behaviour: 'AS_INCURRED', annual: 12000, commonPropertyRM: true },
    { id: 'BL-RM-ELEC', name: 'Repairs and maintenance: electrical', fund: 'ADMIN', behaviour: 'AS_INCURRED', annual: 9000, commonPropertyRM: true },
    { id: 'BL-RM-GATES', name: 'Repairs and maintenance: security and gates', fund: 'ADMIN', behaviour: 'AS_INCURRED', annual: 9000, commonPropertyRM: true },
    { id: 'BL-RM-FIRE', name: 'Repairs and maintenance: fire equipment', fund: 'ADMIN', behaviour: 'ANNUAL', timing: 'JUN', annual: 3000, commonPropertyRM: true },
    { id: 'BL-AUDIT', name: 'Audit fee (PMR 26(4)-(5))', fund: 'ADMIN', behaviour: 'ANNUAL', timing: 'JUL', annual: 18000 },
    { id: 'BL-BOOKKEEPING', name: 'Accounting / bookkeeping fee', fund: 'ADMIN', behaviour: 'CONTRACT', timing: 'MONTHLY', annual: 30000, monthly: 2500 },
    { id: 'BL-TAX', name: 'Income tax return fee (ITR14; IN64 para 12.1)', fund: 'ADMIN', behaviour: 'ANNUAL', timing: 'AUG', annual: 1500 },
    { id: 'BL-BANK', name: 'Bank charges', fund: 'ADMIN', behaviour: 'FIXED', timing: 'MONTHLY', annual: 4800, monthly: 400 },
    { id: 'BL-LEGAL', name: 'Legal and collection costs (recoverable only as PMR 25(4) allows)', fund: 'ADMIN', behaviour: 'AS_INCURRED', annual: 6000 },
    { id: 'BL-PRINT', name: 'Printing, stationery, postage, meetings', fund: 'ADMIN', behaviour: 'AS_INCURRED', annual: 3000 },
    { id: 'BL-CONSUMABLES', name: 'Consumables', fund: 'ADMIN', behaviour: 'AS_INCURRED', annual: 2400 },
    { id: 'BL-SUNDRY', name: 'Sundry / contingency', fund: 'ADMIN', behaviour: 'AS_INCURRED', annual: 8100 },
    { id: 'BL-INT-ADMIN', name: 'Less: interest received on the admin account', fund: 'ADMIN', kind: 'INCOME', annual: -3600 },
  ],

  budgets: [
    { id: 'BUD-2026-27-ADMIN', fund: 'ADMIN', financialYear: 'FY2026/27', state: 'IN_FORCE', approvedAt: 'AGM-2026-04', approvedOn: '2026-06-18', expenditure: 483600, otherIncome: 3600, levyRequired: 480000, monthlyLevy: 40000, commonPropertyRM: 57000, lines: 'budgetLines', sanityChecks: ['Insurance 24.8% of expenditure (published large-scheme example 5.6%, figures.csv F075: different scale, sense check only)', 'Admin rate R20 per m² per month (R40,000 / 2,000 m²)'], increaseOnLastYear: '6.2% (admin contributions FY2025/26 R452,000)' },
    { id: 'BUD-2026-27-RESERVE', fund: 'RESERVE', financialYear: 'FY2026/27', state: 'IN_FORCE', approvedAt: 'AGM-2026-04', approvedOn: '2026-06-18', contribution: 86400, monthly: 7200, plannedSpend: 0, reserveTest: 'RT-2026-27', planSum: 86400, floor: 72000, note: 'R86,400 (plan) is higher than R72,000 (Reg 2(a) floor), so the reserve budget is R86,400. Reserve levy = 18% of the admin levy.' },
    { id: 'BUD-2025-26', fund: 'BOTH', financialYear: 'FY2025/26', state: 'CLOSED', adminContributions: 452000, reserveContributions: 72000, reserveAt28Feb: 96000, note: 'Carried over March-June 2026 under PMR 25(3); no interim increase (TR-2026-01).' },
    { id: 'BUD-2027-28-ADMIN-DRAFT', fund: 'ADMIN', financialYear: 'FY2027/28', state: 'DRAFT', draftedBy: 'per-pieter-vanwyk', due: 'January 2027 (calendar month -2)', expenditure: 522000, otherIncome: 3600, levyRequired: 518400, monthlyLevy: 43200, commonPropertyRM: 62000,
      changes: [
        { line: 'BL-INS', from: 120000, to: 134400, why: 'Broker\'s indication +12% (claims history, higher sum insured after the March 2027 valuation)' },
        { line: 'BL-ELEC', from: 36000, to: 39600, why: 'Tshwane tariff step 1 Jul 2027 (estimate +9%)' },
        { line: 'BL-WATER', from: 24000, to: 26900, why: 'Tshwane water tariff (estimate +12%)' },
        { line: 'BL-REFUSE', from: 12000, to: 12700, why: 'Tariff' },
        { line: 'BL-SECURITY', from: 60000, to: 63000, why: 'Contract escalation 5% from Sep 2027' },
        { line: 'BL-GARDEN', from: 54000, to: 56700, why: 'Contract escalation 5%' },
        { line: 'BL-CLEAN', from: 42000, to: 44100, why: 'Contract escalation 5%' },
        { line: 'BL-RM-GEN', from: 24000, to: 27000, why: 'Actual FY2026/27 to date R7,000 + gutters; keep a buffer' },
        { line: 'BL-RM-PLUMB', from: 12000, to: 14000, why: 'Ageing common drains (WO-2026-013)' },
        { line: 'BL-BOOKKEEPING', from: 30000, to: 32400, why: 'Bookkeeper\'s fee +8% from March 2027' },
        { line: 'BL-PRINT', from: 3000, to: 3200, why: 'AGM printing and registered post' },
        { line: 'BL-AUDIT', from: 18000, to: 19500, why: 'Auditor\'s engagement letter' },
        { line: 'BL-SUNDRY', from: 8100, to: 8000, why: 'Rounded' },
      ],
      perSection: { '70': { now: 1670.00, next: 1849.43, admin: 1512.00, reserve: 317.19, csos: 20.24 }, '85': { now: 2030.00, next: 2247.88, admin: 1836.00, reserve: 385.16, csos: 26.72 }, '105': { now: 2510.00, next: 2779.14, admin: 2268.00, reserve: 475.78, csos: 35.36 } },
      increase: 'About +10.7% per section against the R47,760 roll. An interim increase at year-end is capped at 10% (PMR 21(3)(b)).',
      roundingNote: 'Draft reserve R108,750 a year = R9,062.50 a month; the 24 rounded reserve levies total R9,062.56, so the rounding policy must place 6 cents (money.md 3.1).',
      note: 'Draft only, estimates. Per-section figures use the draft admin levy and the draft reserve test (RT-2027-28-DRAFT). To be tested and tabled in the AGM pack.' },
  ],
});

/* ---------- levy schedules, the levy notice, certificates ---------- */
Object.assign(window.WORLD, {
  levySchedules: [
    { id: 'LS-FY2025-26', financialYear: 'FY2025/26', state: 'CLOSED', carriedForward: { from: '2026-03-01', to: '2026-06-30', rule: 'PMR 25(3)', resolution: 'TR-2026-01' }, adminLevyTotal: 37666.60, reserveLevyTotal: 6000.00, csosLevyTotal: 513.40, monthlyTotal: 44180.00, raisingResolution: 'TR-2025-05',
      perSize: [
        { area: 70, pq: 0.035, admin: 1318.33, reserve: 210.00, csos: 16.37, total: 1544.70, sections: 8 },
        { area: 85, pq: 0.0425, admin: 1600.83, reserve: 255.00, csos: 22.02, total: 1877.85, sections: 12 },
        { area: 105, pq: 0.0525, admin: 1977.50, reserve: 315.00, csos: 29.55, total: 2322.05, sections: 4 },
      ], roundingNote: 'R452,000 / 12 = R37,666.67; the 24 rounded admin levies total R37,666.60 (the scheme then had no written rounding policy). The July adjustment is PQ x R28,000 x 4/12 per section, rounded (R9,333.40), so the year raises R479,999.80: R0.20 short of R480,000.00 through rounding, shown as a rounding line in the budget comparison. Rounding policy since TR-2026-06: per section to the cent, difference absorbed by the admin fund.' },
    { id: 'LS-FY2026-27', financialYear: 'FY2026/27', state: 'NOTIFIED', stateHistory: [
        { state: 'CARRIED_FORWARD', from: '2026-03-01' }, { state: 'APPROVED', on: '2026-06-25', by: 'TR-2026-06' }, { state: 'NOTIFIED', on: '2026-06-26', notice: 'LN-2026-06' }, { state: 'ADJUSTED', on: '2026-07-01', run: 'LR-2026-07ADJ' },
      ], budget: ['BUD-2026-27-ADMIN', 'BUD-2026-27-RESERVE'], raisingResolution: 'TR-2026-06', adminLevyTotal: 40000, reserveLevyTotal: 7200, csosLevyTotal: 560, monthlyTotal: 47760,
      dueDateRule: 'In advance on the 1st of each month; where the 1st is not a business day, on the next business day', interestRule: 'IR-2026', roundingPolicy: 'No rounding cent this year (exact PQs, round totals)', earlyPaymentDiscount: null,
      perSize: [
        { area: 70, pq: 0.035, admin: 1400.00, reserve: 252.00, csos: 18.00, total: 1670.00, sections: 8, csosWork: '2% x (1,400 - 500) = 18.00' },
        { area: 85, pq: 0.0425, admin: 1700.00, reserve: 306.00, csos: 24.00, total: 2030.00, sections: 12, csosWork: '2% x (1,700 - 500) = 24.00 (R30.12 on the wider reading)' },
        { area: 105, pq: 0.0525, admin: 2100.00, reserve: 378.00, csos: 32.00, total: 2510.00, sections: 4, csosWork: '2% x (2,100 - 500) = 32.00' },
      ],
      adjustment: { run: 'LR-2026-07ADJ', charged: '2026-07-01', perSize: { '70': { admin: 326.67, reserve: 168.00, total: 494.67 }, '85': { admin: 396.67, reserve: 204.00, total: 600.67 }, '105': { admin: 490.00, reserve: 252.00, total: 742.00 } }, totals: { admin: 9333.40, reserve: 4800.00, total: 14133.40 } },
      filedWithCsosReturn: 'CS2-2026' },
  ],
  levyNotices: [
    { id: 'LN-2025-07', financialYear: 'FY2025/26', sentOn: '2025-07-03', by: 'per-pieter-vanwyk', schedule: 'LS-FY2025-26', interestRate: '1.5% a month (TR-2025-04)', recipients: 24, state: 'SENT', history: true, note: 'Sent by the trustees during the last months of the agent\'s mandate; the rate was stated, so IR-2025 had a basis.' },
    { id: 'LN-2026-06', schedule: 'LS-FY2026-27', sentOn: '2026-06-26', deadline: '2026-07-02', rule: 'PMR 25(1): within 14 days of budget approval (18 Jun)', daysAfterApproval: 8,
      statesObligation: true, dueDates: 'In advance on the 1st of each month; next business day if the 1st is not one', interestRate: '1.5% a month, compounded monthly in arrear, on overdue amounts (TR-2026-07)', disputeProcess: 'Internal dispute to the trustees in writing first; then CSOS (CSOS Act s38, s40)', backDatedAdjustment: 'Charged 1 July 2026 for March to June', levyCertificates: 'All 24 levy certificates (levyCertificates, STSMA s3(5))',
      recipients: 24, deliveries: { email: 19, hand: 5 }, communication: 'COM-2026-06-02', document: 'DOC-LN-2026-06' },
  ],
  levyCertificates: Array.from({ length: 24 }, (_, i) => {
    const n = i + 1; const area = n <= 8 ? 70 : n <= 20 ? 85 : 105;
    const t = area === 70 ? 1670 : area === 85 ? 2030 : 2510;
    return { id: `LC-2026-${String(n).padStart(2, '0')}`, section: `SEC-${String(n).padStart(2, '0')}`, issuedOn: '2026-06-26', monthly: t, payable: 'Monthly in advance', paidToDate: 'All amounts due to 1 June 2026 paid', rule: 'STSMA s3(5)', document: `DOC-LC-2026-${String(n).padStart(2, '0')}` };
  }),

  interestRules: [
    { id: 'IR-2025', ratePerMonth: 0.015, resolution: 'TR-2025-04', statedInNotice: 'LN-2025-07', from: '2025-07-01', to: '2026-06-25', state: 'SUPERSEDED' },
    { id: 'IR-2026', ratePerMonth: 0.015, compounding: 'MONTHLY_IN_ARREAR', dayCount: 'Rate / days in the month, per day the amount is unpaid at the end of the day', accrualStart: 'Day after the due date', postingDay: 'Last day of the month (rounded once per account per month)', ceiling: 'CFG-INTEREST-CEILING (2% a month)', inDuplumCap: 'Accrued unpaid interest may not exceed unpaid capital; warn at 80%', resolution: 'TR-2026-07', statedInNotice: 'LN-2026-06', from: '2026-06-25', state: 'IN_FORCE', reviewOn: '2027-06-17', rule: 'PMR 21(3)(c); PMR 25(1)(c)' },
  ],
  collectionPolicy: {
    id: 'CP-2026', resolution: 'TR-2026-07', adoptedOn: '2026-06-25', appliesToAll: true, reviewOn: '2027-06-17',
    steps: [
      { n: 1, step: 'REMINDER', trigger: 'Second business day after the due date', who: 'Finance trustee under D3', note: 'Held while any unallocated receipt that could be the owner\'s is unreviewed' },
      { n: 2, step: 'FINAL_NOTICE', trigger: 'On the 10th, to every account overdue for a second instalment or for more than 30 days', who: 'Finance trustee under D3', rule: 'PMR 25(2)', tallyDefault: 'Tally recommends the final notice at the first missed payment (model.md M5); Mopanie\'s policy waits, and Tally shows what the wait costs.' },
      { n: 3, step: 'DECISION', trigger: '14 days after the final notice, if unpaid', who: 'Trustees by minuted resolution', options: ['Acknowledgement of debt and payment arrangement', 'CSOS application (CSOS Act s39(1)(e))', 'Attorney'] },
    ],
    allocationOrder: 'Interest, then legal costs, then the oldest unpaid levy (scheme choice; common-law default [UNVERIFIED])',
    wontDo: ['Reminders in the owners\' group', 'Debtor names to owners', 'Access, water or power cut without a court order', 'Vote bar for arrears alone', 'Interest above the configured ceiling', 'Anything to the tenant about the owner\'s debt'],
  },
  delegations: [
    { id: 'D1', holder: 'Any trustee', power: 'Load a payment for a budgeted admin line or an insurer-approved claim cost; release needs a second trustee', maxAmount: 15000, conditions: 'Above R15,000 or unbudgeted needs a trustee resolution. Reserve payments are never delegated (PMR 24(5)). A trustee with a declared interest may not release.', resolution: 'TR-2026-08', from: '2026-06-25', to: 'End of the 2027 AGM', state: 'ACTIVE', rule: 'PMR 21(3)(g)' },
    { id: 'D2', holder: 'per-anele-dube', holderRole: 'Maintenance trustee', power: 'Order emergency make-safe work without prior approval', maxAmount: 5000, perIncident: true, conditions: 'Report at the next trustee meeting', resolution: 'TR-2026-08', from: '2026-06-25', to: 'End of the 2027 AGM', state: 'ACTIVE', usedOn: [{ incident: 'INC-2026-031', date: '2026-11-12', amount: 0, note: 'Insurer\'s preferred plumber called under the policy; no make-safe spend' }] },
    { id: 'D3', holder: 'per-pieter-vanwyk', holderRole: 'Finance trustee', power: 'Send reminders and PMR 25(2) final notices under the collection policy', maxAmount: 0, conditions: 'No spend. Any recovery action (attorney, CSOS application) needs a trustee resolution', resolution: 'TR-2026-08', from: '2026-06-25', to: 'End of the 2027 AGM', state: 'ACTIVE' },
    { id: 'D-2025-1', holder: 'per-johan-pretorius', power: 'Former D2 (emergency make-safe, R5,000)', maxAmount: 5000, resolution: 'TR-2025-06', from: '2025-06-26', to: '2026-06-18', state: 'EXPIRED', note: 'Lapsed with his term' },
  ],
});

/* ---------- collection: reminders, the final notice, arrears files, the arrangement, the CSOS pack ---------- */
Object.assign(window.WORLD, {
  reminders: [
    { id: 'REM-2026-05-01', section: 'SEC-06', owner: 'own-06', sentOn: '2026-05-06', channel: 'EMAIL', to: 'sipho.mthembu@example.co.za', amount: 1544.70, dueDate: '2026-05-04', state: 'SENT', outcome: 'Paid 12 May' },
    { id: 'REM-2026-07-01', section: 'SEC-12', owner: 'own-12', sentOn: '2026-07-03', channel: 'EMAIL', to: 'werner.steyn@example.co.za', amount: 600.67, dueDate: '2026-07-01', state: 'SENT', outcome: 'Owner disputed the adjustment (DSP-2026-002); paid 20 Jul after the trustees\' answer' },
    { id: 'REM-2026-07-02', section: 'SEC-13', owner: 'own-13', sentOn: '2026-07-03', channel: 'WHATSAPP', to: '+27 81 555 0113', amount: 600.67, dueDate: '2026-07-01', state: 'SENT', outcome: 'Paid with August levy on 3 Aug' },
    { id: 'REM-2026-07-03', section: 'SEC-24', owner: 'own-24', sentOn: '2026-07-03', channel: 'EMAIL', to: 'sibusiso.khoza@example.co.za', amount: 742.00, dueDate: '2026-07-01', state: 'SENT', outcome: 'Paid 15 Jul' },
    { id: 'REM-2026-08-01', section: 'SEC-07', owner: 'own-07', sentOn: '2026-08-05', channel: 'EMAIL', to: 's.naidoo@example.co.za', amount: 1670.00, dueDate: '2026-08-03', state: 'SENT', outcome: 'Paid 7 Aug' },
    { id: 'REM-2026-10-01', section: 'SEC-07', owner: 'own-07', sentOn: '2026-10-05', channel: 'EMAIL', to: 's.naidoo@example.co.za', amount: 1670.00, dueDate: '2026-10-01', state: 'SENT', outcome: 'No reply; phone message left 12 Oct (CALL-2026-10-12)' },
    { id: 'REM-2026-11-01', section: 'SEC-03', owner: 'own-03', sentOn: '2026-11-04', channel: 'EMAIL', to: 'n.khumalo@example.co.za', amount: 670.00, dueDate: '2026-11-02', state: 'SENT', outcome: 'Paid R670.00 on 16 Nov' },
    { id: 'REM-2026-11-02', section: 'SEC-07', owner: 'own-07', sentOn: '2026-11-04', channel: 'EMAIL', to: 's.naidoo@example.co.za', amount: 3364.24, dueDate: '2026-11-02', state: 'SENT', outcome: 'No reply; final notice FN-2026-011 on 10 Nov', note: 'Two instalments: October R1,670.00 + interest R24.24 and November R1,670.00' },
    { id: 'REM-2026-11-H1', section: 'SEC-11', owner: 'own-11', heldOn: '2026-11-04', state: 'HELD_THEN_CANCELLED', reason: 'UNR-2026-11-01 ("NOV LEVY", R2,030.00) could be his; allocated 5 Nov at value date 2 Nov, so no reminder was ever sent' },
    { id: 'REM-2026-12-01', section: 'SEC-12', owner: 'own-12', sentOn: '2026-12-03', channel: 'EMAIL', to: 'werner.steyn@example.co.za', amount: 2030.00, dueDate: '2026-12-01', state: 'SENT', outcome: 'Open at 17 Dec' },
    { id: 'REM-2026-12-02', section: 'SEC-19', owner: 'own-19', sentOn: '2026-12-03', channel: 'WHATSAPP', to: '+27 76 555 0119', amount: 2030.00, dueDate: '2026-12-01', state: 'SENT', outcome: 'Paid 8 Dec ("sorry, salary was late")' },
    { id: 'REM-2026-12-03', section: 'SEC-15', owner: 'own-15', sentOn: '2026-12-03', channel: 'EMAIL', to: 'priya.govender@example.co.za', amount: 2030.00, dueDate: '2026-12-01', state: 'SENT', outcome: 'R2,030.00 from Menlyn Rentals arrived next day (UNR-2026-12-01)' },
    { id: 'REM-2026-12-H1', section: 'SEC-15', owner: 'own-15', heldOn: '2026-12-04', state: 'HELD', reason: 'UNR-2026-12-01 (Menlyn Rentals, R2,030.00, 4 Dec) is probably section 15\'s December levy. Further steps on this account are held until the payer confirms.' },
  ],
  finalNotices: [
    { id: 'FN-2026-011', section: 'SEC-07', owner: 'own-07', person: 'per-suresh-naidoo', givenOn: '2026-11-10', by: 'per-pieter-vanwyk', delegation: 'D3',
      deliveredTo: [{ channel: 'EMAIL', address: 's.naidoo@example.co.za', basis: 'Elected service address, written election 14 Oct 2025 (PMR 4(5))', sentAt: '2026-11-10T09:14:00+02:00', proof: 'Email delivery log DLV-2026-11-021' }, { channel: 'HAND', address: 'Section 7 (owner\'s service address before the election)', deliveredAt: '2026-11-10T17:40:00+02:00', by: 'per-pieter-vanwyk', proof: 'Photo and note DLV-2026-11-022', note: 'Belt-and-braces practice; addressed to the owner, not the tenant' }],
      notSentTo: 'per-palesa-mahlangu (tenant): the debt is the owner\'s; the tenant is served at the section only for occupier matters (PMR 4(6))',
      capitalOverdue: 3340.00, capitalMadeUpOf: [{ period: '2026-10', amount: 1670.00 }, { period: '2026-11', amount: 1670.00 }],
      interestToDate: 39.39, interestMadeUpOf: { postedOct31: 24.24, accrued1to10Nov: 15.15, work: '1,694.24 x 0.05% x 10 = 8.47; 1,670.00 x 0.05% x 8 (3-10 Nov) = 6.68' },
      payNow: 3379.39, dailyInterest: 1.68, dailyInterestExact: 1.6821, dailyWork: '3,364.24 x 1.5% / 30 = 1.6821 (changes each month with the days in the month)', dailyFrom: '2026-11-11',
      actionAfter: '2026-11-24', actionText: 'If you have not paid in full by Tuesday 24 November 2026, the body corporate intends to take action to recover the debt, including an application to the Community Schemes Ombud Service.',
      cites: ['TR-2026-07', 'LN-2026-06', 'PMR 25(2)'], disputeRoute: 'Internal dispute to the trustees first, then CSOS (CSOS Act s38, s40)',
      footCheck: '15.15 accrued 1-10 Nov + 20 x 1.6821 (11-30 Nov) = 48.79, the interest posted on 30 Nov', state: 'EXPIRED_UNPAID', expiredOn: '2026-11-24', document: 'DOC-FN-2026-011', communication: 'COM-2026-11-12' },
  ],
  arrearsCases: [
    { id: 'ARR-2026-007', section: 'SEC-07', owner: 'own-07', person: 'per-suresh-naidoo', tenant: 'per-palesa-mahlangu', openedOn: '2026-11-24', state: 'UNDER_ARRANGEMENT', collectionState: 'UNDER_ARRANGEMENT', forum: null, arrangement: 'AOD-2026-001', csosPack: 'CSOS-APP-2026-001',
      amountAt: [{ date: '2026-11-30', amount: 3413.03, capital: 3340.00, interest: 73.03 }, { date: '2026-12-17', amount: 2213.03, interestAccruedNotPosted: 25.73, dailyInterest: 1.0708 }],
      voteBar: false, voteNote: 'Keeps his vote: arrears alone never remove it; only an unpaid judgment or order does, and only for ordinary resolutions (PMR 20(2)(a)).',
      warnings: [{ kind: 'IN_DUPLUM', text: 'Interest to date R73.03 against capital R3,340.00 (2.2%); far below the cap', level: 'OK' }, { kind: 'PRESCRIPTION', text: 'Oldest unpaid instalment: November 2026 (part). Prescribes November 2029 unless interrupted; the signed AOD interrupted it (Prescription Act s14)', level: 'OK' }],
      steps: [
        { date: '2026-10-01', kind: 'CHARGE_UNPAID', text: 'October levy R1,670.00 due Thu 1 Oct; not paid' },
        { date: '2026-10-05', kind: 'REMINDER', text: 'Reminder by email to the elected address', ref: 'REM-2026-10-01', by: 'per-pieter-vanwyk' },
        { date: '2026-10-12', kind: 'CALL', text: 'Phone call; voicemail left asking him to call back', ref: 'CALL-2026-10-12', by: 'per-pieter-vanwyk' },
        { date: '2026-10-31', kind: 'INTEREST', text: 'Interest R24.24 posted (1,670.00 x 1.5% x 30/31)' },
        { date: '2026-11-02', kind: 'CHARGE_UNPAID', text: 'November levy R1,670.00 due Mon 2 Nov; not paid' },
        { date: '2026-11-04', kind: 'REMINDER', text: 'Reminder: two instalments overdue', ref: 'REM-2026-11-02', by: 'per-pieter-vanwyk' },
        { date: '2026-11-10', kind: 'FINAL_NOTICE', text: 'PMR 25(2) final notice: R3,379.39 now; R1.68 a day from 11 Nov; action after 24 Nov', ref: 'FN-2026-011', by: 'per-pieter-vanwyk' },
        { date: '2026-11-24', kind: 'NOTICE_EXPIRED', text: 'Day 14 after the final notice; unpaid. Put on the 26 Nov agenda with the options and the cost so far (R0.00 legal costs)' },
        { date: '2026-11-26', kind: 'DECISION', text: 'TM-2026-11/3: offer an acknowledgement of debt to be signed by Mon 7 Dec; if not signed, or an instalment is missed, chair and finance trustee to lodge a CSOS application under s39(1)(e) for the amount at the date of lodging', ref: 'TM-2026-11/3' },
        { date: '2026-11-27', kind: 'OFFER', text: 'AOD and arrangement offer emailed with the statement history (PMR 25(7))', ref: 'COM-2026-11-25', by: 'per-pieter-vanwyk' },
        { date: '2026-11-27', kind: 'PACK_PREPARED', text: 'CSOS application pack assembled and held (lodged only if the condition in TM-2026-11/3 is met)', ref: 'CSOS-APP-2026-001', by: 'per-lerato-mokoena' },
        { date: '2026-11-30', kind: 'INTEREST', text: 'Interest R48.79 posted (25.4136 + 23.3800)' },
        { date: '2026-12-01', kind: 'CHARGE', text: 'December levy R1,670.00 due Tue 1 Dec' },
        { date: '2026-12-03', kind: 'CALL', text: 'Mr Naidoo called back: his tenant\'s rent was late in October and he was abroad; asked for three instalments', ref: 'CALL-2026-12-03', by: 'per-pieter-vanwyk' },
        { date: '2026-12-04', kind: 'ARRANGEMENT_SIGNED', text: 'AOD-2026-001 signed by Mr Naidoo (scanned, emailed) and countersigned by Mokoena and Van Wyk on TM-2026-11/3', ref: 'AOD-2026-001' },
        { date: '2026-12-07', kind: 'PAYMENT', text: 'R2,870.00 received: December levy R1,670.00 + instalment 1 of 3 R1,200.00', ref: 'RCP-07-2026-12-07' },
      ],
      next: { date: '2027-01-07', text: 'Instalment 2 (R1,200.00) and the January levy (due Mon 4 Jan 2027)' },
      costsSoFar: { legal: 0, csosFee: 0, note: 'No legal costs incurred; nothing debited under PMR 25(4)' } },
    { id: 'ARR-2026-012', section: 'SEC-12', owner: 'own-12', person: 'per-werner-steyn', openedOn: '2026-12-02', state: 'IN_ARREARS', collectionState: 'IN_ARREARS',
      amountAt: [{ date: '2026-12-17', amount: 2030.00, interestAccruedNotPosted: 15.72, dailyInterest: 0.9823 }],
      steps: [
        { date: '2026-12-01', kind: 'CHARGE_UNPAID', text: 'December levy R2,030.00 due Tue 1 Dec; not paid' },
        { date: '2026-12-03', kind: 'REMINDER', text: 'Reminder by email (policy step 1, second business day). On 4 Dec UNR-2026-12-01 was checked against section 12: it cannot be his (he pays himself, never through an agent)', ref: 'REM-2026-12-01', by: 'per-pieter-vanwyk' },
      ],
      next: { date: '2027-01-11', text: 'Under Mopanie\'s policy a final notice goes on 10 Jan (a Sunday, so Mon 11 Jan) if January is also unpaid.' },
      tallyAdvice: 'Tally\'s default is a final notice at the first missed payment (model.md M5). Waiting to 11 Jan delays the earliest recovery date from 31 Dec to 25 Jan. Figures for a notice today: R2,030.00 + interest to 17 Dec R15.72 = R2,045.72; R0.98 a day.' },
    { id: 'ARR-2026-015', section: 'SEC-15', owner: 'own-15', person: 'per-priya-govender', openedOn: '2026-12-02', state: 'IN_ARREARS', collectionState: 'IN_ARREARS', hold: 'UNR-2026-12-01',
      amountAt: [{ date: '2026-12-17', amount: 2030.00, interestAccruedNotPosted: 15.72, dailyInterest: 0.9823, note: 'If UNR-2026-12-01 is confirmed as section 15\'s, it is allocated at value date 4 Dec and the interest is R1.96 (2-3 Dec), not R15.72' }],
      steps: [
        { date: '2026-12-01', kind: 'CHARGE_UNPAID', text: 'December levy R2,030.00 due Tue 1 Dec; nothing with MG15' },
        { date: '2026-12-03', kind: 'REMINDER', text: 'Reminder by email (policy step 1)', ref: 'REM-2026-12-03' },
        { date: '2026-12-04', kind: 'HOLD', text: 'Further steps held: UNR-2026-12-01 is probably this section\'s', ref: 'REM-2026-12-H1' },
        { date: '2026-12-07', kind: 'EMAIL', text: 'Asked Menlyn Rentals and the owners which section and month the R2,030.00 is for', ref: 'COM-2026-12-09' },
        { date: '2026-12-14', kind: 'WHATSAPP', text: 'Follow-up to Mrs Govender', ref: 'MSG-2026-12-14' },
      ] },
  ],
  paymentArrangements: [
    { id: 'AOD-2026-001', section: 'SEC-07', owner: 'own-07', person: 'per-suresh-naidoo', state: 'CURRENT', offeredOn: '2026-11-27', signedOn: '2026-12-04', signedForBodyCorporate: ['per-lerato-mokoena', 'per-pieter-vanwyk'], resolution: 'TM-2026-11/3', deadlineInResolution: '2026-12-07',
      acknowledgedAmount: 3413.03, acknowledgedAsAt: '2026-11-30', acknowledgedMadeUpOf: { levies: 3340.00, interest: 73.03, legalCosts: 0 },
      interest: 'Interest continues at 1.5% a month on overdue amounts (TR-2026-07)', currentLevies: 'December levy payable with instalment 1 on 7 Dec; from January every levy on its due date',
      instalments: [
        { n: 1, due: '2026-12-07', amount: 1200.00, paidOn: '2026-12-07', paid: 1200.00, state: 'PAID' },
        { n: 2, due: '2027-01-07', amount: 1200.00, state: 'DUE' },
        { n: 3, due: '2027-02-05', amount: 1013.03, plus: 'interest accrued under TR-2026-07 to the date of payment', state: 'DUE' },
      ],
      defaultClause: 'If an instalment or a current levy is missed, the full balance is due at once and the trustees may lodge the CSOS application authorised by TM-2026-11/3 without further notice.',
      prescription: 'A signed acknowledgement interrupts prescription (Prescription Act s14)', document: 'DOC-AOD-2026-001' },
  ],
  csosApplications: [
    { id: 'CSOS-APP-2026-001', kind: 'S39_1_E', section: 'SEC-07', against: 'per-suresh-naidoo', state: 'PREPARED_HELD', preparedOn: '2026-11-27', preparedBy: 'per-lerato-mokoena', lodgingResolution: 'TM-2026-11/3', condition: 'Lodged only if AOD-2026-001 is not signed by 7 Dec 2026 or an instalment is missed',
      claim: 'A fixed amount at the date of lodging (CSOS will not order future levies; Albertsdal). At 17 Dec 2026 that would be R2,213.03 plus interest accrued to the lodging date.',
      reliefSought: ['s39(1)(e): an order for payment of the arrear contributions and interest at the date of lodging', 'Optional s39(1)(f): the tenant pays rent to the body corporate until the arrears are cleared, the body corporate crediting the owner (not selected)'],
      internalAttempt: 'Reminders 5 Oct and 4 Nov; call 12 Oct; final notice 10 Nov; AOD offered 27 Nov (CSOS Act s40)',
      evidence: ['DOC-LN-2026-06 (levy notice with the interest rate)', 'DOC-TR-2026-07 (interest resolution)', 'DOC-FN-2026-011 + delivery proof', 'Owner\'s account history 1 Mar 2026 to date, capital and interest separate (PMR 25(7))', 'DOC-MIN-TM-2026-11 (lodging resolution)', 'Reminder and call log', 'DOC-AOD-2026-001 (offer)'],
      fee: 'CSOS application fee per the CSOS fee schedule (amount not modelled)', document: 'DOC-CSOS-APP-2026-001' },
  ],
  clearances: [
    { id: 'CLR-2026-001', section: 'SEC-01', seller: 'own-01', buyer: 'per-zanele-mkhize', conveyancer: 'org-mahomed-pienaar', requestedOn: '2026-12-09', figuresIssuedOn: '2026-12-11', validTo: '2027-02-28', expectedTransfer: '2027-02-15', state: 'FIGURES_ISSUED',
      figures: [ { item: 'Balance on the owner\'s account at 11 Dec 2026', amount: 0.00 }, { item: 'Levy January 2027 in advance (admin R1,400.00 + reserve R252.00 + CSOS R18.00)', amount: 1670.00 }, { item: 'Levy February 2027 in advance', amount: 1670.00 }, { item: 'Interest', amount: 0.00 }, { item: 'Legal costs (taxed or agreed only)', amount: 0.00 } ],
      total: 3340.00, clearanceFee: 0, note: 'If the trustees resolve an interim increase from 1 March 2027 it does not affect these figures (transfer before 1 March). Certificate to be signed by two trustees on a resolution once paid (PMR 10(1)(a); STA s15B(3)); it secures money only, never rule compliance.', certificateSignatories: ['per-lerato-mokoena', 'per-pieter-vanwyk'], certificateResolution: 'To be passed at TM-2027-01', document: 'DOC-CLR-2026-001' },
  ],
  specialLevies: [
    { id: 'SL-2026-01', state: 'NOT_RAISED', purpose: 'Boundary wall: cracked 9 m section on the east side (INC-2026-028)', amount: 38000, draftedOn: '2026-10-22', draftedBy: 'per-pieter-vanwyk', necessity: 'Considered at TM-2026-10. Engineer (site note 21 Oct) says: monitor with tell-tales, no immediate danger; rebuild within about three years if movement continues.', decision: 'TM-2026-10/3: not raised; the wall is added to the draft MRRP 2027 and monitored monthly. A special levy is only for a necessary expense that cannot reasonably wait for the next budget (PMR 21(3)(a)).',
      apportionment: { '70': 1330.00, '85': 1615.00, '105': 1995.00, check: '8 x 1,330 + 12 x 1,615 + 4 x 1,995 = 38,000.00' }, instalments: 2 },
  ],
});

/* ---------- month-end packs (read models, frozen on issue) ---------- */
Object.assign(window.WORLD, {
  monthEndPacks: [
    { id: 'P-2026-10', period: '2026-10', state: 'ISSUED', issuedOn: '2026-11-02', issuedBy: 'per-pieter-vanwyk', notedAt: 'TM-2026-11/1',
      figures: { levyRoll: 47760.00, receipts: 46090.00, unallocated: 0.00, ownersClosing: 1694.24, adminBank: 42315.00, reserveBank: 157500.00, reserveTransfer: 7200.00, csosPrepaidToRecover: 1120.00 },
      checks: { X1: true, X2: true, X3: true, X4: true, X5: true, X6: true, X7: true, X8: true, FB8: true }, document: 'DOC-PACK-2026-10' },
    { id: 'P-2026-11', period: '2026-11', state: 'ISSUED', issuedOn: '2026-12-01', issuedBy: 'per-pieter-vanwyk', recipients: ['per-lerato-mokoena', 'per-anele-dube', 'per-pieter-vanwyk'], document: 'DOC-PACK-2026-11',
      sections: [
        { n: 1, title: 'Levy roll', summary: 'Raised R47,760.00 (admin R40,000.00 / reserve R7,200.00 / CSOS R560.00), run LR-2026-11, 72 charges', ref: 'levyRolls.2026-11' },
        { n: 2, title: 'Receipts and matching', summary: 'Levy receipts R46,580.00 in 24 credits; R0.00 unallocated; wrong references from sections 11 and 18 resolved by 5 Nov at value date 2 Nov; part payment section 3 cleared 16 Nov; overpayment section 22 R490.00 credit', ref: 'receiptAllocations' },
        { n: 3, title: 'Owners\' accounts in total', summary: 'Opening R1,694.24 + charges R47,760.00 + interest R53.15 - receipts R46,580.00 = R2,927.39 (section 7 R3,413.03 + section 3 R4.36 + section 22 -R490.00)' },
        { n: 4, title: 'Arrears', summary: 'One account in arrears: section 7, R3,413.03 (30 days + current); final notice expired 24 Nov; recovery decided by TM-2026-11/3. 7.1% of one month\'s roll', ref: 'ageAnalyses.2026-11-30' },
        { n: 5, title: 'Cash in both accounts', summary: 'Admin R42,315.00 + R46,580.00 + R300.00 - R43,700.00 - R7,200.00 = R38,295.00. Reserve R157,500.00 + R7,200.00 + R780.00 = R165,480.00. Both equal the bank statements; no reconciling items', ref: 'bankStatements' },
        { n: 6, title: 'Budget against actual (admin)', summary: 'On budget; R&M plumbing R0.00 because the geyser sits in the claim control', ref: 'budgetVsActual.2026-11' },
        { n: 7, title: 'Claims open', summary: 'INC-2026-031 / LB-26-4471: approved, AOL sent 26 Nov; paid out R11,800.00; due in R16,200.00 (insurer) + R2,000.00 (excess, owner 14)', ref: 'CLM-2026-002' },
        { n: 8, title: 'Decisions minuted', summary: 'TM-2026-11/1 to /5, minutes due by 3 Dec (distributed 3 Dec)', ref: 'TM-2026-11' },
        { n: 9, title: 'Compliance, next 90 days', summary: 'Dec: update the MRRP; valuation due (last March 2024). Jan: draft FY2027/28 budgets and test the reserve; review insurance and the fidelity minimum; pay CSOS Q4 on Fri 29 Jan. 28 Feb: year-end; interim increase decision', ref: 'obligations' },
      ],
      figures: { levyRoll: 47760.00, admin: 40000.00, reserve: 7200.00, csos: 560.00, receipts: 46580.00, bankCreditsAdmin: 46880.00, bankInterestAdmin: 300.00, unallocated: 0.00, ownersOpening: 1694.24, interestPosted: 53.15, ownersClosing: 2927.39, section7: 3413.03, section3: 4.36, section22: -490.00, adminOpening: 42315.00, adminPayments: 43700.00, reserveTransfer: 7200.00, adminClosing: 38295.00, reserveOpening: 157500.00, reserveInterest: 780.00, reserveClosing: 165480.00, claimPaidOut: 11800.00, claimDueInsurer: 16200.00, claimDueExcess: 2000.00, csosPrepaidToRecover: 560.00, arrearsShareOfRoll: 0.071 },
      checks: [
        { id: 'X1', text: 'Levy roll total = sum of owner charges = budget / 12 per fund', result: '47,760.00 = 40,000 + 7,200 + 560', ok: true },
        { id: 'X2', text: 'Levy receipts = levy credits on the bank statement; unallocated listed', result: '46,580.00 = 46,880.00 - 300.00; unallocated 0.00', ok: true },
        { id: 'X3', text: 'Owner ledgers total = control total = age analysis', result: '1,694.24 + 47,760.00 + 53.15 - 46,580.00 = 2,927.39', ok: true },
        { id: 'X4', text: 'Reserve levies raised reach the reserve account', result: '7,200.00 raised = 7,200.00 transferred', ok: true },
        { id: 'X5', text: 'Every posting, payment and notice points to an effective basis', result: 'All 9 payments, 72 charges, 2 interest postings and FN-2026-011 have a basis', ok: true },
        { id: 'X6', text: 'Sum of plan items\' past contributions = reserve fund balance', result: '96,000 at 28 Feb 2026; 165,480.00 allocated at 30 Nov', ok: true },
        { id: 'X7', text: 'Fidelity cover >= reg 15(3) minimum', result: '250,000 >= 216,900', ok: true },
        { id: 'X8', text: 'Claim control nets to zero; excess not on a levy account', result: '11,800 + 6,400 = 16,200 + 2,000; excess off the levy account', ok: true },
        { id: 'FB8', text: 'Cash book closing = statement closing, both accounts', result: 'admin 38,295.00; reserve 165,480.00', ok: true },
      ],
      minutesNote: 'Decisions of 26 Nov shown as "minuted, distribution due 3 Dec" (model.md M18); distributed 3 Dec.' },
    { id: 'P-2026-12', period: '2026-12', state: 'IN_PROGRESS', dueOn: '2027-01-04', owner: 'per-pieter-vanwyk',
      soFar: { levyRoll: 47760.00, receiptsToDate: 44414.36, unallocated: 2030.00, interestToPost: 'On 31 Dec (sections 7, 12, 15 and 19 accruing)', adminBankToDate: 61439.36, reserveBankToDate: 172680.00, claimControl: 0.00 },
      openBeforeClose: ['Resolve UNR-2026-12-01 (R2,030.00, Menlyn Rentals)', 'Release PAY-2026-12-10 (City of Tshwane R6,240.00, due 18 Dec)', 'Release PAY-2026-12-09 (Volt R2,300.00)', 'Close CLM-2026-002 in the register', 'Post interest 31 Dec; import both statements to 31 Dec'] },
  ],
  budgetVsActual: {
    '2026-11': [
      { line: 'Admin levy income', budget: 40000.00, actual: 40000.00, note: 'Raised in full; R1,400 of it unpaid (section 7)' },
      { line: 'Interest received', budget: 300.00, actual: 300.00 },
      { line: 'Interest on arrear levies', budget: null, actual: 53.15, note: 'Not levy income for tax (IN64 para 9.2); own income account' },
      { line: 'Insurance', budget: 10000.00, actual: 10000.00 },
      { line: 'Electricity / water / refuse', budget: 6000.00, actual: 6000.00 },
      { line: 'Security / garden / cleaning', budget: 13000.00, actual: 13000.00 },
      { line: 'Bookkeeping', budget: 2500.00, actual: 2500.00 },
      { line: 'Bank charges', budget: 400.00, actual: 400.00 },
      { line: 'R&M plumbing', budget: 1000.00, actual: 0.00, note: 'The geyser is not here: it is in the claim control' },
      { line: 'Transfer to reserve', budget: 7200.00, actual: 7200.00, note: 'Reserve budget' },
    ],
  },
});

/* ---------- derived views computed from the generated ledgers (no new facts) ---------- */
(function () {
  const W = window.WORLD;
  if (!W.payments) return;
  const ytd = {};
  for (const p of W.payments) {
    if (p.state !== 'CLEARED' || p.date > '2026-11-30') continue;
    if (p.split) for (const k of Object.keys(p.split)) ytd[k] = (ytd[k] || 0) + p.split[k];
    else ytd[p.line] = (ytd[p.line] || 0) + p.amount;
  }
  W.budgetVsActual.ytdToNov = W.budgetLines.filter((b) => b.kind !== 'INCOME').map((b) => {
    const budgetYtd = b.monthly ? b.monthly * 9 : b.id === 'BL-PEST' ? 2400 : b.id === 'BL-AUDIT' ? 18000 : b.id === 'BL-TAX' ? 1500 : b.id === 'BL-RM-FIRE' ? 3000 : Math.round(b.annual * 9 / 12);
    const actual = Math.round((ytd[b.id] || 0) * 100) / 100;
    return { line: b.id, name: b.name, annual: b.annual, budgetYtd, actualYtd: actual, variance: Math.round((budgetYtd - actual) * 100) / 100 };
  });
  W.budgetVsActual.claimControlNotInBudget = 'CLM-2026-002 costs (R11,800 Nov, R6,400 Dec) sit in the claim control account, not in R&M plumbing';
  W.reserveTransfers = W.payments.filter((p) => p.kind === 'RESERVE_TRANSFER').map((p) => ({ id: p.transferId, payment: p.id, date: p.date, amount: p.amount, reason: p.amount === 12000 ? 'RESERVE_LEVY_MONTHLY + back-dated adjustment' : 'RESERVE_LEVY_MONTHLY', basis: p.basis.ref, loadedBy: p.loadedBy, releasedBy: p.releasedBy, state: p.state }));
})();

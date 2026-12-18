/* world-agent.js — oversight mode (S78-S81): a second sample scheme, Protea Place, run by a managing agent,
 * seen by its trustee Jabu Ngcobo. Mopanie stays self-managed.
 * SAMPLE DATA. Protea Place, the agent and every amount are fictional. The rules cited are real. */
window.WORLD = window.WORLD || {};
window.WORLD.oversight = {
  scheme: { id: 'SCH-PROTEA', name: 'Protea Place', legalName: 'Body Corporate of Protea Place', ssNumber: 'SS 233/2004', csosRegistrationNo: '2018/GP/021977', address: '9 Protea Street, Garsfontein, Pretoria 0081', units: 16, unitMix: '16 x 90 m², equal PQs 0.0625', yearEnd: '02-28', mode: 'OVERSIGHT', modeStyle: 'LIGHT', monthlyLevyRoll: 33600.00, levyPerUnit: 2100.00, note: 'Light mode: the trustees use Tally alone, import their own bank statements and upload the agent\'s pack.' },
  trustees: [
    { id: 'per-jabu-ngcobo', person: 'per-jabu-ngcobo', name: 'Jabu Ngcobo', role: 'Chair', unit: 4, email: 'jabu.ngcobo@example.co.za', phone: '+27 82 555 0504', persona: 'The trustee with an agent' },
    { id: 'per-hettie-kruger', person: 'per-hettie-kruger', name: 'Hettie Kruger', role: 'Trustee', unit: 11, email: 'hettie.kruger@example.co.za' },
    { id: 'per-sam-pillay', person: 'per-sam-pillay', name: 'Sam Pillay', role: 'Trustee', unit: 15, email: 'sam.pillay@example.co.za' },
  ],
  agent: {
    id: 'org-highveld-bcm', name: 'Highveld Body Corporate Managers (Pty) Ltd (fictional)', registration: '2011/1xxxxx/07 (masked)', portfolioManager: { name: 'Nadia Fourie', email: 'nadia@highveldbcm.example.co.za', phone: '+27 12 555 0601' },
    ffc: { category: 'Managing agent (PPA)', number: 'FFC-2026-MA-0xxxx8 (masked)', validTo: '2026-12-31', state: 'EXPIRING', daysLeft: 14, checkedOn: '2026-12-01', note: 'Renewal for 2027 not yet shown; ask for the new certificate before 31 Dec (Property Practitioners Act s47-48).' },
    fidelityCover: { insurer: 'Sample Underwriters', cover: 2000000, validTo: '2027-06-30' },
    trustAccount: { bank: 'Nedbank', note: 'Agent\'s trust account; levies should go to the body corporate\'s own account (PMR 21(4)(b)). Protea\'s levies are paid into its own Absa account. Good.' },
  },
  mandate: {
    id: 'MAN-PROTEA-2025', startedOn: '2025-03-01', endsOn: '2028-02-29', term: '3 years (the maximum, PMR 28(7))', noticePeriod: 'Two months', renewalPromptOn: '2027-11-29', approvedAt: 'Protea TM 2025-02-12 (trustee resolution)',
    fees: { basis: 'R105 per unit per month, minimum R2,500, excl. VAT', monthly: 2500.00, monthlyInclVat: 2875.00, note: '16 x R105 = R1,680, so the minimum applies' },
    services: ['Levy billing and collection to final notice', 'Monthly pack by the 10th: levy roll, age analysis by owner, bank reconciliations, payments made', 'Two trustee meetings and the AGM a year (minutes within 7 days)', 'Contractor management to R10,000 a job', 'CSOS returns and levy', 'Insurance claims administration'],
    extras: [{ item: 'Demand letter', fee: 450 }, { item: 'Clearance certificate', fee: 1200, note: 'Charged to the seller' }, { item: 'Extra meeting', fee: 1500 }, { item: 'Handover at end of mandate', fee: 0, note: 'Within 10 days, PMR 27(7)' }, { item: 'Attorney handover pack', fee: 950 }],
    delegations: [{ code: 'AG-1', power: 'Load payments with invoices and basis; trustees release', cap: 10000 }, { code: 'AG-2', power: 'Send reminders and PMR 25(2) final notices', cap: 0 }, { code: 'AG-3', power: 'Order emergency work', cap: 5000 }],
    renewalDecision: 'Not due yet (prompt 29 Nov 2027).',
  },
  reports: [
    { month: '2026-07', dueOn: '2026-08-10', receivedOn: '2026-08-07', onTime: true },
    { month: '2026-08', dueOn: '2026-09-10', receivedOn: '2026-09-09', onTime: true },
    { month: '2026-09', dueOn: '2026-10-12', receivedOn: '2026-10-12', onTime: true },
    { month: '2026-10', dueOn: '2026-11-10', receivedOn: '2026-11-13', onTime: false, note: 'Age analysis as a total only; by-owner sent 20 Nov after a query' },
    { month: '2026-11', dueOn: '2026-12-10', receivedOn: '2026-12-12', onTime: false, note: 'Two days late' },
  ],
  scorecard: {
    measures: ['Pack on time', 'Reconciliation matches the bank', 'Approvals turned around in 3 business days', 'Arrears acted on per policy', 'Work orders on time', 'Owner questions answered in 5 business days'],
    months: [
      { month: '2026-07', pack: 'GREEN', recon: 'GREEN', approvals: 'GREEN', arrears: 'GREEN', workOrders: 'GREEN', questions: 'GREEN' },
      { month: '2026-08', pack: 'GREEN', recon: 'GREEN', approvals: 'GREEN', arrears: 'AMBER', workOrders: 'GREEN', questions: 'GREEN' },
      { month: '2026-09', pack: 'GREEN', recon: 'GREEN', approvals: 'AMBER', arrears: 'AMBER', workOrders: 'GREEN', questions: 'GREEN' },
      { month: '2026-10', pack: 'AMBER', recon: 'GREEN', approvals: 'GREEN', arrears: 'RED', workOrders: 'AMBER', questions: 'GREEN' },
      { month: '2026-11', pack: 'AMBER', recon: 'RED', approvals: 'GREEN', arrears: 'RED', workOrders: 'GREEN', questions: 'AMBER' },
    ],
    flags: ['Unit 9 has been in arrears 90+ days (R18,640.00) with no step since the final notice of 10 Sep', 'Reserve: the agent reports R212,400.00; the bank shows R208,150.00 at 30 Nov (difference R4,250.00)', 'FFC expires 31 Dec 2026', 'November pack two days late'],
  },
  approvals: [
    { id: 'PP-2026-12-01', loadedBy: 'Nadia Fourie (agent)', loadedOn: '2026-12-14', payee: 'Sparkle Pool Services', amount: 1850.00, account: 'ADMIN', basis: 'Budget: pool maintenance', invoice: 'INV-4471', state: 'AWAITING_RELEASE', releaser: 'per-jabu-ngcobo' },
    { id: 'PP-2026-12-02', loadedBy: 'Nadia Fourie (agent)', loadedOn: '2026-12-14', payee: 'City of Tshwane', amount: 9420.36, account: 'ADMIN', basis: 'Budget: water and electricity', invoice: 'Account 30xxxxxx12 Dec', state: 'AWAITING_RELEASE', releaser: 'per-jabu-ngcobo' },
    { id: 'PP-2026-12-03', loadedBy: 'Nadia Fourie (agent)', loadedOn: '2026-12-15', payee: 'Highveld Body Corporate Managers', amount: 2875.00, account: 'ADMIN', basis: 'Mandate MAN-PROTEA-2025 December fee', invoice: 'HBCM-12-233', state: 'AWAITING_RELEASE', releaser: 'per-hettie-kruger', note: 'The agent\'s own fee: a trustee releases it, never the agent.' },
    { id: 'PP-2026-12-04', loadedBy: 'Nadia Fourie (agent)', loadedOn: '2026-12-16', payee: 'Roof Masters', amount: 14800.00, account: 'RESERVE', basis: 'None given', invoice: 'RM-0091', state: 'BLOCKED', blockReason: 'Reserve payment with no trustee resolution and no MRRP item (PMR 24(5)); also above the agent\'s R10,000 cap.' },
  ],
  money: {
    asAt: '2026-11-30',
    admin: { bank: 61240.55, agentReported: 61240.55, matches: true, statementSource: 'Absa CSV imported by Jabu Ngcobo on 1 Dec' },
    reserve: { bank: 208150.00, agentReported: 212400.00, matches: false, difference: -4250.00, flag: 'RED', possibleCause: 'A reserve payment of R4,250.00 on 24 Nov (Roof Masters, gutters) shown on the bank statement but not in the agent\'s pack; no resolution on file', query: 'AGQ-2026-07' },
    arrears: { total: 24310.00, byOwner: [{ unit: 9, amount: 18640.00, days: '90+', lastStep: 'Final notice 2026-09-10', stepSince: 'NONE', flag: 'RED' }, { unit: 3, amount: 2100.00, days: 'current', lastStep: 'Reminder 2026-12-03' }, { unit: 12, amount: 3570.00, days: '30', lastStep: 'Final notice 2026-12-10' }] },
    reserveInterestCredited: true,
  },
  queries: [
    { id: 'AGQ-2026-06', raisedBy: 'per-jabu-ngcobo', raisedOn: '2026-11-13', text: 'October age analysis by owner, please (not a total).', answeredOn: '2026-11-20', state: 'CLOSED' },
    { id: 'AGQ-2026-07', raisedBy: 'per-jabu-ngcobo', raisedOn: '2026-12-12', text: 'The reserve bank balance is R4,250 below your report. What is the R4,250 paid on 24 Nov, and where is the resolution?', state: 'OPEN', due: '2026-12-17' },
    { id: 'AGQ-2026-08', raisedBy: 'per-jabu-ngcobo', raisedOn: '2026-12-12', text: 'Unit 9: what has been done since the final notice of 10 September? We need a CSOS application or a resolution.', state: 'OPEN', due: '2026-12-17' },
    { id: 'AGQ-2026-09', raisedBy: 'per-jabu-ngcobo', raisedOn: '2026-12-15', text: 'Please send your 2027 Fidelity Fund Certificate.', state: 'OPEN', due: '2026-12-31' },
  ],
  today: { strip: 'November report received 12 Dec (2 days late) · admin matches the bank · reserve R4,250 below the agent\'s figure · 3 payments to release · FFC expires in 14 days', for: 'per-jabu-ngcobo' },
};

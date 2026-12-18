/* world-core.js — Tally prototype sample world: the scheme, its organisations, people, sections, ownership, occupancy, trustees, contractors.
 * SAMPLE DATA. Mopanie Gardens, its people and every amount are fictional (docs/domain/one-case.md). The law cited is real.
 * Load order: world-core.js, world-ledgers.js, world-money.js, world-building.js, world-governance.js, world-comms.js, world-agent.js.
 * Every record has a stable id; cross-references are by id. */
window.WORLD = window.WORLD || {};
Object.assign(window.WORLD, {
  meta: {
    product: 'Tally',
    today: '2026-12-17',
    todayLabel: 'Thursday 17 December 2026',
    financialYear: 'FY2026/27',
    monthOfYear: 10,
    banner: 'SAMPLE DATA. Mopanie Gardens is a modelled scheme; its people, contractors and every amount are fictional. The rules cited are real.',
    canonicalSource: 'docs/domain/one-case.md (November 2026 levy month, reproduced to the cent)',
    signedInAs: 'per-pieter-vanwyk',
    demoUsers: {
      chair: 'per-lerato-mokoena', finance: 'per-pieter-vanwyk', maintenance: 'per-anele-dube',
      owner: 'per-jabulani-molefe', landlord: 'per-suresh-naidoo', tenant: 'per-palesa-mahlangu',
      bookkeeper: 'per-kgomotso-ledwaba', auditor: 'per-refilwe-sebego', broker: 'per-elmarie-joubert',
      oversightTrustee: 'per-jabu-ngcobo',
    },
    decisions: [
      'The AGM of 18 June 2026 was quorate (0.4300 of votes in value, course.md 8.4), so it was not adjourned; the 25 June date is the first trustee meeting and the written resolutions TR-2026-06, TR-2026-07 and TR-2026-08. The adjournment rule is shown on the meeting record as "would have stood adjourned to Thu 25 June 2026 18:30".',
      'Mopanie stays self-managed. The oversight-mode screens (S78-S81) use a second sample scheme, Protea Place (16 units, managing agent), in world-agent.js.',
      'TM-2026-11/3 outcome (sample): Mr Naidoo signed the acknowledgement of debt AOD-2026-001 on Fri 4 Dec 2026 and paid the first instalment with the December levy on 7 Dec. The CSOS application pack is prepared and held, to be lodged if an instalment is missed.',
      'Geyser claim (sample): ceiling repaired 3 Dec, signed off by Mr Molefe 4 Dec, Moot Ceilings paid 8 Dec, Ms Botha\'s R2,000 excess received 2 Dec, insurer\'s R16,200 received 15 Dec. Control account at zero; claim ready to close at TM-2027-01.',
      'Final notice ids carry the month (FN-2026-011 = November 2026), like LR-2026-11 and P-2026-11. Incident ids run through the calendar year (INC-2026-031 is the 31st of 2026).',
      'The tax return is the ITR14 (named in one-case.md 1.4 and course.md 10.4).',
      'No CSOS levy is charged on the July back-dated adjustment (sample decision; the CSOS levy follows each month\'s levy as charged).',
      'The December trustee meeting (standing date Thu 31 Dec) is not held; the next is TM-2027-01 on Thu 28 Jan 2027, agreed at TM-2026-11 (general business).',
      'The carried-over FY2025/26 admin levies total R37,666.60 a month (not R37,666.67) and the July adjustment is PQ x R28,000 x 4/12 rounded per section (R9,333.40), so FY2026/27 raises R479,999.80 of admin levy: R0.20 short of the budget through rounding, shown as such.',
      'Written trustee resolutions (TR-*) need all three trustees\' signatures (PMR 14(4)(b)); the open round robin TR-2026-12 has two of three.',
      'SGM-2026-01 notice was 48 days (32 business days) so it meets both readings of the 30-day special resolution notice [CONFLICT in the law notes].',
      'Reminders go on the second business day after the due date (3 Dec for December). Section 15 got its reminder on 3 Dec; the unexplained R2,030.00 from Menlyn Rentals arrived on 4 Dec, after which further steps on section 15 are held (REM-2026-12-H1).',
      'Oversight mode data (Protea Place) is light: the trustees import their own statements and upload the agent\'s pack; the agent works outside Tally.',
    ],
  },

  scheme: {
    id: 'SCH-MOPANIE',
    name: 'Mopanie Gardens',
    legalName: 'Body Corporate of Mopanie Gardens',
    ssNumber: 'SS 412/1998',
    registeredOn: '1998-09-14',
    establishedOn: '1998-11-02',
    csosRegistrationNo: '2017/GP/014325',
    csosConnectHolder: 'per-lerato-mokoena',
    address: { street: '27 Mopanie Avenue', suburb: 'Lynnwood', city: 'Pretoria', municipality: 'City of Tshwane', province: 'Gauteng', postalCode: '0081' },
    domicilium: { kind: 'SECTION', section: 'SEC-21', text: 'Section 21, Mopanie Gardens, 27 Mopanie Avenue, Lynnwood, Pretoria 0081', alternateEmail: 'trustees@mopanie.example.co.za', formALodgedOn: '2025-09-08', rule: 'PMR 4(1)-(3)' },
    layout: 'Four two-storey walk-up blocks (A-D) round a central garden. Section 14 (first floor) is directly above section 9 (ground floor).',
    blocks: [
      { id: 'BLK-A', name: 'Block A', sections: ['SEC-01', 'SEC-02', 'SEC-03', 'SEC-04', 'SEC-05', 'SEC-06', 'SEC-07', 'SEC-08'] },
      { id: 'BLK-B', name: 'Block B', sections: ['SEC-09', 'SEC-10', 'SEC-11', 'SEC-12', 'SEC-13', 'SEC-14', 'SEC-15', 'SEC-16', 'SEC-17', 'SEC-18'] },
      { id: 'BLK-C', name: 'Block C', sections: ['SEC-19', 'SEC-20'] },
      { id: 'BLK-D', name: 'Block D', sections: ['SEC-21', 'SEC-22', 'SEC-23', 'SEC-24'] },
    ],
    sectionsCount: 24, utilitySections: 0, exclusiveUseAreas: [],
    totalFloorArea: 2000,
    commonProperty: 'Land, structure and roofs of four blocks, central garden and lapa, paved driveway and 24 covered parking bays (common property, allocated by trustee resolution, not EUAs), 6 visitors\' bays, vehicle and pedestrian gates, boundary wall with electric fence, refuse area.',
    financialYearEnd: '02-28',
    financialYearLabel: '1 March to 28 February',
    managementMode: 'SELF_MANAGED',
    selfManagedSince: '2025-08-31',
    formerManagingAgent: { org: 'org-capitol-managers', agreementEnded: '2025-08-31', resolution: 'TM-2025-06/2', rule: 'PMR 28(8) (ordinary resolution to decline renewal)', recordsDemandedOn: '2025-09-01', recordsReceivedOn: '2025-09-10', handover: 'HO-2025-01' },
    bookkeeper: 'org-ledwaba-bookkeeping',
    auditor: 'org-jacaranda-audit',
    insurer: 'org-kudu-insurance',
    broker: 'org-lynnwood-brokers',
    bank: 'org-fnb',
    bankAccounts: ['BA-ADMIN', 'BA-RESERVE'],
    referenceFormat: 'MG + two-digit section number (e.g. MG07)',
    trusteeQuorum: 2,
    trusteesNumber: 3,
    trusteesNumberFixedBy: 'AGM-2026-08',
    standingTrusteeMeeting: 'Last Thursday of each month, 18:30, section 21 lounge or video (TM-2026-06 / TR-2026-08)',
    nextAgmDeadline: '2027-06-30',
    plannedAgm: '2027-06-17',
    taxReference: '9xxxxxx412 (masked)',
    informationOfficer: 'per-lerato-mokoena',
    settings: {
      dueDateRule: '1st of each month in advance; where the 1st is not a business day, the next business day (levy notice 26 Jun 2026)',
      roundingPolicy: 'Largest-PQ section absorbs any rounding cent (no cent to place in FY2026/27)',
      reserveTransferBasis: 'RAISED',
      reserveTransferDay: '10th, or next business day',
      allocationOrder: ['INTEREST', 'LEGAL_COSTS', 'OLDEST_LEVY'],
      configurableRules: [
        { id: 'CFG-INTEREST-CEILING', rule: 'Interest ceiling', value: '2% a month', source: 'CSOS PD 2025; NCR reg 42 (figures.csv F013, F014)', marker: '[CONFLICT on the NCA class]' },
        { id: 'CFG-CSOS-BASE', rule: 'CSOS levy base', value: 'Admin levy only', source: 'PD 2025 cl 11.24, 11.26', marker: '[CONFLICT: regulation text does not split funds]' },
        { id: 'CFG-CSOS-DATES', rule: 'CSOS levy due dates', value: '30 Apr / 30 Jul / 30 Oct / 30 Jan', source: 'PD 2025 cl 11.40', marker: '[CONFLICT: CSOS FAQ says the 7th after quarter-end]' },
        { id: 'CFG-SPECIAL-NOTICE', rule: 'Notice for special/unanimous resolutions', value: '30 business days (the longer reading)', source: 'STSMA s6(2); PD 2025 cl 4.14', marker: '[CONFLICT]' },
        { id: 'CFG-VOID-WINDOW', rule: 'Window to apply to void a decision', value: '60 calendar days (warn early)', source: 'CSOS Act s41; PD 2025', marker: '[CONFLICT: PD reads business days]' },
        { id: 'CFG-REG2-25', rule: 'Reg 2 ratio exactly 25%', value: 'Tier (a)', source: 'Regs reg 2', marker: '[DRAFTING GAP]' },
        { id: 'CFG-FINAL-NOTICE-TRIGGER', rule: 'Final notice trigger', value: 'Mopanie: second instalment or 30 days (TR-2026-07). Tally default: first missed payment', source: 'PMR 25(2); model.md M5', marker: 'scheme choice' },
      ],
    },
  },

  organisations: [
    { id: 'org-fnb', kind: 'BANK', name: 'First National Bank (FNB)', note: 'Scheme\'s bank (sample). Statements imported as CSV daily; PDF downloaded monthly for the audit file.' },
    { id: 'org-kudu-insurance', kind: 'INSURER', name: 'Kudu Mutual Insurance Ltd (fictional)', claimsLine: '+27 10 555 0190', geyserHotline: '+27 10 555 0199', email: 'claims@kudu-mutual.example.co.za' },
    { id: 'org-lynnwood-brokers', kind: 'BROKER', name: 'Lynnwood Insurance Brokers (fictional)', contact: 'per-elmarie-joubert', fspNo: 'FSP 4xxx2 (masked)', phone: '+27 12 555 0144', email: 'claims@lynnwoodbrokers.example.co.za', commissionDisclosed: '12.5% of premium (sample)' },
    { id: 'org-jacaranda-audit', kind: 'AUDITOR', name: 'Jacaranda Audit Inc. (fictional)', contact: 'per-refilwe-sebego', irbaNo: 'IRBA 9xxxx1 (masked)', appointedBy: 'AGM-2026-07', independentOf: 'org-ledwaba-bookkeeping' },
    { id: 'org-ledwaba-bookkeeping', kind: 'BOOKKEEPER', name: 'Ledwaba Bookkeeping Services (fictional)', contact: 'per-kgomotso-ledwaba', fee: 'R2,500 a month (BL-BOOKKEEPING)', contractSigned: '2025-09-01', access: 'View-only on both bank accounts; cannot load or release payments; may not hold proxies', schemes: ['SCH-MOPANIE', 'SCH-BOUGAINVILLEA', 'SCH-KIAAT', 'SCH-PROTEA'], ffcNote: 'Whether a paid bookkeeper needs a PPRA Fidelity Fund Certificate is [UNVERIFIED] (Regs reg 1; law.md 2, 7)' },
    { id: 'org-csos', kind: 'AUTHORITY', name: 'Community Schemes Ombud Service (CSOS)', levyEmail: 'levypayments@csos.org.za', portal: 'CSOS Connect', note: 'CSOS board dissolved 6 Nov 2026; administrator appointed (law.md 9).' },
    { id: 'org-city-tshwane', kind: 'AUTHORITY', name: 'City of Tshwane', accountNo: '50xxxxx871 (masked)', what: 'Common-area electricity, water and refuse (bulk meters for common property only; units have their own municipal accounts)' },
    { id: 'org-sars', kind: 'AUTHORITY', name: 'South African Revenue Service', what: 'ITR14 annually (IN64)' },
    { id: 'org-capitol-managers', kind: 'MANAGING_AGENT', name: 'Capitol Sectional Managers (fictional)', note: 'Mopanie\'s managing agent to 31 Aug 2025; agreement not renewed (PMR 28(8)).' },
    { id: 'org-menlyn-rentals', kind: 'RENTAL_AGENT', name: 'Menlyn Rentals (fictional)', contact: 'per-carla-smuts', manages: ['SEC-10', 'SEC-15'], note: 'Pays levies for its landlords from its trust account, payer text "MENLYN RENTALS TRUST".' },
    { id: 'org-lynnwood-nest', kind: 'COMPANY_OWNER', name: 'Lynnwood Nest Investments (Pty) Ltd (fictional)', regNo: '2014/0xxxxx/07 (masked)', director: 'per-thandeka-zulu', owns: ['SEC-10'] },
    { id: 'org-khoza-trust', kind: 'TRUST_OWNER', name: 'Khoza Family Trust (fictional)', masterRef: 'IT 2xxx/2011 (masked)', trustee: 'per-sibusiso-khoza', owns: ['SEC-24'] },
    { id: 'org-mahomed-pienaar', kind: 'CONVEYANCER', name: 'Mahomed & Pienaar Inc. (fictional conveyancers)', contact: 'per-yusuf-mahomed', matter: 'Transfer of section 1, Venter to Mkhize' },
    { id: 'org-capital-valuations', kind: 'VALUER', name: 'Capital Valuations (Pty) Ltd (fictional)', did: 'VAL-2024-01' },
    { id: 'org-bluegum-qs', kind: 'VALUER', name: 'Bluegum Quantity Surveyors (fictional)' },
    { id: 'org-qs-partners', kind: 'VALUER', name: 'QS Partners Pretoria (fictional)' },
    { id: 'org-leakfind', kind: 'SPECIALIST', name: 'LeakFind Detection (fictional)', did: 'Leak detection report LF-0925 for section 20 (commissioned by the owner)' },
  ],
});

/* ---------- people ---------- */
(function () {
  const P = (id, name, o) => Object.assign({ id, name }, o);
  const sec = (n) => `SEC-${String(n).padStart(2, '0')}`;
  // serviceAddress: SECTION (default, PMR 4(5)) or ELECTED_EMAIL with the written election as evidence
  const atSection = (n) => ({ kind: 'SECTION', value: `Section ${n}, Mopanie Gardens, 27 Mopanie Avenue, Lynnwood 0081`, rule: 'PMR 4(5)' });
  const email = (addr, on, doc) => ({ kind: 'ELECTED_EMAIL', value: addr, electedOn: on, evidence: doc, rule: 'PMR 4(5)' });
  window.WORLD.people = [
    // trustees
    P('per-lerato-mokoena', 'Lerato Mokoena', { title: 'Ms', roles: ['OWNER', 'TRUSTEE', 'CHAIR'], sections: [sec(21)], resident: true, occupation: 'HR manager', email: 'lerato.mokoena@example.co.za', phone: '+27 82 555 0121', whatsapp: true, prefers: 'WHATSAPP', serviceAddress: email('lerato.mokoena@example.co.za', '2025-09-15', 'DOC-ELECT-21'), idNumber: '******0841', portal: 'ACTIVE', persona: 'The self-managing chair' }),
    P('per-pieter-vanwyk', 'Pieter van Wyk', { title: 'Mr', roles: ['OWNER', 'TRUSTEE', 'FINANCE_TRUSTEE'], sections: [sec(5)], resident: true, occupation: 'Retired cost accountant', email: 'pieter.vanwyk@example.co.za', phone: '+27 83 555 0105', whatsapp: true, prefers: 'EMAIL', serviceAddress: email('pieter.vanwyk@example.co.za', '2025-09-15', 'DOC-ELECT-05'), idNumber: '******0087', portal: 'ACTIVE', persona: 'The trustee-treasurer' }),
    P('per-anele-dube', 'Anele Dube', { title: 'Mr', roles: ['OWNER', 'TRUSTEE', 'MAINTENANCE_TRUSTEE'], sections: [sec(16)], resident: true, occupation: 'Electrical technician', email: 'anele.dube@example.co.za', phone: '+27 72 555 0116', whatsapp: true, prefers: 'WHATSAPP', serviceAddress: email('anele.dube@example.co.za', '2026-06-25', 'DOC-ELECT-16'), idNumber: '******1185', portal: 'ACTIVE', persona: 'The newly elected trustee (elected 18 Jun 2026)' }),
    // owners
    P('per-gerhard-venter', 'Gerhard Venter', { title: 'Mr', roles: ['OWNER'], sections: [sec(1)], resident: true, email: 'gventer@example.co.za', phone: '+27 82 555 0101', whatsapp: true, prefers: 'EMAIL', serviceAddress: email('gventer@example.co.za', '2025-10-02', 'DOC-ELECT-01'), idNumber: '******0089', portal: 'ACTIVE', note: 'Married in community of property to Elna Venter; selling section 1 (transfer expected Feb 2027).' }),
    P('per-elna-venter', 'Elna Venter', { title: 'Mrs', roles: ['OWNER'], sections: [sec(1)], resident: true, email: 'elna.venter@example.co.za', phone: '+27 82 555 0111', whatsapp: true, prefers: 'WHATSAPP', serviceAddress: atSection(1), idNumber: '******0082', portal: 'INVITED' }),
    P('per-johan-pretorius', 'Johan Pretorius', { title: 'Mr', roles: ['OWNER', 'FORMER_TRUSTEE'], sections: [sec(2)], resident: true, email: 'johan.p@example.co.za', phone: '+27 79 555 0102', whatsapp: true, prefers: 'EMAIL', serviceAddress: email('johan.p@example.co.za', '2025-09-15', 'DOC-ELECT-02'), idNumber: '******0080', portal: 'ACTIVE', note: 'Trustee until the AGM of 18 Jun 2026; did not stand again. Handover HO-2026-01 to Anele Dube.' }),
    P('per-nomvula-khumalo', 'Nomvula Khumalo', { title: 'Ms', roles: ['OWNER'], sections: [sec(3)], resident: true, email: 'n.khumalo@example.co.za', phone: '+27 71 555 0103', whatsapp: true, prefers: 'WHATSAPP', serviceAddress: email('n.khumalo@example.co.za', '2025-11-20', 'DOC-ELECT-03'), idNumber: '******0086', portal: 'ACTIVE' }),
    P('per-fatima-patel', 'Fatima Patel', { title: 'Mrs', roles: ['OWNER'], sections: [sec(4)], resident: true, email: 'fatima.patel@example.co.za', phone: '+27 84 555 0104', whatsapp: true, prefers: 'WHATSAPP', serviceAddress: atSection(4), idNumber: '******0084', portal: 'ACTIVE', note: 'Asked to enclose the ground-floor patio (IMP-2026-002).' }),
    P('per-sipho-mthembu', 'Sipho Mthembu', { title: 'Mr', roles: ['OWNER', 'LANDLORD'], sections: [sec(6)], resident: false, livesIn: 'Centurion', email: 'sipho.mthembu@example.co.za', phone: '+27 82 555 0106', whatsapp: true, prefers: 'EMAIL', serviceAddress: email('sipho.mthembu@example.co.za', '2025-09-30', 'DOC-ELECT-06'), idNumber: '******1083', portal: 'ACTIVE' }),
    P('per-suresh-naidoo', 'Suresh Naidoo', { title: 'Mr', roles: ['OWNER', 'LANDLORD'], sections: [sec(7)], resident: false, livesIn: 'Durban North', email: 's.naidoo@example.co.za', phone: '+27 83 555 0107', whatsapp: true, prefers: 'EMAIL', serviceAddress: email('s.naidoo@example.co.za', '2025-10-14', 'DOC-ELECT-07'), formerServiceAddress: atSection(7), idNumber: '******5087', portal: 'ACTIVE', persona: 'The owner-landlord', note: 'Lets section 7 to Ms P. Mahlangu. October and November levies unpaid; final notice FN-2026-011; acknowledgement of debt AOD-2026-001 signed 4 Dec 2026.' }),
    P('per-annelie-duplessis', 'Annelie du Plessis', { title: 'Ms', roles: ['OWNER'], sections: [sec(8)], resident: true, email: 'annelie.dp@example.co.za', phone: '+27 72 555 0108', whatsapp: true, prefers: 'WHATSAPP', serviceAddress: atSection(8), idNumber: '******0081', portal: 'ACTIVE', note: 'Two small dogs with consent (CON-2024-002, CON-2026-003).' }),
    P('per-jabulani-molefe', 'Jabulani Molefe', { title: 'Mr', roles: ['OWNER'], sections: [sec(9)], resident: true, email: 'j.molefe@example.co.za', phone: '+27 76 555 0109', whatsapp: true, prefers: 'WHATSAPP', serviceAddress: email('j.molefe@example.co.za', '2025-09-22', 'DOC-ELECT-09'), idNumber: '******0088', portal: 'ACTIVE', persona: 'The owner (owner below the burst geyser)' }),
    P('per-thandeka-zulu', 'Thandeka Zulu', { title: 'Mrs', roles: ['DIRECTOR_OF_OWNER'], sections: [sec(10)], resident: false, email: 'thandeka@lynnwoodnest.example.co.za', phone: '+27 82 555 0110', whatsapp: true, prefers: 'EMAIL', serviceAddress: email('thandeka@lynnwoodnest.example.co.za', '2025-09-18', 'DOC-ELECT-10'), idNumber: '******0080', portal: 'ACTIVE', note: 'Director of Lynnwood Nest Investments (Pty) Ltd, owner of section 10; appointed to vote for the company (PMR 20(7)).' }),
    P('per-themba-nkosi', 'Themba Nkosi', { title: 'Mr', roles: ['OWNER'], sections: [sec(11)], resident: true, email: 'themba.nkosi@example.co.za', phone: '+27 73 555 0111', whatsapp: true, prefers: 'EMAIL', serviceAddress: atSection(11), idNumber: '******1087', portal: 'INVITED', note: 'Pays on time with his own references ("NOV LEVY"); nudged to use MG11.' }),
    P('per-werner-steyn', 'Werner Steyn', { title: 'Mr', roles: ['OWNER'], sections: [sec(12)], resident: true, email: 'werner.steyn@example.co.za', phone: '+27 82 555 0112', whatsapp: false, prefers: 'EMAIL', serviceAddress: email('werner.steyn@example.co.za', '2025-09-15', 'DOC-ELECT-12'), idNumber: '******0085', portal: 'ACTIVE', note: 'Disputed the July back-dated adjustment (DSP-2026-002, resolved). December levy unpaid at 17 Dec.' }),
    P('per-lindiwe-mabaso', 'Lindiwe Mabaso', { title: 'Ms', roles: ['OWNER', 'LANDLORD'], sections: [sec(13)], resident: false, livesIn: 'Midrand', email: 'lindiwe.mabaso@example.co.za', phone: '+27 81 555 0113', whatsapp: true, prefers: 'WHATSAPP', serviceAddress: email('lindiwe.mabaso@example.co.za', '2025-10-01', 'DOC-ELECT-13'), idNumber: '******0089', portal: 'ACTIVE' }),
    P('per-riana-botha', 'Riana Botha', { title: 'Ms', roles: ['OWNER'], sections: [sec(14)], resident: true, email: 'riana.botha@example.co.za', phone: '+27 82 555 0114', whatsapp: true, prefers: 'WHATSAPP', serviceAddress: email('riana.botha@example.co.za', '2025-09-16', 'DOC-ELECT-14'), idNumber: '******0083', portal: 'ACTIVE', note: 'Her geyser burst on 12 Nov 2026 (INC-2026-031); paid the R2,000 excess on 2 Dec.' }),
    P('per-kevin-govender', 'Kevin Govender', { title: 'Mr', roles: ['OWNER', 'LANDLORD'], sections: [sec(15)], resident: false, livesIn: 'Umhlanga', email: 'kevin.govender@example.co.za', phone: '+27 83 555 0115', whatsapp: false, prefers: 'EMAIL', serviceAddress: email('kevin.govender@example.co.za', '2025-10-05', 'DOC-ELECT-15'), idNumber: '******0086', portal: 'INVITED' }),
    P('per-priya-govender', 'Priya Govender', { title: 'Mrs', roles: ['OWNER', 'LANDLORD'], sections: [sec(15)], resident: false, livesIn: 'Umhlanga', email: 'priya.govender@example.co.za', phone: '+27 83 555 0125', whatsapp: true, prefers: 'WHATSAPP', serviceAddress: email('priya.govender@example.co.za', '2025-10-05', 'DOC-ELECT-15'), idNumber: '******0080', portal: 'ACTIVE', note: 'Joint owner (undivided half share); the owners appointed her to vote (PMR 20(7)).' }),
    P('per-henk-coetzee', 'Henk Coetzee', { title: 'Mr', roles: ['OWNER'], sections: [sec(17)], resident: true, email: 'henk.coetzee@example.co.za', phone: '+27 82 555 0117', whatsapp: true, prefers: 'WHATSAPP', serviceAddress: atSection(17), idNumber: '******0084', portal: 'ACTIVE', note: 'Parking matter CC-2026-001 (boat trailer in a visitors\' bay), resolved.' }),
    P('per-danie-smit', 'Danie Smit', { title: 'Mr', roles: ['OWNER'], sections: [sec(18)], resident: true, email: 'danie.smit@example.co.za', phone: '+27 72 555 0118', whatsapp: true, prefers: 'EMAIL', serviceAddress: atSection(18), idNumber: '******0082', portal: 'ACTIVE', note: 'Paid November with "MG81" (transposed digits).' }),
    P('per-grace-mokwena', 'Grace Mokwena', { title: 'Ms', roles: ['OWNER'], sections: [sec(19)], resident: true, email: 'grace.mokwena@example.co.za', phone: '+27 76 555 0119', whatsapp: true, prefers: 'WHATSAPP', serviceAddress: email('grace.mokwena@example.co.za', '2025-09-19', 'DOC-ELECT-19'), idNumber: '******0081', portal: 'ACTIVE', note: 'Ceiling damaged by section 20\'s balcony (RD-2026-001).' }),
    P('per-bongani-sithole', 'Bongani Sithole', { title: 'Mr', roles: ['OWNER'], sections: [sec(20)], resident: true, email: 'bongani.sithole@example.co.za', phone: '+27 82 555 0120', whatsapp: true, prefers: 'WHATSAPP', serviceAddress: atSection(20), idNumber: '******0088', portal: 'ACTIVE', note: 'Repair demand RD-2026-001 for his balcony waterproofing and drain; repaired 27 Nov.' }),
    P('per-anand-reddy', 'Anand Reddy', { title: 'Dr', roles: ['OWNER'], sections: [sec(22)], resident: true, email: 'dr.reddy@example.co.za', phone: '+27 83 555 0122', whatsapp: true, prefers: 'EMAIL', serviceAddress: email('dr.reddy@example.co.za', '2025-09-15', 'DOC-ELECT-22'), idNumber: '******0089', portal: 'ACTIVE', note: 'Overpaid November by R490.00; credit used against December (TM-2026-11/4).' }),
    P('per-mark-jacobs', 'Mark Jacobs', { title: 'Mr', roles: ['OWNER'], sections: [sec(23)], resident: true, email: 'mark.jacobs@example.co.za', phone: '+27 84 555 0123', whatsapp: true, prefers: 'EMAIL', serviceAddress: email('mark.jacobs@example.co.za', '2025-09-25', 'DOC-ELECT-23'), idNumber: '******0087', portal: 'ACTIVE', note: 'Asked to install an inverter and batteries (CON-2026-006), waiting for conduct rule 15.' }),
    P('per-sibusiso-khoza', 'Sibusiso Khoza', { title: 'Mr', roles: ['TRUSTEE_OF_OWNER'], sections: [sec(24)], resident: false, livesIn: 'Waterkloof', email: 'sibusiso.khoza@example.co.za', phone: '+27 82 555 0124', whatsapp: true, prefers: 'EMAIL', serviceAddress: email('sibusiso.khoza@example.co.za', '2025-09-28', 'DOC-ELECT-24'), idNumber: '******0085', portal: 'ACTIVE', note: 'Trustee of the Khoza Family Trust (owner of section 24); votes for the trust.' }),
    // occupiers who are not owners
    P('per-kabelo-moloi', 'Kabelo Moloi', { title: 'Mr', roles: ['TENANT'], sections: [sec(6)], resident: true, email: 'kabelo.moloi@example.co.za', phone: '+27 71 555 0206', whatsapp: true, prefers: 'WHATSAPP', serviceAddress: atSection(6), idNumber: '******0083', portal: 'TENANT_ACTIVE', note: 'Dog with consent CON-2026-005 after CC-2026-003.' }),
    P('per-palesa-mahlangu', 'Palesa Mahlangu', { title: 'Ms', roles: ['TENANT'], sections: [sec(7)], resident: true, email: 'palesa.m@example.co.za', phone: '+27 72 555 0207', whatsapp: true, prefers: 'WHATSAPP', serviceAddress: atSection(7), idNumber: '******0086', portal: 'TENANT_ACTIVE', persona: 'The tenant', note: 'Pays her rent to Mr Naidoo. Owes the body corporate nothing; never sent arrears notices (PMR 4(6)).' }),
    P('per-lucas-mahlaba', 'Lucas Mahlaba', { title: 'Mr', roles: ['TENANT'], sections: [sec(10)], resident: true, email: 'lucas.mahlaba@example.co.za', phone: '+27 73 555 0210', whatsapp: true, prefers: 'WHATSAPP', serviceAddress: atSection(10), idNumber: '******0084', portal: 'TENANT_INVITED' }),
    P('per-ruan-botes', 'Ruan Botes', { title: 'Mr', roles: ['TENANT'], sections: [sec(13)], resident: true, email: 'ruan.botes@example.co.za', phone: '+27 76 555 0213', whatsapp: true, prefers: 'WHATSAPP', serviceAddress: atSection(13), idNumber: '******0088', portal: 'TENANT_ACTIVE', note: 'Noise complaints CC-2026-002; hearing 1 Dec, final written warning.' }),
    P('per-ayanda-ndlovu', 'Ayanda Ndlovu', { title: 'Ms', roles: ['TENANT'], sections: [sec(15)], resident: true, email: 'ayanda.ndlovu@example.co.za', phone: '+27 74 555 0215', whatsapp: true, prefers: 'WHATSAPP', serviceAddress: atSection(15), idNumber: '******0082', portal: 'TENANT_ACTIVE' }),
    P('per-gladys-khoza', 'Gladys Khoza', { title: 'Mrs', roles: ['OCCUPIER'], sections: [sec(24)], resident: true, phone: '+27 12 555 0224', whatsapp: false, prefers: 'HAND', serviceAddress: atSection(24), idNumber: '******0080', portal: 'NONE', note: 'Mother of the trust\'s trustee; lives in section 24 (occupancy basis OTHER). Prefers notices by hand.' }),
    // buyer
    P('per-zanele-mkhize', 'Zanele Mkhize', { title: 'Ms', roles: ['BUYER'], sections: [sec(1)], resident: false, email: 'zanele.mkhize@example.co.za', phone: '+27 82 555 0301', whatsapp: true, prefers: 'EMAIL', note: 'Buying section 1; transfer expected February 2027 (CLR-2026-001).' }),
    // outside people
    P('per-kgomotso-ledwaba', 'Kgomotso Ledwaba', { title: 'Ms', roles: ['BOOKKEEPER'], org: 'org-ledwaba-bookkeeping', email: 'kgomotso@ledwababooks.example.co.za', phone: '+27 82 555 0401', whatsapp: true, prefers: 'EMAIL', persona: 'The external bookkeeper', note: 'Not a trustee, not a signatory, view-only bank access; may not hold proxies.' }),
    P('per-refilwe-sebego', 'Refilwe Sebego CA(SA)', { title: 'Ms', roles: ['AUDITOR'], org: 'org-jacaranda-audit', email: 'refilwe@jacarandaaudit.example.co.za', phone: '+27 12 555 0402', prefers: 'EMAIL', persona: 'The auditor' }),
    P('per-elmarie-joubert', 'Elmarie Joubert', { title: 'Ms', roles: ['BROKER'], org: 'org-lynnwood-brokers', email: 'elmarie@lynnwoodbrokers.example.co.za', phone: '+27 82 555 0403', whatsapp: true, prefers: 'EMAIL', persona: 'The broker' }),
    P('per-andre-nel', 'André Nel', { title: 'Mr', roles: ['ASSESSOR'], org: 'org-kudu-insurance', email: 'andre.nel@kudu-mutual.example.co.za', phone: '+27 82 555 0404', prefers: 'EMAIL' }),
    P('per-carla-smuts', 'Carla Smuts', { title: 'Ms', roles: ['RENTAL_AGENT'], org: 'org-menlyn-rentals', email: 'carla@menlynrentals.example.co.za', phone: '+27 12 555 0405', prefers: 'EMAIL' }),
    P('per-yusuf-mahomed', 'Yusuf Mahomed', { title: 'Mr', roles: ['CONVEYANCER'], org: 'org-mahomed-pienaar', email: 'yusuf@mpinc.example.co.za', phone: '+27 12 555 0406', prefers: 'EMAIL' }),
  ];
})();

/* ---------- sections, ownership, occupancy, bondholders ---------- */
(function () {
  const W = window.WORLD;
  const floorOf = (n) => (n <= 4 || (n >= 9 && n <= 13) || n === 19 || n === 21 || n === 22 ? 'Ground' : 'First');
  const blockOf = (n) => (n <= 8 ? 'BLK-A' : n <= 18 ? 'BLK-B' : n <= 20 ? 'BLK-C' : 'BLK-D');
  const above = { 5: 1, 6: 2, 7: 3, 8: 4, 14: 9, 15: 10, 16: 11, 17: 12, 18: 13, 20: 19, 23: 21, 24: 22 };
  const owners = {
    1: ['per-gerhard-venter', 'per-elna-venter'], 2: ['per-johan-pretorius'], 3: ['per-nomvula-khumalo'], 4: ['per-fatima-patel'],
    5: ['per-pieter-vanwyk'], 6: ['per-sipho-mthembu'], 7: ['per-suresh-naidoo'], 8: ['per-annelie-duplessis'], 9: ['per-jabulani-molefe'],
    10: ['org-lynnwood-nest'], 11: ['per-themba-nkosi'], 12: ['per-werner-steyn'], 13: ['per-lindiwe-mabaso'], 14: ['per-riana-botha'],
    15: ['per-kevin-govender', 'per-priya-govender'], 16: ['per-anele-dube'], 17: ['per-henk-coetzee'], 18: ['per-danie-smit'],
    19: ['per-grace-mokwena'], 20: ['per-bongani-sithole'], 21: ['per-lerato-mokoena'], 22: ['per-anand-reddy'], 23: ['per-mark-jacobs'], 24: ['org-khoza-trust'],
  };
  const ownerType = { 1: 'SPOUSES_IN_COMMUNITY', 10: 'COMPANY', 15: 'JOINT', 24: 'TRUST' };
  const votesThrough = { 1: 'per-gerhard-venter', 10: 'per-thandeka-zulu', 15: 'per-priya-govender', 24: 'per-sibusiso-khoza' };
  const since = { 1: '2004-05-12', 2: '1999-03-01', 3: '2019-07-22', 4: '2011-02-14', 5: '2008-10-01', 6: '2016-04-08', 7: '2015-06-19', 8: '2013-09-30', 9: '2017-01-16', 10: '2014-11-03', 11: '2020-03-02', 12: '2009-08-21', 13: '2018-05-10', 14: '2012-12-07', 15: '2021-06-25', 16: '2022-02-11', 17: '2006-07-14', 18: '2010-01-29', 19: '2023-04-20', 20: '2019-11-15', 21: '2016-08-26', 22: '2014-03-31', 23: '2024-09-13', 24: '2011-05-05' };
  const tenants = { 6: ['per-kabelo-moloi', '2025-02-01', 'TENANT'], 7: ['per-palesa-mahlangu', '2024-03-01', 'TENANT'], 10: ['per-lucas-mahlaba', '2026-01-01', 'TENANT'], 13: ['per-ruan-botes', '2026-04-01', 'TENANT'], 15: ['per-ayanda-ndlovu', '2025-07-01', 'TENANT'], 24: ['per-gladys-khoza', '2011-06-01', 'OTHER'] };
  const bond = { 1: 'Standard Bank Home Loans', 3: 'ABSA Home Loans', 5: null, 6: 'Nedbank Home Loans', 7: 'FNB Home Loans', 9: 'Standard Bank Home Loans', 11: 'FNB Home Loans', 13: 'Nedbank Home Loans', 15: 'ABSA Home Loans', 16: 'Standard Bank Home Loans', 19: 'FNB Home Loans', 20: 'ABSA Home Loans', 21: 'Nedbank Home Loans', 23: 'Standard Bank Home Loans' };
  W.sections = []; W.ownerships = []; W.occupancies = []; W.bondholders = [];
  for (let n = 1; n <= 24; n++) {
    const id = `SEC-${String(n).padStart(2, '0')}`;
    const area = n <= 8 ? 70 : n <= 20 ? 85 : 105;
    const pq = area / 2000;
    const lv = area === 70 ? [1400, 252, 18] : area === 85 ? [1700, 306, 24] : [2100, 378, 32];
    const occ = tenants[n];
    W.sections.push({
      id, number: n, kind: 'PRIMARY', use: 'Residential', block: blockOf(n), floor: floorOf(n), floorArea: area,
      registeredPQ: pq, levyPQ: pq, voteValue: pq, bedrooms: area === 70 ? 2 : area === 85 ? 2 : 3,
      sectionBelow: above[n] ? `SEC-${String(above[n]).padStart(2, '0')}` : null,
      sectionAbove: Object.keys(above).find((k) => above[k] === n) ? `SEC-${String(Object.keys(above).find((k) => above[k] === n)).padStart(2, '0')}` : null,
      reference: `MG${String(n).padStart(2, '0')}`,
      parkingBay: `P${String(n).padStart(2, '0')}`,
      replacementValue: Math.round(pq * 43200000),
      monthlyLevy: { admin: lv[0], reserve: lv[1], csos: lv[2], total: lv[0] + lv[1] + lv[2] },
      ownership: `own-${String(n).padStart(2, '0')}`,
      occupancy: `occ-${String(n).padStart(2, '0')}`,
      residentOrLandlord: occ && occ[2] === 'TENANT' ? 'LANDLORD' : occ && occ[2] === 'OTHER' ? 'FAMILY_OCCUPIED' : 'RESIDENT',
      components: n === 14 ? ['CMP-GEY-14'] : n === 9 ? ['CMP-GEY-09'] : [`CMP-GEY-${String(n).padStart(2, '0')}`],
      collectionState: n === 7 ? 'UNDER_ARRANGEMENT' : n === 12 || n === 15 ? 'IN_ARREARS' : 'CURRENT',
    });
    W.ownerships.push({
      id: `own-${String(n).padStart(2, '0')}`, section: id, owners: owners[n], ownerType: ownerType[n] || 'NATURAL',
      votesThrough: votesThrough[n] || owners[n][0], from: since[n], to: null,
      state: n === 1 ? 'REGISTERED' : 'REGISTERED',
      saleInProgress: n === 1 ? { buyer: 'per-zanele-mkhize', conveyancer: 'org-mahomed-pienaar', clearance: 'CLR-2026-001', expectedTransfer: '2027-02-15', note: 'Clearance figures requested 9 Dec 2026, after the December levy run. The January run will flag the section until the transfer date is recorded.' } : null,
      bondholders: bond[n] ? [`BH-${String(n).padStart(2, '0')}`] : [],
    });
    W.occupancies.push({
      id: `occ-${String(n).padStart(2, '0')}`, section: id,
      occupant: occ ? occ[0] : owners[n][0].startsWith('org-') ? null : owners[n][0],
      basis: occ ? occ[2] : 'OWNER', from: occ ? occ[1] : since[n], to: null,
      rulesDeliveredOn: occ ? occ[1] : null,
      onTenantList: !!(occ && occ[2] === 'TENANT'),
    });
    if (bond[n]) W.bondholders.push({ id: `BH-${String(n).padStart(2, '0')}`, section: id, name: bond[n], notifiedOn: since[n], getsMeetingNotices: true, rule: 'PMR 2; PMR 15(1)' });
  }
})();

/* ---------- trustees ---------- */
Object.assign(window.WORLD, {
  trusteeBoard: {
    id: 'TB-2026', numberDeterminedAt: 'AGM-2026-08', number: 3, quorum: 2, quorumRule: 'PMR 13(1): 50% by number, not less than two',
    castingVote: 'Chair has a casting vote because there are more than two trustees (PMR 14)', chair: 'per-lerato-mokoena', chairElectedAt: 'TM-2026-06',
    terms: [
      { id: 'TT-2026-LM', person: 'per-lerato-mokoena', isMember: true, office: 'CHAIR', electedAt: 'AGM-2026-09', electedOn: '2026-06-18', termEndsAt: 'End of the 2027 AGM (PMR 7(6))', state: 'IN_OFFICE', firstElected: '2024-06-20', interestsDeclared: [], bankRole: 'Signatory: releaser', csosForm: 'CS 1A lodged 29 Jun 2026' },
      { id: 'TT-2026-PV', person: 'per-pieter-vanwyk', isMember: true, office: 'FINANCE', electedAt: 'AGM-2026-09', electedOn: '2026-06-18', termEndsAt: 'End of the 2027 AGM (PMR 7(6))', state: 'IN_OFFICE', firstElected: '2023-06-22', interestsDeclared: [], bankRole: 'Signatory: loader and releaser' },
      { id: 'TT-2026-AD', person: 'per-anele-dube', isMember: true, office: 'MAINTENANCE', electedAt: 'AGM-2026-09', electedOn: '2026-06-18', termEndsAt: 'End of the 2027 AGM (PMR 7(6))', state: 'IN_OFFICE', firstElected: '2026-06-18', interestsDeclared: [{ date: '2026-09-23', meeting: 'TM-2026-09', interest: 'His cousin works for Volt Electrical as an apprentice; he declared it and does not approve or release Volt payments alone. The trustees decided the interest is not material for routine call-outs; Volt payments are released by Van Wyk or Mokoena.', rule: 'PMR 6(3); PMR 14; STSMA s8(2)(b)' }], bankRole: 'Signatory: loader and releaser (from 29 Jun 2026)' },
      { id: 'TT-2025-JP', person: 'per-johan-pretorius', isMember: true, office: 'TRUSTEE', electedOn: '2025-06-19', termEndsAt: 'End of the 2026 AGM', state: 'TERM_ENDED', endedOn: '2026-06-18', note: 'Did not stand again. Bank mandate removed 29 Jun 2026; online banking user revoked 22 Jun 2026; handover HO-2026-01.' },
    ],
  },
});

/* ---------- contractors and suppliers (fictional) ---------- */
Object.assign(window.WORLD, {
  contractors: [
    { id: 'ctr-bulwer-plumbing', name: 'Bulwer Plumbing (fictional)', trade: 'Plumbing; insurer\'s preferred geyser supplier', contact: 'Sizwe Bulwer', phone: '+27 12 555 0501', email: 'jobs@bulwerplumbing.example.co.za', registrations: [{ kind: 'PIRB licensed plumber', number: 'PIRB L0xxxx7 (masked)', expires: '2027-06-30' }], coida: { letterNo: 'COIDA LOGS 99xxxx12', validTo: '2027-03-31', state: 'VALID' }, publicLiability: { cover: 5000000, insurer: 'Hollard (sample)', expires: '2027-05-31', state: 'VALID' }, bank: { verified: true, verifiedOn: '2025-10-03', verifiedBy: 'per-pieter-vanwyk', method: 'Phoned the number on the letterhead', account: 'FNB ••• 2218' }, relatedParty: null, jobs: ['WO-2026-013', 'WO-2026-018'], rating: 4.7 },
    { id: 'ctr-moot-ceilings', name: 'Moot Ceilings (fictional)', trade: 'Ceilings, drywall and painting (interior)', contact: 'Jacques Moolman', phone: '+27 12 555 0502', email: 'quotes@mootceilings.example.co.za', registrations: [], coida: { letterNo: 'COIDA LOGS 99xxxx40', validTo: '2027-02-28', state: 'VALID' }, publicLiability: { cover: 2000000, insurer: 'Santam (sample)', expires: '2027-01-31', state: 'EXPIRING', note: 'Renewal certificate requested 14 Dec' }, bank: { verified: true, verifiedOn: '2026-11-17', verifiedBy: 'per-pieter-vanwyk', method: 'Phoned the number on the letterhead', account: 'Standard Bank ••• 7781' }, relatedParty: null, jobs: ['WO-2026-019'], rating: 4.5 },
    { id: 'ctr-groen-vingers', name: 'Groen Vingers Garden Services (fictional)', trade: 'Garden services', contract: { id: 'CTR-GARDEN-2026', from: '2026-03-01', to: '2027-02-28', monthly: 4500, signedBy: ['per-lerato-mokoena', 'per-pieter-vanwyk'], resolution: 'TM-2026-03/2' }, coida: { letterNo: 'COIDA LOGS 99xxxx55', validTo: '2027-03-31', state: 'VALID' }, publicLiability: { cover: 1000000, expires: '2027-02-28', state: 'VALID' }, bank: { verified: true, verifiedOn: '2025-09-05', account: 'Capitec ••• 0912' }, relatedParty: null },
    { id: 'ctr-spotless', name: 'Spotless Lynnwood Cleaning (fictional)', trade: 'Cleaning of stairwells, lapa and refuse area', contract: { id: 'CTR-CLEAN-2026', from: '2026-03-01', to: '2027-02-28', monthly: 3500, signedBy: ['per-lerato-mokoena', 'per-pieter-vanwyk'], resolution: 'TM-2026-03/2' }, coida: { letterNo: 'COIDA LOGS 99xxxx61', validTo: '2027-03-31', state: 'VALID' }, publicLiability: { cover: 1000000, expires: '2027-04-30', state: 'VALID' }, bank: { verified: true, verifiedOn: '2025-09-05', account: 'ABSA ••• 4471' }, relatedParty: null },
    { id: 'ctr-sentinel', name: 'Sentinel Armed Response (fictional)', trade: 'Armed response and gate monitoring', contract: { id: 'CTR-SEC-2025', from: '2025-09-01', to: '2027-08-31', monthly: 5000, signedBy: ['per-lerato-mokoena', 'per-pieter-vanwyk'], resolution: 'TM-2025-08/3' }, registrations: [{ kind: 'PSIRA', number: 'PSIRA 3xxxx9 (masked)', expires: '2027-04-30' }], coida: { letterNo: 'COIDA LOGS 99xxxx70', validTo: '2027-03-31', state: 'VALID' }, publicLiability: { cover: 10000000, expires: '2027-08-31', state: 'VALID' }, bank: { verified: true, verifiedOn: '2025-09-02', account: 'Nedbank ••• 6630' }, relatedParty: null },
    { id: 'ctr-gatewise', name: 'GateWise Automation (fictional)', trade: 'Gate motors and access control', coida: { letterNo: 'COIDA LOGS 99xxxx83', validTo: '2027-03-31', state: 'VALID' }, publicLiability: { cover: 2000000, expires: '2027-06-30', state: 'VALID' }, bank: { verified: true, verifiedOn: '2026-08-14', account: 'FNB ••• 3349' }, relatedParty: null, jobs: ['WO-2026-011'] },
    { id: 'ctr-volt', name: 'Volt Electrical (fictional)', trade: 'Electrical (registered electrician, issues electrical CoCs)', registrations: [{ kind: 'ECB registered electrical contractor', number: 'ECB 1xxxx3 (masked)', expires: '2027-09-30' }], coida: { letterNo: 'COIDA LOGS 99xxxx91', validTo: '2027-03-31', state: 'VALID' }, publicLiability: { cover: 5000000, expires: '2027-03-31', state: 'VALID' }, bank: { verified: true, verifiedOn: '2026-07-10', account: 'Standard Bank ••• 5528' }, relatedParty: { trustee: 'per-anele-dube', nature: 'Trustee\'s cousin is an apprentice there', declaredAt: 'TM-2026-09', handling: 'Anele Dube may load but never release Volt payments' }, jobs: ['WO-2026-009', 'WO-2026-021'] },
    { id: 'ctr-firesafe', name: 'FireSafe Services (fictional)', trade: 'Fire equipment servicing (SANS 1475)', coida: { letterNo: 'COIDA LOGS 99xxxx02', validTo: '2027-03-31', state: 'VALID' }, publicLiability: { cover: 2000000, expires: '2027-05-31', state: 'VALID' }, bank: { verified: true, verifiedOn: '2025-06-10', account: 'FNB ••• 8814' }, relatedParty: null, jobs: ['WO-2026-007'] },
    { id: 'ctr-bugoff', name: 'BugOff Pest Control (fictional)', trade: 'Pest control (registered pest control operator)', registrations: [{ kind: 'Act 36 PCO registration', number: 'P0xxx1 (masked)', expires: '2027-12-31' }], coida: { letterNo: 'COIDA LOGS 99xxxx14', validTo: '2027-03-31', state: 'VALID' }, publicLiability: { cover: 1000000, expires: '2027-02-28', state: 'VALID' }, bank: { verified: true, verifiedOn: '2025-09-12', account: 'Capitec ••• 3307' }, relatedParty: null, jobs: ['WO-2026-003', 'WO-2026-016'] },
    { id: 'ctr-fixit', name: 'Fixit Maintenance (fictional)', trade: 'Handyman: paving patches, painting small areas, gutters', coida: { letterNo: 'COIDA LOGS 99xxxx26', validTo: '2027-03-31', state: 'VALID' }, publicLiability: { cover: 1000000, expires: '2027-01-15', state: 'EXPIRING', note: 'Expires before year-end; new certificate needed before the next order after 15 Jan' }, bank: { verified: true, verifiedOn: '2026-05-08', account: 'ABSA ••• 1176' }, relatedParty: null, jobs: ['WO-2026-004', 'WO-2026-015', 'WO-2026-023'] },
    { id: 'ctr-pretoria-coatings', name: 'Pretoria Coatings & Waterproofing (fictional)', trade: 'Exterior painting and waterproofing', coida: { letterNo: 'COIDA LOGS 99xxxx38', validTo: '2027-03-31', state: 'VALID' }, publicLiability: { cover: 10000000, expires: '2027-07-31', state: 'VALID' }, guarantees: 'Offers 5-year workmanship guarantee and 10-year torch-on membrane guarantee', bank: { verified: false }, relatedParty: null, quotes: ['QT-2026-020-A'] },
    { id: 'ctr-highveld-painters', name: 'Highveld Painters (fictional)', trade: 'Exterior painting', coida: { letterNo: 'COIDA LOGS 99xxxx47', validTo: '2026-11-30', state: 'EXPIRED', note: 'Letter of good standing expired 30 Nov 2026; asked for a new one on 11 Dec. No order can be approved until it is on file.' }, publicLiability: { cover: 5000000, expires: '2027-02-28', state: 'VALID' }, bank: { verified: false }, relatedParty: null, quotes: ['QT-2026-020-B'] },
    { id: 'ctr-rooftop-seal', name: 'Rooftop Seal & Paint (fictional)', trade: 'Roofing, waterproofing and painting', coida: { letterNo: 'COIDA LOGS 99xxxx59', validTo: '2027-03-31', state: 'VALID' }, publicLiability: { cover: 10000000, expires: '2027-10-31', state: 'VALID' }, bank: { verified: false }, relatedParty: null, quotes: ['QT-2026-020-C'] },
    { id: 'ctr-lynnwood-hardware', name: 'Lynnwood Hardware (fictional)', trade: 'Supplier (consumables)', kind: 'SUPPLIER', bank: { verified: true, verifiedOn: '2025-09-20', account: 'FNB ••• 0044' } },
    { id: 'ctr-printhub', name: 'Lynnwood PrintHub (fictional)', trade: 'Supplier (printing)', kind: 'SUPPLIER', bank: { verified: true, verifiedOn: '2026-06-20', account: 'Nedbank ••• 9032' } },
  ],
});

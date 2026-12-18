/* world-building.js — components, the 10-year plan (MRRP) and reserve tests, incidents, work orders, quotes, contractors' jobs,
 * the repair demand, improvements, the insurance policy, valuations and claims.
 * SAMPLE DATA. Fictional scheme; sample amounts. Component lives and responsibilities come from data/property/components.csv. */
window.WORLD = window.WORLD || {};
Object.assign(window.WORLD, {
  components: [
    { id: 'CMP-ROOF', name: 'Roofs (IBR sheeting on timber trusses), blocks A-D', location: 'COMMON_PROPERTY', serves: 'ALL', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(l)' }, installedOn: '1998', lastDone: '2014-03 (re-sheeted block B after hail)', usefulLife: { years: 20, source: 'components.csv (Fynbos Park plan)' }, nextDue: 'FY2033/34', condition: 'Fair: rust spots on blocks A and C; fixings loose on D', planItem: 'PI-03', certificates: [] },
    { id: 'CMP-GUTTERS', name: 'Gutters and downpipes', location: 'COMMON_PROPERTY', serves: 'ALL', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(l)' }, usefulLife: { years: 'annual clean', source: 'components.csv' }, lastDone: '2025-12-04', nextDue: '2026-12-21', condition: 'Overflowing on block D in the 9 Dec storm', planItem: 'PI-03', workOrders: ['WO-2026-023'] },
    { id: 'CMP-PAINT-EXT', name: 'Exterior paint, four blocks and boundary wall (inner face)', location: 'COMMON_PROPERTY', serves: 'ALL', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(l)' }, lastDone: '2023-03', usefulLife: { years: '8-10', source: 'components.csv (Trafalgar; Kandua 3-7)' }, nextDue: 'FY2032/33', condition: 'Good; chalking on north walls', planItem: 'PI-01' },
    { id: 'CMP-WATERPROOF', name: 'Torch-on waterproofing, parapet flat roofs over stairwells', location: 'COMMON_PROPERTY', serves: 'ALL', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(l)' }, lastDone: '2018-10', usefulLife: { years: '10-15', source: 'components.csv (not independently verified)' }, nextDue: 'FY2032/33 with painting', condition: 'Fair; two blisters on block B', planItem: 'PI-01', certificates: [{ kind: 'Membrane guarantee 10 years', issuer: 'Previous contractor', expires: '2028-10-31' }] },
    { id: 'CMP-PAVING', name: 'Paved driveway and parking (approx. 1,150 m²)', location: 'COMMON_PROPERTY', serves: 'ALL', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(l)' }, lastDone: '2026-05-14 (patch at gate)', usefulLife: { years: 'not stated', source: 'components.csv' }, nextDue: 'FY2030/31', condition: 'Fair; tree-root lifting near bay P17', planItem: 'PI-04', workOrders: ['WO-2026-004'] },
    { id: 'CMP-GATE-VEH', name: 'Vehicle sliding gate', location: 'COMMON_PROPERTY', serves: 'ALL', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(q)' }, installedOn: '2012', condition: 'Good', planItem: 'PI-02' },
    { id: 'CMP-GATE-MOTOR', name: 'Gate motor (1000 kg, 24V)', location: 'COMMON_PROPERTY', serves: 'ALL', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(q)' }, installedOn: '2019-02', usefulLife: { years: 'replace if over 10 years and parts scarce', source: 'components.csv (Kandua)' }, lastDone: '2026-08-18 (control board replaced)', nextDue: 'FY2028/29', condition: 'Fair after the board repair', planItem: 'PI-02', workOrders: ['WO-2026-011'], claims: ['CLM-2026-001'] },
    { id: 'CMP-GATE-BATTERY', name: 'Gate motor batteries (2 x 12V 7Ah)', location: 'COMMON_PROPERTY', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(q)' }, lastDone: '2025-11', usefulLife: { years: 'consumable', source: 'components.csv' }, nextDue: '2027-11', fundedFrom: 'ADMIN' },
    { id: 'CMP-ACCESS', name: 'Pedestrian gate intercom and remotes system', location: 'COMMON_PROPERTY', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(q)', note: 'Individual remotes are the occupier\'s own (R350 each from GateWise)' }, installedOn: '2017', condition: 'Fair', planItem: 'PI-02' },
    { id: 'CMP-ELEC-FENCE', name: 'Electric fence and energiser on the boundary wall', location: 'COMMON_PROPERTY', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(q)' }, installedOn: '2016', certificates: [{ kind: 'Electric fence system certificate', issued: '2022-05-10' }], condition: 'Good', planItem: 'PI-02' },
    { id: 'CMP-BOUNDARY', name: 'Boundary walls (precast and brick)', location: 'COMMON_PROPERTY', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(l)' }, condition: 'Crack on east side, 9 m section, monitored monthly (INC-2026-028)', planItem: 'PI-05', incidents: ['INC-2026-028'] },
    { id: 'CMP-LIGHTS', name: 'Common-area lighting (stairwells, paths, visitors\' parking)', location: 'COMMON_PROPERTY', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(q)', note: 'Bulbs: admin fund; an energy-efficient upgrade: reserve (components.csv)' }, lastDone: '2026-12-11 (LED fittings at visitors\' parking)', fundedFrom: 'ADMIN', workOrders: ['WO-2026-009', 'WO-2026-021'] },
    { id: 'CMP-FIRE', name: 'Fire extinguishers (8) and hose reels (4)', location: 'COMMON_PROPERTY', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(q)' }, lastDone: '2026-06-15', usefulLife: { years: 'annual service; hose boxes 15', source: 'components.csv' }, nextDue: '2027-06', fundedFrom: 'ADMIN', certificates: [{ kind: 'Service certificate SANS 1475', issuer: 'ctr-firesafe', issued: '2026-06-15', expires: '2027-06-15' }], workOrders: ['WO-2026-007'] },
    { id: 'CMP-SEWER', name: 'Sewer and stormwater drains (common)', location: 'COMMON_PROPERTY', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(r): pipes serving more than one section' }, lastDone: '2026-09-09 (block A blockage)', fundedFrom: 'ADMIN', workOrders: ['WO-2026-013'] },
    { id: 'CMP-RISERS', name: 'Water supply risers and cold pipes to the median line', location: 'COMMON_PROPERTY', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(r); GMA: owner maintains hot pipes and cold pipes within the median of the wall' }, condition: 'Unknown; galvanised, 1998' },
    { id: 'CMP-ELEC-RETIC', name: 'Electrical reticulation and core cabling', location: 'COMMON_PROPERTY', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(r)' }, usefulLife: { years: 'more than 10 (not replaced within the plan)', source: 'components.csv' }, planStatus: 'EXCLUDED: beyond the 10-year horizon' },
    { id: 'CMP-LAPA', name: 'Garden lapa and braai area', location: 'COMMON_PROPERTY', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(l)' }, condition: 'Good; thatch treated 2024' },
    { id: 'CMP-REFUSE', name: 'Refuse enclosure', location: 'COMMON_PROPERTY', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(l)' }, condition: 'Good' },
    { id: 'CMP-BAL-20', name: 'Balcony, tiles, waterproofing and drain outlet of section 20', location: 'SECTION(20)', serves: ['SEC-20'], responsibility: { party: 'OWNER', rule: 'STSMA s13(1)(c)', schemeRule: 'Balcony inside the section boundary on the sectional plan (sheet 4); components.csv: balconies are a grey area that depends on the plan and rules', note: 'Re-waterproofed by the owner 27 Nov 2026; 5-year guarantee' }, lastDone: '2026-11-27', certificates: [{ kind: 'Waterproofing guarantee 5 years', issuer: 'Owner\'s contractor (Sealtite, fictional)', issued: '2026-11-27', expires: '2031-11-27' }], repairDemands: ['RD-2026-001'] },
    { id: 'CMP-WINDOWS', name: 'Windows and doors in boundary walls', location: 'SECTIONS', responsibility: { party: 'SHARED', rule: 'Grey area: costs usually split (GMA); internal doors and latches are the owner\'s', schemeRule: 'Mopanie has no specific rule; trustees decide case by case and minute it' } },
  ],
});

/* geysers: one per section, owner maintains, body corporate insures (PMR 31(1)) */
(function () {
  const W = window.WORLD;
  const installed = { 14: '2026-11-13', 12: '2025-08-21', 3: '2023-02-10', 9: '2021-05-04', 21: '2024-07-15', 22: '2020-01-20', 7: '2017-09-01' };
  for (let n = 1; n <= 24; n++) {
    const nn = String(n).padStart(2, '0');
    const g = {
      id: `CMP-GEY-${nn}`, name: `Geyser serving section ${n} (${n <= 8 ? 100 : n <= 20 ? 150 : 150} litre, roof space)`, location: n === 14 || n === 9 ? (n === 14 ? 'COMMON_PROPERTY (roof space above section 14)' : 'SECTION(9)') : 'ROOF_SPACE', serves: [`SEC-${nn}`],
      responsibility: { party: 'OWNER', insuredBy: 'BODY_CORPORATE', rule: 'PMR 31(1): the member maintains, repairs and replaces it although the body corporate insures it' },
      installedOn: installed[n] || `${2012 + (n % 9)}-0${1 + (n % 9)}-15`, usefulLife: { years: '5-15 (sources vary widely; no authoritative figure)', source: 'components.csv' },
      certificates: [], sansCompliant: n % 6 !== 4 ? 'Yes (CoC on file)' : 'Unknown: no CoC on file; owner asked to provide',
    };
    if (n === 14) {
      g.certificates = [
        { id: 'COC-14-2019', kind: 'Plumbing CoC (SANS 10254)', issuer: 'Previous plumber', issued: '2019-03-11', status: 'SUPERSEDED', note: 'Shown to the assessor on 17 Nov 2026', document: 'DOC-COC-14-2019' },
        { id: 'COC-14-2026', kind: 'Plumbing CoC (SANS 10254)', issuer: 'ctr-bulwer-plumbing', issued: '2026-11-13', status: 'CURRENT', fittings: ['drip tray', 'TPR valve', 'vacuum breakers', 'isolator', 'pressure control valve'], warranty: 'Manufacturer 5 years on the cylinder', document: 'DOC-COC-14-2026' },
      ];
      g.installedOn = '2026-11-13'; g.sansCompliant = 'Yes'; g.claims = ['CLM-2026-002']; g.replaced = { on: '2026-11-13', reason: 'Burst inner tank (INC-2026-031)' };
    } else if (n % 6 !== 4) {
      g.certificates = [{ id: `COC-${nn}`, kind: 'Plumbing CoC (SANS 10254)', issued: g.installedOn, status: 'CURRENT' }];
    }
    W.components.push(g);
  }
})();

/* ---------- the 10-year plan, reserve tests, fidelity, reserve history ---------- */
Object.assign(window.WORLD, {
  maintenancePlans: [
    { id: 'MRRP-2026', title: 'Maintenance, repair and replacement plan 2026-2036', horizon: '2026-2036', state: 'APPROVED', approvedAt: 'AGM-2026-05', approvedOn: '2026-06-18', withdrawalConditions: 'None set by members (PMR 22(3))', implementationReportDue: 'AGM 2027 (PMR 22(4))', reserveAt28Feb2026: 96000,
      items: [
        { id: 'PI-01', majorCapitalItem: 'Painting and waterproofing', name: 'Exterior painting and waterproofing', components: ['CMP-PAINT-EXT', 'CMP-WATERPROOF'], presentCondition: 'Good; north walls chalking; two blisters on block B parapet', whenNeeded: 'FY2032/33', yearsUntil: 6, estimatedCost: 420000, pastContribution: 60000, annualContribution: 60000, source: 'Trustee estimate from 2023 job (R100-R250/m² painting; R300-R500/m² torch-on, components.csv)', state: 'PLANNED', updateInProgress: 'WO-2026-020 (three quotes, Dec 2026)' },
        { id: 'PI-02', majorCapitalItem: 'Security systems', name: 'Gate motor, access control and security systems', components: ['CMP-GATE-VEH', 'CMP-GATE-MOTOR', 'CMP-ACCESS', 'CMP-ELEC-FENCE'], presentCondition: 'Fair; motor 7 years old, board replaced Aug 2026', whenNeeded: 'FY2029/30', yearsUntil: 3, estimatedCost: 36000, pastContribution: 12000, annualContribution: 8000, source: 'GateWise indicative quote 2025', state: 'PLANNED' },
        { id: 'PI-03', majorCapitalItem: 'Roofing', name: 'Roofs, gutters and downpipes', components: ['CMP-ROOF', 'CMP-GUTTERS'], presentCondition: 'Fair; rust spots on A and C', whenNeeded: 'FY2034/35', yearsUntil: 8, estimatedCost: 96000, pastContribution: 24000, annualContribution: 9000, source: 'Trustee estimate (re-sheeting of the worst sheets and new gutters, not a full roof)', state: 'PLANNED' },
        { id: 'PI-04', majorCapitalItem: 'Paving', name: 'Paving and driveways', components: ['CMP-PAVING'], presentCondition: 'Fair; root lifting near P17', whenNeeded: 'FY2031/32', yearsUntil: 5, estimatedCost: 47000, pastContribution: 0, annualContribution: 9400, source: 'Fixit Maintenance indicative price per m² (2026)', state: 'PLANNED' },
      ],
      totals: { estimatedCost: 599000, pastContribution: 96000, annualContribution: 86400 },
      notInReserve: [
        { name: 'Gutter cleaning (annual)', component: 'CMP-GUTTERS', fundedFrom: 'ADMIN', line: 'BL-RM-GEN' },
        { name: 'Fire equipment service (annual)', component: 'CMP-FIRE', fundedFrom: 'ADMIN', line: 'BL-RM-FIRE' },
        { name: 'Gate motor batteries (consumable)', component: 'CMP-GATE-BATTERY', fundedFrom: 'ADMIN', line: 'BL-RM-GATES' },
        { name: 'Pest control (twice a year)', fundedFrom: 'ADMIN', line: 'BL-PEST' },
      ],
      excluded: [
        { name: 'Electrical reticulation and core cabling', component: 'CMP-ELEC-RETIC', reason: 'Life more than 10 years; not replaced within the plan (components.csv, Fynbos Park "non-maintenance")' },
        { name: 'Carport roofs over the parking bays', reason: 'Not a maintenance item: an improvement; route through PMR 29 if wanted' },
      ],
      allocationAt: {
        '2026-02-28': { 'PI-01': 60000, 'PI-02': 12000, 'PI-03': 24000, 'PI-04': 0, total: 96000 },
        '2026-11-30': { 'PI-01': 108055.97, 'PI-02': 18523.88, 'PI-03': 31644.96, 'PI-04': 7255.19, total: 165480.00, method: 'Past contribution + nine months of each item\'s annual contribution + interest R4,680 shared pro rata' },
        '2026-12-17': { 'PI-01': 113055.97, 'PI-02': 19190.55, 'PI-03': 32394.96, 'PI-04': 8038.52, total: 172680.00, method: 'Plus the December transfer of R7,200 by annual contribution' },
      },
      fundedPercentAt30Nov: { 'PI-01': { allocated: 108055.97, cost: 420000, funded: 0.257, shortfall: 311944.03 }, 'PI-02': { allocated: 18523.88, cost: 36000, funded: 0.515, shortfall: 17476.12 }, 'PI-03': { allocated: 31644.96, cost: 96000, funded: 0.330, shortfall: 64355.04 }, 'PI-04': { allocated: 7255.19, cost: 47000, funded: 0.154, shortfall: 39744.81 }, method: 'Allocated reserve / estimated cost (simple disclosure for PMR 26(1)(c)(iv); the auditor may prefer accrued cost)' },
      spendThisYear: 0 },
    { id: 'MRRP-2027-DRAFT', title: 'Maintenance, repair and replacement plan 2027-2037 (draft update)', horizon: '2027-2037', state: 'DRAFT', startedAt: 'TM-2026-11/5', owner: 'per-anele-dube', walkThrough: { planned: '2026-12-19', by: ['per-anele-dube', 'per-lerato-mokoena'] }, forAgm: 'AGM-2027',
      estimatedReserveAt28Feb2027: 189480.00,
      items: [
        { id: 'PI-01', name: 'Exterior painting and waterproofing', estimatedCost: 455000, pastContributionEst: 124657.89, yearsUntil: 5, annualContribution: 66068.42, source: 'Lowest compliant quote in WO-2026-020 (QT-2026-020-A, R468,000) less the boundary-wall inner face (R13,000, moved to PI-05) = R455,000 in today\'s rand. QT-2026-020-B (R432,500) is not usable: COIDA expired, short guarantee', change: 'Re-priced from R420,000', openQuestion: 'Escalate to FY2032/33 prices? Trustees to decide at TM-2027-01' },
        { id: 'PI-02', name: 'Gate motor, access control and security systems', estimatedCost: 38000, pastContributionEst: 20776.32, yearsUntil: 2, annualContribution: 8611.84, source: 'GateWise 2026 price list' },
        { id: 'PI-03', name: 'Roofs, gutters and downpipes', estimatedCost: 101000, pastContributionEst: 34280.92, yearsUntil: 7, annualContribution: 9531.30, source: 'Trustee estimate + 5%' },
        { id: 'PI-04', name: 'Paving and driveways', estimatedCost: 49500, pastContributionEst: 9764.87, yearsUntil: 4, annualContribution: 9933.78, source: 'Trustee estimate + 5%' },
        { id: 'PI-05', name: 'Boundary wall: east section rebuild', estimatedCost: 38000, pastContributionEst: 0, yearsUntil: 3, annualContribution: 12666.67, source: 'Engineer\'s site note 21 Oct 2026 (INC-2026-028); SL-2026-01 not raised', change: 'New' },
      ],
      considered: [
        { name: 'CCTV (8 cameras)', cost: 16800, decision: 'Not added yet: trustees to ask members at the AGM' },
        { name: 'LED common lighting upgrade', cost: 18000, decision: 'Not added: done piecemeal from the admin fund (WO-2026-021)' },
      ],
      totals: { estimatedCost: 681500, pastContributionEst: 189480.00, annualContribution: 106812.01 } },
  ],
  reserveTests: [
    { id: 'RT-2026-27', financialYear: 'FY2026/27', state: 'PASSED', inputs: { R: 96000, A: 452000, B: 480000, M: 57000, planSum: 86400 }, ratio: 0.2124, tier: 'a', floorRule: 'R/A below 25%: at least 15% of the budgeted admin contribution (Regs reg 2(a))', floor: 72000, required: 86400, budgeted: 86400, note: 'Exactly 25% would fall in a drafting gap; Tally applies tier (a).' },
    { id: 'RT-2027-28-DRAFT', financialYear: 'FY2027/28', state: 'DRAFT_ESTIMATE', inputs: { R: 189480, A: 480000, B: 518400, M: 62000, planSum: 106812.01 }, ratio: 0.3948, tier: 'b', floorRule: 'R/A between 25% and 100%: at least the budgeted admin R&M of common property (Regs reg 2(b))', floor: 62000, required: 106812.01, proposed: 108750, note: 'Estimates; rerun with the actual reserve and contributions at 28 Feb 2027. Proposed R108,750 (R9,062.50 a month) rounds the plan sum up.' },
  ],
  fidelityChecks: [
    { id: 'FID-2026-27', basis: 'CSOS Regs reg 15(3)', reservesAtLastYearEnd: 96000, operationalBudget: 483600, minimum: 216900, cover: 250000, ok: true },
    { id: 'FID-2027-28-EST', basis: 'CSOS Regs reg 15(3)', reservesAtLastYearEnd: 189480, operationalBudget: 522000, minimum: 319980, cover: 250000, ok: false, action: 'Ask the broker to quote fidelity cover of R350,000 from the 1 Apr 2027 renewal; the AGM confirms the amount (PMR 23(7)). Today card for the chair.' },
  ],
});

/* ---------- incidents, work orders, quotes ---------- */
Object.assign(window.WORLD, {
  incidents: [
    { id: 'INC-2023-004', reportedBy: 'per-lerato-mokoena', reportedAt: '2023-01-17T18:20', via: 'PHONE', origin: 'COMMON_PROPERTY: roof block B', affected: ['COMMON_PROPERTY', 'SEC-14', 'SEC-15'], description: 'Hail damage to roof sheeting on block B; leaks into two sections', cause: 'STORM', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(l)' }, insured: 'YES', outcomes: ['CLM-2023-001'], state: 'CLOSED', history: true },
    { id: 'INC-2025-022', reportedBy: 'per-werner-steyn', reportedAt: '2025-08-18T07:05', via: 'WHATSAPP (to the agent)', origin: 'SECTION(17): geyser', affected: ['SEC-17', 'SEC-12'], description: 'Geyser in section 17 burst; water through the ceiling of section 12', cause: 'GEYSER_BURST', responsibility: { party: 'BODY_CORPORATE (insured peril)', rule: 'PMR 23(2)(b) excess on the owner' }, insured: 'YES', outcomes: ['CLM-2025-001'], state: 'CLOSED', history: true },
    { id: 'INC-2026-001', reportedBy: 'per-johan-pretorius', reportedAt: '2026-01-06T21:40', via: 'WHATSAPP', origin: 'COMMON_PROPERTY: vehicle gate', affected: ['COMMON_PROPERTY'], description: 'Lightning strike: gate motor and intercom dead', cause: 'LIGHTNING', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(l)' }, insured: 'YES', outcomes: ['CLM-2026-001'], state: 'CLOSED', history: true },
    { id: 'INC-2026-012', reportedBy: 'per-fatima-patel', reportedAt: '2026-05-06T08:10', via: 'WHATSAPP', origin: 'COMMON_PROPERTY: paving at the vehicle gate', affected: ['COMMON_PROPERTY'], description: 'Paving lifted at the gate; trip hazard for pedestrians', cause: 'WEAR_AND_TEAR', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(l)' }, insured: 'NO', outcomes: ['WO-2026-004'], state: 'CLOSED' },
    { id: 'INC-2026-017', reportedBy: 'per-danie-smit', reportedAt: '2026-07-08T19:40', via: 'PORTAL', origin: 'COMMON_PROPERTY: block B stairwell', affected: ['COMMON_PROPERTY'], description: 'Both stairwell lights out on block B', cause: 'WEAR_AND_TEAR', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(q)' }, insured: 'NO', outcomes: ['WO-2026-009'], state: 'CLOSED' },
    { id: 'INC-2026-021', reportedBy: 'per-henk-coetzee', reportedAt: '2026-08-12T06:30', via: 'WHATSAPP', origin: 'COMMON_PROPERTY: vehicle gate motor', affected: ['COMMON_PROPERTY'], description: 'Gate stuck open after the power came back on; security risk overnight', madeSafeAt: '2026-08-12T07:15', madeSafe: 'Gate closed manually and locked; Sentinel told', cause: 'SUDDEN_EVENT (power surge)', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(q)' }, insured: 'YES', insuranceDecision: 'Not claimed: cost R3,850 against the R1,500 power-surge excess; the trustees\' rule of thumb (TM-2026-08/2) is not to claim below R5,000 to protect the claims history', outcomes: ['WO-2026-011'], state: 'CLOSED' },
    { id: 'INC-2026-024', reportedBy: 'per-palesa-mahlangu', reportedAt: '2026-09-02T07:55', via: 'PORTAL', origin: 'COMMON_PROPERTY: block A sewer line', affected: ['SEC-03', 'SEC-07'], description: 'Toilets gurgling and slow in sections 3 and 7; manhole near block A overflowing', madeSafeAt: '2026-09-02T09:00', cause: 'BLOCKAGE (roots)', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(r): pipe serves more than one section' }, insured: 'NO', outcomes: ['WO-2026-013'], state: 'CLOSED', note: 'Reported by a tenant through the portal (S73); her landlord was told the same day.' },
    { id: 'INC-2026-026', reportedBy: 'per-grace-mokwena', reportedAt: '2026-09-14T18:20', via: 'PORTAL', origin: 'SECTION(20): balcony', affected: ['SEC-19'], description: 'Damp patch and bubbling paint on the lounge ceiling below section 20\'s balcony, worse after rain', photos: 4, cause: 'NEGLIGENCE_OR_LACK_OF_MAINTENANCE (failed membrane after the owner re-tiled in 2025; drain outlet blocked with adhesive)', responsibility: { party: 'OWNER', person: 'own-20', rule: 'STSMA s13(1)(c); balcony inside section 20 on the sectional plan', decidedBy: 'TM-2026-09/3' }, insured: 'NO', insuranceDecision: 'Broker confirmed by email 24 Sep: gradual leak from lack of maintenance is not a sudden insured event', outcomes: ['RD-2026-001'], state: 'ROUTED' },
    { id: 'INC-2026-028', reportedBy: 'per-anele-dube', reportedAt: '2026-10-19T17:05', via: 'TRUSTEE', origin: 'COMMON_PROPERTY: east boundary wall', affected: ['COMMON_PROPERTY'], description: 'Diagonal crack through a 9 m section of the east boundary wall; electric fence still live', cause: 'UNKNOWN (likely tree roots and settlement)', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(l)' }, insured: 'NO', outcomes: ['SL-2026-01 (not raised)', 'PI-05 in MRRP-2027-DRAFT'], state: 'MONITORING', monitoring: [{ date: '2026-10-21', note: 'Engineer\'s site note: tell-tales fitted; no immediate danger' }, { date: '2026-11-20', note: 'Tell-tales unchanged' }, { date: '2026-12-15', note: 'Tell-tales unchanged' }] },
    { id: 'INC-2026-031', reportedBy: 'per-riana-botha', reportedAt: '2026-11-12T07:05', occurredAt: '2026-11-12T06:40', via: 'PORTAL', origin: 'SECTION(14): geyser in the roof space above section 14', affected: ['SEC-14', 'SEC-09'], description: 'Geyser burst in the roof space. Water through section 14\'s floor into section 9\'s lounge ceiling.', photos: 7, madeSafeAt: '2026-11-12T06:50', madeSafe: 'Geyser isolator off at the DB, water closed at the stopcock, photos before anything moved', cause: 'SUDDEN_EVENT (burst inner tank; no sign of neglect)', responsibility: { party: 'OWNER', person: 'own-14', rule: 'PMR 31(1): geyser serving one section is the owner\'s to maintain; insured by the body corporate', resultant: 'Section 9 ceiling: inside section 9 (STSMA s13(1)(c)); resultant water damage covered by the building policy' }, insured: 'YES', policyAnswer: 'Geyser and resultant water damage covered; excess R2,000 per geyser event; insurer\'s preferred plumber via the hotline', outcomes: ['CLM-2026-002', 'WO-2026-018', 'WO-2026-019'], state: 'CLOSED_PENDING_REPORT', note: 'All outcomes closed by 15 Dec; report at TM-2027-01.' },
    { id: 'INC-2026-033', reportedBy: 'per-lucas-mahlaba', reportedAt: '2026-11-30T20:15', via: 'PORTAL', origin: 'COMMON_PROPERTY: visitors\' parking', affected: ['COMMON_PROPERTY'], description: 'Visitors\' parking is dark; two fittings dead', cause: 'WEAR_AND_TEAR', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(q)' }, insured: 'NO', outcomes: ['WO-2026-021'], state: 'ROUTED' },
    { id: 'INC-2026-034', reportedBy: 'per-sibusiso-khoza', reportedAt: '2026-12-09T16:45', via: 'EMAIL', origin: 'COMMON_PROPERTY: block D gutters', affected: ['SEC-24', 'COMMON_PROPERTY'], description: 'Gutters overflowing on block D in the afternoon storm; water down the wall of section 24', cause: 'BLOCKAGE (leaves)', responsibility: { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(l)' }, insured: 'NO', outcomes: ['WO-2026-023'], state: 'ROUTED' },
    { id: 'INC-2026-035', reportedBy: 'per-lucas-mahlaba', reportedAt: '2026-12-15T08:05', via: 'PORTAL', origin: 'SECTION(10): occupier\'s gate remote', affected: ['SEC-10'], description: 'Gate remote does not open the gate', cause: 'WEAR_AND_TEAR (remote)', responsibility: { party: 'OCCUPIER', rule: 'Remotes are the occupier\'s own (CMP-ACCESS note)' }, insured: 'NO', outcomes: [], state: 'CLOSED', answer: 'Answered from "who fixes what" (S37): new battery or a new remote from GateWise (R350) at the occupier\'s cost; the gate itself works.' },
    { id: 'INC-2026-036', reportedBy: 'per-gladys-khoza', reportedAt: '2026-12-16T10:30', via: 'PHONE (logged by Anele Dube)', origin: 'SECTION(24): bathroom wall', affected: ['SEC-24'], description: 'Damp patch low on the bathroom wall next to the shower', cause: 'UNKNOWN', responsibility: { party: 'UNDETERMINED', candidates: ['OWNER: shower trap or seal inside the section (STSMA s13(1)(c))', 'BODY_CORPORATE: cold-water riser in the wall (STSMA s3(1)(r))'] }, insured: 'UNKNOWN', outcomes: [], state: 'REPORTED', next: 'Anele to inspect Fri 18 Dec 10:00 (access agreed with Mrs Khoza, STSMA s13(1)(a))' },
  ],
  workOrders: [
    { id: 'WO-2026-003', title: 'Pest control, first half-year', state: 'CLOSED', contractor: 'ctr-bugoff', fund: 'ADMIN', line: 'BL-PEST', amount: 2400, approval: 'D1', ordered: '2026-03-09', completed: '2026-03-13', paid: '2026-03-16' },
    { id: 'WO-2026-004', title: 'Paving patch at the vehicle gate', incident: 'INC-2026-012', state: 'CLOSED', scope: 'Lift and relay 6 m² of paving at the gate apron; compact base', quotes: [{ contractor: 'ctr-fixit', amount: 4200 }, { contractor: 'Other (verbal)', amount: 5100 }], contractor: 'ctr-fixit', fund: 'ADMIN', line: 'BL-RM-GEN', amount: 4200, approval: 'D1', ordered: '2026-05-08', completed: '2026-05-13', signOff: { by: 'per-johan-pretorius', on: '2026-05-13', photos: 3 }, paid: '2026-05-14' },
    { id: 'WO-2026-007', title: 'Annual fire equipment service', state: 'CLOSED', contractor: 'ctr-firesafe', fund: 'ADMIN', line: 'BL-RM-FIRE', amount: 3000, approval: 'D1', ordered: '2026-06-01', completed: '2026-06-12', certificatesFiled: ['Service certificate SANS 1475 (CMP-FIRE)'], paid: '2026-06-15' },
    { id: 'WO-2026-009', title: 'Stairwell lights block B', incident: 'INC-2026-017', state: 'CLOSED', contractor: 'ctr-volt', fund: 'ADMIN', line: 'BL-RM-ELEC', amount: 1650, approval: 'D1', ordered: '2026-07-09', completed: '2026-07-11', signOff: { by: 'per-anele-dube', on: '2026-07-11' }, paid: '2026-07-14', conflict: 'Before the interest was declared (23 Sep); released by Van Wyk' },
    { id: 'WO-2026-011', title: 'Gate motor control board', incident: 'INC-2026-021', state: 'CLOSED', contractor: 'ctr-gatewise', fund: 'ADMIN', line: 'BL-RM-GATES', amount: 3850, approval: 'D1', ordered: '2026-08-12', completed: '2026-08-13', signOff: { by: 'per-anele-dube', on: '2026-08-13' }, paid: '2026-08-18' },
    { id: 'WO-2026-013', title: 'Blocked common sewer, block A', incident: 'INC-2026-024', state: 'CLOSED', contractor: 'ctr-bulwer-plumbing', fund: 'ADMIN', line: 'BL-RM-PLUMB', amount: 1350, approval: 'D2 (emergency) then D1', ordered: '2026-09-02', completed: '2026-09-02', signOff: { by: 'per-anele-dube', on: '2026-09-03', photos: 2 }, paid: '2026-09-09', note: 'Roots cut back; camera inspection recommended in the MRRP update' },
    { id: 'WO-2026-015', title: 'Repaint gate pillars and entrance sign', state: 'CLOSED', contractor: 'ctr-fixit', fund: 'ADMIN', line: 'BL-RM-GEN', amount: 2800, approval: 'D1', ordered: '2026-10-05', completed: '2026-10-13', signOff: { by: 'per-lerato-mokoena', on: '2026-10-13' }, paid: '2026-10-15' },
    { id: 'WO-2026-016', title: 'Pest control, second half-year', state: 'CLOSED', contractor: 'ctr-bugoff', fund: 'ADMIN', line: 'BL-PEST', amount: 2400, approval: 'D1', ordered: '2026-12-07', completed: '2026-12-11', paid: '2026-12-14' },
    { id: 'WO-2026-018', title: 'Replace burst geyser, section 14 (claim)', incident: 'INC-2026-031', claim: 'CLM-2026-002', state: 'CLOSED', scope: 'Replace 150 l geyser to SANS 10254 with drip tray, TPR valve, vacuum breakers, isolator, PCV; issue CoC', contractor: 'ctr-bulwer-plumbing', contractorNote: 'Insurer\'s preferred supplier (did not reduce the excess here)', fund: 'CLAIM', amount: 11800, approval: 'Insurer approval 25 Nov + TM-2026-11/2', ordered: '2026-11-12', completed: '2026-11-13', certificatesFiled: ['COC-14-2026 on CMP-GEY-14'], invoice: 'BP-26-1187', paid: '2026-11-27' },
    { id: 'WO-2026-019', title: 'Ceiling repair, section 9 (claim, resultant damage)', incident: 'INC-2026-031', claim: 'CLM-2026-002', state: 'CLOSED', scope: 'Replace 9 m² of water-damaged ceiling board in the lounge, cornice, paint', quotes: [{ id: 'QT-2026-019-A', contractor: 'ctr-moot-ceilings', amount: 6400, date: '2026-11-16' }], contractor: 'ctr-moot-ceilings', fund: 'CLAIM', amount: 6400, approval: 'Insurer approval 25 Nov + TM-2026-11/2', ordered: '2026-11-26', booked: '2026-12-03', completed: '2026-12-03', signOff: { by: 'per-jabulani-molefe', on: '2026-12-04', via: 'PORTAL', photos: 5 }, invoice: 'MC-0912', paid: '2026-12-08' },
    { id: 'WO-2026-020', title: 'Exterior painting and waterproofing: quotes to re-price MRRP item PI-01', planItem: 'PI-01', state: 'QUOTED', purpose: 'Re-price the R420,000 item for the MRRP update (TM-2026-11/5). Not an order: the work is planned for FY2032/33.', scope: 'SCOPE-2026-020', quotes: ['QT-2026-020-A', 'QT-2026-020-B', 'QT-2026-020-C'], comparison: 'Same scope; median R468,000. QT-2026-020-B cannot be accepted until the COIDA letter is renewed.', owner: 'per-anele-dube' },
    { id: 'WO-2026-021', title: 'LED fittings at visitors\' parking', incident: 'INC-2026-033', state: 'COMPLETED', contractor: 'ctr-volt', fund: 'ADMIN', line: 'BL-RM-ELEC', amount: 2300, approval: 'D1 (loaded by Anele Dube; must be released by Van Wyk or Mokoena: declared interest)', ordered: '2026-12-08', completed: '2026-12-11', signOff: { by: 'per-lerato-mokoena', on: '2026-12-11', photos: 2 }, invoice: 'VE-2291', payment: 'PAY-2026-12-09' },
    { id: 'WO-2026-023', title: 'Gutter clean, blocks A-D', incident: 'INC-2026-034', state: 'APPROVED', contractor: 'ctr-fixit', fund: 'ADMIN', line: 'BL-RM-GEN', amount: 1900, approval: 'D1', booked: '2026-12-21', payment: 'PAY-2026-12-11', compliance: 'Public liability expires 15 Jan 2027: fine for this job' },
  ],
  scopes: [
    { id: 'SCOPE-2026-020', title: 'Exterior painting and waterproofing, Mopanie Gardens', items: ['Exterior walls of blocks A-D, about 2,350 m²: wash, crack repair, one coat primer where needed, two coats elastomeric acrylic', 'Inner face of boundary wall, about 480 m²', 'Torch-on waterproofing of four stairwell parapet roofs, about 310 m², with silver paint', 'Scaffolding, protection of plants and parking, daily clean-up', 'Workmanship guarantee 5 years; membrane guarantee 10 years', 'COIDA letter, public liability R5m+, OHS s37(2) agreement'], writtenBy: 'per-anele-dube', issuedOn: '2026-11-30' },
  ],
  quotes: [
    { id: 'QT-2026-020-A', workOrder: 'WO-2026-020', contractor: 'ctr-pretoria-coatings', date: '2026-12-09', amount: 468000, validDays: 60, scope: 'SCOPE-2026-020', guarantees: '5 years workmanship; 10 years membrane', compliance: { coida: 'VALID', publicLiability: 'VALID (R10m)' }, document: 'DOC-QT-2026-020-A' },
    { id: 'QT-2026-020-B', workOrder: 'WO-2026-020', contractor: 'ctr-highveld-painters', date: '2026-12-10', amount: 432500, validDays: 30, scope: 'SCOPE-2026-020', guarantees: '3 years workmanship only (below scope)', compliance: { coida: 'EXPIRED 30 Nov 2026', publicLiability: 'VALID (R5m)' }, flags: ['Guarantee shorter than the scope asks', 'COIDA letter expired: the body corporate would be deemed the employer'], document: 'DOC-QT-2026-020-B' },
    { id: 'QT-2026-020-C', workOrder: 'WO-2026-020', contractor: 'ctr-rooftop-seal', date: '2026-12-14', amount: 495800, validDays: 90, scope: 'SCOPE-2026-020', guarantees: '5 years workmanship; 12 years membrane', compliance: { coida: 'VALID', publicLiability: 'VALID (R10m)' }, document: 'DOC-QT-2026-020-C' },
  ],
});

/* ---------- the repair demand (the Bay Ridge route at Mopanie), improvements ---------- */
Object.assign(window.WORLD, {
  repairDemands: [
    { id: 'RD-2026-001', incident: 'INC-2026-026', owner: 'own-20', person: 'per-bongani-sithole', section: 'SEC-20', affectedSection: 'SEC-19', affectedPerson: 'per-grace-mokwena', state: 'VERIFIED', rule: 'PMR 31(2); STSMA s13(1)(c), s13(1)(a)',
      evidence: ['Ms Mokwena\'s photos 14 Sep (4)', 'Anele Dube\'s inspection notes 15 Sep', 'LeakFind report LF-0925 of 25 Sep (DOC-LF-0925)', 'Broker\'s email 24 Sep: not an insured event'],
      demand: { sentOn: '2026-10-01', document: 'DOC-RD-2026-001', communication: 'COM-2026-10-01', requires: [{ what: 'Clear the balcony drain outlet', by: '2026-10-15', done: '2026-10-12' }, { what: 'Re-waterproof the balcony under the tiles', by: '2026-10-31', extendedTo: '2026-11-30', extendedBy: 'TM-2026-10/4', done: '2026-11-27' }, { what: 'Make good the ceiling of section 19 at the owner\'s cost', by: 'after waterproofing', done: '2026-12-09' }], stepInWarning: 'If the work is not done by the deadline, the body corporate must remedy it and recover the reasonable cost (PMR 31(2))' },
      timeline: [
        { date: '2026-09-14', text: 'Ms Mokwena reports a damp ceiling below section 20\'s balcony (portal, photos)' },
        { date: '2026-09-15', text: 'Anele Dube inspects both sections, access arranged on notice (STSMA s13(1)(a))' },
        { date: '2026-09-18', text: 'Trustees ask Mr Sithole for a leak-detection report' },
        { date: '2026-09-22', text: 'LeakFind inspects (commissioned and paid by Mr Sithole)' },
        { date: '2026-09-23', text: 'TM-2026-09/3: the balcony is inside section 20 on the sectional plan, so it is the owner\'s responsibility (s13(1)(c)); send a PMR 31(2) demand when the report confirms the source' },
        { date: '2026-09-24', text: 'Broker: gradual leak from lack of maintenance is not covered' },
        { date: '2026-09-25', text: 'LeakFind report LF-0925: failed membrane under tiles re-laid by the owner in 2025; drain outlet blocked with tile adhesive' },
        { date: '2026-10-01', text: 'Written demand RD-2026-001 with the report and deadlines (14 days drain; 30 days waterproofing)' },
        { date: '2026-10-12', text: 'Drain cleared (owner\'s photos)' },
        { date: '2026-10-27', text: 'Owner asks for an extension: contractor booked for late November' },
        { date: '2026-10-29', text: 'TM-2026-10/4: extension to 30 Nov; step-in if missed' },
        { date: '2026-11-27', text: 'Balcony re-waterproofed by the owner\'s contractor; 5-year guarantee filed on CMP-BAL-20' },
        { date: '2026-12-01', text: 'Flood test witnessed by Anele Dube: no leak' },
        { date: '2026-12-09', text: 'Section 19\'s ceiling repaired by Moot Ceilings, paid by Mr Sithole directly (R3,850)' },
        { date: '2026-12-10', text: 'Ms Mokwena signs off with photos' },
      ],
      daysReportToFix: 87, comparedWith: 'Bay Ridge (CSOS 8183/KZN/23): 37 months and R70,000 held back on a sale',
      costRecovered: 0, costToBodyCorporate: 0, next: 'Close and report at TM-2027-01 (28 Jan 2027)' },
  ],
  improvements: [
    { id: 'IMP-2026-001', title: 'Backup power for the gate, intercom and common lights (solar panels + battery on block D roof)', proposedBy: 'per-anele-dube', state: 'DRAFT', reasonablyNecessary: true, why: 'Gate failures during outages and load reduction (INC-2026-021)', estimatedCost: 62000, funding: 'Not in the MRRP: special levy or a new plan item; to be decided', resolutionRequired: 'Reasonably necessary: 30 days\' written notice to all members with cost, funding and drawings; a special resolution if any member asks for a meeting (PMR 29(2))', forMeeting: 'AGM-2027', documentsNeeded: ['Two quotes', 'Single-line drawing', 'SSEG registration with the City of Tshwane if grid-tied'], rule: 'PMR 29(2); components.csv (solar PV on common property)' },
    { id: 'IMP-2026-002', title: 'Enclose the ground-floor patio outside section 4 with aluminium sliding doors', proposedBy: 'per-fatima-patel', section: 'SEC-04', state: 'REFUSED', requestedOn: '2026-08-03', decidedAt: 'TM-2026-08/3', decidedOn: '2026-08-27',
      decision: 'Consent under PCR 5 refused: the patio is common property (Mopanie has no exclusive use areas), so enclosing it builds on common property and would extend section 4. That needs a special resolution and an extension of the section under the Sectional Titles Act (s24), with a new sectional plan and participation quotas, not trustees\' consent.',
      routeExplained: ['Ask the trustees to table a special resolution at a general meeting (30 days\' notice with the wording)', 'Architect\'s plan and land surveyor for the extension of section', 'Owner pays all costs; PQs of all sections change'], ownerResponse: 'Will think about it; may raise at the 2027 AGM', communication: 'COM-2026-08-03' },
  ],
});

/* ---------- insurance: policy, valuations, claims ---------- */
Object.assign(window.WORLD, {
  policy: {
    id: 'POL-2026-27', insurer: 'org-kudu-insurance', broker: 'org-lynnwood-brokers', policyNo: 'KMI-ST-0042871', period: { from: '2026-04-01', to: '2027-03-31' }, renewalDate: '2027-04-01', state: 'IN_FORCE', renewalResolution: 'TR-2026-02',
    premium: { annual: 120000, monthly: 10000, method: 'Debit order on the first business day', line: 'BL-INS', lastReceipt: 'Debit 1 Dec 2026 (ADM line)' }, brokerCommission: '12.5% of premium, disclosed in the renewal letter (sample) [disclosure rule unconfirmed]',
    buildingsSumInsured: 43200000, scheduleApprovedAt: 'AGM-2026-06', valuation: 'VAL-2024-01', indexation: 'Indexed from the March 2024 valuation (R39,600,000) by about 4.5% a year', averageClause: 'Units only (PMR 23(1)(c))', bondholderClause: '30 days\' notice to registered bondholders before cancellation (PMR 23(1)(d))',
    risksCovered: ['Fire, lightning, explosion', 'Storm, wind, water, hail, snow (Regs reg 3)', 'Earthquake', 'Water escape and burst pipes (Regs reg 3(e))', 'Impact', 'Riot and strike (SASRIA, separate)', 'Power surge (limit R50,000)', 'Geysers: replacement and resultant damage'],
    excesses: [
      { peril: 'Geyser burst (geyser and resultant damage)', amount: 2000, per: 'EVENT', note: 'One excess per geyser event covering the geyser and all resultant damage in the same claim' },
      { peril: 'Water escape (other)', amount: 2500, per: 'EVENT' },
      { peril: 'Storm, hail, flood', amount: 5000, per: 'EVENT' },
      { peril: 'Power surge', amount: 1500, per: 'EVENT' },
      { peril: 'Subsidence and landslip', amount: '10% of claim, minimum R25,000', per: 'EVENT' },
      { peril: 'All other', amount: 2500, per: 'EVENT' },
    ],
    geyserCover: { covered: true, cap: null, preferredSupplier: 'Insurer\'s geyser hotline +27 10 555 0199', condition: 'SANS 10254 installation; CoC required on replacement' },
    publicLiability: { cover: 10000000, minimum: 10000000, rule: 'PMR 23(6)', ok: true },
    fidelity: { cover: 250000, minimum: 216900, check: 'FID-2026-27', rule: 'CSOS Regs reg 15(3); PMR 23(7)', ok: true, nextYear: 'FID-2027-28-EST (R319,980 needed)' },
    trusteesLiability: { cover: 5000000, note: 'Directors and officers style cover for trustees (sample)' },
    schedule: 'Per-section replacement values in WORLD.sections[].replacementValue (R1,512,000 / R1,836,000 / R2,268,000 by size; total R43,200,000)',
    renewalPack: { due: '2027-02-01', items: [{ item: 'Updated schedule after the March 2027 valuation', state: 'WAITING (VAL-2027-01)' }, { item: 'Maintenance log: roof and waterproofing work with tax invoices', state: 'READY' }, { item: 'MRRP and reserve by item', state: 'DRAFT' }, { item: 'Five-year claims history (claims register)', state: 'READY' }, { item: 'Fidelity cover quote at R350,000', state: 'REQUESTED 16 Dec' }] },
    document: 'DOC-POL-2026-27',
  },
  valuations: [
    { id: 'VAL-2024-01', valuer: 'org-capital-valuations', date: '2024-03-12', total: 39600000, method: 'Replacement cost excluding land, with professional fees and demolition', perSizeAt2024: { '70': 1386000, '85': 1683000, '105': 2079000 }, nextDue: '2027-03-12', rule: 'PMR 23(3): at least every three years', document: 'DOC-VAL-2024-01' },
    { id: 'VAL-2027-01', state: 'QUOTES', purpose: 'Three-yearly replacement valuation due by March 2027; present to the 2027 AGM with the schedule', quotes: [
      { valuer: 'org-capital-valuations', amount: 7800, date: '2026-12-08', turnaround: '3 weeks', note: 'Did the 2024 valuation' },
      { valuer: 'org-bluegum-qs', amount: 8450, date: '2026-12-10', turnaround: '4 weeks' },
      { valuer: 'org-qs-partners', amount: 9200, date: '2026-12-11', turnaround: '2 weeks' },
    ], proposal: 'Appoint Capital Valuations at R7,800 from BL-SUNDRY (R8,100, unspent) by round robin TR-2026-12', resolution: 'TR-2026-12', state2: 'ROUND_ROBIN_OPEN' },
  ],
  claims: [
    { id: 'CLM-2023-001', date: '2023-01-18', incident: 'INC-2023-004', sections: ['COMMON_PROPERTY'], peril: 'Storm (hail): roof sheeting block B', gross: 23400, excess: 5000, excessPayer: 'Body corporate (common property)', settlement: 18400, settlementFund: 'RESERVE (PMR 24(3)(b))', outcome: 'Settled and closed 2023-03-02', state: 'CLOSED' },
    { id: 'CLM-2025-001', date: '2025-08-19', incident: 'INC-2025-022', sections: ['SEC-17', 'SEC-12'], peril: 'Geyser burst (section 17; resultant damage to the ceiling of section 12 below)', gross: 9800, excess: 2000, excessPayer: 'own-17 (PMR 23(2)(b))', settlement: 7800, settlementFund: 'ADMIN', outcome: 'Settled and closed 2025-10-06; excess paid by Mr Coetzee directly', state: 'CLOSED' },
    { id: 'CLM-2026-001', date: '2026-01-07', incident: 'INC-2026-001', sections: ['COMMON_PROPERTY'], peril: 'Lightning: gate motor and intercom', gross: 14500, excess: 2500, excessPayer: 'Body corporate (common property)', settlement: 12000, settlementFund: 'RESERVE (PMR 24(3)(b))', outcome: 'Settled 2026-02-19; closed (FY2025/26, included in the R96,000 reserve)', state: 'CLOSED' },
  ],
});

/* ---------- the geyser claim (one-case.md Part 6), every step and document ---------- */
window.WORLD.claims.push({
  id: 'CLM-2026-002', incident: 'INC-2026-031', brokerRef: 'LB-26-4471', insurerRef: 'KMI-CL-26-118204', policy: 'POL-2026-27',
  sectionsAffected: [{ section: 'SEC-14', role: 'ORIGIN', owner: 'own-14' }, { section: 'SEC-09', role: 'AFFECTED', owner: 'own-09' }],
  peril: 'Geyser burst and resultant water damage', lodgedOn: '2026-11-12', lodgedBy: 'per-anele-dube', signedOffBy: 'per-anele-dube',
  state: 'EXCESS_RECOVERED', stateHistory: [
    { state: 'NOTIFIED', at: '2026-11-12T07:05' }, { state: 'LODGED', at: '2026-11-12T09:30' }, { state: 'ASSESSED', at: '2026-11-17' }, { state: 'APPROVED', at: '2026-11-25' },
    { state: 'AOL_SIGNED', at: '2026-11-26' }, { state: 'REPAIRED', at: '2026-12-04' }, { state: 'SETTLED', at: '2026-12-15' }, { state: 'EXCESS_RECOVERED', at: '2026-12-02', note: 'Excess was received before the settlement' },
  ], nextState: 'CLOSED (at TM-2027-01, with the register entry reported)',
  estimate: 18000, gross: 18200, grossMadeUpOf: [{ item: 'Geyser replacement (Bulwer Plumbing BP-26-1187)', amount: 11800 }, { item: 'Ceiling repair section 9 (Moot Ceilings MC-0912)', amount: 6400 }],
  excess: 2000, excessWording: 'R2,000 per geyser event, covering the geyser and resultant damage in the same claim (policy schedule)', settlement: 16200, settlementFund: 'ADMIN', settlementFundNote: 'The damaged parts are a geyser the owner must maintain (PMR 31(1)) and the inside of a section (s13(1)(c)), so the proceeds are not for property the body corporate is responsible for and settle in the admin fund (PMR 24(3)(b)) [reading to confirm with the auditor]',
  excessPayer: { owner: 'own-14', person: 'per-riana-botha', rule: 'PMR 23(2)(b): the member responsible for the part the damage relates to', notCharged: 'per-jabulani-molefe: one excess per event; no second excess for the ceiling' },
  aol: { signatories: ['per-lerato-mokoena', 'per-anele-dube'], resolution: 'TM-2026-11/2', signedOn: '2026-11-26', sentOn: '2026-11-26', sentWith: ['Plumber\'s invoice BP-26-1187', 'CoC COC-14-2026', 'Ceiling quote QT-2026-019-A'], rule: 'PMR 10(1)(b)', document: 'DOC-AOL-2026-002' },
  excessRecovery: { id: 'ER-2026-031', payer: 'per-riana-botha', amount: 2000, requestSentOn: '2026-11-26', proofDueOn: '2026-12-03', route: 'PAID_DIRECT', reference: 'MG14-EXCESS', paidOn: '2026-12-02', statementLine: 'see bankStatements.admin (ref MG14-EXCESS)', state: 'PAID', notOnLevyAccount: 'Receipted against the claim. Debiting it to her levy account would need her written consent or an order (PMR 25(5)).', options: ['Pay R2,000 to the admin account with reference MG14-EXCESS', 'Consent in writing to a debit on the levy account'], proofNote: 'PMR 23(2)(b) speaks of "written proof from the insurer"; here the insurer netted the excess off, so the body corporate\'s receipt is the proof [confirm with the broker]', communication: 'COM-2026-11-26', document: 'DOC-ER-2026-031' },
  controlAccount: {
    rule: 'Nets to zero at close (claims-process.csv step 12; model X8)',
    entries: [
      { date: '2026-11-27', text: 'Bulwer Plumbing paid (BP-26-1187)', amount: 11800, payment: 'PAY-2026-11-08' },
      { date: '2026-12-02', text: 'Excess received from Ms Botha (MG14-EXCESS)', amount: -2000 },
      { date: '2026-12-08', text: 'Moot Ceilings paid (MC-0912)', amount: 6400, payment: 'PAY-2026-12-06' },
      { date: '2026-12-15', text: 'Kudu Mutual settlement', amount: -16200 },
    ],
    at30Nov: { paidOut: 11800, committed: 6400, dueFromInsurer: 16200, dueFromExcessPayer: 2000, balance: 11800, identity: '11,800 + 6,400 = 18,200 = 16,200 + 2,000' },
    balance: 0,
  },
  documents: [
    { kind: 'Photos before anything was removed (7)', by: 'per-riana-botha', on: '2026-11-12', state: 'RECEIVED', doc: 'DOC-CLM2-PHOTOS' },
    { kind: 'Incident report INC-2026-031', by: 'per-riana-botha', on: '2026-11-12', state: 'RECEIVED', doc: 'DOC-INC-2026-031' },
    { kind: 'Policy schedule check (geyser cover, R2,000 excess)', by: 'per-anele-dube', on: '2026-11-12', state: 'DONE' },
    { kind: 'Claim notification form', by: 'per-anele-dube', on: '2026-11-12', state: 'SENT', doc: 'DOC-CLM2-FORM', fields: { insured: 'Body Corporate of Mopanie Gardens', policy: 'KMI-ST-0042871', brokerClaimNo: 'LB-26-4471', lossAt: '2026-11-12 06:40', address: 'Section 14, 27 Mopanie Avenue, Lynnwood', description: 'Geyser burst in roof space; water into section 14 floor and section 9 ceiling', estimate: 18000, burst: 'yes', floors: 'no', ceilings: 'yes', cupboards: 'no', warranty: 'no', installedLastYear: 'no' } },
    { kind: 'Plumber\'s report: burst inner tank, no sign of neglect', by: 'ctr-bulwer-plumbing', on: '2026-11-13', state: 'RECEIVED', doc: 'DOC-CLM2-PLUMBREP' },
    { kind: 'New plumbing CoC (SANS 10254) and installation photos', by: 'ctr-bulwer-plumbing', on: '2026-11-13', state: 'RECEIVED', doc: 'DOC-COC-14-2026' },
    { kind: 'Old installation CoC (2019) from the component record', by: 'per-anele-dube', on: '2026-11-17', state: 'SENT', doc: 'DOC-COC-14-2019' },
    { kind: 'Quote for resultant damage, section 9 ceiling', by: 'ctr-moot-ceilings', on: '2026-11-16', state: 'RECEIVED', doc: 'DOC-QT-2026-019-A' },
    { kind: 'Assessor\'s report', by: 'per-andre-nel', on: '2026-11-17', state: 'RECEIVED', doc: 'DOC-CLM2-ASSESS' },
    { kind: 'Approval letter: R18,200 - R2,000 = R16,200', by: 'org-kudu-insurance', on: '2026-11-25', state: 'RECEIVED', doc: 'DOC-CLM2-APPROVAL' },
    { kind: 'Signed acceptance of loss (two trustees, TM-2026-11/2)', by: 'per-lerato-mokoena', on: '2026-11-26', state: 'SENT', doc: 'DOC-AOL-2026-002' },
    { kind: 'Invoices (plumber, ceiling)', by: 'per-pieter-vanwyk', on: '2026-12-04', state: 'SENT', doc: 'DOC-CLM2-INVOICES' },
    { kind: 'Completion photos and sign-off by the owner of section 9', by: 'per-jabulani-molefe', on: '2026-12-04', state: 'RECEIVED', doc: 'DOC-CLM2-SIGNOFF' },
    { kind: 'Excess request ER-2026-031 and proof of payment', by: 'per-pieter-vanwyk', on: '2026-12-02', state: 'RECEIVED', doc: 'DOC-ER-2026-031' },
    { kind: 'Insurer\'s remittance R16,200', by: 'org-kudu-insurance', on: '2026-12-15', state: 'RECEIVED', doc: 'DOC-CLM2-REMIT' },
  ],
  steps: [
    { n: 1, step: 'Make safe', date: '2026-11-12', who: 'per-riana-botha', detail: 'Isolator off, water off, photos', done: true },
    { n: 2, step: 'Notify the body corporate', date: '2026-11-12', who: 'per-riana-botha', detail: 'INC-2026-031 via the portal at 07:05 (origin 14, affected 9)', done: true },
    { n: 3, step: 'Does the policy respond? Sign-off', date: '2026-11-12', who: 'per-anele-dube', detail: 'Geyser cover yes; excess R2,000 per event; hotline', done: true },
    { n: 4, step: 'Lodge with the broker', date: '2026-11-12', who: 'per-anele-dube', detail: 'Claim form; broker ref LB-26-4471; estimate R18,000', done: true },
    { n: 5, step: 'Plumber attends', date: '2026-11-13', who: 'ctr-bulwer-plumbing', detail: 'Burst inner tank; no neglect', done: true },
    { n: 6, step: 'Assessment', date: '2026-11-17', who: 'per-andre-nel', detail: 'SANS 10254 compliance checked; 2019 CoC shown', done: true },
    { n: 7, step: 'Quotes for resultant damage', date: '2026-11-16', who: 'per-anele-dube', detail: 'Moot Ceilings R6,400 (with Mr Molefe)', done: true },
    { n: 8, step: 'Approval and excess confirmed', date: '2026-11-25', who: 'org-kudu-insurance', detail: 'R18,200 - R2,000 = R16,200 on receipt of the AOL and invoices', done: true },
    { n: 9, step: 'Geyser to SANS 10254 with a new CoC', date: '2026-11-13', who: 'ctr-bulwer-plumbing', detail: 'CoC filed on CMP-GEY-14', done: true },
    { n: 10, step: 'Resultant damage repaired, signed off', date: '2026-12-04', who: 'per-jabulani-molefe', detail: 'Repaired 3 Dec; signed off in the portal 4 Dec', done: true },
    { n: 11, step: 'Excess to the responsible owner', date: '2026-12-02', who: 'per-pieter-vanwyk', detail: 'ER-2026-031 sent 26 Nov; paid 2 Dec, before the 3 Dec deadline', done: true },
    { n: 12, step: 'Payout through the books', date: '2026-12-15', who: 'org-kudu-insurance', detail: 'R16,200 received in the admin account; control account at R0.00', done: true },
    { n: 13, step: 'Recovery from a negligent party', date: null, who: null, detail: 'Not applicable: burst tank, no negligence', done: true, notApplicable: true },
    { n: 14, step: 'Claims register', date: '2026-12-15', who: 'per-anele-dube', detail: 'Register updated; report at TM-2027-01 and the 2027 AGM', done: true },
  ],
  brokerRoom: { sharedWith: 'per-elmarie-joubert', since: '2026-11-12', requestsFromBroker: [{ on: '2026-11-16', ask: 'Old CoC for the 2019 installation', answeredOn: '2026-11-17' }, { on: '2026-11-25', ask: 'Signed AOL and invoices', answeredOn: '2026-11-26 (AOL); 2026-12-04 (ceiling invoice)' }] },
});
// claims register: a projection of the claims (five years kept, PMR 26(1)(c)(v); MiWay)
window.WORLD.claimsRegister = window.WORLD.claims.map((c) => ({ claim: c.id, date: c.date || c.lodgedOn, sections: (c.sections || c.sectionsAffected.map((x) => x.section)), peril: c.peril, gross: c.gross, excess: c.excess, excessPayer: typeof c.excessPayer === 'string' ? c.excessPayer : 'own-14 (Ms R. Botha)', outcome: c.outcome || 'Settled 15 Dec 2026; ready to close', state: c.state }));

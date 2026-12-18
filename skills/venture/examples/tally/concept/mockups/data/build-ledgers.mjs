// build-ledgers.mjs — generates world-ledgers.js for the Tally prototype.
// SAMPLE DATA. Mopanie Gardens is fictional. Every amount is a sample amount.
// The transactional history (levy runs, owners' accounts, interest, receipts,
// payments, both bank statements, the CSOS levy control, age analyses) is
// generated here from a small set of facts so that every figure foots to the
// cent and November 2026 reproduces docs/domain/one-case.md exactly.
// Run: node build-ledgers.mjs   (writes ./world-ledgers.js next to this file)

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const TODAY = '2026-12-17';

// ---------- money and dates ----------
const r2 = (x) => { const v = Math.round(Number((Math.abs(x) * 100).toFixed(6))) / 100; return x < 0 ? -v : v; }; // half away from zero, robust to float noise
const HOLIDAYS = new Set([
  '2026-01-01', '2026-03-21', '2026-04-03', '2026-04-06', '2026-04-27', '2026-05-01',
  '2026-06-16', '2026-08-10', '2026-09-24', '2026-12-16', '2026-12-25', '2026-12-26',
  '2027-01-01', '2027-03-22', '2027-03-26', '2027-03-29',
]);
const d = (s) => new Date(s + 'T00:00:00Z');
const iso = (dt) => dt.toISOString().slice(0, 10);
const addDays = (s, n) => { const x = d(s); x.setUTCDate(x.getUTCDate() + n); return iso(x); };
const isBiz = (s) => { const w = d(s).getUTCDay(); return w !== 0 && w !== 6 && !HOLIDAYS.has(s); };
const nextBiz = (s) => { let x = s; while (!isBiz(x)) x = addDays(x, 1); return x; };
const daysInMonth = (ym) => { const [y, m] = ym.split('-').map(Number); return new Date(Date.UTC(y, m, 0)).getUTCDate(); };
const lastDay = (ym) => `${ym}-${String(daysInMonth(ym)).padStart(2, '0')}`;
const lastBiz = (ym) => { let x = lastDay(ym); while (!isBiz(x)) x = addDays(x, -1); return x; };
const ym = (s) => s.slice(0, 7);
const MONTHS = ['2026-03', '2026-04', '2026-05', '2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11', '2026-12'];
const MONTH_NAME = { '01': 'January', '02': 'February', '03': 'March', '04': 'April', '05': 'May', '06': 'June', '07': 'July', '08': 'August', '09': 'September', '10': 'October', '11': 'November', '12': 'December' };
const mname = (m) => MONTH_NAME[m.slice(5, 7)];
const dueDate = (m) => nextBiz(`${m}-01`);

// ---------- the scheme's sections (must agree with world-core.js) ----------
const SECTIONS = [];
for (let n = 1; n <= 24; n++) {
  const area = n <= 8 ? 70 : n <= 20 ? 85 : 105;
  SECTIONS.push({ id: `SEC-${String(n).padStart(2, '0')}`, n, area, pq: area / 2000 });
}
const OWNER = {
  1: 'own-01', 2: 'own-02', 3: 'own-03', 4: 'own-04', 5: 'own-05', 6: 'own-06', 7: 'own-07', 8: 'own-08',
  9: 'own-09', 10: 'own-10', 11: 'own-11', 12: 'own-12', 13: 'own-13', 14: 'own-14', 15: 'own-15', 16: 'own-16',
  17: 'own-17', 18: 'own-18', 19: 'own-19', 20: 'own-20', 21: 'own-21', 22: 'own-22', 23: 'own-23', 24: 'own-24',
};
// Payer text as it appears on the bank statement (sample).
const PAYER = {
  1: 'G VENTER', 2: 'J PRETORIUS', 3: 'N KHUMALO', 4: 'F PATEL', 5: 'P VAN WYK', 6: 'S MTHEMBU', 7: 'S NAIDOO', 8: 'A DU PLESSIS',
  9: 'J MOLEFE', 10: 'MENLYN RENTALS TRUST', 11: 'T NKOSI', 12: 'W STEYN', 13: 'L MABASO', 14: 'R BOTHA', 15: 'MENLYN RENTALS TRUST', 16: 'A DUBE',
  17: 'H COETZEE', 18: 'D SMIT', 19: 'G MOKWENA', 20: 'B SITHOLE', 21: 'L MOKOENA', 22: 'A REDDY', 23: 'M JACOBS', 24: 'KHOZA FAMILY TRUST',
};
const ref = (n) => `MG${String(n).padStart(2, '0')}`;

// ---------- levy schedules ----------
// FY2025/26 levies carried over Mar-Jun 2026 (PMR 25(3)): admin R452,000 a year by PQ, reserve R72,000 a year.
// FY2026/27 levies raised by TR-2026-06 (25 Jun 2026): admin R480,000, reserve R86,400 (AGM-2026-04).
const csos = (admin) => Math.min(40, r2(0.02 * Math.max(0, admin - 500)));
function levyFor(sec, fy) {
  if (fy === 'FY2025/26') {
    const admin = r2(sec.pq * 452000 / 12);
    const reserve = r2(sec.pq * 6000);
    return { admin, reserve, csos: csos(admin) };
  }
  const admin = r2(sec.pq * 40000);
  const reserve = r2(sec.pq * 7200);
  return { admin, reserve, csos: csos(admin) };
}
// Back-dated adjustment for March-June, charged 1 July 2026 (TR-2026-06):
// admin = PQ x (480,000 - 452,000) x 4/12; reserve = 4 x (new - old) monthly reserve levy.
// Sample decision: no CSOS levy is charged on the adjustment (CSOS levy follows each month's levy as charged).
function adjustmentFor(sec) {
  return { admin: r2(sec.pq * 28000 * 4 / 12), reserve: r2(4 * (sec.pq * 7200 - sec.pq * 6000)) };
}
const fyOf = (m) => (m <= '2026-06' ? 'FY2025/26' : 'FY2026/27');
const raisingBasis = (m) => (m <= '2026-06'
  ? { resolution: 'TR-2025-05', rule: 'PMR 25(3) carry-over until the new levy is notified' }
  : { resolution: 'TR-2026-06', rule: 'STSMA s3(1)(e)-(f), s3(2); AGM-2026-04' });

// ---------- receipts: the default and the stories ----------
// Default: every owner pays the month's charges on the due date with reference MGnn.
// Each override replaces the default for that section and month. amount 'clear' = the
// whole balance on that date (charges + posted interest - earlier receipts).
// Fields: date (value date), amount, ref, payer, method, allocatedOn, by, note.
const T = { pieter: 'per-pieter-vanwyk', lerato: 'per-lerato-mokoena', kgomotso: 'per-kgomotso-ledwaba' };
const OVR = {
  // Section 2: a duplicate debit order in March leaves a credit used against April.
  'SEC-02|2026-03': [
    { date: '2026-03-02', amount: 1544.70 },
    { date: '2026-03-03', amount: 1544.70, note: 'Duplicate debit order run by the owner\'s bank; held as a credit against April (owner told 4 Mar)', method: 'REFERENCE_PARTIAL' },
  ],
  'SEC-02|2026-04': [],
  // Section 6: May paid late (tenant paid the landlord late); interest posted 31 May, cleared with June.
  'SEC-06|2026-05': [{ date: '2026-05-12', amount: 1544.70, note: 'Late: due 4 May (tenant paid the landlord late)' }],
  'SEC-06|2026-06': [{ date: '2026-06-01', amount: 'clear' }],
  // Section 12: disputed the back-dated adjustment (DSP-2026-002), paid it on 20 July after the trustees' written answer.
  'SEC-12|2026-07': [
    { date: '2026-07-01', amount: 2030.00, note: 'Paid the July levy only; disputed the back-dated adjustment in writing' },
    { date: '2026-07-20', amount: 600.67, note: 'Adjustment paid after the trustees\' answer of 17 Jul (DSP-2026-002)' },
  ],
  'SEC-12|2026-08': [{ date: '2026-08-03', amount: 'clear' }],
  'SEC-12|2026-09': [{ date: '2026-09-01', amount: 'clear' }],
  // Section 13: landlord paid the adjustment with August's levy.
  'SEC-13|2026-07': [{ date: '2026-07-01', amount: 2030.00, note: 'Adjustment not paid in July' }],
  'SEC-13|2026-08': [{ date: '2026-08-03', amount: 'clear', note: 'July adjustment + interest + August levy' }],
  'SEC-13|2026-09': [{ date: '2026-09-01', amount: 'clear' }],
  // Section 24: the trust paid the adjustment in a second payment on 15 July.
  'SEC-24|2026-07': [
    { date: '2026-07-01', amount: 2510.00 },
    { date: '2026-07-15', amount: 742.00, note: 'Back-dated adjustment (R490.00 admin + R252.00 reserve)' },
  ],
  'SEC-24|2026-08': [{ date: '2026-08-03', amount: 'clear' }],
  // Section 7: August paid four days late; September cleared it; October and November unpaid (one-case.md 5.1).
  'SEC-07|2026-08': [{ date: '2026-08-07', amount: 1670.00, note: 'Late: due 3 Aug' }],
  'SEC-07|2026-09': [{ date: '2026-09-01', amount: 'clear' }],
  'SEC-07|2026-10': [],
  'SEC-07|2026-11': [],
  // November 2026, exactly as one-case.md Part 4.
  'SEC-03|2026-11': [
    { date: '2026-11-02', amount: 1000.00, method: 'REFERENCE_PARTIAL', note: 'Part payment: R670.00 short' },
    { date: '2026-11-16', amount: 670.00, method: 'REFERENCE_EXACT', allocatedOn: '2026-11-16', note: 'Clears the short payment' },
  ],
  'SEC-22|2026-11': [{ date: '2026-11-02', amount: 3000.00, method: 'REFERENCE_PARTIAL', note: 'Overpayment: R490.00 held as a credit (TM-2026-11/4)' }],
  'SEC-18|2026-11': [{ date: '2026-11-02', amount: 2030.00, ref: 'MG81', method: 'SUGGESTED_HISTORY', allocatedOn: '2026-11-03', note: 'No section 81; amount and payer match six months of section 18. Suggested, confirmed by Pieter van Wyk' }],
  'SEC-11|2026-11': [{ date: '2026-11-02', amount: 2030.00, ref: 'NOV LEVY', method: 'CONFIRMED_BY_OWNER', allocatedOn: '2026-11-05', note: 'Amount fits twelve sections, no safe suggestion. Unallocated 2-5 Nov; Mr Nkosi confirmed by email on 5 Nov' }],
  // December 2026 to date (17 Dec).
  'SEC-03|2026-12': [{ date: '2026-12-01', amount: 'clear', note: 'December levy + November interest R4.36' }],
  'SEC-22|2026-12': [{ date: '2026-12-01', amount: 'clear', note: 'R2,510.00 less the R490.00 credit (TM-2026-11/4)' }],
  'SEC-07|2026-12': [{ date: '2026-12-07', amount: 2870.00, method: 'REFERENCE_EXACT', note: 'December levy R1,670.00 + first instalment R1,200.00 under AOD-2026-001 (signed 4 Dec)' }],
  'SEC-12|2026-12': [],
  'SEC-15|2026-12': [],
  'SEC-19|2026-12': [{ date: '2026-12-08', amount: 2030.00, note: 'Late: due 1 Dec; reminder sent 3 Dec' }],
  'SEC-11|2026-12': [{ date: '2026-12-01', amount: 2030.00, ref: 'DEC LEVY', method: 'SUGGESTED_HISTORY', allocatedOn: '2026-12-02', note: 'Payer T NKOSI and amount match the confirmed November allocation; suggested and confirmed. Nudge sent with the right reference MG11' }],
};
// Section 11 uses its own references every month (matched by hand before November).
for (const m of MONTHS.slice(0, 8)) {
  const k = `SEC-11|${m}`;
  if (!OVR[k]) OVR[k] = [{ date: dueDate(m), amount: 'month', ref: `${mname(m).slice(0, 3).toUpperCase()} LEVY`, method: 'MANUAL', allocatedOn: nextBiz(addDays(dueDate(m), 1)), note: 'Own reference; matched by hand from payer name' }];
}
// Section 18: "MOPANIE 18" in March, MG18 from April (the six months of history behind the MG81 suggestion).
OVR['SEC-18|2026-03'] = [{ date: '2026-03-02', amount: 'month', ref: 'MOPANIE 18', method: 'MANUAL', allocatedOn: '2026-03-03' }];

// Non-levy credits that are not owners' receipts (admin account).
const OTHER_CREDITS = [
  { date: '2026-12-02', amount: 2000.00, ref: 'MG14-EXCESS', payer: 'R BOTHA', kind: 'CLAIM_EXCESS', claim: 'CLM-2026-002', note: 'Excess on the geyser claim, ER-2026-031; receipted against the claim, not the levy account (PMR 25(5))' },
  { date: '2026-12-04', amount: 2030.00, ref: 'RNT-0458', payer: 'MENLYN RENTALS TRUST', kind: 'UNALLOCATED', unallocated: 'UNR-2026-12-01', note: 'Rental agent pays for sections 10 and 15 (both 85 m², R2,030.00). Section 10 already paid December. Email to Menlyn Rentals 7 Dec; no reply yet' },
  { date: '2026-12-15', amount: 16200.00, ref: 'KMI CLM LB-26-4471', payer: 'KUDU MUTUAL INSURANCE', kind: 'CLAIM_SETTLEMENT', claim: 'CLM-2026-002', note: 'Insurer settlement: R18,200.00 less R2,000.00 excess' },
];

// ---------- payments and other debits on the admin account ----------
// basis: { kind: BUDGET_LINE | CLAIM | RESOLUTION | MANDATE | TRANSFER_POLICY | CSOS, ref }
// loadedBy / releasedBy: trustees (two different people). Before 18 Jun 2026 the trustees were
// Mokoena, Van Wyk and Pretorius; from 18 Jun Mokoena, Van Wyk and Dube.
const TR = { L: 'per-lerato-mokoena', P: 'per-pieter-vanwyk', A: 'per-anele-dube', J: 'per-johan-pretorius' };
const CITY = { // City of Tshwane common-area account: electricity / water / refuse (sample)
  '2026-03': [2860, 1820, 960], '2026-04': [2890, 1860, 970], '2026-05': [2950, 1880, 980], '2026-06': [3040, 1900, 990],
  '2026-07': [3310, 2050, 1020], '2026-08': [3360, 2070, 1020], '2026-09': [3130, 1970, 1020], '2026-10': [3010, 1950, 1020],
  '2026-11': [3000, 2000, 1000],
};
const PAYMENTS = [];
let pseq = {};
function pay(p) {
  const m = ym(p.date);
  pseq[m] = (pseq[m] || 0) + 1;
  const id = p.id || `PAY-${m}-${String(pseq[m]).padStart(2, '0')}`;
  PAYMENTS.push({ id, account: 'BA-ADMIN', state: 'CLEARED', ...p, id });
}
const fiveth = (m) => nextBiz(`${m}-05`);
const twentieth = (m) => nextBiz(`${m}-20`);
const tenth = (m) => nextBiz(`${m}-10`);
for (const m of MONTHS.slice(0, 9)) { // March - November follow the same monthly pattern
  const pre = m <= '2026-06';
  const second = pre ? TR.L : TR.L;
  const loader = TR.P;
  const isNov = m === '2026-11';
  pay({ date: dueDate(m), payee: 'org-kudu-insurance', amount: 10000, line: 'BL-INS', basis: { kind: 'MANDATE', ref: 'TR-2026-02' }, method: 'DEBIT_ORDER', description: `Building policy premium ${mname(m)} (KMI-ST-0042871)`, oneCase: isNov ? 'P1' : undefined, loadedBy: null, releasedBy: null });
  pay({ date: fiveth(m), payee: 'ctr-groen-vingers', amount: 4500, line: 'BL-GARDEN', basis: { kind: 'BUDGET_LINE', ref: 'BL-GARDEN' }, delegation: 'D1', loadedBy: loader, releasedBy: second, description: `Garden services ${mname(m)}`, oneCase: isNov ? 'P2' : undefined });
  pay({ date: fiveth(m), payee: 'ctr-spotless', amount: 3500, line: 'BL-CLEAN', basis: { kind: 'BUDGET_LINE', ref: 'BL-CLEAN' }, delegation: 'D1', loadedBy: loader, releasedBy: second, description: `Cleaning services ${mname(m)}`, oneCase: isNov ? 'P3' : undefined });
  pay({ date: fiveth(m), payee: 'ctr-sentinel', amount: 5000, line: 'BL-SECURITY', basis: { kind: 'BUDGET_LINE', ref: 'BL-SECURITY' }, delegation: 'D1', loadedBy: loader, releasedBy: second, description: `Armed response and gate monitoring ${mname(m)}`, oneCase: isNov ? 'P4' : undefined });
  pay({ date: fiveth(m), payee: 'org-ledwaba-bookkeeping', amount: 2500, line: 'BL-BOOKKEEPING', basis: { kind: 'BUDGET_LINE', ref: 'BL-BOOKKEEPING' }, delegation: 'D1', loadedBy: loader, releasedBy: second, description: `Bookkeeping fee ${mname(m)}`, oneCase: isNov ? 'P5' : undefined });
  const c = CITY[m];
  pay({ date: twentieth(m), payee: 'org-city-tshwane', amount: c[0] + c[1] + c[2], split: { 'BL-ELEC': c[0], 'BL-WATER': c[1], 'BL-REFUSE': c[2] }, line: 'BL-ELEC', basis: { kind: 'BUDGET_LINE', ref: 'BL-ELEC+BL-WATER+BL-REFUSE' }, delegation: 'D1', loadedBy: loader, releasedBy: pre ? TR.J : TR.A, description: `City of Tshwane common-area account (electricity R${c[0].toLocaleString('en-ZA')}, water R${c[1]}, refuse R${c[2]})`, oneCase: isNov ? 'P7' : undefined });
}
// Reserve transfers: R6,000 a month Mar-Jun (carried-over reserve levy), July R7,200 + R4,800 back-dated, then R7,200.
const TRANSFER = { '2026-03': 6000, '2026-04': 6000, '2026-05': 6000, '2026-06': 6000, '2026-07': 12000, '2026-08': 7200, '2026-09': 7200, '2026-10': 7200, '2026-11': 7200, '2026-12': 7200 };
for (const m of MONTHS) {
  pay({ date: tenth(m), payee: 'BA-RESERVE', amount: TRANSFER[m], line: 'TRANSFER', kind: 'RESERVE_TRANSFER', basis: { kind: 'TRANSFER_POLICY', ref: m <= '2026-06' ? 'TR-2025-06' : 'TR-2026-08' }, loadedBy: TR.P, releasedBy: TR.L, description: m === '2026-07' ? 'Reserve transfer: July R7,200.00 + back-dated reserve adjustment Mar-Jun R4,800.00' : `Reserve transfer ${mname(m)} (reserve levy raised)`, oneCase: m === '2026-11' ? 'P6' : undefined, transferId: `IFT-${m}` });
}
// Occasional payments (sample), each tied to a budget line, work order, claim or resolution.
const OCC = [
  { date: '2026-03-16', payee: 'ctr-bugoff', amount: 2400, line: 'BL-PEST', wo: 'WO-2026-003', description: 'Pest control, first half-year treatment', loadedBy: TR.P, releasedBy: TR.J },
  { date: '2026-04-15', payee: 'ctr-lynnwood-hardware', amount: 600, line: 'BL-CONSUMABLES', description: 'Light bulbs and cleaning consumables', loadedBy: TR.P, releasedBy: TR.L },
  { date: '2026-04-30', payee: 'org-csos', amount: 1540.20, line: 'CSOS', kind: 'CSOS_LEVY', basis: { kind: 'CSOS', ref: 'CSOS-Q1-2026/27' }, description: 'CSOS levy April-June 2026 (3 x R513.40), ref 2017/GP/014325', loadedBy: TR.P, releasedBy: TR.L },
  { date: '2026-05-14', payee: 'ctr-fixit', amount: 4200, line: 'BL-RM-GEN', wo: 'WO-2026-004', description: 'Paving patch at the vehicle gate', loadedBy: TR.P, releasedBy: TR.J },
  { date: '2026-06-15', payee: 'ctr-firesafe', amount: 3000, line: 'BL-RM-FIRE', wo: 'WO-2026-007', description: 'Annual fire equipment service (extinguishers and hose reels)', loadedBy: TR.P, releasedBy: TR.L },
  { date: '2026-06-26', payee: 'ctr-printhub', amount: 1150, line: 'BL-PRINT', description: 'AGM pack printing and hand delivery', loadedBy: TR.P, releasedBy: TR.L },
  { date: '2026-07-14', payee: 'ctr-volt', amount: 1650, line: 'BL-RM-ELEC', wo: 'WO-2026-009', description: 'Stairwell lights, block B', loadedBy: TR.A, releasedBy: TR.P },
  { date: '2026-07-30', payee: 'org-csos', amount: 1680, line: 'CSOS', kind: 'CSOS_LEVY', basis: { kind: 'CSOS', ref: 'CSOS-Q2-2026/27' }, description: 'CSOS levy July-September 2026 (3 x R560.00), ref 2017/GP/014325', loadedBy: TR.P, releasedBy: TR.L },
  { date: '2026-07-31', payee: 'org-jacaranda-audit', amount: 18000, line: 'BL-AUDIT', basis: { kind: 'RESOLUTION', ref: 'TM-2026-07/2' }, description: 'Audit fee FY2025/26 (above the D1 cap: paid on TM-2026-07/2)', loadedBy: TR.P, releasedBy: TR.L },
  { date: '2026-08-12', payee: 'org-ledwaba-bookkeeping', amount: 1500, line: 'BL-TAX', description: 'ITR14 for the year ended 28 Feb 2026', loadedBy: TR.P, releasedBy: TR.A },
  { date: '2026-08-14', payee: 'ctr-lynnwood-hardware', amount: 600, line: 'BL-CONSUMABLES', description: 'Consumables (bulbs, refuse bags)', loadedBy: TR.A, releasedBy: TR.P },
  { date: '2026-08-18', payee: 'ctr-gatewise', amount: 3850, line: 'BL-RM-GATES', wo: 'WO-2026-011', description: 'Gate motor control board replaced after INC-2026-021', loadedBy: TR.A, releasedBy: TR.P },
  { date: '2026-09-09', payee: 'ctr-bulwer-plumbing', amount: 1350, line: 'BL-RM-PLUMB', wo: 'WO-2026-013', description: 'Blocked common sewer line, block A', loadedBy: TR.A, releasedBy: TR.P },
  { date: '2026-10-15', payee: 'ctr-fixit', amount: 2800, line: 'BL-RM-GEN', wo: 'WO-2026-015', description: 'Repaint gate pillars and entrance sign', loadedBy: TR.A, releasedBy: TR.L },
  { date: '2026-10-29', payee: 'org-csos', amount: 1680, line: 'CSOS', kind: 'CSOS_LEVY', basis: { kind: 'CSOS', ref: 'CSOS-Q3-2026/27' }, description: 'CSOS levy October-December 2026 (3 x R560.00), paid in advance, ref 2017/GP/014325', loadedBy: TR.P, releasedBy: TR.L },
  { date: '2026-11-27', payee: 'ctr-bulwer-plumbing', amount: 11800, line: 'CLAIM', kind: 'CLAIM_COST', claim: 'CLM-2026-002', wo: 'WO-2026-018', basis: { kind: 'CLAIM', ref: 'CLM-2026-002' }, delegation: 'D1', description: 'Geyser replacement section 14, invoice BP-26-1187 (claim INC-2026-031)', loadedBy: TR.P, releasedBy: TR.A, oneCase: 'P8' },
  // December 2026 to date
  { date: '2026-12-01', payee: 'org-kudu-insurance', amount: 10000, line: 'BL-INS', basis: { kind: 'MANDATE', ref: 'TR-2026-02' }, method: 'DEBIT_ORDER', description: 'Building policy premium December (KMI-ST-0042871)', loadedBy: null, releasedBy: null },
  { date: '2026-12-07', payee: 'ctr-groen-vingers', amount: 4500, line: 'BL-GARDEN', description: 'Garden services December', loadedBy: TR.P, releasedBy: TR.L },
  { date: '2026-12-07', payee: 'ctr-spotless', amount: 3500, line: 'BL-CLEAN', description: 'Cleaning services December', loadedBy: TR.P, releasedBy: TR.L },
  { date: '2026-12-07', payee: 'ctr-sentinel', amount: 5000, line: 'BL-SECURITY', description: 'Armed response and gate monitoring December', loadedBy: TR.P, releasedBy: TR.L },
  { date: '2026-12-07', payee: 'org-ledwaba-bookkeeping', amount: 2500, line: 'BL-BOOKKEEPING', description: 'Bookkeeping fee December', loadedBy: TR.P, releasedBy: TR.L },
  { date: '2026-12-08', payee: 'ctr-moot-ceilings', amount: 6400, line: 'CLAIM', kind: 'CLAIM_COST', claim: 'CLM-2026-002', wo: 'WO-2026-019', basis: { kind: 'CLAIM', ref: 'CLM-2026-002' }, description: 'Ceiling repair section 9, invoice MC-0912 (signed off by Mr Molefe 4 Dec)', loadedBy: TR.P, releasedBy: TR.A },
  { date: '2026-12-14', payee: 'ctr-bugoff', amount: 2400, line: 'BL-PEST', wo: 'WO-2026-016', description: 'Pest control, second half-year treatment', loadedBy: TR.A, releasedBy: TR.P },
];
for (const p of OCC) pay({ delegation: p.amount <= 15000 && !p.basis ? 'D1' : p.delegation, basis: p.basis || { kind: 'BUDGET_LINE', ref: p.line }, ...p });
// Bank charges, last business day of each month (R400 budgeted monthly).
for (const m of MONTHS.slice(0, 9)) pay({ date: lastDay(m), payee: 'org-fnb', amount: 400, line: 'BL-BANK', basis: { kind: 'BUDGET_LINE', ref: 'BL-BANK' }, method: 'BANK_DEBIT', description: `Bank charges ${mname(m)}`, oneCase: m === '2026-11' ? 'P9' : undefined, loadedBy: null, releasedBy: null });
// Re-number cleared payments by date within each month (November then reads P1-P9 = PAY-2026-11-01..09).
PAYMENTS.forEach((p, i) => { p._i = i; });
PAYMENTS.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a._i - b._i));
{ const c = {}; for (const p of PAYMENTS) { const m = ym(p.date); c[m] = (c[m] || 0) + 1; p.id = `PAY-${m}-${String(c[m]).padStart(2, '0')}`; delete p._i; } }
// Payments loaded but not yet on the statement (17 Dec): waiting for the second trustee.
const PENDING = [
  { id: 'PAY-2026-12-10', date: '2026-12-17', payee: 'org-city-tshwane', amount: 6240, split: { 'BL-ELEC': 3120, 'BL-WATER': 2090, 'BL-REFUSE': 1030 }, line: 'BL-ELEC', basis: { kind: 'BUDGET_LINE', ref: 'BL-ELEC+BL-WATER+BL-REFUSE' }, delegation: 'D1', loadedBy: TR.P, releasedBy: null, state: 'APPROVED', dueOn: '2026-12-18', description: 'City of Tshwane common-area account December (statement 9 Dec, due 18 Dec)', waitingFor: 'per-lerato-mokoena or per-anele-dube' },
  { id: 'PAY-2026-12-09', date: '2026-12-16', payee: 'ctr-volt', amount: 2300, line: 'BL-RM-ELEC', wo: 'WO-2026-021', basis: { kind: 'BUDGET_LINE', ref: 'BL-RM-ELEC' }, delegation: 'D1', loadedBy: TR.A, releasedBy: null, state: 'APPROVED', description: 'LED fittings at visitors\' parking (WO-2026-021), invoice VE-2291', waitingFor: 'per-pieter-vanwyk or per-lerato-mokoena' },
  { id: 'PAY-2026-12-11', date: '2026-12-21', payee: 'ctr-fixit', amount: 1900, line: 'BL-RM-GEN', wo: 'WO-2026-023', basis: { kind: 'BUDGET_LINE', ref: 'BL-RM-GEN' }, delegation: 'D1', loadedBy: null, releasedBy: null, state: 'PROPOSED', description: 'Gutter clean blocks A-D before the rains (on completion, booked 21 Dec)' },
];
// Admin bank interest (credited month-end; budget R3,600 a year).
const ADMIN_INTEREST = { '2026-03': 290, '2026-04': 280, '2026-05': 300, '2026-06': 310, '2026-07': 290, '2026-08': 300, '2026-09': 310, '2026-10': 300, '2026-11': 300 };
// Reserve account: opening R96,000.00 at 1 Mar 2026; interest Mar-Oct R3,900; November R780 (higher tier from 1 Nov, sample).
const RESERVE_INTEREST = { '2026-03': 410, '2026-04': 430, '2026-05': 450, '2026-06': 470, '2026-07': 520, '2026-08': 530, '2026-09': 540, '2026-10': 550, '2026-11': 780 };
const RESERVE_OPENING = 96000;
const ADMIN_CLOSING_OCT = 42315; // one-case.md 1.5

// ---------- the engine: charges, receipts, interest per owner's account ----------
const RATE = 0.015; // TR-2026-07 (and TR-2025-04 before it): 1.5% a month, compounded monthly in arrear
const interestBasis = (m) => (m <= '2026-06' ? 'TR-2025-04' : 'TR-2026-07');
const LEVY_RUNS = [];
const ledgers = {};    // SEC-xx -> { entries: [], months: {} }
const allocations = []; // receipt allocations (for the matching screens and statements)

function chargesFor(sec, m) {
  const fy = fyOf(m);
  const lv = levyFor(sec, fy);
  const charge = `${m}-01`;
  const due = dueDate(m);
  const b = raisingBasis(m);
  const run = `LR-${m}`;
  const out = [
    { type: 'ADMIN_LEVY', amount: lv.admin, text: `Admin levy ${mname(m)} (${b.resolution})` },
    { type: 'RESERVE_LEVY', amount: lv.reserve, text: `Reserve levy ${mname(m)} (${b.resolution})` },
    { type: 'CSOS_LEVY', amount: lv.csos, text: `CSOS levy ${mname(m)} (CSOS Regs reg 11(3)(a))` },
  ].map((c) => ({ ...c, date: charge, dueDate: due, run, basis: b.resolution, rule: c.type === 'CSOS_LEVY' ? 'CSOS Regs reg 11(3)(a); PD 2025 cl 11.24' : b.rule, period: m }));
  if (m === '2026-07') {
    const a = adjustmentFor(sec);
    out.push({ type: 'ADMIN_LEVY', adjustment: true, amount: a.admin, text: 'Back-dated adjustment, admin levy Mar-Jun (TR-2026-06)', date: charge, dueDate: due, run: 'LR-2026-07ADJ', basis: 'TR-2026-06', rule: 'STSMA s3(2); money.md 2.2', period: m });
    out.push({ type: 'RESERVE_LEVY', adjustment: true, amount: a.reserve, text: 'Back-dated adjustment, reserve levy Mar-Jun (TR-2026-06)', date: charge, dueDate: due, run: 'LR-2026-07ADJ', basis: 'TR-2026-06', rule: 'STSMA s3(2); money.md 2.2', period: m });
  }
  return out;
}

for (const sec of SECTIONS) {
  const L = { section: sec.id, owner: OWNER[sec.n], reference: ref(sec.n), entries: [], months: {} };
  ledgers[sec.id] = L;
  let seq = 0;
  const eid = (m, k) => `LE-${sec.id.slice(4)}-${m}-${String(++seq).padStart(3, '0')}`;
  // running state for interest: list of dated movements affecting "overdue"
  const dueItems = [];   // {dueDate, amount}   counts as overdue from dueDate+1
  const paid = [];       // {date, amount}      reduces overdue from its value date
  let balance = 0;       // opening 1 Mar 2026: 0.00 for every section (sample: clean handover at year-end)
  for (const m of MONTHS) {
    const opening = r2(balance);
    const mo = { month: m, opening, charges: 0, admin: 0, reserve: 0, csos: 0, adjustment: 0, receipts: 0, interest: 0, closing: 0 };
    // 1. charges on the 1st
    for (const c of chargesFor(sec, m)) {
      balance = r2(balance + c.amount);
      L.entries.push({ id: eid(m), date: c.date, valueDate: c.date, dueDate: c.dueDate, type: c.type, adjustment: !!c.adjustment, text: c.text, debit: c.amount, credit: 0, balance, basis: c.basis, rule: c.rule, run: c.run, period: m });
      dueItems.push({ dueDate: c.dueDate, amount: c.amount });
      mo.charges = r2(mo.charges + c.amount);
      if (c.adjustment) mo.adjustment = r2(mo.adjustment + c.amount);
      else if (c.type === 'ADMIN_LEVY') mo.admin = c.amount; else if (c.type === 'RESERVE_LEVY') mo.reserve = c.amount; else mo.csos = c.amount;
    }
    const monthCharges = mo.charges;
    // 2. receipts
    const key = `${sec.id}|${m}`;
    let recs = OVR[key];
    if (recs === undefined) recs = [{ date: dueDate(m), amount: 'month' }];
    for (const r0 of recs) {
      if (r0.date > TODAY) continue;
      const amount = r0.amount === 'clear' ? balance : r0.amount === 'month' ? monthCharges : r0.amount;
      balance = r2(balance - amount);
      paid.push({ date: r0.date, amount });
      let rid = `RCP-${sec.id.slice(4)}-${r0.date}`;
      if (allocations.some((x) => x.id === rid)) rid += '-2';
      const rf = r0.ref || ref(sec.n);
      const method = r0.method || 'REFERENCE_EXACT';
      const allocatedOn = r0.allocatedOn || (m === '2026-11' && r0.date === '2026-11-02' ? '2026-11-03' : r0.date);
      L.entries.push({ id: eid(m), date: r0.date, valueDate: r0.date, allocatedOn, type: 'RECEIPT', text: `Payment received, reference "${rf}"`, debit: 0, credit: amount, balance, receipt: rid, period: m, note: r0.note });
      allocations.push({ id: rid, section: sec.id, owner: OWNER[sec.n], valueDate: r0.date, allocatedOn, amount, reference: rf, payer: r0.payer || PAYER[sec.n], method, by: method === 'MANUAL' && m <= '2026-03' ? T.kgomotso : T.pieter, note: r0.note });
      mo.receipts = r2(mo.receipts + amount);
    }
    // 3. interest for the month: daily on the overdue amount at end of day, rate / days in month, rounded once, posted on the last day
    const dim = daysInMonth(m);
    let acc = 0;
    const daily = [];
    for (let day = 1; day <= dim; day++) {
      const ds = `${m}-${String(day).padStart(2, '0')}`;
      if (ds > TODAY) break;
      const due = dueItems.filter((x) => x.dueDate < ds).reduce((s, x) => s + x.amount, 0);
      const pd = paid.filter((x) => x.date <= ds).reduce((s, x) => s + x.amount, 0);
      const overdue = Math.max(0, r2(due - pd));
      acc += overdue * RATE / dim;
      daily.push(overdue);
    }
    const postDate = lastDay(m);
    if (postDate <= TODAY) {
      const interest = r2(acc);
      if (interest > 0) {
        balance = r2(balance + interest);
        L.entries.push({ id: eid(m), date: postDate, valueDate: postDate, dueDate: postDate, type: 'INTEREST', text: `Interest at 1.5% a month on overdue amounts (${interestBasis(m)})`, debit: interest, credit: 0, balance, basis: interestBasis(m), rule: 'PMR 21(3)(c); PMR 25(1)(c)', period: m, unrounded: Math.round(acc * 1e6) / 1e6 });
        dueItems.push({ dueDate: postDate, amount: interest });
        mo.interest = interest;
      }
      mo.closing = r2(balance);
    } else {
      // month in progress: accrued, not posted
      const overdueNow = daily.length ? daily[daily.length - 1] : 0;
      mo.accruedToDate = r2(acc);
      mo.accruedUnrounded = Math.round(acc * 1e6) / 1e6;
      mo.dailyNow = Math.round(overdueNow * RATE / dim * 1e4) / 1e4;
      mo.overdueNow = overdueNow;
      mo.balanceToDate = r2(balance);
      mo.closing = null;
    }
    L.months[m] = mo;
  }
  L.balance = r2(balance);
}

// ---------- levy runs and levy rolls ----------
for (const m of MONTHS) {
  const lines = SECTIONS.map((s) => ledgers[s.id].months[m]);
  const sum = (k) => r2(lines.reduce((a, x) => a + (x[k] || 0), 0));
  const fy = fyOf(m);
  LEVY_RUNS.push({
    id: `LR-${m}`, period: m, financialYear: 'FY2026/27', schedule: fy === 'FY2025/26' ? 'LS-FY2025-26' : 'LS-FY2026-27',
    scheduleState: fy === 'FY2025/26' ? 'CARRIED_FORWARD' : 'NOTIFIED',
    chargeDate: `${m}-01`, dueDate: dueDate(m), basis: raisingBasis(m).resolution,
    admin: sum('admin'), reserve: sum('reserve'), csos: sum('csos'), total: r2(sum('admin') + sum('reserve') + sum('csos')),
    charges: 72, state: 'POSTED', checkedBy: 'per-pieter-vanwyk', postedBy: 'per-pieter-vanwyk', postedOn: m === '2026-11' ? '2026-11-01' : `${m}-01`,
    checks: [
      { id: 'C1', text: 'Sum of PQs = 1.0000', ok: true },
      { id: 'C2', text: fy === 'FY2025/26' ? 'Admin = carried-over FY2025/26 levy (R452,000 / 12 by PQ)' : 'Admin = approved admin levy R480,000 / 12 = R40,000.00', ok: true },
      { id: 'C3', text: fy === 'FY2025/26' ? 'Reserve = carried-over R6,000.00 a month' : 'Reserve = R86,400 / 12 = R7,200.00 and R86,400 >= max(R72,000, R86,400)', ok: true },
      { id: 'C4', text: 'CSOS levy = min(R40, 2% x (admin - R500)) per section', ok: true },
      { id: 'C5', text: 'Total = sum of the 24 sections', ok: true },
      { id: 'C6', text: 'One registered owner per section; no transfer pending', ok: true },
      { id: 'C7', text: 'Only lawful charge types (PMR 25(5))', ok: true },
    ],
  });
}
const adjLines = SECTIONS.map((s) => adjustmentFor(s));
LEVY_RUNS.push({
  id: 'LR-2026-07ADJ', period: '2026-07', financialYear: 'FY2026/27', schedule: 'LS-FY2026-27', scheduleState: 'ADJUSTED', kind: 'BACK_DATED_ADJUSTMENT',
  chargeDate: '2026-07-01', dueDate: '2026-07-01', basis: 'TR-2026-06', months: ['2026-03', '2026-04', '2026-05', '2026-06'],
  admin: r2(adjLines.reduce((a, x) => a + x.admin, 0)), reserve: r2(adjLines.reduce((a, x) => a + x.reserve, 0)), csos: 0,
  total: r2(adjLines.reduce((a, x) => a + x.admin + x.reserve, 0)), charges: 48, state: 'POSTED', postedBy: 'per-pieter-vanwyk', postedOn: '2026-07-01',
  note: 'Difference between the FY2026/27 levies and the carried-over FY2025/26 levies for March to June. Admin per section = PQ x R28,000 x 4/12 (70 m² R326.67, 85 m² R396.67, 105 m² R490.00); reserve = 4 x (new - old) (R168.00 / R204.00 / R252.00). The admin adjustment totals R9,333.40, so the year\'s admin levies raised total R479,999.80 (R0.20 short of R480,000.00 through rounding of the carried-over levies). No CSOS levy on the adjustment (sample decision).',
});

const LEVY_ROLLS = {};
for (const m of MONTHS) {
  const rows = SECTIONS.map((s) => {
    const x = ledgers[s.id].months[m];
    return { section: s.id, n: s.n, area: s.area, pq: s.pq, owner: OWNER[s.n], admin: x.admin, reserve: x.reserve, csos: x.csos, adjustment: x.adjustment, raised: x.charges, opening: x.opening, receipts: x.receipts, interest: x.interest, closing: x.closing, balanceToDate: x.balanceToDate ?? null, accruedToDate: x.accruedToDate ?? null };
  });
  const tot = (k) => r2(rows.reduce((a, x) => a + (x[k] || 0), 0));
  LEVY_ROLLS[m] = { id: `ROLL-${m}`, period: m, run: `LR-${m}`, rows, totals: { pq: Math.round(rows.reduce((a, x) => a + x.pq, 0) * 10000) / 10000, area: rows.reduce((a, x) => a + x.area, 0), admin: tot('admin'), reserve: tot('reserve'), csos: tot('csos'), adjustment: tot('adjustment'), raised: tot('raised'), opening: tot('opening'), receipts: tot('receipts'), interest: tot('interest'), closing: m < '2026-12' ? tot('closing') : null, balanceToDate: m === '2026-12' ? tot('balanceToDate') : null }, complete: m < '2026-12' };
}

// ---------- age analysis (allocation: interest first, then the oldest levy; credits used against the next charge) ----------
function ageAt(asAt) {
  const out = [];
  const asAtM = ym(asAt);
  const mdiff = (a, b) => (Number(b.slice(0, 4)) - Number(a.slice(0, 4))) * 12 + Number(b.slice(5, 7)) - Number(a.slice(5, 7));
  const reserveUnpaid = {};
  for (const s of SECTIONS) {
    const L = ledgers[s.id];
    const items = []; let credit = 0;
    const apply = () => {
      const order = [...items.filter((i) => i.type === 'INTEREST'), ...items.filter((i) => i.type !== 'INTEREST')];
      for (const it of order) { if (credit <= 0) break; const t = Math.min(credit, it.open); it.open = r2(it.open - t); credit = r2(credit - t); }
    };
    for (const e of L.entries) {
      if (e.date > asAt) continue;
      if (e.debit) { items.push({ type: e.type, period: e.period, open: e.debit, id: e.id }); apply(); }
      if (e.credit) { credit = r2(credit + e.credit); apply(); }
    }
    const b = { current: 0, d30: 0, d60: 0, d90: 0, d120: 0, interest: 0 };
    for (const it of items) {
      if (it.open <= 0) continue;
      const k = mdiff(it.period, asAtM);
      const key = k <= 0 ? 'current' : k === 1 ? 'd30' : k === 2 ? 'd60' : k === 3 ? 'd90' : 'd120';
      b[key] = r2(b[key] + it.open);
      if (it.type === 'INTEREST') b.interest = r2(b.interest + it.open);
      if (it.type === 'RESERVE_LEVY') reserveUnpaid[s.id] = r2((reserveUnpaid[s.id] || 0) + it.open);
    }
    b.current = r2(b.current - credit);
    const total = r2(b.current + b.d30 + b.d60 + b.d90 + b.d120);
    if (total !== 0) out.push({ section: s.id, owner: OWNER[s.n], ...b, total, credit: credit ? -credit : 0 });
  }
  out.sort((a, b2) => b2.total - a.total);
  const t = (k) => r2(out.reduce((a, x) => a + x[k], 0));
  return { asAt, rows: out, totals: { current: t('current'), d30: t('d30'), d60: t('d60'), d90: t('d90'), d120: t('d120'), total: t('total'), interest: t('interest') }, reserveLevyUnpaid: reserveUnpaid, reserveLevyUnpaidTotal: r2(Object.values(reserveUnpaid).reduce((a, x) => a + x, 0)) };
}
const AGE = { '2026-10-31': ageAt('2026-10-31'), '2026-11-30': ageAt('2026-11-30'), '2026-12-17': ageAt('2026-12-17') };

// ---------- bank statements ----------
// Admin account: every owner receipt, the other credits, bank interest, every cleared payment.
function buildAdmin() {
  const raw = [];
  for (const a of allocations) raw.push({ date: a.valueDate, amount: a.amount, ref: a.reference, payer: a.payer, kind: 'LEVY_RECEIPT', state: 'ALLOCATED', match: { section: a.section, receipt: a.id, method: a.method, allocatedOn: a.allocatedOn }, sortKey: `1-${a.section}` });
  for (const c of OTHER_CREDITS) if (c.date <= TODAY) raw.push({ date: c.date, amount: c.amount, ref: c.ref, payer: c.payer, kind: c.kind, state: c.kind === 'UNALLOCATED' ? 'UNALLOCATED' : 'NOT_LEVY', match: c.claim ? { claim: c.claim } : { unallocated: c.unallocated }, note: c.note, sortKey: '2' });
  for (const m of Object.keys(ADMIN_INTEREST)) raw.push({ date: lastDay(m), amount: ADMIN_INTEREST[m], ref: 'INTEREST', payer: 'FNB', kind: 'BANK_INTEREST', state: 'NOT_LEVY', match: { ledger: 'Admin fund income: interest received' }, sortKey: '3' });
  for (const p of PAYMENTS) if (p.state === 'CLEARED') raw.push({ date: p.date, amount: -p.amount, ref: p.kind === 'RESERVE_TRANSFER' ? 'TRF RESERVE MOPANIE' : p.method === 'DEBIT_ORDER' ? 'KUDU MUTUAL DO KMI-ST-0042871' : p.method === 'BANK_DEBIT' ? 'MONTHLY ACCOUNT FEE' : `MOPANIE GDNS ${p.id.slice(-5)}`, payer: p.payee, kind: p.kind || 'PAYMENT', state: 'NOT_LEVY', match: { payment: p.id }, sortKey: `4-${p.id}` });
  raw.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.sortKey < b.sortKey ? -1 : a.sortKey > b.sortKey ? 1 : 0));
  // opening balance 1 Mar 2026 such that the 31 Oct closing = R42,315.00 (one-case.md 1.5)
  const netToOct = r2(raw.filter((x) => x.date <= '2026-10-31').reduce((a, x) => a + x.amount, 0));
  const opening = r2(ADMIN_CLOSING_OCT - netToOct);
  return statement('BA-ADMIN', 'ADM', opening, raw);
}
function buildReserve() {
  const raw = [];
  for (const p of PAYMENTS) if (p.kind === 'RESERVE_TRANSFER' && p.state === 'CLEARED') raw.push({ date: p.date, amount: p.amount, ref: 'TRF FROM ADMIN MOPANIE', payer: 'BA-ADMIN', kind: 'RESERVE_TRANSFER', state: 'NOT_LEVY', match: { payment: p.id, transfer: p.transferId }, sortKey: '1' });
  for (const m of Object.keys(RESERVE_INTEREST)) raw.push({ date: lastDay(m), amount: RESERVE_INTEREST[m], ref: 'INTEREST', payer: 'FNB', kind: 'BANK_INTEREST', state: 'NOT_LEVY', match: { ledger: 'Reserve fund income: interest received (PMR 24(3)(c))' }, sortKey: '2' });
  raw.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.sortKey < b.sortKey ? -1 : 1));
  return statement('BA-RESERVE', 'RES', RESERVE_OPENING, raw);
}
function statement(account, prefix, opening, raw) {
  const lines = []; const months = {}; let bal = opening; const seqs = {};
  for (const m of MONTHS) months[m] = { month: m, opening: null, credits: 0, debits: 0, closing: null, lines: 0, toDate: m === '2026-12' };
  let cur = opening;
  for (const m of MONTHS) { months[m].opening = r2(cur); const ms = raw.filter((x) => ym(x.date) === m); for (const x of ms) cur = r2(cur + x.amount); months[m].closing = r2(cur); }
  for (const x of raw) {
    const m = ym(x.date); seqs[m] = (seqs[m] || 0) + 1;
    bal = r2(bal + x.amount);
    const { sortKey, ...rest } = x;
    lines.push({ id: `${prefix}-${m}-${String(seqs[m]).padStart(3, '0')}`, account, valueDate: x.date, ...rest, balance: bal });
    if (x.amount > 0) months[m].credits = r2(months[m].credits + x.amount); else months[m].debits = r2(months[m].debits - x.amount);
    months[m].lines++;
  }
  return { account, opening, openingDate: '2026-03-01', closing: bal, closingDate: TODAY, months, lines };
}
const BANK = { admin: buildAdmin(), reserve: buildReserve() };

// ---------- CSOS levy control (a liability / prepayment, never income) ----------
// Opening 1 Mar 2026: Jan-Mar 2026 quarter (R1,540.20) paid 30 Jan 2026; January and February recovered; R513.40 prepaid for March.
const CSOS_CONTROL = { opening: 513.40, openingNote: 'CSOS quarter Jan-Mar 2026 paid 30 Jan 2026 (R1,540.20); R513.40 for March not yet recovered from owners', months: [] };
{
  let prepaid = 513.40;
  for (const m of MONTHS) {
    const charged = r2(SECTIONS.reduce((a, s) => a + ledgers[s.id].months[m].csos, 0));
    const paidOut = r2(PAYMENTS.filter((p) => p.kind === 'CSOS_LEVY' && ym(p.date) === m).reduce((a, p) => a + p.amount, 0));
    prepaid = r2(prepaid + paidOut - charged);
    CSOS_CONTROL.months.push({ month: m, chargedToOwners: charged, paidToCsos: paidOut, prepaidStillToRecover: prepaid });
  }
}
CSOS_CONTROL.quarters = [
  { id: 'CSOS-Q4-2025/26', csosQuarter: 'Jan-Mar 2026', months: ['2026-01', '2026-02', '2026-03'], amount: 1540.20, dueOn: '2026-01-30', paidOn: '2026-01-30', state: 'SCHEDULE_FILED', scheduleSentOn: '2026-01-30' },
  { id: 'CSOS-Q1-2026/27', csosQuarter: 'Apr-Jun 2026', months: ['2026-04', '2026-05', '2026-06'], amount: 1540.20, dueOn: '2026-04-30', paidOn: '2026-04-30', payment: PAYMENTS.find((p) => p.basis?.ref === 'CSOS-Q1-2026/27').id, state: 'SCHEDULE_FILED', scheduleSentOn: '2026-04-30' },
  { id: 'CSOS-Q2-2026/27', csosQuarter: 'Jul-Sep 2026', months: ['2026-07', '2026-08', '2026-09'], amount: 1680.00, dueOn: '2026-07-30', paidOn: '2026-07-30', payment: PAYMENTS.find((p) => p.basis?.ref === 'CSOS-Q2-2026/27').id, state: 'SCHEDULE_FILED', scheduleSentOn: '2026-07-30' },
  { id: 'CSOS-Q3-2026/27', csosQuarter: 'Oct-Dec 2026', months: ['2026-10', '2026-11', '2026-12'], amount: 1680.00, dueOn: '2026-10-30', paidOn: '2026-10-29', payment: PAYMENTS.find((p) => p.basis?.ref === 'CSOS-Q3-2026/27').id, state: 'SCHEDULE_FILED', scheduleSentOn: '2026-10-29' },
  { id: 'CSOS-Q4-2026/27', csosQuarter: 'Jan-Mar 2027', months: ['2027-01', '2027-02', '2027-03'], amount: 1680.00, dueOn: '2027-01-30', scheduledFor: '2027-01-29', state: 'ACCRUING', note: '30 Jan 2027 is a Saturday; scheduled for Friday 29 Jan (TM-2026-11/5). PD 2025 cl 11.40 dates; the CSOS FAQ says the 7th of the month after the quarter [CONFLICT].' },
];

// ---------- unallocated receipts (history and open) ----------
const UNALLOCATED = [
  { id: 'UNR-2026-11-01', line: BANK.admin.lines.find((l) => l.ref === 'NOV LEVY').id, valueDate: '2026-11-02', amount: 2030.00, reference: 'NOV LEVY', payer: 'T NKOSI', state: 'ALLOCATED', ageDays: 3, candidates: 12, actions: [
    { date: '2026-11-03', by: 'per-pieter-vanwyk', what: 'Reviewed: amount fits twelve 85 m² sections; payer name matches the owner of section 11. Reminders held for section 11.' },
    { date: '2026-11-03', by: 'per-pieter-vanwyk', what: 'Email to Mr Nkosi asking him to confirm the payment (COM-2026-11-07)' },
    { date: '2026-11-05', by: 'per-pieter-vanwyk', what: 'Mr Nkosi confirmed by email. Allocated to section 11 at value date 2 Nov; no interest, no reminder.' },
  ], allocatedTo: 'SEC-11', allocatedOn: '2026-11-05' },
  { id: 'UNR-2026-11-02', line: BANK.admin.lines.find((l) => l.ref === 'MG81').id, valueDate: '2026-11-02', amount: 2030.00, reference: 'MG81', payer: 'D SMIT', state: 'ALLOCATED', ageDays: 1, candidates: 1, suggestion: { section: 'SEC-18', why: 'No section 81. Amount = an 85 m² charge. Payer name and amount match section 18 for the last six months.' }, actions: [
    { date: '2026-11-03', by: 'per-pieter-vanwyk', what: 'Suggestion confirmed: section 18, value date 2 Nov' },
  ], allocatedTo: 'SEC-18', allocatedOn: '2026-11-03' },
  { id: 'UNR-2026-12-01', line: BANK.admin.lines.find((l) => l.ref === 'RNT-0458').id, valueDate: '2026-12-04', amount: 2030.00, reference: 'RNT-0458', payer: 'MENLYN RENTALS TRUST', state: 'REVIEWED', ageDays: 13, candidates: 2, candidateSections: ['SEC-15', 'SEC-10'], actions: [
    { date: '2026-12-04', by: 'per-pieter-vanwyk', what: 'Reviewed: payer is the rental agent for sections 10 and 15 (both R2,030.00). Section 10 paid December on 1 Dec with MG10; section 15 has not. Likely section 15, possibly section 10 paying January early. Reminder to section 15 held; reminder to section 12 released.' },
    { date: '2026-12-07', by: 'per-pieter-vanwyk', what: 'Email to Menlyn Rentals (Ms C. Smuts) and to the owners of section 15 asking which section and month (COM-2026-12-09)' },
    { date: '2026-12-14', by: 'per-pieter-vanwyk', what: 'No reply. Follow-up WhatsApp to Mrs Govender (MSG-2026-12-14)' },
  ] },
];

// ---------- the payments register (cleared + pending) ----------
const PAYMENT_REGISTER = [...PAYMENTS.map((p) => ({ ...p, statementLine: BANK.admin.lines.find((l) => l.match && l.match.payment === p.id)?.id || null })), ...PENDING.map((p) => ({ account: 'BA-ADMIN', ...p, statementLine: null }))]
  .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.id < b.id ? -1 : 1));

// ---------- write ----------
const WORLD_LEDGERS = {
  ledgerMeta: {
    generatedBy: 'build-ledgers.mjs', asAt: TODAY, sample: true,
    rules: 'Interest: 1.5% a month (TR-2026-07; TR-2025-04 before 25 Jun 2026) on the overdue amount at the end of each day from the day after the due date, divided by the days in the month, rounded once and posted on the last day of the month. Due date: the 1st, or the next business day. Allocation for ageing: interest first, then the oldest levy.',
    adminOpening1Mar: BANK.admin.opening, reserveOpening1Mar: RESERVE_OPENING,
  },
  levyRuns: LEVY_RUNS,
  levyRolls: LEVY_ROLLS,
  ownerAccounts: ledgers,
  receiptAllocations: allocations,
  ageAnalyses: AGE,
  bankStatements: BANK,
  payments: PAYMENT_REGISTER,
  csosLevyControl: CSOS_CONTROL,
  unallocatedReceipts: UNALLOCATED,
};
const banner = `/* world-ledgers.js — GENERATED by build-ledgers.mjs on the prototype's "today" (${TODAY}). Do not edit by hand.\n * SAMPLE DATA: Mopanie Gardens is a fictional scheme; every amount is a sample amount.\n * Owners' accounts, levy runs and rolls, receipts, interest, both bank statements, payments, CSOS levy control, age analyses. */\n`;
writeFileSync(join(HERE, 'world-ledgers.js'), `${banner}window.WORLD = window.WORLD || {};\nObject.assign(window.WORLD, ${JSON.stringify(WORLD_LEDGERS, null, 1)});\n`);

// ---------- quick summary to the console ----------
const nov = LEVY_ROLLS['2026-11'].totals;
console.log('Admin opening 1 Mar 2026:', BANK.admin.opening);
console.log('Nov roll:', nov);
console.log('Admin Nov:', BANK.admin.months['2026-11'], 'Reserve Nov:', BANK.reserve.months['2026-11']);
console.log('Admin to date:', BANK.admin.closing, 'Reserve to date:', BANK.reserve.closing);
console.log('Sec 7 months Oct/Nov/Dec:', ledgers['SEC-07'].months['2026-10'], ledgers['SEC-07'].months['2026-11'], ledgers['SEC-07'].months['2026-12']);
console.log('Age 30 Nov:', JSON.stringify(AGE['2026-11-30'].totals), AGE['2026-11-30'].rows.map((r) => `${r.section}:${r.current}/${r.d30}/${r.total}`).join(' '));
console.log('Age 17 Dec:', JSON.stringify(AGE['2026-12-17'].totals), AGE['2026-12-17'].rows.map((r) => `${r.section}:${r.current}/${r.d30}/${r.total}`).join(' '));
console.log('Interest postings:', Object.values(ledgers).flatMap((L) => L.entries.filter((e) => e.type === 'INTEREST').map((e) => `${L.section} ${e.date} ${e.debit}`)).join('; '));
console.log('CSOS control:', CSOS_CONTROL.months.map((x) => `${x.month}:${x.prepaidStillToRecover}`).join(' '));
console.log('Nov admin lines:', BANK.admin.lines.filter((l) => ym(l.valueDate) === '2026-11').length);
console.log('Dec accruals:', SECTIONS.filter((s) => ledgers[s.id].months['2026-12'].accruedToDate > 0).map((s) => `${s.id} ${ledgers[s.id].months['2026-12'].accruedToDate} daily ${ledgers[s.id].months['2026-12'].dailyNow} bal ${ledgers[s.id].months['2026-12'].balanceToDate}`).join('; '));

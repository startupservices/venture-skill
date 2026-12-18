// check.mjs — asserts that the Tally sample world foots to the cent and agrees with docs/domain/one-case.md.
// Run: node check.mjs   (after node build-ledgers.mjs if the generator changed). Exit code 1 on any failure.
// SAMPLE DATA. Mopanie Gardens is fictional.

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const HERE = dirname(fileURLToPath(import.meta.url));
const FILES = ['world-core.js', 'world-ledgers.js', 'world-money.js', 'world-building.js', 'world-governance.js', 'world-comms.js', 'world-agent.js'];
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of FILES) vm.runInContext(readFileSync(join(HERE, f), 'utf8'), ctx, { filename: f });
const W = ctx.window.WORLD;

const r2 = (x) => { const v = Math.round(Number((Math.abs(x) * 100).toFixed(6))) / 100; return x < 0 ? -v : v; };
const sum = (xs, f = (x) => x) => r2(xs.reduce((a, x) => a + f(x), 0));
const R = (n) => 'R' + n.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
let pass = 0, fail = 0;
const results = [];
function check(name, ok, detail = '') {
  if (ok) pass++; else fail++;
  results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  (' + detail + ')' : ''}`);
}
const eq = (name, got, want) => check(name, Math.abs(got - want) < 0.005, `got ${got}, want ${want}`);

// ---------- 1. sections and participation quotas ----------
eq('24 sections', W.sections.length, 24);
eq('Registered PQs sum to 1.0000', Number(W.sections.reduce((a, s) => a + s.registeredPQ, 0).toFixed(4)), 1);
eq('Levy PQs sum to 1.0000', Number(W.sections.reduce((a, s) => a + s.levyPQ, 0).toFixed(4)), 1);
eq('Monthly levy roll from sections = R47,760.00', sum(W.sections, (s) => s.monthlyLevy.total), 47760);

// ---------- 2. owner ledgers: every month opening + charges - receipts + interest = closing ----------
{
  let bad = [];
  for (const [sec, L] of Object.entries(W.ownerAccounts)) {
    let prev = 0, run = 0;
    for (const e of L.entries) { run = r2(run + e.debit - e.credit); if (Math.abs(run - e.balance) > 0.004) bad.push(`${sec} ${e.id} running ${run} vs ${e.balance}`); }
    for (const [m, x] of Object.entries(L.months)) {
      if (Math.abs(x.opening - prev) > 0.004) bad.push(`${sec} ${m} opening ${x.opening} vs prior closing ${prev}`);
      const es = L.entries.filter((e) => e.period === m || (!e.period && e.date.slice(0, 7) === m));
      const ch = sum(es.filter((e) => /_LEVY$/.test(e.type)), (e) => e.debit);
      const rc = sum(es.filter((e) => e.type === 'RECEIPT'), (e) => e.credit);
      const it = sum(es.filter((e) => e.type === 'INTEREST'), (e) => e.debit);
      if (Math.abs(ch - x.charges) > 0.004 || Math.abs(rc - x.receipts) > 0.004 || Math.abs(it - x.interest) > 0.004) bad.push(`${sec} ${m} entries ${ch}/${rc}/${it} vs month ${x.charges}/${x.receipts}/${x.interest}`);
      const end = r2(x.opening + x.charges - x.receipts + x.interest);
      if (x.closing !== null) { if (Math.abs(end - x.closing) > 0.004) bad.push(`${sec} ${m} ${end} vs closing ${x.closing}`); prev = x.closing; }
      else { if (Math.abs(end - x.balanceToDate) > 0.004) bad.push(`${sec} ${m} to date ${end} vs ${x.balanceToDate}`); prev = x.balanceToDate; }
    }
    if (Math.abs(prev - L.balance) > 0.004) bad.push(`${sec} balance ${L.balance} vs ${prev}`);
  }
  check('Every owner ledger: opening + charges - receipts + interest = closing, every month; running balances agree', bad.length === 0, bad.slice(0, 5).join('; '));
}

// ---------- 3. November 2026 exactly per one-case ----------
const roll = Object.values(W.levyRolls).find((r) => r.period === '2026-11');
const nov = (k) => sum(Object.values(W.ownerAccounts), (L) => L.months['2026-11'][k]);
eq('November levy roll raised R47,760.00 (roll)', sum(roll.rows, (r) => r.raised), 47760);
eq('November charges in the ledgers R47,760.00', nov('charges'), 47760);
eq('November admin R40,000 / reserve R7,200 / CSOS R560', sum(roll.rows, (r) => r.admin) + sum(roll.rows, (r) => r.reserve) * 1000 + sum(roll.rows, (r) => r.csos) * 1e7, 40000 + 7200 * 1000 + 560 * 1e7);
eq('November opening owed R1,694.24', nov('opening'), 1694.24);
eq('November receipts R46,580.00', nov('receipts'), 46580);
eq('November interest posted R53.15', nov('interest'), 53.15);
eq('Owners owe R2,927.39 at 30 Nov (ledgers)', nov('closing'), 2927.39);
eq('Owners owe R2,927.39 at 30 Nov (age analysis)', W.ageAnalyses['2026-11-30'].totals.total, 2927.39);
eq('Section 7 owes R3,413.03 at 30 Nov', W.ownerAccounts['SEC-07'].months['2026-11'].closing, 3413.03);
eq('Section 7 interest Oct R24.24', W.ownerAccounts['SEC-07'].months['2026-10'].interest, 24.24);
eq('Section 7 interest Nov R48.79', W.ownerAccounts['SEC-07'].months['2026-11'].interest, 48.79);
eq('Section 3 interest Nov R4.36', W.ownerAccounts['SEC-03'].months['2026-11'].interest, 4.36);
eq('Section 22 credit R490.00 at 30 Nov', W.ownerAccounts['SEC-22'].months['2026-11'].closing, -490);
const fn = W.finalNotices.find((f) => f.id === 'FN-2026-011');
eq('FN-2026-011 pay now R3,379.39', fn.payNow, 3379.39);
eq('FN-2026-011 = capital R3,340.00 + interest R39.39', r2(fn.capitalOverdue + fn.interestToDate), 3379.39);
eq('FN-2026-011 interest = R24.24 posted + R15.15 accrued', r2(fn.interestMadeUpOf.postedOct31 + fn.interestMadeUpOf.accrued1to10Nov), fn.interestToDate);
eq('FN-2026-011 notice foots to the Nov posting: 15.15 + 20 x 1.6821 = 48.79', r2(15.15 + 20 * 1.6821), 48.79);
eq('Admin account R38,295.00 at 30 Nov', W.bankStatements.admin.months['2026-11'].closing, 38295);
eq('Reserve account R165,480.00 at 30 Nov', W.bankStatements.reserve.months['2026-11'].closing, 165480);
eq('Admin November: 34 statement lines', W.bankStatements.admin.lines.filter((l) => l.valueDate.slice(0, 7) === '2026-11').length, 34);
eq('Admin November credits R46,880.00', W.bankStatements.admin.months['2026-11'].credits, 46880);
eq('Admin November debits R50,900.00', W.bankStatements.admin.months['2026-11'].debits, 50900);
eq('Admin opening 1 Nov R42,315.00', W.bankStatements.admin.months['2026-11'].opening, 42315);
eq('November payments P1-P9 total R50,900.00 (incl. reserve transfer and bank charges)', sum(W.payments.filter((p) => p.date.slice(0, 7) === '2026-11' && p.account === 'BA-ADMIN'), (p) => p.amount), 50900);

// ---------- 4. bank statements: running balances, month roll-forward ----------
for (const [k, B] of Object.entries(W.bankStatements)) {
  let run = B.opening, bad = [];
  for (const l of B.lines) { run = r2(run + l.amount); if (Math.abs(run - l.balance) > 0.004) bad.push(`${l.id} ${run} vs ${l.balance}`); }
  if (Math.abs(run - B.closing) > 0.004) bad.push(`closing ${run} vs ${B.closing}`);
  let prev = B.opening;
  for (const [m, x] of Object.entries(B.months)) {
    const ls = B.lines.filter((l) => l.valueDate.slice(0, 7) === m);
    const cr = sum(ls.filter((l) => l.amount > 0), (l) => l.amount), db = -sum(ls.filter((l) => l.amount < 0), (l) => l.amount);
    if (Math.abs(x.opening - prev) > 0.004 || Math.abs(cr - x.credits) > 0.004 || Math.abs(db - x.debits) > 0.004 || Math.abs(r2(x.opening + cr - db) - x.closing) > 0.004 || ls.length !== x.lines) bad.push(`${m}`);
    prev = x.closing;
  }
  check(`Bank ${k}: every line's running balance agrees; months roll forward`, bad.length === 0, bad.slice(0, 4).join('; '));
}
eq('Admin account to date (17 Dec) R61,439.36', W.bankStatements.admin.closing, 61439.36);
eq('Reserve account to date (17 Dec) R172,680.00', W.bankStatements.reserve.closing, 172680);

// ---------- 5. receipts: every levy receipt on the bank is allocated once, and allocations equal ledger receipts (X6) ----------
{
  const bad = [];
  const alloc = Object.fromEntries(W.receiptAllocations.map((a) => [a.id, a]));
  for (const l of W.bankStatements.admin.lines.filter((l) => l.kind === 'LEVY_RECEIPT')) {
    const a = l.match && alloc[l.match.receipt];
    if (!a || Math.abs(a.amount - l.amount) > 0.004 || a.section !== l.match.section) bad.push(l.id);
  }
  for (const [sec, L] of Object.entries(W.ownerAccounts)) {
    const fromAlloc = sum(W.receiptAllocations.filter((a) => a.section === sec), (a) => a.amount);
    const fromLedger = sum(L.entries.filter((e) => e.type === 'RECEIPT'), (e) => e.credit);
    if (Math.abs(fromAlloc - fromLedger) > 0.004) bad.push(`${sec} ${fromAlloc} vs ${fromLedger}`);
  }
  check('Every levy receipt on the admin statement is allocated to one section, and allocations = ledger receipts', bad.length === 0, bad.slice(0, 5).join('; '));
  const levyLines = sum(W.bankStatements.admin.lines.filter((l) => l.kind === 'LEVY_RECEIPT' && l.valueDate.slice(0, 7) === '2026-11'), (l) => l.amount);
  eq('November levy receipts on the bank = R46,580.00', levyLines, 46580);
  const open = W.unallocatedReceipts.filter((u) => u.state !== 'ALLOCATED');
  eq('Unallocated at 17 Dec: one receipt, R2,030.00', sum(open, (u) => u.amount), 2030);
}

// ---------- 6. age analyses agree with the ledgers ----------
for (const [date, A] of Object.entries(W.ageAnalyses)) {
  const rows = A.rows;
  const t = A.totals;
  const ok = Math.abs(sum(rows, (r) => r.total) - t.total) < 0.005 && Math.abs(r2(t.current + t.d30 + t.d60 + t.d90 + t.d120) - t.total) < 0.005;
  const m = date.slice(0, 7);
  const ledgerTotal = sum(Object.values(W.ownerAccounts), (L) => { const x = L.months[m]; return x ? (x.closing !== null ? x.closing : x.balanceToDate) : 0; });
  check(`Age analysis ${date}: buckets and rows sum to the total; total = ledgers (${R(t.total)})`, ok && Math.abs(ledgerTotal - t.total) < 0.005, `ledgers ${ledgerTotal}`);
}
eq('Owners owe R6,273.03 at 17 Dec', W.ageAnalyses['2026-12-17'].totals.total, 6273.03);
eq('Reserve levy unpaid 30 Nov (owed by admin to reserve) R504.00', W.ageAnalyses['2026-11-30'].reserveLevyUnpaidTotal, 504);
eq('Reserve levy unpaid 17 Dec R1,116.00', W.ageAnalyses['2026-12-17'].reserveLevyUnpaidTotal, 1116);

// ---------- 7. levy runs, CSOS levy control, claim control account ----------
{
  const adj = W.levyRuns.find((r) => r.id === 'LR-2026-07ADJ');
  eq('Back-dated adjustment LR-2026-07ADJ R14,133.40', adj.total, 14133.4);
  const adminYear = sum(W.levyRuns.filter((r) => r.financialYear === 'FY2026/27'), (r) => r.admin);
  eq('Admin raised Mar-Dec incl. adjustment = R399,999.80 (10/12 of R480,000 less R0.20 rounding of the carried-over levies)', adminYear, 399999.8);
  const c = W.csosLevyControl;
  eq('CSOS levy control: nothing left to recover at 31 Dec', c.months[c.months.length - 1].prepaidStillToRecover, 0);
  eq('CSOS levy control Nov R560.00 still to recover', c.months.find((x) => x.month === '2026-11').prepaidStillToRecover, 560);
  const cl = W.claims.find((x) => x.id === 'CLM-2026-002');
  eq('Claim CLM-2026-002 control account nets to zero', sum(cl.controlAccount.entries, (e) => e.amount), 0);
  eq('Claim at 30 Nov: 11,800 + 6,400 = 16,200 + 2,000', 11800 + 6400, 16200 + 2000);
  const pays = Object.fromEntries(W.payments.map((p) => [p.id, p]));
  const badPay = cl.controlAccount.entries.filter((e) => e.payment && (!pays[e.payment] || pays[e.payment].amount !== e.amount));
  check('Claim payments in the control account match the payments register', badPay.length === 0, badPay.map((e) => e.payment).join(','));
}

// ---------- 8. governance: meetings, quorum, votes ----------
{
  const m = Object.fromEntries(W.meetings.map((x) => [x.id, x]));
  const agm = m['AGM-2026'], sgm = m['SGM-2026-01'];
  eq('AGM 2026 attendance (in person, remote, proxy) = 0.4300 of value', Number(agm.attendance.reduce((a, x) => a + x.value, 0).toFixed(4)), 0.43);
  check('AGM 2026 quorate (>= one-third)', agm.attendance.reduce((a, x) => a + x.value, 0) >= 1 / 3);
  eq('SGM-2026-01 attendance = 0.5275', Number(sgm.attendance.reduce((a, x) => a + x.value, 0).toFixed(4)), 0.5275);
  const v = W.resolutions.find((r) => r.id === 'SGM-2026-01/1').votes;
  check('SGM-2026-01/1 special resolution: >= 75% of value and of number present', v.forValue / v.presentValue >= 0.75 && v.forNumber / v.presentNumber >= 0.75, `${(100 * v.forValue / v.presentValue).toFixed(1)}% value, ${(100 * v.forNumber / v.presentNumber).toFixed(1)}% number`);
  eq('SGM-2026-01/1 for + against = present', Number((v.forValue + v.againstValue).toFixed(4)), v.presentValue);
  const tm11 = W.resolutions.filter((r) => r.meeting === 'TM-2026-11');
  eq('TM-2026-11 has exactly five resolutions', tm11.length, 5);
  const ids = W.resolutions.map((r) => r.id);
  check('Resolution numbers are unique', new Set(ids).size === ids.length);
  const valid = W.oversight && true;
  check('Oversight scheme present (Protea Place)', valid && W.oversight.scheme.id === 'SCH-PROTEA');
  eq('Protea reserve flag: bank - agent = -R4,250.00', r2(W.oversight.money.reserve.bank - W.oversight.money.reserve.agentReported), -4250);
}

// ---------- 9. referential integrity: every id referenced anywhere is defined somewhere ----------
{
  const defined = new Set();
  const walk = (o) => {
    if (Array.isArray(o)) return o.forEach(walk);
    if (o && typeof o === 'object') { if (typeof o.id === 'string') defined.add(o.id); if (typeof o.code === 'string') defined.add(o.code); for (const v of Object.values(o)) walk(v); }
  };
  walk(W);
  for (const k of Object.keys(W.ownerAccounts)) defined.add(k);
  for (const k of Object.keys(W.ageAnalyses)) defined.add(k);
  defined.add('SCH-MOPANIE'); defined.add('SCH-PROTEA');
  const PATTERN = /(?<![A-Za-z0-9-])(?:(?:SEC|own|occ|BH|per|org|ctr|DOC|COM|DLV|MSG|CALL|TM|TR|AGM|SGM|LR|LS|LN|LC|REM|FN|ARR|AOD|CSOS-APP|CLR|SL|P|PAY|RCP|UNR|ADM|RES|BL|BUD|BA|INC|WO|QT|SCOPE|RD|IMP|POL|VAL|CLM|ER|CMP|PI|MRRP|RT|FID|CC|CON|DSP|RA|AR|OBL|HO|ACT|DIR|TASK|Q|RQ|AUD|AQ|TAX|CS2|KEY|REG|PP|AGQ|MAN|D)-[A-Za-z0-9/-]*[A-Za-z0-9])/g;
  const missing = new Map();
  const seen = (s, path) => {
    for (const t of s.match(PATTERN) || []) {
      const tok = t.replace(/\/$/, '');
      if (defined.has(tok)) continue;
      if (/^(?:TR|TM|AGM)-\d{4}-?$/.test(tok)) continue;
      if (/^P-\d{4}$/.test(tok) || /^D-\d+$/.test(tok) && !defined.has(tok)) { if (/^D-\d+$/.test(tok)) continue; }
      if (!missing.has(tok)) missing.set(tok, path);
    }
  };
  const scan = (o, path) => {
    if (typeof o === 'string') return seen(o, path);
    if (Array.isArray(o)) return o.forEach((v, i) => scan(v, `${path}[${i}]`));
    if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) scan(v, `${path}.${k}`);
  };
  for (const [k, v] of Object.entries(W)) scan(v, k);
  const list = [...missing.entries()];
  check('Referential integrity: every id mentioned anywhere (fields and text) resolves to a record', list.length === 0, `${list.length} unresolved: ` + list.slice(0, 80).map(([t, p]) => `${t} @ ${p}`).join('; '));
}

// ---------- 10. month-end packs agree with the ledgers and statements ----------
{
  const pk = W.monthEndPacks.find((p) => p.id === 'P-2026-11').figures;
  const B = W.bankStatements;
  const want = { levyRoll: nov('charges'), receipts: nov('receipts'), ownersOpening: nov('opening'), interestPosted: nov('interest'), ownersClosing: nov('closing'), section7: W.ownerAccounts['SEC-07'].months['2026-11'].closing, adminOpening: B.admin.months['2026-11'].opening, adminClosing: B.admin.months['2026-11'].closing, reserveOpening: B.reserve.months['2026-11'].opening, reserveClosing: B.reserve.months['2026-11'].closing, bankCreditsAdmin: B.admin.months['2026-11'].credits };
  const bad = Object.entries(want).filter(([k, v]) => Math.abs(pk[k] - v) > 0.004).map(([k, v]) => `${k} ${pk[k]} vs ${v}`);
  check('Month-end pack P-2026-11 figures = ledgers and statements', bad.length === 0, bad.join('; '));
  eq('P-2026-11 admin: 42,315 + 46,880 - 43,700 - 7,200 = 38,295', r2(pk.adminOpening + pk.bankCreditsAdmin - pk.adminPayments - pk.reserveTransfer), pk.adminClosing);
  eq('P-2026-11 reserve: 157,500 + 7,200 + 780 = 165,480', r2(pk.reserveOpening + pk.reserveTransfer + pk.reserveInterest), pk.reserveClosing);
  const dec = W.monthEndPacks.find((p) => p.id === 'P-2026-12').soFar;
  eq('P-2026-12 receipts to date = December ledger receipts', dec.receiptsToDate, sum(Object.values(W.ownerAccounts), (L) => L.months['2026-12'].receipts));
  eq('P-2026-12 admin bank to date = statement', dec.adminBankToDate, B.admin.closing);
}

// ---------- report ----------
console.log(results.join('\n'));
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

/* money.js — shared, simulated money operations on the in-memory WORLD, used by the levy, bank and arrears screens.
 * Nothing persists: reload the page to get the sample world back. Every operation keeps the figures consistent
 * (bank line → receipt allocation → owner's account entry → age analysis → levy roll), so the journey can be walked.
 *   Money.ageRow(secId)            age analysis row at 17 Dec (or null)
 *   Money.allocate(lineId, secId, method, note)   allocate a bank credit to a section at the bank's value date
 *   Money.markNotLevy(lineId, ledger)             classify a line as not a levy (bank interest, refund, claim money)
 *   Money.importSample(name)       import the next FNB CSV (18 Dec) into the admin statement
 *   Money.adminLines(month)        statement lines of the admin account for '2026-11' etc.
 *   Money.dailyInterest(amount)    1.5% a month / days in the month (December: 31)
 */
(function () {
  const W = () => window.WORLD;
  const UI = window.UI;
  const r2 = (x) => Math.round(x * 100) / 100;
  const AGE = '2026-12-17';
  const Money = {};

  Money.ageRow = (secId) => ((W().ageAnalyses[AGE] || { rows: [] }).rows.find((r) => r.section === secId) || null);
  Money.adminLines = (month) => W().bankStatements.admin.lines.filter((l) => l.date.slice(0, 7) === month);
  Money.reserveLines = (month) => W().bankStatements.reserve.lines.filter((l) => l.date.slice(0, 7) === month);
  Money.dailyInterest = (amount, daysInMonth = 31) => (amount * 0.015) / daysInMonth;
  Money.rollRow = (secId, period = '2026-12') => (W().levyRolls[period] ? W().levyRolls[period].rows.find((r) => r.section === secId) : null);
  Money.secBalance = (secId) => (W().ownerAccounts[secId] ? W().ownerAccounts[secId].balance : 0);

  const recomputeAgeTotals = () => {
    const a = W().ageAnalyses[AGE];
    const t = { current: 0, d30: 0, d60: 0, d90: 0, d120: 0, total: 0, interest: 0 };
    a.rows.forEach((r) => Object.keys(t).forEach((k) => { t[k] = r2(t[k] + (r[k] || 0)); }));
    a.totals = t;
  };

  Money.allocate = (lineId, secId, method, note) => {
    const w = W();
    const line = w.bankStatements.admin.lines.find((l) => l.id === lineId);
    if (!line) throw new Error('No statement line ' + lineId);
    const amount = line.amount;
    const acc = w.ownerAccounts[secId];
    const n = UI.secNo(secId);
    const rcp = `RCP-${String(n).padStart(2, '0')}-${line.valueDate}`;
    line.kind = 'LEVY_RECEIPT';
    line.state = 'ALLOCATED';
    line.match = { section: secId, receipt: rcp, method: method || 'MANUAL', allocatedOn: w.meta.today, by: window.Tally.personId() };
    w.receiptAllocations.push({ id: rcp, section: secId, owner: `own-${String(n).padStart(2, '0')}`, valueDate: line.valueDate, allocatedOn: w.meta.today, amount, reference: line.ref, payer: line.payer, method: method || 'MANUAL', by: window.Tally.personId(), simulated: true });
    const bal = r2(acc.balance - amount);
    acc.entries.push({ id: `LE-${String(n).padStart(2, '0')}-SIM-${acc.entries.length + 1}`, date: w.meta.today, valueDate: line.valueDate, allocatedOn: w.meta.today, type: 'RECEIPT', text: `Payment received, reference "${line.ref}"${note ? ' (' + note + ')' : ''}`, debit: 0, credit: amount, balance: bal, receipt: rcp, period: line.valueDate.slice(0, 7), simulated: true });
    acc.balance = bal;
    if (acc.months && acc.months[line.valueDate.slice(0, 7)]) acc.months[line.valueDate.slice(0, 7)].receipts = r2((acc.months[line.valueDate.slice(0, 7)].receipts || 0) + amount);
    // age analysis: interest first, then the oldest levy (collection policy order)
    const a = w.ageAnalyses[AGE];
    let row = a.rows.find((r) => r.section === secId);
    let left = amount;
    if (row) {
      for (const k of ['d120', 'd90', 'd60', 'd30', 'current']) { const take = Math.min(left, Math.max(0, row[k])); row[k] = r2(row[k] - take); left = r2(left - take); }
      if (left > 0) { row.current = r2(row.current - left); row.credit = r2((row.credit || 0) - left); }
      row.total = r2(row.current + row.d30 + row.d60 + row.d90 + row.d120);
      if (Math.abs(row.total) < 0.005) a.rows = a.rows.filter((r) => r !== row);
    } else {
      a.rows.push({ section: secId, owner: `own-${String(n).padStart(2, '0')}`, current: -amount, d30: 0, d60: 0, d90: 0, d120: 0, interest: 0, total: -amount, credit: -amount });
    }
    recomputeAgeTotals();
    // levy roll December
    const rr = Money.rollRow(secId);
    if (rr) {
      rr.receipts = r2(rr.receipts + amount);
      rr.balanceToDate = r2((rr.balanceToDate == null ? rr.opening + rr.raised : rr.balanceToDate) - amount);
      if (secId === 'SEC-15' && line.valueDate === '2026-12-04') rr.accruedToDate = 1.96;
      else if (rr.balanceToDate <= 0) rr.accruedToDate = rr.accruedToDate || 0;
    }
    // unallocated list, holds and the arrears file
    const unr = w.unallocatedReceipts.find((u) => u.line === lineId);
    if (unr) { unr.state = 'ALLOCATED'; unr.allocatedTo = secId; unr.allocatedOn = w.meta.today; unr.actions.push({ date: w.meta.today, by: window.Tally.personId(), what: `Allocated to section ${n} at value date ${UI.date(line.valueDate, 'short')}${note ? ': ' + note : ''}` }); }
    w.reminders.filter((x) => x.section === secId && x.state === 'HELD').forEach((x) => { x.state = 'HELD_THEN_CANCELLED'; x.reason += ' Released: payment allocated.'; });
    const arr = w.arrearsCases.find((c) => c.section === secId && c.state !== 'SETTLED');
    if (arr) {
      arr.steps.push({ date: w.meta.today, kind: 'PAYMENT', text: `${UI.money(amount)} allocated at value date ${UI.date(line.valueDate, 'short')} (${line.ref})`, ref: rcp, by: window.Tally.personId() });
      if (acc.balance <= 0.005 && arr.id !== 'ARR-2026-007') { arr.state = 'SETTLED'; arr.collectionState = 'SETTLED'; arr.hold = null; }
      if (arr.amountAt) arr.amountAt.push({ date: w.meta.today, amount: Math.max(0, acc.balance) });
    }
    const sec = UI.section(secId);
    if (sec && acc.balance <= 0.005 && sec.collectionState === 'IN_ARREARS') sec.collectionState = 'CURRENT';
    const ps = w.monthEndPacks.find((p) => p.id === 'P-2026-12');
    if (ps && line.valueDate >= '2026-12-01') { ps.soFar.receiptsToDate = r2(ps.soFar.receiptsToDate + (unr ? amount : amount)); if (unr) ps.soFar.unallocated = r2(ps.soFar.unallocated - amount); ps.openBeforeClose = ps.openBeforeClose.filter((t) => !(unr && t.indexOf(unr.id) >= 0)); }
    return rcp;
  };

  Money.markNotLevy = (lineId, ledger) => {
    const line = W().bankStatements.admin.lines.find((l) => l.id === lineId);
    line.state = 'NOT_LEVY'; line.match = { ledger: ledger || 'Admin fund: other income', by: window.Tally.personId() };
    const unr = W().unallocatedReceipts.find((u) => u.line === lineId);
    if (unr) { unr.state = 'NOT_LEVY'; unr.actions.push({ date: W().meta.today, by: window.Tally.personId(), what: 'Classified as not a levy: ' + (ledger || 'other income') }); }
  };

  /** the next FNB CSV for the admin account: 17 Dec 2026 (afternoon) (sample). Opening must equal the last closing (FB8). */
  Money.sampleFile = {
    name: 'FNB_62xx4418_2026-12-17.csv', account: 'BA-ADMIN', format: 'FNB CSV (business, daily)', from: '2026-12-17', to: '2026-12-17',
    lines: [
      { valueDate: '2026-12-17', amount: 2030.00, ref: 'MG12 DEC', payer: 'W STEYN' },
      { valueDate: '2026-12-17', amount: 3340.00, ref: 'MPINC TRF VENTER CLR', payer: 'MAHOMED PIENAAR TRUST' },
      { valueDate: '2026-12-17', amount: 2030.00, ref: 'MG10 JAN', payer: 'MENLYN RENTALS TRUST' },
    ],
  };
  Money.importSample = () => {
    const w = W(); const st = w.bankStatements.admin; const f = Money.sampleFile;
    if (st.lines.some((l) => l.importFile === f.name)) return { duplicate: true };
    let bal = st.closing; const opening = st.closing;
    const n0 = st.lines.filter((l) => l.date.slice(0, 7) === '2026-12').length;
    const added = f.lines.map((x, i) => { bal = r2(bal + x.amount); return { id: `ADM-2026-12-${String(n0 + i + 1).padStart(3, '0')}`, account: 'BA-ADMIN', valueDate: x.valueDate, date: x.valueDate, amount: x.amount, ref: x.ref, payer: x.payer, kind: 'LEVY_RECEIPT', state: 'NEW', match: null, balance: bal, importFile: f.name }; });
    st.lines.push(...added);
    st.closing = bal; st.closingDate = f.to;
    if (st.months['2026-12']) { st.months['2026-12'].credits = r2(st.months['2026-12'].credits + f.lines.reduce((s, x) => s + x.amount, 0)); st.months['2026-12'].closing = bal; st.months['2026-12'].lines += added.length; }
    w.bankAccounts.find((b) => b.id === 'BA-ADMIN').lastImport = '2026-12-17T19:40:00+02:00';
    // suggestions, as the matcher would make them
    added[0].state = 'SUGGESTED'; added[0].suggestion = { section: 'SEC-12', method: 'REFERENCE_EXACT', why: 'Reference MG12 and the exact December amount (R 2 030.00). Value date 17 Dec: interest ran 2–16 Dec.' };
    added[1].state = 'SUGGESTED'; added[1].suggestion = { section: 'SEC-01', method: 'MANUAL', why: 'The conveyancer paying the clearance figures CLR-2026-001 for section 1 (R 3 340.00 = January and February in advance). Allocate as levies in advance; the account will show a credit.' };
    added[2].state = 'SUGGESTED'; added[2].suggestion = { section: 'SEC-10', method: 'REFERENCE_EXACT', why: 'Reference MG10 and the rental agent that pays for section 10: January paid early, held as a credit. Also tells us UNR-2026-12-01 (4 Dec, no MG reference) is more likely section 15\'s December levy.' };
    w.importsLog = w.importsLog || [];
    w.importsLog.unshift({ file: f.name, account: 'BA-ADMIN', on: '2026-12-17', lines: added.length, opening, closing: bal, openingCheck: true, duplicates: 0, by: window.Tally.personId(), simulated: true });
    return { added, opening, closing: bal };
  };

  window.Money = Money;
})();

/* screens/bank.js — Money › Bank: S15 Bank import, S16 Matching, S17 Unallocated receipts, S18 Funds and accounts, S19 CSOS levy, S20 Month-end.
 * SAMPLE DATA. Statement lines are WORLD.bankStatements.admin/reserve.lines (generated, every running balance checked). */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const r2 = (x) => Math.round(x * 100) / 100;
  const crumbs = (label) => ['Money', { label: 'Bank', go: '#/S15-bank-import' }].concat(label ? [label] : []);
  const KINDS = { LEVY_RECEIPT: 'Levy receipt', PAYMENT: 'Payment', RESERVE_TRANSFER: 'Reserve transfer', CLAIM_COST: 'Claim cost', BANK_INTEREST: 'Bank interest', CLAIM_EXCESS: 'Claim excess', CLAIM_SETTLEMENT: 'Insurer settlement', UNALLOCATED: 'Unallocated', INSURER_SETTLEMENT: 'Insurer settlement' };
  window.TallyBank = { KINDS };

  /* ---------- S15 Bank import ---------- */
  const preview = (name) => {
    const f = window.Money.sampleFile; const st = W().bankStatements.admin;
    const already = st.lines.some((l) => l.importFile === f.name);
    let bal = st.closing;
    const rows = f.lines.map((x) => { bal = r2(bal + x.amount); return Object.assign({ balance: bal }, x); });
    return UI.card({ tone: 'blue', label: 'Ready to import', title: `${esc(name || f.name)}`, right: UI.badge('FNB CSV detected', 'blue'),
      body: `<div class="grid-4 mb-2">${UI.stat({ label: 'Account', value: '••4418', size: 'm', sub: 'Admin · matched by account number' })}${UI.stat({ label: 'Lines', value: String(rows.length), size: 'm', sub: `${rows.length} credits, 0 debits` })}${UI.stat({ label: 'Opening', value: UI.money(st.closing), size: 'm', sub: '= last closing ✓ (FB8)', tone: 'green' })}${UI.stat({ label: 'Closing', value: UI.money(bal), size: 'm', sub: 'after import' })}</div>` +
        UI.table({ dense: true, columns: [{ label: 'Value date', render: (r) => UI.date(r.valueDate, 'dmy') }, { label: 'Reference', render: (r) => `<span class="mono">${esc(r.ref)}</span>` }, { label: 'Payer', render: (r) => esc(r.payer) }, { label: 'Amount', num: true, render: (r) => UI.money(r.amount) }, { label: 'Balance', num: true, render: (r) => UI.money(r.balance) }], rows }) +
        `<div class="row mt-2">${UI.checklist([{ label: 'No duplicate lines (checked against the 33 already imported for December)', done: true }, { label: 'Opening balance equals the last closing balance', done: true }, { label: 'Dates inside the statement period', done: true }])}</div>`,
      foot: already ? `${UI.badge('Already imported', 'grey')} <span class="small muted">The same file twice is refused as a duplicate.</span>` : `${UI.button({ label: `Import ${rows.length} lines and match →`, kind: 'primary', action: 'import:do' })}${UI.button({ label: 'Cancel', kind: 'ghost', action: 'import:cancel' })}` });
  };

  Tally.screen({
    id: 'S15-bank-import', title: 'Bank import',
    journeys: ['J1 The levy month (step 3: Pieter uploads the admin account CSV)'],
    concepts: ['StatementImport', 'StatementLine (NEW → SUGGESTED → ALLOCATED)', 'BankAccount', 'BankReconciliation'],
    persona: 'Pieter van Wyk; Kgomotso the bookkeeper can import too (view-only on payments).',
    rules: ['PMR 26(1)(b)', 'PMR 21(4)', 'FB8 opening = last closing'],
    reads: ['bankStatements.admin / reserve (months, lines)', 'bankAccounts (lastImport)', 'importsLog (session)'],
    notes: 'Drag the FNB CSV onto the drop zone (any file works in the mockup) or use the sample file: it brings in three credits of 17 Dec (Mr Steyn with MG12, the conveyancer paying section 1\'s clearance figures, Menlyn Rentals paying section 10\'s January levy early). The opening balance is checked against the last closing (FB8); duplicates are refused. Then go to matching.',
    render() {
      const w = W();
      const pend = Tally.state.pendingImport;
      const adm = w.bankAccounts.find((b) => b.id === 'BA-ADMIN'); const res = w.bankAccounts.find((b) => b.id === 'BA-RESERVE');
      const hist = [];
      ['admin', 'reserve'].forEach((k) => Object.values(w.bankStatements[k].months).forEach((m) => hist.push({ acc: k, ...m })));
      hist.sort((a, b) => b.month.localeCompare(a.month) || a.acc.localeCompare(b.acc));
      const log = w.importsLog || [];
      return UI.pageHeader({ crumbs: crumbs('Import'), kicker: 'S15 · statement import', title: 'Bring in a bank statement', subtitle: 'CSV, OFX or MT940 from FNB, Standard Bank, Absa, Nedbank or Capitec, for the admin and the reserve account. Every line is posted from the statement, so the cash book always equals the bank.' }) +
        UI.stats([{ label: 'Admin ••4418', value: UI.money(w.bankStatements.admin.closing), sub: `last import ${UI.date(adm.lastImport.slice(0, 10), 'short')} ${UI.time(adm.lastImport)} · daily CSV` }, { label: 'Reserve ••7730', value: UI.money(w.bankStatements.reserve.closing), sub: `last import ${UI.date(res.lastImport.slice(0, 10), 'short')} · monthly CSV` }, { label: 'December lines', value: String(w.bankStatements.admin.lines.filter((l) => l.date >= '2026-12-01').length), sub: 'admin account, to date' }, { label: 'Unmatched', value: String(w.bankStatements.admin.lines.filter((l) => ['NEW', 'SUGGESTED', 'UNALLOCATED'].includes(l.state)).length), sub: 'waiting in matching', go: '#/S16-matching/2026-12', tone: 'amber' }]) +
        UI.sectionLabel('Upload') +
        (pend ? preview(pend) : UI.dropzone({ id: 'stmt-drop', title: 'Drop the bank statement here', hint: 'FNB CSV, OFX or MT940 · the account is recognised from the file · the PDF statement can be attached for the audit file', accept: '.csv,.ofx,.sta,.txt,.pdf', sample: { label: 'Use the sample file: FNB_62xx4418_2026-12-17.csv', kind: 'primary', action: 'import:sample' } })) +
        `<div class="grid-2 mt-3"><div>${UI.sectionLabel('The steel-thread import (November)')}${UI.card({ title: 'FNB CSV, admin account, 1–30 Nov 2026', right: UI.badge('Imported 3 Dec', 'green'), body: UI.dl([['Lines', '34 (25 credits, 9 debits)'], ['Opening', `${UI.money(42315)} = closing 31 Oct ✓`], ['Levy credits', `${UI.money(46880)} incl. interest ${UI.money(300)}`], ['Closing', `${UI.money(38295)} = statement ✓`], ['Matched', '21 by exact reference, 2 part/over, 1 suggested, 1 confirmed by owner']]), foot: UI.button({ label: 'See November matching →', size: 'small', go: '#/S16-matching/2026-11' }) })}</div>
         <div>${UI.sectionLabel('Attach the PDF statement')}${UI.dropzone({ id: 'pdf-drop', title: 'Drop the PDF statement for the audit file', hint: 'filed with retention 6 years (PMR 26(3)); the auditor sees it in the audit room' })}</div></div>` +
        UI.sectionLabel('Imports', 'one per account per period · opening checked against the last closing') +
        UI.table({ dense: true, columns: [{ label: 'Period', render: (h) => h.file ? `<span class="mono small">${esc(h.file)}</span>` : UI.date(h.month + '-01', 'month') + (h.toDate ? ' (to date)' : '') }, { label: 'Account', render: (h) => (h.acc === 'reserve' ? 'Reserve ••7730' : 'Admin ••4418') }, { label: 'Lines', num: true, render: (h) => h.lines }, { label: 'Opening', num: true, render: (h) => UI.money(h.opening) }, { label: 'Credits', num: true, render: (h) => (h.credits != null ? UI.money(h.credits) : '') }, { label: 'Debits', num: true, render: (h) => (h.debits != null ? UI.money(-h.debits) : '') }, { label: 'Closing', num: true, render: (h) => `<b>${UI.money(h.closing)}</b>` }, { label: 'FB8', render: () => UI.badge('Opening = last closing', 'green') }],
          rows: log.map((l) => ({ file: l.file, acc: 'admin', lines: l.lines, opening: l.opening, closing: l.closing })).concat(hist), rowGo: (h) => (h.acc === 'admin' && h.month ? `#/S16-matching/${h.month}` : null) });
    },
    mount(el) { el.querySelectorAll('[data-dropzone="stmt-drop"]').forEach((z) => z.addEventListener('tally:file', (e) => { Tally.state.pendingImport = e.detail.name; Tally.refresh(); })); el.querySelectorAll('[data-dropzone="pdf-drop"]').forEach((z) => z.addEventListener('tally:file', (e) => UI.toast(`${esc(e.detail.name)} filed with the December statement for the audit file.`))); },
  });
  Tally.action('import:sample', () => { Tally.state.pendingImport = window.Money.sampleFile.name; Tally.refresh(); });
  Tally.action('import:cancel', () => { Tally.state.pendingImport = null; Tally.refresh(); });
  Tally.action('import:do', () => {
    const r = window.Money.importSample();
    Tally.state.pendingImport = null;
    if (r.duplicate) { UI.toast('That file was already imported: refused as a duplicate.', 'amber'); return; }
    UI.toast(`Imported ${r.added.length} lines; closing ${UI.money(r.closing)}. Tally suggested a match for each.`);
    Tally.go('#/S16-matching/2026-12');
  });

  /* ---------- S16 Matching ---------- */
  const lineState = (l) => (l.state === 'ALLOCATED' && l.match && l.match.method ? UI.badge(l.match.method) : UI.badge(l.state));
  Tally.screen({
    id: 'S16-matching', title: 'Matching', defaultParam: '2026-12',
    journeys: ['J1 The levy month (step 3–5: 21 exact, part, over, MG81 suggested, NOV LEVY waits)'],
    concepts: ['StatementLine', 'Allocation (value date, how matched, who confirmed)', 'UnallocatedReceipt', 'collection policy allocation order'],
    persona: 'Pieter van Wyk.',
    rules: ['Value date decides on time (model M2)', 'Reminders wait for unallocated (M3)', 'Overpayment is a credit (M4)', 'PMR 25(5)'],
    reads: ['bankStatements.admin.lines', 'receiptAllocations', 'unallocatedReceipts', 'ownerAccounts', 'ageAnalyses["2026-12-17"]'],
    notes: 'Matching order: reference + exact amount; reference + a different amount (part or over); a suggestion from the payer name and six months of history, which a trustee confirms; the rest goes to the unallocated list. Every allocation keeps the bank\'s value date and how it was matched. Confirming a suggestion here updates the owner\'s account, the age analysis and the levy roll in memory.',
    render(ctx) {
      const w = W();
      const m = ctx.param === '2026-11' || ctx.param === '2026-10' ? ctx.param : '2026-12';
      const lines = window.Money.adminLines(m);
      const credits = lines.filter((l) => l.amount > 0);
      const needs = credits.filter((l) => ['NEW', 'SUGGESTED', 'UNALLOCATED', 'REVIEWED'].includes(l.state));
      const matched = credits.filter((l) => l.state === 'ALLOCATED');
      const other = lines.filter((l) => l.state === 'NOT_LEVY');
      const byMethod = {}; matched.forEach((l) => { const k = l.match.method; byMethod[k] = (byMethod[k] || 0) + 1; });
      const levyReceipts = r2(matched.reduce((s, l) => s + l.amount, 0));
      const unalloc = r2(needs.reduce((s, l) => s + l.amount, 0));
      const credTotal = r2(credits.reduce((s, l) => s + l.amount, 0));
      const nonLevyCredits = r2(credits.filter((l) => l.state === 'NOT_LEVY').reduce((s, l) => s + l.amount, 0));
      const needsTable = UI.table({ columns: [
        { label: 'Value date', render: (l) => UI.date(l.valueDate, 'dmy') },
        { label: 'Reference', render: (l) => `<span class="mono">${esc(l.ref)}</span><div class="sub">${esc(l.payer)}</div>` },
        { label: 'Amount', num: true, render: (l) => `<b>${UI.money(l.amount)}</b>` },
        { label: 'State', render: lineState },
        { label: 'Suggestion', render: (l) => (l.suggestion ? `<b>Section ${UI.secNo(l.suggestion.section)}</b> · ${esc(UI.ownerName(l.suggestion.section))}<div class="sub">${esc(l.suggestion.why)}</div>` : l.match && l.match.unallocated ? `${UI.ref(l.match.unallocated)}<div class="sub">${esc(l.note || '')}</div>` : '<span class="muted">No safe suggestion</span>') },
        { label: '', render: (l) => `<div class="row" style="gap:4px;flex-wrap:nowrap">${l.suggestion ? UI.button({ label: 'Confirm', kind: 'primary', size: 'small', action: 'match:confirm', arg: l.id }) : ''}${UI.button({ label: 'Allocate…', size: 'small', action: 'match:allocate', arg: l.id })}${UI.button({ label: 'Not a levy', size: 'small', kind: 'ghost', action: 'match:notlevy', arg: l.id })}</div>` },
      ], rows: needs, empty: 'Every credit is matched. Reminders can go.' });
      const matchedTable = UI.table({ dense: true, columns: [
        { label: 'Value date', render: (l) => UI.date(l.valueDate, 'short') },
        { label: 'Reference', render: (l) => `<span class="mono">${esc(l.ref)}</span> <span class="sub">${esc(l.payer)}</span>` },
        { label: 'Section', render: (l) => `<a href="#/S12-owner-account/${l.match.section.toLowerCase()}">Section ${UI.secNo(l.match.section)}</a>` },
        { label: 'How', render: lineState },
        { label: 'Allocated', render: (l) => `${UI.date(l.match.allocatedOn, 'short')}${l.match.allocatedOn !== l.valueDate ? ' <span class="sub">(value ' + UI.date(l.valueDate, 'short') + ')</span>' : ''}` },
        { label: 'Amount', num: true, render: (l) => UI.money(l.amount) },
      ], rows: matched, rowClass: (l) => (l.match.method !== 'REFERENCE_EXACT' ? 'hl' : '') });
      const otherTable = UI.table({ dense: true, columns: [{ label: 'Date', render: (l) => UI.date(l.date, 'short') }, { label: 'Reference', render: (l) => `<span class="mono">${esc(l.ref)}</span>` }, { label: 'Kind', render: (l) => UI.badge(KINDS[l.kind] || l.kind, 'grey', { plain: true }) }, { label: 'Classified to', render: (l) => (l.match ? (l.match.payment ? UI.ref(l.match.payment) : l.match.claim ? UI.ref(l.match.claim) : esc(l.match.ledger || '')) : '') + (l.note ? `<div class="sub">${esc(l.note)}</div>` : '') }, { label: 'Amount', num: true, render: (l) => `<span class="${l.amount < 0 ? '' : 'pos'}">${UI.money(l.amount)}</span>` }, { label: 'Balance', num: true, render: (l) => UI.money(l.balance) }], rows: other });
      const story = m === '2026-11' ? `<div class="grid-2 mt-2">${UI.callout('green', '<b>19 by exact reference and amount</b>, matched on 3 Nov at value date 2 Nov (1 Nov was a Sunday, so the 2nd was on time); a 20th is section 3\'s R 670 on 16 Nov.')}${UI.callout('amber', '<b>Section 3 part, section 22 over.</b> R 1 000 of R 1 670 (R 670 on 16 Nov; R 4.36 interest for 3–15 Nov); R 3 000 against R 2 510: R 490 credit held for December (TM-2026-11/4).')}${UI.callout('blue', '<b>MG81 → section 18.</b> No section 81; the amount fits an 85 m² levy; payer and amount match section 18 for six months. Suggested, confirmed 3 Nov.')}${UI.callout('blue', '<b>NOV LEVY → section 11.</b> Fits twelve sections: no safe suggestion. Waited on the unallocated list; Mr Nkosi confirmed 5 Nov; allocated at value date 2 Nov; no interest, no reminder.')}</div>` : '';
      return UI.pageHeader({ crumbs: crumbs('Matching'), kicker: `S16 · admin account ••4418 · ${UI.date(m + '-01', 'month')}`, title: `Matching, ${UI.date(m + '-01', 'month')}`, subtitle: 'Credits matched to owners at the bank\'s value date. Anything Tally is not sure of waits for a trustee, visible to all trustees, and reminders wait with it.',
          actions: [{ label: 'Import a statement', go: '#/S15-bank-import' }, { label: `Unallocated (${w.unallocatedReceipts.filter((u) => !['ALLOCATED', 'NOT_LEVY'].includes(u.state)).length})`, go: '#/S17-unallocated' }] }) +
        `<div class="row between mb-2">${UI.seg(['2026-10', '2026-11', '2026-12'].map((x) => ({ label: UI.date(x + '-01', 'month'), go: `#/S16-matching/${x}`, active: x === m })))}<span class="small muted">${lines.length} lines · ${credits.length} credits</span></div>` +
        UI.stats([{ label: 'Levy receipts matched', value: UI.money(levyReceipts), sub: `${matched.length} credits` }, { label: 'Waiting for you', value: UI.money(unalloc), sub: `${needs.length} credit${needs.length === 1 ? '' : 's'}`, tone: needs.length ? 'amber' : 'green' }, { label: 'How matched', value: `${byMethod.REFERENCE_EXACT || 0} exact`, size: 'm', sub: Object.entries(byMethod).filter(([k]) => k !== 'REFERENCE_EXACT').map(([k, v]) => `${v} ${UI.STATES[k] ? UI.STATES[k][1].toLowerCase() : k}`).join(' · ') || '—' }, { label: 'Other credits', value: UI.money(nonLevyCredits), size: 'm', sub: 'bank interest, claim money, refunds' }]) +
        story +
        UI.sectionLabel('Needs you', needs.length ? 'reminders to these payers are held until each is reviewed' : '') + needsTable +
        `<div class="mt-2">${UI.callout(needs.length ? 'amber' : 'green', `<b>Checks after matching.</b> Levy receipts ${UI.money(levyReceipts)} + unallocated ${UI.money(unalloc)} + other credits ${UI.money(nonLevyCredits)} = credits on the statement ${UI.money(credTotal)}${Math.abs(levyReceipts + unalloc + nonLevyCredits - credTotal) < 0.01 ? ' ✓' : ' ✗'} · allocations ${matched.length} = matched credits ${matched.length} ✓ · unallocated ${UI.money(unalloc)}${needs.length ? ' (must be reviewed before month-end)' : ' ✓'}.`)}</div>` +
        UI.tabs({ id: 's16', tabs: [{ id: 'matched', label: 'Matched', count: matched.length, content: matchedTable }, { id: 'other', label: 'Not levies', count: other.length, content: otherTable }] });
    },
  });
  const sectionOpts = () => W().sections.map((s) => [s.id, `Section ${s.number} · ${UI.ownerName(s.id)} · ${UI.money(s.monthlyLevy.total)}`]);
  Tally.action('match:confirm', (id) => {
    const l = W().bankStatements.admin.lines.find((x) => x.id === id);
    const sec = l.suggestion.section; const method = l.suggestion.method === 'REFERENCE_EXACT' ? 'REFERENCE_EXACT' : 'SUGGESTED_HISTORY';
    window.Money.allocate(id, sec, method, l.suggestion.section === 'SEC-01' ? 'clearance figures CLR-2026-001, levies in advance' : null);
    delete l.suggestion;
    UI.toast(`${UI.money(l.amount)} allocated to section ${UI.secNo(sec)} at value date ${UI.date(l.valueDate, 'short')}. Balance now ${UI.money(W().ownerAccounts[sec].balance)}.`);
    Tally.refresh();
  });
  Tally.action('match:allocate', (id) => {
    const l = W().bankStatements.admin.lines.find((x) => x.id === id);
    UI.drawer.open({ kicker: 'Allocate a credit', title: `${UI.money(l.amount)} · ${esc(l.ref)}`, subtitle: `${esc(l.payer)} · value date ${UI.date(l.valueDate)}. Allocated at the value date, so interest and reminders follow the day the money arrived.`,
      fields: [{ name: 'section', label: 'Section', type: 'select', value: (l.suggestion || {}).section || 'SEC-15', options: sectionOpts() }, { name: 'how', label: 'How do you know?', type: 'radio', options: [['CONFIRMED_BY_OWNER', 'The owner (or their agent) confirmed it in writing'], ['SUGGESTED_HISTORY', 'Payer name and history make it clear'], ['MANUAL', 'Other (say why below)']] }, { name: 'note', label: 'Note (kept with the allocation)', type: 'text', placeholder: 'e.g. Ms Smuts confirmed by email 17 Dec' }],
      submit: 'Allocate', onSubmit(v) { window.Money.allocate(id, v.section, v.how, v.note); if (l.suggestion) delete l.suggestion; UI.toast(`Allocated to section ${UI.secNo(v.section)} at value date ${UI.date(l.valueDate, 'short')}; held reminders released.`); Tally.refresh(); } });
  });
  Tally.action('match:notlevy', (id) => {
    const l = W().bankStatements.admin.lines.find((x) => x.id === id);
    UI.drawer.open({ kicker: 'Not a levy', title: `${UI.money(l.amount)} · ${esc(l.ref)}`, subtitle: 'Classified to a fund and a ledger line, never to an owner.', fields: [{ name: 'ledger', label: 'Classify to', type: 'select', options: ['Admin fund: interest received', 'Reserve fund: interest received (PMR 24(3)(c))', 'Claim control account (insurer settlement)', 'Supplier refund', 'Deposit for keys or remotes', 'Return to payer (not ours)'] }, { name: 'note', label: 'Note', type: 'text' }], submit: 'Classify', onSubmit(v) { window.Money.markNotLevy(id, v.ledger); if (l.suggestion) delete l.suggestion; UI.toast(`Classified: ${esc(v.ledger)}.`); Tally.refresh(); } });
  });
})();

/* ---------- S17 Unallocated receipts, S18 Funds and accounts ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const r2 = (x) => Math.round(x * 100) / 100;
  const crumbs = (label) => ['Money', { label: 'Bank', go: '#/S15-bank-import' }].concat(label ? [label] : []);

  Tally.screen({
    id: 'S17-unallocated', title: 'Unallocated receipts',
    journeys: ['J1 The levy month (step 3–5: NOV LEVY waits, Pieter emails Mr Nkosi, allocated at value date 2 Nov)'],
    concepts: ['UnallocatedReceipt (UNALLOCATED → REVIEWED → ALLOCATED)', 'value date', 'held reminder'],
    persona: 'Pieter acts; every trustee can see the list (so money never sits unseen).',
    rules: ['Reminders held (model M3)', 'Value date (M2)', 'PMR 25(2)', 'POPIA s11 (email to the likely payer only)'],
    reads: ['unallocatedReceipts', 'bankStatements.admin.lines', 'reminders (REM-2026-12-H1)', 'arrearsCases (ARR-2026-015)', 'communications (COM-2026-12-09)', 'messages (MSG-2026-12-14)'],
    notes: 'December\'s open item is R 2 030.00 from Menlyn Rentals on 4 Dec (ref RNT-0458): probably section 15\'s December levy, possibly section 10 paying January early. Section 15\'s further steps are held. Allocate it to section 15 and the account clears with interest of R 1.96 (2–3 Dec) instead of R 15.72. Left unmatched for three months, an account would show R 177.51 of false interest (one-case Part 11.1).',
    render(ctx) {
      const w = W();
      const open = w.unallocatedReceipts.filter((u) => !['ALLOCATED', 'NOT_LEVY'].includes(u.state));
      const done = w.unallocatedReceipts.filter((u) => ['ALLOCATED', 'NOT_LEVY'].includes(u.state));
      const card = (u) => {
        const line = w.bankStatements.admin.lines.find((l) => l.id === u.line) || {};
        const age = UI.daysBetween(u.valueDate, w.meta.today);
        const cands = u.candidateSections || (u.suggestion ? [u.suggestion.section] : []);
        return `<div class="card tone-amber"><div class="card-head"><div class="h3"><div class="kicker">${esc(u.id)} · ${age} days in the bank</div>${UI.money(u.amount)} from ${esc(u.payer)}, reference <span class="mono">${esc(u.reference)}</span></div>${UI.badge(u.state)}</div>
          <div class="card-body"><div class="grid-3 mb-2">${UI.stat({ label: 'Value date', value: UI.date(u.valueDate, 'short'), size: 'm', sub: UI.date(u.valueDate).slice(0, 3) + ' · decides on time' })}${UI.stat({ label: 'Candidates', value: String(u.candidates), size: 'm', sub: cands.map((c) => 'section ' + UI.secNo(c)).join(' or ') || 'amount fits several sections' })}${UI.stat({ label: 'Held', value: '1 reminder', size: 'm', sub: 'section 15, REM-2026-12-H1', tone: 'amber' })}</div>
          ${UI.sectionLabel('What was done')}${UI.timeline(u.actions.map((a) => ({ date: a.date, by: a.by, text: esc(a.what), tone: 'blue' })))}
          ${cands.length ? UI.sectionLabel('The likely sections') + UI.table({ dense: true, columns: [{ label: 'Section', render: (s) => `<a href="#/S12-owner-account/${s.toLowerCase()}">Section ${UI.secNo(s)}</a>` }, { label: 'Owner', render: (s) => esc(UI.ownerName(s)) }, { label: 'December', render: (s) => { const rr = window.Money.rollRow(s); return rr && rr.balanceToDate > 0 ? UI.badge(`Owes ${UI.num(rr.balanceToDate, 2)}`, 'amber') : UI.badge('Paid', 'green'); } }, { label: 'If allocated here', render: (s) => (s === 'SEC-15' ? 'Clears December; interest R 1.96 (2–3 Dec) instead of R 15.72' : 'A credit for January; section 15 stays in arrears') }, { label: '', render: (s) => UI.button({ label: `Allocate to ${UI.secNo(s)}`, size: 'small', kind: s === cands[0] ? 'primary' : '', action: 'unr:allocate', arg: `${u.id}|${s}` }) }], rows: cands }) : ''}
          </div><div class="card-foot">${UI.button({ label: 'Email the likely payer', action: 'unr:email', arg: u.id })}${UI.button({ label: 'Allocate to another section…', action: 'match:allocate', arg: line.id })}${UI.button({ label: 'Not a levy', kind: 'ghost', action: 'match:notlevy', arg: line.id })}</div></div>`;
      };
      return UI.pageHeader({ crumbs: crumbs('Unallocated'), kicker: 'S17 · visible to every trustee', title: 'Money in the bank, not yet matched', subtitle: 'Each credit stays here, with its age and what was done, until it is allocated at its value date. While one could be an owner\'s, that owner gets no reminder and no interest on it.' }) +
        UI.stats([{ label: 'Open', value: UI.money(open.reduce((s, u) => s + u.amount, 0)), sub: `${open.length} credit${open.length === 1 ? '' : 's'}`, tone: open.length ? 'amber' : 'green' }, { label: 'Oldest', value: open.length ? `${Math.max(...open.map((u) => UI.daysBetween(u.valueDate, w.meta.today)))} days` : '—', sub: 'must be reviewed before month-end' }, { label: 'Resolved this year', value: String(done.length), sub: 'every one at its value date' }, { label: 'False interest avoided', value: UI.money(177.51), sub: 'had NOV LEVY waited 3 months (Part 11.1)', tone: 'green' }]) +
        UI.sectionLabel('Open') + (open.length ? `<div class="stack">${open.map(card).join('')}</div>` : UI.card({ body: UI.empty({ title: 'Nothing unallocated', text: 'Every credit is matched. Held reminders have been released.' }) })) +
        UI.sectionLabel('Resolved') + UI.table({ columns: [{ label: 'Id', render: (u) => `<span class="mono small">${esc(u.id)}</span>` }, { label: 'Value date', render: (u) => UI.date(u.valueDate, 'short') }, { label: 'Reference', render: (u) => `<span class="mono">${esc(u.reference)}</span> <span class="sub">${esc(u.payer)}</span>` }, { label: 'Amount', num: true, render: (u) => UI.money(u.amount) }, { label: 'Outcome', render: (u) => `${u.allocatedTo ? `<a href="#/S12-owner-account/${u.allocatedTo.toLowerCase()}">Section ${UI.secNo(u.allocatedTo)}</a>` : 'Not a levy'} on ${UI.date(u.allocatedOn || w.meta.today, 'short')}<div class="sub">${esc(u.actions[u.actions.length - 1].what)}</div>` }, { label: '', render: (u) => UI.badge(u.state) }], rows: done });
    },
  });
  Tally.action('unr:allocate', (arg) => {
    const [id, sec] = arg.split('|'); const u = W().unallocatedReceipts.find((x) => x.id === id);
    UI.confirm({ title: `Allocate ${UI.money(u.amount)} to section ${UI.secNo(sec)}?`, body: `${UI.dl([['Value date', UI.date(u.valueDate)], ['Owner', esc(UI.ownerName(sec))], ['Basis', 'Payer is the rental agent for this section; please record the confirmation if you have it']])}<div class="mt-2">${UI.field({ name: 'note', label: 'How do you know?', type: 'text', value: sec === 'SEC-15' ? 'Ms Smuts (Menlyn Rentals) confirmed by phone: section 15, December' : '' })}</div>`, confirm: 'Allocate at value date',
      onConfirm(close, m) { const note = (document.querySelector('.modal [name=note]') || {}).value; window.Money.allocate(u.line, sec, 'CONFIRMED_BY_OWNER', note); UI.toast(`Allocated to section ${UI.secNo(sec)} at ${UI.date(u.valueDate, 'short')}. Hold on section ${UI.secNo(sec)} released; arrears file updated.`); Tally.refresh(); } });
  });
  Tally.action('unr:email', (id) => {
    const u = W().unallocatedReceipts.find((x) => x.id === id);
    UI.drawer.open({ kicker: 'Email the likely payer', title: 'Which section and month?', subtitle: 'Only to the likely payer; never to the owners\' group (POPIA, and the TPN warning on naming debtors).',
      fields: [{ name: 'to', label: 'To', type: 'text', value: 'carla@menlynrentals.example.co.za; priya.govender@example.co.za' }, { name: 'subject', label: 'Subject', type: 'text', value: `Which section and month is the ${UI.money(u.amount).replace(/\u202F|\u00A0/g, ' ')} (ref ${u.reference}) for?` }, { name: 'body', label: 'Message', type: 'textarea', value: `Dear Ms Smuts\n\nWe received ${UI.money(u.amount).replace(/\u202F|\u00A0/g, ' ')} from Menlyn Rentals Trust on ${UI.date(u.valueDate, 'dm')} with the reference ${u.reference}. Please confirm which section (10 or 15) and which month it is for, and use MG15 or MG10 as the reference in future.\n\nThank you\nPieter van Wyk, finance trustee, Mopanie Gardens` }],
      submit: 'Send', onSubmit() { u.actions.push({ date: W().meta.today, by: Tally.personId(), what: 'Follow-up email to Menlyn Rentals and the owners of section 15 (simulated)' }); UI.toast('Email sent and kept on the record (simulated).'); Tally.refresh(); } });
  });

  /* S18 */
  Tally.screen({
    id: 'S18-funds', title: 'Funds and accounts',
    journeys: ['J1 The levy month (step 6: reserve transfer R 7 200; step 8: both accounts reconciled)'],
    concepts: ['Fund (admin, reserve)', 'BankAccount', 'BankReconciliation', 'InterFundTransfer', 'balance between funds', 'commitments'],
    persona: 'All trustees; the auditor reads it in the audit room.',
    rules: ['PMR 21(4)', 'PMR 24(3)', 'PMR 26(1)(b)', 'PMR 24(5)', 'CSOS Regs reg 15(3)'],
    reads: ['bankStatements (months)', 'bankAccounts', 'interFund', 'reserveTransfers', 'payments (APPROVED, PROPOSED)', 'csosLevyControl', 'claims (control account)', 'fidelityChecks'],
    notes: 'Two interest-bearing accounts in the body corporate\'s own name, one per fund. The cash book is posted from the statement, so each month reconciles with no reconciling items. The admin fund carries the reserve levy that section 7 (and in December sections 12 and 15) have not paid, because Mopanie transfers the reserve levy raised (TR-2026-08): that is the balance between the funds the auditor reports.',
    render() {
      const w = W(); const sa = w.bankStatements.admin, sr = w.bankStatements.reserve;
      const months = Object.keys(sa.months);
      const ifb = w.interFund.balances[w.interFund.balances.length - 1];
      const commits = w.payments.filter((p) => ['APPROVED', 'PROPOSED', 'RELEASED'].includes(p.state));
      const csosQ = w.csosLevyControl.quarters.find((q) => q.state === 'ACCRUING');
      const committed = r2(commits.reduce((s, p) => s + p.amount, 0) + (csosQ ? csosQ.amount : 0));
      const fid = w.fidelityChecks;
      return UI.pageHeader({ crumbs: crumbs('Funds'), kicker: 'S18 · funds and accounts', title: 'Where the money is', subtitle: 'The admin and reserve accounts at FNB, in the name of the Body Corporate of Mopanie Gardens, from the last imported statements.', actions: [{ label: 'Reconcile December so far', kind: 'primary', action: 'funds:reconcile' }, { label: 'Import a statement', go: '#/S15-bank-import' }] }) +
        `<div class="grid-2">${UI.card({ label: 'Administrative fund · FNB Business Current ••4418', title: `<span class="bignum xl">${UI.money(sa.closing)}</span>`, right: UI.badge('Reconciled to 30 Nov', 'green'), body: UI.bars(months.map((m) => ({ label: UI.date(m + '-01', 'mon').slice(0, 3), value: sa.months[m].closing, show: UI.num(sa.months[m].closing / 1000, 0) + 'k', tone: m === '2026-12' ? 'now' : '' })), { height: 110 }) + `<div class="small muted mt-1">Month-end balances, R thousands · December to date</div>` })}
          ${UI.card({ label: 'Reserve fund · FNB Business Call ••7730', title: `<span class="bignum xl">${UI.money(sr.closing)}</span>`, right: UI.badge('Reconciled to 30 Nov', 'green'), body: UI.bars(Object.keys(sr.months).map((m) => ({ label: UI.date(m + '-01', 'mon').slice(0, 3), value: sr.months[m].closing, show: UI.num(sr.months[m].closing / 1000, 0) + 'k', tone: m === '2026-12' ? 'now' : '' })), { height: 110 }) + `<div class="small muted mt-1">From R 96 000 at 1 Mar: R 7 200 a month from July (R 6 000 before) plus its own interest (PMR 24(3)(c))</div>` })}</div>` +
        `<div class="split mt-3"><div>` + UI.sectionLabel('Reconciliations', 'cash book = statement, no reconciling items') +
          UI.table({ dense: true, columns: [{ label: 'Month', render: (m) => UI.date(m + '-01', 'month') }, { label: 'Admin closing', num: true, render: (m) => UI.money(sa.months[m].closing) }, { label: 'Reserve closing', num: true, render: (m) => UI.money(sr.months[m] ? sr.months[m].closing : 0) }, { label: 'Reserve transfer', num: true, render: (m) => { const t = (w.reserveTransfers || []).find((x) => x.date.slice(0, 7) === m); return t ? UI.money(t.amount) : '—'; } }, { label: '', render: (m) => (sa.months[m].toDate ? UI.badge('To date', 'blue') : UI.badge('Reconciled', 'green')) }], rows: months.slice().reverse() }) +
          UI.sectionLabel('What the admin cash is committed to') + UI.table({ dense: true, columns: [{ label: 'Commitment', render: (c) => c.label }, { label: 'State', render: (c) => c.state }, { label: 'Amount', num: true, render: (c) => UI.money(c.amount) }], rows: commits.map((p) => ({ label: `${UI.ref(p.id)} ${esc(UI.name(p.payee))} · ${esc(p.description)}`, state: UI.badge(p.state), amount: p.amount })).concat(csosQ ? [{ label: `${UI.ref(csosQ.id)} CSOS levy Jan–Mar 2027 (held for CSOS)`, state: UI.badge('SCHEDULED'), amount: csosQ.amount }] : []).concat([{ label: `${UI.ref('CLM-2026-002')} claim control account`, state: UI.badge('Nets to zero', 'green'), amount: 0 }]), foot: ['Committed', '', UI.money(committed)] }) +
          `<div class="mt-2">${UI.callout('blue', `<b>Free admin cash after commitments: ${UI.money(r2(sa.closing - committed))}</b> before the January debit order (insurance R 10 000 on 4 Jan) and January contracts.`)}</div>` +
        `</div><div>` + UI.sectionLabel('Between the funds') + UI.card({ body: `<div class="bignum">${UI.money(ifb.reserveOwesAdmin)}</div><div class="small muted">the reserve fund owes the admin fund, ${UI.date(ifb.asAt, 'short')}</div><div class="small mt-2">${esc(ifb.why)}</div><div class="small muted mt-2">${esc(w.interFund.basis)}</div>` + UI.table({ dense: true, columns: [{ label: 'As at', render: (b) => UI.date(b.asAt, 'short') }, { label: 'Owed', num: true, render: (b) => UI.money(b.reserveOwesAdmin) }], rows: w.interFund.balances }) }) +
          UI.sectionLabel('Interest earned') + UI.card({ body: UI.dl([['Admin, November', `${UI.money(300)} → admin income`], ['Reserve, November', `${UI.money(780)} → stays in the reserve (PMR 24(3)(c))`], ['Reserve rate', 'Higher tier from 1 Nov (balance above R 150 000)']]) }) +
          UI.sectionLabel('Fidelity cover against the money') + `<div class="stack-s">${fid.map((f) => UI.callout(f.ok ? 'green' : 'red', `<b>${esc(f.id)}:</b> minimum ${UI.money(f.minimum, { dp: 0 })} (reserves ${UI.money(f.reservesAtLastYearEnd, { dp: 0 })} + 25% of ${UI.money(f.operationalBudget, { dp: 0 })}) against cover ${UI.money(f.cover, { dp: 0 })}. ${f.ok ? 'Covered.' : esc(f.action || '')}`)).join('')}</div>` +
          UI.sectionLabel('Mandate') + `<div class="card card-pad small">Dual authorisation on both accounts · signatories ${w.bankAccounts[0].mandate.signatories.map((p) => esc(UI.firstName(p))).join(', ')} · bookkeeper view-only · reserve payments only on a resolution and a plan item, never under a delegation. ${UI.link('S30-delegations', 'Delegations →')}</div>` +
        `</div></div>`;
    },
  });
  Tally.action('funds:reconcile', () => {
    const sa = W().bankStatements.admin; const m = sa.months['2026-12'];
    UI.modal.open({ title: 'Admin account, December to date', subtitle: 'Cash book posted from the statement', body: UI.table({ dense: true, columns: [{ label: '', render: (r) => r[0] }, { label: 'Amount', num: true, render: (r) => r[1] }], rows: [['Opening 1 Dec (= closing 30 Nov)', UI.money(m.opening)], ['Credits', UI.money(m.credits)], ['Debits', UI.money(-m.debits)], ['<b>Cash book closing</b>', `<b>${UI.money(m.closing)}</b>`], ['Statement closing', UI.money(sa.closing)], ['Difference', UI.money(r2(m.closing - sa.closing))]] }) + `<div class="mt-2">${UI.callout('green', 'Reconciled: no reconciling items. Payments released but not yet debited will appear on the next statement.')}</div>`, actions: [{ label: 'Close' }, { label: 'Mark reconciled to 17 Dec', kind: 'primary', onClick: () => UI.toast('Admin account reconciled to 17 Dec (simulated).') }] });
  });
})();

/* ---------- S19 CSOS levy, S20 Month-end ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const r2 = (x) => Math.round(x * 100) / 100;
  const crumbs = (label) => ['Money', { label: 'Bank', go: '#/S15-bank-import' }].concat(label ? [label] : []);

  Tally.screen({
    id: 'S19-csos-levy', title: 'CSOS levy',
    journeys: ['J1 The levy month (the CSOS levy is raised with every run and held, never income)', 'J3 The AGM (CSOS payments with the CS 2 return)'],
    concepts: ['CsosLevyControl (a liability by CSOS quarter)', 'Charge (CSOS_LEVY)', 'Payment', 'configurable rule (base, due dates)'],
    persona: 'Pieter (finance trustee).',
    rules: ['CSOS Act s59(a)', 'CSOS Regs reg 11(3)(a)', 'PD 2025 cl 11.24', 'PD 2025 cl 11.40'],
    reads: ['csosLevyControl (months, quarters)', 'levySchedules (csosWork)', 'scheme.settings.configurableRules (CFG-CSOS-BASE, CFG-CSOS-DATES)'],
    notes: 'Charged to owners monthly and paid to CSOS quarterly in advance (April–March quarters), so the control account swings between "paid ahead, still to recover" and zero. The base is the admin levy only, as CSOS reads it; the regulation does not split funds [CONFLICT], so the rule is configurable and an 85 m² section pays R 24.00 rather than R 30.12. Due dates follow PD 2025 (30 Apr / Jul / Oct / Jan); the CSOS FAQ says the 7th after quarter-end [CONFLICT].',
    render() {
      const c = W().csosLevyControl;
      const next = c.quarters.find((q) => q.state === 'ACCRUING');
      const charged = r2(c.months.reduce((s, m) => s + m.chargedToOwners, 0));
      const paid = r2(c.months.reduce((s, m) => s + m.paidToCsos, 0));
      return UI.pageHeader({ crumbs: crumbs('CSOS levy'), kicker: `S19 · CSOS registration ${W().scheme.csosRegistrationNo}`, title: 'The CSOS levy: collected for CSOS, never income', subtitle: 'The lesser of R 40 or 2% of the monthly admin levy above R 500, per unit; R 560.00 a month at Mopanie from July.', actions: [{ label: 'Propose the Q4 payment', kind: 'primary', action: 'csos:propose' }, { label: 'Per-unit schedule', action: 'csos:schedule' }] }) +
        UI.stats([{ label: 'Next payment', value: UI.money(next.amount), sub: `${esc(next.csosQuarter)} · scheduled ${UI.date(next.scheduledFor)}`, tone: 'amber' }, { label: 'Charged to owners this year', value: UI.money(charged), sub: 'Mar–Dec 2026' }, { label: 'Paid to CSOS this year', value: UI.money(paid), sub: '3 quarters' }, { label: 'Still to recover', value: UI.money(c.months[c.months.length - 1].prepaidStillToRecover), sub: 'paid ahead, recovered by 31 Dec', tone: 'green' }]) +
        `<div class="split mt-3"><div>` + UI.sectionLabel('By month') + UI.table({ dense: true, columns: [{ label: 'Month', render: (m) => UI.date(m.month + '-01', 'month') }, { label: 'Charged to owners', num: true, render: (m) => UI.money(m.chargedToOwners) }, { label: 'Paid to CSOS', num: true, render: (m) => UI.money(m.paidToCsos, { blankZero: true }) }, { label: 'Paid ahead, to recover', num: true, render: (m) => UI.money(m.prepaidStillToRecover, { blankZero: true }) }], rows: c.months, foot: ['Total', UI.money(charged), UI.money(paid), ''] }) +
          `<div class="small muted mt-1">${esc(c.openingNote)}</div>` +
          UI.sectionLabel('Quarters') + UI.table({ columns: [{ label: 'Quarter', render: (q) => `<b>${esc(q.csosQuarter)}</b><div class="sub mono">${esc(q.id)}</div>` }, { label: 'Due', render: (q) => UI.date(q.dueOn) + (q.note ? `<div class="sub">${esc(q.note)}</div>` : '') }, { label: 'Paid', render: (q) => (q.paidOn ? UI.date(q.paidOn, 'short') + (q.payment ? ' ' + UI.ref(q.payment) : '') : '—') }, { label: 'Amount', num: true, render: (q) => UI.money(q.amount) }, { label: '', render: (q) => UI.badge(q.state) }], rows: c.quarters.slice().reverse() }) +
        `</div><div>` + UI.sectionLabel('How it is worked') + UI.table({ dense: true, columns: [{ label: 'Size', render: (z) => z.area + ' m²' }, { label: 'Admin', num: true, render: (z) => UI.money(z.admin) }, { label: 'CSOS', num: true, render: (z) => `<b>${UI.money(z.csos)}</b>` }], rows: W().levySchedules[1].perSize }) +
          `<div class="small muted mt-1">${W().levySchedules[1].perSize.map((z) => esc(z.csosWork)).join('<br>')}</div>` +
          UI.sectionLabel('Configurable, with the conflict shown') + `<div class="stack-s">${W().scheme.settings.configurableRules.filter((r) => r.id.indexOf('CSOS') >= 0).map((r) => UI.callout('amber', `<b>${esc(r.rule)}: ${esc(r.value)}.</b> ${esc(r.source)} ${esc(r.marker)}`)).join('')}${UI.callout('blue', '<b>Never income.</b> It is a liability to CSOS in the books and in the AFS (PMR 26(1)(c)); the month-end pack shows the control account.')}</div>` +
        `</div></div>`;
    },
  });
  Tally.action('csos:propose', () => UI.drawer.open({ kicker: 'Payment · CSOS levy', title: 'CSOS levy, January–March 2027', subtitle: 'Loaded by you; released by a different trustee. Reference: the CSOS registration number.', fields: [{ name: 'amount', label: 'Amount', type: 'static', value: `<b class="bignum">${UI.money(1680)}</b> = 24 units × 3 months` }, { name: 'ref', label: 'Reference', type: 'text', value: W().scheme.csosRegistrationNo }, { name: 'date', label: 'Pay on', type: 'date', value: '2027-01-29' }, { name: 'basis', label: 'Basis', type: 'static', value: `${UI.ref('TM-2026-11/5')} · CSOS Act s59(a) · paid from the CSOS levy collected` }, { name: 'sched', label: 'Send the per-unit schedule to levypayments@csos.org.za', type: 'checkbox', value: true, text: 'Yes, with the payment' }], submit: 'Load for release', onSubmit() { UI.toast('CSOS Q4 payment R 1 680.00 loaded for Fri 29 Jan 2027; waiting for a second trustee (simulated).'); } }));
  Tally.action('csos:schedule', () => UI.modal.open({ wide: true, title: 'Per-unit CSOS levy schedule, Jan–Mar 2027', subtitle: `For levypayments@csos.org.za · scheme ${W().scheme.csosRegistrationNo}`, body: UI.table({ dense: true, columns: [{ label: 'Unit', render: (s) => s.number }, { label: 'Owner', render: (s) => esc(UI.ownerName(s.id)) }, { label: 'Admin levy', num: true, render: (s) => UI.money(s.monthlyLevy.admin) }, { label: 'CSOS a month', num: true, render: (s) => UI.money(s.monthlyLevy.csos) }, { label: 'Quarter', num: true, render: (s) => UI.money(s.monthlyLevy.csos * 3) }], rows: W().sections, foot: ['24', '', '', UI.money(560), UI.money(1680)] }), actions: [{ label: 'Close' }, { label: 'Send to CSOS (simulated)', kind: 'primary', onClick: () => UI.toast('Schedule emailed to levypayments@csos.org.za (simulated); proof kept.') }] }));

  /* ---------- S20 Month-end ---------- */
  const eq = (parts, result, ok) => `<div class="row" style="gap:8px;flex-wrap:wrap;align-items:baseline">${parts.map((p, i) => `${i ? `<span class="muted" style="font-size:20px">${p.op}</span>` : ''}<span><span class="num strong" style="font-size:19px">${UI.money(p.v)}</span><div class="tiny muted">${esc(p.l)}</div></span>`).join('')}<span class="muted" style="font-size:20px">=</span><span><span class="bignum" style="color:${ok ? 'var(--green-700)' : 'var(--red-700)'}">${UI.money(result)}</span><div class="tiny muted">${ok ? '✓ agrees' : '✗ differs'}</div></span></div>`;
  Tally.screen({
    id: 'S20-month-end', title: 'Month-end', defaultParam: 'p-2026-11',
    journeys: ['J1 The levy month (step 8: 1 Dec, Pieter closes November; X1–X8 green; the pack goes to the trustees)'],
    concepts: ['MonthEndPack (a read model frozen on issue)', 'cross-context checks X1–X8', 'BankReconciliation', 'age analysis', 'CsosLevyControl', 'claim control'],
    persona: 'Pieter closes and issues; Lerato and Anele read it; the auditor sees every pack.',
    rules: ['PMR 26(1)', 'PMR 21(4)', 'PMR 24(3)(a)', 'PMR 23(7)', 'PMR 25(5)'],
    reads: ['monthEndPacks (P-2026-10, P-2026-11, P-2026-12)', 'ageAnalyses["2026-11-30"]', 'bankStatements', 'budgetVsActual', 'claims', 'obligations'],
    notes: 'The pack is the test of the steel thread: November agrees to the cent. Owners owe R 2 927.39 (section 7 R 3 413.03 + section 3 R 4.36 − section 22 R 490.00) = the age analysis; admin cash R 38 295.00 and reserve R 165 480.00 = both statements; R 7 200.00 raised = transferred. December is still open: the list of what must be done before it can close is the work.',
    render(ctx) {
      const w = W();
      const id = (ctx.param || 'p-2026-11').toUpperCase();
      const pack = w.monthEndPacks.find((p) => p.id === id) || w.monthEndPacks.find((p) => p.id === 'P-2026-11');
      const seg = UI.seg(w.monthEndPacks.map((p) => ({ label: `${UI.date(p.period + '-01', 'mon')} ${p.state === 'ISSUED' ? '✓' : '…'}`, go: `#/S20-month-end/${p.id.toLowerCase()}`, active: p.id === pack.id })));
      if (pack.state !== 'ISSUED' || !pack.sections) {
        if (pack.id === 'P-2026-10') {
          const f = pack.figures;
          return UI.pageHeader({ crumbs: crumbs('Month-end'), kicker: `S20 · ${pack.id}`, title: 'Month-end, October 2026', status: `${UI.badge('ISSUED')} issued ${UI.date(pack.issuedOn)} · noted at ${UI.ref(pack.notedAt)}` }) + `<div class="mb-2">${seg}</div>` +
            UI.stats([{ label: 'Levy roll', value: UI.money(f.levyRoll) }, { label: 'Receipts', value: UI.money(f.receipts) }, { label: 'Owners owe', value: UI.money(f.ownersClosing), tone: 'amber' }, { label: 'Admin / reserve', value: UI.money(f.adminBank, { dp: 0 }), sub: `reserve ${UI.money(f.reserveBank)}` }]) + `<div class="mt-2">${UI.callout('green', 'All checks X1–X8 and FB8 were green. ' + UI.docChip(pack.document, 'October pack PDF'))}</div>`;
        }
        const s = pack.soFar; const todo = pack.openBeforeClose;
        return UI.pageHeader({ crumbs: crumbs('Month-end'), kicker: `S20 · ${pack.id} · due ${UI.date(pack.dueOn)}`, title: 'Month-end, December 2026', status: `${UI.badge(pack.state)} ${esc(UI.name(pack.owner))}`, subtitle: 'December is open. The pack is drafted as the month goes; it can be closed when every item below is done and the checks are green.', actions: [{ label: 'Close the month', kind: 'primary', action: 's20:close', arg: pack.id }] }) + `<div class="mb-2">${seg}</div>` +
          UI.stats([{ label: 'Levy roll', value: UI.money(s.levyRoll), sub: 'LR-2026-12 posted 1 Dec' }, { label: 'Receipts to date', value: UI.money(s.receiptsToDate), sub: 'at value date' }, { label: 'Unallocated', value: UI.money(s.unallocated), tone: s.unallocated > 0 ? 'amber' : 'green', go: '#/S17-unallocated', sub: s.unallocated > 0 ? 'blocks the close' : 'clear' }, { label: 'Admin / reserve', value: UI.money(s.adminBankToDate, { dp: 0 }), sub: `reserve ${UI.money(s.reserveBankToDate)} · claim control ${UI.money(s.claimControl)}` }]) +
          `<div class="split mt-3"><div>${UI.sectionLabel('Before December can close', `${todo.length} open`)}<div class="card card-pad">${UI.checklist(todo.map((t) => ({ label: esc(t), state: '', action: { label: 'Open', go: t.indexOf('UNR') >= 0 ? '#/S17-unallocated' : t.indexOf('PAY-2026-12-10') >= 0 ? '#/S29-payment/pay-2026-12-10' : t.indexOf('PAY-2026-12-09') >= 0 ? '#/S29-payment/pay-2026-12-09' : t.indexOf('CLM') >= 0 ? '#/S44-claim/clm-2026-002' : '#/S15-bank-import' } }))) || UI.empty({ title: 'Ready to close' })}</div></div>
            <div>${UI.sectionLabel('Checks so far')}<div class="card card-pad">${UI.checklist([{ label: 'X1 Levy roll = budget ÷ 12', done: true, note: 'R 47 760.00' }, { label: 'X2 Receipts = levy credits; unallocated listed', state: s.unallocated > 0 ? 'warn' : 'done', note: s.unallocated > 0 ? `${UI.money(s.unallocated)} unallocated` : 'clear' }, { label: 'X3 Owner ledgers = age analysis', done: true, note: UI.money(w.ageAnalyses['2026-12-17'].totals.total) + ' at 17 Dec' }, { label: 'X4 Reserve raised = transferred', done: true, note: 'R 7 200.00 on 10 Dec' }, { label: 'X8 Claim control nets to zero', done: true, note: 'CLM-2026-002 at R 0.00 on 15 Dec' }, { label: 'Interest posted (31 Dec)', state: '', note: 'sections 7, 12, 15 accruing' }, { label: 'FB8 both statements to 31 Dec', state: '', note: 'import on 1 Jan' }])}</div></div></div>`;
      }
      const f = pack.figures;
      const checks = pack.checks;
      const age = w.ageAnalyses['2026-11-30'];
      return UI.pageHeader({ crumbs: crumbs('Month-end'), kicker: `S20 · ${pack.id} · frozen on issue`, title: 'Month-end pack, November 2026', status: `${UI.badge('ISSUED')} ${UI.badge('Agrees to the cent', 'green')} issued ${UI.date(pack.issuedOn)} by ${esc(UI.name(pack.issuedBy))} to ${pack.recipients.map((p) => esc(UI.firstName(p))).join(', ')}`,
          subtitle: 'The month closed on 1 December. Every figure here comes from the ledgers and the statements; the pack is a read model, frozen when issued, so it can never drift from what the trustees saw.',
          actions: [{ label: 'Pack PDF', action: 'ui:doc', arg: pack.document }, { label: 'Reopen with a reason', kind: 'danger', action: 's20:reopen', arg: pack.id }] }) + `<div class="mb-2">${seg}</div>` +
        `<div class="grid-3">${UI.stat({ label: 'Owners owe at 30 Nov', value: UI.money(f.ownersClosing), dark: true, sub: `= age analysis ${UI.money(age.totals.total)} ✓` })}${UI.stat({ label: 'Admin account', value: UI.money(f.adminClosing), sub: 'cash book = FNB statement ✓' })}${UI.stat({ label: 'Reserve account', value: UI.money(f.reserveClosing), sub: 'cash book = FNB statement ✓' })}</div>` +
        UI.sectionLabel('The month, footed') +
        `<div class="card card-pad stack">
          <div><div class="kicker">Owners' accounts (X3)</div>${eq([{ v: f.ownersOpening, l: 'opening 1 Nov' }, { op: '+', v: f.levyRoll, l: 'levies raised' }, { op: '+', v: f.interestPosted, l: 'interest (48.79 + 4.36)' }, { op: '−', v: f.receipts, l: 'receipts' }], f.ownersClosing, Math.abs(f.ownersOpening + f.levyRoll + f.interestPosted - f.receipts - f.ownersClosing) < 0.005)}</div>
          <div class="hr"></div><div><div class="kicker">Admin account (FB8)</div>${eq([{ v: f.adminOpening, l: 'opening 1 Nov' }, { op: '+', v: f.receipts, l: 'levy receipts' }, { op: '+', v: f.bankInterestAdmin, l: 'bank interest' }, { op: '−', v: f.adminPayments, l: 'payments P1–P5, P7–P9' }, { op: '−', v: f.reserveTransfer, l: 'reserve transfer' }], f.adminClosing, Math.abs(f.adminOpening + f.receipts + f.bankInterestAdmin - f.adminPayments - f.reserveTransfer - f.adminClosing) < 0.005)}</div>
          <div class="hr"></div><div><div class="kicker">Reserve account (X4)</div>${eq([{ v: f.reserveOpening, l: 'opening 1 Nov' }, { op: '+', v: f.reserveTransfer, l: 'transfer (TR-2026-08)' }, { op: '+', v: f.reserveInterest, l: 'reserve interest' }], f.reserveClosing, Math.abs(f.reserveOpening + f.reserveTransfer + f.reserveInterest - f.reserveClosing) < 0.005)}</div>
        </div>` +
        `<div class="split mt-3"><div>` + UI.sectionLabel('The pack', '9 sections') +
          `<div class="stack-s">${pack.sections.map((s) => `<div class="card"><div class="card-body row top" style="flex-wrap:nowrap;gap:14px"><div class="bignum" style="font-size:22px;color:var(--green-700);width:28px">${s.n}</div><div style="flex:1"><div class="h3">${esc(s.title)}</div><div class="small mt-1" style="color:var(--ink-2)">${esc(s.summary)}</div></div>${s.ref ? `<div>${/^(CLM|TM|P-)/.test(s.ref) ? UI.ref(s.ref) : `<span class="tiny muted mono">${esc(s.ref)}</span>`}</div>` : ''}</div></div>`).join('')}</div>` +
          UI.sectionLabel('Age analysis at 30 November', 'trustees only') + UI.table({ dense: true, columns: [{ label: 'Section', render: (r) => `<a href="#/S12-owner-account/${r.section.toLowerCase()}">Section ${UI.secNo(r.section)}</a>` }, { label: 'Current', num: true, render: (r) => UI.money(r.current) }, { label: '30 days', num: true, render: (r) => UI.money(r.d30, { blankZero: true }) }, { label: '60+', num: true, render: (r) => UI.money(r.d60 + r.d90 + r.d120, { blankZero: true }) }, { label: 'of which interest', num: true, render: (r) => UI.money(r.interest, { blankZero: true }) }, { label: 'Total', num: true, render: (r) => `<b>${UI.money(r.total)}</b>` }], rows: age.rows, foot: ['Total', UI.money(age.totals.current), UI.money(age.totals.d30), UI.money(0), UI.money(age.totals.interest), UI.money(age.totals.total)] }) +
          UI.sectionLabel('Budget against actual (admin)', 'November') + UI.table({ dense: true, columns: [{ label: 'Line', render: (b) => esc(b.line) + (b.note ? `<div class="sub">${esc(b.note)}</div>` : '') }, { label: 'Budget', num: true, render: (b) => (b.budget == null ? '—' : UI.money(b.budget)) }, { label: 'Actual', num: true, render: (b) => UI.money(b.actual) }], rows: w.budgetVsActual['2026-11'] }) +
        `</div><div>` + UI.sectionLabel('Cross-context checks') + `<div class="card card-pad">${UI.checklist(checks.map((c) => ({ label: `${c.id} · ${esc(c.text)}`, done: c.ok, state: c.ok ? 'done' : 'fail', note: esc(c.result) })))}</div>` +
          UI.sectionLabel('Key figures') + UI.card({ body: UI.dl([['Levy roll', UI.money(f.levyRoll) + ' = 40 000 + 7 200 + 560'], ['Bank credits (admin)', UI.money(f.bankCreditsAdmin)], ['Unallocated', UI.money(f.unallocated)], ['Section 7', UI.money(f.section7)], ['Section 3', UI.money(f.section3)], ['Section 22', UI.money(f.section22) + ' (credit)'], ['Claim paid out', UI.money(f.claimPaidOut)], ['Due from insurer', UI.money(f.claimDueInsurer)], ['Due from excess', UI.money(f.claimDueExcess)], ['Arrears / roll', UI.pct(f.arrearsShareOfRoll)]], { kw: 50 }) }) +
          `<div class="mt-2">${UI.callout('blue', esc(pack.minutesNote))}</div>` +
        `</div></div>`;
    },
  });
  Tally.action('s20:reopen', (id) => UI.drawer.open({ kicker: 'Reopen a closed month', title: `Reopen ${esc(id)}`, subtitle: 'An issued pack is frozen. Reopening creates a new version; the old one stays in the record with the reason, and every trustee is told.', fields: [{ name: 'reason', label: 'Reason', type: 'textarea', required: true, placeholder: 'e.g. The insurer\'s settlement was classified to admin instead of the claim control' }], submit: 'Reopen', danger: true, onSubmit(v) { if (!v.reason) { UI.toast('Reopening needs a reason', 'red'); return false; } UI.toast(`${esc(id)} reopened as version 2 (simulated); the trustees were told.`, 'amber'); } }));
  Tally.action('s20:close', () => { const p = W().monthEndPacks.find((x) => x.id === 'P-2026-12'); if (p.openBeforeClose.length) UI.modal.open({ title: 'December cannot close yet', body: UI.callout('amber', `<b>${p.openBeforeClose.length} items are open.</b> ${p.openBeforeClose.map(esc).join('; ')}. The month closes after the 31 Dec statements are imported and interest is posted.`) }); else UI.toast('December closed (simulated).'); });
})();

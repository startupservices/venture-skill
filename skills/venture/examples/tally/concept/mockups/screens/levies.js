/* screens/levies.js — Money › Levies: S10 Levy roll, S11 Levy run, S12 Owner's account, S13 Levy schedule and notice, S14 Special levy.
 * SAMPLE DATA. Figures come from WORLD.levyRolls / levyRuns / ownerAccounts (generated, to the cent). */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const r2 = (x) => Math.round(x * 100) / 100;
  const PERIODS = ['2026-03', '2026-04', '2026-05', '2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11', '2026-12'];
  const crumbs = (label) => ['Money', { label: 'Levies', go: '#/S10-levy-roll' }].concat(label ? [label] : []);

  /* ---------- S10 Levy roll ---------- */
  Tally.screen({
    id: 'S10-levy-roll', title: 'Levy roll', defaultParam: '2026-12',
    journeys: ['J1 The levy month (step 1 and 9: the roll foots to the budget)'],
    concepts: ['LevyRun', 'Charge (admin, reserve, CSOS levy, adjustment)', 'OwnerAccount', 'LevySchedule'],
    persona: 'Pieter van Wyk, finance trustee. The bookkeeper reads it too.',
    rules: ['STSMA s3(1)-(2)', 'PMR 25(1)', 'PMR 26(1)(a)', 'CSOS Regs reg 11(3)(a)'],
    reads: ['levyRolls[period].rows / totals', 'levyRuns', 'budgets (BUD-2026-27-ADMIN, -RESERVE)', 'sections'],
    notes: 'One row per section: PQ, each charge type, opening, receipts, interest and closing, with totals against the budget. November is the steel-thread month: R 47 760.00 raised, R 46 580.00 received, R 53.15 interest, closing R 2 927.39. December is still open (balance to date, interest posts on 31 Dec). Click a row for the owner\'s account.',
    render(ctx) {
      const p = PERIODS.includes(ctx.param) ? ctx.param : '2026-12';
      const roll = W().levyRolls[p];
      const run = W().levyRuns.find((r) => r.period === p && !r.kind);
      const adjRun = W().levyRuns.find((r) => r.period === p && r.kind);
      const open = !roll.complete && p === '2026-12';
      const rows = roll.rows.slice().sort((a, b) => a.n - b.n);
      const tot = { admin: 0, reserve: 0, csos: 0, adjustment: 0, raised: 0, opening: 0, receipts: 0, interest: 0, closing: 0 };
      rows.forEach((r) => { Object.keys(tot).forEach((k) => { tot[k] = r2(tot[k] + (k === 'closing' ? (open ? r.balanceToDate || 0 : r.closing || 0) : r[k] || 0)); }); });
      const budgetAdmin = p >= '2026-07' ? 40000 : 37666.67;
      const hasAdj = rows.some((r) => r.adjustment);
      const cols = [
        { label: 'Sec', width: '44px', render: (r) => `<b>${r.n}</b>` },
        { label: 'Owner', render: (r) => `${esc(UI.ownerName(r.section))}<div class="sub">${r.area} m² · ${UI.secNo(r.section) === 7 ? 'landlord' : esc((UI.section(r.section) || {}).residentOrLandlord === 'LANDLORD' ? 'landlord' : 'resident')}</div>` },
        { label: 'PQ', num: true, render: (r) => UI.pq(r.pq) },
        { label: 'Admin', num: true, render: (r) => UI.money(r.admin) },
        { label: 'Reserve', num: true, render: (r) => UI.money(r.reserve) },
        { label: 'CSOS', num: true, render: (r) => UI.money(r.csos) },
      ].concat(hasAdj ? [{ label: 'Adjustment', num: true, render: (r) => UI.money(r.adjustment, { blankZero: true }) }] : []).concat([
        { label: 'Opening', num: true, render: (r) => UI.money(r.opening, { blankZero: true }) },
        { label: 'Receipts', num: true, render: (r) => UI.money(r.receipts, { blankZero: true }) },
        { label: 'Interest', num: true, render: (r) => UI.money(r.interest, { blankZero: true }) },
        { label: open ? 'Balance to date' : 'Closing', num: true, render: (r) => { const v = open ? r.balanceToDate : r.closing; return `<b class="${v > 0.005 ? 'warn-text' : v < -0.005 ? 'pos' : ''}">${UI.money(v, { blankZero: true })}</b>${open && r.accruedToDate ? `<div class="sub">+ ${UI.money(r.accruedToDate)} accrued</div>` : ''}`; } },
      ]);
      const foot = ['', '<b>24 sections</b>', '1.0000', UI.money(tot.admin), UI.money(tot.reserve), UI.money(tot.csos)].concat(hasAdj ? [UI.money(tot.adjustment)] : []).concat([UI.money(tot.opening), UI.money(tot.receipts), UI.money(tot.interest), UI.money(tot.closing)]);
      const seg = UI.seg(PERIODS.slice(-6).map((m) => ({ label: UI.date(m + '-01', 'mon'), go: `#/S10-levy-roll/${m}`, active: m === p })));
      return UI.pageHeader({ crumbs: crumbs('Levy roll'), kicker: `S10 · ${UI.date(p + '-01', 'month')} · ${run ? run.id : ''}`, title: `Levy roll, ${UI.date(p + '-01', 'month')}`,
          subtitle: `Every section's charges, receipts and balance. Raised on run ${run ? UI.ref(run.id) : ''} under ${run ? UI.ref(run.basis) : ''}; due ${run ? UI.date(run.dueDate) : ''}${run && run.dueDate !== run.chargeDate ? ' (the 1st was not a business day)' : ''}.`,
          actions: [{ label: 'Export CSV', action: 'levies:export', arg: p }, { label: 'Levy run', go: `#/S11-levy-run/${run ? run.id.toLowerCase() : ''}` }] }) +
        `<div class="row between mb-2">${seg}<span class="small muted">${open ? 'Month open: interest posts on 31 Dec; receipts to 17 Dec' : 'Month closed · pack ' + (p === '2026-11' ? UI.ref('P-2026-11') : p === '2026-10' ? UI.ref('P-2026-10') : 'issued')}</span></div>` +
        UI.stats([
          { label: 'Raised', value: UI.money(tot.raised + tot.adjustment), sub: `admin ${UI.money(tot.admin)} · reserve ${UI.money(tot.reserve)} · CSOS ${UI.money(tot.csos)}` },
          { label: 'Received', value: UI.money(tot.receipts), sub: open ? 'to 17 Dec, at value date' : 'levy receipts at value date' },
          { label: 'Interest posted', value: UI.money(tot.interest), sub: open ? 'posts 31 Dec (TR-2026-07)' : 'TR-2026-07, 1.5% a month' },
          { label: open ? 'Owners owe today' : 'Owners owe at month-end', value: UI.money(tot.closing), tone: tot.closing > 0.005 ? 'amber' : 'green', sub: `opening ${UI.money(tot.opening)} + raised − received + interest`, go: '#/S21-arrears' },
        ]) +
        `<div class="mt-2">${UI.callout(Math.abs(tot.admin - budgetAdmin) < 0.5 ? 'green' : 'amber', `<b>Against the budget.</b> Admin ${UI.money(tot.admin)} against ${UI.money(budgetAdmin)} (budget ÷ 12)${p < '2026-07' ? ': carried over at FY2025/26 levies (PMR 25(3)); the 24 rounded levies total R 37 666.60, R 0.07 a month under budget ÷ 12 through rounding' : ''}. Reserve ${UI.money(tot.reserve)} ${p >= '2026-07' ? '= R 86 400 ÷ 12' : '(carried over)'}. CSOS levy ${UI.money(tot.csos)} is held for CSOS, never income.${hasAdj ? ` Includes the back-dated adjustment ${UI.ref('LR-2026-07ADJ')} for March–June.` : ''}`)}</div>` +
        UI.sectionLabel('Sections', 'click a row for the owner\'s account') +
        UI.table({ columns: cols, rows, foot, dense: true, rowGo: (r) => `#/S12-owner-account/${r.section.toLowerCase()}`, rowClass: (r) => { const v = open ? r.balanceToDate : r.closing; return v > 0.005 ? 'hl' : ''; } }) +
        (adjRun ? `<div class="mt-2">${UI.callout('blue', `<b>${esc(adjRun.id)}:</b> ${esc(adjRun.note || '')}`)}</div>` : '');
    },
  });
  Tally.action('levies:export', (p) => UI.toast(`levy-roll-${p}.csv exported (24 rows + totals; simulated)`));

  /* ---------- S11 Levy run ---------- */
  const draftJanuary = () => {
    const w = W();
    if (w.__draftRun) return w.__draftRun;
    const sched = w.levySchedules.find((s) => s.id === 'LS-FY2026-27');
    const rows = w.sections.map((s) => { const z = sched.perSize.find((x) => x.area === s.floorArea); return { section: s.id, n: s.number, pq: s.registeredPQ, area: s.floorArea, admin: z.admin, reserve: z.reserve, csos: z.csos, total: z.total }; });
    w.__draftRun = { id: 'LR-2027-01', period: '2027-01', chargeDate: '2027-01-01', dueDate: '2027-01-04', basis: 'TR-2026-06', schedule: 'LS-FY2026-27', state: 'DRAFT', rows, admin: 40000, reserve: 7200, csos: 560, total: 47760, charges: 72,
      checks: [
        { id: 'C1', text: 'Sum of PQs = 1.0000', ok: true, result: '8 × 0.0350 + 12 × 0.0425 + 4 × 0.0525 = 1.0000' },
        { id: 'C2', text: 'Admin = approved admin levy R 480 000 ÷ 12', ok: true, result: 'R 40 000.00 (AGM-2026-04, TR-2026-06)' },
        { id: 'C3', text: 'Reserve = R 86 400 ÷ 12 and ≥ the reserve test', ok: true, result: 'R 7 200.00; R 86 400 ≥ max(R 72 000 floor, R 86 400 plan) (RT-2026-27)' },
        { id: 'C4', text: 'CSOS levy = min(R 40, 2% × (admin − R 500)) per section', ok: true, result: 'R 18.00 / R 24.00 / R 32.00 = R 560.00 (admin-only base, CFG-CSOS-BASE)' },
        { id: 'C5', text: 'Total = sum of the 24 sections', ok: true, result: 'R 47 760.00 = 72 charges' },
        { id: 'C6', text: 'One registered owner per section; no transfer pending', ok: 'warn', result: 'Section 1: transfer to Ms Mkhize pending (CLR-2026-001, expected 15 Feb). Charge the registered owners (Mr and Mrs Venter) for January; when the transfer date is recorded, the February levy is split pro rata (STSMA s3(2)).' },
        { id: 'C7', text: 'Only lawful charge types (PMR 25(5))', ok: true, result: 'Admin, reserve and CSOS levy only; no fees, fines or excesses' },
      ] };
    return w.__draftRun;
  };
  const checkRow = (c) => ({ label: `${c.id} · ${esc(c.text)}`, state: c.ok === true ? 'done' : c.ok === 'warn' ? 'warn' : 'fail', note: c.result ? esc(c.result) : '' });

  Tally.screen({
    id: 'S11-levy-run', title: 'Levy run', defaultParam: 'lr-2027-01',
    journeys: ['J1 The levy month (step 1: "Levy run for November ready"; seven checks green; post R 47 760.00)'],
    concepts: ['LevyRun (DRAFT → CHECKED → POSTED, or REVERSED)', 'Charge', 'ChargeType (closed list)', 'LevySchedule', 'due-date rule (model M1)'],
    persona: 'Pieter van Wyk drafts, checks and posts; any trustee can see it.',
    rules: ['STSMA s3(2)', 'PMR 25(1)(b)', 'PMR 25(5)', 'CSOS Regs reg 11(3)(a)', 'Regs reg 2'],
    reads: ['levyRuns', 'levySchedules (LS-FY2026-27)', 'sections', 'ownerships (saleInProgress)', 'reserveTests'],
    notes: 'The next run (January 2027) is drafted ahead and checked; it posts on the charge date. 1 January is a public holiday and 2–3 January a weekend, so the due date is Monday 4 January by the notice\'s rule, not the calendar (model change M1). C6 warns about section 1\'s pending transfer. Posted runs can only be undone by a reversing run with a reason. LR-2026-11 is the steel-thread run.',
    render(ctx) {
      const w = W();
      const id = (ctx.param || 'lr-2027-01').toUpperCase();
      const draft = draftJanuary();
      const run = id === 'LR-2027-01' ? draft : w.levyRuns.find((r) => r.id === id) || draft;
      const isDraft = run === draft;
      const roll = !isDraft && w.levyRolls[run.period];
      const rows = isDraft ? run.rows : roll ? roll.rows.slice().sort((a, b) => a.n - b.n) : [];
      const history = w.levyRuns.slice().reverse();
      const checks = run.checks.map((c) => Object.assign({}, c, { result: c.result || '' }));
      const stateBadge = UI.badge(run.state);
      const actions = isDraft ? [
        run.state === 'DRAFT' ? { label: 'Mark checked', kind: 'primary', action: 'run:check' } : null,
        run.state === 'CHECKED' ? { label: 'Schedule posting for Fri 1 Jan', kind: 'primary', action: 'run:schedule' } : null,
        run.state === 'SCHEDULED' ? { label: 'Cancel schedule', action: 'run:unschedule' } : null,
        { label: 'Post now', action: 'run:post-now', title: 'Charges post on the charge date' },
      ] : [{ label: 'Levy roll for ' + UI.date(run.period + '-01', 'mon'), go: `#/S10-levy-roll/${run.period}` }, { label: 'Reverse with a reason', kind: 'danger', action: 'run:reverse', arg: run.id }];
      return UI.pageHeader({ crumbs: crumbs('Levy run'), kicker: `S11 · ${run.id}${run.kind ? ' · back-dated adjustment' : ''}`, title: `Levy run, ${UI.date(run.period + '-01', 'month')}`, status: `${stateBadge} ${isDraft ? UI.badge('Next run', 'blue') : ''} ${UI.ref(run.basis)} ${UI.ref(run.schedule)}`,
          subtitle: isDraft ? `Drafted from the levy schedule on the approved budget. Charge date ${UI.date(run.chargeDate)}; <b>due ${UI.date(run.dueDate)}</b>: 1 Jan is a public holiday and 2–3 Jan a weekend, so the next business day applies (levy notice LN-2026-06).` : `Posted ${UI.date(run.postedOn)} by ${esc(UI.name(run.postedBy))}; due ${UI.date(run.dueDate)}${run.dueDate !== run.chargeDate ? ' (the 1st was not a business day)' : ''}.`,
          actions }) +
        `<div class="split"><div>` +
          UI.stats([{ label: 'Total', value: UI.money(run.total), sub: `${run.charges} charges` }, { label: 'Admin', value: UI.money(run.admin), size: 'm', sub: 'admin fund' }, { label: 'Reserve', value: UI.money(run.reserve), size: 'm', sub: 'transferred on the 10th' }, { label: 'CSOS levy', value: UI.money(run.csos), size: 'm', sub: 'held for CSOS' }]) +
          UI.sectionLabel('The seven checks', checks.every((c) => c.ok === true) ? 'all green' : 'one warning') + `<div class="card card-pad">${UI.checklist(checks.map(checkRow))}</div>` +
          UI.sectionLabel('Charges by section', `${rows.length} sections × 3 charge types`) +
          UI.table({ dense: true, columns: [{ label: 'Sec', render: (r) => `<b>${r.n}</b>` }, { label: 'Owner', render: (r) => esc(UI.ownerName(r.section)) + (r.n === 1 && isDraft ? ' ' + UI.badge('Transfer pending', 'amber') : '') }, { label: 'PQ', num: true, render: (r) => UI.pq(r.pq) }, { label: 'Admin', num: true, render: (r) => UI.money(r.admin) }, { label: 'Reserve', num: true, render: (r) => UI.money(r.reserve) }, { label: 'CSOS', num: true, render: (r) => UI.money(r.csos) }, { label: 'Total', num: true, render: (r) => `<b>${UI.money(r.total != null ? r.total : r.raised + (r.adjustment || 0))}</b>` }], rows, rowGo: (r) => `#/S12-owner-account/${r.section.toLowerCase()}`, foot: ['', '', '1.0000', UI.money(run.admin), UI.money(run.reserve), UI.money(run.csos), UI.money(run.total)] }) +
        `</div><div>` +
          UI.sectionLabel('Basis') + UI.card({ body: UI.dl([['Raising resolution', UI.ref(run.basis)], ['Budget', `${UI.ref('BUD-2026-27-ADMIN')} ${UI.ref('BUD-2026-27-RESERVE')}`], ['Approved at', UI.ref('AGM-2026-04')], ['Levy notice', UI.ref('LN-2026-06') + ' sent 26 Jun'], ['Interest rule', UI.ref('IR-2026') + ' (TR-2026-07)'], ['Charge types allowed', 'Admin, reserve, EUA, special, CSOS levy, interest, legal costs (taxed), utility recovery, rental, fine (approved rule), consented or ordered debit']], { kw: 45 }) }) +
          UI.sectionLabel('Runs this year') + `<div class="card" style="padding:4px 8px">${[draft].concat(history).map((r) => `<a class="row" href="#/S11-levy-run/${r.id.toLowerCase()}" style="padding:7px 6px;border-bottom:1px dashed var(--line);flex-wrap:nowrap;${r.id === run.id ? 'background:var(--green-50);border-radius:6px' : ''}"><span class="mono small" style="flex:1;color:var(--ink)">${r.id}</span><span class="num small">${UI.money(r.total, { dp: 0 })}</span>${UI.badge(r.state)}</a>`).join('')}</div>` +
          UI.sectionLabel('Hard cases') + `<div class="stack-s small">${UI.callout('blue', '<b>A charge with no basis</b> (an "admin fee") is refused: charge types are a closed list (PMR 25(5)).')}${UI.callout('blue', '<b>A sale mid-month:</b> the run refuses to post to a section with a transfer date inside the month until it is recorded; then each owner is charged pro rata.')}</div>` +
        `</div></div>`;
    },
  });
  Tally.action('run:check', () => { draftJanuary().state = 'CHECKED'; draftJanuary().checkedBy = Tally.personId(); UI.toast('LR-2027-01 checked: six green, one warning noted (section 1 transfer).'); Tally.refresh(); });
  Tally.action('run:schedule', () => { draftJanuary().state = 'SCHEDULED'; UI.toast('LR-2027-01 will post on Fri 1 Jan 2027 at 06:00; owners due Mon 4 Jan.'); Tally.refresh(); });
  Tally.action('run:unschedule', () => { draftJanuary().state = 'CHECKED'; UI.toast('Schedule cancelled; the run stays checked.', 'amber'); Tally.refresh(); });
  Tally.action('run:post-now', () => UI.confirm({ title: 'Post January now?', body: UI.callout('amber', '<b>The charge date is Friday 1 January 2027.</b> Posting before it would put a charge on every owner\'s account two weeks early and start nothing useful: interest only runs from the day after the due date (Mon 4 Jan). Tally posts on the charge date; schedule it instead.'), confirm: 'Schedule for 1 Jan instead', onConfirm() { const r = draftJanuary(); r.state = 'SCHEDULED'; UI.toast('Scheduled for Fri 1 Jan 2027.'); Tally.refresh(); } }));
  Tally.action('run:reverse', (id) => UI.drawer.open({ kicker: 'Reverse a posted run', title: `Reverse ${esc(id)}`, subtitle: 'A posted run is never edited. A reversing run with a reason posts equal and opposite charges, and both stay on every owner\'s statement.', fields: [{ name: 'reason', label: 'Reason', type: 'textarea', required: true, placeholder: 'e.g. Posted with the wrong schedule' }, { name: 'resolution', label: 'Resolution (if the reversal changes what owners owe)', type: 'text', placeholder: 'e.g. TM-2027-01/2' }], submit: 'Draft reversing run', danger: true, onSubmit(v) { if (!v.reason) { UI.toast('A reversal needs a reason', 'red'); return false; } UI.toast(`Reversing run ${esc(id)}-REV drafted (72 charges). It needs a second trustee to confirm (simulated).`, 'amber'); } }));
})();

/* ---------- S12 Owner's account ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const r2 = (x) => Math.round(x * 100) / 100;
  const TYPE = { ADMIN_LEVY: ['Admin levy', 'grey'], RESERVE_LEVY: ['Reserve levy', 'grey'], CSOS_LEVY: ['CSOS levy', 'grey'], RECEIPT: ['Receipt', 'green'], INTEREST: ['Interest', 'amber'], ADJUSTMENT: ['Adjustment', 'blue'] };
  const typeBadge = (e) => { const t = e.adjustment ? ['Back-dated adj.', 'blue'] : TYPE[e.type] || [e.type, 'grey']; return UI.badge(t[0], t[1], { plain: true }); };

  const accountFacts = (secId) => {
    const w = W();
    const acc = w.ownerAccounts[secId];
    const sec = UI.section(secId);
    const ow = UI.ownership(secId);
    const occ = UI.occupancy(secId);
    const age = window.Money.ageRow(secId);
    const rr = window.Money.rollRow(secId);
    const arr = w.arrearsCases.find((c) => c.section === secId);
    const lastAmt = arr && arr.amountAt ? arr.amountAt.find((a) => a.dailyInterest) : null;
    const accrued = rr && rr.accruedToDate != null ? rr.accruedToDate : 0;
    const overdue = age ? Math.max(0, age.total) : 0;
    const daily = lastAmt && acc.balance > 0 ? lastAmt.dailyInterest : overdue > 0 ? r2(window.Money.dailyInterest(overdue) * 10000) / 10000 : 0;
    const owners = ow.owners.map((o) => UI.person(o)).filter(Boolean);
    const svc = owners[0] && owners[0].serviceAddress ? owners[0].serviceAddress : null;
    return { acc, sec, ow, occ, age, rr, arr, accrued, daily, owners, svc };
  };

  Tally.screen({
    id: 'S12-owner-account', title: "Owner's account", defaultParam: 'sec-07',
    journeys: ['J1 The levy month (step 7: interest posted R 48.79 and R 4.36)', 'J4 One missed levy to a CSOS order (section 7)'],
    concepts: ['OwnerAccount', 'Charge', 'Receipt (value date)', 'InterestRule', 'age analysis', 'collection state', 'PaymentArrangement'],
    persona: 'Pieter answering an owner\'s query; Lerato before a decision. Mr Naidoo sees the same lines in his portal (S72).',
    rules: ['PMR 25(7)', 'PMR 21(3)(c)', 'PMR 25(1)(c)', 'PMR 26(1)(a)(iii)', 'PMR 20(2)(a)', 'PMR 4(5)'],
    reads: ['ownerAccounts[SEC-xx].entries / months / balance', 'ageAnalyses["2026-12-17"]', 'levyRolls["2026-12"] (accrued interest)', 'ownerships', 'occupancies', 'people (service address)', 'arrearsCases', 'paymentArrangements', 'reminders', 'finalNotices'],
    notes: 'Every line has its date, value date, type and basis (the resolution and the rule), and a running balance. Interest is shown as posted (monthly) and as accrued to today, with the amount per day. Section 7 is the arrears story; section 3 shows the part payment and R 4.36 of interest; section 22 the R 490 credit; sections 12 and 15 December\'s open accounts. The tenant is shown so it is clear she owes nothing.',
    render(ctx) {
      const w = W();
      const secId = ctx.sectionId() || 'SEC-07';
      const f = accountFacts(secId);
      const n = f.sec.number;
      const tenant = f.occ && f.occ.basis === 'TENANT' ? UI.person(f.occ.occupant) : null;
      const bal = f.acc.balance;
      const filter = Tally.state.s12filter || 'fy';
      let entries = f.acc.entries.slice();
      if (filter === '3m') entries = entries.filter((e) => e.date >= '2026-10-01');
      if (filter === 'nov') entries = entries.filter((e) => e.period === '2026-11' || (e.date >= '2026-11-01' && e.date <= '2026-11-30'));
      const state = f.arr ? f.arr.state : bal < -0.005 ? 'CREDIT' : bal > 0.005 ? 'IN_ARREARS' : 'CURRENT';
      const arrg = f.arr && f.arr.arrangement ? w.paymentArrangements.find((a) => a.id === f.arr.arrangement) : null;
      const sel = `<select class="input" style="width:auto" onchange="Tally.go('#/S12-owner-account/'+this.value)">${w.sections.map((s) => `<option value="${s.id.toLowerCase()}" ${s.id === secId ? 'selected' : ''}>Section ${s.number} · ${esc(UI.ownerName(s.id))}</option>`).join('')}</select>`;
      const statementTab = `<div class="row between mb-2">${UI.seg([{ label: 'This year', action: 's12:filter', arg: 'fy', active: filter === 'fy' }, { label: 'Last 3 months', action: 's12:filter', arg: '3m', active: filter === '3m' }, { label: 'November', action: 's12:filter', arg: 'nov', active: filter === 'nov' }])}<span class="small muted">${entries.length} lines · running balance</span></div>` +
        UI.table({ dense: true, columns: [
          { label: 'Date', render: (e) => `<span class="nowrap">${UI.date(e.date, 'dmy')}</span>${e.valueDate && e.valueDate !== e.date ? `<div class="sub">value ${UI.date(e.valueDate, 'short')}</div>` : e.type === 'RECEIPT' && e.allocatedOn && e.allocatedOn !== e.valueDate ? `<div class="sub">allocated ${UI.date(e.allocatedOn, 'short')}</div>` : ''}` },
          { label: 'Type', render: typeBadge },
          { label: 'Description', render: (e) => `${esc(e.text)}${e.note ? `<div class="sub">${esc(e.note)}</div>` : ''}${e.unrounded ? `<div class="sub">unrounded ${e.unrounded}</div>` : ''}` },
          { label: 'Basis', render: (e) => (e.basis ? UI.ref(e.basis) : e.receipt ? `<span class="tiny muted mono">${esc(e.receipt)}</span>` : '') },
          { label: 'Debit', num: true, render: (e) => UI.money(e.debit, { blankZero: true }) },
          { label: 'Credit', num: true, render: (e) => UI.money(e.credit, { blankZero: true }) },
          { label: 'Balance', num: true, render: (e) => `<b class="${e.balance > 0.005 ? '' : e.balance < -0.005 ? 'pos' : 'muted'}">${UI.money(e.balance)}</b>` },
        ], rows: entries.slice().reverse(), rowClass: (e) => (e.type === 'INTEREST' ? 'hl' : e.simulated ? 'hl' : '') });
      const months = Object.values(f.acc.months);
      const monthsTab = UI.card({ title: 'Closing balance by month', body: UI.bars(months.map((m) => ({ label: UI.date(m.month + '-01', 'mon'), value: Math.max(0, m.closing == null ? bal : m.closing), show: (m.closing == null ? bal : m.closing) > 0.005 ? UI.num(m.closing == null ? bal : m.closing, 0) : '', tone: m.month === '2026-12' ? 'now' : '' })), { height: 120 }) }) +
        `<div class="mt-2">${UI.table({ dense: true, columns: [{ label: 'Month', render: (m) => UI.date(m.month + '-01', 'month') }, { label: 'Opening', num: true, render: (m) => UI.money(m.opening, { blankZero: true }) }, { label: 'Charges', num: true, render: (m) => UI.money(m.charges) + (m.adjustment ? `<div class="sub">incl. adj. ${UI.money(m.adjustment)}</div>` : '') }, { label: 'Receipts', num: true, render: (m) => UI.money(m.receipts, { blankZero: true }) }, { label: 'Interest', num: true, render: (m) => UI.money(m.interest, { blankZero: true }) }, { label: 'Closing', num: true, render: (m) => `<b>${m.closing == null ? UI.money(bal) + '<div class="sub">to date</div>' : UI.money(m.closing, { blankZero: true })}</b>` }], rows: months.slice().reverse() })}</div>`;
      const rem = w.reminders.filter((r) => r.section === secId);
      const fns = w.finalNotices.filter((x) => x.section === secId);
      const coms = w.communications.filter((c) => (c.to || []).some((p) => f.ow.owners.includes(p)));
      const noticesTab = UI.timeline(
        rem.map((r) => ({ date: r.sentOn || r.heldOn, title: r.state === 'SENT' ? `Reminder ${UI.money(r.amount)} by ${(r.channel || '').toLowerCase()}` : 'Reminder held', text: esc(r.outcome || r.reason || ''), tone: r.state === 'SENT' ? 'amber' : 'blue', ref: r.id }))
          .concat(fns.map((x) => ({ date: x.givenOn, title: `Final notice ${UI.money(x.payNow)}`, text: `PMR 25(2) · ${UI.money(x.dailyInterest)} a day · action after ${UI.date(x.actionAfter, 'short')}`, tone: 'red', ref: x.id })))
          .concat(coms.filter((c) => c.kind !== 'FINAL_NOTICE').map((c) => ({ date: c.sentOn, title: esc(c.subject), tone: 'blue', ref: c.id })))
          .sort((a, b) => b.date.localeCompare(a.date))) || UI.empty({ title: 'No notices', text: 'This owner has had no reminders or notices this year.' });
      const arrTab = arrg ? UI.card({ title: `Acknowledgement of debt ${UI.ref(arrg.id)}`, right: UI.badge(arrg.state === 'CURRENT' ? 'On track' : arrg.state, 'green'), body: UI.table({ dense: true, columns: [{ label: '#', key: 'n' }, { label: 'Due', render: (i) => UI.date(i.due) }, { label: 'Amount', num: true, render: (i) => UI.money(i.amount) + (i.plus ? '<div class="sub">+ interest to payment</div>' : '') }, { label: '', render: (i) => UI.badge(i.state) }], rows: arrg.instalments }) + `<div class="small muted mt-2">${esc(arrg.currentLevies)}</div>` }) : UI.empty({ title: 'No arrangement', text: 'Only an account in arrears after a final notice gets an acknowledgement of debt.' });
      const stateLine = f.arr ? `${UI.badge(state)} ${UI.ref(f.arr.id)}${arrg ? ' ' + UI.ref(arrg.id) : ''}` : UI.badge(state);
      return UI.pageHeader({ crumbs: [ 'Money', { label: 'Levies', go: '#/S10-levy-roll' }, "Owner's account"], kicker: `S12 · section ${n} · ${f.sec.floorArea} m² · PQ ${UI.pq(f.sec.registeredPQ)} · reference ${f.sec.reference}`,
          title: `Section ${n} · ${esc(UI.ownerName(secId))}`, status: stateLine,
          actions: [{ label: 'Statement', action: 's12:statement', arg: secId }, { label: 'Full account (PMR 25(7))', action: 's12:full', arg: secId }, { label: 'Add note', action: 's12:note', arg: secId }, f.arr ? { label: 'Arrears file →', kind: 'primary', go: `#/S22-arrears-file/${f.arr.id.toLowerCase()}` } : null] }) +
        `<div class="row mb-2">${sel}<span class="small muted">or search a section number in the top bar</span></div>` +
        UI.stats([
          { label: 'Balance today', value: UI.money(bal), tone: bal > 0.005 ? 'amber' : bal < -0.005 ? 'green' : null, sub: bal < -0.005 ? 'credit, held against the next charge' : bal > 0.005 ? `owed at 17 Dec · ${f.age ? 'current ' + UI.money(f.age.current) + (f.age.d30 ? ' · 30 days ' + UI.money(f.age.d30) : '') : ''}` : 'nothing owed', dark: true },
          { label: 'Interest accrued, not posted', value: UI.money(f.accrued), sub: f.daily ? `${UI.money(f.daily)} a day · posts 31 Dec (TR-2026-07)` : 'nothing accruing', size: 'm' },
          { label: 'Monthly levy', value: UI.money(f.sec.monthlyLevy.total), size: 'm', sub: `admin ${UI.money(f.sec.monthlyLevy.admin)} · reserve ${UI.money(f.sec.monthlyLevy.reserve)} · CSOS ${UI.money(f.sec.monthlyLevy.csos)}` },
          { label: 'Interest this year', value: UI.money(Object.values(f.acc.months).reduce((s, m) => s + (m.interest || 0), 0)), size: 'm', sub: 'posted under TR-2025-04 / TR-2026-07' },
        ]) +
        `<div class="grid-3 mt-3" style="align-items:start"><div>${UI.card({ title: 'Who', body: UI.dl([
            ['Owner' + (f.owners.length > 1 ? 's' : ''), f.ow.owners.map((o) => esc(UI.name(o))).join('<br>') + `<div class="sub muted small">${esc(f.ow.ownerType.replace(/_/g, ' ').toLowerCase())} · since ${UI.date(f.ow.from, 'dmy')}</div>`],
            ['Votes through', esc(UI.name(f.ow.votesThrough)) + (f.arr && f.arr.voteBar === false ? ' · keeps the vote' : '')],
            ['Lives', f.sec.residentOrLandlord === 'LANDLORD' ? `Elsewhere (${esc((f.owners[0] || {}).livesIn || 'not at the section')}); lets the section` : 'At the section'],
            ['Occupier', tenant ? `${esc(tenant.name)} · tenant since ${UI.date(f.occ.from, 'dmy')}` : 'The owner'],
            ['Bondholder', f.ow.bondholders.length ? esc((w.bondholders.find((b) => b.id === f.ow.bondholders[0]) || {}).name) : 'None registered'],
          ], { kw: 36 }) })}</div>
          <div>${UI.card({ title: 'Service address and payment', body: UI.dl([
            ['Serve at', f.svc ? `${f.svc.kind === 'ELECTED_EMAIL' ? `<b>${esc(f.svc.value)}</b><div class="small muted">elected in writing ${UI.date(f.svc.electedOn, 'dmy')} ${UI.docChip(f.svc.evidence, 'election')}</div>` : esc(f.svc.value) + '<div class="small muted">the section (no written election)</div>'}` : '—'],
            ['Pays with', `<span class="mono">${f.sec.reference}</span>`],
            ['Links', `${UI.link('S16-matching/2026-12', 'December allocations')} · ${UI.link('S69-send', 'Send a message')} · ${UI.link('S72-owner-statement', 'What the owner sees')}`],
          ], { kw: 30 }) })}</div>
          <div class="stack-s">${tenant ? UI.callout('green', `<b>${esc(tenant.name)} owes the body corporate nothing.</b> Debts, votes and notices follow the owner; she gets occupier notices at the section only (PMR 4(6)). No arrears letter ever goes to her.`) : ''}
          ${f.arr && f.arr.warnings ? f.arr.warnings.map((x) => UI.callout(x.level === 'OK' ? 'green' : 'amber', `<b>${x.kind === 'IN_DUPLUM' ? 'In duplum' : 'Prescription'}.</b> ${esc(x.text)}`)).join('') : ''}
          ${!tenant && !(f.arr && f.arr.warnings) ? UI.callout('blue', bal < -0.005 ? '<b>A credit stays on the account</b> against the next charge; a refund only by trustee decision (TM-2026-11/4).' : '<b>Interest</b> runs only from the day after the due date, at the bank\'s value date of each payment (model changes M1, M2).') : ''}</div></div>` +
        `<div class="mt-3">${UI.tabs({ id: 's12', tabs: [{ id: 'lines', label: 'Statement lines', count: f.acc.entries.length, content: statementTab }, { id: 'months', label: 'By month', content: monthsTab }, { id: 'notices', label: 'Reminders and notices', count: rem.length + fns.length, content: noticesTab }, { id: 'arr', label: 'Arrangement', content: arrTab }] })}</div>`;
    },
  });
  Tally.action('s12:filter', (v) => { Tally.state.s12filter = v; Tally.state.tabs.s12 = 'lines'; Tally.refresh(); });
  Tally.action('s12:note', (secId) => UI.drawer.open({ kicker: 'Note on the account', title: `Section ${UI.secNo(secId)}`, subtitle: 'Notes are part of the record (Bondi needed six years of them). The owner does not see them.', fields: [{ name: 'channel', label: 'What happened', type: 'select', options: [['CALL', 'Phone call'], ['WHATSAPP', 'WhatsApp'], ['EMAIL', 'Email'], ['IN_PERSON', 'In person']] }, { name: 'text', label: 'Note', type: 'textarea', placeholder: 'e.g. Called Mr Naidoo: instalment 2 will come on 7 Jan with the January levy' }], submit: 'Save note', onSubmit(v) { const arr = W().arrearsCases.find((c) => c.section === secId); if (arr) arr.steps.push({ date: W().meta.today, kind: v.channel, text: v.text || '(note)', by: Tally.personId() }); W().messages.push({ id: 'NOTE-' + Date.now(), at: W().meta.today + 'T20:00', channel: v.channel, from: Tally.personId(), about: secId, text: v.text }); UI.toast(`Note saved on section ${UI.secNo(secId)}${arr ? ' and its arrears file' : ''}.`); Tally.refresh(); } }));
  Tally.action('s12:full', (secId) => UI.toast(`Full and detailed account for section ${UI.secNo(secId)}, 1 Mar 2026 to 17 Dec 2026, generated as PDF (PMR 25(7); simulated).`));
  Tally.action('s12:statement', (secId) => {
    const acc = W().ownerAccounts[secId]; const ent = acc.entries.filter((e) => e.date >= '2026-10-01');
    const open = acc.entries.filter((e) => e.date < '2026-10-01').slice(-1)[0];
    UI.modal.open({ wide: true, title: `Statement · section ${UI.secNo(secId)}`, subtitle: 'October to December 2026 · what the owner receives',
      body: `<div class="paper" style="padding:28px 34px;font-size:13.5px"><div class="sample-stamp">SAMPLE</div><div class="lh"><div><div class="bc">Body Corporate of Mopanie Gardens</div>SS 412/1998 · 27 Mopanie Avenue, Lynnwood, Pretoria</div><div class="right">Statement date 17 Dec 2026<br>Pay with reference <b>${UI.section(secId).reference}</b><br>FNB 62•• ••• 4418, branch 250655</div></div>
        <div><b>${esc(UI.ownerName(secId))}</b><br>Section ${UI.secNo(secId)}</div>
        <table><tr><td>Opening balance 1 Oct 2026</td><td></td><td class="num">${UI.money(open ? open.balance : 0)}</td></tr>${ent.map((e) => `<tr><td>${UI.date(e.date, 'dmy')}</td><td>${esc(e.text)}${e.type === 'INTEREST' ? ' <i>(interest at 1.5% a month on overdue amounts, trustee resolution TR-2026-07 of 25 June 2026)</i>' : ''}</td><td class="num">${e.debit ? UI.money(e.debit) : '−' + UI.money(e.credit).replace('\u2212', '')}</td></tr>`).join('')}<tr class="total"><td colspan="2">Balance at 17 Dec 2026</td><td class="num">${UI.money(acc.balance)}</td></tr></table>
        <div style="font-size:12px;color:#555">Levies are raised under trustee resolution TR-2026-06 on the budget approved at the AGM of 18 June 2026 and are due on the 1st of each month (the next business day if the 1st is not one). Questions or disputes: write to the trustees first (trustees@mopanie.example.co.za); then CSOS.</div></div>`,
      actions: [{ label: 'Close' }, { label: 'Send to the owner\'s service address', kind: 'primary', onClick: () => UI.toast(`Statement emailed to the elected address of section ${UI.secNo(secId)} (simulated); proof kept.`) }] });
  });
})();

/* ---------- S13 Levy schedule and notice, S14 Special levy ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const r2 = (x) => Math.round(x * 100) / 100;

  Tally.screen({
    id: 'S13-levy-schedule', title: 'Levy schedule and notice',
    journeys: ['J3 The AGM (levy notice within 14 days of approval; levy schedule with the CS 2 return)', 'J1 The levy month (the schedule the run draws from)'],
    concepts: ['LevySchedule (CARRIED_FORWARD → APPROVED → NOTIFIED → ADJUSTED → CLOSED)', 'levy notice', 'levy certificate', 'interim increase', 'back-dated adjustment', 'carry-over'],
    persona: 'Pieter (finance) prepares; Lerato (chair) signs the notice.',
    rules: ['PMR 25(1)', 'PMR 25(3)', 'PMR 21(3)(b)', 'STSMA s3(5)', 'PD 2025 cl 14.3'],
    reads: ['levySchedules', 'levyNotices', 'levyCertificates', 'budgets (incl. BUD-2027-28-ADMIN-DRAFT)', 'levyRuns (LR-2026-07ADJ)'],
    notes: 'FY2026/27: carried forward March–June at the old levies (PMR 25(3)), approved at the AGM on 18 June, raised by TR-2026-06 on 25 June, notified 26 June (8 days after approval, inside the 14), adjusted back to March on 1 July. The interim-increase model is live: try a percentage; above 10% Tally refuses (PMR 21(3)(b)).',
    render() {
      const w = W();
      const ls = w.levySchedules.find((s) => s.id === 'LS-FY2026-27');
      const old = w.levySchedules.find((s) => s.id === 'LS-FY2025-26');
      const ln = w.levyNotices.find((n) => n.id === 'LN-2026-06');
      const draft = w.budgets.find((b) => b.id === 'BUD-2027-28-ADMIN-DRAFT');
      const hist = ls.stateHistory.map((h) => ({ date: h.from || h.on, title: UI.badge(h.state), text: h.by ? `by ${UI.ref(h.by)}` : h.notice ? `notice ${UI.ref(h.notice)}` : h.run ? `run ${UI.ref(h.run)}` : 'levies carried over at FY2025/26 rates (PMR 25(3))', tone: 'green' }));
      hist.push({ date: '2027-02-28', title: 'Year-end: optional interim increase (up to 10%)', text: 'Decide by 28 Feb; written trustee resolution and notice (PMR 21(3)(b))', future: true, tone: 'amber' });
      hist.push({ date: '2027-06-17', title: 'AGM 2027: new budgets; levy notice within 14 days', text: 'By Thu 1 Jul 2027 if approved on 17 Jun', future: true });
      const sizes = UI.table({ columns: [{ label: 'Size', render: (r) => `<b>${r.area} m²</b>` }, { label: 'Sections', num: true, key: 'sections' }, { label: 'PQ', num: true, render: (r) => UI.pq(r.pq) }, { label: 'Admin', num: true, render: (r) => UI.money(r.admin) }, { label: 'Reserve', num: true, render: (r) => UI.money(r.reserve) }, { label: 'CSOS levy', num: true, render: (r) => UI.money(r.csos) + `<div class="sub">${esc(r.csosWork || '')}</div>` }, { label: 'Monthly', num: true, render: (r) => `<b>${UI.money(r.total)}</b>` }, { label: 'Was (FY2025/26)', num: true, render: (r) => `<span class="muted">${UI.money(old.perSize.find((x) => x.area === r.area).total)}</span>` }], rows: ls.perSize, foot: ['', '24', '1.0000', UI.money(ls.adminLevyTotal), UI.money(ls.reserveLevyTotal), UI.money(ls.csosLevyTotal), UI.money(ls.monthlyTotal), UI.money(old.monthlyTotal)] });
      const adj = ls.adjustment;
      const certs = w.levyCertificates;
      return UI.pageHeader({ crumbs: ['Money', { label: 'Levies', go: '#/S10-levy-roll' }, 'Levy schedule'], kicker: `S13 · ${ls.id}`, title: 'Levy schedule and notice, FY2026/27', status: `${UI.badge(ls.state)} ${UI.ref(ls.raisingResolution)} ${UI.ref('AGM-2026-04')}`,
          subtitle: `R 47 760.00 a month from 1 July 2026: admin R 40 000.00, reserve R 7 200.00, CSOS levy R 560.00, apportioned by PQ. Due ${esc(ls.dueDateRule.toLowerCase())}.`,
          actions: [{ label: 'Interim increase…', action: 's13:interim' }, { label: 'Send levy certificates', action: 's13:certs' }, { label: 'FY2027/28 notice', action: 's13:next' }] }) +
        UI.stats([{ label: 'Monthly roll', value: UI.money(ls.monthlyTotal), sub: 'from 1 Jul 2026 (+8.1%)' }, { label: 'Notice sent', value: '8 days', sub: 'after approval · limit 14 (PMR 25(1))', tone: 'green' }, { label: 'Back-dated adjustment', value: UI.money(adj.totals.total), sub: `Mar–Jun, charged ${UI.date(adj.charged, 'short')} on ${adj.run}` }, { label: 'Next year (draft)', value: '+10.7%', sub: 'above the 10% interim cap', tone: 'amber' }]) +
        `<div class="split mt-3"><div>` + UI.sectionLabel('Per section size') + sizes +
          UI.sectionLabel('The levy notice', 'PMR 25(1)') + UI.card({ title: `${UI.ref(ln.id)} sent ${UI.date(ln.sentOn)}`, right: UI.badge('SENT'), body: UI.checklist([
            { label: 'What each owner must pay, and that they must pay it', done: ln.statesObligation, note: 'Per-section amounts with each owner\'s certificate' },
            { label: 'Each due date', done: true, note: esc(ln.dueDates) },
            { label: 'The interest rate', done: true, note: esc(ln.interestRate) + ' — without this, interest would have no basis (Monte Carlo)' },
            { label: 'The dispute process', done: true, note: esc(ln.disputeProcess) },
            { label: 'Within 14 days of budget approval', done: true, note: `Approved 18 Jun; deadline ${UI.date(ln.deadline)}; sent ${UI.date(ln.sentOn)} (${ln.daysAfterApproval} days)` },
            { label: 'Delivered to every service address', done: true, note: `${ln.recipients} owners: ${ln.deliveries.email} by elected email, ${ln.deliveries.hand} by hand (${UI.ref(ln.communication)})` },
          ]) + `<div class="row mt-2">${UI.docChip(ln.document, 'Levy notice PDF')} ${UI.docChip('DOC-LC-2026', 'Levy certificates (24)')}</div>` }) +
          UI.sectionLabel('Back-dated adjustment', adj.run) + UI.table({ dense: true, columns: [{ label: 'Size', render: (r) => r.k + ' m²' }, { label: 'Admin', num: true, render: (r) => UI.money(r.admin) }, { label: 'Reserve', num: true, render: (r) => UI.money(r.reserve) }, { label: 'Per section', num: true, render: (r) => `<b>${UI.money(r.total)}</b>` }], rows: Object.entries(adj.perSize).map(([k, v]) => Object.assign({ k }, v)), foot: ['Total (24)', UI.money(adj.totals.admin), UI.money(adj.totals.reserve), UI.money(adj.totals.total)] }) +
          `<div class="mt-2">${UI.callout('blue', `<b>Rounding.</b> ${esc(old.roundingNote)}`)}</div>` +
        `</div><div>` + UI.sectionLabel('The year of this schedule') + `<div class="card card-pad">${UI.timeline(hist)}</div>` +
          UI.sectionLabel('Levy certificates', 'STSMA s3(5)') + `<div class="card card-pad small">${certs.length} certificates issued ${UI.date(certs[0].issuedOn)}: each owner's levy, how it is payable and what has been paid. Re-issued on every change and on request.<div class="mt-2">${UI.meter(24, 24)}</div></div>` +
          UI.sectionLabel('Next year, in draft') + UI.card({ body: UI.table({ dense: true, columns: [{ label: 'Size', render: (r) => r[0] + ' m²' }, { label: 'Now', num: true, render: (r) => UI.money(r[1].now) }, { label: 'Draft', num: true, render: (r) => `<b>${UI.money(r[1].next)}</b>` }], rows: Object.entries(draft.perSection) }) + `<div class="small muted mt-2">${esc(draft.increase)}</div><div class="mt-1">${UI.link('S31-budget', 'Budget (S31) →')}</div>` }) +
        `</div></div>`;
    },
  });
  Tally.action('s13:certs', () => UI.toast('24 levy certificates re-sent to each owner\'s service address (simulated).'));
  Tally.action('s13:next', () => UI.modal.open({ title: 'FY2027/28 levy notice', body: UI.callout('amber', '<b>Not yet.</b> The notice can only be generated from budgets the AGM has approved (planned Thu 17 Jun 2027). Until then levies carry over at today\'s rates from 1 March (PMR 25(3)), unless the trustees resolve an interim increase of up to 10% at year-end (PMR 21(3)(b)).') }));
  Tally.action('s13:interim', () => {
    const sched = W().levySchedules.find((s) => s.id === 'LS-FY2026-27');
    const calc = (pct) => sched.perSize.map((z) => ({ area: z.area, now: z.total, adminNew: r2(z.admin * (1 + pct / 100)), reserveNew: r2(z.reserve * (1 + pct / 100)) }));
    const table = (pct) => (pct > 10 ? UI.callout('red', `<b>${pct}% is above the 10% an interim increase may be (PMR 21(3)(b)).</b> Anything more waits for the AGM-approved budget.`) : UI.table({ dense: true, columns: [{ label: 'Size', render: (r) => r.area + ' m²' }, { label: 'Now', num: true, render: (r) => UI.money(r.now) }, { label: 'From 1 Mar 2027', num: true, render: (r) => { const csos = Math.min(40, r2(0.02 * (r.adminNew - 500))); return `<b>${UI.money(r2(r.adminNew + r.reserveNew + csos))}</b>`; } }], rows: calc(pct) }));
    UI.drawer.open({ kicker: 'Interim increase · PMR 21(3)(b)', title: 'Interim increase from 1 March 2027', subtitle: 'At year-end the trustees may increase levies by up to 10% by written resolution, pending the new budget, to shrink the back-dated adjustment. The draft budget needs +10.7%.',
      body: UI.field({ name: 'pct', label: 'Increase (%)', type: 'number', value: 10, step: '0.1' }) + '<div id="interim-out"></div>' + UI.callout('blue', 'The CSOS levy follows the new admin levy (2% of admin above R 500, capped at R 40).'),
      submit: 'Draft the written resolution', onOpen(d) { const inp = d.querySelector('[name=pct]'); const out = d.querySelector('#interim-out'); const upd = () => { out.innerHTML = table(Number(inp.value || 0)); }; inp.addEventListener('input', upd); upd(); },
      onSubmit(v) { if (Number(v.pct) > 10) { UI.toast('Above 10%: not allowed as an interim increase (PMR 21(3)(b))', 'red'); return false; } UI.toast(`Round robin drafted: interim increase of ${esc(v.pct)}% from 1 Mar 2027, for all three trustees to sign (simulated).`); } });
  });

  /* ---------- S14 Special levy ---------- */
  const apportion = (amount) => [[70, 8, 0.035], [85, 12, 0.0425], [105, 4, 0.0525]].map(([a, c, pq]) => ({ area: a, count: c, pq, each: r2(amount * pq) }));
  Tally.screen({
    id: 'S14-special-levy', title: 'Special levy', defaultParam: 'sl-2026-01',
    journeys: ['C17 Special levies & improvements', 'J3 The AGM (when the plan item falls due and is short)'],
    concepts: ['SpecialLevy', 'Charge (SPECIAL_LEVY)', 'trustee resolution (written)', 'apportionment by PQ'],
    persona: 'Pieter and Lerato. Owners see the result on their statement with the resolution and the purpose.',
    rules: ['PMR 21(3)(a)', 'STSMA s3(3)-(4)', 'STSMA s3(2)', 'PMR 25(5)'],
    reads: ['specialLevies (SL-2026-01)', 'sections (PQ)', 'resolutions (TM-2026-10/3)', 'incidents (INC-2026-028)'],
    notes: 'The boundary wall (SL-2026-01) was considered and not raised: the engineer said it could wait, so it went into the 2027 plan instead. The builder below is live: change the amount and the apportionment by PQ recalculates and foots. Tick "top up an overspent line" and Tally refuses with the rule (a special levy is for a necessary expense that cannot wait, not an overrun).',
    render() {
      const sl = W().specialLevies[0];
      const ap = apportion(sl.amount);
      return UI.pageHeader({ crumbs: ['Money', { label: 'Levies', go: '#/S10-levy-roll' }, 'Special levy'], kicker: `S14 · ${sl.id}`, title: 'Raise a special levy lawfully', status: `${UI.badge(sl.state)} ${UI.ref('TM-2026-10/3')} ${UI.ref('INC-2026-028')}`, subtitle: 'A levy other than the budgeted ones, raised by written trustee resolution for a necessary expense that cannot reasonably wait for the next budget; due when the resolution passes, or in the instalments it sets.' }) +
        `<div class="split"><div>` +
          UI.card({ label: 'Considered at TM-2026-10 · not raised', title: esc(sl.purpose), right: UI.money(sl.amount), body: `<div class="small"><b>Necessity.</b> ${esc(sl.necessity)}</div><div class="small mt-2"><b>Decision.</b> ${esc(sl.decision)}</div><div class="mt-2">${UI.table({ dense: true, columns: [{ label: 'Size', render: (r) => r.area + ' m²' }, { label: 'Sections', num: true, key: 'count' }, { label: 'Each', num: true, render: (r) => UI.money(r.each) }, { label: 'Total', num: true, render: (r) => UI.money(r.each * r.count) }], rows: ap, foot: ['', '24', '', `<b>${UI.money(ap.reduce((s, r) => s + r.each * r.count, 0))}</b>`] })}</div><div class="small muted mt-1">${esc(sl.apportionment.check)} · in ${sl.instalments} instalments if raised</div>` }) +
          UI.sectionLabel('Draft a special levy') +
          `<div class="card card-pad" id="sl-builder">${UI.fields([
            { name: 'purpose', label: 'Purpose', type: 'text', value: 'Emergency repair: storm-damaged roof sheeting, block C' },
            { name: 'amount', label: 'Amount (R)', type: 'number', value: 24000, step: '0.01' },
            { name: 'instalments', label: 'Instalments', type: 'select', value: 2, options: [[1, 'Once, due on the resolution'], [2, 'Two monthly instalments'], [3, 'Three monthly instalments']] },
          ])}
          <div class="field"><span class="lab">Why it cannot wait for the next budget</span>
            <label class="row small"><input type="checkbox" name="necessary" checked> Necessary expense (safety, significant loss, or an order)</label>
            <label class="row small"><input type="checkbox" name="cannotwait" checked> Cannot reasonably wait for the FY2027/28 budget (AGM June 2027)</label>
            <label class="row small"><input type="checkbox" name="overrun"> It tops up an overspent budget line</label></div>
          <div id="sl-out"></div>
          <div class="row mt-2">${UI.button({ label: 'Draft the written trustee resolution', kind: 'primary', action: 's14:draft' })}</div></div>` +
        `</div><div>` + UI.sectionLabel('The rules') + `<div class="stack-s">${UI.callout('blue', '<b>Who decides.</b> The trustees, by written resolution (PMR 21(3)(a)); owners often believe a general meeting must, which is wrong.')}${UI.callout('blue', '<b>When it is due.</b> When the resolution passes, or in the instalments it sets (STSMA s3(3)–(4)).')}${UI.callout('amber', '<b>Not for an overrun.</b> A special levy is not a top-up for an overspent line (money.md §3.4, Intersect 2021); the lawful routes are the next budget, the reserve for a plan item, or an urgent-spend resolution.')}${UI.callout('blue', '<b>Apportionment.</b> By PQ (or levy quota), the same way as the levies; each owner\'s statement shows the resolution and the purpose.')}</div>` +
          UI.sectionLabel('Alternatives Tally shows') + `<div class="card card-pad small">${UI.checklist([{ label: 'Defer with reasons and monitor', done: true, note: 'What the trustees chose for the wall (tell-tales, monthly check)' }, { label: 'Fund from the reserve for a plan item', note: 'Needs a resolution and an MRRP item (PMR 24(5)); wall added to MRRP-2027-DRAFT' }, { label: 'Borrow by special resolution', note: 'STSMA s4(e)' }])}</div>` +
        `</div></div>`;
    },
    mount(el) {
      const b = el.querySelector('#sl-builder'); if (!b) return;
      const out = b.querySelector('#sl-out');
      const upd = () => {
        const v = UI.formValues ? (() => { const o = {}; b.querySelectorAll('input,select').forEach((i) => { o[i.name] = i.type === 'checkbox' ? i.checked : i.value; }); return o; })() : {};
        if (v.overrun) { out.innerHTML = UI.callout('red', '<b>Refused.</b> A special levy may not top up an overspent line: it is only for a necessary expense that cannot reasonably wait for the next budget (PMR 21(3)(a)). Use the next budget or a reserve resolution for a plan item.'); return; }
        if (!v.necessary || !v.cannotwait) { out.innerHTML = UI.callout('amber', '<b>Not yet a special levy.</b> Both necessity and urgency must be recorded in the resolution, with the evidence (a quote, an engineer\'s note, an order).'); return; }
        const amt = Number(v.amount || 0); const ap = apportion(amt); const total = ap.reduce((s, r) => s + r.each * r.count, 0); const n = Number(v.instalments || 1);
        out.innerHTML = UI.table({ dense: true, columns: [{ label: 'Size', render: (r) => r.area + ' m² × ' + r.count }, { label: 'PQ', num: true, render: (r) => UI.pq(r.pq) }, { label: 'Each owner', num: true, render: (r) => `<b>${UI.money(r.each)}</b>` }, { label: n > 1 ? `Per instalment (${n})` : 'Due on passing', num: true, render: (r) => UI.money(r2(r.each / n)) }], rows: ap, foot: ['Total', '1.0000', UI.money(total), ''] }) + `<div class="small mt-1 ${Math.abs(total - amt) < 0.005 ? 'pos' : 'warn-text'}">${Math.abs(total - amt) < 0.005 ? '✓ Foots to the cent.' : `Rounding: ${UI.money(r2(total - amt))} to place by the rounding policy (largest-PQ section).`}</div>`;
      };
      b.addEventListener('input', upd); b.addEventListener('change', upd); upd();
    },
  });
  Tally.action('s14:draft', () => { const b = document.querySelector('#sl-builder'); if (b && b.querySelector('[name=overrun]').checked) { UI.toast('Refused: a special levy cannot top up an overspent line (PMR 21(3)(a)).', 'red'); return; } UI.toast('Written trustee resolution drafted and sent as a round robin to all three trustees (simulated).'); });
})();

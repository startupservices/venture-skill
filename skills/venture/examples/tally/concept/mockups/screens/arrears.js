/* screens/arrears.js — Money › Arrears: S21 Arrears, S22 Arrears file, S23 Final notice, S24 Payment arrangement,
 * S25 CSOS application, S26 Clearance, S27 Collection policy and interest.
 * SAMPLE DATA. Reads WORLD.ageAnalyses, arrearsCases, reminders, finalNotices, deliveries, paymentArrangements,
 * csosApplications, clearances, collectionPolicy, interestRules. Everything done here changes WORLD in memory only. */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const r2 = (x) => Math.round(x * 100) / 100;
  const crumbs = (label) => ['Money', { label: 'Arrears', go: '#/S21-arrears' }].concat(label ? [label] : []);
  const P = (ctx) => String(ctx.param || '').toUpperCase();
  const caseFor = (secId) => W().arrearsCases.find((c) => c.section === secId && c.state !== 'SETTLED');
  const lastAmount = (c) => (c && c.amountAt && c.amountAt.length ? c.amountAt[c.amountAt.length - 1] : null);
  const AGE_DATES = [['2026-12-17', 'Today, 17 Dec'], ['2026-11-30', '30 Nov (month-end)'], ['2026-10-31', '31 Oct']];
  const STEP = {
    CHARGE_UNPAID: ['amber', 'Levy unpaid'], CHARGE: ['', 'Levy charged'], REMINDER: ['blue', 'Reminder'], CALL: ['', 'Call'], INTEREST: ['', 'Interest posted'],
    FINAL_NOTICE: ['red', 'Final notice (PMR 25(2))'], NOTICE_EXPIRED: ['red', 'Notice expired unpaid'], DECISION: ['blue', 'Trustees decided'], OFFER: ['blue', 'Arrangement offered'],
    PACK_PREPARED: ['', 'CSOS pack prepared, held'], ARRANGEMENT_SIGNED: ['green', 'Acknowledgement of debt signed'], PAYMENT: ['green', 'Payment'], HOLD: ['amber', 'Steps held'],
    EMAIL: ['', 'Email'], WHATSAPP: ['', 'WhatsApp'], NOTE: ['', 'Note'], AGENDA: ['blue', 'On the agenda'], HANDOVER: ['red', 'Handed over'],
  };
  const nextStepText = (secId) => {
    const c = caseFor(secId);
    if (c && c.hold) return `${UI.badge('HELD')} held: ${UI.ref(c.hold)} could be this owner's`;
    if (c && c.next) return `${UI.date(c.next.date, 'short')}: ${esc(c.next.text)}`;
    return '<span class="muted">—</span>';
  };

  /* ---------- S21 Arrears ---------- */
  Tally.screen({
    id: 'S21-arrears', title: 'Arrears', defaultParam: '2026-12-17',
    journeys: ['J1 The levy month (step 6: reminders on the second business day, held where a payment may be waiting)', 'J2 The owner who stops paying (section 7)'],
    concepts: ['AgeAnalysis', 'ArrearsCase (CURRENT → IN_ARREARS → FINAL_NOTICE → DECISION_DUE → UNDER_ARRANGEMENT | CSOS → SETTLED)', 'Reminder (SENT | HELD)', 'CollectionPolicy CP-2026'],
    persona: 'Pieter van Wyk sends reminders and final notices under delegation D3; Lerato sees the totals and the decisions due.',
    rules: ['PMR 25(2) final notice', 'PMR 21(3)(c) interest', 'Reminders wait for unallocated (M3)', 'Never in the owners\' group'],
    reads: ['ageAnalyses["2026-12-17" | "2026-11-30" | "2026-10-31"]', 'arrearsCases', 'reminders', 'unallocatedReceipts', 'collectionPolicy'],
    notes: 'The age analysis is the figure an owner, an auditor and a CSOS adjudicator will all ask for, so it is first. Switch the date to see 31 Oct (one month behind) and 30 Nov (the month-end figure R 2 927.39, with section 22\'s credit). "Send reminders" sends to every overdue account except those held while an unallocated receipt might be theirs (section 15). Nothing about an owner\'s debt is ever sent to the tenant or the owners\' group.',
    render(ctx) {
      const w = W();
      const at = AGE_DATES.some(([d]) => d === ctx.param) ? ctx.param : '2026-12-17';
      const a = w.ageAnalyses[at];
      const today = at === '2026-12-17';
      const rows = a.rows.slice().sort((x, y) => y.total - x.total);
      const debt = rows.filter((r) => r.total > 0);
      const open = w.arrearsCases.filter((c) => c.state !== 'SETTLED');
      const held = w.reminders.filter((x) => x.state === 'HELD');
      const over30 = r2(a.totals.d30 + a.totals.d60 + a.totals.d90 + a.totals.d120);
      const cols = [
        { label: 'Section', render: (r) => `<b>${UI.secNo(r.section)}</b>` },
        { label: 'Owner', render: (r) => esc(UI.ownerName(r.section)) },
        { label: 'Current', num: true, render: (r) => UI.money(r.current, { blankZero: true }) },
        { label: '30 days', num: true, render: (r) => UI.money(r.d30, { blankZero: true }) },
        { label: '60', num: true, render: (r) => UI.money(r.d60, { blankZero: true }) },
        { label: '90', num: true, render: (r) => UI.money(r.d90, { blankZero: true }) },
        { label: '120+', num: true, render: (r) => UI.money(r.d120, { blankZero: true }) },
        { label: 'Total', num: true, render: (r) => `<b class="${r.total < 0 ? 'pos' : ''}">${UI.money(r.total)}</b>` },
        { label: 'Status', render: (r) => (r.total < 0 ? UI.badge('CREDIT') : UI.badge(today ? (UI.section(r.section).collectionState || 'IN_ARREARS') : (r.d30 > 0 ? 'FINAL_NOTICE' : 'IN_ARREARS'))) },
      ];
      if (today) cols.push({ label: 'Next step', render: (r) => `<span class="small">${nextStepText(r.section)}</span>` });
      const table = UI.table({ columns: cols, rows, rowGo: (r) => (caseFor(r.section) && r.total > 0 ? `#/S22-arrears-file/${caseFor(r.section).id.toLowerCase()}` : `#/S12-owner-account/${r.section.toLowerCase()}`),
        rowClass: (r) => (r.d30 > 0 ? 'hl-red' : ''),
        foot: ['', `<b>${rows.length} accounts</b>`, UI.money(a.totals.current), UI.money(a.totals.d30, { blankZero: true }), UI.money(a.totals.d60, { blankZero: true }), UI.money(a.totals.d90, { blankZero: true }), UI.money(a.totals.d120, { blankZero: true }), `<b>${UI.money(a.totals.total)}</b>`, ''].concat(today ? [''] : []),
        empty: 'Nobody owes anything at this date.' });
      const recent = w.reminders.slice().sort((x, y) => String(y.sentOn || y.heldOn).localeCompare(String(x.sentOn || x.heldOn))).slice(0, 8);
      return UI.pageHeader({ crumbs: crumbs(), kicker: 'S21 · arrears', title: 'Who owes, and what happens next',
        subtitle: `${UI.plural(debt.length, 'owner')} behind at ${UI.date(at, 'long')}. One file per owner, every step dated, every figure traceable to the statement.`,
        actions: [{ label: 'Send reminders…', kind: 'primary', action: 'arr:remind' }, { label: 'Collection policy', go: '#/S27-collection-policy' }] }) +
        `<div class="row mb-2">${UI.seg(AGE_DATES.map(([d, l]) => ({ label: l, go: `#/S21-arrears/${d}`, active: d === at })))}</div>` +
        UI.stats([
          { label: 'Owners owe, net', value: UI.money(a.totals.total), dark: true, sub: `${UI.money(debt.reduce((s, r) => s + r.total, 0))} owed, ${UI.money(rows.filter((r) => r.total < 0).reduce((s, r) => s + r.total, 0), { blankZero: true }) || 'no'} credits` },
          { label: 'More than 30 days', value: UI.money(over30), tone: over30 > 0 ? 'red' : 'green', sub: over30 > 0 ? 'final-notice territory under CP-2026' : 'nobody past 30 days' },
          { label: 'Open files', value: String(open.length), sub: open.map((c) => UI.secNo(c.section)).join(', ') ? `sections ${open.map((c) => UI.secNo(c.section)).join(', ')}` : '', go: open[0] ? `#/S22-arrears-file/${open[0].id.toLowerCase()}` : null },
          { label: 'Reserve levy unpaid', value: UI.money(a.reserveLevyUnpaidTotal || 0), tone: 'amber', sub: 'part of the arrears that belongs to the reserve fund (owed to it from admin)' },
        ]) +
        (today && held.length ? UI.callout('amber', `<b>Held.</b> ${held.map((x) => `Section ${UI.secNo(x.section)}: ${esc(x.reason)}`).join(' ')} ${UI.ref('UNR-2026-12-01')} <a href="#/S17-unallocated">Look at it →</a>`) : '') +
        UI.sectionLabel(`Age analysis at ${UI.date(at, 'long')}`, 'oldest debt in the right-hand columns · click a row for the file') + table +
        (today ? `<div class="grid-2 mt-3"><div>${UI.sectionLabel('Decisions and dates coming up')}${UI.timeline(open.filter((c) => c.next || c.hold).map((c) => ({ date: c.next ? c.next.date : w.meta.today, title: `Section ${UI.secNo(c.section)} · ${esc(UI.name(c.person))}`, text: c.next ? esc(c.next.text) : 'Held until the payer of UNR-2026-12-01 confirms', ref: c.id, tone: c.hold ? 'amber' : c.state === 'UNDER_ARRANGEMENT' ? 'blue' : 'amber', future: true })))}
          ${w.arrearsCases.filter((c) => c.tallyAdvice && c.state !== 'SETTLED').map((c) => UI.callout('blue', `<b>What the wait costs, section ${UI.secNo(c.section)}.</b> ${esc(c.tallyAdvice)} ${UI.button({ label: 'See the draft notice', size: 'small', go: '#/S23-final-notice/draft-sec-12' })}`)).join('')}</div>
          <div>${UI.sectionLabel('Reminders sent and held', 'by email or WhatsApp to the owner only')}${UI.table({ dense: true, columns: [{ label: 'Date', render: (x) => UI.date(x.sentOn || x.heldOn, 'short') }, { label: 'Sec', num: true, render: (x) => UI.secNo(x.section) }, { label: 'How', render: (x) => esc((x.channel || '—').toLowerCase()) }, { label: 'Amount', num: true, render: (x) => (x.amount ? UI.money(x.amount) : '') }, { label: 'State', render: (x) => UI.badge(x.state) }, { label: 'Outcome', render: (x) => `<span class="small muted">${esc(x.outcome || x.reason || '')}</span>` }], rows: recent })}</div></div>` : UI.callout('blue', `This is the analysis as it stood at ${UI.date(at, 'long')}; it is kept exactly as it was printed in that month's pack. ${UI.link('S20-month-end/' + (at === '2026-11-30' ? 'p-2026-11' : 'p-2026-10'), 'Open the month-end pack →')}`));
    },
  });

  Tally.action('arr:remind', () => {
    const w = W();
    const a = w.ageAnalyses['2026-12-17'];
    const due = a.rows.filter((r) => r.total > 0);
    const isHeld = (s) => w.reminders.some((x) => x.section === s && x.state === 'HELD');
    const already = (s) => w.reminders.some((x) => x.section === s && x.state === 'SENT' && (x.sentOn || '') >= '2026-12-02');
    const body = `<p class="small muted">Step 1 of ${UI.ref('CP-2026')}: a short, polite reminder to the owner's service address. The tenant is never told about the owner's debt.</p>` +
      UI.checklist(due.map((r) => {
        const c = caseFor(r.section); const p = c ? c.person : null;
        const hold = isHeld(r.section);
        const arr = c && c.state === 'UNDER_ARRANGEMENT';
        return { state: hold ? 'warn' : arr ? '' : 'done', label: `Section ${UI.secNo(r.section)} · ${esc(UI.ownerName(r.section))} · ${UI.money(r.total)}`,
          note: hold ? 'Held: an unallocated receipt may be this owner\'s (M3). Not sent.' : arr ? 'Under an arrangement: the next reminder is for the instalment on 7 Jan, not now.' : `${already(r.section) ? 'Reminded on 3 Dec; this is a second reminder. ' : ''}To ${esc(p ? (UI.person(p).serviceAddress || {}).value || '' : '')}` };
      }));
    UI.drawer.open({ kicker: 'Arrears', title: 'Send reminders', body, submit: 'Send', onSubmit: (v, close) => {
      const sendTo = due.filter((r) => !isHeld(r.section) && !(caseFor(r.section) && caseFor(r.section).state === 'UNDER_ARRANGEMENT'));
      sendTo.forEach((r, i) => { const c = caseFor(r.section); w.reminders.push({ id: `REM-2026-12-S${i + 1}`, section: r.section, owner: r.owner, sentOn: w.meta.today, channel: 'EMAIL', amount: r.total, dueDate: '2026-12-01', state: 'SENT', outcome: 'Sent just now (sample)' }); if (c) c.steps.push({ date: w.meta.today, kind: 'REMINDER', text: `Second reminder by email, ${UI.money(r.total)}`, by: Tally.personId() }); });
      close(); UI.toast(`${UI.plural(sendTo.length, 'reminder')} sent; ${UI.plural(due.length - sendTo.length, 'account')} skipped (held or under arrangement).`); Tally.refresh();
    } });
  });

  /* ---------- S22 Arrears file ---------- */
  Tally.screen({
    id: 'S22-arrears-file', title: 'Arrears file', defaultParam: 'arr-2026-007',
    journeys: ['J2 The owner who stops paying: reminder, call, final notice, decision, acknowledgement of debt, CSOS pack held'],
    concepts: ['ArrearsCase', 'CaseStep', 'FinalNotice', 'PaymentArrangement (AOD)', 'CsosApplication', 'in duplum and prescription warnings'],
    persona: 'Pieter van Wyk keeps the file; the trustees decide at step 3 by minuted resolution (TM-2026-11/3).',
    rules: ['PMR 25(2)', 'PMR 25(4) legal costs', 'PMR 25(7) statement history', 'PMR 20(2)(a) vote', 'CSOS Act s39(1)(e), s40', 'Prescription Act s14'],
    reads: ['arrearsCases[id]', 'finalNotices', 'paymentArrangements', 'csosApplications', 'ownerAccounts[section]', 'collectionPolicy.steps'],
    notes: 'One file per owner: every step with its date, who did it and the document, so that the CSOS pack writes itself. Try ARR-2026-012 (section 12: the wait under Mopanie\'s policy, with a draft notice) and ARR-2026-015 (section 15: held while the Menlyn Rentals payment is checked). "Add a step" logs a call, email or note; "Put on the agenda" makes it a decision for the next trustee meeting.',
    render(ctx) {
      const w = W();
      const c = w.arrearsCases.find((x) => x.id === P(ctx)) || w.arrearsCases[0];
      const sec = UI.section(c.section); const acc = w.ownerAccounts[c.section];
      const amt = lastAmount(c);
      const daily = amt && amt.dailyInterest ? amt.dailyInterest : 0;
      const fn = w.finalNotices.find((f) => f.section === c.section);
      const aod = c.arrangement ? w.paymentArrangements.find((p) => p.id === c.arrangement) : null;
      const pack = c.csosPack ? w.csosApplications.find((p) => p.id === c.csosPack) : null;
      const owner = UI.person(c.person);
      const tl = c.steps.slice().map((s) => ({ date: s.date, by: s.by, title: (STEP[s.kind] || ['', s.kind])[1], text: esc(s.text), ref: s.ref, tone: (STEP[s.kind] || [''])[0] }));
      if (c.next) tl.push({ date: c.next.date, title: 'Next', text: esc(c.next.text), tone: 'blue', future: true });
      const others = w.arrearsCases.filter((x) => x.id !== c.id);
      return UI.pageHeader({ crumbs: crumbs(c.id), kicker: `S22 · arrears file · opened ${UI.date(c.openedOn, 'short')}`,
        title: `Section ${sec.number} · ${esc(owner.name)}`,
        subtitle: `${esc(owner.note || '')}`,
        status: `${UI.badge(c.state)} ${c.hold ? UI.badge('HELD') : ''} ${UI.ref(c.id)} ${aod ? UI.ref(aod.id) : ''} ${fn ? UI.ref(fn.id) : ''} ${pack ? UI.ref(pack.id) : ''}`,
        actions: [{ label: 'Add a step…', action: 'arr:step', arg: c.id }, { label: 'Put on the agenda', action: 'arr:agenda', arg: c.id }, { label: 'Owner\'s account', go: `#/S12-owner-account/${c.section.toLowerCase()}` }] }) +
        `<div class="row mb-2">${UI.seg(w.arrearsCases.map((x) => ({ label: `Section ${UI.secNo(x.section)}`, go: `#/S22-arrears-file/${x.id.toLowerCase()}`, active: x.id === c.id })))}</div>` +
        UI.stats([
          { label: `Owes at ${UI.date(amt.date, 'short')}`, value: UI.money(Math.max(0, acc.balance)), dark: true, sub: amt.interestAccruedNotPosted ? `plus interest accrued, not yet posted: ${UI.money(amt.interestAccruedNotPosted)}` : '' },
          { label: 'Interest a day', value: UI.money(daily), sub: 'at 1.5% a month (TR-2026-07), changes with the days in the month', tone: daily > 0 ? 'amber' : '' },
          { label: 'Legal costs so far', value: UI.money((c.costsSoFar || {}).legal || 0), sub: (c.costsSoFar || {}).note || 'none incurred; only taxed or agreed costs may be debited (PMR 25(4))', tone: 'green' },
          { label: 'Next date', value: c.next ? UI.date(c.next.date, 'short') : c.hold ? 'Held' : '—', sub: c.next ? esc(c.next.text) : c.hold ? 'until the payer confirms' : '' },
        ]) +
        (c.hold ? UI.callout('amber', `<b>Further steps are held.</b> ${UI.ref(c.hold)} (Menlyn Rentals, ${UI.money(2030)}, 4 Dec) is probably this section's December levy. ${esc((amt && amt.note) || '')} <a href="#/S17-unallocated">Resolve it in Unallocated →</a>`) : '') +
        (c.tallyAdvice ? UI.callout('blue', `<b>Tally's advice.</b> ${esc(c.tallyAdvice)} ${UI.button({ label: 'Open the draft final notice', size: 'small', go: '#/S23-final-notice/draft-sec-12' })}`) : '') +
        `<div class="split mt-3"><div>${UI.sectionLabel('What happened, in order', `${c.steps.length} steps`)}${UI.timeline(tl)}</div><div class="stack">` +
        UI.card({ label: 'Amounts', title: 'The debt over time', body: UI.table({ dense: true, columns: [{ label: 'At', render: (x) => `<span style="white-space:nowrap">${UI.date(x.date, 'short')}</span>` }, { label: 'Owed', num: true, render: (x) => UI.money(x.amount) }, { label: 'Interest', num: true, render: (x) => (x.interest != null ? UI.money(x.interest) : x.interestAccruedNotPosted != null ? `${UI.money(x.interestAccruedNotPosted)}<div class="tiny muted">accrued</div>` : '') }], rows: c.amountAt }) +
          '<div class="small muted mt-1">Allocation order: interest, then legal costs, then the oldest unpaid levy (CP-2026).</div>' }) +
        UI.card({ label: 'Warnings', title: 'Checked every night', body: UI.checklist((c.warnings || [{ kind: 'IN_DUPLUM', text: 'Interest is tiny against capital; far below the in duplum cap', level: 'OK' }, { kind: 'PRESCRIPTION', text: 'Oldest unpaid instalment: December 2026; prescribes December 2029', level: 'OK' }]).map((x) => ({ done: x.level === 'OK', state: x.level === 'OK' ? 'done' : 'warn', label: x.kind === 'IN_DUPLUM' ? 'In duplum (interest may not exceed capital)' : 'Prescription (3 years)', note: esc(x.text) })).concat([{ done: true, label: 'Vote', note: esc(c.voteNote || 'Keeps the vote: arrears alone never remove it (PMR 20(2)(a)).') }, { done: true, label: 'Tenant not told', note: c.tenant ? `${esc(UI.name(c.tenant))} rents the section; nothing about this debt goes to her (PMR 4(6)).` : 'No tenant on this section.' }])) }) +
        (aod ? UI.card({ label: 'Arrangement', title: `${UI.ref(aod.id)} ${UI.badge(aod.state)}`, go: `#/S24-arrangement/${aod.id.toLowerCase()}`, body: UI.dl([['Acknowledged', `${UI.money(aod.acknowledgedAmount)} at ${UI.date(aod.acknowledgedAsAt, 'short')}`], ['Instalments', aod.instalments.map((i) => `<div style="white-space:nowrap">${UI.money(i.amount)} · ${i.state === 'PAID' ? 'paid ✓' : 'due ' + UI.date(i.due, 'short')}</div>`).join('')], ['If missed', 'full balance due; CSOS application may be lodged']]) }) : '') +
        UI.card({ label: 'Options at step 3', title: 'What the trustees can do', body: UI.table({ dense: true, columns: [{ label: 'Route', render: (o) => `<b>${o.r}</b><div class="small muted">${o.d}</div>` }, { label: 'Cost to the scheme', render: (o) => `<span class="small">${o.c}</span>` }], rows: [
          { r: 'Acknowledgement of debt', d: 'Instalments, interest continues, interrupts prescription', c: 'Nothing; an evening of Pieter\'s time' },
          { r: 'CSOS application s39(1)(e)', d: 'A fixed amount at the date of lodging; optional rent redirection s39(1)(f)', c: 'CSOS fee; 3–6 months; no attorney needed' },
          { r: 'Attorney', d: 'Summons in the magistrate\'s court', c: 'Recoverable only if taxed or agreed (PMR 25(4)); the scheme carries it meanwhile' },
        ] }), foot: UI.button({ label: 'Hand over to an attorney…', kind: 'danger', size: 'small', action: 'arr:handover', arg: c.id }) + (pack ? UI.button({ label: 'CSOS pack →', size: 'small', go: `#/S25-csos-application/${pack.id.toLowerCase()}` }) : '') }) +
        (others.length ? UI.card({ label: 'Other files', body: others.map((x) => `<div class="row between"><a href="#/S22-arrears-file/${x.id.toLowerCase()}">Section ${UI.secNo(x.section)} · ${esc(UI.name(x.person))}</a>${UI.badge(x.state)}</div>`).join('') }) : '') +
        '</div></div>';
    },
  });

  Tally.action('arr:step', (id) => {
    const c = W().arrearsCases.find((x) => x.id === id);
    UI.drawer.open({ kicker: c.id, title: 'Add a step to the file', subtitle: `Section ${UI.secNo(c.section)} · ${esc(UI.name(c.person))}`,
      fields: [{ name: 'kind', label: 'What happened', type: 'select', options: [['CALL', 'Phone call'], ['EMAIL', 'Email'], ['WHATSAPP', 'WhatsApp message'], ['NOTE', 'Note for the file']] }, { name: 'date', label: 'Date', type: 'date', value: W().meta.today }, { name: 'text', label: 'What was said or done', type: 'textarea', placeholder: 'e.g. Called; he will pay the instalment on 7 Jan as agreed.' }, { name: 'doc', label: 'Attach (optional)', type: 'file' }],
      submit: 'Add to the file', onSubmit: (v, close) => {
        if (!v.text) { UI.toast('Say what was said or done: the file is evidence.', 'amber'); return false; }
        c.steps.push({ date: v.date || W().meta.today, kind: v.kind, text: v.text + (v.doc ? ` (attached ${v.doc})` : ''), by: Tally.personId() });
        c.steps.sort((a, b) => a.date.localeCompare(b.date));
        close(); UI.toast('Step added to the file.'); Tally.refresh();
      } });
  });
  Tally.action('arr:agenda', (id) => {
    const c = W().arrearsCases.find((x) => x.id === id);
    if (c.steps.some((s) => s.kind === 'AGENDA' && s.date === W().meta.today)) { UI.toast('Already on the agenda for the next trustee meeting.', 'amber'); return; }
    c.steps.push({ date: W().meta.today, kind: 'AGENDA', text: 'Put on the agenda of the next trustee meeting (TM-2027-01) with the options and the cost so far', by: Tally.personId() });
    UI.toast('On the agenda of TM-2027-01, with the file, the options and the figures.'); Tally.refresh();
  });
  Tally.action('arr:handover', (id) => {
    const c = W().arrearsCases.find((x) => x.id === id);
    const aod = c.arrangement ? W().paymentArrangements.find((p) => p.id === c.arrangement) : null;
    UI.modal.open({ title: 'Hand over to an attorney?', body: `<p>Handing over needs a trustee resolution (step 3 of ${UI.ref('CP-2026')}).</p>` +
      (aod && aod.state === 'CURRENT' ? UI.callout('red', `<b>Not now.</b> ${UI.ref(aod.id)} is current: instalment 1 was paid on 7 Dec. Handing over while the owner keeps to a signed arrangement breaks the agreement and the costs would probably not be recoverable.`) : '') +
      UI.callout('amber', 'Attorney\'s costs can be debited to the owner only if taxed or agreed (PMR 25(4)); until then the scheme pays them. A CSOS application costs a fee and no attorney.'),
      actions: [{ label: 'Cancel' }, { label: 'Propose at the next meeting', kind: 'primary', onClick: (close) => { c.steps.push({ date: W().meta.today, kind: 'AGENDA', text: 'Proposal to hand over to an attorney put on the agenda (needs a resolution)', by: Tally.personId() }); close(); UI.toast('Proposal on the agenda; nothing handed over.'); Tally.refresh(); } }] });
  });
})();

/* ---------- S23 Final notice (part 2) ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const crumbs = (label) => ['Money', { label: 'Arrears', go: '#/S21-arrears' }].concat(label ? [label] : []);
  const hl = (html) => `<span class="hl-fig">${html}</span>`;
  const plain = (n) => UI.money(n).replace(/^R\u00A0/, '').replace(/^\u2212R\u00A0/, '\u2212');

  /** the draft for section 12, built from the arrears file (figures at 17 Dec) */
  const draft12 = () => {
    const w = W();
    const given = w.finalNotices.find((f) => f.section === 'SEC-12');
    if (given) return given;
    return { id: 'FN-2026-012 (draft)', draft: true, section: 'SEC-12', owner: 'own-12', person: 'per-werner-steyn', givenOn: w.meta.today, by: 'per-pieter-vanwyk', delegation: 'D3',
      deliveredTo: [{ channel: 'EMAIL', address: 'werner.steyn@example.co.za', basis: 'Elected service address, written election 15 Sep 2025 (PMR 4(5))' }],
      capitalOverdue: 2030, capitalMadeUpOf: [{ period: '2026-12', amount: 2030, due: '2026-12-01' }], interestToDate: 15.72, interestLines: [['Interest 2–17 Dec, accrued (1.5% a month)', 15.72]],
      payNow: 2045.72, dailyInterest: 0.98, dailyWork: '2,030.00 × 1.5% ÷ 31 = 0.9823 (December)', dailyFrom: '2026-12-18', actionAfter: '2026-12-31',
      actionText: 'If you have not paid in full by Thursday 31 December 2026, the body corporate intends to take action to recover the debt, including an application to the Community Schemes Ombud Service.',
      cites: ['TR-2026-07', 'LN-2026-06', 'PMR 25(2)'], disputeRoute: 'Internal dispute to the trustees first, then CSOS (CSOS Act s38, s40)', state: 'DRAFT' };
  };
  const notices = () => [W().finalNotices.find((f) => f.id === 'FN-2026-011'), draft12()];

  const letter = (f) => {
    const w = W(); const sch = w.scheme; const p = UI.person(f.person); const sec = UI.section(f.section);
    const lines = f.capitalMadeUpOf.map((c) => [`${UI.date(c.period + '-01', 'month')} levy (due ${UI.date(c.due || (c.period === '2026-10' ? '2026-10-01' : '2026-11-02'))})`, c.amount]);
    const intLines = f.interestLines || [[`Interest posted 31 Oct 2026`, f.interestMadeUpOf.postedOct31], ['Interest 1–10 Nov 2026, accrued', f.interestMadeUpOf.accrued1to10Nov]];
    return `<div class="paper"><div class="sample-stamp">SAMPLE${f.draft ? ' · DRAFT' : ''}</div>
      <div class="lh"><div><div class="bc">${esc(sch.legalName)}</div>${esc(sch.ssNumber)} · ${esc(sch.address.street)}, ${esc(sch.address.suburb)}, ${esc(sch.address.city)} ${esc(sch.address.postalCode)}<br>trustees@mopanie.example.co.za</div>
      <div class="right" style="white-space:nowrap;text-align:right">${UI.date(f.givenOn, 'long')}<br>Our reference ${esc(f.id.replace(' (draft)', ''))}<br>Your reference ${esc(sec.reference)}</div></div>
      <p>${esc(p.title)} ${esc(p.name)}<br>Owner of section ${sec.number}, ${esc(sch.name)}<br>By email to ${esc(f.deliveredTo[0].address)}${f.deliveredTo[1] ? '<br>and by hand to section ' + sec.number + ', addressed to you' : ''}</p>
      <h3>Final notice: levies overdue on section ${sec.number}</h3>
      <p>Dear ${esc(p.title)} ${esc(p.name.split(' ').slice(-1)[0])}</p>
      <p>The contributions below on section ${sec.number} are overdue. This is the body corporate's final notice under rule 25(2) of the Prescribed Management Rules.</p>
      <table>${lines.map(([t, a]) => `<tr><td>${esc(t)}</td><td class="num">${plain(a)}</td></tr>`).join('')}
        ${intLines.map(([t, a]) => `<tr><td>${esc(t)}</td><td class="num">${plain(a)}</td></tr>`).join('')}
        <tr class="total"><td>Amount payable now</td><td class="num">${hl('R ' + plain(f.payNow))}</td></tr></table>
      <p>Interest is charged at 1.5% a month, compounded monthly, on overdue amounts, as the trustees resolved (${esc(f.cites[0])}) and as stated in the levy notice of 26 June 2026 (${esc(f.cites[1])}). From ${UI.date(f.dailyFrom, 'long')} interest grows by about ${hl(UI.money(f.dailyInterest))} a day until you pay.</p>
      <p><b>${esc(f.actionText.replace(/(\w+day \d+ \w+ \d{4})/, '§$1§')).replace(/§([^§]+)§/, (m, d) => hl(d))}</b></p>
      <p>Please pay into the body corporate's account: FNB, account 62•• ••• 4418, branch 250655, with the reference <b>${esc(sec.reference)}</b>. If you have paid in the last few days, thank you; please send us the proof so that we can allocate it at the date it reached the bank.</p>
      <p>If you dispute the amount, write to the trustees first; if we cannot resolve it, you may apply to the Community Schemes Ombud Service (CSOS Act s38 and s40). A statement of your account since 1 March 2026, with levies and interest shown separately, is attached.</p>
      <p>Yours faithfully</p>
      <div class="sig"><div>${esc(UI.name(f.by))}<br>Finance trustee, for the trustees (delegation ${esc(f.delegation)})</div></div>
      </div>`;
  };

  Tally.screen({
    id: 'S23-final-notice', title: 'Final notice', defaultParam: 'fn-2026-011',
    journeys: ['J2 The owner who stops paying (final notice on 10 Nov, expired unpaid on 24 Nov)', 'J1 The levy month (a notice that waits: section 12)'],
    concepts: ['FinalNotice (DRAFT → GIVEN → EXPIRED_UNPAID | PAID)', 'Delivery (proof per channel)', 'ServiceAddress (elected email, PMR 4(5))', 'InterestRule IR-2026'],
    persona: 'Pieter van Wyk gives it under delegation D3; the chair sees it in the file.',
    rules: ['PMR 25(2) 14 days\' notice', 'PMR 4(5) elected address', 'PMR 4(6) occupier', 'PMR 21(3)(c)', 'TR-2026-07', 'LN-2026-06'],
    reads: ['finalNotices', 'deliveries', 'communications COM-2026-11-12', 'arrearsCases ARR-2026-012 (draft figures)', 'scheme', 'people'],
    notes: 'The letter is rendered from the record, so the figures on paper are the ones on the account: R 3 379.39 = R 3 340.00 levies + R 39.39 interest, R 1.68 a day from 11 Nov, action after Tue 24 Nov. On the right: proof of delivery to the elected address (and by hand, belt and braces), the reason the tenant was not sent it, and the foot check that ties the daily figure to the interest posted on 30 Nov. The second tab is the notice Tally would give section 12 today; giving it departs from Mopanie\'s policy, which waits to 11 Jan.',
    render(ctx) {
      const w = W();
      const isDraft = /DRAFT|SEC-12|FN-2026-012/.test(String(ctx.param || '').toUpperCase());
      const [fn11, d12] = notices();
      const f = isDraft ? d12 : fn11;
      const sec = UI.section(f.section);
      const dl = f.deliveredTo.map((d) => {
        const proof = (w.deliveries || []).find((x) => (d.proof || '').indexOf(x.id) >= 0);
        return UI.card({ label: d.channel === 'EMAIL' ? 'Email' : 'By hand', title: esc(d.address), right: f.draft ? UI.badge('Not sent', 'grey') : UI.badge('Delivered', 'green'),
          body: `<div class="small">${esc(d.basis || d.note || '')}</div>` + (proof ? `<div class="small muted mt-1">${proof.deliveredAt ? 'Delivered ' + UI.date(proof.deliveredAt.slice(0, 10), 'short') + ' ' + UI.time(proof.deliveredAt) : ''}${proof.openedAt ? ' · opened ' + UI.date(proof.openedAt.slice(0, 10), 'short') + ' ' + UI.time(proof.openedAt) : ''}<br>${esc(proof.proof)} ${UI.ref(proof.id)}</div>` : '') });
      }).join('');
      const days = UI.daysBetween(f.givenOn, f.actionAfter);
      const side = UI.card({ label: 'The clock', title: f.draft ? 'If given today' : UI.badge(f.state), body: UI.dl([['Given', UI.date(f.givenOn)], ['Days to pay', `${days} (PMR 25(2) needs at least 14)`], ['Action after', `<b>${UI.date(f.actionAfter)}</b>`], ['Interest a day', `${UI.money(f.dailyInterest)} <span class="small muted">${esc(f.dailyWork)}</span>`]]) +
          (f.state === 'EXPIRED_UNPAID' ? UI.callout('blue', `Expired unpaid on ${UI.date(f.expiredOn, 'short')}; the trustees decided on 26 Nov (${UI.ref('TM-2026-11/3')}) to offer an acknowledgement of debt: ${UI.ref('AOD-2026-001')}, signed 4 Dec.`) : '') }) +
        UI.sectionLabel('Delivery', 'to the owner\'s service address') + dl +
        UI.callout('green', `<b>Not sent to the tenant.</b> ${f.notSentTo ? esc(f.notSentTo).replace(/per-[a-z-]+/g, (id) => esc(UI.name(id))) : 'Section 12 is owner-occupied; nobody else is told.'}`) +
        (f.footCheck ? UI.card({ label: 'Foot check', title: 'The figures tie up', body: `<div class="small">${esc(f.footCheck)}</div>` + UI.checklist([{ done: true, label: `${UI.money(f.capitalOverdue)} + ${UI.money(f.interestToDate)} = ${UI.money(f.payNow)}` }, { done: true, label: `Interest before the notice: ${esc(f.interestMadeUpOf.work)}` }]) }) : '') +
        `<div class="row mt-2">${f.cites.map((c) => (/^(TR|LN)-/.test(c) ? UI.ref(c) : UI.rule(c))).join(' ')}</div>`;
      return UI.pageHeader({ crumbs: crumbs(isDraft ? 'Draft final notice' : f.id), kicker: `S23 · final notice · section ${sec.number}`,
        title: f.draft ? `Final notice to ${esc(UI.name(f.person))}: draft` : `Final notice ${esc(f.id)}`,
        subtitle: f.draft ? 'What Tally would send today. Mopanie\'s policy waits to 11 Jan; the cost of waiting is on the right.' : `Given ${UI.date(f.givenOn, 'long')} by ${esc(UI.name(f.by))} under delegation ${esc(f.delegation)}.`,
        status: `${UI.badge(f.state)} ${UI.ref(f.draft ? 'ARR-2026-012' : 'ARR-2026-007')}`,
        actions: f.draft ? [{ label: 'Give this notice…', kind: 'primary', action: 'fn:give' }, { label: 'Leave it to 11 Jan', action: 'fn:wait' }] : [{ label: 'Download PDF', action: 'fn:pdf', arg: f.id }, { label: 'Arrears file', go: '#/S22-arrears-file/arr-2026-007' }] }) +
        `<div class="row mb-2">${UI.seg([{ label: `${fn11.id} · section 7 · given`, go: '#/S23-final-notice/fn-2026-011', active: !isDraft }, { label: `Section 12 · ${d12.draft ? 'draft' : 'given'}`, go: '#/S23-final-notice/draft-sec-12', active: isDraft }])}</div>` +
        (f.draft ? UI.callout('amber', `<b>A departure from the policy.</b> ${UI.ref('CP-2026')} step 2 gives the final notice on the 10th to accounts overdue for a second instalment or more than 30 days, so section 12 would get one on Mon 11 Jan 2027. Given today, the earliest date to act is <b>31 Dec</b>; given on 11 Jan it is <b>25 Jan</b>: 25 more days at ${UI.money(0.98)} a day, about ${UI.money(25 * 0.9823)} more interest for Mr Steyn and a later recovery for the scheme. The finance trustee may give it under D3; record why.`) : '') +
        `<div class="split mt-2"><div>${letter(f)}</div><div class="stack">${side}</div></div>`;
    },
  });

  Tally.action('fn:pdf', (id) => UI.toast(`${id}.pdf (sample) would download: the letter, the statement since 1 Mar 2026 and the delivery proof.`));
  Tally.action('fn:wait', () => { const c = W().arrearsCases.find((x) => x.id === 'ARR-2026-012'); c.steps.push({ date: W().meta.today, kind: 'NOTE', text: 'Draft final notice looked at; left to 11 Jan as CP-2026 says', by: Tally.personId() }); UI.toast('Noted in the file. Tally will bring it back on Mon 11 Jan if January is also unpaid.'); });
  Tally.action('fn:give', () => {
    const w = W();
    UI.modal.open({ title: 'Give the final notice to Mr Steyn?', body: `<p>Tally will email it now to <b>werner.steyn@example.co.za</b> (elected address, PMR 4(5)), keep the delivery proof and start the 14-day clock. Action after <b>Thu 31 Dec 2026</b>.</p>` + UI.field({ name: 'why', label: 'Why before the date in the policy (goes in the file)', type: 'textarea', value: 'Second time this year (July dispute); earlier notice keeps the debt small.' }),
      actions: [{ label: 'Cancel' }, { label: 'Give the notice', kind: 'primary', onClick: (close, el) => {
        const why = (el.querySelector('textarea') || {}).value || '';
        const d = draft12(); const f = Object.assign({}, d, { id: 'FN-2026-012', draft: false, state: 'GIVEN', communication: 'COM-SIM-FN-012', deliveredTo: [Object.assign({}, d.deliveredTo[0], { sentAt: w.meta.today + 'T' + new Date().toTimeString().slice(0, 5), proof: 'Email delivery log (sample)' })], notSentTo: 'Section 12 is owner-occupied; nobody else is told.' });
        w.finalNotices.push(f);
        const c = w.arrearsCases.find((x) => x.id === 'ARR-2026-012');
        c.state = 'FINAL_NOTICE'; c.collectionState = 'FINAL_NOTICE'; UI.section('SEC-12').collectionState = 'FINAL_NOTICE';
        c.steps.push({ date: w.meta.today, kind: 'FINAL_NOTICE', text: `PMR 25(2) final notice: ${UI.money(f.payNow)} now; ${UI.money(f.dailyInterest)} a day from 18 Dec; action after 31 Dec. Why early: ${why}`, ref: 'FN-2026-012', by: Tally.personId() });
        c.next = { date: '2026-12-31', text: 'Day 14 after the final notice: if unpaid, a decision for the trustees' };
        close(); UI.toast('Final notice FN-2026-012 emailed; the clock runs to Thu 31 Dec.'); Tally.refresh();
      } }] });
  });
})();

/* ---------- S24 Payment arrangement, S25 CSOS application (part 3) ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const r2 = (x) => Math.round(x * 100) / 100;
  const crumbs = (label) => ['Money', { label: 'Arrears', go: '#/S21-arrears' }].concat(label ? [label] : []);

  Tally.screen({
    id: 'S24-arrangement', title: 'Payment arrangement', defaultParam: 'aod-2026-001',
    journeys: ['J2 The owner who stops paying (acknowledgement of debt signed 4 Dec; instalment 1 paid 7 Dec)'],
    concepts: ['PaymentArrangement (OFFERED → CURRENT → COMPLETED | DEFAULTED)', 'Instalment', 'AcknowledgementOfDebt'],
    persona: 'Pieter van Wyk records the instalments; the chair and the finance trustee signed for the body corporate.',
    rules: ['TM-2026-11/3', 'Prescription Act s14', 'TR-2026-07 interest continues'],
    reads: ['paymentArrangements', 'arrearsCases ARR-2026-007', 'ownerAccounts SEC-07'],
    notes: 'Three instalments with the current levy paid on its due date. Recording a payment here is a shortcut for the arrangement view; in the product it comes from the bank import like every other receipt. Recording less than the instalment shows what a default would mean: the full balance due and the held CSOS application.',
    render(ctx) {
      const w = W();
      const a = w.paymentArrangements.find((x) => x.id === String(ctx.param || '').toUpperCase()) || w.paymentArrangements[0];
      const paid = a.instalments.reduce((s, i) => s + (i.paid || 0), 0);
      const left = r2(a.acknowledgedAmount - paid);
      const next = a.instalments.find((i) => i.state === 'DUE');
      const p = UI.person(a.person);
      return UI.pageHeader({ crumbs: crumbs(a.id), kicker: `S24 · payment arrangement · section ${UI.secNo(a.section)}`, title: `${esc(p.name)} pays ${UI.money(a.acknowledgedAmount)} in ${a.instalments.length} instalments`,
        subtitle: `Acknowledgement of debt offered ${UI.date(a.offeredOn, 'short')}, signed ${UI.date(a.signedOn, 'short')} (deadline in the resolution ${UI.date(a.deadlineInResolution, 'short')}).`,
        status: `${UI.badge(a.state)} ${UI.ref(a.resolution)} ${UI.ref('ARR-2026-007')} ${UI.docChip(a.document)}`,
        actions: [{ label: 'Record a payment…', kind: 'primary', action: 'aod:pay', arg: a.id, disabled: !next }, { label: 'Arrears file', go: '#/S22-arrears-file/arr-2026-007' }] }) +
        UI.stats([
          { label: 'Acknowledged', value: UI.money(a.acknowledgedAmount), sub: `at ${UI.date(a.acknowledgedAsAt, 'short')}: levies ${UI.money(a.acknowledgedMadeUpOf.levies)} + interest ${UI.money(a.acknowledgedMadeUpOf.interest)}` },
          { label: 'Paid so far', value: UI.money(paid), tone: 'green', sub: `${a.instalments.filter((i) => i.state === 'PAID').length} of ${a.instalments.length} instalments` },
          { label: 'Still to pay', value: UI.money(left), dark: true, sub: 'plus interest accruing under TR-2026-07' },
          { label: 'Next', value: next ? UI.date(next.due, 'short') : 'Done', sub: next ? `${UI.money(next.amount)} and the January levy (Mon 4 Jan)` : 'arrangement complete', tone: next ? 'amber' : 'green' },
        ]) +
        `<div class="split mt-3"><div>${UI.sectionLabel('Instalments')}` +
        UI.table({ columns: [{ label: '#', render: (i) => i.n }, { label: 'Due', render: (i) => UI.date(i.due) }, { label: 'Amount', num: true, render: (i) => UI.money(i.amount) + (i.plus ? '<div class="tiny muted">+ interest to the date paid</div>' : '') }, { label: 'Paid', num: true, render: (i) => (i.paid != null ? UI.money(i.paid) : '') }, { label: 'On', render: (i) => (i.paidOn ? UI.date(i.paidOn, 'short') : '') }, { label: 'State', render: (i) => UI.badge(i.state) }, { label: '', render: (i) => (i.state === 'DUE' && i === next ? UI.button({ label: 'Record', size: 'small', action: 'aod:pay', arg: a.id }) : '') }],
          rows: a.instalments, rowClass: (i) => (i.state === 'MISSED' ? 'hl-red' : ''), foot: ['', 'Total', UI.money(a.instalments.reduce((s, i) => s + i.amount, 0)), UI.money(paid), '', '', ''] }) +
        UI.callout('blue', `<b>Current levies.</b> ${esc(a.currentLevies)}. Tally watches both: a missed January levy is a default just as a missed instalment is.`) +
        UI.sectionLabel('Terms') + UI.dl([['Interest', esc(a.interest)], ['If a payment is missed', esc(a.defaultClause)], ['Prescription', esc(a.prescription)], ['Signed for the body corporate', a.signedForBodyCorporate.map((x) => esc(UI.name(x))).join(' and ')], ['Authority', `${UI.ref(a.resolution)} (trustee meeting 26 Nov 2026)`]]) +
        `</div><div class="stack">${UI.card({ label: 'If it goes wrong', title: 'The CSOS application is ready', tone: a.state === 'DEFAULTED' ? 'red' : '', body: `<div class="small">${UI.ref('CSOS-APP-2026-001')} was prepared on 27 Nov and is held. It is lodged only if an instalment or a current levy is missed; the claim is the amount at the date of lodging.</div>`, foot: UI.button({ label: 'See the pack →', size: 'small', go: '#/S25-csos-application/csos-app-2026-001' }) })}
          ${UI.card({ label: 'History', body: UI.timeline([{ date: a.offeredOn, title: 'Offered with the statement history', ref: 'COM-2026-11-25' }, { date: '2026-12-03', title: 'Owner called back, asked for three instalments' }, { date: a.signedOn, title: 'Signed and countersigned', tone: 'green' }].concat(a.instalments.filter((i) => i.paidOn).map((i) => ({ date: i.paidOn, title: `Instalment ${i.n} paid ${UI.money(i.paid)}`, tone: i.state === 'PAID' ? 'green' : 'red' })))) })}</div></div>`;
    },
  });
  Tally.action('aod:pay', (id) => {
    const a = W().paymentArrangements.find((x) => x.id === id);
    const i = a.instalments.find((x) => x.state === 'DUE');
    if (!i) return;
    UI.drawer.open({ kicker: a.id, title: `Record instalment ${i.n}`, subtitle: `${UI.money(i.amount)} due ${UI.date(i.due)}`,
      fields: [{ name: 'date', label: 'Value date on the bank statement', type: 'date', value: i.due }, { name: 'amount', label: 'Amount received for the instalment', type: 'number', step: '0.01', value: i.amount }],
      after: '<p class="small muted">The January levy is checked separately on its due date.</p>', submit: 'Record',
      onSubmit: (v, close) => {
        const amt = Number(v.amount || 0);
        i.paid = amt; i.paidOn = v.date;
        if (amt + 0.005 >= i.amount) { i.state = 'PAID'; UI.toast(`Instalment ${i.n} recorded as paid.`); if (a.instalments.every((x) => x.state === 'PAID')) a.state = 'COMPLETED'; }
        else { i.state = 'MISSED'; a.state = 'DEFAULTED'; const c = W().arrearsCases.find((x) => x.id === 'ARR-2026-007'); c.state = 'DECISION_DUE'; c.steps.push({ date: v.date, kind: 'NOTE', text: `Instalment ${i.n} short: ${UI.money(amt)} of ${UI.money(i.amount)}. Default under the AOD; the CSOS application authorised by TM-2026-11/3 may be lodged`, by: Tally.personId() }); UI.toast('Short payment: the arrangement is in default. The CSOS application can now be lodged.', 'amber'); }
        close(); Tally.refresh();
      } });
  });

  /* ---------- S25 CSOS application ---------- */
  const claimAt = (iso) => {
    const base = 2213.03, accrued17 = 25.73, daily = 1.0708;
    const days = Math.max(0, UI.daysBetween('2026-12-17', iso));
    return { capital: base, interest: r2(accrued17 + days * daily), total: r2(base + accrued17 + days * daily), days };
  };
  Tally.screen({
    id: 'S25-csos-application', title: 'CSOS application', defaultParam: 'csos-app-2026-001',
    journeys: ['J2 The owner who stops paying (step 3: the pack, prepared and held)'],
    concepts: ['CsosApplication (PREPARED_HELD → LODGED → CONCILIATION → ORDER)', 'Evidence', 'Relief s39(1)(e), optional s39(1)(f) rent redirection'],
    persona: 'Lerato Mokoena (holds the CSOS Connect login) lodges; Pieter keeps the file that becomes the evidence.',
    rules: ['CSOS Act s39(1)(e)', 'CSOS Act s39(1)(f)', 'CSOS Act s40 internal attempt', 'PMR 25(7)', 'Albertsdal: a fixed amount, no future levies'],
    reads: ['csosApplications', 'arrearsCases ARR-2026-007', 'paymentArrangements AOD-2026-001', 'documents'],
    notes: 'The claim is a fixed amount at the date of lodging, so the date picker recomputes it: R 2 213.03 plus interest accrued (R 25.73 at 17 Dec, then R 1.07 a day; posted at month-end). Rent redirection asks CSOS to order the tenant to pay rent to the body corporate; it brings the tenant into the matter, so it is off by default. Lodging is refused while the arrangement is current.',
    render(ctx) {
      const w = W();
      const app = w.csosApplications.find((x) => x.id === String(ctx.param || '').toUpperCase()) || w.csosApplications[0];
      const aod = w.paymentArrangements.find((x) => x.id === 'AOD-2026-001');
      const canLodge = aod.state === 'DEFAULTED';
      const at = Tally.state.csosDate || w.meta.today; const c = claimAt(at);
      const redirect = !!Tally.state.csosRedirect;
      return UI.pageHeader({ crumbs: crumbs(app.id), kicker: 'S25 · CSOS application · s39(1)(e)', title: `Application against ${esc(UI.name(app.against))}, section ${UI.secNo(app.section)}`,
        subtitle: `Prepared ${UI.date(app.preparedOn, 'short')} by ${esc(UI.name(app.preparedBy))}. ${esc(app.condition)}.`,
        status: `${UI.badge(canLodge ? 'DECISION_DUE' : app.state)} ${UI.ref(app.lodgingResolution)} ${UI.ref('AOD-2026-001')} ${UI.badge(aod.state)}`,
        actions: [{ label: 'Lodge on CSOS Connect…', kind: canLodge ? 'primary' : '', action: 'csos:lodge', arg: app.id }, { label: 'Download the pack (PDF)', action: 'csos:pack' }] }) +
        (canLodge ? UI.callout('red', '<b>The arrangement is in default.</b> The condition in TM-2026-11/3 is met: the chair and the finance trustee may lodge now.') : UI.callout('green', `<b>Held, as resolved.</b> ${UI.ref('AOD-2026-001')} is current (instalment 1 paid 7 Dec). Nothing is lodged while Mr Naidoo keeps to it.`)) +
        `<div class="split mt-3"><div>${UI.sectionLabel('The claim at the date of lodging')}` +
        UI.card({ body: `<div class="row">${UI.field({ name: 'csos-date', label: 'Lodging date', type: 'date', value: at })}<div class="small muted" style="max-width:340px">CSOS orders a fixed amount at the date of lodging; it will not order future levies, so later months need a new application (Albertsdal).</div></div>` +
          `<table class="t mt-2"><tr><td>Arrear contributions (levies)</td><td class="num">${UI.money(c.capital)}</td></tr><tr><td>Interest accrued to ${UI.date(at, 'short')} (${c.days ? `R 25.73 + ${c.days} × R 1.0708` : 'not yet posted'})</td><td class="num">${UI.money(c.interest)}</td></tr><tr><td>Legal costs</td><td class="num">${UI.money(0)}</td></tr><tfoot><tr><td><b>Claim</b></td><td class="num"><b class="bignum" style="font-size:22px">${UI.money(c.total)}</b></td></tr></tfoot></table>` }) +
        UI.sectionLabel('Relief sought') + UI.card({ body: UI.checklist([{ done: true, label: 's39(1)(e): payment of the arrear contributions and interest at the date of lodging' }]) +
          `<label class="row mt-2" style="gap:8px"><input type="checkbox" data-csos-redirect ${redirect ? 'checked' : ''}> <span><b>Also ask for rent redirection, s39(1)(f)</b>: the tenant pays rent to the body corporate until the arrears are cleared; the body corporate credits the owner.</span></label>` +
          (redirect ? UI.callout('amber', `<b>This brings the tenant in.</b> ${esc(UI.name('per-palesa-mahlangu'))} would be served with the order and pay her rent to the scheme. Fair to her only if her lease is honoured; she owes the body corporate nothing herself. Use it when the owner ignores everything else.`) : '') }) +
        UI.sectionLabel('Internal attempt to settle (s40)') + `<p>${esc(app.internalAttempt)}</p>` +
        `</div><div class="stack">${UI.card({ label: 'Evidence', title: `${app.evidence.length} documents, all in the file`, body: UI.checklist(app.evidence.map((e) => ({ done: true, label: esc(e) }))) })}
          ${UI.card({ label: 'Fee', body: `<div class="small">${esc(app.fee)}</div>` })}
          ${UI.card({ label: 'Who lodges', body: `<div class="small">${esc(UI.name('per-lerato-mokoena'))} holds the CSOS Connect login for the scheme (CSOS registration ${esc(w.scheme.csosRegistrationNo)}). Tally prepares the pack; lodging happens on CSOS Connect.</div>` })}</div></div>`;
    },
    mount(el) {
      const d = el.querySelector('input[name="csos-date"]');
      if (d) d.addEventListener('change', () => { Tally.state.csosDate = d.value || W().meta.today; Tally.refresh(); });
      const r = el.querySelector('[data-csos-redirect]');
      if (r) r.addEventListener('change', () => { Tally.state.csosRedirect = r.checked; Tally.refresh(); });
    },
  });
  Tally.action('csos:pack', () => UI.toast('CSOS-APP-2026-001.pdf (sample): form, statement since 1 Mar 2026, notice and proof, resolution, AOD, call log.'));
  Tally.action('csos:lodge', (id) => {
    const w = W(); const aod = w.paymentArrangements.find((x) => x.id === 'AOD-2026-001');
    if (aod.state !== 'DEFAULTED') { UI.modal.open({ title: 'Not lodged', body: UI.callout('red', `<b>The condition is not met.</b> TM-2026-11/3 allows lodging only if the acknowledgement of debt was not signed by 7 Dec or a payment is missed. ${UI.ref('AOD-2026-001')} is current, so lodging now would break the agreement with Mr Naidoo.`) + '<p class="small muted">To see the other path, record a short instalment on the arrangement screen.</p>', actions: [{ label: 'Close' }, { label: 'Go to the arrangement', kind: 'primary', onClick: (close) => { close(); Tally.go('#/S24-arrangement/aod-2026-001'); } }] }); return; }
    const app = w.csosApplications.find((x) => x.id === id);
    UI.confirm({ title: 'Lodge on CSOS Connect?', body: `<p>Claim ${UI.money(claimAt(Tally.state.csosDate || w.meta.today).total)} at ${UI.date(Tally.state.csosDate || w.meta.today)}. Tally opens CSOS Connect with the pack ready to upload; record the CSOS reference afterwards.</p>`, confirm: 'Mark as lodged', onConfirm: (close) => { app.state = 'LODGED'; app.lodgedOn = w.meta.today; const c = w.arrearsCases.find((x) => x.id === 'ARR-2026-007'); c.state = 'CSOS'; c.steps.push({ date: w.meta.today, kind: 'NOTE', text: 'CSOS application lodged (s39(1)(e))', ref: app.id, by: Tally.personId() }); close(); UI.toast('Marked as lodged. CSOS usually acknowledges within a few weeks.'); Tally.refresh(); } });
  });
})();

/* ---------- S26 Clearance, S27 Collection policy and interest (part 4) ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const crumbs = (label) => ['Money', { label: 'Arrears', go: '#/S21-arrears' }].concat(label ? [label] : []);

  const clrPaid = (c) => {
    const line = W().bankStatements.admin.lines.find((l) => /MAHOMED|MPINC/i.test((l.payer || '') + ' ' + (l.ref || '')) && Math.abs(l.amount - c.total) < 0.005);
    return line ? { line, allocated: line.state === 'ALLOCATED' } : null;
  };
  Tally.screen({
    id: 'S26-clearance', title: 'Clearance', defaultParam: 'clr-2026-001',
    journeys: ['J6 A sale: the conveyancer asks for clearance figures for section 1'],
    concepts: ['Clearance (REQUESTED → FIGURES_ISSUED → PAID → CERTIFICATE_ISSUED)', 'LevyClearanceCertificate', 'two trustees on a resolution'],
    persona: 'Pieter van Wyk issues the figures; two trustees sign the certificate.',
    rules: ['STA s15B(3)(a)(i)', 'PMR 10(1)(a)', 'secures money only, never rule compliance'],
    reads: ['clearances', 'bankStatements.admin.lines (the conveyancer\'s payment)', 'ownerAccounts SEC-01'],
    notes: 'The figures are the owner\'s balance plus levies in advance to the expected transfer date; they never include anything other than money owed to the body corporate. If you imported the sample bank file (S15) the conveyancer\'s R 3 340.00 appears as paid once matched to section 1; then two trustees can sign. Without a resolution the certificate is not issued.',
    render(ctx) {
      const w = W();
      const c = w.clearances.find((x) => x.id === String(ctx.param || '').toUpperCase()) || w.clearances[0];
      const pay = clrPaid(c);
      const signed = c.signedBy || [];
      const seller = UI.ownerName(c.section);
      const steps = [
        { done: true, label: `Requested by ${esc(UI.name(c.conveyancer))}`, note: UI.date(c.requestedOn) },
        { done: true, label: 'Figures issued', note: `${UI.date(c.figuresIssuedOn)} · valid to ${UI.date(c.validTo)}` },
        { done: !!(pay && pay.allocated), state: pay && !pay.allocated ? 'warn' : '', label: 'Paid by the conveyancer', note: pay ? (pay.allocated ? `${UI.money(pay.line.amount)} on ${UI.date(pay.line.valueDate, 'short')}, allocated to section ${UI.secNo(c.section)}` : `${UI.money(pay.line.amount)} on ${UI.date(pay.line.valueDate, 'short')} ("${esc(pay.line.ref)}") is in matching, not yet allocated`) : 'Not yet received. Import the bank statement (S15) to see it arrive.', action: pay && !pay.allocated ? { label: 'Match it', go: '#/S16-matching/2026-12' } : null },
        { done: !!c.resolution, label: 'Resolution to issue', note: c.resolution ? `${esc(c.resolution)}` : esc(c.certificateResolution) },
        { done: signed.length >= 2, label: 'Signed by two trustees', note: signed.length ? signed.map((s) => esc(UI.name(s))).join(', ') : c.certificateSignatories.map((s) => esc(UI.name(s))).join(' and ') + ' to sign' },
      ];
      return UI.pageHeader({ crumbs: crumbs(c.id), kicker: `S26 · clearance · section ${UI.secNo(c.section)}`, title: `Clearance figures for section ${UI.secNo(c.section)}`,
        subtitle: `${esc(seller)} is selling to ${esc(UI.name(c.buyer))}; transfer expected ${UI.date(c.expectedTransfer, 'long')}.`,
        status: `${UI.badge(c.state)} ${UI.docChip(c.document)}`,
        actions: [{ label: 'Sign the certificate', kind: 'primary', action: 'clr:sign', arg: c.id, disabled: c.state === 'CERTIFICATE_ISSUED' }, { label: 'Email figures again', action: 'clr:email', arg: c.id }] }) +
        UI.stats([{ label: 'Figures total', value: UI.money(c.total), dark: true, sub: `valid to ${UI.date(c.validTo, 'short')}` }, { label: 'Received', value: pay && pay.allocated ? UI.money(pay.line.amount) : UI.money(0), tone: pay && pay.allocated ? 'green' : 'amber', sub: pay && pay.allocated ? 'matched to section 1' : 'waiting for the conveyancer' }, { label: 'Clearance fee', value: UI.money(c.clearanceFee), sub: 'none charged by Mopanie' }, { label: 'Signatures', value: `${signed.length} of 2`, sub: 'two trustees on a resolution' }]) +
        `<div class="split mt-3"><div>${UI.sectionLabel('The figures, as issued')}` +
        UI.table({ columns: [{ label: 'Item', render: (f) => esc(f.item) }, { label: 'Amount', num: true, render: (f) => UI.money(f.amount) }], rows: c.figures, foot: ['<b>Payable before the certificate</b>', `<b>${UI.money(c.total)}</b>`] }) +
        UI.callout('blue', esc(c.note)) +
        `</div><div class="stack">${UI.card({ label: 'Steps', body: UI.checklist(steps) })}${UI.card({ label: 'Parties', body: UI.dl([['Seller', esc(seller)], ['Buyer', esc(UI.name(c.buyer))], ['Conveyancer', esc(UI.name(c.conveyancer))]]) })}</div></div>`;
    },
  });
  Tally.action('clr:email', (id) => UI.toast(`Figures for ${id} emailed again to the conveyancer (sample).`));
  Tally.action('clr:sign', (id) => {
    const w = W(); const c = w.clearances.find((x) => x.id === id);
    const pay = clrPaid(c);
    if (!pay || !pay.allocated) { UI.toast('Not yet: the certificate is issued only once the figures are paid. Import and match the conveyancer\'s payment first.', 'amber'); return; }
    const me = Tally.personId();
    if (!c.certificateSignatories.includes(me)) { UI.toast(`${UI.name(me)} is not one of the two signatories named for this certificate.`, 'amber'); return; }
    c.signedBy = c.signedBy || [];
    if (c.signedBy.includes(me)) { UI.toast('You have signed; waiting for the second trustee.', 'amber'); return; }
    c.resolution = c.resolution || 'Round-robin written resolution RR-2026-12 (sample), 17 Dec 2026';
    c.signedBy.push(me);
    if (c.signedBy.length >= 2) { c.state = 'CERTIFICATE_ISSUED'; UI.toast('Both trustees signed: certificate issued and emailed to the conveyancer.'); }
    else UI.toast(`Signed by ${UI.name(me)}. Switch persona to the other signatory to complete it.`);
    Tally.refresh();
  });

  /* ---------- S27 Collection policy and interest ---------- */
  Tally.screen({
    id: 'S27-collection-policy', title: 'Collection policy and interest',
    journeys: ['J2 The owner who stops paying (the policy every step follows)', 'J1 The levy month (reminders and holds)'],
    concepts: ['CollectionPolicy CP-2026', 'InterestRule IR-2026', 'allocation order', 'what Tally will not do'],
    persona: 'Lerato and the trustees adopt it by resolution; Pieter works to it.',
    rules: ['PMR 21(3)(c)', 'PMR 25(1)(c)', 'PMR 25(2)', 'TR-2026-07', 'CFG-INTEREST-CEILING'],
    reads: ['collectionPolicy', 'interestRules', 'arrearsCases ARR-2026-012 (cost of waiting)'],
    notes: 'One page that says what happens when an owner does not pay, adopted by the trustees and applied the same way to everyone. The cost-of-waiting table compares Mopanie\'s choice (final notice on the 10th, at the second missed month) with Tally\'s default (final notice at the first missed payment), using section 12\'s R 2 030.00.',
    render() {
      const w = W();
      const cp = w.collectionPolicy; const ir = w.interestRules.find((x) => x.state === 'IN_FORCE');
      const old = w.interestRules.filter((x) => x.state !== 'IN_FORCE');
      const daily = 2030 * 0.015 / 31;
      const routes = [
        { who: 'Tally default (final notice at the first missed payment)', notice: '2026-12-17', act: '2026-12-31' },
        { who: 'Mopanie CP-2026 (final notice on the 10th, second month)', notice: '2027-01-11', act: '2027-01-25' },
      ];
      return UI.pageHeader({ crumbs: crumbs('Policy'), kicker: 'S27 · collection policy and interest', title: 'What happens when an owner does not pay',
        subtitle: `Adopted ${UI.date(cp.adoptedOn, 'long')} (${esc(cp.resolution)}), the same for every owner. Review by ${UI.date(cp.reviewOn, 'short')}.`,
        status: `${UI.badge('IN_FORCE')} ${UI.ref(cp.resolution)} ${UI.ref('LN-2026-06')}`,
        actions: [{ label: 'Propose a change…', action: 'cp:change' }] }) +
        UI.sectionLabel('The steps') +
        `<div class="grid-3">${cp.steps.map((s) => UI.card({ label: `Step ${s.n}`, title: s.step === 'REMINDER' ? 'Reminder' : s.step === 'FINAL_NOTICE' ? 'Final notice' : 'Trustees decide', tone: s.step === 'FINAL_NOTICE' ? 'red' : s.step === 'DECISION' ? 'blue' : '', body: UI.dl([['When', esc(s.trigger)], ['Who', esc(s.who)], s.rule ? ['Rule', UI.rule(s.rule)] : null, s.note ? ['Note', esc(s.note)] : null, s.options ? ['Options', s.options.map(esc).join('<br>')] : null, s.tallyDefault ? ['Tally', `<span class="small">${esc(s.tallyDefault)}</span>`] : null], { kw: 26 }) })).join('')}</div>` +
        `<div class="grid-2 mt-3"><div>${UI.sectionLabel('Interest', esc(ir.id))}${UI.card({ body: UI.dl([['Rate', `<b>${(ir.ratePerMonth * 100).toFixed(1)}% a month</b>, compounded monthly in arrear`], ['How it is counted', esc(ir.dayCount)], ['From', esc(ir.accrualStart)], ['Posted', esc(ir.postingDay)], ['Ceiling', esc(ir.ceiling)], ['In duplum', esc(ir.inDuplumCap)], ['Authority', `${UI.ref(ir.resolution)}, stated in ${UI.ref(ir.statedInNotice)} ${UI.rule(ir.rule)}`], ['Earlier', old.map((o) => `${esc(o.id)} ${UI.badge(o.state)} ${UI.ref(o.resolution)}`).join('<br>')]], { kw: 30 }) })}
          ${UI.sectionLabel('Allocation order')}${UI.callout('blue', esc(cp.allocationOrder))}</div>
          <div>${UI.sectionLabel('What Tally will not do', 'whatever anyone asks')}${UI.checklist(cp.wontDo.map((x) => ({ state: 'fail', label: esc(x) })))}</div></div>` +
        UI.sectionLabel('The cost of waiting', 'section 12, December levy R 2 030.00 unpaid') +
        UI.table({ columns: [{ label: 'Route', render: (r) => esc(r.who) }, { label: 'Final notice', render: (r) => UI.date(r.notice) }, { label: 'Earliest action', render: (r) => `<b>${UI.date(r.act)}</b>` }, { label: 'Days owed by then', num: true, render: (r) => UI.daysBetween('2026-12-01', r.act) }, { label: 'Interest by then', num: true, render: (r) => UI.money(UI.daysBetween('2026-12-01', r.act) * daily) }],
          rows: routes, rowClass: (r, i) => (i === 1 ? 'hl' : '') }) +
        UI.callout('amber', `Waiting costs the scheme <b>25 days</b> before it can act and lets the debt grow by a second levy. Mopanie chose to wait because most late payers pay within the month; the trustees review this on ${UI.date(cp.reviewOn, 'short')}.`);
    },
  });
  Tally.action('cp:change', () => UI.drawer.open({ kicker: 'CP-2026', title: 'Propose a change to the collection policy', fields: [{ name: 'what', label: 'Change', type: 'select', options: ['Final notice at the first missed payment (Tally default)', 'Change the interest rate (needs a new levy notice)', 'Other'] }, { name: 'why', label: 'Why', type: 'textarea' }], after: '<p class="small muted">A change needs a trustee resolution; a new interest rate applies only once stated in a levy notice to all owners (PMR 25(1)(c)).</p>', submit: 'Put on the next agenda', onSubmit: (v, close) => { close(); UI.toast('Proposal on the agenda of TM-2027-01.'); } }));
})();

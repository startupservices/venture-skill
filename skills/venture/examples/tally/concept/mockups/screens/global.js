/* screens/global.js — S01 Today, S02 My schemes, S03 Tasks and approvals, S05 Scheme set-up, S06 Scheme settings.
 * Uses the shell API (Tally.screen, Tally.action) and the UI kit (UI.*). SAMPLE DATA throughout. */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;

  /* ---------- helpers shared by Today and Tasks ---------- */
  const KIND = {
    RELEASE_PAYMENT: { rule: 'D1 (TR-2026-08); PMR 21(3)(g)', mins: 3, verb: 'Review and release' },
    UNALLOCATED: { rule: 'Reminders held while unallocated (model M3); value date (M2)', mins: 10, verb: 'Find the payer' },
    ACCESS_REQUEST: { rule: 'PMR 27(3): 10 days', mins: 20, verb: 'Assemble the records' },
    INSURANCE: { rule: 'CSOS Regs reg 15(3); PMR 23(7)', mins: 10, verb: 'Ask the broker' },
    RULE_CHANGE: { rule: 'STSMA s10(5)', mins: 5, verb: 'Check CSOS' },
    CLEARANCE: { rule: 'PMR 10(1)(a); STA s15B(3)', mins: 5, verb: 'Add to agenda' },
    MEETING: { rule: 'PMR 9: 7 days notice', mins: 15, verb: 'Prepare the agenda' },
    ARREARS: { rule: 'PMR 25(2); CP-2026 step 2', mins: 5, verb: 'Open the file' },
    PAYMENT: { rule: 'D1: budget line BL-RM-GEN', mins: 5, verb: 'Prepare the payment' },
    MONTH_END: { rule: 'PMR 26(1)', mins: 40, verb: 'Open the close' },
    CSOS_LEVY: { rule: 'CSOS Act s59(a); PD 2025 cl 11.40', mins: 5, verb: 'Schedule it' },
    BUDGET: { rule: 'Regs reg 2; PMR 22(2); PMR 26(1)(e)', mins: 60, verb: 'Open the draft' },
    LEVY: { rule: 'PMR 21(3)(b): at most 10%', mins: 20, verb: 'Model it' },
    QUESTION: { rule: 'STSMA s3(1): liable until registration', mins: 5, verb: 'Answer in writing' },
    SIGN: { rule: 'PMR 14(4)(b): every trustee signs', mins: 2, verb: 'Read and sign' },
    INSPECTION: { rule: 'STSMA s13(1)(a): access on notice', mins: 30, verb: 'Open the incident' },
    REPAIR_DEMAND: { rule: 'PMR 31(2)', mins: 20, verb: 'Inspect and close' },
    PLAN: { rule: 'PMR 22(1)-(2)', mins: 90, verb: 'Open the plan' },
    QUOTES: { rule: 'COIDA s89 (contractor compliance)', mins: 10, verb: 'Compare quotes' },
    WORK_ORDER: { rule: 'D1: budget line BL-RM-GEN', mins: 5, verb: 'Open the work order' },
    CLAIM: { rule: 'PMR 23; claim control at zero', mins: 5, verb: 'Open the claim' },
    CONTRACTOR: { rule: 'OHS Act s37(2)', mins: 5, verb: 'Ask for the certificate' },
  };
  const taskHref = (t) => {
    if (t.kind === 'QUOTES') return '#/S38-work-order';
    if (t.ref === 'P-2026-12' && t.kind === 'PAYMENT') return '#/S28-payments';
    if (t.ref === 'TM-2026-11/5') return '#/S19-csos-levy';
    if (t.ref === 'OBL-2027-04') return '#/S13-levy-schedule';
    if (t.ref === 'TM-2027-01') return '#/S54-trustee-meeting';
    if (t.ref === 'MRRP-2027-DRAFT') return '#/S33-plan';
    return UI.refHref(t.ref) || '#/S03-tasks';
  };
  const dueTone = (due) => { const d = UI.daysFromToday(due); return d <= 1 ? 'red' : d <= 7 ? 'amber' : 'grey'; };
  const dueBadge = (due) => UI.badge(`${UI.date(due, 'short')} · ${UI.rel(due)}`, dueTone(due), { plain: true });
  const myTasks = (pid) => W().tasks.filter((t) => t.owner === pid && t.state === 'OPEN' && !t.snoozed);
  const PRI = { NOW: 0, SOON: 1, WATCH: 2, WAIT: 3, PLAN: 4 };
  const sortTasks = (a, b) => (PRI[a.priority] - PRI[b.priority]) || a.due.localeCompare(b.due);
  window.TallyTasks = { KIND, taskHref, myTasks, sortTasks };

  const taskCard = (t, rank) => {
    const k = KIND[t.kind] || { rule: '', mins: 5, verb: 'Open' };
    const tone = t.priority === 'NOW' ? 'red' : t.priority === 'SOON' ? 'amber' : 'blue';
    return `<div class="card tone-${tone}"><div class="card-body">
        <div class="row between"><span class="kicker" style="margin:0">${rank ? rank + ' · ' : ''}${esc((t.kind || '').replace(/_/g, ' ').toLowerCase())}</span>${dueBadge(t.due)}</div>
        <div class="h3 mt-1" style="font-size:16px">${esc(t.title)}</div>
        ${t.why ? `<div class="small muted mt-1">${esc(t.why)}</div>` : ''}
        <div class="row mt-2" style="gap:6px">${UI.rule(k.rule)} ${UI.ref(t.ref)}</div></div>
      <div class="card-foot">${UI.button({ label: k.verb + ' →', kind: 'primary', size: 'small', go: taskHref(t) })}
        <span class="muted tiny">about ${k.mins} min</span><span style="flex:1"></span>
        ${UI.button({ label: 'Snooze', kind: 'ghost', size: 'small', action: 'today:snooze', arg: t.id })}${UI.button({ label: 'Done', kind: 'ghost', size: 'small', action: 'today:done', arg: t.id })}</div></div>`;
  };

  const whereStrip = () => {
    const w = W();
    const age = w.ageAnalyses['2026-12-17'];
    const owing = age.rows.filter((r) => r.total > 0.005);
    const adm = w.bankStatements.admin.closing, res = w.bankStatements.reserve.closing;
    const months = Array.from({ length: 12 }, (_, i) => `<span class="${i < 9 ? 'done' : i === 9 ? 'now' : ''}"></span>`).join('');
    const agmDays = UI.daysFromToday('2027-06-17');
    return `<div class="strip">
      <div class="cell" style="flex:1.4"><div class="k">Where you are</div><div class="v">December 2026 · month 10 of FY2026/27</div><div class="yearbar">${months}</div><div class="s mt-1">Mar ··· Feb · year-end 28 Feb 2027 (73 days)</div></div>
      <div class="cell"><div class="k">AGM</div><div class="v">${agmDays} days</div><div class="s">Planned Thu 17 Jun · law: by 30 Jun 2027 (PMR 17(1))</div></div>
      <div class="cell"><div class="k">Arrears</div><div class="v">${owing.length} of 24 accounts</div><div class="s">${UI.money(age.totals.total)} · all under 60 days</div></div>
      <div class="cell"><div class="k">Reserve</div><div class="v">${UI.money(res, { dp: 0 })}</div><div class="s">On plan: R 7 200 moved every month (X4)</div></div>
      <div class="cell"><div class="k">Last month</div><div class="v">P-2026-11 issued</div><div class="s">1 Dec · agrees to the cent</div></div></div>`;
  };

  const moneyTiles = () => {
    const w = W();
    const am = w.bankStatements.admin.months, rm = w.bankStatements.reserve.months;
    const unr = w.unallocatedReceipts.filter((u) => !['ALLOCATED', 'NOT_LEVY'].includes(u.state));
    const age = w.ageAnalyses['2026-12-17'];
    return UI.stats([
      { label: 'Admin account', value: UI.money(w.bankStatements.admin.closing), sub: `FNB ••4418 · imported ${UI.date(w.bankAccounts[0].lastImport.slice(0, 10), 'short')} ${UI.time(w.bankAccounts[0].lastImport)}`, spark: Object.values(am).map((m) => m.closing), go: '#/S18-funds' },
      { label: 'Reserve account', value: UI.money(w.bankStatements.reserve.closing), sub: 'FNB ••7730 · plan item funding 100% of need', spark: Object.values(rm).map((m) => m.closing), go: '#/S18-funds' },
      { label: 'Owners owe', value: UI.money(age.totals.total), sub: `${age.rows.filter((r) => r.total > 0).map((r) => 'section ' + UI.secNo(r.section)).join(', ')}`, tone: age.totals.total > 0 ? 'amber' : 'green', go: '#/S21-arrears' },
      { label: 'Unallocated', value: UI.money(unr.reduce((s, u) => s + u.amount, 0)), sub: unr.length ? `${unr.length} credit · reminders held` : 'Nothing waiting', tone: unr.length ? 'amber' : 'green', go: '#/S17-unallocated' },
    ], 2);
  };

  const statutory = () => {
    const rows = W().obligations.filter((o) => o.state !== 'DONE' && o.due >= '2026-12-01').sort((a, b) => a.due.localeCompare(b.due)).slice(0, 7);
    return rows.map((o) => `<div class="row" style="padding:7px 0;border-bottom:1px dashed var(--line);flex-wrap:nowrap">
      <div style="width:64px" class="tiny muted strong">${UI.date(o.due, 'short').toUpperCase()}<div>${UI.date(o.due).slice(-4)}</div></div>
      <div style="flex:1"><div class="small strong">${esc(o.title)}</div><div class="row mt-1" style="gap:4px">${UI.badge(o.state)} ${UI.rule(o.rule.split(';')[0])}</div></div></div>`).join('');
  };

  const openCases = () => {
    const w = W();
    const items = [];
    w.arrearsCases.filter((c) => c.state !== 'SETTLED').forEach((c) => items.push({ ref: c.id, title: `Section ${UI.secNo(c.section)} · ${UI.ownerName(c.section)}`, state: c.state, text: c.next ? c.next.text : (c.hold ? 'Held: ' + c.hold : '') }));
    const clm = w.claims.find((c) => c.id === 'CLM-2026-002'); items.push({ ref: clm.id, title: 'Geyser claim, sections 14 and 9', state: clm.state, text: 'Control account at R 0.00; close at TM-2027-01' });
    w.incidents.filter((i) => ['REPORTED', 'ROUTED', 'MONITORING'].includes(i.state)).slice(0, 3).forEach((i) => items.push({ ref: i.id, title: esc((i.description || i.title || '').slice(0, 60)), state: i.state, text: i.next || '' }));
    items.push({ ref: 'RD-2026-001', title: 'Repair demand, section 20 balcony', state: 'IN_PROGRESS', text: 'Repaired 27 Nov; inspect and close' });
    items.push({ ref: 'RA-2026-01', title: 'Conduct rule 15 (solar) at CSOS', state: 'IN_PROGRESS', text: 'Form B lodged; under quality assurance' });
    return items.map((i) => `<div class="row" style="padding:7px 0;border-bottom:1px dashed var(--line);flex-wrap:nowrap"><div style="flex:1;min-width:0"><div class="small strong">${i.title}</div><div class="tiny muted">${esc(i.text)}</div></div>${UI.ref(i.ref)}${UI.badge(i.state)}</div>`).join('');
  };

  const oversightToday = () => {
    const o = W().oversight;
    const m = o.money;
    const ffc = o.agent.ffc;
    const waiting = o.approvals.filter((a) => a.state === 'AWAITING_RELEASE');
    return UI.pageHeader({ kicker: 'Thursday 17 December 2026 · Protea Place · oversight mode', title: 'Good evening, Jabu.', display: true, subtitle: 'Your agent runs the day-to-day. Tally shows you, from your own bank statements, whether it is being done, and asks you to release every payment.' }) +
      `<div class="strip"><div class="cell" style="flex:2"><div class="k">Where you are</div><div class="v">${esc(o.today.strip)}</div></div></div>` +
      UI.sectionLabel('What matters now') +
      `<div class="grid-2">
        ${UI.card({ tone: 'red', label: 'Money · rule PMR 21(4)', title: `Reserve: the bank shows ${UI.money(m.reserve.bank)}, the agent reports ${UI.money(m.reserve.agentReported)}`, body: `<div class="small">${esc(m.reserve.possibleCause)}</div><div class="row mt-2">${UI.rule('PMR 24(5)')} ${UI.badge('Query AGQ-2026-07 open', 'amber', { plain: true })}</div>`, foot: UI.button({ label: 'Compare our money →', kind: 'primary', size: 'small', go: '#/S81-agent-money' }) })}
        ${UI.card({ tone: 'amber', label: 'Approvals · trustees release every payment', title: `${waiting.length} payments loaded by the agent wait for you`, body: waiting.map((a) => `<div class="row between small"><span>${esc(a.payee)}</span><b class="num">${UI.money(a.amount)}</b></div>`).join(''), foot: UI.button({ label: 'Review and release →', kind: 'primary', size: 'small', go: '#/S80-agent-approvals' }) })}
        ${UI.card({ tone: 'amber', label: 'Agent · Property Practitioners Act s47', title: `The agent's Fidelity Fund Certificate expires ${UI.date(ffc.validTo)}`, body: `<div class="small">${esc(ffc.note)}</div>`, foot: UI.button({ label: 'Agent overview →', kind: 'primary', size: 'small', go: '#/S78-agent' }) })}
        ${UI.card({ tone: 'red', label: 'Arrears · per owner, not a total', title: 'Unit 9: R 18 640.00, 90+ days, no step since 10 Sep', body: `<div class="small">The agent's pack shows a total. Tally shows the owner, the age and the last step.</div>`, foot: UI.button({ label: 'See the scorecard →', kind: 'primary', size: 'small', go: '#/S78-agent' }) })}
      </div>` + UI.sectionLabel('The scorecard, month by month') +
      UI.table({ columns: [{ key: 'month', label: 'Month', render: (r) => UI.date(r.month + '-01', 'month') }].concat(['pack', 'recon', 'approvals', 'arrears', 'workOrders', 'questions'].map((k, i) => ({ label: o.scorecard.measures[i].split(' ').slice(0, 3).join(' '), render: (r) => UI.badge(r[k] === 'GREEN' ? 'On time' : r[k] === 'AMBER' ? 'Late' : 'Missed', r[k] === 'GREEN' ? 'green' : r[k] === 'AMBER' ? 'amber' : 'red') }))), rows: o.scorecard.months, dense: true });
  };

  Tally.screen({
    id: 'S01-today', title: 'Today',
    journeys: ['J1 The levy month (step 1, 6, 8)', 'J2 The burst geyser (step 2, 5)', 'J4 One missed levy to a CSOS order', 'J5 A new trustee takes over', 'J6 Trustees supervise their agent (oversight mode)'],
    concepts: ['Today read model', 'Task', 'MonthEndPack', 'Obligation', 'ArrearsCase', 'Claim', 'Payment'],
    persona: 'Every trustee. Switch "You are" in the top bar: Pieter (finance), Lerato (chair), Anele (maintenance); Jabu in Protea Place (oversight).',
    rules: ['PMR 17(1)', 'PMR 21(3)(g)', 'PMR 25(2)', 'PMR 27(3)', 'PMR 14(4)(b)', 'CSOS Regs reg 15(3)'],
    reads: ['today.byPerson', 'tasks', 'bankStatements', 'ageAnalyses["2026-12-17"]', 'unallocatedReceipts', 'obligations', 'arrearsCases', 'claims', 'incidents', 'monthEndPacks', 'oversight'],
    notes: 'The first screen gives context before work: where you are in the year (month 10 of FY2026/27), what matters now (ranked cards, each with its rule and deadline), and what to do next (one button that opens the work prepared). The estimate of minutes keeps the promise on the canvas visible: <b>run your complex well in an evening a week</b> (self-managed tier, R599 a month). Snooze and Done change the in-memory task list.',
    render(ctx) {
      if (ctx.oversight) return oversightToday();
      const w = W();
      const pid = ctx.personId;
      const me = UI.person(pid);
      const plan = w.today.byPerson[pid] || { cards: [] };
      const tasks = myTasks(pid).sort(sortTasks);
      const now = tasks.filter((t) => ['NOW', 'SOON'].includes(t.priority));
      const later = tasks.filter((t) => !['NOW', 'SOON'].includes(t.priority));
      const mins = now.reduce((s, t) => s + ((KIND[t.kind] || {}).mins || 5), 0);
      const watch = plan.cards.filter((c) => ['WATCH', 'DECISION', 'BUILDING'].includes(c.kind));
      const coming = plan.cards.find((c) => c.kind === 'COMING');
      const role = { 'per-pieter-vanwyk': 'finance trustee', 'per-lerato-mokoena': 'chair', 'per-anele-dube': 'maintenance trustee' }[pid];
      return UI.pageHeader({ kicker: `Thursday 17 December 2026 · ${role}, section ${UI.secNo(me.sections[0])}`, title: `Good evening, ${esc(me.name.split(' ')[0])}.`, display: true,
          subtitle: `${esc(plan.headline || '')}. This week: ${UI.plural(now.length, 'thing')} that need you, about <b>${mins} minutes</b>. The rest of the evening is yours.`,
          actions: [{ label: 'All tasks', go: '#/S03-tasks' }, ctx.persona === 'finance' ? { label: 'Close December', go: '#/S20-month-end/p-2026-12' } : null, ctx.persona === 'maintenance' ? { label: 'Maintenance', go: '#/S35-maintenance' } : null, ctx.persona === 'chair' ? { label: 'Next meeting', go: '#/S54-trustee-meeting' } : null] }) +
        whereStrip() +
        UI.sectionLabel('What matters now', `ranked by deadline and risk · ${now.length} open`) +
        (now.length ? `<div class="grid-2">${now.map((t, i) => taskCard(t, i + 1)).join('')}</div>` : UI.card({ body: UI.empty({ title: 'Nothing needs you this week', text: 'Everything due is done or waiting on someone else.' }) })) +
        (watch.length ? `<div class="grid-2 mt-2">${watch.map((c) => UI.card({ tone: c.kind === 'WATCH' ? 'green' : 'blue', label: c.kind === 'DECISION' ? 'Decision in progress' : c.kind === 'BUILDING' ? 'Building' : 'Watching', title: esc(c.title), body: c.text ? `<div class="small">${esc(c.text)}</div>` : `<div class="small">${(c.lines || []).map(esc).join('<br>')}</div>`, right: c.ref ? UI.ref(c.ref) : '' })).join('')}</div>` : '') +
        `<div class="split mt-3"><div>` +
          UI.sectionLabel('The money at a glance', '17 Dec, from the bank statements') + moneyTiles() +
          `<div class="grid-2 mt-2">${UI.callout('green', '<b>Two trustees on every payment.</b> No payment this year went out on one signature; dual authorisation is on at FNB for both accounts. Exposure to one person: R 0.')}${UI.callout('blue', '<b>November agreed to the cent.</b> P-2026-11: owners owe R 2 927.39 = age analysis; admin R 38 295.00 and reserve R 165 480.00 = bank. ' + UI.link('S20-month-end/p-2026-11', 'Open the pack'))}</div>` +
          UI.sectionLabel('Open cases') + `<div class="card card-pad">${openCases()}</div>` +
        `</div><div>` +
          UI.sectionLabel('Next statutory dates') + `<div class="card card-pad">${statutory()}<div class="mt-2">${UI.link('S61-year', 'The whole year →')}</div></div>` +
          (coming ? UI.sectionLabel('Coming up for you') + `<div class="card card-pad small">${coming.lines.map((l) => `<div style="padding:4px 0">${esc(l)}</div>`).join('')}</div>` : '') +
          UI.sectionLabel('Later', `${later.length} tasks`) + `<div class="card card-pad">${later.length ? later.map((t) => `<div class="row" style="padding:6px 0;border-bottom:1px dashed var(--line);flex-wrap:nowrap"><a href="${taskHref(t)}" class="small" style="flex:1">${esc(t.title)}</a><span class="tiny muted nowrap">${UI.date(t.due, 'short')}</span></div>`).join('') : '<div class="muted small">Nothing else.</div>'}</div>` +
        `</div></div>`;
    },
  });

  Tally.action('today:snooze', (id) => {
    const t = W().tasks.find((x) => x.id === id);
    UI.drawer.open({ kicker: 'Snooze', title: esc(t.title), subtitle: 'A snooze needs a reason; it is kept with the task so the other trustees can see why it waited.',
      fields: [{ name: 'until', label: 'Until', type: 'date', value: '2026-12-21' }, { name: 'reason', label: 'Reason', type: 'textarea', placeholder: 'e.g. Waiting for Menlyn Rentals to reply' }], submit: 'Snooze',
      onSubmit(v) { if (!v.reason) { UI.toast('Give a reason', 'red'); return false; } t.snoozed = { until: v.until, reason: v.reason }; UI.toast(`Snoozed to ${UI.date(v.until, 'short')}: ${esc(v.reason)}`); Tally.refresh(); } });
  });
  Tally.action('today:done', (id) => { const t = W().tasks.find((x) => x.id === id); t.state = 'DONE'; t.doneOn = W().meta.today; UI.toast(`Done: ${esc(t.title)}`); Tally.refresh(); });
})();

/* ---------- S02 My schemes, S03 Tasks and approvals ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;

  Tally.screen({
    id: 'S02-schemes', title: 'My schemes',
    journeys: ['J6 Trustees supervise their agent (switch to Protea Place)'],
    concepts: ['Scheme', 'management mode (SELF_MANAGED, MANAGING_AGENT)', 'TrusteeBoard'],
    persona: 'A trustee of two schemes, a bookkeeper with several (Kgomotso keeps four), later a small agency.',
    rules: ['STSMA s2', 'PMR 28'],
    reads: ['schemesList', 'scheme', 'oversight.scheme'],
    notes: 'Switching here is the same as the scheme switcher in the top bar. Protea Place shows oversight mode: the Agent group appears in the menu and Today shows the agent\'s scorecard.',
    render(ctx) {
      const list = W().schemesList.filter((s) => s.role === 'Trustee' || s.role === 'Bookkeeper');
      const seen = {};
      const cards = list.filter((s) => { const k = s.scheme + s.role; if (seen[k]) return false; seen[k] = 1; return true; }).map((s) => {
        const current = (s.scheme === 'SCH-PROTEA' && ctx.oversight) || (s.scheme === 'SCH-MOPANIE' && !ctx.oversight && s.role === 'Trustee');
        const canSwitch = s.scheme === 'SCH-MOPANIE' || s.scheme === 'SCH-PROTEA';
        return UI.card({ tone: current ? 'green' : null, label: `${s.role}${s.mode ? ' · ' + (s.mode === 'OVERSIGHT' ? 'oversight (managing agent)' : 'self-managed') : ''}`, title: `${esc(s.name)}${current ? ' ' + UI.badge('You are here', 'green') : ''}`,
          body: `<div class="row between"><div><div class="bignum">${s.units || 24}</div><div class="muted tiny">units</div></div><div class="right"><div class="bignum" style="color:${s.alerts ? 'var(--amber-700)' : 'inherit'}">${s.alerts || 0}</div><div class="muted tiny">things need attention</div></div></div>
            <div class="small muted mt-2">${(s.for || []).map((p) => esc(UI.name(p))).join(', ')}</div>`,
          foot: canSwitch ? UI.button({ label: current ? 'Open Today' : 'Switch to this scheme', kind: current ? '' : 'primary', size: 'small', action: 'schemes:switch', arg: s.scheme === 'SCH-PROTEA' ? 'PROTEA' : 'MOPANIE' }) : '<span class="muted small">Bookkeeper access only (sample)</span>' });
      }).join('');
      return UI.pageHeader({ crumbs: ['Settings'], kicker: 'S02', title: 'My schemes', subtitle: 'Every scheme you have a role in, with what needs attention. A trustee usually has one; a bookkeeper or a trustee who sits on two boards has more.' }) +
        `<div class="grid-3">${cards}</div>` + UI.sectionLabel('The tiers') +
        `<div class="grid-3">${UI.card({ label: 'Self-managed', title: 'R 599 a month', body: '<div class="small">10–40 units, trustees run it. R 5 990 a year; +R 15 per unit above 40. Mopanie Gardens.</div>' })}${UI.card({ label: 'Oversight', title: 'R 349 a month', body: '<div class="small">10–40 units with a managing agent: see your own money, release every payment, score the agent. Protea Place.</div>' })}${UI.card({ label: 'Lite', title: 'R 249 a month', body: '<div class="small">Under 10 units.</div>' })}</div>`;
    },
  });
  Tally.action('schemes:switch', (s) => { Tally.setState({ scheme: s }, ['scheme']); Tally.go('#/S01-today'); Tally.refresh(); UI.toast(s === 'PROTEA' ? 'Protea Place: oversight mode' : 'Mopanie Gardens: self-managed'); });

  /* S03 */
  const releasable = (p, pid) => {
    if (!p) return { ok: false, why: 'No payment' };
    if (p.loadedBy === pid) return { ok: false, why: 'You loaded it; a different trustee must release it (PMR 21(3)(g), D1).' };
    if (p.payee === 'ctr-volt' && pid === 'per-anele-dube') return { ok: false, why: 'Declared interest in Volt Electrical (TM-2026-09): Anele may not release Volt payments (PMR 6(3), 14).' };
    return { ok: true };
  };
  window.TallyRelease = releasable;
  Tally.screen({
    id: 'S03-tasks', title: 'Tasks and approvals',
    journeys: ['J1 The levy month (release the reserve transfer)', 'J2 The burst geyser (sign the AOL)', 'J5 A new trustee takes over'],
    concepts: ['Task', 'Payment (PROPOSED → APPROVED → RELEASED → CLEARED)', 'Resolution (round robin)', 'Delegation'],
    persona: 'All trustees: Lerato as releaser, Pieter as loader, Anele as maintenance trustee.',
    rules: ['PMR 21(3)(g)', 'PMR 6(3)', 'PMR 14(4)(b)', 'STSMA s8(2)(b)'],
    reads: ['tasks', 'payments', 'resolutions (TR-2026-12)', 'delegations'],
    notes: 'Release checks are real: the loader cannot release their own payment, and Anele cannot release Volt Electrical (declared interest). Switch "You are" to see each trustee\'s list. Releasing marks the payment RELEASED in memory; it clears when the next statement shows the debit.',
    render(ctx) {
      const w = W(); const pid = ctx.personId;
      const scope = Tally.state.taskScope || 'mine';
      const all = w.tasks.filter((t) => t.state === 'OPEN' && (scope === 'all' || t.owner === pid)).sort(window.TallyTasks.sortTasks);
      const toRelease = w.payments.filter((p) => p.state === 'APPROVED');
      const sigs = w.resolutions.filter((r) => r.state === 'OPEN' && r.signatures);
      const done = w.tasks.filter((t) => t.state === 'DONE');
      const payRows = UI.table({ columns: [
        { label: 'Payment', render: (p) => `${UI.ref(p.id)}<div class="small mt-1">${esc(p.description)}</div>` },
        { label: 'Payee', render: (p) => esc(UI.name(p.payee)) },
        { label: 'Basis', render: (p) => `${UI.ref(p.basis.ref.split('+')[0])}${p.delegation ? ' ' + UI.rule(p.delegation) : ''}` },
        { label: 'Loaded by', render: (p) => esc(UI.firstName(p.loadedBy)) },
        { label: 'Amount', num: true, render: (p) => `<b>${UI.money(p.amount)}</b>` },
        { label: '', render: (p) => { const r = releasable(p, pid); return r.ok ? UI.button({ label: 'Release', kind: 'primary', size: 'small', action: 'tasks:release', arg: p.id }) : `<span class="tiny muted" title="${esc(r.why)}">${esc(r.why.split(':')[0].split(';')[0])}</span>`; } },
      ], rows: toRelease, empty: 'Nothing waiting for release.' });
      const sigRows = sigs.map((r) => {
        const mine = r.signatures.find((s) => s.person === pid);
        return UI.card({ label: `Round robin · closes ${UI.date(r.closesOn)}`, title: `${UI.ref(r.id)} ${esc(r.text)}`, body: UI.checklist(r.signatures.map((s) => ({ label: esc(UI.name(s.person)), done: !!s.on, note: s.on ? `${UI.date(s.on.slice(0, 10))} ${UI.time(s.on)} · “${esc(s.reply)}”` : 'Not yet signed' }))) + `<div class="small muted mt-1">${esc(r.note || '')}</div>`,
          foot: mine && !mine.on ? UI.button({ label: 'Sign: “I agree to the resolution as worded”', kind: 'primary', size: 'small', action: 'tasks:sign', arg: r.id }) : `<span class="small muted">${mine ? 'You have signed.' : 'You are not a signatory.'}</span>` });
      }).join('');
      return UI.pageHeader({ crumbs: ['Today'], kicker: 'S03', title: 'Tasks and approvals', subtitle: 'Everything waiting for you: payments to release, signatures, actions due. Each one opens with the work prepared.',
          actions: [{ label: scope === 'mine' ? 'Show every trustee\'s' : 'Show only mine', action: 'tasks:scope' }] }) +
        UI.stats([{ label: 'Payments to release', value: String(toRelease.length), sub: UI.money(toRelease.reduce((s, p) => s + p.amount, 0)), tone: toRelease.length ? 'amber' : 'green' }, { label: 'Signatures', value: String(sigs.length), sub: sigs.map((s) => s.id).join(', ') || 'none' }, { label: scope === 'mine' ? 'My open tasks' : 'All open tasks', value: String(all.length), sub: `${all.filter((t) => t.priority === 'NOW').length} now` }, { label: 'Done this session', value: String(done.length), sub: 'kept with the record' }]) +
        UI.sectionLabel('Payments waiting for a second trustee', 'one loads, a different one releases') + payRows +
        (sigs.length ? UI.sectionLabel('Signatures') + `<div class="grid-2">${sigRows}</div>` : '') +
        UI.sectionLabel(scope === 'mine' ? 'My tasks' : 'Every trustee\'s tasks') +
        UI.table({ columns: [
          { label: '', width: '70px', render: (t) => UI.badge(t.priority) },
          { label: 'Task', render: (t) => `<a href="${window.TallyTasks.taskHref(t)}"><b>${esc(t.title)}</b></a>${t.why ? `<div class="sub">${esc(t.why)}</div>` : ''}` },
          { label: 'Who', render: (t) => esc(UI.firstName(t.owner)) },
          { label: 'Rule', render: (t) => UI.rule(((window.TallyTasks.KIND[t.kind] || {}).rule || '').split(';')[0]) },
          { label: 'Due', render: (t) => `<span class="nowrap">${UI.date(t.due, 'short')}</span><div class="sub">${UI.rel(t.due)}</div>` },
          { label: '', render: (t) => UI.button({ label: 'Done', size: 'small', action: 'today:done', arg: t.id }) },
        ], rows: all });
    },
  });
  Tally.action('tasks:scope', () => { Tally.state.taskScope = Tally.state.taskScope === 'all' ? 'mine' : 'all'; Tally.refresh(); });
  Tally.action('tasks:release', (id) => {
    const p = W().payments.find((x) => x.id === id); const pid = Tally.personId();
    const r = releasable(p, pid); if (!r.ok) { UI.toast(r.why, 'red'); return; }
    UI.confirm({ title: `Release ${UI.money(p.amount)} to ${esc(UI.name(p.payee))}?`, body: `${UI.dl([['Payment', UI.ref(p.id)], ['What for', esc(p.description)], ['Basis', `${UI.ref(p.basis.ref.split('+')[0])} (${esc(p.basis.kind.replace(/_/g, ' ').toLowerCase())})`], ['Delegation', `${UI.rule(p.delegation || '')} cap R 15 000`], ['Loaded by', esc(UI.name(p.loadedBy))], ['Released by', `${esc(UI.name(pid))} (you)`], ['Bank details', 'Verified by phone (contractor record)']])}<div class="mt-2">${UI.callout('green', 'Two different trustees: loader and releaser. The release mirrors FNB\'s dual authorisation; the payment clears when the next statement shows the debit.')}</div>`, confirm: 'Release payment',
      onConfirm() { p.state = 'RELEASED'; p.releasedBy = pid; p.releasedOn = W().meta.today; W().tasks.filter((t) => t.ref === id).forEach((t) => { t.state = 'DONE'; }); UI.toast(`${id} released by ${esc(UI.firstName(pid))}. It clears when the statement shows the debit.`); Tally.refresh(); } });
  });
  Tally.action('tasks:sign', (id) => {
    const r = W().resolutions.find((x) => x.id === id); const pid = Tally.personId();
    const s = r.signatures.find((x) => x.person === pid); s.on = W().meta.today + 'T20:15'; s.reply = 'I agree to the resolution as worded.';
    if (r.signatures.every((x) => x.on)) { r.state = 'PASSED'; r.note = 'All three trustees signed; passed as a written trustee resolution (PMR 14(4)(b)).'; }
    W().tasks.filter((t) => t.ref === id && t.owner === pid).forEach((t) => { t.state = 'DONE'; });
    UI.toast(r.state === 'PASSED' ? `${id} passed: every trustee has signed.` : `Signed ${id}.`); Tally.refresh();
  });
})();

/* ---------- S05 Scheme set-up, S06 Scheme settings ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;

  const steps = () => {
    const w = W();
    const sumPQ = w.sections.reduce((s, x) => s + x.registeredPQ, 0);
    const notElected = w.people.filter((p) => (p.roles || []).some((r) => r === 'OWNER' || r === 'DIRECTOR_OF_OWNER' || r === 'TRUSTEE_OF_OWNER') && p.serviceAddress && p.serviceAddress.kind === 'SECTION');
    const invited = w.people.filter((p) => p.portal === 'INVITED' || p.portal === 'TENANT_INVITED');
    return [
      { id: 'identity', n: 1, title: 'The scheme', state: 'done', done: '2025-09-02', text: `${esc(w.scheme.legalName)} · ${esc(w.scheme.ssNumber)} · CSOS ${esc(w.scheme.csosRegistrationNo)} · domicilium section 21 (Form A lodged 8 Sep 2025)`, rule: 'STSMA s3(1)(o); PMR 4(1)-(3)' },
      { id: 'sections', n: 2, title: 'Sections and PQs from the sectional plan', state: 'done', done: '2025-09-02', text: `24 primary sections imported from SS 412/1998; registered PQs sum to <b>${sumPQ.toFixed(4)}</b> (never calculated, imported).`, rule: 'STA s32; STSMA s11', action: { label: 'Re-import the plan', action: 'setup:pq' } },
      { id: 'owners', n: 3, title: 'Owners, occupiers, bondholders', state: 'done', done: '2025-09-04', text: `${w.ownerships.length} ownerships (1 company, 1 trust, 2 joint), ${w.occupancies.filter((o) => o.basis !== 'OWNER').length} occupiers who are not owners, ${w.bondholders.length} registered bondholders.`, rule: 'PMR 27(2)(b)-(c)' },
      { id: 'addresses', n: 4, title: 'Service addresses and written elections', state: notElected.length ? 'warn' : 'done', text: `${notElected.length} owners are still served at the section (no written email election): ${notElected.map((p) => esc(p.name)).join(', ')}. Notices of special resolutions go to them by hand or registered post.`, rule: 'PMR 4(5); STSMA s6(3)-(4)', action: { label: 'Ask them to elect an email', action: 'setup:elect' } },
      { id: 'trustees', n: 5, title: 'Trustees, offices and declared interests', state: 'done', done: '2026-06-25', text: 'Lerato Mokoena (chair), Pieter van Wyk (finance), Anele Dube (maintenance, interest declared in Volt Electrical). Quorum 2.', rule: 'PMR 6(3); PMR 13(1)' },
      { id: 'year', n: 6, title: 'Financial year-end and management mode', state: 'done', done: '2025-09-02', text: 'Year-end 28 February (an older scheme keeps its year, PMR 21(1)). Self-managed since 31 Aug 2025.', rule: 'PMR 21(1)' },
      { id: 'resolutions', n: 7, title: 'Budget and the resolutions in force', state: 'done', done: '2026-06-25', text: 'Levies TR-2026-06, interest TR-2026-07 (with levy notice LN-2026-06 stating the rate), delegations TR-2026-08. Interest stays off until both a resolution and a notice are linked.', rule: 'STSMA s3(2); PMR 21(3)(c); PMR 25(1)(c)' },
      { id: 'balances', n: 8, title: 'Opening balances, checked against the AFS', state: 'done', done: '2025-09-10', text: 'Owners\' balances at 1 Sep 2025 from Capitol\'s handover HO-2025-01; three were "unconfirmed" until the FY2025/26 audit agreed them. Bank: admin R 18 514.93 and reserve R 96 000.00 at 1 Mar 2026 = audited AFS.', rule: 'PMR 26(1)(a)' },
      { id: 'bank', n: 9, title: 'Six months of bank statements', state: 'done', done: '2025-09-12', text: 'Mar–Aug 2025 statements loaded to learn payer patterns (how MG81 was recognised as section 18).', rule: 'PMR 26(1)(b)' },
      { id: 'policy', n: 10, title: 'Insurance policy schedule', state: 'done', done: '2026-04-02', text: 'POL-2026-27, Kudu Mutual, R 43.2m buildings sum insured; valuation due (last March 2024).', rule: 'PMR 23(3)-(4)' },
      { id: 'plan', n: 11, title: 'The 10-year plan', state: 'done', done: '2026-06-18', text: 'MRRP-2026 approved at the AGM: four items, R 599 000; the 2027 draft is in progress.', rule: 'PMR 22' },
      { id: 'portal', n: 12, title: 'Invite owners and tenants to the portal', state: invited.length ? 'warn' : 'done', text: `${invited.length} invitations not yet accepted: ${invited.map((p) => esc(p.name)).join(', ')}.`, rule: 'POPIA s18 (processing notice)', action: { label: 'Resend invitations', action: 'setup:invite' } },
    ];
  };

  Tally.screen({
    id: 'S05-setup', title: 'Scheme set-up',
    journeys: ['J5 A new trustee takes over (what was brought in, and what is still a gap)', 'Leaving an agent (C14 → C15)'],
    concepts: ['Scheme', 'Section (registered PQ, levy quota)', 'Ownership', 'Occupancy', 'Person (service address)', 'TrusteeBoard', 'opening balances'],
    persona: 'Pieter and Lerato when Mopanie left Capitol Sectional Managers (Sep 2025); any new scheme.',
    rules: ['STA s32', 'STSMA s11', 'PMR 4(5)', 'PMR 27(2)', 'PMR 27(7)', 'PMR 21(3)(c)'],
    reads: ['scheme', 'sections', 'ownerships', 'occupancies', 'bondholders', 'people', 'trusteeBoard', 'handovers (HO-2025-01)'],
    notes: 'Mopanie was brought in from the outgoing agent\'s records in September 2025 (records demanded under PMR 27(7) on 1 Sep, received 10 Sep). The wizard shows each step with its date and evidence, and the gaps that are still open become tasks on Today. In the steel thread the scheme is loaded from a seed file only.',
    render(ctx) {
      const list = steps(); const cur = Tally.state.setupStep || 'sections';
      const step = list.find((s) => s.id === cur) || list[0];
      const done = list.filter((s) => s.state === 'done').length;
      const sumPQ = W().sections.reduce((s, x) => s + x.registeredPQ, 0);
      const detail = step.id === 'sections' ? UI.table({ dense: true, columns: [{ label: 'Size', render: (r) => r.area + ' m²' }, { label: 'Sections', num: true, key: 'count' }, { label: 'PQ each', num: true, render: (r) => UI.pq(r.pq) }, { label: 'PQ total', num: true, render: (r) => UI.pq(r.pq * r.count) }], rows: [{ area: 70, count: 8, pq: 0.035 }, { area: 85, count: 12, pq: 0.0425 }, { area: 105, count: 4, pq: 0.0525 }], foot: ['Total', '24', '', `<b>${sumPQ.toFixed(4)}</b>`] }) + `<div class="mt-2">${UI.callout('green', '<b>SO1 holds:</b> Σ PQ = 1.0000. PQs are imported from the registered sectional plan and never calculated; a levy quota different from the PQ needs a special-resolution rule (STSMA s11(2)).')}</div><div class="mt-2">${UI.dropzone({ id: 'plan-upload', title: 'Drop the sectional plan schedule (PDF or CSV)', hint: 'Tally reads the participation quota schedule and checks the sum', sample: { label: 'Use SS 412/1998 (sample)', action: 'setup:pq' } })}</div>`
        : `<div class="small">${step.text}</div>${step.action ? `<div class="mt-2">${UI.button(Object.assign({ kind: 'primary' }, step.action))}</div>` : ''}`;
      return UI.pageHeader({ crumbs: ['Settings'], kicker: 'S05 · scheme set-up', title: 'Bring the scheme in', subtitle: `Mopanie Gardens came in from Capitol Sectional Managers' handover (HO-2025-01) in September 2025. ${done} of ${list.length} steps are complete; the open ones are on Today.`, actions: [{ label: 'Start a new scheme', action: 'setup:new' }] }) +
        `<div class="row mb-2" style="gap:14px"><div style="flex:1">${UI.meter(done, list.length)}</div><b class="num">${done}/${list.length}</b></div>` +
        `<div class="split-r"><div class="card" style="padding:6px">${list.map((s) => `<a href="javascript:void 0" data-action="setup:step" data-arg="${s.id}" class="row" style="padding:9px 10px;border-radius:8px;flex-wrap:nowrap;${s.id === step.id ? 'background:var(--green-50)' : ''}"><span class="badge ${s.state === 'done' ? 'green' : 'amber'} plain" style="min-width:24px;justify-content:center">${s.state === 'done' ? '✓' : s.n}</span><span class="small ${s.id === step.id ? 'strong' : ''}" style="flex:1;color:var(--ink)">${esc(s.title)}</span></a>`).join('')}</div>
          <div>${UI.card({ label: `Step ${step.n} of ${list.length}`, title: esc(step.title), right: step.state === 'done' ? UI.badge(`Done ${UI.date(step.done, 'dmy')}`, 'green') : UI.badge('Gap', 'amber'), body: detail + `<div class="row mt-2">${UI.rule(step.rule)}</div>` })}
          ${UI.sectionLabel('From the outgoing agent')}${UI.callout('blue', '<b>Records demand, PMR 27(7).</b> Capitol had 10 days to hand over every record. Demanded 1 Sep 2025, received 10 Sep 2025, with gaps: no proxy forms for the 2024 AGM and two owners\' ledgers before 2022. ' + UI.ref('HO-2025-01'))}</div></div>`;
    },
  });
  Tally.action('setup:step', (id) => { Tally.state.setupStep = id; Tally.refresh(); });
  Tally.action('setup:pq', () => UI.toast('Read SS 412/1998: 24 sections, Σ PQ = 1.0000. No change to the registered quotas.'));
  Tally.action('setup:elect', () => UI.toast('Election request sent to 6 owners with a one-tap written election (PMR 4(5)); answers are filed as evidence.'));
  Tally.action('setup:invite', () => UI.toast('Invitations resent to 5 people by email and WhatsApp.'));
  Tally.action('setup:new', () => UI.drawer.open({ kicker: 'New scheme', title: 'Start a new scheme', subtitle: 'From a spreadsheet, or from an outgoing agent\'s handover.', fields: [{ name: 'name', label: 'Scheme name', type: 'text', placeholder: 'e.g. Bougainvillea Court' }, { name: 'ss', label: 'Sectional scheme number', type: 'text', placeholder: 'SS 000/0000' }, { name: 'from', label: 'Coming from', type: 'radio', options: [['SHEET', 'Our own spreadsheets'], ['AGENT', 'A managing agent (Tally drafts the PMR 27(7) records demand)'], ['NEW', 'A new development (first meeting; Reg 2 does not apply yet)']] }, { name: 'plan', label: 'Sectional plan schedule', type: 'file' }], submit: 'Create (simulated)', onSubmit(v) { UI.toast(`Set-up started for ${esc(v.name || 'the new scheme')} (simulated).`); } }));

  /* S06 */
  Tally.screen({
    id: 'S06-settings', title: 'Scheme settings',
    journeys: ['All: these settings feed the levy run, interest, the reserve transfer and every notice'],
    concepts: ['Scheme', 'LevySchedule (due-date rule, rounding)', 'InterestRule', 'InterFundTransfer (basis)', 'configurable rule with a conservative default'],
    persona: 'Lerato (chair) and Pieter (finance). A change that alters a charge needs a resolution reference.',
    rules: ['PMR 21(1)', 'PMR 25(1)(b)', 'PMR 24(3)(a)', 'PMR 4(5)'],
    reads: ['scheme.settings', 'scheme.settings.configurableRules', 'trusteeBoard', 'bankAccounts.mandate'],
    notes: 'Where the law is uncertain Tally carries a configurable rule with the conservative default, its source and the conflict marker, never a hard-coded fact. Changing one asks for the resolution it rests on.',
    render() {
      const s = W().scheme; const st = s.settings;
      const tab1 = `<div class="grid-2">${UI.card({ title: 'Identity', body: UI.dl([['Legal name', esc(s.legalName)], ['Sectional scheme', esc(s.ssNumber)], ['CSOS registration', esc(s.csosRegistrationNo)], ['CSOS Connect login', esc(UI.name(s.csosConnectHolder))], ['Address', esc(`${s.address.street}, ${s.address.suburb}, ${s.address.city} ${s.address.postalCode}`)], ['Domicilium', esc(s.domicilium.text)], ['Information officer', esc(UI.name(s.informationOfficer))]]) })}
        ${UI.card({ title: 'How the scheme runs', body: UI.dl([['Financial year', esc(s.financialYearLabel) + ' ' + UI.rule('PMR 21(1)')], ['Management mode', UI.badge(s.managementMode) + ` since ${UI.date(s.selfManagedSince)}`], ['Trustees', `${s.trusteesNumber} (AGM-2026-08) · quorum ${s.trusteeQuorum}`], ['Standing trustee meeting', esc(s.standingTrusteeMeeting)], ['Bookkeeper', esc(UI.name(s.bookkeeper)) + ' · view only'], ['Auditor', esc(UI.name(s.auditor))]]) })}</div>`;
      const tab2 = `<div class="grid-2">${UI.card({ title: 'Levies and payments', body: UI.dl([['Payment reference', esc(s.referenceFormat)], ['Due date rule', esc(st.dueDateRule)], ['Rounding policy', esc(st.roundingPolicy)], ['Allocation order', st.allocationOrder.map((x) => x.replace(/_/g, ' ').toLowerCase()).join(' → ')], ['Reserve transfer basis', `<b>${esc(st.reserveTransferBasis)}</b> (TR-2026-08): the full reserve levy raised moves each month`], ['Reserve transfer day', esc(st.reserveTransferDay)]]), foot: UI.button({ label: 'Change with a resolution', size: 'small', action: 'settings:change', arg: 'Levies and payments' }) })}
        ${UI.card({ title: 'Bank mandate', body: UI.dl([['Dual authorisation', UI.badge('On', 'green') + ' both accounts'], ['Signatories', W().bankAccounts[0].mandate.signatories.map(UI.name).map(esc).join(', ')], ['Last change', esc(W().bankAccounts[0].mandate.change) + ' · ' + UI.date(W().bankAccounts[0].mandate.lastChanged)], ['Viewers', W().bankAccounts[0].viewers.map(UI.name).map(esc).join(', ')]]), foot: UI.button({ label: 'Delegations and mandate (S30)', size: 'small', go: '#/S30-delegations' }) })}</div>`;
      const tab3 = UI.table({ columns: [{ label: 'Rule', render: (r) => `<b>${esc(r.rule)}</b>` }, { label: 'Value used', render: (r) => esc(r.value) }, { label: 'Source', render: (r) => `<span class="small">${esc(r.source)}</span>` }, { label: 'Marker', render: (r) => UI.badge(r.marker, r.marker.indexOf('CONFLICT') >= 0 || r.marker.indexOf('GAP') >= 0 ? 'amber' : 'blue', { plain: true }) }, { label: '', render: (r) => UI.button({ label: 'Change', size: 'small', action: 'settings:change', arg: r.rule }) }], rows: st.configurableRules });
      const tab4 = `<div class="grid-2">${UI.card({ title: 'Tally subscription', body: UI.dl([['Tier', '<b>Self-managed</b> · 24 units'], ['Price', 'R 599 a month, or R 5 990 a year (excl. VAT)'], ['Paid from', 'Admin fund · BL-SUNDRY (to move to its own line in the FY2027/28 budget)'], ['Renews', '1 Sep 2027']]) })}${UI.card({ title: 'Who can see what', body: UI.checklist([{ label: 'Trustees: everything', done: true }, { label: 'Bookkeeper: money, view only; no payments; no proxies (PMR 20(6))', done: true }, { label: 'Auditor: the FY2026/27 audit room from 1 Mar 2027', done: true }, { label: 'Broker: one claim or the renewal pack', done: true }, { label: 'Owners: their own account and the shared documents', done: true }, { label: 'ID numbers masked by default (POPIA)', done: true }]) })}</div>`;
      return UI.pageHeader({ crumbs: ['Settings'], kicker: 'S06', title: 'Scheme settings', subtitle: 'How Mopanie Gardens runs. Anything that changes what an owner is charged rests on a resolution, and the change is logged with it.' }) +
        UI.tabs({ id: 's06', tabs: [{ id: 'scheme', label: 'Scheme', content: tab1 }, { id: 'money', label: 'Levies, bank and transfers', content: tab2 }, { id: 'rules', label: 'Configurable rules', count: st.configurableRules.length, content: tab3 }, { id: 'plan', label: 'Subscription and access', content: tab4 }] });
    },
  });
  Tally.action('settings:change', (what) => UI.drawer.open({ kicker: 'Change a setting', title: esc(what), subtitle: 'The change takes effect from the resolution\'s effective date and is logged with it.', fields: [{ name: 'value', label: 'New value', type: 'text' }, { name: 'resolution', label: 'Resolution it rests on', type: 'select', options: W().resolutions.filter((r) => r.state === 'IN_FORCE' || r.state === 'OPEN').map((r) => [r.id, r.id + ' · ' + r.text.slice(0, 60)]) }, { name: 'from', label: 'Effective from', type: 'date', value: '2027-03-01' }], submit: 'Record change', onSubmit(v) { if (!v.value) { UI.toast('Enter the new value', 'red'); return false; } UI.toast(`${esc(what)} → “${esc(v.value)}” from ${UI.date(v.from, 'short')}, on ${esc(v.resolution)} (simulated).`); } }));
})();

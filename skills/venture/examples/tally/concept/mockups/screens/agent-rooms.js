/* screens/agent-rooms.js — People › Agent, oversight mode for Protea Place (S78 Agent overview, S79 Mandate,
 * S80 Agent approvals, S81 Our money), and the outside rooms, each its own door: S82 Bookkeeper's workbench,
 * S83 Audit room, S84 Broker room.
 * SAMPLE DATA. Reads WORLD.oversight (Protea Place, its agent, mandate, scorecard, approvals, money, queries),
 * WORLD.outsideRooms, bankStatements, unallocatedReceipts, payments, budgetLines, audits, monthEndPacks, policy,
 * claims, claimsRegister, valuations. Everything done here changes WORLD in memory only.
 *
 * Decisions taken (headless run, no questions asked):
 * - Opening any agent screen (S78-S81) switches the scheme to Protea Place (oversight mode), because the agent
 *   area exists only there; a toast says so. Switch back with the scheme select in the top bar.
 * - The persona in oversight is Jabu Ngcobo (chair of Protea Place). A trustee releases each agent payment; the agent's
 *   own fee (PP-2026-12-03) is assigned to Hettie Kruger, so Jabu releasing it is allowed but recorded as such.
 * - Trustee "instructions" to the agent and new queries are numbered on from AGQ-2026-10 and kept in
 *   WORLD.oversight.queries. The R4,250 is treated as unexplained until the agent answers AGQ-2026-07 (due today).
 * - The bookkeeper's journal suggestions are derived here from the December admin bank lines and their matches
 *   (payments carry budget lines; receipts go to levy debtors); the GL account names are a sample chart of accounts.
 * - The audit room's request list follows PMR 26(1)(c) and PMR 26(5); each item points at the records that answer it.
 * - The broker room shows the open claim CLM-2026-002, the renewal (1 Apr 2027) and the three-yearly valuation due
 *   12 Mar 2027 (VAL-2027-01, round robin TR-2026-12 2 of 3 signed). The broker sees no money records.
 */
(function () {
  const W = () => window.WORLD;
  const O = () => window.WORLD.oversight;
  const esc = UI.esc;
  const AR = (window.TallyAR = window.TallyAR || {});
  const enc = (s) => encodeURIComponent(String(s).toLowerCase());

  UI.refRoutes.unshift(
    [/^AGQ-/, () => '#/S78-agent'],
    [/^PP-\d{4}-\d\d-\d+$/, () => '#/S80-agent-approvals'],
    [/^MAN-/, () => '#/S79-agent-mandate'],
    [/^AQ-/, () => '#/S83-auditor'],
    [/^BK-/, () => '#/S82-bookkeeper'],
  );

  /** the agent area exists only for Protea Place: switch to it (decision in the header) */
  AR.ensureOversight = (ctx) => { if (!ctx.oversight) { Tally.setState({ scheme: 'PROTEA' }, ['scheme']); AR._switched = true; } };
  AR.afterSwitch = () => { if (AR._switched) { AR._switched = false; UI.toast('Switched to Protea Place: the agent area exists only in oversight mode.'); Tally.refresh(); } };
  AR.crumbs = (label) => ['People', { label: 'Agent', go: '#/S78-agent' }].concat(label ? [label] : []);
  AR.TONE = { GREEN: 'green', AMBER: 'amber', RED: 'red' };
  AR.mark = (v) => UI.badge(v === 'GREEN' ? 'Yes' : v === 'AMBER' ? 'Late / part' : 'No', AR.TONE[v]);
  AR.nextQ = () => { const n = O().queries.map((q) => Number(q.id.slice(-2))).reduce((a, b) => Math.max(a, b), 0) + 1; return `AGQ-2026-${String(n).padStart(2, '0')}`; };
  AR.tname = (id) => { const t = (O().trustees || []).find((x) => x.id === id); return t ? t.name : UI.name(id); };
  AR.addQuery = (text, due, kind) => { const id = AR.nextQ(); O().queries.push({ id, raisedBy: Tally.personId(), raisedOn: W().meta.today, text, state: 'OPEN', due, kind: kind || 'QUERY', captured: true }); return id; };

  /* ---------- S78 Agent overview ---------- */
  Tally.screen({
    id: 'S78-agent', title: 'Agent overview',
    journeys: ['J6 Trustees supervise their agent: the scorecard shows the late age analysis and an account with no step for 90 days'],
    concepts: ['ManagingAgent', 'FidelityFundCertificate (FFC)', 'Mandate', 'MonthlyReport', 'Scorecard', 'AgentQuery', 'Instruction'],
    persona: 'Jabu Ngcobo, chair of Protea Place: "It\'s our money and our liability, but I can\'t see it."',
    rules: ['Property Practitioners Act s47-48 (FFC)', 'PMR 28(5) agent under trustees\' supervision', 'PMR 21(4)(b) trust account', 'PMR 25(2) final notice', 'CSOS Act s39(1)(e)'],
    reads: ['oversight.agent (ffc, fidelityCover, trustAccount)', 'oversight.reports', 'oversight.scorecard', 'oversight.queries', 'oversight.money.arrears'],
    notes: 'Five months of the agent\'s work on one page, measured from what Tally holds rather than from the agent\'s pack. Four flags, each with what the trustees can do: the FFC expires on 31 Dec (ask for the 2027 certificate; without it the agent may not lawfully take a fee); the reserve is R4,250 below the agent\'s figure (open S81); unit 9 has been 90+ days in arrears with no step since the final notice of 10 Sep (instruct a CSOS application or put it on the agenda); the November pack came two days late. "Raise a query" and "Instruct" write to the agent and start a clock.',
    render(ctx) {
      AR.ensureOversight(ctx);
      const o = O(); const a = o.agent; const ffc = a.ffc; const m = o.money;
      const ffcDays = UI.daysFromToday(ffc.validTo);
      const open = o.queries.filter((q) => q.state === 'OPEN');
      const late = o.reports.filter((r) => !r.onTime).length;
      const u9 = m.arrears.byOwner.find((x) => x.unit === 9);
      const ffcIn = !!ffc.renewedTo;
      const flag = (tone, label, title, text, actions) => UI.card({ tone, label, title, body: `<div class="small">${text}</div>`, foot: UI.buttons(actions.map((x) => Object.assign({ size: 'small' }, x))) });
      const scoreRows = o.scorecard.months;
      const keys = ['pack', 'recon', 'approvals', 'arrears', 'workOrders', 'questions'];
      const greens = scoreRows.reduce((s, r) => s + keys.filter((k) => r[k] === 'GREEN').length, 0);
      return UI.pageHeader({ crumbs: AR.crumbs(), kicker: `S78 · Protea Place · ${o.scheme.units} units · ${esc(o.scheme.ssNumber)}`, title: esc(a.name.replace(' (fictional)', '')),
        subtitle: `Managing agent since ${UI.date(o.mandate.startedOn, 'dmy')} · portfolio manager ${esc(a.portfolioManager.name)} (${esc(a.portfolioManager.email)}, ${esc(a.portfolioManager.phone)}) · ${esc(o.scheme.note)}`,
        status: `${UI.badge('OVERSIGHT')} ${UI.ref(o.mandate.id)}`,
        actions: [{ label: 'Raise a query…', kind: 'primary', action: 'ag:query' }, { label: 'Instruct the agent…', action: 'ag:instruct' }, { label: 'Our money', go: '#/S81-agent-money' }] }) +
        UI.stats([
          { label: 'Fidelity Fund Certificate', value: ffcIn ? 'Renewed' : `${ffcDays} days`, tone: ffcIn ? 'green' : ffcDays <= 31 ? 'red' : 'amber', sub: ffcIn ? `valid to ${UI.date(ffc.renewedTo, 'dmy')}` : `expires ${UI.date(ffc.validTo)} · ${esc(ffc.category)}`, dark: !ffcIn },
          { label: 'Reserve: bank vs agent', value: m.reserve.matches ? 'Matches' : UI.money(m.reserve.difference), tone: m.reserve.matches ? 'green' : 'red', sub: `bank ${UI.money(m.reserve.bank, { dp: 0 })} · agent ${UI.money(m.reserve.agentReported, { dp: 0 })} at ${UI.date(m.asAt, 'short')}`, go: '#/S81-agent-money' },
          { label: 'Unit 9 arrears', value: UI.money(u9.amount, { dp: 0 }), tone: u9.stepSince === 'NONE' ? 'red' : 'amber', sub: `${u9.days} days · ${u9.stepSince === 'NONE' ? 'no step since ' + UI.date(u9.lastStep.slice(-10), 'dm') : esc(u9.lastStep)}` },
          { label: 'Open queries', value: String(open.length), tone: open.length ? 'amber' : 'green', sub: `${late} of ${o.reports.length} monthly packs late · ${greens} of ${scoreRows.length * keys.length} measures green` },
        ]) +
        UI.sectionLabel('What needs the trustees, and what you can do') +
        `<div class="grid-2">
          ${ffcIn ? flag('green', 'Agent · PPA s47', 'The 2027 Fidelity Fund Certificate is on file', `Recorded ${UI.date(ffc.renewedOn, 'dmy')}, valid to ${UI.date(ffc.renewedTo, 'dmy')}.`, []) : flag('red', 'Agent · Property Practitioners Act s47-48', `FFC expires ${UI.date(ffc.validTo)}: ${ffcDays} days`, `${esc(ffc.note)} An agent without a valid certificate may not act or claim a fee; the trustees would have to hold the agent's January fee. Asked on 15 Dec (${UI.ref('AGQ-2026-09')}).`, [{ label: 'Record the new certificate…', kind: 'primary', action: 'ag:ffc' }, { label: 'Send a reminder', action: 'ag:remind', arg: 'AGQ-2026-09' }])}
          ${flag(m.reserve.matches ? 'green' : 'red', 'Money · PMR 24(5)', m.reserve.matches ? 'Reserve matches the bank' : `Reserve is ${UI.money(Math.abs(m.reserve.difference))} below the agent's figure`, esc(m.reserve.possibleCause) + ` · query ${UI.ref(m.reserve.query)} due ${UI.date('2026-12-17', 'short')}.`, [{ label: 'Compare our money →', kind: 'primary', go: '#/S81-agent-money' }])}
          ${flag(u9.stepSince === 'NONE' ? 'red' : 'green', 'Arrears · per owner, not a total', `Unit 9: ${UI.money(u9.amount)}, ${u9.days} days, ${u9.stepSince === 'NONE' ? 'nothing done since the final notice of 10 Sep' : esc(u9.lastStep)}`, `Under the mandate the agent collects "to final notice" (AG-2); the next step needs a trustee resolution: a CSOS application for a fixed amount (CSOS Act s39(1)(e)), an acknowledgement of debt, or an attorney. Every month without a step adds interest the owner may never pay and moves the debt toward prescription. Asked on 12 Dec (${UI.ref('AGQ-2026-08')}).`, u9.stepSince === 'NONE' ? [{ label: 'Instruct: prepare a CSOS application', kind: 'primary', action: 'ag:instruct', arg: 'CSOS9' }, { label: 'Put on the trustee agenda', action: 'ag:agenda', arg: 'U9' }] : [])}
          ${flag('amber', 'Reports · mandate: pack by the 10th', `${late} of the last ${o.reports.length} packs were late`, `October came on 13 Nov with the age analysis as a total only (by owner on 20 Nov, after ${UI.ref('AGQ-2026-06')}); November came on 12 Dec, two days late. The mandate asks for the age analysis <b>by owner</b>.`, [{ label: 'Upload the agent\'s pack…', action: 'ag:upload-pack' }])}
        </div>` +
        `<div class="split mt-3"><div>${UI.sectionLabel('The scorecard, month by month', 'measured from your bank statements and Tally, not the agent\'s pack')}${UI.table({ columns: [{ label: 'Month', render: (r) => `<b>${UI.date(r.month + '-01', 'month')}</b>` }].concat(keys.map((k, i) => ({ label: ['Pack on time', 'Recon = bank', 'Approvals ≤ 3 days', 'Arrears acted on', 'Work orders', 'Questions ≤ 5 days'][i], render: (r) => AR.mark(r[k]) }))), rows: scoreRows.slice().reverse() })}
          ${UI.sectionLabel('Monthly reports')}${UI.table({ dense: true, columns: [{ label: 'Month', render: (r) => UI.date(r.month + '-01', 'month') }, { label: 'Due', render: (r) => UI.date(r.dueOn, 'short') }, { label: 'Received', render: (r) => UI.date(r.receivedOn, 'short') }, { label: '', render: (r) => (r.onTime ? UI.badge('On time', 'green') : UI.badge(`${UI.daysBetween(r.dueOn, r.receivedOn)} days late`, 'amber')) }, { label: 'Note', render: (r) => `<span class="small muted">${esc(r.note || '')}</span>` }], rows: o.reports.slice().reverse() })}</div>
          <div class="stack">${UI.card({ label: 'Queries and instructions', title: `${open.length} open`, body: o.queries.slice().reverse().map((q) => `<div style="padding:7px 0;border-bottom:1px dashed var(--line)"><div class="row between"><span class="tiny muted">${esc(q.id)} · ${UI.date(q.raisedOn, 'short')}${q.kind === 'INSTRUCTION' ? ' · instruction' : ''}</span>${q.state === 'OPEN' ? UI.badge(UI.daysFromToday(q.due) < 0 ? 'Overdue' : UI.daysFromToday(q.due) === 0 ? 'Due today' : 'Due ' + UI.date(q.due, 'short'), UI.daysFromToday(q.due) <= 0 ? 'red' : 'amber') : UI.badge('Answered', 'green')}</div><div class="small">${esc(q.text)}</div>${q.answer ? `<div class="tiny muted mt-1">Agent: ${esc(q.answer)}</div>` : ''}${q.state === 'OPEN' ? `<div class="mt-1">${UI.button({ label: 'Record the answer…', size: 'small', kind: 'ghost', action: 'ag:answer', arg: q.id })}</div>` : ''}</div>`).join(''), foot: UI.button({ label: 'Raise a query…', size: 'small', kind: 'primary', action: 'ag:query' }) })}
          ${UI.card({ label: 'The agent, checked', body: UI.dl([['FFC', `${esc(ffc.number)}<div class="tiny muted">checked ${UI.date(ffc.checkedOn, 'dmy')} on the PPRA register</div>`], ['Agent\'s fidelity cover', `${UI.money(a.fidelityCover.cover, { dp: 0 })} to ${UI.date(a.fidelityCover.validTo, 'dmy')}`], ['Trust account', `${esc(a.trustAccount.bank)} <div class="tiny muted">${esc(a.trustAccount.note)}</div>`], ['Levies paid into', 'Body corporate\'s own Absa account ✓'], ['Mandate', `${UI.ref(o.mandate.id)} to ${UI.date(o.mandate.endsOn, 'dmy')}`]]) })}</div></div>`;
    },
    mount() { AR.afterSwitch(); },
  });

  Tally.action('ag:query', (preset) => {
    UI.drawer.open({ kicker: 'To the agent', title: 'Raise a query', subtitle: `Goes to ${esc(O().agent.portfolioManager.name)} by email; the answer is filed here and counts on the scorecard (5 business days).`,
      fields: [{ name: 'text', label: 'Your question', type: 'textarea', value: preset || '', required: true, placeholder: 'e.g. Please send the November bank reconciliation for the reserve account with the statement.' }, { name: 'due', label: 'Answer by', type: 'date', value: '2026-12-24' }, { name: 'att', label: 'Attach (optional)', type: 'file' }], submit: 'Send to the agent',
      onSubmit(v) { if (!v.text) { UI.toast('Write the question.', 'red'); return false; } const id = AR.addQuery(v.text, v.due); UI.toast(`${id} sent to the agent; due ${UI.date(v.due, 'short')}.`); Tally.refresh(); } });
  });
  Tally.action('ag:instruct', (preset) => {
    const text = preset === 'CSOS9' ? 'Unit 9 (R18,640.00, 90+ days): prepare a CSOS application under s39(1)(e) for the amount at the lodging date, with the statement since the first missed levy, the final notice of 10 Sep and proof of delivery. Send the pack to the trustees for a resolution before lodging. Also offer the owner an acknowledgement of debt in writing.' : '';
    UI.drawer.open({ kicker: 'To the agent', title: 'Instruct the agent', subtitle: 'A written instruction from the trustees, within the mandate. Anything that spends money beyond the agent\'s caps needs a trustee resolution first.',
      fields: [{ name: 'text', label: 'Instruction', type: 'textarea', value: text }, { name: 'due', label: 'By', type: 'date', value: '2027-01-08' }, { name: 'basis', label: 'On the strength of', type: 'select', options: [['MANDATE', 'The mandate (MAN-PROTEA-2025)'], ['RESOLUTION', 'A trustee resolution (attach)'], ['CHAIR', 'The chair, to be ratified at the next meeting']] }], submit: 'Send the instruction',
      onSubmit(v) { if (!v.text) { UI.toast('Write the instruction.', 'red'); return false; } const id = AR.addQuery(v.text, v.due, 'INSTRUCTION'); if (preset === 'CSOS9') { const u = O().money.arrears.byOwner.find((x) => x.unit === 9); u.stepSince = 'INSTRUCTED'; u.lastStep = `Trustees instructed a CSOS pack ${UI.date(W().meta.today, 'dmy')} (${id})`; } UI.toast(`${id}: instruction sent; due ${UI.date(v.due, 'short')}.`); Tally.refresh(); } });
  });
  Tally.action('ag:agenda', () => UI.toast('Unit 9 is on the agenda of the next Protea trustee meeting with the statement, the final notice and the options (CSOS, AOD, attorney).'));
  Tally.action('ag:remind', (qid) => { const q = O().queries.find((x) => x.id === qid); q.reminded = W().meta.today; UI.toast(`Reminder sent for ${qid}: "${UI.esc(q.text)}"`); });
  Tally.action('ag:answer', (qid) => {
    const q = O().queries.find((x) => x.id === qid);
    UI.drawer.open({ kicker: qid, title: 'Record the agent\'s answer', subtitle: esc(q.text), fields: [{ name: 'answer', label: 'What the agent said', type: 'textarea' }, { name: 'doc', label: 'Their document', type: 'file' }, { name: 'ok', label: 'Satisfied?', type: 'radio', options: [['YES', 'Yes: close the query'], ['NO', 'No: keep it open and follow up']] }], submit: 'Save',
      onSubmit(v) { if (!v.answer) { UI.toast('Write the answer.', 'red'); return false; } q.answer = v.answer; if (v.ok === 'YES') { q.state = 'CLOSED'; q.answeredOn = W().meta.today; } UI.toast(v.ok === 'YES' ? `${qid} closed.` : `${qid} stays open; the answer is filed.`); Tally.refresh(); } });
  });
  Tally.action('ag:ffc', () => {
    const ffc = O().agent.ffc;
    UI.drawer.open({ kicker: 'Property Practitioners Act s47', title: 'Record the 2027 Fidelity Fund Certificate', fields: [{ name: 'no', label: 'Certificate number', type: 'text', placeholder: 'FFC-2027-MA-…' }, { name: 'to', label: 'Valid to', type: 'date', value: '2027-12-31' }, { name: 'doc', label: 'The certificate', type: 'file', accept: 'PDF' }, { name: 'checked', label: 'Checked', type: 'checkbox', text: 'I checked the number on the PPRA register' }], submit: 'Record',
      onSubmit(v) { if (!v.no || !v.checked) { UI.toast('Enter the number and check it on the PPRA register.', 'red'); return false; } Object.assign(ffc, { renewedTo: v.to, renewedOn: W().meta.today, number2027: v.no, state: 'VALID' }); const q = O().queries.find((x) => x.id === 'AGQ-2026-09'); if (q) { q.state = 'CLOSED'; q.answer = 'Certificate ' + v.no + ' received'; } UI.toast('FFC recorded; AGQ-2026-09 closed.'); Tally.refresh(); } });
  });
  Tally.action('ag:upload-pack', () => {
    UI.drawer.open({ kicker: 'Light mode', title: 'Upload the agent\'s monthly pack', subtitle: 'Tally reads the levy roll, the age analysis and the reconciliations and compares them with your own bank statements.',
      fields: [{ name: 'month', label: 'Month', type: 'select', options: [['2026-12', 'December 2026'], ['2026-11', 'November 2026 (already received)']] }, { name: 'file', label: 'The pack', type: 'file', accept: 'PDF, XLSX' }, { name: 'byOwner', label: 'Age analysis', type: 'checkbox', value: true, text: 'The pack has the age analysis by owner (not just a total)' }], submit: 'Upload and compare',
      onSubmit(v) { UI.toast(`Pack for ${UI.date(v.month + '-01', 'month')} filed${v.byOwner ? '' : ' (age analysis by owner missing: a query is drafted)'}. The comparison appears on S81 when the bank statement is in.`, v.byOwner ? 'green' : 'amber'); } });
  });
})();

/* ---------- S79 Mandate, S80 Agent approvals ---------- */
(function () {
  const W = () => window.WORLD;
  const O = () => window.WORLD.oversight;
  const esc = UI.esc;
  const AR = window.TallyAR;

  Tally.screen({
    id: 'S79-agent-mandate', title: 'Mandate',
    journeys: ['J6 Trustees supervise their agent (three months before renewal, S79 prompts the decision with a year of scorecards)'],
    concepts: ['Mandate (services, fees, extras)', 'Delegation to the agent (with caps)', 'Renewal decision', 'Records demand (PMR 27(7))'],
    persona: 'The trustees of Protea Place; Jabu Ngcobo as chair.',
    rules: ['PMR 28(7) at most 3 years, two months\' notice', 'PMR 28(8) ordinary resolution not to renew', 'PMR 28(1)-(4) executive agent needs a special resolution', 'PMR 27(7) records within 10 days', 'PMR 21(3)(g) delegations'],
    reads: ['oversight.mandate', 'oversight.scorecard', 'oversight.approvals'],
    notes: 'What Protea pays for and what the agent may do alone. The fee is the R2,500 minimum (16 units × R105 = R1,680 would be less). The delegations have caps: AG-1 loads payments up to R10,000 for trustees to release; AG-3 orders emergency work up to R5,000. Roof Masters\' R14,800 on S80 breaks AG-1 twice. The renewal timeline prompts the decision on 29 Nov 2027; "Plan the exit" shows what leaving takes (resolution, notice, the 10-day records demand).',
    render(ctx) {
      AR.ensureOversight(ctx);
      const o = O(); const md = o.mandate;
      const total = UI.daysBetween(md.startedOn, md.endsOn); const gone = UI.daysBetween(md.startedOn, W().meta.today);
      const months = o.scorecard.months; const keys = ['pack', 'recon', 'approvals', 'arrears', 'workOrders', 'questions'];
      const svc = [['pack'], ['recon', 'arrears'], [], ['workOrders'], [], []];
      const svcState = (i) => { const k = svc[i]; if (!k.length) return UI.badge('Not measured yet', 'grey'); const vals = months.slice(-3).flatMap((r) => k.map((x) => r[x])); return vals.includes('RED') ? UI.badge('Falling short', 'red') : vals.includes('AMBER') ? UI.badge('Sometimes late', 'amber') : UI.badge('Delivered', 'green'); };
      const used = o.approvals.filter((a) => a.amount > 10000);
      return UI.pageHeader({ crumbs: AR.crumbs('Mandate'), kicker: `S79 · ${md.id} · approved at ${esc(md.approvedAt)}`, title: 'What we pay the agent for',
        subtitle: `${esc(md.term)} from ${UI.date(md.startedOn, 'dmy')} to ${UI.date(md.endsOn, 'dmy')} · notice ${esc(md.noticePeriod.toLowerCase())} · ${esc(md.renewalDecision)}`,
        actions: [{ label: 'Record a change…', action: 'ag:mandate-change' }, { label: 'Decide renewal…', action: 'ag:renewal', kind: 'primary' }, { label: 'Plan the exit', action: 'ag:exit' }] }) +
        UI.stats([
          { label: 'Fee a month', value: UI.money(md.fees.monthly, { dp: 0 }), sub: `${UI.money(md.fees.monthlyInclVat, { dp: 0 })} incl. VAT · ${esc(md.fees.note)}`, dark: true },
          { label: 'A year', value: UI.money(md.fees.monthlyInclVat * 12, { dp: 0 }), sub: `about ${UI.money(md.fees.monthlyInclVat * 12 / o.scheme.units, { dp: 0 })} per unit, ${UI.pct(md.fees.monthlyInclVat / o.scheme.monthlyLevyRoll)} of the levy roll` },
          { label: 'Term used', value: `${Math.round(gone / total * 100)}%`, sub: `${UI.daysBetween(W().meta.today, md.endsOn)} days left · renewal prompt ${UI.date(md.renewalPromptOn, 'dmy')}` },
          { label: 'Payments over the R10 000 cap', value: String(used.length), tone: used.length ? 'red' : 'green', sub: used.map((a) => `${a.id} ${esc(a.payee)}`).join(', ') || 'none' },
        ]) +
        `<div class="card mt-3" style="padding:16px 18px"><div class="kicker">The term</div><div style="position:relative;height:34px;margin:16px 0 8px;background:var(--line);border-radius:8px"><div style="position:absolute;left:0;top:0;bottom:0;width:${gone / total * 100}%;background:var(--green-700);border-radius:8px 0 0 8px"></div>
          <div style="position:absolute;left:${UI.daysBetween(md.startedOn, md.renewalPromptOn) / total * 100}%;top:-6px;bottom:-6px;border-left:2px dashed var(--amber-700)"></div><div style="position:absolute;left:${(UI.daysBetween(md.startedOn, md.endsOn) - 60) / total * 100}%;top:-6px;bottom:-6px;border-left:2px solid var(--red-700)"></div></div>
          <div class="row between tiny muted"><span>Start ${UI.date(md.startedOn, 'dmy')}</span><span>Today ${UI.date(W().meta.today, 'dmy')}</span><span class="warn-text">Decide by ${UI.date(md.renewalPromptOn, 'dmy')} (3 months before)</span><span class="neg">Last day for notice ${UI.date('2027-12-29', 'dmy')}</span><span>End ${UI.date(md.endsOn, 'dmy')}</span></div></div>` +
        `<div class="grid-2 mt-3">${UI.card({ label: 'Services in the fee', title: `${md.services.length} services`, body: md.services.map((s, i) => `<div class="row between" style="padding:6px 0;border-bottom:1px dashed var(--line);flex-wrap:nowrap"><span class="small">${esc(s)}</span>${svcState(i)}</div>`).join('') + '<div class="tiny muted mt-1">Measured on the scorecard over the last three months (S78).</div>' })}
          <div class="stack">${UI.card({ label: 'Delegations to the agent', title: 'What the agent may do alone', body: UI.table({ dense: true, columns: [{ label: 'Code', render: (d) => `<b class="mono">${esc(d.code)}</b>` }, { label: 'Power', render: (d) => `<span class="small">${esc(d.power)}</span>` }, { label: 'Cap', num: true, render: (d) => (d.cap ? UI.money(d.cap, { dp: 0 }) : '<span class="small muted">no spend</span>') }], rows: md.delegations }) + UI.callout('amber', 'The agent never releases a payment and never pays itself: a trustee releases every one (S80). Reserve spending is never delegated (PMR 24(5)).') })}
          ${UI.card({ label: 'Extras', title: 'Charged on top', body: UI.table({ dense: true, columns: [{ label: 'Item', render: (x) => `${esc(x.item)}${x.note ? `<div class="tiny muted">${esc(x.note)}</div>` : ''}` }, { label: 'Fee', num: true, render: (x) => (x.fee ? UI.money(x.fee, { dp: 0 }) : 'Included') }], rows: md.extras }) })}</div></div>`;
    },
    mount() { AR.afterSwitch(); },
  });
  Tally.action('ag:mandate-change', () => {
    UI.drawer.open({ kicker: 'MAN-PROTEA-2025', title: 'Record a change to the mandate', subtitle: 'A change to fees, services or delegations needs a trustee resolution and the agent\'s signature on the addendum.',
      fields: [{ name: 'what', label: 'What changes', type: 'select', options: [['CAP', 'A delegation cap'], ['FEE', 'The fee'], ['SERVICE', 'A service'], ['EXTRA', 'An extra']] }, { name: 'text', label: 'The change', type: 'textarea', placeholder: 'e.g. AG-1 cap from R10,000 to R7,500 after the Roof Masters payments' }, { name: 'res', label: 'Resolution', type: 'text', placeholder: 'e.g. Protea TM 2027-01/2' }, { name: 'doc', label: 'Signed addendum', type: 'file' }], submit: 'Record',
      onSubmit(v) { if (!v.text) { UI.toast('Describe the change.', 'red'); return false; } UI.toast(v.res ? 'Change recorded against the mandate.' : 'Recorded as proposed: it takes effect with a resolution and the signed addendum.', v.res ? 'green' : 'amber'); } });
  });
  Tally.action('ag:renewal', () => {
    UI.modal.open({ title: 'Decide on renewal', subtitle: 'Not due yet: Tally prompts on 29 Nov 2027 with a year of scorecards.', body: UI.table({ dense: true, columns: [{ label: 'Option', render: (o) => `<b>${o[0]}</b><div class="tiny muted">${o[1]}</div>` }, { label: 'Needs', render: (o) => `<span class="small">${o[2]}</span>` }], rows: [
      ['Renew', 'A new agreement of at most three years', 'Trustee resolution; new mandate signed'], ['Decline to renew', 'The agreement ends on 29 Feb 2028', 'Ordinary resolution of the owners (PMR 28(8)) and two months\' notice'],
      ['End early', 'Before 29 Feb 2028', 'Special resolution, or a breach the agent has not remedied'], ['Go self-managed', 'Trustees run it with a bookkeeper, like Mopanie Gardens', 'Decline to renew + the PMR 27(7) records demand (Tally sets up from the handover)']] }) + UI.callout('blue', 'Scorecard so far: approvals and questions mostly green; arrears red for two months; the reserve did not reconcile in November.'),
      actions: [{ label: 'Close' }, { label: 'Remind me on 29 Nov 2027', kind: 'primary', onClick: () => UI.toast('Reminder set for Mon 29 Nov 2027, with the year\'s scorecards attached.') }] });
  });
  Tally.action('ag:exit', () => {
    UI.modal.open({ title: 'What leaving the agent takes', wide: true, body: UI.checklist([
      { label: 'Resolution: ordinary resolution of the owners not to renew (PMR 28(8)), or a special resolution to end early', note: 'At an AGM or SGM; Tally drafts the notice (S48).' }, { label: 'Written notice to the agent: two months', note: 'Last day 29 Dec 2027 for the end of the term.' },
      { label: 'Records demand within 10 days of the end (PMR 27(7))', note: 'Owner ledgers and age analysis, bank statements and reconciliations, minutes and resolutions, policy and claims, contracts, plans, keys and codes.' }, { label: 'Bank mandate: remove the agent as a user', note: 'Levies already go to Protea\'s own Absa account.' },
      { label: 'Set-up from the handover (S05)', note: 'Mopanie did exactly this in September 2025 (HO-2025-01: closed with gaps).' }]), actions: [{ label: 'Close' }] });
  });

  /* ---------- S80 Agent approvals ---------- */
  Tally.screen({
    id: 'S80-agent-approvals', title: 'Agent approvals',
    journeys: ['J6 Trustees supervise their agent: the agent loads, a trustee releases on the phone'],
    concepts: ['AgentPayment (AWAITING_RELEASE → RELEASED | REJECTED | BLOCKED)', 'Funding basis', 'Delegation cap (AG-1 R10,000)', 'Release by a trustee'],
    persona: 'Jabu Ngcobo, on his phone in the evening; Hettie Kruger releases the agent\'s own fee.',
    rules: ['CSOS media statement 11 May 2023: trustees authorise all payments', 'PMR 21(3)(g)', 'PMR 24(5) reserve spending', 'PMR 21(4)(b)'],
    reads: ['oversight.approvals', 'oversight.mandate.delegations', 'oversight.money'],
    notes: 'Everything the agent wants to pay waits here for a trustee. Three are routine and can be released (pool service, the City account, the agent\'s December fee, which is assigned to Hettie because the agent may never pay itself). The fourth, Roof Masters R14,800 from the reserve, is blocked: no resolution, no plan item and above the agent\'s cap. It is the same contractor as the unexplained R4,250 reserve payment on 24 Nov (S81). Release, reject with a reason, or send it back for a basis.',
    render(ctx) {
      AR.ensureOversight(ctx);
      const o = O(); const me = Tally.personId();
      const list = o.approvals;
      const waiting = list.filter((a) => a.state === 'AWAITING_RELEASE');
      const done = list.filter((a) => ['RELEASED', 'REJECTED', 'RETURNED'].includes(a.state));
      const blocked = list.filter((a) => a.state === 'BLOCKED');
      const card = (a) => {
        const over = a.amount > 10000; const reserve = a.account === 'RESERVE';
        const checks = [
          { state: a.invoice ? 'done' : 'fail', label: `Invoice ${esc(a.invoice || 'missing')}` },
          { state: a.basis && a.basis !== 'None given' ? 'done' : 'fail', label: `Basis: ${esc(a.basis)}` },
          { state: over ? 'fail' : 'done', label: `${over ? 'Above' : 'Within'} the agent's cap (AG-1, R10 000)` },
          { state: reserve ? 'fail' : 'done', label: reserve ? 'Reserve account: needs a resolution and a plan item, or an urgent resolution (PMR 24(5))' : 'Admin account, budgeted line' },
          a.payee.startsWith('Highveld') ? { state: 'warn', label: 'The agent\'s own fee: released by a trustee, never by the agent', note: `Assigned to ${esc(AR.tname(a.releaser))}` } : null,
        ].filter(Boolean);
        const tone = a.state === 'BLOCKED' ? 'red' : a.state === 'RELEASED' ? 'green' : a.state === 'REJECTED' || a.state === 'RETURNED' ? null : 'amber';
        const actions = a.state === 'AWAITING_RELEASE' ? [{ label: a.releaser && a.releaser !== me ? `Release (assigned to ${AR.tname(a.releaser).split(' ')[0]})` : 'Release', kind: 'primary', action: 'ag:release', arg: a.id }, { label: 'Reject…', action: 'ag:reject', arg: a.id }, { label: 'Ask…', action: 'ag:query', arg: `${a.id} (${a.payee}, R${a.amount.toFixed(2)}): ` }]
          : a.state === 'BLOCKED' ? [{ label: 'Send back for a basis', kind: 'primary', action: 'ag:return', arg: a.id }, { label: 'Propose a resolution…', action: 'ag:propose', arg: a.id }, { label: 'Reject…', action: 'ag:reject', arg: a.id }] : [];
        return UI.card({ tone, label: `${a.id} · loaded ${UI.date(a.loadedOn, 'short')} by ${esc(a.loadedBy)}`, title: `${esc(a.payee)} <span class="bignum" style="font-size:24px;float:right">${UI.money(a.amount)}</span>`,
          body: `<div class="row mb-1">${UI.badge(a.account === 'RESERVE' ? 'Reserve account' : 'Admin account', a.account === 'RESERVE' ? 'violet' : 'blue')} ${UI.badge(a.state === 'AWAITING_RELEASE' ? 'Waiting for a trustee' : a.state === 'BLOCKED' ? 'Blocked' : a.state === 'RETURNED' ? 'Sent back' : a.state, a.state === 'BLOCKED' ? 'red' : a.state === 'RELEASED' ? 'green' : 'amber')} ${UI.docChip({ id: a.invoice || a.id, title: a.invoice || 'no invoice' }, 'Invoice ' + (a.invoice || '—'))}</div>` + UI.checklist(checks) +
            (a.blockReason ? UI.callout('red', `<b>Why it is blocked.</b> ${esc(a.blockReason)} Roof Masters was also paid R4 250.00 from the reserve on 24 Nov without a resolution (S81).`) : '') +
            (a.releasedBy ? `<div class="small mt-1">${a.state === 'RELEASED' ? 'Released' : 'Decided'} by <b>${esc(AR.tname(a.releasedBy))}</b> on ${UI.date(a.releasedOn, 'short')}${a.reason ? ': ' + esc(a.reason) : ''}</div>` : '') + (a.note && !a.payee.startsWith('Highveld') ? `<div class="tiny muted mt-1">${esc(a.note)}</div>` : ''),
          foot: UI.buttons(actions.map((x) => Object.assign({ size: 'small' }, x))) });
      };
      return UI.pageHeader({ crumbs: AR.crumbs('Approvals'), kicker: 'S80 · trustees release every payment', title: 'What the agent wants to pay',
        subtitle: 'The agent loads each payment with its invoice and its basis. A trustee releases it from the body corporate\'s own account. Nothing over the agent\'s cap, and nothing from the reserve, goes without a resolution.' }) +
        UI.stats([
          { label: 'Waiting for you', value: UI.money(waiting.reduce((s, a) => s + a.amount, 0)), dark: true, sub: `${UI.plural(waiting.length, 'payment')} from the admin account` },
          { label: 'Blocked', value: UI.money(blocked.reduce((s, a) => s + a.amount, 0)), tone: blocked.length ? 'red' : 'green', sub: blocked.map((a) => esc(a.payee)).join(', ') || 'none' },
          { label: 'Decided this month', value: String(done.length), sub: done.length ? done.map((a) => `${a.id} ${a.state.toLowerCase()}`).join(', ') : 'nothing yet' },
          { label: 'Turnaround', value: '1.6 days', tone: 'green', sub: 'average this quarter; the mandate allows 3 business days' },
        ]) +
        `<div class="grid-2 mt-3">${list.filter((a) => a.state !== 'BLOCKED').map(card).join('')}</div>` + (blocked.length ? UI.sectionLabel('Blocked by Tally', 'cannot be released as it stands') + `<div class="grid-2">${blocked.map(card).join('')}</div>` : '');
    },
    mount() { AR.afterSwitch(); },
  });
  const find = (id) => O().approvals.find((a) => a.id === id);
  Tally.action('ag:release', (id) => {
    const a = find(id); const me = Tally.personId();
    UI.confirm({ title: `Release ${UI.money(a.amount)} to ${esc(a.payee)}?`, body: `<p class="small">From Protea Place's own admin account (Absa). The agent loaded it; you are the trustee who releases it.</p>${a.releaser && a.releaser !== me ? UI.callout('amber', `This one is assigned to ${esc(AR.tname(a.releaser))}. You may release it as a trustee; Tally records that you did.`) : ''}<div class="small muted">A one-time PIN goes to your phone (simulated).</div>`, confirm: 'Release',
      onConfirm: () => { Object.assign(a, { state: 'RELEASED', releasedBy: me, releasedOn: W().meta.today }); UI.toast(`${a.id} released: ${UI.money(a.amount)} to ${esc(a.payee)}.`); Tally.refresh(); } });
  });
  Tally.action('ag:reject', (id) => {
    const a = find(id);
    UI.drawer.open({ kicker: a.id, title: `Reject ${esc(a.payee)} ${UI.money(a.amount)}`, fields: [{ name: 'reason', label: 'Why (the agent sees this)', type: 'textarea', value: a.state === 'BLOCKED' ? 'No trustee resolution and no MRRP item for reserve spending (PMR 24(5)); above your R10,000 cap (AG-1). Please also explain the R4,250 paid to Roof Masters on 24 Nov.' : '' }], submit: 'Reject', danger: true,
      onSubmit(v) { if (!v.reason) { UI.toast('Give the reason.', 'red'); return false; } Object.assign(a, { state: 'REJECTED', releasedBy: Tally.personId(), releasedOn: W().meta.today, reason: v.reason }); UI.toast(`${a.id} rejected; the agent is told why.`); Tally.refresh(); } });
  });
  Tally.action('ag:return', (id) => { const a = find(id); Object.assign(a, { state: 'RETURNED', releasedBy: Tally.personId(), releasedOn: W().meta.today, reason: 'Sent back: give the trustee resolution and the MRRP item, or a quote for the trustees to decide on' }); AR.addQuery(`${a.id} Roof Masters R14,800 from the reserve: what is the work, what is the basis, and how does it relate to the R4,250 paid on 24 Nov?`, '2026-12-24'); UI.toast(`${a.id} sent back to the agent with a query.`); Tally.refresh(); });
  Tally.action('ag:propose', (id) => {
    const a = find(id);
    UI.drawer.open({ kicker: a.id, title: 'Propose a resolution', subtitle: 'Reserve spending needs a trustee resolution with a plan item, or an urgent-expense resolution (PMR 24(5)).',
      fields: [{ name: 'kind', label: 'Basis', type: 'radio', options: [['PLAN', 'An MRRP item (roof and gutters)'], ['URGENT', 'Urgent and unforeseen (PMR 24(5)); report to the owners']] }, { name: 'text', label: 'Wording', type: 'textarea', value: `Resolved that Roof Masters be paid R14,800.00 from the reserve fund for invoice RM-0091, subject to a quote and photos of the work.` }, { name: 'how', label: 'How', type: 'select', options: [['RR', 'Round robin to the three trustees'], ['TM', 'Next trustee meeting']] }], submit: 'Send to the trustees',
      onSubmit() { UI.toast('Resolution sent to Hettie Kruger and Sam Pillay for signature; the payment stays blocked until all three sign.', 'amber'); } });
  });
})();

/* ---------- S81 Our money ---------- */
(function () {
  const W = () => window.WORLD;
  const O = () => window.WORLD.oversight;
  const esc = UI.esc;
  const AR = window.TallyAR;

  Tally.screen({
    id: 'S81-agent-money', title: 'Our money',
    journeys: ['J6 Trustees supervise their agent: Jabu imports the scheme\'s own statement; the admin account matches, the reserve does not'],
    concepts: ['Own bank statement (imported by a trustee)', 'Agent\'s reported balance', 'Difference and flag', 'Trust account vs own account (PMR 21(4)(b))', 'Arrears by owner'],
    persona: 'Jabu Ngcobo: "It\'s our money and our liability, but I can\'t see it."',
    rules: ['PMR 21(4) own interest-bearing accounts', 'PMR 21(4)(b) trust account only as allowed', 'PMR 24(5) reserve spending', 'PMR 21(3)(d) reserve interest to the reserve', 'CSOS media statement 11 May 2023'],
    reads: ['oversight.money (admin, reserve, arrears)', 'oversight.approvals PP-2026-12-04', 'oversight.queries AGQ-2026-07', 'oversight.agent.trustAccount'],
    notes: 'The scheme\'s own balances, from statements the trustees import straight from Absa, next to what the agent reports. At 30 Nov the admin account agrees to the cent (R61,240.55); the reserve does not: the bank shows R208,150.00, the agent R212,400.00. The R4,250.00 is a reserve payment to Roof Masters on 24 Nov that is not in the agent\'s pack and has no resolution; Roof Masters is also the R14,800 blocked on S80. What to do is on the right: chase the query, demand the invoice and the resolution, and if there is none, put recovery on the agenda. Drop a statement to import December.',
    render(ctx) {
      AR.ensureOversight(ctx);
      const o = O(); const m = o.money; const a = o.agent;
      const arr = m.arrears; const q7 = o.queries.find((q) => q.id === m.reserve.query);
      const cmp = (label, x, src) => UI.card({ tone: x.matches ? 'green' : 'red', label: `${label} · at ${UI.date(m.asAt, 'dmy')}`, title: x.matches ? 'Agrees to the cent' : `Differs by ${UI.money(Math.abs(x.difference))}`, right: x.matches ? UI.badge('Matches', 'green') : UI.badge('Flag', 'red'),
        body: `<div class="grid-2"><div><div class="tiny muted">Bank statement (Absa)</div><div class="bignum">${UI.money(x.bank)}</div><div class="tiny muted">${esc(src || '')}</div></div><div><div class="tiny muted">Agent's report</div><div class="bignum ${x.matches ? '' : 'neg'}">${UI.money(x.agentReported)}</div><div class="tiny muted">November pack, received 12 Dec</div></div></div>` + (x.possibleCause ? `<div class="mt-2">${UI.callout('red', `<b>Probable cause.</b> ${esc(x.possibleCause)}`)}</div>` : '') + (x.explained ? UI.callout('green', `<b>Explained ${UI.date(x.explained.on, 'short')}:</b> ${esc(x.explained.text)}`) : '') });
      return UI.pageHeader({ crumbs: AR.crumbs('Our money'), kicker: 'S81 · our balances against the agent\'s report', title: 'Our money, in our own accounts',
        subtitle: `Protea Place's levies go to its own Absa accounts, not to the agent's ${esc(a.trustAccount.bank)} trust account. The trustees import the statements themselves, so the comparison does not depend on the agent.`,
        actions: [{ label: 'Import a statement…', kind: 'primary', action: 'ag:import' }, { label: 'Write to the agent', action: 'ag:letter' }] }) +
        UI.stats([
          { label: 'Admin account', value: UI.money(m.admin.bank), sub: m.admin.matches ? 'agrees with the agent ✓' : 'differs', tone: m.admin.matches ? 'green' : 'red' },
          { label: 'Reserve account', value: UI.money(m.reserve.bank), sub: `agent says ${UI.money(m.reserve.agentReported)}`, tone: m.reserve.matches ? 'green' : 'red' },
          { label: 'Difference', value: m.reserve.matches ? UI.money(0) : UI.money(m.reserve.difference), dark: !m.reserve.matches, sub: m.reserve.matches ? 'nothing to explain' : `query ${m.reserve.query} ${q7 && q7.state === 'OPEN' ? 'open, due today' : 'answered'}` },
          { label: 'Owners owe (agent\'s figure, by owner)', value: UI.money(arr.total), tone: 'amber', sub: `${arr.byOwner.length} units; unit 9 is 77%` },
        ]) +
        `<div class="split mt-3"><div class="stack">${cmp('Admin account', m.admin, m.admin.statementSource)}${cmp('Reserve account', m.reserve, 'Absa CSV imported by Jabu Ngcobo on 1 Dec')}
          ${UI.sectionLabel('Arrears, owner by owner', 'what the agent\'s total hides')}${UI.table({ columns: [{ label: 'Unit', render: (r) => `<b class="bignum" style="font-size:19px">${r.unit}</b>` }, { label: 'Owed', num: true, render: (r) => `<b>${UI.money(r.amount)}</b>` }, { label: 'Age', render: (r) => esc(r.days) }, { label: 'Last step', render: (r) => `<span class="small">${esc(r.lastStep)}</span>` }, { label: '', render: (r) => (r.flag === 'RED' && r.stepSince === 'NONE' ? UI.badge('No step for 90+ days', 'red') : r.stepSince === 'INSTRUCTED' ? UI.badge('Instructed', 'blue') : UI.badge('Acted on', 'green')) }], rows: arr.byOwner, rowClass: (r) => (r.flag === 'RED' && r.stepSince === 'NONE' ? 'hl-red' : ''), foot: ['', `<b>${UI.money(arr.total)}</b>`, '', '', ''] })}
          ${UI.dropzone({ id: 'ag-stmt', title: 'Drop the Absa statement here (CSV, OFX or PDF)', hint: 'Admin or reserve account · the comparison updates at once', sample: { label: 'Use the sample: Absa reserve, 1-17 Dec', action: 'ag:import-sample' } })}</div>
          <div class="stack">${UI.card({ label: 'What the trustees do about the R4 250', title: 'Four steps', body: UI.checklist([
            { done: true, label: 'Ask the agent what it was', note: `${UI.ref('AGQ-2026-07')} raised 12 Dec, due today`, action: q7 && q7.state === 'OPEN' ? { label: 'Record the answer', action: 'ag:answer', arg: 'AGQ-2026-07' } : null },
            { done: false, label: 'Ask for the invoice and the resolution', note: 'Reserve money may be spent only on a plan item with a resolution, or urgently with a resolution (PMR 24(5))', action: { label: 'Write', action: 'ag:letter' } },
            { done: false, label: 'Hold further Roof Masters payments', note: 'PP-2026-12-04 (R14 800) is blocked on S80', action: { label: 'Open', go: '#/S80-agent-approvals' } },
            { done: false, label: 'If there is no basis: recovery on the agenda', note: 'Repay the reserve from the agent or the admin fund; consider the fidelity cover', action: { label: 'Agenda', action: 'ag:agenda-money' } }]), foot: m.reserve.matches ? '' : UI.button({ label: 'Mark as explained…', size: 'small', action: 'ag:explain' }) })}
            ${UI.card({ label: 'Checked every import', body: UI.checklist([{ done: true, label: 'Levies go to the body corporate\'s own account', note: `Not the agent's ${esc(a.trustAccount.bank)} trust account (PMR 21(4)(b))` }, { done: m.reserveInterestCredited, label: 'Reserve interest credited to the reserve', note: 'PMR 21(3)(d)' }, { done: m.admin.matches, label: 'Admin balance agrees with the agent' }, { state: m.reserve.matches ? 'done' : 'fail', label: 'Reserve balance agrees with the agent' }, { done: true, label: 'Trustees are signatories and release every payment', note: 'CSOS: trustees "authorise all payments themselves"' }]) })}</div></div>`;
    },
    mount() { AR.afterSwitch(); },
  });
  const importSample = () => {
    const m = O().money;
    m.decImport = { on: W().meta.today, account: 'RESERVE', lines: 3 };
    UI.modal.open({ title: 'Absa reserve account, 1-17 Dec 2026 (sample)', subtitle: 'Imported by Jabu Ngcobo · 3 lines', body: UI.table({ dense: true, columns: [{ label: 'Date', render: (r) => UI.date(r[0], 'short') }, { label: 'Description', render: (r) => esc(r[1]) }, { label: 'Amount', num: true, render: (r) => UI.money(r[2]) }, { label: 'Balance', num: true, render: (r) => UI.money(r[3]) }], rows: [['2026-11-30', 'Opening balance', 0, 208150], ['2026-12-01', 'Interest November', 812.4, 208962.4], ['2026-12-10', 'Transfer from admin: reserve levy', 5600, 214562.4]] }) + UI.callout('amber', 'December so far adds up, but it starts from R208 150.00: the November gap of R4 250.00 carries forward until the agent explains it. The comparison flag stays.'), actions: [{ label: 'Close' }] });
  };
  Tally.action('ag:import-sample', importSample);
  Tally.action('ag:import', () => {
    UI.drawer.open({ kicker: 'Our own statements', title: 'Import a bank statement', subtitle: 'Straight from the body corporate\'s bank, not from the agent.', fields: [{ name: 'acc', label: 'Account', type: 'select', options: [['RESERVE', 'Reserve · Absa ••• 2210'], ['ADMIN', 'Admin · Absa ••• 2209']] }, { name: 'file', label: 'Statement', type: 'file', accept: 'CSV, OFX, PDF' }], submit: 'Import',
      onSubmit() { setTimeout(importSample, 260); } });
  });
  Tally.action('ag:letter', () => {
    UI.drawer.open({ kicker: 'To the agent', title: 'Write to the agent', fields: [{ name: 'text', label: 'Letter', type: 'textarea', value: 'Dear Ms Fourie\n\nOur Absa statement shows a payment of R4,250.00 from the reserve account to Roof Masters on 24 November. It is not in your November pack, and we have no trustee resolution or MRRP item for it. Please send by Wednesday 23 December the invoice, the quote, photos of the work and the basis on which it was paid. Until then, please load no further reserve payments; PP-2026-12-04 (R14,800.00) is blocked.\n\nJabu Ngcobo, chair, for the trustees of Protea Place' }, { name: 'cc', label: 'Copy', type: 'checkbox', value: true, text: 'Copy Hettie Kruger and Sam Pillay' }], submit: 'Send',
      onSubmit() { const id = AR.addQuery('Letter: invoice, quote, photos and basis for the R4,250 Roof Masters reserve payment of 24 Nov; no further reserve payments meanwhile.', '2026-12-23', 'INSTRUCTION'); UI.toast(`Sent and filed as ${id}; due Wed 23 Dec.`); Tally.refresh(); } });
  });
  Tally.action('ag:agenda-money', () => UI.toast('On the agenda of the next Protea trustee meeting: the R4 250 reserve payment, with the statement, the agent\'s pack and the query trail.'));
  Tally.action('ag:explain', () => {
    const r = O().money.reserve;
    UI.drawer.open({ kicker: 'Reserve difference', title: 'Mark the R4 250 as explained', subtitle: 'Only with evidence: the invoice and a resolution or plan item.', fields: [{ name: 'text', label: 'Explanation', type: 'textarea', placeholder: 'e.g. Gutter replacement block B, MRRP item 4, resolution Protea TM 2026-10/3; agent corrected its November figure.' }, { name: 'doc', label: 'Evidence', type: 'file' }], submit: 'Mark explained',
      onSubmit(v) { if (!v.text || !v.doc) { UI.toast('Give the explanation and attach the evidence.', 'red'); return false; } r.explained = { on: W().meta.today, text: v.text }; r.agentReportedBefore = r.agentReported; r.agentReported = r.bank; r.matches = true; r.difference = 0; UI.toast('Difference explained and filed; the reserve flag clears.'); Tally.refresh(); } });
  });
})();

/* ---------- the outside rooms: S82 Bookkeeper's workbench ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const AR = window.TallyAR;
  /** a room's own header (no trustee breadcrumb: the rooms are separate doors) */
  AR.roomHead = (kicker, title, subtitle, actions) => `<div class="page-head"><div class="titles"><div class="kicker">${kicker}</div><div class="display">${title}</div>${subtitle ? `<div class="subtitle">${subtitle}</div>` : ''}</div>${actions ? `<div class="page-actions">${UI.buttons(actions)}</div>` : ''}</div>`;
  const GL = { 'BL-INS': '4100 Insurance', 'BL-GARDEN': '4310 Garden services', 'BL-CLEAN': '4320 Cleaning', 'BL-SECURITY': '4330 Security', 'BL-BOOKKEEPING': '4510 Bookkeeping', 'BL-PEST': '4340 Pest control', 'BL-RM-ELEC': '4430 R&M electrical', 'BL-ELEC': '4210 Electricity', 'BL-RM-GEN': '4410 R&M general' };
  /** journal suggestions from the December admin bank lines (decision in the header) */
  AR.journals = () => {
    const w = W();
    return w.bankStatements.admin.lines.filter((l) => l.date >= '2026-12-01').map((l) => {
      const pay = l.match && l.match.payment ? w.payments.find((p) => p.id === l.match.payment) : null;
      let dr, cr, basis;
      if (l.kind === 'LEVY_RECEIPT') { dr = '8400 Bank: FNB admin'; cr = `7100 Levy debtors · ${UI.secLabel(l.match.section)}`; basis = l.match.receipt; }
      else if (l.kind === 'UNALLOCATED') { dr = '8400 Bank: FNB admin'; cr = '7900 Unallocated receipts (suspense)'; basis = l.match.unallocated; }
      else if (l.kind === 'CLAIM_EXCESS' || l.kind === 'CLAIM_SETTLEMENT') { dr = '8400 Bank: FNB admin'; cr = '7500 Claim control CLM-2026-002'; basis = 'CLM-2026-002'; }
      else if (l.kind === 'CLAIM_COST') { dr = '7500 Claim control CLM-2026-002'; cr = '8400 Bank: FNB admin'; basis = pay && pay.id; }
      else if (l.kind === 'RESERVE_TRANSFER') { dr = '8410 Bank: FNB reserve'; cr = '8400 Bank: FNB admin'; basis = pay && pay.id; }
      else { dr = (pay && GL[pay.line]) || '4900 Sundry'; cr = '8400 Bank: FNB admin'; basis = pay && pay.id; }
      return { id: 'JNL-' + l.id.slice(4), line: l, dr, cr, amount: Math.abs(l.amount), basis, sure: l.kind !== 'UNALLOCATED', order: l.kind === 'UNALLOCATED' ? 0 : l.kind === 'LEVY_RECEIPT' ? 2 : 1 };
    }).sort((a, b) => a.order - b.order || a.line.date.localeCompare(b.line.date));
  };

  Tally.screen({
    id: 'S82-bookkeeper', title: "Bookkeeper's workbench",
    journeys: ['J1 The levy month (the bookkeeper suggests, a trustee confirms)', 'J3 The AGM (the year-end file for the auditor)'],
    concepts: ['Bookkeeper (view-only)', 'Work queue across schemes', 'Bank line (read-only)', 'Match suggestion (needs a trustee)', 'Journal export'],
    persona: 'Kgomotso Ledwaba, freelance bookkeeper for Mopanie and three other small schemes: "Give me clean data and I\'ll give you clean books."',
    rules: ['View-only bank access: no load, no release', 'PMR 20(6) may not hold proxies', 'PMR 26 books and records', 'No owner contact without a trustee'],
    reads: ['outsideRooms.bookkeeper', 'bankStatements.admin.lines (December)', 'payments', 'budgetLines', 'unallocatedReceipts', 'monthEndPacks', 'schemesList'],
    notes: 'One workbench across the schemes she keeps. For Mopanie: the month\'s queue, the bank lines she can see but never pay from, and journals Tally suggests from every December line (each with its basis: a receipt, a payment, the claim). She suggests that the R2,030 from Menlyn Rentals is section 15\'s December levy; a trustee confirms it. Export the accepted journals to Xero or Sage. Importing today\'s statement again is refused as a duplicate.',
    render() {
      const w = W(); const room = w.outsideRooms.bookkeeper; const me = UI.person(room.person);
      const sch = Tally.state.bkScheme || 'SCH-MOPANIE';
      const acc = Tally.state.bkAccepted = Tally.state.bkAccepted || {};
      const jn = AR.journals();
      const lines = w.bankStatements.admin.lines.filter((l) => l.date >= '2026-12-01');
      const q = room.queue;
      const tabs = UI.seg([{ label: 'Mopanie Gardens · 24', action: 'bk:scheme', arg: 'SCH-MOPANIE', active: sch === 'SCH-MOPANIE' }].concat(room.otherSchemes.map((s) => ({ label: `${esc(s.name.replace(' (sample)', ''))} · ${s.units}`, action: 'bk:scheme', arg: s.id, active: sch === s.id }))));
      const head = AR.roomHead(`${esc(me.name)} · ${esc(UI.name(me.org))} · ${room.schemes.length + 1} schemes`, 'The month\'s work, across your schemes', esc(room.access) + '.', [{ label: 'Ask a trustee…', action: 'bk:ask' }, { label: 'Export journals…', kind: 'primary', action: 'bk:export' }]);
      if (sch !== 'SCH-MOPANIE') {
        const s = room.otherSchemes.find((x) => x.id === sch);
        return head + `<div class="row mb-2">${tabs}</div>` + UI.stats([{ label: 'Units', value: String(s.units), dark: true, sub: esc(s.suburb) }, { label: 'Year-end', value: UI.date('2027-' + s.yearEnd, 'dm'), sub: 'financial year-end' }, { label: 'Last pack', value: esc(s.lastPack), sub: 'month-end pack issued' }, { label: 'Overdue tasks', value: String(s.overdue), tone: s.overdue ? 'amber' : 'green' }]) +
          UI.sectionLabel('Queue') + UI.table({ columns: [{ label: 'Task', render: (x) => esc(x.what) }, { label: 'Due', render: (x) => (x.due ? UI.date(x.due, 'short') : '') }, { label: '', render: (x) => UI.badge(x.state) }], rows: q.filter((x) => x.scheme === sch), empty: 'Nothing queued.' }) + `<div class="mt-2">${UI.callout('blue', 'Sample schemes: only Mopanie Gardens is modelled in full. Each scheme Kgomotso keeps has the same workbench, and its trustees decide what she may see.')}</div>`;
      }
      return head + `<div class="row mb-2">${tabs}<span class="small muted">Mopanie Gardens · FY2026/27 · December 2026</span></div>` +
        UI.stats([
          { label: 'Open in the queue', value: String(q.filter((x) => x.scheme === 'SCH-MOPANIE' && x.state !== 'DONE').length), dark: true, sub: 'for Mopanie' },
          { label: 'December bank lines', value: String(lines.length), sub: `imported ${UI.date(w.bankAccounts[0].lastImport.slice(0, 10), 'short')} ${UI.time(w.bankAccounts[0].lastImport)}` },
          { label: 'Unallocated', value: UI.money(2030), tone: 'amber', sub: 'RNT-0458, Menlyn Rentals' },
          { label: 'Journals accepted', value: `${Object.keys(acc).length}<span class="muted" style="font-size:20px"> / ${jn.length}</span>`, sub: 'ready to export' },
        ]) +
        `<div class="split mt-3"><div>${UI.sectionLabel('This month\'s queue')}${UI.table({ columns: [{ label: '', render: (x) => `<span class="mono small nowrap">${esc(x.id)}</span>` }, { label: 'Task', render: (x) => `<div class="small strong">${esc(x.what)}</div>${x.suggestion ? `<div class="tiny muted">Suggestion: ${esc(x.suggestion)}${x.sentTo ? ' · sent to ' + esc(UI.name(x.sentTo)) : ''}</div>` : ''}` }, { label: 'Due', render: (x) => (x.due ? UI.date(x.due, 'short') : x.on ? UI.date(x.on, 'short') : '') }, { label: '', render: (x) => UI.badge(x.state) + (x.id === 'BK-02' && !x.sentTo ? ' ' + UI.button({ label: 'Send to a trustee…', size: 'small', kind: 'primary', action: 'bk:suggest' }) : '') + (x.ref ? ' ' + UI.ref(x.ref) : '') }], rows: q.filter((x) => x.scheme === 'SCH-MOPANIE') })}
          ${UI.sectionLabel('Journals suggested from the bank', 'each with its basis · accept, then export')}${UI.table({ dense: true, columns: [{ label: '', render: (j) => `<input type="checkbox" data-action="bk:accept" data-arg="${j.id}" ${acc[j.id] ? 'checked' : ''} ${j.sure ? '' : 'disabled title="Waits for a trustee to allocate it"'}>` }, { label: 'Date', render: (j) => UI.date(j.line.date, 'short') }, { label: 'Debit', render: (j) => `<span class="small">${esc(j.dr)}</span>` }, { label: 'Credit', render: (j) => `<span class="small">${esc(j.cr)}</span>` }, { label: 'Amount', num: true, render: (j) => UI.money(j.amount) }, { label: 'Basis', render: (j) => (j.basis ? UI.ref(j.basis) : '') }], rows: jn, rowClass: (j) => (j.sure ? '' : 'hl-red') })}
          <div class="row mt-1">${UI.button({ label: 'Accept all that have a basis', size: 'small', action: 'bk:accept-all' })}<span class="small muted">The unallocated R2 030 stays in suspense until a trustee allocates it.</span></div></div>
          <div class="stack">${UI.card({ label: 'Bank · view only', title: 'FNB admin ••• 4418', right: UI.badge('No payment rights', 'grey'), body: `<div class="bignum">${UI.money(w.bankStatements.admin.closing)}</div><div class="tiny muted mb-1">at ${UI.date(w.bankStatements.admin.closingDate, 'dmy')}</div>` + lines.slice(-10).reverse().map((l) => `<div class="row between" style="padding:4px 0;border-bottom:1px dashed var(--line);flex-wrap:nowrap"><span class="small" style="min-width:0">${UI.date(l.date, 'short')} · <span class="mono">${esc(l.ref)}</span><div class="tiny muted">${esc(l.payer.startsWith('ctr-') || l.payer.startsWith('org-') || l.payer.startsWith('BA-') ? UI.name(l.payer) : l.payer)}</div></span><b class="num ${l.amount > 0 ? 'pos' : ''}">${UI.money(l.amount)}</b></div>`).join(''), foot: `<button class="btn small" disabled title="Bookkeepers cannot load or release payments">Load a payment</button><span class="tiny muted">Trustees load and release (D1).</span>` })}
            ${UI.dropzone({ id: 'bk-import', title: 'Drop a bank statement', hint: 'FNB CSV or OFX · duplicates are refused', sample: { label: 'Try: FNB_62xx4418_2026-12-17.csv', action: 'bk:import' } })}
            ${UI.card({ label: 'December pack', title: 'P-2026-12', right: UI.badge('IN_PROGRESS'), body: UI.checklist([{ done: true, label: 'Statements imported to 17 Dec' }, { state: 'warn', label: 'Unallocated R2 030 to resolve (trustee)' }, { done: false, label: 'Interest run on 31 Dec' }, { done: false, label: 'Both reconciliations at 31 Dec' }, { done: false, label: 'Draft pack to Pieter by 8 Jan' }]) })}</div></div>`;
    },
  });
  Tally.action('bk:scheme', (s) => { Tally.state.bkScheme = s; Tally.refresh(); });
  Tally.action('bk:accept', (id, el) => { const a = Tally.state.bkAccepted; if (el.checked) a[id] = true; else delete a[id]; setTimeout(Tally.refresh, 0); });
  Tally.action('bk:accept-all', () => { AR.journals().filter((j) => j.sure).forEach((j) => { Tally.state.bkAccepted[j.id] = true; }); UI.toast('All journals with a basis accepted.'); Tally.refresh(); });
  Tally.action('bk:export', () => {
    const n = Object.keys(Tally.state.bkAccepted || {}).length;
    if (!n) { UI.toast('Accept some journals first.', 'amber'); return; }
    UI.drawer.open({ kicker: 'Export', title: `Export ${UI.plural(n, 'journal')}`, fields: [{ name: 'fmt', label: 'Format', type: 'radio', options: [['XERO', 'Xero manual journals (CSV)'], ['SAGE', 'Sage Pastel batch (CSV)'], ['XLSX', 'Excel']] }], submit: 'Export',
      onSubmit(v) { UI.toast(`mopanie_journals_2026-12_${v.fmt.toLowerCase()}.csv downloaded (simulated): ${n} journals, each with its bank line id and basis.`); } });
  });
  Tally.action('bk:import', () => UI.toast('FNB_62xx4418_2026-12-17.csv was already imported today at 07:12: refused as a duplicate. Nothing changed.', 'amber'));
  Tally.action('bk:suggest', () => {
    const it = W().outsideRooms.bookkeeper.queue.find((x) => x.id === 'BK-02');
    UI.drawer.open({ kicker: 'BK-02 · UNR-2026-12-01', title: 'Suggest a match', subtitle: 'R 2 030.00 from MENLYN RENTALS TRUST on 4 Dec, ref RNT-0458. You suggest; a trustee confirms and allocates.',
      body: UI.dl([['Menlyn Rentals pays for', 'Sections 10 and 15 (both R2 030.00 a month)'], ['Section 10', 'December already paid on 1 Dec'], ['Section 15', 'December unpaid; reminder 3 Dec; held since 4 Dec']]),
      fields: [{ name: 'sec', label: 'Suggested section and month', type: 'select', options: [['SEC-15', 'Section 15 · December 2026'], ['SEC-10', 'Section 10 · January 2027 (early)']] }, { name: 'to', label: 'Send to', type: 'select', options: [['per-pieter-vanwyk', 'Pieter van Wyk (finance trustee)']] }, { name: 'note', label: 'Why', type: 'textarea', value: 'Section 10 paid December on the 1st; section 15 is the only Menlyn Rentals section still owing December, and the amount is exact.' }], submit: 'Send the suggestion',
      onSubmit(v) { Object.assign(it, { suggestion: `${UI.secLabel(v.sec)} December`, sentTo: v.to, state: 'SUGGESTED' }); UI.toast('Suggestion sent to Pieter; it shows on S17 for him to confirm.'); Tally.refresh(); } });
  });
  Tally.action('bk:ask', () => {
    UI.drawer.open({ kicker: 'To the trustees', title: 'Ask a trustee', fields: [{ name: 'to', label: 'To', type: 'select', options: [['per-pieter-vanwyk', 'Pieter van Wyk (finance)'], ['per-lerato-mokoena', 'Lerato Mokoena (chair)']] }, { name: 'text', label: 'Question', type: 'textarea', placeholder: 'e.g. Is the R6,400 to Moot Ceilings a claim cost or R&M? (I have it against the claim control.)' }], submit: 'Send',
      onSubmit(v) { if (!v.text) { UI.toast('Write the question.', 'red'); return false; } UI.toast(`Sent to ${UI.esc(UI.firstName(v.to))}; the answer comes back here and stays with the scheme's records.`); } });
  });
})();

/* ---------- S83 Audit room, S84 Broker room ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const AR = window.TallyAR;
  /* the request list in PMR 26 order (decision in the header): [item, rule, state, evidence refs, note] */
  const REQUESTS = () => {
    const w = W(); const packs = w.monthEndPacks;
    return [
      ['Bank reconciliations, admin and reserve, every month', 'PMR 26(1)(b)', 'PARTIAL', ['P-2026-10', 'P-2026-11', 'P-2026-12'], `${packs.filter((p) => p.state === 'ISSUED').length} packs in Tally (Mar-Nov closed); December in progress; February at year-end`],
      ['Levy roll and owner ledgers', 'PMR 26(1)(a); PMR 25(7)', 'READY', ['LR-2026-11', 'SEC-07'], 'Every entry 1 Mar-17 Dec with its basis'],
      ['Age analysis by owner at year-end', 'PMR 26(1)(c)', 'AT_YEAR_END', ['ARR-2026-007'], 'Live today; frozen at 28 Feb'],
      ['Creditors, with municipal debts shown first', 'PMR 26(1)(c)', 'READY', ['PAY-2026-12-10'], 'City of Tshwane R6 240.00 due 18 Dec'],
      ['Reserve fund per plan item: balance, % funded, shortfall', 'PMR 26(1)(c); PMR 22', 'READY', ['MRRP-2026', 'RT-2026-27'], 'No reserve spending this year'],
      ['Insurance: premiums and claims', 'PMR 26(1)(c); PMR 23', 'READY', ['POL-2026-27', 'CLM-2026-002'], 'Claim control at R 0.00 on 15 Dec'],
      ['Amounts due to CSOS', 'PMR 26(1)(c); CSOS Regs reg 11', 'READY', ['CSOS-Q4'], 'Paid to Q3; Q4 on 29 Jan'],
      ['Resolutions behind every charge and payment', 'PMR 26(5)(b): PMR 21, 24, 26 complied with', 'READY', ['TR-2026-06', 'TR-2026-07', 'TR-2026-08'], 'Register with evidence and signatures'],
      ['Bank confirmation (FNB)', 'ISA 505', 'REQUESTED', [], 'Request in March'],
      ['Trustees\' report and MRRP implementation report', 'PMR 26(1)(f); PMR 22(4)', 'UPCOMING', ['AGM-2027'], 'Drafted in April'],
    ];
  };
  const ST = { READY: ['Ready', 'green'], PARTIAL: ['In progress', 'amber'], AT_YEAR_END: ['At year-end', 'blue'], REQUESTED: ['To request', 'grey'], UPCOMING: ['Later', 'grey'] };

  Tally.screen({
    id: 'S83-auditor', title: 'Audit room',
    journeys: ['J3 The AGM (28 Feb year-end; the audit pack goes to the auditor; AFS signed in April)'],
    concepts: ['Audit (FY2026/27)', 'Audit pack request list (PMR 26 order)', 'Evidence chain (statement line → allocation → resolution)', 'AuditQuery', 'Sample test'],
    persona: 'Refilwe Sebego CA(SA), Jacaranda Audit Inc.: "Show me the books, the bank and the resolutions."',
    rules: ['PMR 26(1)(c) analyses', 'PMR 26(4)-(5) audit and opinion', 'PMR 21, 24, 26 compliance', 'PMR 26(3) six years'],
    reads: ['audits AUD-2026-27, AUD-2025-26', 'outsideRooms.auditor.samples', 'monthEndPacks', 'claims CLM-2026-002', 'resolutions', 'ownerAccounts'],
    notes: 'A read-only room for one year: the request list in PMR 26 order, each item with its state and the records that answer it; the sample tests already run and their results; the open queries. Click a sample to see its evidence chain. "Raise a query" goes to the finance trustee and the bookkeeper; AQ-2026-02 waits for the closed claim file. The books are due on 31 Mar 2027 and the AFS by 30 Jun.',
    render() {
      const w = W(); const au = w.audits.find((a) => a.id === 'AUD-2026-27'); const prev = w.audits.find((a) => a.id === 'AUD-2025-26');
      const room = w.outsideRooms.auditor; const me = UI.person(room.person);
      const req = REQUESTS(); const ready = req.filter((r) => r[2] === 'READY').length;
      const qs = au.openQueries;
      return AR.roomHead(`${esc(me.name)} · ${esc(UI.name(me.org))} · appointed at ${esc(au.appointedAt)}`, 'Audit room: Mopanie Gardens, FY2026/27', `${esc(room.access)}. Every figure opens on its statement line and its basis.`, [{ label: 'Raise a query…', kind: 'primary', action: 'au:query' }, { label: 'Download the pack (ZIP)', action: 'au:zip' }]) +
        UI.stats([
          { label: 'Request list ready', value: `${ready}<span style="font-size:20px;opacity:.7"> / ${req.length}</span>`, dark: true, sub: 'in PMR 26 order' },
          { label: 'Books due', value: UI.date(au.booksDueOn, 'dm'), sub: `${UI.daysFromToday(au.booksDueOn)} days · year-end 28 Feb 2027` },
          { label: 'Open queries', value: String(qs.filter((q) => q.state === 'OPEN').length), tone: 'amber', sub: qs.filter((q) => q.state === 'OPEN').map((q) => `${q.id} due ${UI.date(q.due, 'short')}`).join(', ') },
          { label: 'Last year', value: esc(prev.opinion), tone: 'green', sub: `signed ${UI.date(prev.signedOn, 'dmy')} · ${prev.queries} queries, closed ${UI.date(prev.queriesClosedOn, 'dm')}` },
        ]) +
        `<div class="split mt-3"><div>${UI.sectionLabel('The request list', 'what PMR 26 asks for, and where it is')}${UI.table({ columns: [{ label: '#', render: (r, i) => `<b class="mono">${i + 1}</b>` }, { label: 'Item', render: (r) => `<div class="small strong">${esc(r[0])}</div><div class="tiny muted">${esc(r[4])}</div>` }, { label: 'Rule', render: (r) => UI.rule(r[1]) }, { label: 'Evidence', render: (r) => r[3].map((x) => UI.ref(x)).join(' ') }, { label: '', render: (r) => UI.badge(ST[r[2]][0], ST[r[2]][1]) }], rows: req })}
          ${UI.sectionLabel('Samples tested so far', 'click for the evidence')}${UI.table({ columns: [{ label: 'Test', render: (s) => `<span class="small">${esc(s.test)}</span>` }, { label: 'Result', render: (s) => `<span class="small pos">✓ ${esc(s.result)}</span>` }, { label: '', render: (s, i) => UI.button({ label: 'Evidence', size: 'small', action: 'au:evidence', arg: String(i) }) }], rows: room.samples })}
          <div class="mt-2">${UI.dropzone({ id: 'au-upload', title: 'Drop a working paper or a confirmation', hint: 'Filed in the audit file for FY2026/27; trustees see it' })}</div></div>
          <div class="stack">${UI.card({ label: 'Queries', title: `${qs.length} this year`, body: qs.map((q) => `<div style="padding:7px 0;border-bottom:1px dashed var(--line)"><div class="row between"><span class="tiny muted">${esc(q.id)} · ${UI.date(q.on, 'short')}</span>${UI.badge(q.state === 'OPEN' ? 'Open' : 'Answered', q.state === 'OPEN' ? 'amber' : 'green')}</div><div class="small">${esc(q.text)}</div>${q.answer ? `<div class="tiny mt-1" style="background:var(--green-100);border-radius:6px;padding:6px 8px">${esc(q.answer)} <span class="muted">· ${esc(UI.name(q.answeredBy))}, ${UI.date(q.answeredOn, 'short')}</span></div>` : `<div class="tiny muted">Due ${UI.date(q.due)} · with the bookkeeper (BK-04)</div>`}</div>`).join(''), foot: UI.button({ label: 'Raise a query…', size: 'small', kind: 'primary', action: 'au:query' }) })}
            ${UI.card({ label: 'Pack status from the trustees', body: UI.checklist(au.pack.items.map((x) => ({ state: /READY/.test(x.state) ? 'done' : /BUILDING|of 12|AT_YEAR/.test(x.state) ? 'warn' : '', label: esc(x.item), note: esc(x.state) }))) })}
            ${UI.card({ label: 'Independence', body: `<div class="small">${esc(UI.name(w.organisations.find((o) => o.id === 'org-jacaranda-audit').independentOf))} keeps the books; Jacaranda audits them. Read-only: nothing in this room can change a record. Fee budgeted R18 000 (BL-AUDIT).</div>` })}</div></div>`;
    },
  });
  Tally.action('au:evidence', (i) => {
    const s = W().outsideRooms.auditor.samples[Number(i)];
    const chains = [
      [['Resolution', UI.ref('AGM-2026-04') + ' budget R480 000'], ['Levy resolution', UI.ref('TR-2026-06')], ['Levy run', UI.ref('LR-2026-11') + ' R47 760.00'], ['Roll', UI.ref('ROLL-2026-11')]],
      [['Rule', UI.ref('TR-2026-07') + ' 1.5% a month'], ['October', 'R1 670.00 × 1.5% × 30/31 (2-31 Oct) = R24.24'], ['November', 'R1 694.24 × 1.5% for the month + R1 670.00 × 1.5% × 28/30 (from 3 Nov) = R48.79'], ['Ledger', UI.ref('SEC-07')]],
      [['Payment', UI.ref('PAY-2026-07-10') + ' audit fee R18 000'], ['Resolution', UI.ref('TM-2026-07/2')], ['Two users', 'Loaded by Pieter, released by Lerato']],
      [['Claim', UI.ref('CLM-2026-002')], ['Out', 'R11 800 + R6 400 = R18 200'], ['In', 'R16 200 insurer + R2 000 excess = R18 200'], ['Balance', 'R 0.00 at 15 Dec']],
    ][Number(i)] || [];
    UI.modal.open({ title: 'Evidence chain', subtitle: esc(s.test), body: UI.dl(chains) + UI.callout('green', esc(s.result)), actions: [{ label: 'Close' }, { label: 'Add to working papers', kind: 'primary', onClick: () => UI.toast('Added to the FY2026/27 working papers.') }] });
  });
  Tally.action('au:query', () => {
    UI.drawer.open({ kicker: 'AUD-2026-27', title: 'Raise an audit query', subtitle: 'Goes to Pieter van Wyk (finance trustee) and Kgomotso Ledwaba (bookkeeper); the answer and its evidence are filed here.',
      fields: [{ name: 'text', label: 'Query', type: 'textarea', placeholder: 'e.g. Please give the basis for the R4.36 interest on section 3 in November.' }, { name: 'due', label: 'Answer by', type: 'date', value: '2027-01-15' }, { name: 'about', label: 'Record', type: 'text', placeholder: 'e.g. SEC-03, PAY-2026-12-06' }], submit: 'Send',
      onSubmit(v) { if (!v.text) { UI.toast('Write the query.', 'red'); return false; } const au = W().audits.find((a) => a.id === 'AUD-2026-27'); const id = `AQ-2026-0${au.openQueries.length + 1}`; au.openQueries.push({ id, from: 'per-refilwe-sebego', on: W().meta.today, text: v.text + (v.about ? ` (${v.about})` : ''), state: 'OPEN', due: v.due }); UI.toast(`${id} sent; due ${UI.date(v.due, 'short')}.`); Tally.refresh(); } });
  });
  Tally.action('au:zip', () => UI.toast('AUD-2026-27_pack.zip downloaded (simulated): 10 sections in PMR 26 order, each figure with its source records.'));

  /* ---------- S84 Broker room ---------- */
  Tally.screen({
    id: 'S84-broker', title: 'Broker room',
    journeys: ['J2 The burst geyser (the broker sees the claim room and its checklist)', 'J3 The AGM (renewal and valuation before 1 Apr)'],
    concepts: ['Claim (checklist of documents)', 'Claim control account', 'Policy and schedule', 'Valuation (every 3 years)', 'Renewal pack', 'Claims history'],
    persona: 'Elmarie Joubert, Lynnwood Insurance Brokers: "Send me the photos, the report, the CoC and the signed AOL."',
    rules: ['PMR 23 insurance', 'PMR 23(3) valuation every three years', 'PMR 23(2)(b) excess', 'PMR 23(7); CSOS Regs reg 15(3) fidelity cover', 'Regs reg 3 risks'],
    reads: ['policy POL-2026-27', 'claims CLM-2026-002', 'claimsRegister', 'valuations VAL-2024-01, VAL-2027-01', 'outsideRooms.broker', 'resolutions TR-2026-12'],
    notes: 'One claim and one renewal, and nothing about money beyond them. The geyser claim has every document the insurer asked for, in order, with the control account at zero: the broker can close it. The renewal tab shows what she needs by 1 Feb for the 1 Apr renewal: the new schedule after the valuation (due 12 Mar 2027, valuer being appointed by round robin, 2 of 3 signed), the maintenance log, the claims history and a fidelity quote at R350 000. "Request a document" asks the trustees; "Upload" files the insurer\'s letters straight on the claim.',
    render() {
      const w = W(); const pol = w.policy; const c = w.claims.find((x) => x.id === 'CLM-2026-002'); const room = w.outsideRooms.broker; const me = UI.person(room.person);
      const val = w.valuations.find((v) => v.id === 'VAL-2027-01'); const prevVal = w.valuations.find((v) => v.id === 'VAL-2024-01');
      const tr = UI.resolution('TR-2026-12');
      const docs = c.documents.concat(Tally.state.brokerUploads || []);
      const claimTab = `<div class="split"><div>${UI.card({ label: `${c.id} · broker ref ${esc(c.brokerRef)} · insurer ref ${esc(c.insurerRef)}`, title: esc(c.peril), right: UI.badge(c.state), body: UI.dl([['Sections', 'Section 14 (origin: the geyser) and section 9 (ceiling below)'], ['Lodged', `${UI.date(c.lodgedOn)} by ${esc(UI.name(c.lodgedBy))}`], ['Gross', `${UI.money(c.gross)} = ${c.grossMadeUpOf.map((g) => `${esc(g.item.split(' (')[0])} ${UI.money(g.amount)}`).join(' + ')}`], ['Excess', `${UI.money(c.excess)}, paid by ${esc(UI.name(c.excessPayer.person))} (${esc(c.excessPayer.rule)}); one excess per event`], ['Settled', `${UI.money(c.settlement)} on 15 Dec`], ['Next', esc(c.nextState)]]) })}
          ${UI.sectionLabel('Documents', `${docs.length} · every one the insurer asked for`)}${UI.table({ dense: true, columns: [{ label: 'Date', render: (d) => UI.date(d.on, 'short') }, { label: 'Document', render: (d) => `<span class="small">${esc(d.kind)}</span>` }, { label: 'From', render: (d) => `<span class="tiny">${esc(UI.name(d.by))}</span>` }, { label: '', render: (d) => UI.badge(d.state === 'DONE' ? 'Done' : d.state === 'SENT' ? 'Sent to insurer' : 'Received', 'green') + (d.doc ? ' ' + UI.docChip(d.doc, 'Open') : '') }], rows: docs })}</div>
          <div class="stack">${UI.card({ tone: 'green', label: 'Claim control account', title: `${UI.money(c.controlAccount.balance)}`, body: c.controlAccount.entries.map((e) => `<div class="row between small" style="padding:3px 0;border-bottom:1px dashed var(--line)"><span>${UI.date(e.date, 'short')} · ${esc(e.text)}</span><span class="num">${UI.money(e.amount)}</span></div>`).join('') + `<div class="tiny muted mt-1">${esc(c.controlAccount.at30Nov.identity)}</div>`, foot: UI.button({ label: 'Close the claim with the insurer', size: 'small', kind: 'primary', action: 'br:close' }) })}
            ${UI.dropzone({ id: 'br-upload', title: 'Upload to this claim', hint: 'Insurer letters, the closing letter, the assessor\'s notes', sample: { label: 'File: Kudu closing letter (sample)', action: 'br:upload' } })}
            ${UI.card({ label: 'Who to talk to', body: UI.dl([['Maintenance trustee', 'Anele Dube · 072 555 0116'], ['Signatories (AOL)', 'Lerato Mokoena and Anele Dube'], ['Assessor', 'André Nel, Kudu Mutual']]) })}</div></div>`;
      const renewal = room.renewal;
      const renewTab = UI.stats([
        { label: 'Renewal', value: UI.date(renewal.due, 'dm'), dark: true, sub: `${UI.daysFromToday(renewal.due)} days · pack due ${UI.date(renewal.packDue, 'dmy')}` },
        { label: 'Valuation due', value: UI.date(prevVal.nextDue, 'dm'), tone: 'amber', sub: `last ${UI.date(prevVal.date, 'dmy')} (${UI.money(prevVal.total, { dp: 0 })}); every 3 years (PMR 23(3))` },
        { label: 'Sum insured now', value: UI.money(pol.buildingsSumInsured, { dp: 0 }), sub: esc(pol.indexation) },
        { label: 'Fidelity cover', value: UI.money(pol.fidelity.cover, { dp: 0 }), tone: 'red', sub: 'next year\'s minimum R319 980: quote R350 000' },
      ]) + `<div class="split mt-3"><div>${UI.card({ label: 'What the broker needs by 1 Feb', title: 'Renewal pack', body: UI.checklist(pol.renewalPack.items.map((x) => ({ state: /READY/.test(x.state) ? 'done' : /WAITING|REQUESTED/.test(x.state) ? 'warn' : '', label: esc(x.item), note: esc(x.state) }))) + UI.sectionLabel('Asked by the broker') + room.renewal.asks.map((a) => `<div class="small" style="padding:3px 0">• ${esc(a)}</div>`).join(''), foot: UI.button({ label: 'Request a document…', size: 'small', kind: 'primary', action: 'br:request' }) })}
        ${UI.sectionLabel('Claims history', '5 years, from the register')}${UI.table({ dense: true, columns: [{ label: 'Claim', render: (r) => UI.ref(r.claim) }, { label: 'Date', render: (r) => UI.date(r.date, 'dmy') }, { label: 'Peril', render: (r) => `<span class="small">${esc(r.peril)}</span>` }, { label: 'Gross', num: true, render: (r) => UI.money(r.gross, { dp: 0 }) }, { label: 'Excess', num: true, render: (r) => UI.money(r.excess, { dp: 0 }) }, { label: '', render: (r) => UI.badge(r.state) }], rows: w.claimsRegister })}</div>
        <div class="stack">${UI.card({ label: 'Valuation VAL-2027-01', title: 'Three quotes; appointment open', body: UI.table({ dense: true, columns: [{ label: 'Valuer', render: (q) => `<span class="small">${esc(UI.name(q.valuer).replace(' (fictional)', ''))}</span>` }, { label: 'Fee', num: true, render: (q) => UI.money(q.amount, { dp: 0 }) }, { label: 'Time', render: (q) => `<span class="small">${esc(q.turnaround)}</span>` }], rows: val.quotes }) + `<div class="small mt-1">${esc(val.proposal)}.</div><div class="row mt-1">${UI.ref('TR-2026-12')} ${UI.badge(tr && tr.signedBy ? `${tr.signedBy.length} of 3 signed` : '2 of 3 signed', 'amber')}</div>` })}
          ${UI.card({ label: 'The policy', title: `${esc(pol.policyNo)} · Kudu Mutual`, body: UI.dl([['Period', `${UI.date(pol.period.from, 'dmy')} to ${UI.date(pol.period.to, 'dmy')}`], ['Premium', `${UI.money(pol.premium.annual, { dp: 0 })} a year (${UI.money(pol.premium.monthly, { dp: 0 })} by debit order)`], ['Public liability', UI.money(pol.publicLiability.cover, { dp: 0 })], ['Commission', esc(pol.brokerCommission)]]) + UI.table({ dense: true, columns: [{ label: 'Excess', render: (e) => `<span class="small">${esc(e.peril)}</span>` }, { label: '', num: true, render: (e) => (typeof e.amount === 'number' ? UI.money(e.amount, { dp: 0 }) : `<span class="small">${esc(e.amount)}</span>`) }], rows: pol.excesses }) })}</div></div>`;
      return AR.roomHead(`${esc(me.name)} · ${esc(UI.name(me.org).replace(' (fictional)', ''))} · Mopanie Gardens`, 'Broker room: one claim, one renewal', `${esc(room.access)}.`, [{ label: 'Request a document…', kind: 'primary', action: 'br:request' }]) +
        UI.tabs({ id: 'broker', active: 'claim', tabs: [{ id: 'claim', label: `Claim ${c.id}`, content: claimTab }, { id: 'renewal', label: 'Renewal 1 Apr 2027', count: pol.renewalPack.items.filter((x) => !/READY/.test(x.state)).length, content: renewTab }] });
    },
  });
  Tally.action('br:request', () => {
    UI.drawer.open({ kicker: 'To the trustees', title: 'Request a document', fields: [{ name: 'what', label: 'What you need', type: 'select', options: ['Updated schedule after the valuation', 'Roof and waterproofing maintenance log with invoices', 'Geyser count and ages', 'Signed fidelity cover proposal', 'Something else'] }, { name: 'for', label: 'For', type: 'select', options: [['RENEWAL', 'Renewal 1 Apr 2027'], ['CLM-2026-002', 'Claim CLM-2026-002']] }, { name: 'by', label: 'By', type: 'date', value: '2027-02-01' }, { name: 'note', label: 'Note', type: 'textarea' }], submit: 'Send to Anele and Lerato',
      onSubmit(v) { UI.toast(`Requested: ${UI.esc(v.what)} by ${UI.date(v.by, 'short')}. It shows on the maintenance trustee's Today.`); } });
  });
  Tally.action('br:upload', () => { (Tally.state.brokerUploads = Tally.state.brokerUploads || []).push({ kind: 'Insurer\'s closing letter (sample upload)', by: 'per-elmarie-joubert', on: W().meta.today, state: 'RECEIVED' }); UI.toast('Kudu closing letter filed on CLM-2026-002.'); Tally.refresh(); });
  Tally.action('br:close', () => UI.confirm({ title: 'Ask the insurer to close CLM-2026-002?', body: '<p class="small">All documents are in, the settlement and the excess are received and the control account is at R 0.00. The trustees report the closed claim at TM-2027-01 and the register is updated.</p>', confirm: 'Send closing request', onConfirm: () => UI.toast('Closing request sent to Kudu Mutual; the trustees are told.') }));
})();

/* screens/records.js — Governance › Records: S61 The year, S62 CSOS return, S63 Audit pack, S64 Tax, S65 Documents,
 * S66 Access requests, S67 Registers.
 * SAMPLE DATA. Reads WORLD.obligations, csosReturns, csosLevyControl, audits, taxReturns, ownerAccounts (entries by type),
 * documents, accessRequests, registers, keys, trusteeBoard, ownerships, occupancies, sections, bondholders, people.
 * Everything done here changes WORLD in memory only; a reload resets it.
 *
 * Decisions taken (headless run, no questions asked):
 * - The year (S61) shows the FY2026/27 obligations from WORLD plus the run-up to the 2027 AGM; "today" is 17 Dec 2026, month 10.
 *   It is step 1 of the walkable AGM journey: its Next button opens the AGM builder (S47, in governance.js).
 * - CS 2 for FY2026/27 (CS2-2027) is not started: Tally lists what it needs and from where, and refuses to "record filing"
 *   until the AFS and draft minutes exist (they come in June 2027); the 2026 return shows the filed record.
 * - Tax (S64) separates levy income (exempt, s10(1)(e)) from other income, using the owners' ledgers to 17 Dec: admin and
 *   reserve levies are income, the CSOS levy is a pass-through and not income, interest on arrears is other income. Interest on
 *   investments is the trustees' FY2026/27 estimate in WORLD.taxReturns.
 * - Documents (S65): retention is "permanent" for minutes, rules, registers, resolutions and certificates (PMR 27(1)) and six
 *   years after the date for financial records (PMR 26(3)). Nothing in the library is past retention, so "propose a purge"
 *   says so and gives the first date one would fall due. The access log is sample data written here.
 * - Access requests (S66): 10 calendar days (5 for the rules), counted from the day after receipt. AR-2026-004 is due Thu 24 Dec.
 * - Registers (S67): ID numbers are masked; "Reveal" is logged (POPIA). Mopanie has no exclusive use areas (WORLD.scheme).
 */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const enc = (s) => encodeURIComponent(String(s).toLowerCase());
  const today = () => W().meta.today;
  const addDays = (s, n) => { const d = UI.parseDate(s); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const left = (s) => UI.daysBetween(today(), s);
  const crumbs = (label) => ['Governance', { label: 'Records', go: '#/S61-year' }].concat(label ? [label] : []);
  const R = () => { const s = Tally.state; if (!s.rec) s.rec = { log: [
    { at: '2026-12-16T19:20', who: 'per-grace-mokwena', doc: 'DOC-MIN-AGM-2026', what: 'Viewed in the portal' },
    { at: '2026-12-15T10:02', who: 'per-refilwe-sebego', doc: 'DOC-PACK-2026-11', what: 'Downloaded (audit room)' },
    { at: '2026-12-11T14:40', who: 'per-yusuf-mahomed', doc: 'DOC-CLR-2026-001', what: 'Sent as part of AR-2026-002' },
    { at: '2026-12-11T09:15', who: 'per-suresh-naidoo', doc: 'DOC-AOD-2026-001', what: 'Viewed (own record)' },
    { at: '2026-12-08T18:05', who: 'per-lerato-mokoena', doc: 'DOC-CSOS-APP-2026-001', what: 'Opened (trustees only; personal information)' },
  ], revealed: [] }; return s.rec; };
  const OBL_TONE = { DONE: 'DONE', IN_PROGRESS: 'IN_PROGRESS', DUE_SOON: 'DUE_SOON', SCHEDULED: 'SCHEDULED', AT_RISK: 'AT_RISK', UPCOMING: 'UPCOMING', OVERDUE: 'OVERDUE' };
  const evidence = (e) => (!e ? '' : /^DOC-/.test(e) ? UI.docChip(e) : UI.ref(e));

  /* ---------- S61 The year ---------- */
  Tally.screen({
    id: 'S61-year', title: 'The year',
    journeys: ['J3 The AGM, step 1: the year shows the AGM, audit and CS 2 deadlines and the steps behind them', 'J5 A new trustee takes over'],
    concepts: ['AnnualCycle FY2026/27', 'Obligation (UPCOMING → DUE → DONE | OVERDUE | N/A) with evidence', 'Event triggers'],
    persona: 'All trustees; Lerato looks at it every Sunday evening. Anele (new) uses it to learn what the year asks.',
    rules: ['PMR 17(1) AGM in 4 months', 'PMR 26(5) audit', 'CSOS Act s59(b) CS 2', 'PD 2025 cl 11.40 CSOS levy', 'PMR 23(3) valuation', 'PMR 27(3) records requests'],
    reads: ['obligations', 'meetings["AGM-2027"]', 'csosReturns', 'audits', 'csosLevyControl.quarters'],
    notes: 'Every statutory date of Mopanie\'s year, shifted to its 28 February year-end, with the rule, who acts, the status and the evidence that it was done. The AGM deadline (30 June 2027) is counted down at the top. "Mark done…" asks for the evidence (drop a file or pick a record). This is where the AGM journey starts: "Next: build the AGM".',
    render() {
      const w = W(); const obs = w.obligations.slice().sort((a, b) => a.due.localeCompare(b.due));
      obs.forEach((o) => { if (o.state !== 'DONE' && o.due < today() && o.state !== 'SCHEDULED') o.state = 'OVERDUE'; });
      const months = []; for (let y = 2026, m = 2; !(y === 2027 && m === 7);) { months.push(`${y}-${String(m).padStart(2, '0')}`); m++; if (m > 12) { m = 1; y++; } }
      const byMonth = (mm) => obs.filter((o) => o.due.slice(0, 7) === mm);
      const next30 = obs.filter((o) => o.state !== 'DONE' && o.due >= today() && o.due <= addDays(today(), 45));
      const risk = obs.filter((o) => ['AT_RISK', 'OVERDUE'].includes(o.state));
      const done = obs.filter((o) => o.state === 'DONE');
      const triggers = [
        ['A trustee leaves or joins', 'CS 1A to CSOS and the bank mandate', 'CSOS Act s59-60', 'TM-2026-06/3'],
        ['A rule resolution is passed', 'Form B within 10 days', 'CSOS Act s59(b)', 'RA-2026-01'],
        ['Reserve money spent urgently', 'Report to members', 'PMR 24(4)', null],
        ['A records request arrives', 'Provide within 10 days (5 for the rules)', 'PMR 27(3), (6)', 'AR-2026-004'],
        ['A special resolution is tabled', '30 days\' notice with the exact wording', 'STSMA s6(2)', 'AGM-2027'],
      ];
      return `<div class="card mb-2"><div class="card-body row between" style="padding:10px 14px"><span><span class="kicker" style="display:inline;margin-right:10px">Journey 3 · the AGM</span><span class="small muted">starts here: the year shows what the AGM needs and when</span></span>${UI.button({ label: 'Next: build the AGM →', kind: 'primary', go: '#/S47-agm-builder/agm-2027' })}</div></div>` +
        UI.pageHeader({ crumbs: crumbs(), kicker: 'S61 · the year · FY2026/27 (month 10 of 12)', title: 'Every statutory date, and the proof it was done',
          subtitle: `${obs.length} obligations apply to Mopanie this year: ${done.length} done with evidence, ${obs.length - done.length} still to come.`,
          actions: [{ label: 'Next: build the AGM →', kind: 'primary', go: '#/S47-agm-builder/agm-2027' }, { label: 'CSOS return', go: '#/S62-csos-return' }, { label: 'Audit pack', go: '#/S63-audit-pack' }] }) +
        UI.stats([
          { label: 'Days to the AGM deadline', value: String(left('2027-06-30')), size: 'xl', dark: true, sub: '30 Jun 2027 · AGM, AFS and CS 2 all due', go: '#/S47-agm-builder/agm-2027' },
          { label: 'Due in the next 45 days', value: String(next30.length), tone: 'amber', sub: next30.map((o) => UI.date(o.due, 'short')).join(' · ') },
          { label: 'At risk', value: String(risk.length), tone: risk.length ? 'red' : 'green', sub: risk.map((o) => esc(o.title.split(',')[0].split(';')[0])).join('; ') || 'nothing' },
          { label: 'Done with evidence', value: `${done.length} / ${obs.length}`, tone: 'green', sub: 'each one links its proof' },
        ]) +
        UI.sectionLabel('The year at a glance', 'March 2026 to the AGM in June 2027') +
        `<div class="strip">${months.map((mm) => { const list = byMonth(mm); const bad = list.some((o) => ['AT_RISK', 'OVERDUE'].includes(o.state)); const open = list.filter((o) => o.state !== 'DONE').length; const now = mm === today().slice(0, 7); return `<div class="cell" style="min-width:64px;padding:10px 8px;${now ? 'background:rgba(243,200,90,.2)' : ''}"><div class="k">${UI.date(mm + '-01', 'mon')}</div><div class="v" style="${bad ? 'color:#ffb4a8' : ''}">${list.length || '·'}</div><div class="s">${list.length ? (open ? `${open} open` : 'done') : ''}</div></div>`; }).join('')}</div>` +
        `<div class="split mt-3"><div>${months.filter((mm) => byMonth(mm).length).map((mm) => UI.sectionLabel(UI.date(mm + '-01', 'month'), mm === today().slice(0, 7) ? 'this month' : '') + UI.table({ dense: true, columns: [
            { label: 'Due', render: (o) => `<span class="nowrap">${UI.date(o.due, 'short')}</span>` },
            { label: 'Obligation', render: (o) => `<b>${esc(o.title)}</b>${o.note ? `<div class="tiny muted">${esc(o.note)}</div>` : ''}<div class="tiny mono muted">${esc(o.rule)}</div>` },
            { label: 'Who', render: (o) => (o.owner ? `<span class="small">${esc(UI.firstName(o.owner))}</span>` : '') },
            { label: 'Evidence', render: (o) => evidence(o.evidence) },
            { label: 'Status', render: (o) => UI.badge(OBL_TONE[o.state] || o.state) + (o.doneOn ? `<div class="tiny muted">${UI.date(o.doneOn, 'short')}</div>` : '') },
            { label: '', render: (o) => (o.state !== 'DONE' ? UI.button({ label: 'Mark done…', size: 'small', action: 'obl:done', arg: o.id }) : '') },
          ], rows: byMonth(mm), rowClass: (o) => (['AT_RISK', 'OVERDUE'].includes(o.state) ? 'hl-red' : o.state === 'DUE_SOON' ? 'hl' : '') })).join('')}</div>
          <div class="stack">${UI.card({ label: 'The AGM 2027 path', title: 'Four months from 28 Feb', go: '#/S47-agm-builder/agm-2027', body: UI.timeline([
            { date: '2027-01-31', title: 'Draft budgets and reserve test', ref: 'BUD-2027-28-ADMIN-DRAFT', future: true }, { date: '2027-02-28', title: 'Year-end', future: true },
            { date: '2027-03-31', title: 'Books to the auditor', ref: 'AUD-2026-27', future: true }, { date: '2027-05-04', title: 'Notice out (30 business days, special resolution)', future: true, tone: 'amber' },
            { date: '2027-06-17', title: 'AGM', ref: 'AGM-2027', future: true, tone: 'green' }, { date: '2027-06-30', title: 'AFS signed; CS 2 filed', ref: 'CS2-2027', future: true, tone: 'red' }]) })}
            ${UI.card({ label: 'Triggered by events', title: 'Obligations that start when something happens', body: triggers.map(([e, t, r, ref]) => `<div style="padding:6px 0;border-bottom:1px solid var(--line)"><div class="small"><b>${esc(e)}</b> → ${esc(t)}</div><div class="row tiny">${UI.rule(r)} ${ref ? UI.ref(ref) : ''}</div></div>`).join('') })}
            ${UI.callout('blue', 'Filtered from the 117 obligations in the law notes to the ones that apply to a 24-unit self-managed scheme with a 28 February year-end. The small-scheme audit exemption has not been enacted (December 2026).')}</div></div>`;
    },
  });
  Tally.action('obl:done', (id) => { const o = W().obligations.find((x) => x.id === id);
    UI.drawer.open({ kicker: id, title: 'Mark done, with evidence', subtitle: esc(o.title), fields: [{ name: 'on', label: 'Done on', type: 'date', value: today() }, { name: 'ref', label: 'Evidence record (id)', placeholder: 'e.g. TR-2026-12, PAY-2026-12-10', value: o.evidence || '' }, { name: 'file', label: 'Or drop the proof', type: 'file' }, { name: 'note', label: 'Note', type: 'textarea' }],
      submit: 'Mark done', onSubmit: (v) => { if (!v.ref && !v.file) { UI.toast('Done needs proof: a record or a file.', 'amber'); return false; } o.state = 'DONE'; o.doneOn = v.on; if (v.ref) o.evidence = v.ref; if (v.file) { const did = `DOC-OBL-${id}`; W().documents.push({ id: did, title: `Evidence: ${o.title}`, kind: 'EVIDENCE', date: v.on, file: v.file, access: 'TRUSTEES', link: id }); o.evidence = did; } if (v.note) o.note = v.note; UI.toast(`${id} done; evidence filed.`); Tally.refresh(); } }); });

  /* ---------- S62 CSOS return ---------- */
  Tally.screen({
    id: 'S62-csos-return', title: 'CSOS return',
    journeys: ['J3 The AGM, step 6: the CS 2 return with the AFS, draft minutes and levy schedule'],
    concepts: ['CsosReturn (CS 2, CS 1A)', 'CsosLevy quarter (ACCRUING → PAID → SCHEDULE_FILED)', 'CSOS Connect login holder'],
    persona: 'Lerato Mokoena holds the CSOS Connect login and files; Pieter pays the quarterly CSOS levy.',
    rules: ['CSOS Act s59(b)', 'CSOS Regs reg 18(1)', 'PD 2025 cl 11.40 levy dates [CONFLICT with the CSOS FAQ]', 'CSOS Act s59-60 CS 1A'],
    reads: ['csosReturns', 'csosLevyControl', 'audits', 'resolutions', 'levySchedules', 'scheme.csosConnectHolder'],
    notes: 'CS 2 for FY2026/27 is due with the AFS by 30 June 2027 (within four months of year-end): Tally lists what goes with it and where each piece will come from. The 2026 return shows the filed record and CSOS\'s reference. Below, the CSOS levy: charged to owners monthly, paid quarterly; Q4 (R1,680) is scheduled for Fri 29 Jan because 30 Jan is a Saturday.',
    render() {
      const w = W(); const r27 = w.csosReturns.find((x) => x.id === 'CS2-2027'); const r26 = w.csosReturns.find((x) => x.id === 'CS2-2026');
      const gov = Tally.state.gov && Tally.state.gov.agm; const minutesDone = gov && gov.minutes && gov.minutes.distributedOn;
      const q = w.csosLevyControl.quarters; const held = w.csosLevyControl.months.slice(-1)[0];
      const parts = [
        { label: 'Audited AFS FY2026/27, signed', state: 'warn', note: 'Due 30 Jun 2027 (AUD-2026-27); books to the auditor by 31 Mar', go: '#/S63-audit-pack' },
        { label: 'Draft minutes of the AGM 2027', state: minutesDone ? 'done' : 'warn', note: minutesDone ? 'Distributed in the rehearsal (S51)' : 'After the AGM on 17 Jun (S51)' },
        { label: 'Resolutions approved at the AGM', state: minutesDone ? 'done' : 'warn', note: 'From the register (S52)' },
        { label: 'Approved levy schedule FY2027/28', state: 'warn', note: 'From the approved budget (S13)' },
        { label: 'Signed by two trustees (or a trustee and the agent)', state: r27.state === 'FILED' ? 'done' : '', note: 'Lerato Mokoena and Pieter van Wyk' },
        { label: 'Filed on CSOS Connect', state: r27.state === 'FILED' ? 'done' : '', note: `Login holder: ${UI.name(w.scheme.csosConnectHolder)}` },
      ];
      return UI.pageHeader({ crumbs: crumbs('CSOS return'), kicker: 'S62 · Form CS 2 · CSOS levy', title: 'The CSOS return and the CSOS levy',
        subtitle: `CS 2 for FY2026/27 due ${UI.date(r27.dueBy, 'long')}. Last year's was filed ${UI.date(r26.filedOn, 'short')}, four days early.`,
        actions: [{ label: 'Assemble the return…', kind: 'primary', action: 'cs2:assemble' }, { label: 'Record filing…', action: 'cs2:file' }, { label: 'CSOS levy control', go: '#/S19-csos-levy' }] }) +
        UI.stats([
          { label: 'Days to CS 2 deadline', value: String(left(r27.dueBy)), size: 'xl', dark: true, sub: '30 Jun 2027 with the AFS' },
          { label: 'Pack ready', value: `${parts.filter((p) => p.state === 'done').length} / ${parts.length}`, tone: 'amber', sub: 'the AFS and the minutes come in June' },
          { label: 'Next CSOS levy', value: UI.money(q[q.length - 1].amount), sub: `Q4 Jan–Mar 2027 · scheduled ${UI.date(q[q.length - 1].scheduledFor, 'short')}`, go: '#/S19-csos-levy' },
          { label: 'Paid to CSOS this year', value: UI.money(q.filter((x) => x.paidOn && x.paidOn >= '2026-03-01').reduce((s, x) => s + x.amount, 0)), tone: 'green', sub: `${q.filter((x) => x.paidOn && x.paidOn >= '2026-03-01').length} quarters, schedules filed` },
        ]) +
        `<div class="split mt-3"><div>${UI.sectionLabel('CS 2 for FY2026/27', 'what goes with it')}${UI.checklist(parts.map((p) => Object.assign({}, p, { label: esc(p.label), note: esc(p.note), action: p.go ? { label: 'Open', go: p.go } : null })))}
          ${UI.sectionLabel('CSOS levy by quarter', 'charged monthly to owners, paid quarterly; not the scheme\'s income')}${UI.table({ columns: [{ label: 'Quarter', render: (x) => `<b>${esc(x.csosQuarter)}</b><div class="tiny muted mono">${esc(x.id)}</div>` }, { label: 'Amount', num: true, render: (x) => UI.money(x.amount) }, { label: 'Due', render: (x) => UI.date(x.dueOn, 'short') }, { label: 'Paid', render: (x) => (x.paidOn ? UI.date(x.paidOn, 'short') : x.scheduledFor ? `scheduled ${UI.date(x.scheduledFor, 'short')}` : '—') }, { label: 'State', render: (x) => UI.badge(x.state) + (x.payment ? ' ' + UI.ref(x.payment) : '') }], rows: q })}
          ${q[q.length - 1].note ? `<div class="small muted mt-1">${esc(q[q.length - 1].note)}</div>` : ''}</div>
          <div class="stack">${UI.card({ label: 'Filed', title: `CS 2 for ${esc(r26.year)}`, right: UI.badge('Acknowledged', 'green'), body: UI.dl([['Filed', `${UI.date(r26.filedOn)} by ${esc(UI.name(r26.by))}`], ['Channel', esc(r26.channel)], ['CSOS reference', `<span class="mono">${esc(r26.reference)}</span>`], ['With it', r26.attachments.map(esc).join('<br>')]]) })}
          ${w.csosReturns.filter((x) => x.form === 'CS 1A').map((x) => UI.card({ label: 'CS 1A', title: esc(x.reason), right: UI.badge('Acknowledged', 'green'), body: `<div class="small">Filed ${UI.date(x.filedOn)} by ${esc(UI.name(x.by))}. ${UI.ref('TM-2026-06/3')}</div>` })).join('')}
          ${UI.callout('blue', `CSOS levy held for the next payment: ${UI.money(held.chargedToOwners)} charged in December. Levy dates follow PD 2025 cl 11.40; the CSOS FAQ says the 7th of the month after the quarter [CONFLICT]: Tally pays on the earlier date.`)}</div></div>`;
    },
  });
  Tally.action('cs2:assemble', () => { UI.modal.open({ title: 'Assemble CS 2 for FY2026/27', body: UI.checklist([{ state: 'done', label: 'Scheme details, trustees and domicilium', note: 'From the registers (S67)' }, { state: 'warn', label: 'Audited AFS', note: 'Not yet: signed by 30 Jun 2027' }, { state: 'warn', label: 'Draft AGM minutes and resolutions', note: 'After 17 Jun 2027' }, { state: 'warn', label: 'Approved levy schedule', note: 'After the AGM approves the budget' }]) + UI.callout('blue', 'Tally keeps the draft and fills each piece as it arrives; the return can be filed the week after the AGM.'), actions: [{ label: 'Close' }, { label: 'Remind me on 18 Jun 2027', kind: 'primary', onClick: () => UI.toast('Task set for Fri 18 Jun 2027: file CS 2.') }] }); });
  Tally.action('cs2:file', () => { UI.modal.open({ title: 'Not ready to file', body: UI.callout('amber', 'CS 2 needs the signed AFS and the draft AGM minutes, which will exist only in June 2027. Filing without them is an incomplete return.') }); });

  /* ---------- S63 Audit pack ---------- */
  Tally.screen({
    id: 'S63-audit-pack', title: 'Audit pack',
    journeys: ['J3 The AGM, step 2: the audit pack goes to the auditor after year-end'],
    concepts: ['AuditPack (PMR 26 order)', 'AuditQuery', 'MonthEndPack', 'Independence'],
    persona: 'Pieter van Wyk prepares it; Refilwe Sebego (Jacaranda Audit) reads it in the audit room (S83).',
    rules: ['PMR 26(1)(c)', 'PMR 26(5) books in a month, AFS in four', 'PMR 26(3) six years', 'Auditor independent of the preparer'],
    reads: ['audits["AUD-2026-27"]', 'monthEndPacks', 'ownerAccounts', 'bankStatements', 'claimsRegister', 'csosLevyControl', 'resolutions'],
    notes: 'The pack in the order the auditor works: bank, levies and owners, debtors, creditors, reserve, insurance, CSOS, decisions. Each line says its state and opens the screen behind it; every figure traces to a statement line and its basis. The auditor has asked two interim questions: one answered, one open until the claim closes. "Share with the auditor" opens her room.',
    render() {
      const w = W(); const a = w.audits.find((x) => x.id === 'AUD-2026-27'); const prev = w.audits.find((x) => x.id === 'AUD-2025-26');
      const lines = [
        ['1', 'Bank statements, both accounts, and monthly reconciliations', 'READY', '9 of 12 months closed; December in progress (P-2026-12)', 'S20-month-end/p-2026-11'],
        ['2', 'Levy roll and the basis of every levy (budget, resolution, schedule)', 'READY', 'LR-2026-03 to LR-2026-12 and LR-2026-07ADJ; TR-2026-06; AGM-2026-04', 'S10-levy-roll'],
        ['3', 'Owner ledgers, every entry traceable to its basis', 'READY', '24 ledgers 1 Mar–17 Dec; receipts allocated once', 'S12-owner-account/sec-07'],
        ['4', 'Age analysis by owner and period at year-end', 'AT_YEAR_END', 'Produced at 28 Feb; R6,273.03 owed at 17 Dec', 'S21-arrears'],
        ['5', 'Creditors, municipal accounts prominent', 'READY', 'City of Tshwane current; PAY-2026-12-10 awaiting release', 'S28-payments'],
        ['6', 'Loans and guarantees', 'READY', 'None', null],
        ['7', 'Reserve fund per plan item, % funded and shortfall', 'READY', 'No reserve spend this year; MRRP-2026', 'S33-plan'],
        ['8', 'Insurance: premiums, claims, excesses, expiry dates', 'READY', 'POL-2026-27; CLM-2026-002 control at zero', 'S43-insurance'],
        ['9', 'Amounts due to CSOS and proof of payment', 'READY', 'Q1–Q3 paid with schedules; Q4 on 29 Jan', 'S62-csos-return'],
        ['10', 'Resolution register with evidence', 'READY', 'Every payment over R15,000 has a resolution (TM-2026-07/2)', 'S52-resolutions'],
        ['11', 'Bank confirmations (FNB)', 'LATER', 'Requested in March', null],
      ];
      const ST = { READY: ['green', 'Ready'], AT_YEAR_END: ['blue', 'At year-end'], LATER: ['grey', 'In March'] };
      return UI.pageHeader({ crumbs: crumbs('Audit pack'), kicker: `S63 · ${a.id} · ${esc(a.year)}`, title: 'The audit pack, in the order the auditor works',
        subtitle: `Auditor ${esc(UI.name(a.auditor))} (${esc(UI.name(a.partner))}), appointed at ${a.appointedAt}. Books due ${UI.date(a.booksDueOn, 'long')}; signed by ${UI.date(a.signBy, 'long')}.`,
        status: `${UI.badge('Building', 'amber')} ${UI.ref('AGM-2026-07')}`,
        actions: [{ label: 'Share with the auditor', kind: 'primary', action: 'aud:share' }, { label: 'Open the audit room', go: '#/S83-auditor' }] }) +
        UI.stats([
          { label: 'Days to books due', value: String(left(a.booksDueOn)), size: 'xl', dark: true, sub: 'one month after year-end (PMR 26(5)(a))' },
          { label: 'Months closed', value: '9 / 12', sub: 'Mar–Nov closed; Dec, Jan, Feb to come' },
          { label: 'Auditor\'s questions', value: `${a.openQueries.filter((q) => q.state === 'OPEN').length} open`, tone: 'amber', sub: `${a.openQueries.length} asked on 9 Dec` },
          { label: 'Last year', value: esc(prev.opinion), tone: 'green', size: 'm', sub: `${prev.queries} queries, signed ${UI.date(prev.signedOn, 'short')}; fee ${UI.money(prev.fee, { dp: 0 })}` },
        ]) +
        `<div class="split mt-3"><div>${UI.sectionLabel('Schedules', 'PMR 26(1)(c) order · click a line for the record')}${UI.table({ columns: [{ label: '', render: (l) => `<span class="mono muted">${l[0]}</span>` }, { label: 'Schedule', render: (l) => `<b>${esc(l[1])}</b><div class="tiny muted">${esc(l[3])}</div>` }, { label: 'State', render: (l) => UI.badge(ST[l[2]][1], ST[l[2]][0]) }], rows: lines, rowGo: (l) => (l[4] ? '#/' + l[4] : null) })}</div>
          <div class="stack">${UI.card({ label: 'Questions from the auditor', body: a.openQueries.map((q) => `<div style="padding:8px 0;border-bottom:1px solid var(--line)"><div class="row between"><span class="mono small">${esc(q.id)}</span>${UI.badge(q.state === 'OPEN' ? 'OPEN' : 'Answered', q.state === 'OPEN' ? 'amber' : 'green')}</div><div class="small mt-1">“${esc(q.text)}”</div>${q.answer ? `<div class="small muted mt-1">${esc(UI.name(q.answeredBy))}, ${UI.date(q.answeredOn, 'short')}: ${esc(q.answer)}</div>` : `<div class="row mt-1"><span class="tiny muted">due ${UI.date(q.due, 'short')}</span>${UI.button({ label: 'Answer…', size: 'small', action: 'aud:answer', arg: q.id })}</div>`}</div>`).join('') })}
            ${UI.card({ label: 'Independence', body: UI.checklist([{ done: true, label: 'Books prepared by Ledwaba Bookkeeping', note: 'External bookkeeper (TM-2025-08/3)' }, { done: true, label: 'Audited by Jacaranda Audit Inc.', note: 'Not involved in preparing the books' }, { done: true, label: 'The auditor sees bank statements direct from FNB', note: 'Read-only, in the audit room' }]) })}
            ${UI.card({ label: 'From the world', body: a.pack.items.map((i) => `<div class="row between small"><span>${esc(i.item)}</span><span class="muted">${esc(i.state)}</span></div>`).join('') })}</div></div>`;
    },
  });
  Tally.action('aud:share', () => { UI.confirm({ title: 'Share the pack with the auditor?', body: '<p>Refilwe Sebego (Jacaranda Audit) gets read-only access in the audit room to every schedule, ledger and statement, and to the resolution register. Access is logged.</p>', confirm: 'Share', onConfirm: () => { R().log.unshift({ at: `${today()}T${new Date().toTimeString().slice(0, 5)}`, who: 'per-refilwe-sebego', doc: 'AUD-2026-27', what: 'Audit pack shared (read-only)' }); UI.toast('Shared. Refilwe Sebego can open it in the audit room.'); } }); });
  Tally.action('aud:answer', (id) => { const q = W().audits.find((x) => x.id === 'AUD-2026-27').openQueries.find((x) => x.id === id);
    UI.drawer.open({ kicker: id, title: 'Answer the auditor', subtitle: `“${esc(q.text)}”`, fields: [{ name: 'answer', label: 'Answer', type: 'textarea', value: 'Claim CLM-2026-002 is ready to close at TM-2027-01 (28 Jan); the control account nets to zero at 15 Dec. The full claim file follows on 29 Jan.' }, { name: 'file', label: 'Attach', type: 'file' }], submit: 'Send', onSubmit: (v) => { q.answer = v.answer; q.answeredBy = Tally.personId(); q.answeredOn = today(); q.state = 'ANSWERED'; UI.toast(`${id} answered.`); Tally.refresh(); } }); });

  /* ---------- S64 Tax ---------- */
  Tally.screen({
    id: 'S64-tax', title: 'Tax',
    journeys: ['C11 Records and compliance: the ITR14 every year'],
    concepts: ['TaxReturn (ITR14)', 'Levy income (exempt) vs other income', 'R50,000 exemption'],
    persona: 'Pieter van Wyk, with Ledwaba Bookkeeping as tax practitioner on eFiling.',
    rules: ['Income Tax Act s10(1)(e)', 'IN64', 'POPIA (trustees\' details asked by SARS)'],
    reads: ['ownerAccounts[].entries (by type)', 'taxReturns', 'levyRuns'],
    notes: 'Levy income is exempt (s10(1)(e)); other income (interest on investments and on arrears, fines, rentals) is exempt up to R50,000 a year. Tally separates the two from the owners\' ledgers as they are posted, so the ITR14 figures are ready. The CSOS levy is collected for CSOS and is not income. "Export ITR14 figures" downloads a CSV for the practitioner.',
    render() {
      const w = W(); const sum = { ADMIN_LEVY: 0, RESERVE_LEVY: 0, CSOS_LEVY: 0, INTEREST: 0 };
      Object.values(w.ownerAccounts).forEach((a) => a.entries.forEach((e) => { if (sum[e.type] != null) sum[e.type] += e.debit || 0; }));
      const t27 = w.taxReturns.find((x) => x.id === 'TAX-2027-ITR14'); const t26 = w.taxReturns.find((x) => x.id === 'TAX-2026-ITR14');
      const invest = t27.estimatedInterest.admin + t27.estimatedInterest.reserve; const other = invest + sum.INTEREST;
      Tally.state.rec = R(); R().taxFigures = { levy: sum.ADMIN_LEVY + sum.RESERVE_LEVY, csos: sum.CSOS_LEVY, arrearsInterest: sum.INTEREST, investInterest: invest };
      return UI.pageHeader({ crumbs: crumbs('Tax'), kicker: 'S64 · ITR14 · FY2026/27', title: 'Levy income is exempt; the rest is counted',
        subtitle: `Figures to ${UI.date(today(), 'long')} from the owners' ledgers. FY2025/26 return filed ${UI.date(t26.filedOn, 'short')}: ${esc(t26.assessment.result.toLowerCase())}.`,
        actions: [{ label: 'Export ITR14 figures (CSV)', kind: 'primary', action: 'tax:export' }] }) +
        UI.stats([
          { label: 'Levy income to date (exempt)', value: UI.money(sum.ADMIN_LEVY + sum.RESERVE_LEVY, { dp: 0 }), dark: true, sub: `admin ${UI.money(sum.ADMIN_LEVY, { dp: 0 })} · reserve ${UI.money(sum.RESERVE_LEVY, { dp: 0 })} · s10(1)(e)` },
          { label: 'Other income (estimate, full year)', value: UI.money(other, { dp: 0 }), tone: 'green', sub: `of the R50,000 exemption · ${UI.pct(other / 50000, 0)} used` },
          { label: 'Taxable', value: UI.money(Math.max(0, other - 50000), { dp: 0 }), sub: 'nil expected' },
          { label: 'CSOS levy collected', value: UI.money(sum.CSOS_LEVY, { dp: 0 }), sub: 'paid over to CSOS; not income' },
        ]) +
        `<div class="split mt-3"><div>${UI.sectionLabel('Other income against the R50,000 exemption')}${UI.hbars([{ label: 'Interest on the reserve account (est.)', value: t27.estimatedInterest.reserve }, { label: 'Interest on the admin account (est.)', value: t27.estimatedInterest.admin }, { label: 'Interest charged on arrears (posted)', value: sum.INTEREST }, { label: 'Fines', value: 0, show: 'R 0.00 (no fining rule)' }, { label: 'Rentals of common property', value: 0, show: 'R 0.00' }])}
          <div class="mt-2">${UI.meter(other, 50000)}</div><div class="small muted mt-1">${UI.money(other, { dp: 0 })} of R 50 000 (IN64). Above it, the excess is taxed at the company rate.</div>
          ${UI.sectionLabel('Returns')}${UI.table({ columns: [{ label: 'Return', render: (x) => `<b>${esc(x.form)}</b> ${esc(x.taxYear)}<div class="tiny mono muted">${esc(x.id)}</div>` }, { label: 'Filed', render: (x) => (x.filedOn ? UI.date(x.filedOn, 'short') : '—') }, { label: 'Interest', num: true, render: (x) => (x.interestIncome ? UI.money(x.interestIncome.total, { dp: 0 }) : x.estimatedInterest ? '~' + UI.money(x.estimatedInterest.admin + x.estimatedInterest.reserve, { dp: 0 }) : '') }, { label: 'Result', render: (x) => (x.assessment ? `${UI.badge('Nil assessment', 'green')}<div class="tiny muted">${UI.date(x.assessment.on, 'short')}</div>` : UI.badge('Not started', 'grey')) }], rows: w.taxReturns })}</div>
          <div class="stack">${UI.card({ label: 'Due', title: 'ITR14 for FY2026/27', body: UI.dl([['Year ends', UI.date('2027-02-28')], ['Return', 'Within 12 months of year-end; Tally plans it for August 2027 like last year'], ['Prepared by', esc(UI.name(t26.preparedBy))], ['Tax reference', `<span class="mono">${esc(t26.taxRef)}</span>`]]) })}
            ${UI.callout('blue', 'SARS asks for the trustees\' (public officer\'s) personal details. They are held under POPIA, shown masked and used only for the return.')}</div></div>`;
    },
  });
  Tally.action('tax:export', () => { const f = R().taxFigures || {}; const rows = [['item', 'amount', 'treatment'], ['Levy income (admin + reserve) to 17 Dec 2026', (f.levy || 0).toFixed(2), 'Exempt s10(1)(e)'], ['Interest on arrears posted', (f.arrearsInterest || 0).toFixed(2), 'Other income'], ['Interest on investments (estimate FY2026/27)', (f.investInterest || 0).toFixed(2), 'Other income; first R50,000 exempt'], ['CSOS levy collected', (f.csos || 0).toFixed(2), 'Not income (paid over)']]; const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([rows.map((r) => r.join(',')).join('\n')], { type: 'text/csv' })); a.download = 'mopanie-itr14-figures-sample.csv'; document.body.appendChild(a); a.click(); a.remove(); UI.toast('ITR14 figures exported (sample CSV).'); });


  /* ---------- S65 Documents ---------- */
  const PERM = new Set(['MINUTES', 'RULES', 'RESOLUTION', 'VALUATION', 'COC', 'SERVICE_ELECTION']);
  const retention = (d) => (d.retention === 'PERMANENT' || PERM.has(d.kind) ? { label: 'Life of the scheme', until: null } : { label: '6 years', until: d.date ? addDays(d.date, 6 * 365 + 1) : null });
  const GROUPS = { all: ['All', () => true], meetings: ['Meetings', (d) => ['MINUTES', 'NOTICE', 'RESOLUTION'].includes(d.kind)], money: ['Money', (d) => ['AFS', 'MONTH_END_PACK', 'LEVY_NOTICE', 'LEVY_CERTIFICATE', 'FINAL_NOTICE', 'AGREEMENT', 'CLEARANCE'].includes(d.kind)], csos: ['CSOS', (d) => d.kind === 'CSOS' || d.kind === 'RULES'], building: ['Building and claims', (d) => ['CLAIM', 'QUOTE', 'INCIDENT', 'COC', 'INSURANCE', 'VALUATION', 'REPORT', 'LETTER'].includes(d.kind)], personal: ['Personal information', (d) => d.personal || d.access === 'TRUSTEES_AND_OWNER'] };
  const ACCESS = { MEMBERS: ['green', 'All members'], TRUSTEES: ['red', 'Trustees only'], TRUSTEES_AND_OWNER: ['amber', 'Trustees and the owner'], TRUSTEES_AND_PARTIES: ['amber', 'Trustees and parties'], OWNER_OWN: ['amber', 'Each owner, own'] };
  Tally.screen({
    id: 'S65-documents', title: 'Documents',
    journeys: ['C11 Records: every record with its retention and who may see it', 'J5 A new trustee takes over (no box of paper)'],
    concepts: ['Document (kind, link, date, retention, access, personal flag)', 'AccessLog', 'Purge proposal'],
    persona: 'All trustees upload; Lerato (information officer) answers for access.',
    rules: ['PMR 26(3) six years', 'PMR 27(1) for the life of the scheme', 'PMR 27(8) electronic is fine', 'POPIA'],
    reads: ['documents', 'Tally.state.rec.log'],
    notes: 'Every record the scheme keeps, linked to the record it proves, with who may see it and how long it must be kept. Drag a file onto the drop zone (or click it) to file a new document; Tally asks its kind, link and access. Filter by group or search. "Propose a purge" lists documents past retention: none yet, and it is never automatic.',
    render(ctx) {
      const w = W(); const g = GROUPS[String(ctx.param || 'all')] ? String(ctx.param || 'all') : 'all';
      const docs = w.documents.filter(GROUPS[g][1]).slice().sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
      const personal = w.documents.filter(GROUPS.personal[1]).length;
      return UI.pageHeader({ crumbs: crumbs('Documents'), kicker: 'S65 · documents', title: 'Every record, kept as long as the law asks',
        subtitle: `${w.documents.length} documents, all electronic (PMR 27(8)). ${personal} hold personal information and are limited to the people they concern.`,
        actions: [{ label: 'Upload…', kind: 'primary', action: 'doc:upload' }, { label: 'Propose a purge…', action: 'doc:purge' }] }) +
        UI.stats([{ label: 'Documents', value: String(w.documents.length), dark: true, sub: `${w.documents.filter((d) => retention(d).until === null).length} kept for the life of the scheme` }, { label: 'Personal information', value: String(personal), tone: 'amber', sub: 'access limited and logged' }, { label: 'Past retention', value: '0', tone: 'green', sub: 'first financial record due for review in 2031' }, { label: 'Opened this week', value: String(R().log.filter((l) => l.at >= '2026-12-11').length), sub: 'see the access log' }]) +
        `<div class="split mt-3"><div><div class="row between mb-2">${UI.seg(Object.entries(GROUPS).map(([k, [l, f]]) => ({ label: `${l} · ${w.documents.filter(f).length}`, go: `#/S65-documents/${k}`, active: k === g })))}<input class="input" id="doc-search" placeholder="Search title, id, kind…" style="max-width:220px"></div>` +
        UI.table({ id: 'doc-table', dense: true, columns: [
          { label: 'Document', render: (d) => `${UI.docChip(d.id, d.title.length > 60 ? d.title.slice(0, 58) + '…' : d.title)}<div class="tiny mono muted">${esc(d.id)}</div>` },
          { label: 'Kind', render: (d) => `<span class="small">${esc(String(d.kind).replace(/_/g, ' ').toLowerCase())}</span>` },
          { label: 'Date', render: (d) => `<span class="nowrap small">${d.date ? UI.date(d.date, 'dmy') : '—'}</span>` },
          { label: 'Linked to', render: (d) => (d.link ? UI.ref(d.link) : d.section ? UI.ref(d.section) : '') },
          { label: 'Who may see it', render: (d) => UI.badge((ACCESS[d.access] || ['grey', d.access])[1], (ACCESS[d.access] || ['grey'])[0]) + (d.personal ? ' <span class="tiny warn-text">POPIA</span>' : '') },
          { label: 'Keep', render: (d) => `<span class="small">${retention(d).label}${retention(d).until ? `<div class="tiny muted">to ${UI.date(retention(d).until, 'mon')}</div>` : ''}</span>` },
        ], rows: docs }) + `</div><div class="stack">${UI.dropzone({ id: 'doc-drop', title: 'Drop documents here', hint: 'PDF, JPG, PNG, DOCX · Tally asks the kind, the link and who may see it' })}
          ${UI.card({ label: 'Access log', title: 'Who opened what', body: R().log.slice(0, 8).map((l) => `<div style="padding:5px 0;border-bottom:1px solid var(--line)" class="small"><b>${esc(UI.name(l.who))}</b> · ${esc(l.what)}<div class="tiny muted">${UI.date(l.at, 'short')} ${UI.time(l.at)} · ${UI.ref(l.doc)}</div></div>`).join('') })}
          ${UI.callout('blue', 'The information officer is Lerato Mokoena (chair). Debts are shown only to the debtor; ID numbers are masked; every opening of a personal record is logged.')}</div></div>`;
    },
    mount(el) {
      const i = el.querySelector('#doc-search'); if (i) i.addEventListener('input', () => { const q = i.value.toLowerCase(); el.querySelectorAll('#doc-table tbody tr').forEach((tr) => { tr.style.display = tr.textContent.toLowerCase().includes(q) ? '' : 'none'; }); });
      const z = el.querySelector('#doc-drop'); if (z) z.addEventListener('tally:file', (e) => Tally.actions['doc:upload'](e.detail.name));
    },
  });
  Tally.action('doc:upload', (name) => {
    UI.drawer.open({ kicker: 'Documents', title: 'File a document', subtitle: name ? `File: ${esc(name)}` : 'Drop the file below or choose it.',
      fields: [name ? null : { name: 'file', label: 'File', type: 'file' }, { name: 'title', label: 'Title', value: name ? name.replace(/\.[a-z0-9]+$/i, '').replace(/[-_]/g, ' ') : '' }, { name: 'kind', label: 'Kind', type: 'select', options: [['QUOTE', 'Quote'], ['INVOICE', 'Invoice'], ['LETTER', 'Letter'], ['MINUTES', 'Minutes'], ['CSOS', 'CSOS document'], ['INSURANCE', 'Insurance'], ['REPORT', 'Report'], ['PHOTO', 'Photo']] }, { name: 'link', label: 'Linked to (record id)', placeholder: 'e.g. WO-2026-023, RA-2026-01' }, { name: 'access', label: 'Who may see it', type: 'select', options: Object.entries(ACCESS).map(([k, [, l]]) => [k, l]) }, { name: 'personal', type: 'checkbox', text: 'Holds personal information (ID numbers, bank details, health)' }].filter(Boolean),
      submit: 'File it', onSubmit: (v) => { const file = name || v.file; if (!file && !v.title) { UI.toast('Choose a file.', 'amber'); return false; } const w = W(); const id = `DOC-UP-${String(w.documents.length + 1).padStart(3, '0')}`; w.documents.push({ id, title: v.title || file, kind: v.kind, date: today(), file: file || `${id.toLowerCase()}.pdf`, access: v.access, personal: !!v.personal, link: v.link ? v.link.toUpperCase() : null, retention: PERM.has(v.kind) ? 'PERMANENT' : '6 years' }); R().log.unshift({ at: `${today()}T${new Date().toTimeString().slice(0, 5)}`, who: Tally.personId(), doc: id, what: 'Uploaded' }); UI.toast(`${id} filed: ${esc(v.title || file)}.`); Tally.refresh(); } });
  });
  Tally.action('doc:purge', () => { const fin = W().documents.filter((d) => retention(d).until).sort((a, b) => retention(a).until.localeCompare(retention(b).until)); const first = fin[0];
    UI.modal.open({ title: 'Documents past retention', body: UI.callout('green', '<b>None.</b> Nothing in the library is past its retention period.') + (first ? `<p class="small mt-2">The first financial record to reach six years is ${UI.docChip(first.id)} on ${UI.date(retention(first).until, 'long')}. Tally will propose it then; a trustee decides, and minutes, rules and registers are never purged.</p>` : '') }); });

  /* ---------- S66 Access requests ---------- */
  Tally.screen({
    id: 'S66-access-requests', title: 'Access requests', defaultParam: 'ar-2026-004',
    journeys: ['C11 An owner asks to see the records: 10 days, redacted, proved'],
    concepts: ['AccessRequest (RECEIVED → PROVIDED | REFUSED)', 'Redaction', 'Copying fee', 'Proof of provision'],
    persona: 'Lerato Mokoena, chair and information officer. Grace Mokwena (section 19) asked on 14 Dec.',
    rules: ['PMR 27(3) 10 days', 'PMR 27(5) reasonable copying fee', 'PMR 27(6) rules in 5 days, free', 'POPIA (redact others\' personal information)', 'STSMA s15B (sales)'],
    reads: ['accessRequests', 'documents', 'people'],
    notes: 'Ms Mokwena (section 19) wants the repair demand to section 20, the plumber\'s findings and the minute on responsibility: her ceiling was damaged. The clock says 7 days left (due Thu 24 Dec). Tally has drafted the bundle with section 20\'s ID number and bank details redacted. "Provide" sends it and records the proof; "Refuse" needs reasons. "Log a request" starts the clock for a new one.',
    render(ctx) {
      const w = W(); const ars = w.accessRequests.slice().sort((a, b) => b.receivedOn.localeCompare(a.receivedOn));
      const ar = ars.find((x) => x.id === String(ctx.param || '').toUpperCase()) || ars.find((x) => x.state === 'OPEN') || ars[0];
      const open = ars.filter((x) => x.state === 'OPEN');
      const dl = left(ar.dueBy);
      return UI.pageHeader({ crumbs: crumbs('Access requests'), kicker: `S66 · ${ar.id}`, title: ar.state === 'OPEN' ? `${esc(UI.name(ar.requester))} asked on ${UI.date(ar.receivedOn, 'dm')}` : `${esc(ar.id)}: provided ${UI.date(ar.providedOn, 'short')}`,
        subtitle: `“${esc(ar.asked)}”${ar.for ? ` (${esc(ar.for)})` : ''}`,
        status: `${ar.state === 'OPEN' ? UI.badge('Clock running', 'amber') : ar.state === 'REFUSED' ? UI.badge('Refused', 'red') : UI.badge('CLOSED')} <span class="chip rule">${esc(ar.basis)}</span>`,
        actions: [ar.state === 'OPEN' ? { label: 'Provide the records…', kind: 'primary', action: 'ar:provide', arg: ar.id } : null, ar.state === 'OPEN' ? { label: 'Refuse with reasons…', kind: 'danger', action: 'ar:refuse', arg: ar.id } : null, { label: 'Log a request…', action: 'ar:new' }].filter(Boolean) }) +
        `<div class="row mb-2">${UI.seg(ars.map((x) => ({ label: `${x.id}${x.state === 'OPEN' ? ' ●' : ''}`, go: `#/S66-access-requests/${enc(x.id)}`, active: x.id === ar.id })))}</div>` +
        UI.stats([
          { label: ar.state === 'OPEN' ? 'Days left' : 'Provided after', value: ar.state === 'OPEN' ? String(dl) : `${UI.daysBetween(ar.receivedOn, ar.providedOn || ar.refusedOn)} days`, size: 'xl', dark: true, tone: ar.state === 'OPEN' && dl <= 2 ? 'red' : '', sub: `due ${UI.date(ar.dueBy, 'long')} (10 days)` },
          { label: 'Open requests', value: String(open.length), tone: open.length ? 'amber' : 'green', sub: open.map((x) => x.id).join(', ') || 'none' },
          { label: 'This year', value: String(ars.length), sub: `all ${ars.filter((x) => x.state !== 'OPEN').length} closed ones inside 10 days` },
          { label: 'Fees charged', value: UI.money(ars.reduce((s, x) => s + (x.cost || 0), 0)), sub: 'electronic copies, no charge' },
        ]) +
        `<div class="split mt-3"><div>${ar.state === 'OPEN' ? UI.sectionLabel('The bundle Tally has drafted') + UI.checklist((ar.draft || []).map((d) => ({ done: true, label: UI.docChip(d), note: d === 'DOC-RD-2026-001' ? 'Redact: section 20 owner\'s ID number and bank details' : 'Minute TM-2026-09/3 (responsibility for the balcony); other items in the minutes left in, nothing personal' })).concat([{ state: 'warn', label: 'Plumber\'s findings', note: 'Not a separate document: the findings are in the repair demand. Say so in the reply.' }])) + UI.callout('amber', `<b>Redact before sending:</b> ${esc(ar.redact)}. Ms Mokwena may see what concerns her ceiling; not section 20's personal information (POPIA).`) : UI.sectionLabel('What was provided') + UI.checklist((ar.provided || []).map((p) => ({ done: true, label: /^DOC-/.test(p) ? UI.docChip(p.split(' ')[0]) + ' ' + esc(p.split(' ').slice(1).join(' ')) : esc(p) })))}
          ${ar.note ? `<div class="small muted mt-2">${esc(ar.note)}</div>` : ''}${ar.reason ? UI.callout('red', `<b>Refused:</b> ${esc(ar.reason)}`) : ''}</div>
          <div class="stack">${UI.card({ label: 'All requests', pad: false, body: UI.table({ dense: true, columns: [{ label: 'Req', render: (x) => `<b>${esc(x.id)}</b>` }, { label: 'From', render: (x) => esc(UI.name(x.requester)) }, { label: 'Due', render: (x) => UI.date(x.dueBy, 'short') }, { label: '', render: (x) => (x.state === 'OPEN' ? UI.badge('Open', 'amber') : x.state === 'REFUSED' ? UI.badge('Refused', 'red') : UI.badge(`In ${UI.daysBetween(x.receivedOn, x.providedOn)} d`, 'green')) }], rows: ars, rowGo: (x) => `#/S66-access-requests/${enc(x.id)}` }) })}
          ${UI.callout('blue', 'Members and registered bondholders may inspect and copy the records within 10 days of a written request (PMR 27(3)); the rules within 5 days, free (PMR 27(6)). POPIA is not a reason to refuse: redact what belongs to other people.')}</div></div>`;
    },
  });
  Tally.action('ar:provide', (id) => { const ar = W().accessRequests.find((x) => x.id === id);
    UI.drawer.open({ kicker: id, title: 'Provide the records', subtitle: `To ${esc(UI.name(ar.requester))}`, body: UI.checklist((ar.draft || []).map((d) => ({ done: true, label: UI.docChip(d) }))),
      fields: [{ name: 'redacted', type: 'checkbox', text: `I have checked the redaction: ${esc(ar.redact || 'other owners\' personal information')}` }, { name: 'how', label: 'Send by', type: 'select', options: ['Email (PDF bundle)', 'Portal (S71) with download link', 'Printed copies, collected'] }, { name: 'fee', label: 'Copying fee (R)', type: 'number', value: 0, hint: 'Reasonable cost only; none for electronic copies' }, { name: 'msg', label: 'Covering note', type: 'textarea', value: 'Dear Ms Mokwena, attached are the repair demand to section 20 (personal details removed) and the minute of 23 September in which the trustees decided responsibility. The plumber\'s findings are set out in the repair demand. Lerato Mokoena' }],
      submit: 'Send and record proof', onSubmit: (v) => { if (!v.redacted) { UI.toast('Check the redaction first.', 'amber'); return false; } ar.state = 'CLOSED'; ar.providedOn = today(); ar.provided = (ar.draft || []).map((d) => d + ' (redacted)'); ar.cost = Number(v.fee || 0); const o = (W().obligations || []).find((x) => x.evidence === id); if (o) { o.state = 'DONE'; o.doneOn = today(); } R().log.unshift({ at: `${today()}T${new Date().toTimeString().slice(0, 5)}`, who: ar.requester, doc: (ar.draft || [])[0], what: `Sent as part of ${id}` }); UI.toast(`${id} provided after ${UI.daysBetween(ar.receivedOn, today())} days; proof of delivery kept.`); Tally.refresh(); } }); });
  Tally.action('ar:refuse', (id) => { const ar = W().accessRequests.find((x) => x.id === id);
    UI.drawer.open({ kicker: id, title: 'Refuse the request', subtitle: 'Refusal is rare: members may see the records. Give the reason and the rule.', fields: [{ name: 'reason', label: 'Reason, with the rule', type: 'textarea', placeholder: 'e.g. The legal advice obtained for the CSOS matter is privileged.' }],
      after: UI.callout('amber', 'The member can take a refusal to CSOS (CSOS Act s39(6)). POPIA alone is not a reason: redact instead.'), submit: 'Refuse', danger: true, onSubmit: (v) => { if (!v.reason || v.reason.length < 15) { UI.toast('A refusal needs a real reason.', 'amber'); return false; } ar.state = 'REFUSED'; ar.refusedOn = today(); ar.reason = v.reason; UI.toast(`${id} refused with reasons; letter sent.`, 'amber'); Tally.refresh(); } }); });
  Tally.action('ar:new', () => { UI.drawer.open({ kicker: 'Access requests', title: 'Log a records request', fields: [{ name: 'who', label: 'From', type: 'select', options: W().ownerships.map((o) => [o.votesThrough, `Section ${UI.secNo(o.section)} · ${UI.name(o.votesThrough)}`]) }, { name: 'on', label: 'Received', type: 'date', value: today() }, { name: 'asked', label: 'What is asked', type: 'textarea' }, { name: 'rules', type: 'checkbox', text: 'Only the rules (5 days, free)' }],
    submit: 'Start the clock', onSubmit: (v) => { if (!v.asked) { UI.toast('Write down what is asked.', 'amber'); return false; } const w = W(); const id = `AR-2026-00${w.accessRequests.length + 1}`; const due = addDays(v.on, v.rules ? 5 : 10); w.accessRequests.push({ id, requester: v.who, section: (UI.person(v.who).sections || [])[0], receivedOn: v.on, asked: v.asked, basis: v.rules ? 'PMR 27(6)' : 'PMR 27(3)', dueBy: due, state: 'OPEN', owner: 'per-lerato-mokoena', draft: [], redact: 'Other owners\' personal information' }); UI.toast(`${id} logged; due ${UI.date(due)}.`); Tally.go(`#/S66-access-requests/${enc(id)}`); } }); });


  /* ---------- S67 Registers ---------- */
  const mask = (idn, key) => (R().revealed.includes(key) ? String(idn).replace(/\*+/, '850214 5') : idn);
  Tally.screen({
    id: 'S67-registers', title: 'Registers', defaultParam: 'members',
    journeys: ['C11 Records: the PMR 27 lists, always current', 'C15 Scheme set-up and registers', 'J5 A new trustee takes over'],
    concepts: ['Register (members, trustees, tenants, sections, EUAs, bondholders, keys) as projections over the records'],
    persona: 'Lerato Mokoena keeps them; the auditor and CSOS ask for them.',
    rules: ['PMR 27(1)-(2)', 'PMR 4 service addresses', 'PMR 8 interests', 'Conduct rule 12 tenants', 'POPIA (ID numbers masked)'],
    reads: ['registers', 'ownerships', 'people', 'trusteeBoard', 'occupancies', 'sections', 'bondholders', 'keys'],
    notes: 'The registers are not separate spreadsheets: each is a view over the records Tally already keeps, so they are always current. ID numbers are masked; "Reveal" shows one and logs who looked (POPIA). "Update" changes a person\'s service address or a tenant, with the evidence. Mopanie has no exclusive use areas: the 24 bays are allocated by resolution.',
    render(ctx) {
      const w = W(); const tab = String(ctx.param || 'members');
      const T = {
        members: ['Members', () => UI.table({ dense: true, columns: [{ label: 'Sec', render: (o) => `<b>${UI.secNo(o.section)}</b>` }, { label: 'Owner(s)', render: (o) => o.owners.map((p) => esc(UI.name(p))).join(' & ') + `<div class="tiny muted">${esc(o.ownerType.replace(/_/g, ' ').toLowerCase())}${o.owners.length > 1 || o.ownerType !== 'NATURAL' ? ' · votes through ' + esc(UI.name(o.votesThrough)) : ''}</div>` }, { label: 'ID number', render: (o) => { const p = UI.person(o.votesThrough) || {}; return p.idNumber ? `<span class="mono small">${esc(mask(p.idNumber, p.id))}</span> ${R().revealed.includes(p.id) ? '' : `<button type="button" class="btn small ghost" data-action="reg:reveal" data-arg="${p.id}">Reveal</button>`}` : '<span class="muted small">company/trust reg. on file</span>'; } }, { label: 'Service address', render: (o) => { const p = UI.person(o.votesThrough) || {}; const sa = p.serviceAddress || {}; return `<span class="small">${sa.kind === 'ELECTED_EMAIL' ? esc(sa.value) : 'At the section'}</span><div class="tiny muted">${sa.kind === 'ELECTED_EMAIL' ? 'elected in writing ' + UI.date(sa.electedOn, 'short') : 'PMR 4(3)'}</div>`; } }, { label: 'PQ', num: true, render: (o) => Number(UI.section(o.section).registeredPQ).toFixed(4) }, { label: '', render: (o) => UI.button({ label: 'Update…', size: 'small', action: 'reg:update', arg: o.section }) }], rows: w.ownerships, foot: ['', '<b>24 members</b>', '', '', '<b>1.0000</b>', ''] })],
        trustees: ['Trustees', () => UI.table({ columns: [{ label: 'Trustee', render: (t) => `<b>${esc(UI.name(t.person))}</b><div class="tiny muted">${esc(t.office.toLowerCase())}</div>` }, { label: 'Elected', render: (t) => (t.electedOn ? UI.date(t.electedOn, 'short') : '—') + (t.electedAt ? ' ' + UI.ref(t.electedAt) : '') }, { label: 'Term', render: (t) => `<span class="small">${esc(t.termEndsAt)}</span>` }, { label: 'Interests declared', render: (t) => (t.interestsDeclared || []).map((i) => `<div class="small">${esc(i.item || '')} ${i.meeting ? UI.ref(i.meeting) : ''}</div>`).join('') || '<span class="muted small">none</span>' }, { label: 'State', render: (t) => UI.badge(t.state === 'IN_OFFICE' ? 'In office' : 'Term ended', t.state === 'IN_OFFICE' ? 'green' : 'grey') }], rows: w.trusteeBoard.terms })],
        tenants: ['Tenants and occupiers', () => UI.table({ dense: true, columns: [{ label: 'Sec', render: (o) => `<b>${UI.secNo(o.section)}</b>` }, { label: 'Occupier', render: (o) => esc(UI.name(o.occupant)) }, { label: 'Basis', render: (o) => `<span class="small">${esc(o.basis.toLowerCase())}</span>` }, { label: 'From', render: (o) => UI.date(o.from, 'short') }, { label: 'Rules delivered', render: (o) => (o.rulesDeliveredOn ? UI.date(o.rulesDeliveredOn, 'short') : '<span class="warn-text small">not yet</span>') }], rows: w.occupancies.filter((o) => o.basis !== 'OWNER') })],
        sections: ['Sections', () => UI.table({ dense: true, columns: [{ label: 'Sec', render: (s) => `<b>${s.number}</b>` }, { label: 'Block, floor', render: (s) => `${esc(s.block.replace('BLK-', 'Block '))} · ${esc(s.floor)}` }, { label: 'Kind', render: (s) => esc(s.kind.toLowerCase()) }, { label: 'm²', num: true, render: (s) => s.floorArea }, { label: 'PQ', num: true, render: (s) => Number(s.registeredPQ).toFixed(4) }, { label: 'Bay', render: (s) => esc(s.parkingBay) }, { label: 'Owner', render: (s) => esc(UI.ownerName(s.id)) }], rows: w.sections, foot: ['', '', '', String(w.sections.reduce((a, s) => a + s.floorArea, 0)), '1.0000', '', ''] })],
        euas: ['Exclusive use areas', () => UI.empty({ title: 'No exclusive use areas', text: 'Mopanie Gardens has none registered. The 24 covered bays are common property allocated by trustee resolution, not EUAs; a balcony or patio enclosure would need an STA s24 extension (see TM-2026-08/3).' })],
        bondholders: ['Bondholders', () => UI.table({ dense: true, columns: [{ label: 'Sec', render: (b) => `<b>${UI.secNo(b.section)}</b>` }, { label: 'Bondholder', render: (b) => esc(b.name) }, { label: 'Notified', render: (b) => UI.date(b.notifiedOn, 'short') }, { label: 'Meeting notices', render: (b) => (b.getsMeetingNotices ? UI.badge('Yes', 'green') : UI.badge('No', 'grey')) }], rows: w.bondholders })],
        keys: ['Keys and access', () => UI.table({ columns: [{ label: 'What', render: (k) => `<b>${esc(k.what)}</b><div class="tiny muted">${esc(k.note || '')}</div>` }, { label: 'Held by', render: (k) => (k.holder ? esc(UI.name(k.holder)) : (k.holders || []).map(UI.name).join(', ') + (k.viewOnly ? `<div class="tiny muted">view only: ${k.viewOnly.map(UI.name).join(', ')}</div>` : '')) }, { label: 'Issued', num: true, render: (k) => (k.issued != null ? k.issued + (k.spare ? ` (+${k.spare} spare)` : '') : '') }], rows: w.keys })],
      };
      const cur = T[tab] ? tab : 'members';
      return UI.pageHeader({ crumbs: crumbs('Registers'), kicker: 'S67 · registers · PMR 27', title: 'The registers, always current', subtitle: 'Views over the records Tally keeps, not separate lists. Last change: members 11 Dec (sale of section 1 in progress).', actions: [{ label: 'Export all registers (simulated)', action: 'reg:export' }] }) +
        UI.stats([{ label: 'Members', value: '24', dark: true, sub: 'PQ total 1.0000' }, { label: 'Trustees', value: '3', sub: 'terms end at the 2027 AGM' }, { label: 'Tenants and occupiers', value: String(w.occupancies.filter((o) => o.basis !== 'OWNER').length), sub: `${w.occupancies.filter((o) => o.basis !== 'OWNER' && !o.rulesDeliveredOn).length} without the rules` }, { label: 'Bondholders', value: String(w.bondholders.length), sub: 'all get meeting notices' }]) +
        `<div class="row mt-3 mb-2">${UI.seg(Object.entries(T).map(([k, [l]]) => ({ label: l, go: `#/S67-registers/${k}`, active: k === cur })))}</div>` +
        `<div class="split"><div>${T[cur][1]()}</div><div class="stack">${UI.card({ label: 'Registers kept', body: w.registers.map((r) => `<div style="padding:5px 0;border-bottom:1px solid var(--line)"><div class="small"><b>${esc(r.title)}</b></div><div class="row tiny">${UI.rule(r.rule)} <span class="muted">updated ${UI.date(r.updatedOn, 'short')}</span></div></div>`).join('') })}
          ${R().revealed.length ? UI.callout('amber', `<b>Revealed this session:</b> ${R().revealed.map((p) => esc(UI.name(p))).join(', ')}. Logged under your name.`) : UI.callout('blue', 'ID numbers are masked by default. Revealing one is logged (POPIA).')}</div></div>`;
    },
  });
  Tally.action('reg:reveal', (pid) => { UI.confirm({ title: 'Reveal the ID number?', body: `<p>${esc(UI.name(pid))}'s ID number will be shown and the viewing logged under ${esc(UI.name(Tally.personId()))}. Reveal only for a lawful purpose (a CSOS application, a clearance, SARS).</p>`, confirm: 'Reveal and log', onConfirm: () => { R().revealed.push(pid); R().log.unshift({ at: `${today()}T${new Date().toTimeString().slice(0, 5)}`, who: Tally.personId(), doc: 'REG-MEMBERS', what: `Revealed the ID number of ${UI.name(pid)}` }); Tally.refresh(); } }); });
  Tally.action('reg:update', (sec) => { const o = UI.ownership(sec); const p = UI.person(o.votesThrough) || {};
    UI.drawer.open({ kicker: `Section ${UI.secNo(sec)}`, title: 'Update the register', subtitle: esc(UI.ownerName(sec)), fields: [{ name: 'email', label: 'Service email', type: 'email', value: (p.serviceAddress || {}).value || '', hint: 'Email notices only with a written election (PMR 4(5))' }, { name: 'ev', label: 'Written election (signed)', type: 'file' }, { name: 'tenant', label: 'New tenant (if any)', placeholder: 'Name' }],
      submit: 'Update', onSubmit: (v) => { if (v.email && v.email !== (p.serviceAddress || {}).value) { if (!v.ev) { UI.toast('An email service address needs the signed written election.', 'amber'); return false; } p.serviceAddress = { kind: 'ELECTED_EMAIL', value: v.email, electedOn: today(), evidence: 'DOC-ELECT-' + sec.slice(-2), rule: 'PMR 4(5)' }; } UI.toast('Register updated; the change is logged.'); Tally.refresh(); } }); });
  Tally.action('reg:export', () => UI.toast('Registers exported as PDF and CSV, ID numbers masked (simulated).'));

})();

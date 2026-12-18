/* screens/governance.js — Governance › Meetings and Rules: S46 Meetings, S47 AGM builder, S48 Notice, S49 Proxies and attendance,
 * S50 Meeting room, S51 Minutes, S52 Resolution register, S53 Resolution, S54 Trustee meeting, S55 Rules library, S56 Rule change,
 * S57 Consents, S58 Conduct case, S59 Disputes, S60 Ask (rules assistant).
 * SAMPLE DATA. Reads WORLD.meetings, resolutions, actions, directions, rules, ruleAmendments, consents, conductCases, disputes,
 * rulesAnswers, documents, communications, sections, ownerships, people, bondholders, trusteeBoard. Everything done here changes
 * WORLD (or Tally.state.gov) in memory only; a reload resets it.
 *
 * Decisions taken (headless run, no questions asked):
 * - The world records AGM-2026 as QUORATE (0.4300 at 18:34) and NOT adjourned (WORLD.meta.decisions). The brief mentioned an
 *   adjournment to 25 June; the data wins. The meeting room shows the adjournment rule as the path not taken, and the AGM-2027
 *   rehearsal can really adjourn (to the same day next week, 24 Jun 2027 18:30) when quorum is short after 30 minutes.
 * - The walkable AGM journey (S61 → S47 → S48 → S49 → S50 → S51 → S52/S53) runs on AGM-2027 (Thu 17 Jun 2027) as a rehearsal
 *   held in Tally.state.gov: proxies lodged online are seeded (two of them break the rules on purpose), check-ins, votes and the
 *   minutes carry from screen to screen. Every one of S48–S51 can also show the real records of AGM-2026 and SGM-2026-01.
 * - Notice periods: 14 clear days for ordinary business; 30 days when a special or unanimous resolution, or a PMR 29(2)
 *   improvement, is tabled. Where PD 2025 reads "business days" Tally plans for the longer reading [CONFLICT] and shows both.
 *   South African public holidays 2026–2027 are built in. Computed: 30 business days before 17 Jun 2027 is Tue 4 May 2027, so
 *   the world's planned "notice by 14 May" only meets the calendar-day reading; the builder says so.
 * - IMP-2026-001 (backup power, R62,000) is tabled as a special resolution: PMR 29(2) needs one if any member asks for a meeting,
 *   and at an AGM the owners are already there. The unanimous resolution (email notices by default) is an optional agenda item.
 * - Vote thresholds: ordinary = more votes for than against, by value (PMR 20(1)); special = at least 75% of the votes present
 *   by value AND by number (as WORLD's SGM test); unanimous = every vote present for, with at least 80% of all value present.
 * - The stale standing resolution flagged by the law check is TM-2026-08/2 (small amounts "not separately pursued"): standing,
 *   no review date, and at odds with CP-2026's "every owner the same". TR-2026-02 is flagged as due for review within 90 days.
 * - Trustee meeting routes (TM-yyyy-mm) open S54 and AGM resolutions (AGM-yyyy-nn) open S53: two refRoutes are added in front
 *   of the shared ones (which would have sent them to S46). Also PRX-, ACT-, DIR-, RQ-, HEARING- and RA- drafts are routed.
 * - The rules assistant answers from canned answers (WORLD.rulesAnswers plus eight written here); unmatched questions get an
 *   honest "not sure, here is where to look" with the closest answer. Nothing is decided by the assistant.
 */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const enc = (s) => encodeURIComponent(String(s).toLowerCase());
  const PU = (ctx, dflt) => (ctx.params && ctx.params.length ? ctx.params.join('/') : (ctx.param || dflt || '')).toUpperCase();

  /* ---------- routes for records this file owns ---------- */
  UI.refRoutes.unshift(
    [/^TM-\d{4}-\d\d$/, (id) => `#/S54-trustee-meeting/${enc(id)}`],
    [/^AGM-\d{4}-\d\d$/, (id) => `#/S53-resolution/${enc(id)}`],
    [/^PRX-/, (id) => `#/S49-attendance/${id.indexOf('2027') > 0 ? 'agm-2027' : id === 'PRX-2026-04' ? 'sgm-2026-01' : 'agm-2026'}`],
    [/^ACT-/, () => '#/S52-resolutions/actions'],
    [/^DIR-/, () => '#/S53-resolution/agm-2026-10'],
    [/^RQ-/, () => '#/S60-ask'],
    [/^HEARING-/, () => '#/S58-conduct-case/cc-2026-002'],
  );

  /* ---------- dates: clear days, business days, SA public holidays ---------- */
  const HOL = new Set(['2026-01-01', '2026-03-21', '2026-04-03', '2026-04-06', '2026-04-27', '2026-05-01', '2026-06-16', '2026-08-10', '2026-09-24', '2026-12-16', '2026-12-25', '2026-12-26',
    '2027-01-01', '2027-03-22', '2027-03-26', '2027-03-29', '2027-04-27', '2027-05-01', '2027-06-16', '2027-08-09', '2027-09-24', '2027-12-16', '2027-12-25', '2027-12-27']);
  const iso = (d) => d.toISOString().slice(0, 10);
  const addDays = (s, n) => { const d = UI.parseDate(s); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
  const isBiz = (s) => { const wd = UI.parseDate(s).getUTCDay(); return wd !== 0 && wd !== 6 && !HOL.has(s); };
  const addBiz = (s, n) => { let d = s, k = 0; const step = n < 0 ? -1 : 1; while (k < Math.abs(n)) { d = addDays(d, step); if (isBiz(d)) k++; } return d; };
  /** the last day notice can go out: n clear days (exclude delivery day and meeting day) */
  const sendByClear = (meeting, n) => addDays(meeting, -(n + 1));
  const today = () => W().meta.today;
  const left = (s) => UI.daysBetween(today(), s);

  /* ---------- session state for the AGM-2027 rehearsal and the assistant ---------- */
  const PRX27 = () => [
    { id: 'PRX-2027-01', grantor: 'per-themba-nkosi', section: 'SEC-11', holder: 'per-danie-smit', lodgedAt: '2027-06-14T18:20', via: 'Portal (S75)', state: 'LODGED' },
    { id: 'PRX-2027-02', grantor: 'per-anand-reddy', section: 'SEC-22', holder: 'per-lerato-mokoena', lodgedAt: '2027-06-13T09:05', via: 'Portal (S75)', state: 'LODGED' },
    { id: 'PRX-2027-03', grantor: 'per-lindiwe-mabaso', section: 'SEC-13', holder: 'per-danie-smit', lodgedAt: '2027-06-15T07:44', via: 'Email (scanned Form C)', state: 'LODGED' },
    { id: 'PRX-2027-04', grantor: 'per-priya-govender', section: 'SEC-15', holder: 'per-danie-smit', lodgedAt: '2027-06-15T12:10', via: 'Portal (S75)', state: 'LODGED', problem: 'Danie Smit would hold a third proxy: one person may hold proxies for two members at most (STSMA s6(5)).' },
    { id: 'PRX-2027-05', grantor: 'per-sipho-mthembu', section: 'SEC-06', holder: 'per-kgomotso-ledwaba', lodgedAt: '2027-06-14T08:00', via: 'Email', state: 'LODGED', problem: 'The bookkeeper may be a "managing agent" under Regs reg 1 and may not hold a proxy (PMR 20(6)).' },
    { id: 'PRX-2027-06', grantor: 'per-henk-coetzee', section: 'SEC-17', holder: 'per-pieter-vanwyk', lodgedAt: '2027-06-16T21:30', via: 'Handed to the chair at the meeting', state: 'LODGED', late: true, note: 'Less than 48 hours before, but handed to the chair before the meeting: accepted (Form C, PMR 20(4) reading).' },
  ];
  const gs = () => {
    const s = Tally.state;
    if (!s.gov) s.gov = {
      agm: { tableImp: true, tableUnan: false, extra: [], packApprovedOn: null, notice: null, proxies: PRX27(), checkins: {}, clock: 0, opened: null, adjourned: null, cur: 0, votes: {}, results: {}, minutes: { draftedOn: null, signed: [], distributedOn: null, edits: '' } },
      asked: [], tmAgenda: null, tmAgendaSentOn: null,
    };
    return s.gov;
  };
  window.TallyGov = { gs, addDays, addBiz, isBiz, left };

  /* ---------- AGM-2027: dates, agenda (PMR 17(6) order), motions ---------- */
  const A27 = { id: 'AGM-2027', date: '2027-06-17', time: '18:30', yearEnd: '2027-02-28', deadline: '2027-06-30', place: 'Garden lapa and video (two-way, identifiable: PMR 17(10))' };
  const bizBefore = (meeting, n) => { let d = meeting, k = 0; while (k < n) { d = addDays(d, -1); if (isBiz(d)) k++; } return addDays(d, 0); };
  const noticePlan = () => {
    const a = gs().agm;
    const long = a.tableImp || a.tableUnan || a.extra.some((x) => x.kind !== 'ORDINARY');
    const n = long ? 30 : 14;
    const clear = sendByClear(A27.date, n);
    const biz = long ? addDays(bizBefore(A27.date, 30), -1) : null;
    return { long, n, clear, biz, sendBy: biz && biz < clear ? biz : clear, why: long ? (a.tableImp ? 'IMP-2026-001 is tabled as a special resolution (PMR 29(2))' : 'a special or unanimous resolution is tabled') : 'ordinary business only (PMR 15(1))' };
  };
  const motions27 = () => {
    const a = gs().agm;
    const m = [
      { id: 'M1', item: '(f)', title: 'Minutes of the AGM of 18 June 2026', text: 'That the minutes of the annual general meeting of 18 June 2026 be confirmed as a true record.', kind: 'ORDINARY', ref: 'DOC-MIN-AGM-2026' },
      { id: 'M2', item: '(j)(v)', title: 'Audited financial statements FY2026/27', text: 'That the audited annual financial statements for the year ended 28 February 2027 be received and considered.', kind: 'ORDINARY', ref: 'AUD-2026-27' },
      { id: 'M3', item: '(j)(ii)–(iii)', title: 'Replacement value, liability and fidelity cover', text: 'That the replacement value schedule from VAL-2027-01 be approved, public liability cover stay at R10 million and fidelity cover be raised to R350,000 (the minimum under CSOS Regs reg 15(3) is estimated at R319,980).', kind: 'ORDINARY', ref: 'FID-2027-28-EST' },
      { id: 'M4', item: '(j)(iv)', title: 'Budgets FY2027/28', text: 'That the admin fund budget (R522,000 expenditure; R518,400 by levy) and the reserve fund budget for FY2027/28 be approved.', kind: 'ORDINARY', ref: 'BUD-2027-28-ADMIN-DRAFT' },
      { id: 'M5', item: 'PMR 22(3)', title: 'Maintenance, repair and replacement plan 2027–2037', text: 'That the updated MRRP, including the boundary wall rebuild, and the implementation report for FY2026/27 be approved.', kind: 'ORDINARY', ref: 'MRRP-2027-DRAFT' },
      { id: 'M6', item: '(j)(vi)', title: 'Auditor', text: 'That Jacaranda Audit Inc. be reappointed as auditor for FY2027/28.', kind: 'ORDINARY' },
      { id: 'M7', item: '(j)(vii)', title: 'Number of trustees', text: 'That the number of trustees be three.', kind: 'ORDINARY' },
      { id: 'M8', item: '(j)(viii)', title: 'Election of trustees', text: 'That the nominees with written consent lodged 48 hours before the meeting be elected as trustees.', kind: 'ORDINARY' },
    ];
    if (a.tableImp) m.push({ id: 'M9', item: '(l)', title: 'Backup power for the gate, intercom and common lights', text: 'That the body corporate install solar panels and a battery on the block D roof for the gate, intercom and common lights (IMP-2026-001, estimated R62,000), funded as a new MRRP item, on two quotes and SSEG registration.', kind: 'SPECIAL', ref: 'IMP-2026-001' });
    if (a.tableUnan) m.push({ id: 'M10', item: '(k)', title: 'Management rule: notices by email by default', text: 'That the management rules be amended so that notices go by email to every member who has given an email address, unless the member asks in writing for post or hand delivery.', kind: 'UNANIMOUS' });
    a.extra.forEach((x, i) => m.push({ id: 'MX' + (i + 1), item: '(l)', title: x.title, text: x.text, kind: x.kind }));
    m.push({ id: 'M11', item: '(m)', title: 'Directions to the trustees', text: 'That the direction DIR-2026-01 (no unbudgeted admin spending above R50,000 without first reporting to the owners; reserve spending only on MRRP items) continue for FY2027/28.', kind: 'ORDINARY', ref: 'DIR-2026-01' });
    return m;
  };
  const agenda27 = () => {
    const a = gs().agm;
    const noticed = a.notice && a.notice.sentOn;
    const rows = [
      ['(a)', 'Proxies and voting', 'PMR 17(6)(a)', 'READY', 'Form C proxies checked in S49', null, 'S49-attendance/agm-2027'],
      ['(b)', 'Quorum', 'PMR 17(6)(b); PMR 19', 'READY', 'Counted live by value in the meeting room', null, 'S50-meeting-room/agm-2027'],
      ['(c)', 'Chair', 'PMR 17(6)(c)', 'READY', 'Lerato Mokoena (chair of the trustees)', null, null],
      ['(d)', 'Proof of notice', 'PMR 17(6)(d)', noticed ? 'READY' : 'WAIT', noticed ? `Sent ${UI.date(a.notice.sentOn, 'short')} to ${a.notice.count} recipients` : 'Comes from the notice (S48)', null, 'S48-notice/agm-2027'],
      ['(e)', 'Agenda', 'PMR 17(6)(e)', 'READY', 'This list', null, null],
      ['(f)', 'Minutes of the AGM of 18 June 2026', 'PMR 17(6)(f)', 'READY', 'Signed, distributed 24 Jun 2026', 'DOC-MIN-AGM-2026', null],
      ['(g)', 'Unfinished business: conduct rule 15 at CSOS', 'PMR 17(6)(g)', 'READY', 'Report on RA-2026-01 (certificate awaited)', 'RA-2026-01', 'S56-rule-change/ra-2026-01'],
      ['(h)', 'Requisitioned business', 'PMR 17(6)(h)', 'READY', 'None received. Owners with 25% of quotas may requisition items', null, null],
      ['(j)(i)', 'Trustees\' report', 'PMR 17(6)(j)(i); PMR 26(1)(f)', 'DRAFT', 'Lerato drafts in April, with claims, arrears and the year', null, null],
      ['(j)(ii)', 'Insurance replacement value schedule', 'PMR 17(6)(j)(ii); PMR 23(3)', 'WAIT', 'Valuation VAL-2027-01 reports by 12 Mar 2027', 'VAL-2027-01', 'S43-insurance'],
      ['(j)(iii)', 'Public liability and fidelity cover', 'PMR 23(6)-(7); CSOS Regs reg 15', 'AT_RISK', 'Fidelity minimum R319,980 is above the R250,000 cover', 'FID-2027-28-EST', 'S43-insurance'],
      ['(j)(iv)', 'Admin and reserve budgets FY2027/28', 'PMR 17(6)(j)(iv); PMR 26(1)(e)', 'DRAFT', 'Draft R522,000 (+7.9%); reserve test RT-2027-28-DRAFT', 'BUD-2027-28-ADMIN-DRAFT', 'S31-budget'],
      ['(j)(v)', 'Audited financial statements FY2026/27', 'PMR 17(6)(j)(v); PMR 26(5)', 'WAIT', 'Books to the auditor by 31 Mar; signed by 30 Jun', 'AUD-2026-27', 'S63-audit-pack'],
      ['(j)(vi)', 'Auditor', 'PMR 17(6)(j)(vi)', 'READY', 'Jacaranda Audit Inc. willing to stand', null, null],
      ['(j)(vii)', 'Number of trustees', 'PMR 17(6)(j)(vii)', 'READY', 'Three (AGM-2026-08)', 'AGM-2026-08', null],
      ['(j)(viii)', 'Election of trustees', 'PMR 7; PMR 17(6)(j)(viii)', 'READY', 'All three terms end at this AGM; nominations in writing with consent, 48 hours before', null, null],
      ['PMR 22', 'Maintenance plan and implementation report', 'PMR 22(3)-(4)', 'DRAFT', 'Walk-round 19 Dec; boundary wall added', 'MRRP-2027-DRAFT', 'S33-plan'],
      ['(k)', 'Rule amendments report', 'PMR 17(6)(k)', 'READY', 'RA-2026-01 passed 22 Oct 2026; lodged; referral answered', 'RA-2026-01', 'S56-rule-change/ra-2026-01'],
    ];
    if (a.tableImp) rows.push(['(l)', 'Backup power on the block D roof (special resolution)', 'PMR 29(2); STSMA s1', 'DRAFT', 'Needs two quotes and a single-line drawing in the notice', 'IMP-2026-001', 'S42-improvement/imp-2026-001']);
    if (a.tableUnan) rows.push(['(k)', 'Management rule: email notices by default (unanimous)', 'STSMA s10(2)(a)', 'DRAFT', 'Exact wording must go with the notice', null, 'S56-rule-change']);
    a.extra.forEach((x) => rows.push(['(l)', `${esc(x.title)} (${x.kind.toLowerCase()})`, x.kind === 'ORDINARY' ? 'PMR 17(6)(l)' : 'STSMA s1', 'DRAFT', 'Added in the builder', null, null]));
    rows.push(['(m)', 'Directions to the trustees', 'PMR 17(6)(m); STSMA s4(c)', 'READY', 'Continue DIR-2026-01', 'DIR-2026-01', null], ['(n)', 'Close', '', 'READY', '', null, null]);
    return rows.map(([code, title, rule, state, note, ref, go]) => ({ code, title, rule, state, note, ref, go }));
  };

  /* ---------- shared bits ---------- */
  const JSTEPS = [['S61-year', 'The year'], ['S47-agm-builder/agm-2027', 'Build'], ['S48-notice/agm-2027', 'Notice'], ['S49-attendance/agm-2027', 'Proxies'], ['S50-meeting-room/agm-2027', 'Meeting'], ['S51-minutes/agm-2027', 'Minutes'], ['S52-resolutions', 'Register']];
  /** the AGM journey bar with a Next button */
  const journey = (at, nextLabel, nextGo) => `<div class="card mb-2"><div class="card-body row between" style="padding:10px 14px"><div class="row" style="gap:6px"><span class="kicker" style="margin:0 4px 0 0">AGM journey</span>${JSTEPS.map(([r, l], i) => `<a href="#/${r}" class="chip${r.startsWith(at) ? ' ref' : ''}" style="font-size:11.5px;padding:1px 6px;${r.startsWith(at) ? 'font-weight:700' : ''}">${i + 1}. ${l}</a>`).join('')}</div>${nextGo ? UI.button({ label: `Next: ${nextLabel} →`, kind: 'primary', go: nextGo }) : ''}</div></div>`;
  const nextBtn = (label, go) => `<div class="row between mt-3"><span class="muted small">Journey 3 continues</span>${UI.button({ label: `Next: ${label} →`, kind: 'primary', size: 'big', go })}</div>`;
  const big = (v, sub, tone) => `<div class="bignum xl ${tone || ''}" style="font-family:var(--font-display)">${v}</div>${sub ? `<div class="muted small">${sub}</div>` : ''}`;
  const meetingCrumbs = (label) => ['Governance', { label: 'Meetings', go: '#/S46-meetings' }].concat(label ? [label] : []);
  const rulesCrumbs = (label) => ['Governance', { label: 'Rules', go: '#/S55-rules' }].concat(label ? [label] : []);
  const KIND = { ORDINARY: ['grey', 'Ordinary'], SPECIAL: ['violet', 'Special'], UNANIMOUS: ['red', 'Unanimous'], ORDINARY_TRUSTEE: ['grey', 'Trustee meeting'], WRITTEN_TRUSTEE: ['blue', 'Written (all trustees)'], ROUND_ROBIN: ['amber', 'Round robin'], DIRECTION: ['green', 'Direction'] };
  const kindBadge = (k) => UI.badge((KIND[k] || ['grey', k])[1], (KIND[k] || ['grey'])[0]);
  const stateBadge = (s) => ({ IN_FORCE: UI.badge('IN_FORCE'), SPENT: UI.badge('Spent (done)', 'grey'), SUPERSEDED: UI.badge('SUPERSEDED'), OPEN: UI.badge('Open for signature', 'amber'), PASSED_AWAITING_CSOS: UI.badge('Passed, awaiting CSOS', 'violet'), REVOKED: UI.badge('Revoked', 'red') }[s] || UI.badge(s));
  const sectionVoter = (sec) => { const o = UI.ownership(sec); return o ? o.votesThrough || o.owners[0] : null; };
  const pq = (sec) => (UI.section(sec) || {}).voteValue || 0;
  const fmtPQ = (x) => Number(x).toFixed(4);
  Object.assign(window.TallyGov, { A27, noticePlan, motions27, agenda27, journey, nextBtn, big, kindBadge, stateBadge });

  /* ---------- S46 Meetings ---------- */
  const meetingGo = (m) => (m.kind === 'TRUSTEE' ? `#/S54-trustee-meeting/${enc(m.id)}` : m.kind === 'HEARING' ? '#/S58-conduct-case/cc-2026-002' : m.id === 'AGM-2027' ? '#/S47-agm-builder/agm-2027' : `#/S51-minutes/${enc(m.id)}`);
  const MK = { AGM: ['green', 'AGM'], SGM: ['violet', 'SGM'], TRUSTEE: ['blue', 'Trustees'], HEARING: ['amber', 'Hearing'] };
  Tally.screen({
    id: 'S46-meetings', title: 'Meetings',
    journeys: ['J3 The AGM (the year\'s meetings at a glance)', 'J1, J2, J4 (decisions taken at trustee meetings)'],
    concepts: ['Meeting (PLANNED → NOTICED → HELD → MINUTES_DISTRIBUTED)', 'Quorum', 'Minutes (7 days)', 'Round robin'],
    persona: 'Lerato Mokoena, chair: plans and calls the meetings; every trustee sees what was decided and what is waiting.',
    rules: ['PMR 17(1) AGM within 4 months', 'PMR 11(1) trustee notice 7 days', 'PMR 9(e) minutes in 7 days', 'PMR 15(1)'],
    reads: ['meetings', 'resolutions', 'actions'],
    notes: 'Upcoming first: the January trustee meeting (agenda already assembled from what is due) and the 2027 AGM with its countdown to 30 June. Below, every meeting of the year with how many decisions it took and whether the minutes went out in 7 days. "Plan a meeting" computes the notice date from the kind of business. Click a row for the meeting.',
    render(ctx) {
      const w = W();
      const ms = w.meetings.slice().sort((a, b) => b.date.localeCompare(a.date));
      const up = ms.filter((m) => m.date >= today()).reverse();
      const past = ms.filter((m) => m.date < today());
      const sel = PU(ctx) ? w.meetings.find((m) => m.id === PU(ctx)) : null;
      const late = past.filter((m) => m.minutes && m.minutes.distributedOn && UI.daysBetween(m.date, m.minutes.distributedOn) > 7);
      const rr = w.resolutions.filter((r) => r.state === 'OPEN');
      const openActs = w.actions.filter((a) => a.state !== 'DONE');
      const plan = noticePlan();
      return UI.pageHeader({ crumbs: meetingCrumbs(), kicker: 'S46 · meetings', title: 'Meetings and what they decided',
        subtitle: `${past.length} meetings held in FY2026/27 so far, every one quorate and minuted. Next: ${UI.date(up[0].date, 'long')}.`,
        actions: [{ label: 'Plan a meeting…', kind: 'primary', action: 'gov:plan' }, { label: 'AGM builder', go: '#/S47-agm-builder/agm-2027' }, { label: 'Resolution register', go: '#/S52-resolutions' }] }) +
        (sel ? UI.callout('blue', `<b>${esc(sel.title)}</b> · ${UI.date(sel.date, 'long')} ${sel.time || ''} · ${esc(sel.place || '')}. ${sel.quorum && sel.quorum.presentValue ? `Quorum ${fmtPQ(sel.quorum.presentValue)} of value, ${sel.quorum.presentPersons} persons.` : ''} ${(sel.resolutions || []).length} resolutions. ${UI.button({ label: 'Open the meeting', size: 'small', go: meetingGo(sel) })}`) : '') +
        UI.stats([
          { label: 'Days to the AGM deadline', value: String(left(A27.deadline)), size: 'xl', dark: true, sub: `30 Jun 2027 (four months after 28 Feb; PMR 17(1)). Planned ${UI.date(A27.date, 'short')}.`, go: '#/S47-agm-builder/agm-2027' },
          { label: 'Notice must go by', value: UI.date(plan.sendBy, 'short'), tone: 'amber', sub: `${plan.n} days: ${esc(plan.why)}`, go: '#/S48-notice/agm-2027' },
          { label: 'Round robin open', value: String(rr.length), tone: rr.length ? 'amber' : 'green', sub: rr.map((r) => `${r.id}: ${r.signatures.filter((s) => s.on).length} of ${r.signatures.length} signed, closes ${UI.date(r.closesOn, 'short')}`).join('; ') || 'none', go: rr[0] ? `#/S53-resolution/${enc(rr[0].id)}` : null },
          { label: 'Actions open', value: String(openActs.length), sub: `${openActs.filter((a) => a.due < today()).length} overdue · minutes late this year: ${late.length}`, go: '#/S52-resolutions/actions' },
        ]) +
        UI.sectionLabel('Coming up') + `<div class="grid-${Math.min(up.length, 3)}">${up.map((m) => UI.card({ label: `${(MK[m.kind] || ['', m.kind])[1]} · ${UI.rel(m.date)}`, title: esc(m.title), go: meetingGo(m), right: UI.badge(m.state === 'PLANNED' ? 'PLANNED' : m.state),
          body: `<div class="bignum">${UI.date(m.date, 'dm')}</div><div class="muted small">${UI.date(m.date)} · ${esc(m.time || '')} · ${esc(m.place || '')}</div>` +
            (m.kind === 'TRUSTEE' ? `<div class="small mt-1">${(m.draftAgenda || []).length} agenda items assembled from what is due. Agenda to the trustees by ${UI.date(m.noticeDueBy || addDays(m.date, -7), 'short')} (PMR 11(1)).</div>` : `<div class="small mt-1">PMR 17(6) agenda in the builder; notice by ${UI.date(plan.sendBy, 'short')}.</div>`) }).replace('class="card clickable"', 'class="card clickable"')).join('')}</div>` +
        UI.sectionLabel('Held this year', 'click a row for the agenda, votes and minutes') +
        UI.table({ columns: [
          { label: 'Date', render: (m) => `<span class="nowrap">${UI.date(m.date)}</span>` },
          { label: 'Kind', render: (m) => UI.badge((MK[m.kind] || ['grey', m.kind])[1], (MK[m.kind] || ['grey'])[0]) },
          { label: 'Meeting', render: (m) => `<b>${esc(m.title)}</b><div class="tiny muted">${esc(m.id)}${m.note ? ' · ' + esc(m.note).slice(0, 110) + (m.note.length > 110 ? '…' : '') : ''}</div>` },
          { label: 'Quorum', render: (m) => (m.quorum ? (m.quorum.presentValue ? `${fmtPQ(m.quorum.presentValue)} · ${m.quorum.presentPersons} p` : `${m.quorum.present} of 3`) : m.present ? `${m.present.length} trustees` : '—') },
          { label: 'Decisions', num: true, render: (m) => (m.resolutions || []).length || (m.outcome ? 1 : 0) },
          { label: 'Minutes', render: (m) => (m.minutes && m.minutes.distributedOn ? `${UI.badge(UI.daysBetween(m.date, m.minutes.distributedOn) <= 7 ? 'Sent in ' + UI.daysBetween(m.date, m.minutes.distributedOn) + ' days' : 'Late', UI.daysBetween(m.date, m.minutes.distributedOn) <= 7 ? 'green' : 'red')}` : m.outcome ? `${UI.ref(m.outcome)}` : '—') },
        ], rows: past, rowGo: meetingGo });
    },
  });
  Tally.action('gov:plan', () => {
    UI.drawer.open({ kicker: 'Meetings', title: 'Plan a meeting', subtitle: 'Tally works out the notice period from the business on the agenda.',
      fields: [{ name: 'kind', label: 'Kind', type: 'select', options: [['TRUSTEE', 'Trustee meeting (7 days\' notice, PMR 11(1))'], ['SGM_ORD', 'Special general meeting, ordinary business (14 days)'], ['SGM_SPEC', 'Special general meeting with a special or unanimous resolution (30 days)'], ['URGENT', 'Urgent general meeting (7 days, with reasons)']] },
        { name: 'date', label: 'Date', type: 'date', value: '2027-02-25' }, { name: 'time', label: 'Time', value: '18:30' }, { name: 'place', label: 'Place', value: 'Garden lapa and video' }, { name: 'title', label: 'Purpose', placeholder: 'e.g. Interim levy increase and fidelity cover' }],
      after: '<div class="callout blue mt-2" id="plan-out"><span class="ic">i</span><div>Pick a kind and a date to see the last day to give notice.</div></div>',
      onOpen: (d) => { const f = d.querySelector('form'); const upd = () => { const v = UI.formValues(f); const n = { TRUSTEE: 7, SGM_ORD: 14, SGM_SPEC: 30, URGENT: 7 }[v.kind]; const by = v.date ? sendByClear(v.date, n) : null; d.querySelector('#plan-out div').innerHTML = by ? `<b>Notice by ${UI.date(by, 'long')}</b> (${n} clear days${v.kind === 'SGM_SPEC' ? `; the business-day reading needs ${UI.date(addDays(bizBefore(v.date, 30), -1))}` : ''}). ${by < today() ? '<span class="neg">That date has passed: pick a later meeting date.</span>' : `${UI.daysBetween(today(), by)} days from today.`}` : ''; }; f.addEventListener('input', upd); f.addEventListener('change', upd); upd(); },
      submit: 'Plan it', onSubmit: (v) => {
        const w = W(); const kind = v.kind === 'TRUSTEE' ? 'TRUSTEE' : 'SGM';
        const id = kind === 'TRUSTEE' ? `TM-${v.date.slice(0, 7)}` : `SGM-${v.date.slice(0, 4)}-0${w.meetings.filter((m) => m.kind === 'SGM').length + 1}`;
        if (w.meetings.some((m) => m.id === id)) { UI.toast(`${id} is already planned.`, 'amber'); return false; }
        w.meetings.push({ id, kind, title: v.title || (kind === 'TRUSTEE' ? `Trustee meeting ${v.date.slice(0, 7)}` : 'Special general meeting'), date: v.date, time: v.time, place: v.place, state: 'PLANNED', draftAgenda: [] });
        UI.toast(`${id} planned for ${UI.date(v.date)}. A task to send notice is on Today.`); Tally.refresh();
      } });
  });

  /* ---------- S47 AGM builder ---------- */
  const ST = { READY: ['green', 'Ready'], DRAFT: ['blue', 'Draft'], WAIT: ['grey', 'Waiting'], AT_RISK: ['red', 'Needs a decision'] };
  Tally.screen({
    id: 'S47-agm-builder', title: 'AGM builder', defaultParam: 'agm-2027',
    journeys: ['J3 The AGM, step 3: the builder assembles the PMR 17(6) agenda, documents and motions'],
    concepts: ['Meeting (AGM)', 'AgendaItem (PMR 17(6) order)', 'Motion (ordinary | special | unanimous)', 'AnnualCycle'],
    persona: 'Lerato Mokoena, chair, with Pieter (budgets, AFS) and Anele (MRRP, valuation) feeding their items.',
    rules: ['PMR 17(1)', 'PMR 17(6)', 'PMR 22(3)-(4)', 'PMR 29(2)', 'PMR 15(1)', 'STSMA s6(2)'],
    reads: ['meetings["AGM-2027"]', 'budgets (draft)', 'maintenancePlans', 'valuations', 'fidelityChecks', 'improvements', 'ruleAmendments', 'audits'],
    notes: 'The countdown runs from year-end (28 Feb 2027) to the four-month deadline. Every agenda item is in PMR 17(6) order with its document, owner and state; items waiting on the valuation, the AFS or the budget say so. Toggle the special resolution (IMP-2026-001) or the unanimous rule change and watch the notice period jump from 14 to 30 days. "Add an item" puts new business on; "Approve the pack" freezes it for the notice. Next: the notice.',
    render(ctx) {
      const a = gs().agm; const ag = agenda27(); const mo = motions27(); const plan = noticePlan();
      const counts = Object.keys(ST).map((k) => [k, ag.filter((i) => i.state === k).length]);
      const months = ['2026-12', '2027-01', '2027-02', '2027-03', '2027-04', '2027-05', '2027-06'];
      const milestones = { '2026-12': 'MRRP walk-round · valuation commissioned', '2027-01': 'Draft budgets · reserve test', '2027-02': 'Year-end 28 Feb', '2027-03': 'Books to auditor · valuation report', '2027-04': 'Trustees\' report · plan report', '2027-05': `Notice by ${UI.date(plan.sendBy, 'short')}`, '2027-06': 'AFS signed · AGM 17 Jun · deadline 30 Jun' };
      return journey('S47', 'send the notice', '#/S48-notice/agm-2027') +
        UI.pageHeader({ crumbs: meetingCrumbs('AGM builder'), kicker: 'S47 · AGM-2027 · PMR 17(6)', title: 'The 2027 AGM, assembled in the order the law asks',
          subtitle: `${UI.date(A27.date, 'long')} at ${A27.time}, ${esc(A27.place)}. ${a.packApprovedOn ? `Pack approved ${UI.date(a.packApprovedOn, 'short')}.` : 'Pack not yet approved.'}`,
          status: `${UI.badge(a.packApprovedOn ? 'Pack approved' : 'Building', a.packApprovedOn ? 'green' : 'amber')} ${UI.ref('AGM-2027')} ${UI.ref('OBL-2027-08', 'OBL-2027-08 hold the AGM')}`,
          actions: [{ label: 'Approve the pack…', kind: 'primary', action: 'agm:approve' }, { label: 'Add an item…', action: 'agm:add' }, { label: 'Notice', go: '#/S48-notice/agm-2027' }] }) +
        UI.stats([
          { label: 'Days to the deadline', value: String(left(A27.deadline)), size: 'xl', dark: true, sub: `30 Jun 2027 · four months after year-end (PMR 17(1))` },
          { label: 'Notice period', value: `${plan.n} days`, tone: plan.long ? 'amber' : '', sub: esc(plan.why) },
          { label: 'Send notice by', value: UI.date(plan.sendBy, 'short'), sub: plan.biz ? `30 clear days: ${UI.date(plan.clear, 'short')} · 30 business days: ${UI.date(plan.biz, 'short')} (Tally uses the earlier) [CONFLICT]` : '14 clear days before 17 Jun' },
          { label: 'Agenda items ready', value: `${counts[0][1]} / ${ag.length}`, tone: counts[3][1] ? 'red' : '', sub: counts.slice(1).map(([k, n]) => `${n} ${ST[k][1].toLowerCase()}`).join(' · ') },
        ]) +
        UI.sectionLabel('Countdown from year-end', 'what has to be ready, month by month') +
        `<div class="strip">${months.map((m) => `<div class="cell" style="min-width:0;padding:10px 12px;${m === '2026-12' ? 'background:rgba(243,200,90,.18)' : ''}"><div class="k">${UI.date(m + '-01', 'mon')}</div><div class="s" style="color:#e5f1ea">${milestones[m]}</div></div>`).join('')}</div>` +
        (plan.biz && plan.biz < '2027-05-14' ? UI.callout('amber', `<b>The planned notice date of 14 May is too late for the business-day reading.</b> With a special resolution on the agenda, 30 business days before 17 June (Youth Day on the 16th excluded) means sending by ${UI.date(plan.biz, 'long')}. Tally plans for the longer reading; drop the special resolution and 14 days will do (${UI.date(sendByClear(A27.date, 14), 'short')}).`) : '') +
        `<div class="mt-3">${UI.sectionLabel('Order of business', 'PMR 17(6) · click an item for its screen')}` +
        UI.table({ columns: [
          { label: '', render: (i) => `<span class="mono small nowrap">${esc(i.code)}</span>`, width: '80px' },
          { label: 'Item', render: (i) => `<b>${i.title}</b><div class="tiny muted">${esc(i.note)}</div>` },
          { label: 'Document', render: (i) => (i.ref ? (i.ref.startsWith('DOC-') ? UI.docChip(i.ref, 'Minutes 2026') : UI.ref(i.ref)) : '') },
          { label: 'Rule', render: (i) => (i.rule ? `<span class="tiny muted mono nowrap">${esc(i.rule.split(';')[0])}</span>` : '') },
          { label: 'State', render: (i) => UI.badge(ST[i.state][1], ST[i.state][0]) },
        ], rows: ag, rowGo: (i) => (i.go ? '#/' + i.go : null), rowClass: (i) => (i.state === 'AT_RISK' ? 'hl-red' : '') }) +
        `</div><div class="grid-3 mt-3" style="align-items:start">${UI.card({ label: 'What is tabled', title: 'Resolutions that change the notice',
          body: UI.checklist([
            { done: a.tableImp, label: 'IMP-2026-001 backup power (special resolution)', note: 'R62,000 estimate · PMR 29(2): 30 days\' written notice with cost, funding and drawings', action: { label: a.tableImp ? 'Take off' : 'Table it', action: 'agm:toggle', arg: 'tableImp' } },
            { done: a.tableUnan, label: 'Management rule: email notices by default (unanimous)', note: 'STSMA s10(2)(a): unanimous, 30 days with the exact wording, then Form B', action: { label: a.tableUnan ? 'Take off' : 'Table it', action: 'agm:toggle', arg: 'tableUnan' } },
          ]) + `<div class="small muted mt-1">Ordinary business alone needs 14 days (PMR 15(1)).</div>` }) +
          UI.card({ label: 'Motions', title: `${mo.length} motions for the meeting room`, body: mo.map((m) => `<div class="row between" style="padding:5px 0;border-bottom:1px solid var(--line)"><div style="min-width:0;flex:1"><span class="mono tiny muted">${m.id}</span> ${esc(m.title)}</div>${kindBadge(m.kind)}<button type="button" class="btn small ghost" data-action="agm:motion" data-arg="${m.id}">Edit</button></div>`).join('') }) +
          UI.card({ label: 'Pack', title: 'Documents that go with the notice', body: UI.checklist([
            { done: true, label: 'Agenda (this list) and Form C proxy form' }, { done: true, label: 'Minutes of AGM 2026', note: 'DOC-MIN-AGM-2026' },
            { state: 'warn', label: 'Audited AFS FY2026/27', note: 'Expected late May; can follow before the meeting' }, { state: 'warn', label: 'Budgets and reserve test', note: 'Drafts in January (S31)' },
            { state: 'warn', label: 'MRRP and implementation report', note: 'Draft (S33)' }, { state: 'warn', label: 'Replacement value schedule', note: 'After 12 Mar (S43)' },
            { done: false, label: 'Nomination form', note: 'In writing with the nominee\'s consent, 48 hours before (PMR 7(2))' },
          ]) })}</div></div>` +
        nextBtn('generate the notice with the right period', '#/S48-notice/agm-2027');
    },
  });
  Tally.action('agm:toggle', (k) => { const a = gs().agm; a[k] = !a[k]; const p = noticePlan(); UI.toast(`${a[k] ? 'Tabled' : 'Taken off'}. Notice period now ${p.n} days; send by ${UI.date(p.sendBy)}.`, a[k] ? 'amber' : 'green'); Tally.refresh(); });
  Tally.action('agm:motion', (id) => {
    const m = motions27().find((x) => x.id === id);
    UI.drawer.open({ kicker: `AGM-2027 · ${id}`, title: 'Motion text', subtitle: `${esc(m.title)} · ${(KIND[m.kind] || [])[1]} resolution`, fields: [{ name: 'text', label: 'Exact wording (goes in the notice)', type: 'textarea', value: m.text }],
      after: m.kind !== 'ORDINARY' ? UI.callout('amber', 'Special and unanimous resolutions must be noticed with the exact wording. Changing the wording after the notice means a new notice.') : '',
      submit: 'Save wording', onSubmit: () => { UI.toast(`${id} wording saved (in memory).`); } });
  });
  Tally.action('agm:add', () => {
    UI.drawer.open({ kicker: 'AGM-2027', title: 'Add an agenda item', fields: [{ name: 'title', label: 'Item', placeholder: 'e.g. Paint the exterior in 2028' }, { name: 'kind', label: 'Resolution needed', type: 'radio', options: [['ORDINARY', 'Ordinary (14 days)'], ['SPECIAL', 'Special (30 days, exact wording)'], ['UNANIMOUS', 'Unanimous (30 days, exact wording)']] }, { name: 'text', label: 'Motion', type: 'textarea' }, { name: 'from', label: 'Raised by', type: 'select', options: [['TRUSTEES', 'The trustees'], ['OWNER', 'An owner (new business)'], ['REQ', 'Owners\' requisition (25% of quotas)']] }],
      submit: 'Add to the agenda', onSubmit: (v) => { if (!v.title) { UI.toast('Name the item.', 'amber'); return false; } gs().agm.extra.push({ title: v.title, kind: v.kind, text: v.text || v.title }); gs().agm.packApprovedOn = null; UI.toast(`Added under (l). Notice period ${noticePlan().n} days.`); Tally.refresh(); } });
  });
  Tally.action('agm:approve', () => {
    const ag = agenda27(); const open = ag.filter((i) => i.state !== 'READY');
    UI.confirm({ title: 'Approve the AGM pack?', body: `<p>${ag.length} items, ${motions27().length} motions, notice ${noticePlan().n} days.</p>` + (open.length ? UI.callout('amber', `<b>${open.length} items are not ready yet:</b> ${open.map((i) => esc(i.code + ' ' + i.title.replace(/<[^>]+>/g, ''))).join('; ')}. You can approve the agenda now and send the documents when they exist, as long as they reach owners before the meeting.`) : UI.callout('green', 'Everything is ready.')),
      confirm: 'Approve', onConfirm: () => { gs().agm.packApprovedOn = today(); UI.toast('Pack approved. Next: the notice.'); Tally.go('#/S48-notice/agm-2027'); } });
  });

  /* ---------- meeting picker shared by S48–S51 ---------- */
  const MEETING_OPTS = [['agm-2027', 'AGM 2027 (rehearsal)'], ['agm-2026', 'AGM 18 Jun 2026'], ['sgm-2026-01', 'SGM 22 Oct 2026']];
  const pickMeeting = (screen, cur, opts) => `<div class="row mb-2">${UI.seg((opts || MEETING_OPTS).map(([id, l]) => ({ label: l, go: `#/${screen}/${id}`, active: id === cur })))}</div>`;
  const curMeeting = (ctx, opts) => { const p = String(ctx.param || 'agm-2027').toLowerCase(); return (opts || MEETING_OPTS).some(([id]) => id === p) ? p : 'agm-2027'; };
  const recipients27 = (special) => {
    const w = W();
    const mem = w.ownerships.map((o) => { const v = o.votesThrough || o.owners[0]; const p = UI.person(v) || {}; const sa = p.serviceAddress || {}; const email = sa.kind === 'ELECTED_EMAIL';
      return { who: v, section: o.section, kind: 'Member', method: email ? 'Email (elected in writing)' : special ? 'By hand at the section' : 'By hand at the section', address: email ? sa.value : `Section ${UI.secNo(o.section)}`, evidence: sa.evidence || null }; });
    const bh = w.bondholders.filter((b) => b.getsMeetingNotices).map((b) => ({ who: b.name, section: b.section, kind: 'Bondholder', method: special ? 'Registered post' : 'Email to the notices address', address: 'Notices address on file', evidence: null }));
    return mem.concat(bh);
  };

  /* ---------- S48 Notice ---------- */
  Tally.screen({
    id: 'S48-notice', title: 'Notice', defaultParam: 'agm-2027',
    journeys: ['J3 The AGM, step 3: notice with the right period to every member, bondholder (and agent, if any)'],
    concepts: ['Notice (period computed from the business)', 'Delivery (method per person, proof)', 'ServiceAddress (PMR 4)'],
    persona: 'Lerato Mokoena, chair, sends; Tally works out the period, the method per person and keeps the proof.',
    rules: ['PMR 15(1) 14 days', 'STSMA s6(2) 30 days for special/unanimous', 'STSMA s6(3)-(4) method', 'PMR 4(5) elected email', 'PMR 7(2) nominations', 'PD 2025 cl 4.14 [CONFLICT]'],
    reads: ['ownerships', 'people.serviceAddress', 'bondholders', 'meetings[].notice', 'communications'],
    notes: 'For AGM 2027 the period comes from the builder: with the special resolution tabled it is 30 days, and Tally plans for the business-day reading. Each member gets the notice by the method they may lawfully get it: email only where they elected email in writing (PMR 4(5)); otherwise by hand, and registered post to bondholders for special business. "Schedule the notice" fixes the send date; delivery proof fills in per recipient. Switch to AGM 2026 or the SGM to see the real notices and their proof.',
    render(ctx) {
      const m = curMeeting(ctx);
      if (m !== 'agm-2027') {
        const mt = W().meetings.find((x) => x.id === m.toUpperCase()); const n = mt.notice;
        const days = UI.daysBetween(n.sentOn, mt.date);
        return journey('S48', 'proxies and attendance', `#/S49-attendance/${m}`) + pickMeeting('S48-notice', m) +
          UI.pageHeader({ crumbs: meetingCrumbs('Notice'), kicker: `S48 · ${mt.id}`, title: `Notice of the ${esc(mt.title.toLowerCase())}`, subtitle: `Sent ${UI.date(n.sentOn, 'long')} for ${UI.date(mt.date, 'long')}.`, status: `${UI.badge('SENT')} ${UI.ref(n.communication)} ${UI.docChip(n.document)}` }) +
          UI.stats([{ label: 'Notice given', value: `${days} days`, dark: true, sub: n.businessDays ? `${n.businessDays} business days` : 'calendar days' }, { label: 'Required', value: mt.kind === 'SGM' ? '30 days' : '14 days', sub: esc(n.required) }, { label: 'Recipients', value: String((n.recipients && (n.recipients.members + n.recipients.bondholders)) || 38), sub: n.methods ? Object.entries(n.methods).map(([k, v]) => `${v} ${k.replace(/([A-Z])/g, ' $1').toLowerCase()}`).join(' · ') : '' }, { label: 'Result', value: 'Valid', tone: 'green', sub: 'met both readings of the period' }]) +
          (n.note ? UI.callout('blue', esc(n.note)) : '') + (n.documents ? UI.sectionLabel('What went with it') + UI.checklist(n.documents.map((d) => ({ done: true, label: esc(d) }))) : '') +
          nextBtn('proxies and attendance', `#/S49-attendance/${m}`);
      }
      const a = gs().agm; const plan = noticePlan(); const rec = recipients27(plan.long); const sent = a.notice;
      const byMethod = rec.reduce((o, r) => { o[r.method] = (o[r.method] || 0) + 1; return o; }, {});
      const letter = `<div class="paper"><div class="sample-stamp">SAMPLE</div><div class="lh"><div><div class="bc">Body Corporate of Mopanie Gardens</div>SS 412/1998 · 27 Mopanie Avenue, Lynnwood, Pretoria</div><div class="right">${UI.date(sent ? sent.sentOn : plan.sendBy, 'long')}</div></div>
        <h3>Notice of the annual general meeting</h3><p>The annual general meeting of the Body Corporate of Mopanie Gardens will be held on <b>${UI.date(A27.date, 'long')} at ${A27.time}</b> at the garden lapa, with remote attendance by video (two-way and identifiable, PMR 17(10)).</p>
        <p>The agenda, in the order required by PMR 17(6), the minutes of the last AGM, the draft budgets, the maintenance plan and a proxy form (Form C) are attached. Proxies must be lodged 48 hours before the meeting or handed to the chair before it starts. Nominations for trustees must be in writing, with the nominee's consent, 48 hours before the meeting (PMR 7(2)).</p>
        ${motions27().filter((x) => x.kind !== 'ORDINARY').map((x) => `<p><b>${x.kind === 'SPECIAL' ? 'Special' : 'Unanimous'} resolution (${x.id}).</b> The exact wording proposed: <i>“${esc(x.text)}”</i></p>`).join('')}
        <p>Quorum: one-third of the votes in value and at least two persons (PMR 19(2)). If there is no quorum within 30 minutes the meeting stands adjourned to <b>${UI.date(addDays(A27.date, 7), 'long')}</b> at the same time and place, and those present will form the quorum.</p>
        <div class="sig"><div>Lerato Mokoena<br><span class="muted">Chair, for the trustees</span></div></div></div>`;
      return journey('S48', 'proxies and attendance', '#/S49-attendance/agm-2027') + pickMeeting('S48-notice', m) +
        UI.pageHeader({ crumbs: meetingCrumbs('Notice'), kicker: 'S48 · AGM-2027 notice', title: sent ? `Notice scheduled for ${UI.date(sent.sentOn, 'long')}` : `Send by ${UI.date(plan.sendBy, 'long')}`,
          subtitle: `${plan.n} days because ${esc(plan.why)}. ${rec.length} recipients: 24 members and ${rec.length - 24} bondholders; Mopanie has no managing agent.`,
          status: `${sent ? UI.badge('SCHEDULED') : UI.badge('DRAFT')} ${a.packApprovedOn ? UI.badge('Pack approved', 'green') : UI.badge('Pack not approved', 'amber')}`,
          actions: [sent ? { label: 'Record delivery proof…', kind: 'primary', action: 'agm:proof' } : { label: 'Schedule the notice…', kind: 'primary', action: 'agm:send' }, { label: '← Builder', go: '#/S47-agm-builder/agm-2027' }] }) +
        UI.stats([
          { label: 'Period', value: `${plan.n} days`, dark: true, sub: plan.long ? 'special resolution with exact wording' : 'ordinary business' },
          { label: 'Last day to send', value: UI.date(plan.sendBy, 'short'), tone: 'amber', sub: plan.biz ? `clear days ${UI.date(plan.clear, 'short')} · business days ${UI.date(plan.biz, 'short')}` : `${UI.daysBetween(today(), plan.sendBy)} days from today` },
          { label: 'Adjourned date if inquorate', value: UI.date(addDays(A27.date, 7), 'short'), sub: 'same time and place (PMR 19(4))' },
          { label: 'Delivered', value: sent ? `${sent.delivered || 0} / ${rec.length}` : '—', tone: sent && sent.delivered === rec.length ? 'green' : '', sub: sent ? 'proof kept per person' : 'not sent yet' },
        ]) +
        `<div class="split mt-3"><div>${UI.sectionLabel('The notice', 'generated from the builder')}${letter}</div><div class="stack">` +
        UI.card({ label: 'Methods', title: 'How each person may be served', body: Object.entries(byMethod).map(([k, v]) => `<div class="row between"><span>${esc(k)}</span><b>${v}</b></div>`).join('') + `<div class="small muted mt-1">${plan.long ? 'Special business: hand or registered post unless the member elected email in writing (STSMA s6(3)-(4)) [CONFLICT on email].' : 'Ordinary business: any method the member chose under PMR 4.'}</div>` }) +
        UI.card({ label: 'Recipients', title: `${rec.length} people and banks`, pad: false, body: UI.table({ dense: true, columns: [{ label: 'Sec', render: (r) => UI.secNo(r.section) }, { label: 'Who', render: (r) => `${esc(r.kind === 'Member' ? UI.name(r.who) : r.who)}<div class="tiny muted">${esc(r.kind)}</div>` }, { label: 'Method', render: (r) => `<span class="small">${esc(r.method)}</span>` }, { label: '', render: (r, i) => (sent ? (i < (sent.delivered || 0) ? UI.badge('Delivered', 'green') : UI.badge('Scheduled', 'blue')) : '') }], rows: rec }) }) +
        `</div></div>` + nextBtn('proxies and attendance', '#/S49-attendance/agm-2027');
    },
  });
  Tally.action('agm:send', () => {
    const plan = noticePlan(); const a = gs().agm; const rec = recipients27(plan.long);
    UI.drawer.open({ kicker: 'AGM-2027', title: 'Schedule the notice', subtitle: `${rec.length} recipients · ${plan.n} days`,
      fields: [{ name: 'on', label: 'Send on', type: 'date', value: plan.sendBy, hint: `Latest lawful date: ${UI.date(plan.sendBy)}` }, { name: 'ok', type: 'checkbox', text: 'The exact wording of every special and unanimous resolution is in the notice' }],
      after: a.packApprovedOn ? '' : UI.callout('amber', 'The pack is not approved yet. You can schedule now; Tally will not send until it is approved.'),
      submit: 'Schedule', onSubmit: (v) => {
        if (v.on > plan.sendBy) { UI.toast(`Too late: ${UI.date(v.on)} gives less than ${plan.n} days. Latest is ${UI.date(plan.sendBy)}.`, 'red'); return false; }
        if (plan.long && !v.ok) { UI.toast('Confirm the exact wording is included: without it the special resolution is invalid.', 'amber'); return false; }
        a.notice = { sentOn: v.on, count: rec.length, delivered: 0 }; UI.toast(`Notice scheduled for ${UI.date(v.on)} to ${rec.length} recipients.`); Tally.refresh();
      } });
  });
  Tally.action('agm:proof', () => { const a = gs().agm; a.notice.delivered = a.notice.count; UI.toast('Delivery proof recorded for every recipient (email receipts, signed hand-delivery list, registered post slips). Rehearsal.'); Tally.refresh(); });

  /* ---------- quorum for the AGM-2027 rehearsal ---------- */
  const QUORUM_V = 1 / 3;
  const quorum27 = () => {
    const a = gs().agm; const ci = a.checkins;
    const accepted = a.proxies.filter((p) => p.state === 'ACCEPTED');
    const holders = new Set(); let value = 0; const voters = [];
    W().sections.forEach((s) => {
      const mode = ci[s.id];
      if (mode === 'IN_PERSON' || mode === 'REMOTE') { value += s.voteValue; holders.add(sectionVoter(s.id)); voters.push({ section: s.id, by: sectionVoter(s.id), mode }); }
    });
    accepted.forEach((p) => { if (ci[p.section] === 'IN_PERSON' || ci[p.section] === 'REMOTE') return; if (!holders.has(p.holder)) return; /* a proxy counts only when its holder is in the room or on the video */ value += pq(p.section); voters.push({ section: p.section, by: p.holder, mode: 'PROXY' }); });
    const persons = holders.size;
    return { value: Math.round(value * 10000) / 10000, persons, voters, quorate: value >= QUORUM_V - 1e-9 && persons >= 2 };
  };
  const quorumWorld = (mt) => ({ value: mt.quorum.presentValue, persons: mt.quorum.presentPersons, quorate: mt.quorum.quorate, voters: mt.attendance.map((x) => ({ section: x.section, by: x.proxyHolder || x.person, mode: x.mode })) });
  const quorumCard = (q) => `<div class="card"><div class="card-body"><div class="kicker">Quorum, live by value</div><div class="row between"><div>${big(fmtPQ(q.value), `of 1.0000 present · needs 0.3334 and two persons (PMR 19(2))`, q.quorate ? 'pos' : 'neg')}</div><div class="right">${big(String(q.persons), 'persons', q.persons >= 2 ? '' : 'neg')}</div></div>${UI.meter(q.value, 1, q.quorate ? '' : 'amber')}<div class="row between small mt-1"><span>${q.quorate ? '<b class="pos">Quorate</b>' : `<b class="neg">Short by ${fmtPQ(Math.max(0, 0.3334 - q.value))}</b>`}</span><span class="muted">${q.voters.length} sections represented</span></div></div></div>`;
  Object.assign(window.TallyGov, { quorum27 });

  /* ---------- S49 Proxies and attendance ---------- */
  const MODE = { IN_PERSON: ['green', 'In person'], REMOTE: ['blue', 'Remote'], PROXY: ['violet', 'By proxy'], ABSENT: ['grey', 'Absent'] };
  Tally.screen({
    id: 'S49-attendance', title: 'Proxies and attendance', defaultParam: 'agm-2027',
    journeys: ['J3 The AGM, step 4: owners lodge proxies (S75); Tally checks the two-member limit and rejects the agent'],
    concepts: ['Proxy (Form C: LODGED → ACCEPTED | REJECTED with rule)', 'AttendanceRegister', 'Quorum by value'],
    persona: 'Lerato Mokoena at the registration table, with the register signed by each person (an owner v a trustee).',
    rules: ['STSMA s6(5) two proxies', 'PMR 20(6) no agent proxies', 'PMR 20(4) Form C, 48 hours', 'PMR 19(2) quorum', 'PMR 17(10) remote'],
    reads: ['meetings[].attendance', 'meetings[].proxies', 'sections.voteValue', 'ownerships.votesThrough'],
    notes: 'AGM 2027 rehearsal: six proxies have been lodged; two break the rules (Danie Smit\'s third, and the bookkeeper). Accept or reject each one: Tally suggests the answer and the rule. Then check people in (in person, remote, by proxy) and watch the quorum by value move. "Load a sample evening" checks in the turnout of a typical year. Switch to AGM 2026 or the SGM for the real registers.',
    render(ctx) {
      const m = curMeeting(ctx);
      if (m !== 'agm-2027') {
        const mt = W().meetings.find((x) => x.id === m.toUpperCase()); const q = quorumWorld(mt);
        return journey('S49', 'the meeting room', `#/S50-meeting-room/${m}`) + pickMeeting('S49-attendance', m) +
          UI.pageHeader({ crumbs: meetingCrumbs('Proxies and attendance'), kicker: `S49 · ${mt.id}`, title: `Who could vote on ${UI.date(mt.date, 'long')}`, subtitle: `${mt.attendance.length} sections represented, quorum reached at ${mt.quorum.achievedAt}.` }) +
          `<div class="split"><div>${UI.sectionLabel('Signed attendance register')}${UI.table({ columns: [{ label: 'Sec', render: (x) => `<b>${UI.secNo(x.section)}</b>` }, { label: 'Member', render: (x) => esc(UI.name(x.person)) + (x.role ? `<div class="tiny muted">${esc(x.role)}</div>` : '') }, { label: 'How', render: (x) => UI.badge(MODE[x.mode][1], MODE[x.mode][0]) + (x.proxyHolder ? ` <span class="small">via ${esc(UI.name(x.proxyHolder))}</span>` : '') }, { label: 'PQ', num: true, render: (x) => fmtPQ(x.value) }], rows: mt.attendance, foot: ['', '', 'Total', `<b>${fmtPQ(mt.attendance.reduce((s, x) => s + x.value, 0))}</b>`] })}
            ${UI.sectionLabel('Proxies')}${UI.table({ columns: [{ label: 'Proxy', render: (p) => UI.ref(p.id) }, { label: 'From', render: (p) => `${esc(UI.name(p.grantor))} · ${UI.secNo(p.section)}` }, { label: 'Holder', render: (p) => esc(UI.name(p.holder)) }, { label: 'Lodged', render: (p) => `${UI.date(p.lodgedAt, 'short')} ${UI.time(p.lodgedAt)}` }, { label: 'Result', render: (p) => (p.valid ? UI.badge('Accepted', 'green') : UI.badge('Rejected', 'red') + `<div class="tiny muted">${esc(p.rejected)}</div>`) }], rows: mt.proxies })}</div>
            <div class="stack">${quorumCard(q)}${mt.observers ? UI.card({ label: 'Observers (no vote)', body: mt.observers.map((o) => `<div>${esc(UI.name(o.person))} <span class="muted small">${esc(o.role)}</span></div>`).join('') }) : ''}</div></div>` + nextBtn('the meeting room', `#/S50-meeting-room/${m}`);
      }
      const a = gs().agm; const q = quorum27();
      const holdCount = (h) => a.proxies.filter((p) => p.holder === h && p.state === 'ACCEPTED').length;
      const suggest = (p) => (p.problem ? 'REJECT' : 'ACCEPT');
      const rows = W().sections.map((s) => { const prx = a.proxies.find((p) => p.section === s.id && p.state === 'ACCEPTED'); return { s, voter: sectionVoter(s.id), mode: a.checkins[s.id] || (prx ? 'PROXY' : 'ABSENT'), prx }; });
      return journey('S49', 'the meeting room', '#/S50-meeting-room/agm-2027') + pickMeeting('S49-attendance', m) +
        UI.pageHeader({ crumbs: meetingCrumbs('Proxies and attendance'), kicker: 'S49 · AGM-2027 rehearsal', title: 'Who may vote, and is there a quorum?',
          subtitle: `${a.proxies.length} proxies lodged, ${a.proxies.filter((p) => p.state === 'LODGED').length} still to check. ${Object.values(a.checkins).filter((x) => x !== 'ABSENT').length} sections checked in.`,
          actions: [{ label: 'Load a sample evening', kind: 'primary', action: 'att:sample' }, { label: 'Clear check-ins', action: 'att:clear' }] }) +
        `<div class="split"><div>${UI.sectionLabel('Proxies lodged (Form C)', 'Tally checks each one; you decide')}` +
        UI.table({ columns: [
          { label: 'Proxy', render: (p) => `${UI.ref(p.id)}<div class="tiny muted">${esc(p.via)}</div>` },
          { label: 'From', render: (p) => `${esc(UI.name(p.grantor))}<div class="tiny muted">Section ${UI.secNo(p.section)} · PQ ${fmtPQ(pq(p.section))}</div>` },
          { label: 'Holder', render: (p) => `${esc(UI.name(p.holder))}<div class="tiny muted">holds ${holdCount(p.holder)} accepted</div>` },
          { label: 'Check', render: (p) => (p.problem ? `<span class="small neg">${esc(p.problem)}</span>` : `<span class="small pos">Form C · ${p.late ? 'handed to the chair' : 'lodged 48 h before'} · holder may hold it</span>`) },
          { label: '', render: (p) => (p.state === 'LODGED' ? `${UI.button({ label: suggest(p) === 'ACCEPT' ? 'Accept ✓' : 'Accept', size: 'small', kind: suggest(p) === 'ACCEPT' ? 'primary' : '', action: 'prx:accept', arg: p.id })} ${UI.button({ label: 'Reject…', size: 'small', kind: suggest(p) === 'REJECT' ? 'danger' : 'ghost', action: 'prx:reject', arg: p.id })}` : p.state === 'ACCEPTED' ? UI.badge('Accepted', 'green') : UI.badge('Rejected', 'red') + `<div class="tiny muted">${esc(p.reason || '')}</div>`) },
        ], rows: a.proxies, rowClass: (p) => (p.problem && p.state === 'LODGED' ? 'hl' : '') }) +
        UI.sectionLabel('Attendance register', 'click to change how a section attends') +
        UI.table({ dense: true, columns: [
          { label: 'Sec', render: (r) => `<b>${r.s.number}</b>` },
          { label: 'Votes through', render: (r) => esc(UI.name(r.voter)) + (UI.ownership(r.s.id).owners.length > 1 ? '<div class="tiny muted">joint owners vote through one person</div>' : '') },
          { label: 'PQ', num: true, render: (r) => fmtPQ(r.s.voteValue) },
          { label: 'Attends', render: (r) => UI.badge(MODE[r.mode][1], MODE[r.mode][0]) + (r.mode === 'PROXY' ? ` <span class="small">via ${esc(UI.name(r.prx.holder))}</span>` : '') },
          { label: '', render: (r) => ['IN_PERSON', 'REMOTE', 'ABSENT'].map((k) => `<button type="button" class="btn small ${r.mode === k ? 'primary' : 'ghost'}" data-action="att:set" data-arg="${r.s.id}|${k}">${MODE[k][1]}</button>`).join(' ') },
        ], rows }) +
        `</div><div class="stack">${quorumCard(q)}` +
        UI.card({ label: 'Rules applied', body: UI.checklist([{ done: true, label: 'Two members at most per proxy holder', note: 'STSMA s6(5)' }, { done: true, label: 'No managing agent, employee or bookkeeper as proxy', note: 'PMR 20(6); Regs reg 1' }, { done: true, label: 'Remote attendance counts', note: 'Two-way, identifiable (PMR 17(10))' }, { done: true, label: 'No vote bars', note: 'Arrears alone never remove a vote; only an unpaid court or CSOS order would (none)' }]) }) +
        `</div></div>` + nextBtn('open the meeting room', '#/S50-meeting-room/agm-2027');
    },
  });
  Tally.action('prx:accept', (id) => { const a = gs().agm; const p = a.proxies.find((x) => x.id === id);
    if (p.problem) { UI.confirm({ title: 'Accept a proxy that breaks the rule?', body: UI.callout('red', esc(p.problem) + ' Votes cast on it could make a resolution void.'), confirm: 'Reject instead', kind: 'danger', onConfirm: () => { p.state = 'REJECTED'; p.reason = p.problem; UI.toast(`${id} rejected with the rule; ${esc(UI.name(p.grantor))} is told today.`); Tally.refresh(); } }); return; }
    p.state = 'ACCEPTED'; UI.toast(`${id} accepted: ${esc(UI.name(p.holder))} votes for section ${UI.secNo(p.section)}.`); Tally.refresh(); });
  Tally.action('prx:reject', (id) => { const p = gs().agm.proxies.find((x) => x.id === id);
    UI.drawer.open({ kicker: id, title: 'Reject the proxy', subtitle: `${esc(UI.name(p.grantor))} → ${esc(UI.name(p.holder))}`, fields: [{ name: 'reason', label: 'Reason, with the rule (sent to the member)', type: 'textarea', value: p.problem || '' }],
      submit: 'Reject and tell the member', onSubmit: (v) => { if (!v.reason) { UI.toast('Give the reason and the rule.', 'amber'); return false; } p.state = 'REJECTED'; p.reason = v.reason; UI.toast(`${id} rejected; the member may appoint someone else before the meeting.`); Tally.refresh(); } }); });
  Tally.action('att:set', (arg) => { const [s, k] = arg.split('|'); gs().agm.checkins[s] = k; Tally.refresh(); });
  Tally.action('att:sample', () => { const a = gs().agm; const ci = {}; [2, 5, 9, 12, 16, 18, 21, 23].forEach((n) => { ci['SEC-' + String(n).padStart(2, '0')] = 'IN_PERSON'; }); ['SEC-14', 'SEC-03'].forEach((s) => { ci[s] = 'REMOTE'; }); a.checkins = ci; a.proxies.forEach((p) => { if (p.state === 'LODGED') { if (p.problem) { p.state = 'REJECTED'; p.reason = p.problem; } else p.state = 'ACCEPTED'; } }); UI.toast(`Sample evening loaded: quorum ${fmtPQ(quorum27().value)}.`); Tally.refresh(); });
  Tally.action('att:clear', () => { gs().agm.checkins = {}; Tally.refresh(); });


  /* ---------- votes: the three thresholds ---------- */
  const tally = (voters, votes) => {
    const t = { forV: 0, againstV: 0, absV: 0, forN: 0, againstN: 0, absN: 0, presentV: 0, presentN: voters.length };
    voters.forEach((v) => { const x = pq(v.section); t.presentV += x; const c = (votes || {})[v.section]; if (c === 'F') { t.forV += x; t.forN++; } else if (c === 'A') { t.againstV += x; t.againstN++; } else if (c === 'X') { t.absV += x; t.absN++; } });
    ['forV', 'againstV', 'absV', 'presentV'].forEach((k) => { t[k] = Math.round(t[k] * 10000) / 10000; });
    t.cast = t.forN + t.againstN + t.absN;
    t.tests = {
      ORDINARY: { pass: t.forV > t.againstV, text: `For ${fmtPQ(t.forV)} against ${fmtPQ(t.againstV)} by value (PMR 20(1))` },
      SPECIAL: { pass: t.presentV > 0 && t.forV / t.presentV >= 0.75 && t.forN / t.presentN >= 0.75, text: `${t.presentV ? UI.pct(t.forV / t.presentV) : '—'} by value, ${t.presentN ? UI.pct(t.forN / t.presentN) : '—'} by number of those present; needs 75% of both (STSMA s1)` },
      UNANIMOUS: { pass: t.presentN > 0 && t.forN === t.presentN && t.presentV >= 0.8, text: `${t.forN} of ${t.presentN} for; ${fmtPQ(t.presentV)} present, needs every vote and 0.8000 present (STSMA s1)` },
    };
    return t;
  };
  const testsHtml = (t, kind) => `<div class="grid-3">${['ORDINARY', 'SPECIAL', 'UNANIMOUS'].map((k) => `<div class="stat${k === kind ? (t.tests[k].pass ? ' tone-green' : ' tone-red') : ''}" style="${k === kind ? 'border-width:2px;border-color:var(--green-700)' : 'opacity:.75'}"><div class="label">${KIND[k][1]}${k === kind ? ' · this motion' : ''}</div><div class="value m">${t.tests[k].pass ? 'Would pass' : 'Would fail'}</div><div class="sub">${t.tests[k].text}</div></div>`).join('')}</div>`;

  /* ---------- S50 Meeting room ---------- */
  Tally.screen({
    id: 'S50-meeting-room', title: 'Meeting room', defaultParam: 'agm-2027',
    journeys: ['J3 The AGM, step 5: quorum counted live; adjourned if short after 30 minutes; votes by value and number; results announced'],
    concepts: ['Meeting (OPEN → ADJOURNED | CLOSED)', 'Quorum', 'Vote (value and number)', 'Resolution (ordinary | special | unanimous)'],
    persona: 'Lerato Mokoena chairs; Pieter records the votes on a laptop beside her.',
    rules: ['PMR 19(2) quorum', 'PMR 19(4) adjourned meeting', 'PMR 20(1) votes by value', 'STSMA s1 special and unanimous', 'PMR 20(9) hold a week', 'PMR 17(10) remote'],
    reads: ['Tally.state.gov.agm (from S47 and S49)', 'meetings["AGM-2026"]', 'meetings["SGM-2026-01"]', 'resolutions'],
    notes: 'The rehearsal of AGM 2027 uses the check-ins and proxies from S49. Move the clock: without a quorum after 30 minutes "Adjourn" sends the notice for the same day next week. With a quorum, open the meeting and take each motion: click For/Against/Abstain per section, or "All for" for a show of hands, and see the ordinary, special and unanimous tests side by side. "Declare the result" announces it and writes it to the register (marked rehearsal). Switch to AGM 2026 or the SGM to replay the real votes.',
    render(ctx) {
      const m = curMeeting(ctx);
      if (m !== 'agm-2027') {
        const mt = W().meetings.find((x) => x.id === m.toUpperCase()); const q = quorumWorld(mt);
        const res = mt.resolutions.map((id) => UI.resolution(id));
        return journey('S50', 'minutes', `#/S51-minutes/${m}`) + pickMeeting('S50-meeting-room', m) +
          UI.pageHeader({ crumbs: meetingCrumbs('Meeting room'), kicker: `S50 · ${mt.id} · replay`, title: `${esc(mt.title)}`, subtitle: `${UI.date(mt.date, 'long')} · opened ${mt.time}, quorum at ${mt.quorum.achievedAt}${mt.closedAt ? `, closed ${mt.closedAt}` : ''}. Chair: ${esc(UI.name(mt.chair))}.` }) +
          `<div class="split"><div>${UI.sectionLabel('Votes as recorded')}${res.map((r) => { const v = r.votes || {}; const pres = v.presentValue || q.value; return UI.card({ label: `${r.id} · ${(KIND[r.kind] || [, r.kind])[1]}`, title: esc(r.text), go: `#/S53-resolution/${enc(r.id)}`, right: stateBadge(r.state),
            body: `<div class="row between small"><span>For <b>${fmtPQ(v.forValue || 0)}</b>${v.forNumber != null ? ` (${v.forNumber})` : ''}</span><span>Against <b>${fmtPQ(v.againstValue || 0)}</b>${v.againstNumber != null ? ` (${v.againstNumber})` : ''}</span><span class="muted">${esc(v.method || '')}</span></div>${UI.meter(v.forValue || 0, pres)}${v.test ? `<div class="small mt-1">${esc(v.test)}</div>` : v.note ? `<div class="small muted mt-1">${esc(v.note)}</div>` : ''}` }); }).join('')}</div>
          <div class="stack">${quorumCard(q)}${mt.quorum.adjournmentRule ? UI.callout('blue', `<b>The path not taken.</b> ${esc(mt.quorum.adjournmentRule)}`) : ''}</div></div>` + nextBtn('the minutes', `#/S51-minutes/${m}`);
      }
      const a = gs().agm; const q = quorum27(); const mo = motions27();
      const clock = `${18 + Math.floor((30 + a.clock) / 60)}:${String((30 + a.clock) % 60).padStart(2, '0')}`;
      const head = journey('S50', 'minutes', '#/S51-minutes/agm-2027') + pickMeeting('S50-meeting-room', m) +
        UI.pageHeader({ crumbs: meetingCrumbs('Meeting room'), kicker: `S50 · AGM-2027 rehearsal · ${UI.date(A27.date)}`, title: a.adjourned ? 'Adjourned: no quorum within 30 minutes' : a.opened ? 'The meeting is open' : 'Waiting for a quorum',
          subtitle: `Clock ${clock} · ${q.voters.length} sections represented by ${q.persons} persons.`,
          status: a.adjourned ? UI.badge('Adjourned', 'red') : a.opened ? UI.badge('Open', 'green') : UI.badge('Not open', 'amber'),
          actions: a.opened || a.adjourned ? [{ label: 'Reset the rehearsal', action: 'room:reset' }] : [{ label: 'Open the meeting', kind: 'primary', action: 'room:open', disabled: !q.quorate, title: q.quorate ? '' : 'No quorum yet' }, { label: '+10 minutes', action: 'room:clock' }, { label: 'Adjourn (no quorum)…', kind: 'danger', action: 'room:adjourn', disabled: q.quorate || a.clock < 30, title: 'Only after 30 minutes without a quorum' }] });
      if (a.adjourned) return head + UI.stats([{ label: 'Present at 19:00', value: fmtPQ(q.value), tone: 'red', sub: 'needed 0.3334 and two persons' }, { label: 'Adjourned to', value: UI.date(a.adjourned, 'short'), dark: true, sub: `${UI.date(a.adjourned, 'long')} 18:30, same place (PMR 19(4))` }, { label: 'Quorum then', value: 'Those present', sub: 'whoever attends forms the quorum' }, { label: 'Deadline', value: UI.date(A27.deadline, 'short'), tone: 'green', sub: 'still within four months' }]) +
        UI.callout('green', `<b>Notice of the adjourned meeting sent</b> to every member by the same methods as the original notice (rehearsal). ${UI.button({ label: 'Reset and try again', size: 'small', action: 'room:reset' })}`) + nextBtn('minutes of the adjournment', '#/S51-minutes/agm-2027');
      if (!a.opened) return head + `<div class="split"><div>${quorumCard(q)}${q.voters.length ? '' : UI.callout('amber', `Nobody is checked in. ${UI.button({ label: 'Check people in (S49)', size: 'small', go: '#/S49-attendance/agm-2027' })} or ${UI.button({ label: 'Load a sample evening', size: 'small', action: 'att:sample' })}`)}
        ${UI.callout('blue', `<b>The 30-minute rule.</b> If there is no quorum by 19:00 the meeting stands adjourned to ${UI.date(addDays(A27.date, 7), 'long')} at 18:30; those present then form the quorum (PMR 19(4)). Move the clock with “+10 minutes”.`)}</div>
        <div>${UI.card({ label: 'Agenda', title: `${mo.length} motions waiting`, body: mo.map((x) => `<div class="row between small" style="padding:3px 0"><span>${x.id} ${esc(x.title)}</span>${kindBadge(x.kind)}</div>`).join('') })}</div></div>`;
      const cur = mo[Math.min(a.cur, mo.length - 1)]; const votes = a.votes[cur.id] || {}; const t = tally(q.voters, votes); const done = a.results[cur.id];
      return head + `<div class="row mb-2">${mo.map((x, i) => `<button type="button" class="btn small ${i === a.cur ? 'primary' : a.results[x.id] ? '' : 'ghost'}" data-action="room:goto" data-arg="${i}">${x.id}${a.results[x.id] ? (a.results[x.id].pass ? ' ✓' : ' ✕') : ''}</button>`).join('')}</div>` +
        `<div class="split" style="grid-template-columns:minmax(0,1.45fr) minmax(0,1fr)"><div>${UI.card({ label: `${cur.id} · ${cur.item} · ${KIND[cur.kind][1]} resolution`, title: esc(cur.title), right: done ? UI.badge(done.pass ? 'Carried' : 'Not carried', done.pass ? 'green' : 'red') : '', body: `<p class="small">${esc(cur.text)}</p>${cur.ref ? UI.ref(cur.ref) : ''}` })}
          <div class="grid-3 mt-2">${UI.stat({ label: 'For', value: fmtPQ(t.forV), sub: `${t.forN} sections`, tone: 'green' })}${UI.stat({ label: 'Against', value: fmtPQ(t.againstV), sub: `${t.againstN} sections`, tone: t.againstN ? 'red' : '' })}${UI.stat({ label: 'Abstain / not cast', value: fmtPQ(t.presentV - t.forV - t.againstV), sub: `${t.presentN - t.forN - t.againstN} sections` })}</div>
          ${UI.sectionLabel('Thresholds, live', 'the motion\'s own test is outlined')}${testsHtml(t, cur.kind)}
          ${cur.kind === 'SPECIAL' && t.tests.SPECIAL.pass && t.forV < 0.5 ? UI.callout('amber', `<b>Passed with less than half of all value (${fmtPQ(t.forV)}).</b> It takes effect only after a week; members with 25% may demand reconsideration within 7 days (PMR 20(9)).`) : ''}
          <div class="row mt-2">${UI.button({ label: 'All for (show of hands)', action: 'room:all', arg: 'F' })}${UI.button({ label: 'Clear votes', kind: 'ghost', action: 'room:all', arg: '' })}${UI.button({ label: `Declare the result${t.cast ? '' : ' (no votes yet)'}`, kind: 'primary', action: 'room:declare', disabled: !t.cast })}</div></div>
        <div class="stack">${quorumCard(q)}${UI.card({ label: 'Votes by section', title: 'Poll: by value and by number', pad: false, body: UI.table({ dense: true, columns: [{ label: 'Section · vote held by', render: (v) => `<b>${UI.secNo(v.section)}</b> ${esc(UI.name(v.by))}<div class="tiny muted">${fmtPQ(pq(v.section))}${v.mode === 'PROXY' ? ' · proxy' : v.mode === 'REMOTE' ? ' · video' : ''}</div>` }, { label: 'For Ag Abs', render: (v) => `<span class="nowrap">${['F', 'A', 'X'].map((c) => `<button type="button" style="padding:2px 6px;min-width:0;margin-left:2px" title="${{ F: 'For', A: 'Against', X: 'Abstain' }[c]}" class="btn small ${votes[v.section] === c ? (c === 'A' ? 'danger' : 'primary') : ''}" data-action="room:vote" data-arg="${cur.id}|${v.section}|${c}">${{ F: '✓', A: '✕', X: '–' }[c]}</button>`).join('')}</span>` }], rows: q.voters }) })}</div></div>` +
        (Object.keys(a.results).length ? nextBtn('write the minutes', '#/S51-minutes/agm-2027') : '');
    },
  });
  Tally.action('room:clock', () => { gs().agm.clock += 10; const q = quorum27(); if (gs().agm.clock >= 30 && !q.quorate) UI.toast('19:00 and no quorum: the meeting stands adjourned. Use “Adjourn” to record it and send the notice.', 'amber'); Tally.refresh(); });
  Tally.action('room:open', () => { const a = gs().agm; a.opened = `${18 + Math.floor((30 + a.clock) / 60)}:${String((30 + a.clock) % 60).padStart(2, '0')}`; a.quorumAtOpen = quorum27().value; UI.toast(`Meeting opened at ${a.opened} with ${fmtPQ(a.quorumAtOpen)} present.`); Tally.refresh(); });
  Tally.action('room:adjourn', () => { const d = addDays(A27.date, 7); UI.confirm({ title: 'Record the adjournment?', body: `<p>No quorum by 19:00. The meeting stands adjourned to <b>${UI.date(d, 'long')} at 18:30</b>, same place, where those present will form the quorum (PMR 19(4)).</p><p class="small muted">Tally sends the notice of the adjourned meeting to every member and bondholder.</p>`, confirm: 'Adjourn and send notice', kind: 'danger', onConfirm: () => { gs().agm.adjourned = d; UI.toast(`Adjourned to ${UI.date(d)}; notice sent (rehearsal).`); Tally.refresh(); } }); });
  Tally.action('room:reset', () => { const a = gs().agm; a.opened = null; a.adjourned = null; a.clock = 0; a.cur = 0; a.votes = {}; a.results = {}; a.minutes = { draftedOn: null, signed: [], distributedOn: null }; W().resolutions = W().resolutions.filter((r) => !r.rehearsal); Tally.refresh(); });
  Tally.action('room:goto', (i) => { gs().agm.cur = Number(i); Tally.refresh(); });
  Tally.action('room:vote', (arg) => { const [mid, s, c] = arg.split('|'); const a = gs().agm; a.votes[mid] = a.votes[mid] || {}; a.votes[mid][s] = a.votes[mid][s] === c ? undefined : c; Tally.refresh(); });
  Tally.action('room:all', (c) => { const a = gs().agm; const mo = motions27(); const cur = mo[a.cur]; a.votes[cur.id] = {}; if (c) quorum27().voters.forEach((v) => { a.votes[cur.id][v.section] = c; }); Tally.refresh(); });
  Tally.action('room:declare', () => {
    const a = gs().agm; const mo = motions27(); const cur = mo[a.cur]; const q = quorum27(); const t = tally(q.voters, a.votes[cur.id]);
    const pass = t.tests[cur.kind].pass; const n = mo.indexOf(cur) + 1; const id = `AGM-2027-${String(n).padStart(2, '0')}`;
    a.results[cur.id] = { pass, t, id };
    const w = W(); w.resolutions = w.resolutions.filter((r) => r.id !== id);
    if (pass) w.resolutions.push({ id, date: A27.date, body: 'GENERAL_MEETING', kind: cur.kind, meeting: 'AGM-2027', text: cur.text, state: 'IN_FORCE', rehearsal: true, rule: cur.kind === 'ORDINARY' ? 'PMR 20(1)' : 'STSMA s1', votes: { forValue: t.forV, againstValue: t.againstV, forNumber: t.forN, againstNumber: t.againstN, presentValue: t.presentV, presentNumber: t.presentN, method: 'Poll (value and number), recorded in the meeting room', test: t.tests[cur.kind].text }, reviewOn: '2028-06-15' });
    UI.toast(`${cur.id} ${pass ? 'carried' : 'not carried'}: for ${fmtPQ(t.forV)}, against ${fmtPQ(t.againstV)}.${pass ? ` Registered as ${id} (rehearsal).` : ''}`, pass ? 'green' : 'red');
    if (a.cur < mo.length - 1) a.cur++; Tally.refresh();
  });


  /* ---------- S51 Minutes ---------- */
  const MIN_OPTS = MEETING_OPTS.concat([['tm-2026-11', 'Trustees 26 Nov 2026']]);
  Tally.screen({
    id: 'S51-minutes', title: 'Minutes', defaultParam: 'agm-2027',
    journeys: ['J3 The AGM, step 6: minutes drafted and signed within 7 days; resolutions to the register'],
    concepts: ['Minutes (DRAFT → SIGNED → DISTRIBUTED)', 'Resolution', 'Action'],
    persona: 'Lerato Mokoena drafts and signs as chair; a second trustee co-signs; every member gets them within 7 days.',
    rules: ['PMR 9(e) 7 days', 'PMR 27(2)(a) contents', 'PMR 17(6)', 'PMR 27(1) kept for the life of the scheme'],
    reads: ['Tally.state.gov.agm (rehearsal)', 'meetings[].minutes', 'resolutions', 'actions'],
    notes: 'For the AGM 2027 rehearsal, Tally drafts the minutes from the agenda, the register of attendance, the proxies and the votes recorded in the meeting room. Sign (switch persona to add the second signature) and distribute: the 7-day countdown runs from the meeting. The real minutes of AGM 2026, the SGM and TM-2026-11 show when they were signed and sent.',
    render(ctx) {
      const m = curMeeting(ctx, MIN_OPTS);
      if (m !== 'agm-2027') {
        const mt = W().meetings.find((x) => x.id === m.toUpperCase()); const mi = mt.minutes || {};
        const res = (mt.resolutions || []).map((id) => UI.resolution(id));
        const days = mi.distributedOn ? UI.daysBetween(mt.date, mi.distributedOn) : null;
        const acts = W().actions.filter((x) => (mt.resolutions || []).includes(x.resolution));
        return journey('S51', 'the resolution register', '#/S52-resolutions') + pickMeeting('S51-minutes', m, MIN_OPTS) +
          UI.pageHeader({ crumbs: meetingCrumbs('Minutes'), kicker: `S51 · ${mt.id}`, title: `Minutes: ${esc(mt.title)}`, subtitle: `Meeting ${UI.date(mt.date, 'long')}. Distributed ${UI.date(mi.distributedOn, 'long')}.`, status: `${UI.badge('MINUTES_DISTRIBUTED')} ${mi.document ? UI.docChip(mi.document) : ''}` }) +
          UI.stats([{ label: 'Sent after', value: `${days} days`, dark: true, sub: 'within 7 days (PMR 9(e))' }, { label: 'Due by', value: UI.date(mi.dueBy || addDays(mt.date, 7), 'short'), tone: 'green', sub: 'met' }, { label: 'Signed by', value: String((mi.signedBy || []).length), sub: (mi.signedBy || []).map(UI.name).join(' and ') }, { label: 'Decisions', value: String(res.length), sub: `${acts.length} actions, ${acts.filter((x) => x.state !== 'DONE').length} still open` }]) +
          `<div class="split mt-3"><div>${UI.sectionLabel('Resolutions minuted')}${UI.table({ columns: [{ label: 'No.', render: (r) => UI.ref(r.id) }, { label: 'Resolution', render: (r) => `<span class="small">${esc(r.text)}</span>` }, { label: 'Votes', render: (r) => `<span class="small nowrap">${esc((r.votes && (r.votes.note || (r.votes.forValue != null ? fmtPQ(r.votes.forValue) + ' for' : ''))) || '')}</span>` }, { label: '', render: (r) => stateBadge(r.state) }], rows: res, rowGo: (r) => `#/S53-resolution/${enc(r.id)}` })}</div>
            <div>${UI.sectionLabel('Actions from this meeting')}${acts.length ? UI.checklist(acts.map((x) => ({ done: x.state === 'DONE', label: esc(x.text), who: x.owner, due: x.due, note: x.doneOn ? `done ${UI.date(x.doneOn, 'short')}` : '' }))) : '<div class="muted small">None recorded.</div>'}</div></div>` +
          nextBtn('the resolution register', '#/S52-resolutions');
      }
      const a = gs().agm; const mi = a.minutes; const q = quorum27(); const mo = motions27();
      if (!a.opened && !a.adjourned) return journey('S51', 'the resolution register', '#/S52-resolutions') + pickMeeting('S51-minutes', m, MIN_OPTS) + UI.pageHeader({ crumbs: meetingCrumbs('Minutes'), kicker: 'S51 · AGM-2027 rehearsal', title: 'Nothing to minute yet' }) + UI.empty({ title: 'The meeting has not been held', text: 'Open the meeting room and take at least one vote; the draft writes itself from what happens there.', action: { label: 'Go to the meeting room', go: '#/S50-meeting-room/agm-2027' } });
      const due = addDays(A27.date, 7);
      const sigs = mi.signed;
      const paper = `<div class="paper"><div class="sample-stamp">${mi.distributedOn ? 'DISTRIBUTED' : sigs.length ? 'SIGNED' : 'DRAFT'}</div><div class="lh"><div><div class="bc">Body Corporate of Mopanie Gardens</div>Minutes of the annual general meeting</div><div class="right">${UI.date(A27.date, 'long')}<br>Garden lapa and video</div></div>
        ${a.adjourned ? `<h3>Adjournment</h3><p>By 19:00 the members present held ${fmtPQ(q.value)} of the votes in value, short of the quorum of one-third. The meeting stood adjourned to ${UI.date(a.adjourned, 'long')} at 18:30 at the same place (PMR 19(4)).</p>` : `
        <h3>1. Present, proxies and quorum</h3><p>${q.voters.filter((v) => v.mode !== 'PROXY').length} sections in person or by video and ${q.voters.filter((v) => v.mode === 'PROXY').length} by proxy, holding <b>${fmtPQ(a.quorumAtOpen || q.value)}</b> of the votes in value (${q.persons} persons). Quorum declared at ${a.opened}. ${a.proxies.filter((p) => p.state === 'REJECTED').map((p) => `Proxy ${p.id} was rejected: ${esc(p.reason)}`).join(' ')}</p>
        <h3>2. Chair and notice</h3><p>Ms L. Mokoena took the chair. Notice ${a.notice ? `was given on ${UI.date(a.notice.sentOn, 'long')} to ${a.notice.count} members and bondholders` : 'was confirmed'}.</p>
        <h3>3. Resolutions</h3><table>${mo.map((x) => { const r = a.results[x.id]; return `<tr><td style="width:60px" class="mono">${r && r.pass ? r.id.slice(-2) : '—'}</td><td>${esc(x.title)} <span class="muted">(${KIND[x.kind][1].toLowerCase()})</span>${r ? `<br><span class="muted" style="font-size:12px">For ${fmtPQ(r.t.forV)} (${r.t.forN}) · against ${fmtPQ(r.t.againstV)} (${r.t.againstN}) · ${r.pass ? 'carried' : 'not carried'}</span>` : '<br><span class="muted" style="font-size:12px">Not reached</span>'}</td></tr>`; }).join('')}</table>`}
        ${mi.edits ? `<p><i>${esc(mi.edits)}</i></p>` : ''}
        <div class="sig">${[0, 1].map((i) => `<div>${sigs[i] ? `<b>Signed electronically</b><br>${esc(UI.name(sigs[i].by))}<br><span class="muted">${UI.date(sigs[i].on, 'short')}</span>` : `<span class="muted">${i === 0 ? 'Chair' : 'Second trustee'}: not signed</span>`}</div>`).join('')}</div></div>`;
      return journey('S51', 'the resolution register', '#/S52-resolutions') + pickMeeting('S51-minutes', m, MIN_OPTS) +
        UI.pageHeader({ crumbs: meetingCrumbs('Minutes'), kicker: 'S51 · AGM-2027 rehearsal', title: mi.distributedOn ? 'Minutes distributed' : `Minutes due by ${UI.date(due, 'long')}`,
          subtitle: 'Drafted from the agenda, the attendance register and the votes. Edit, sign, send.',
          status: mi.distributedOn ? UI.badge('MINUTES_DISTRIBUTED') : sigs.length ? UI.badge(`Signed ${sigs.length} of 2`, 'amber') : UI.badge('DRAFT'),
          actions: [{ label: 'Add a note…', action: 'min:edit' }, { label: sigs.some((s) => s.by === Tally.personId()) ? 'You have signed' : 'Sign as ' + esc(UI.name(Tally.personId())), kind: sigs.length < 2 ? 'primary' : '', action: 'min:sign', disabled: sigs.some((s) => s.by === Tally.personId()) || sigs.length >= 2 }, { label: 'Distribute to all members', kind: sigs.length ? 'primary' : '', action: 'min:send', disabled: !sigs.length || !!mi.distributedOn }] }) +
        UI.stats([{ label: 'Days left (7-day rule)', value: mi.distributedOn ? 'Sent' : '7', size: 'xl', dark: true, sub: `counted from the meeting on ${UI.date(A27.date, 'short')} (PMR 9(e))` }, { label: 'Signatures', value: `${sigs.length} / 2`, tone: sigs.length === 2 ? 'green' : 'amber', sub: 'chair and one trustee' }, { label: 'Resolutions carried', value: String(Object.values(a.results).filter((r) => r.pass).length), sub: `${Object.keys(a.results).length} motions voted` }, { label: 'Goes to', value: '24 + 13', sub: 'members and bondholders who asked' }]) +
        `<div class="mt-3">${paper}</div>` + nextBtn('the resolution register', '#/S52-resolutions');
    },
  });
  Tally.action('min:sign', () => { const mi = gs().agm.minutes; const me = Tally.personId(); if (!W().trusteeBoard.terms.some((t) => t.person === me && t.state === 'IN_OFFICE')) { UI.toast('Only a trustee can sign.', 'red'); return; } mi.signed.push({ by: me, on: A27.date }); mi.draftedOn = mi.draftedOn || A27.date; UI.toast(mi.signed.length === 1 ? 'Signed. Switch persona (top bar) to add the second trustee\'s signature, or distribute now.' : 'Both signatures in.'); Tally.refresh(); });
  Tally.action('min:send', () => { const mi = gs().agm.minutes; mi.distributedOn = addDays(A27.date, 3); UI.toast(`Minutes sent on ${UI.date(mi.distributedOn)}: 3 days after the meeting, within 7. Filed in Documents (S65).`); Tally.refresh(); });
  Tally.action('min:edit', () => { UI.drawer.open({ kicker: 'Minutes', title: 'Add a note to the minutes', fields: [{ name: 'text', label: 'Text (e.g. questions asked, matters noted)', type: 'textarea', value: gs().agm.minutes.edits || '' }], submit: 'Add', onSubmit: (v) => { gs().agm.minutes.edits = v.text; gs().agm.minutes.signed = []; UI.toast('Added. Signatures cleared because the text changed.', 'amber'); Tally.refresh(); } }); });

  /* ---------- law check and review over the register ---------- */
  const lawCheck = (r) => {
    const f = [];
    if (r.id === 'TM-2026-08/2' && r.reviewNote) f.push({ tone: 'amber', text: `Review proposed for TM-2027-01: ${r.reviewNote}` });
    else if (r.id === 'TM-2026-08/2') f.push({ tone: 'red', text: 'Stale standing resolution: no review date and no end. Not pursuing amounts under R1,000 treats some owners differently from CP-2026 (adopted in June); CSOS expects one policy for everyone.' });
    if (/deny|remove access|switch off|block.*vote|fine/i.test(r.text) && !/no fines/i.test(r.text)) f.push({ tone: 'red', text: 'Wording CSOS treats as undesirable (access, votes or fines without due process).' });
    if (r.reviewOn && r.state === 'IN_FORCE' && UI.daysBetween(today(), r.reviewOn) <= 90) f.push({ tone: 'amber', text: `Review due ${UI.date(r.reviewOn, 'short')} (within 90 days).` });
    if (r.state === 'OPEN') f.push({ tone: 'amber', text: 'Written resolution not yet signed by every trustee: no effect yet (PMR 14(4)(b)).' });
    return f;
  };
  const voidWindow = (r) => { const end = addDays(r.date, 60); return { end, open: end >= today() }; };
  const standing = (r) => r.state === 'IN_FORCE' && (r.reviewOn || r.id === 'TM-2026-08/2');

  /* ---------- S52 Resolution register ---------- */
  Tally.screen({
    id: 'S52-resolutions', title: 'Resolution register',
    journeys: ['J3 The AGM, step 6: resolutions registered with review dates', 'J5 A new trustee takes over: every decision in one place'],
    concepts: ['ResolutionRegister', 'Resolution (IN_FORCE | SPENT | SUPERSEDED | OPEN)', 'Action', 'Review date', 'Law check'],
    persona: 'Every trustee; Anele Dube (new in June) reads it to know what was decided before him.',
    rules: ['PMR 27(1)(c) register', 'PMR 14(4)(b) written resolutions', 'CSOS Act s41 60 days to void', 'PMR 20(9)'],
    reads: ['resolutions', 'actions', 'directions'],
    notes: 'Every decision numbered, with its type, rule, state, review date and the CSOS Act s41 window. The law check runs on all of them: TM-2026-08/2 is flagged as a stale standing resolution, TR-2026-02 is due for review in March, the open round robin TR-2026-12 has no effect until Anele signs. Type in the search box to filter; use the tabs for standing resolutions and the action register. "Review…" on a flagged one keeps, amends or revokes it.',
    render(ctx) {
      const w = W(); const tab = String(ctx.param || 'all').toLowerCase();
      const all = w.resolutions.slice().sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
      const flagged = all.filter((r) => lawCheck(r).length);
      const sets = { all, standing: all.filter(standing), flagged, general: all.filter((r) => r.body === 'GENERAL_MEETING'), written: all.filter((r) => /WRITTEN|ROUND/.test(r.kind)), superseded: all.filter((r) => r.state === 'SUPERSEDED') };
      const rows = sets[tab] || all;
      const acts = w.actions.slice().sort((a, b) => a.due.localeCompare(b.due));
      const table = tab === 'actions' ? UI.table({ columns: [{ label: 'Action', render: (x) => `<b>${esc(x.text)}</b><div class="tiny muted">${esc(x.id)}</div>` }, { label: 'From', render: (x) => UI.ref(x.resolution) }, { label: 'Owner', render: (x) => esc(UI.name(x.owner)) }, { label: 'Due', render: (x) => `<span class="nowrap ${x.state !== 'DONE' && x.due < today() ? 'neg' : ''}">${UI.date(x.due, 'short')}</span>` }, { label: 'State', render: (x) => UI.badge(x.state) + (x.evidence ? ` ${UI.ref(x.evidence)}` : '') }, { label: '', render: (x) => (x.state !== 'DONE' ? UI.button({ label: 'Done…', size: 'small', action: 'act:done', arg: x.id }) : '') }], rows: acts, rowClass: (x) => (x.state !== 'DONE' && x.due <= addDays(today(), 7) ? 'hl' : '') })
        : UI.table({ id: 'res-table', columns: [
          { label: 'No.', render: (r) => `${UI.ref(r.id)}${r.rehearsal ? '<div>' + UI.badge('Rehearsal', 'blue') + '</div>' : ''}` },
          { label: 'Date', render: (r) => `<span class="nowrap">${UI.date(r.date, 'dmy')}</span>` },
          { label: 'Resolution', render: (r) => `<span class="small">${esc(r.text.length > 150 ? r.text.slice(0, 150) + '…' : r.text)}</span>${lawCheck(r).map((f) => `<div class="small ${f.tone === 'red' ? 'neg' : 'warn-text'}">⚑ ${esc(f.text)}</div>`).join('')}` },
          { label: 'Type', render: (r) => kindBadge(r.kind) },
          { label: 'Rule', render: (r) => `<span class="tiny mono muted">${esc(r.rule || '')}</span>` },
          { label: 'Review', render: (r) => (r.reviewOn ? `<span class="nowrap small">${UI.date(r.reviewOn, 'mon')}</span>` : standing(r) ? '<span class="neg small">none</span>' : '') },
          { label: 'State', render: (r) => stateBadge(r.state) + (voidWindow(r).open ? `<div class="tiny muted">s41 window to ${UI.date(voidWindow(r).end, 'short')}</div>` : '') },
          { label: '', render: (r) => (lawCheck(r).some((f) => f.tone === 'red') ? UI.button({ label: 'Review…', size: 'small', kind: 'danger', action: 'res:review', arg: r.id }) : '') },
        ], rows, rowGo: (r) => `#/S53-resolution/${enc(r.id)}`, rowClass: (r) => (lawCheck(r).some((f) => f.tone === 'red') ? 'hl-red' : r.state === 'OPEN' ? 'hl' : '') });
      return journey('S52', 'open the round robin', '#/S53-resolution/tr-2026-12') +
        UI.pageHeader({ crumbs: meetingCrumbs('Resolution register'), kicker: 'S52 · register of resolutions · PMR 27(1)(c)', title: 'Every decision, with its reason and its review date',
          subtitle: `${all.length} resolutions since June 2025; ${all.filter((r) => r.state === 'IN_FORCE').length} in force, ${sets.standing.length} standing with review dates.`,
          actions: [{ label: 'New round robin…', kind: 'primary', action: 'rr:new' }, { label: 'Export register (CSV)', action: 'res:export' }] }) +
        UI.stats([
          { label: 'In force', value: String(all.filter((r) => r.state === 'IN_FORCE').length), dark: true, sub: `${all.filter((r) => r.state === 'SPENT').length} spent · ${sets.superseded.length} superseded` },
          { label: 'Law check flags', value: String(flagged.length), tone: flagged.some((r) => lawCheck(r).some((f) => f.tone === 'red')) ? 'red' : 'amber', sub: flagged.map((r) => r.id).join(', '), go: '#/S52-resolutions/flagged' },
          { label: 'Review at AGM 2027', value: String(all.filter((r) => r.reviewOn === '2027-06-17').length), sub: 'TR-2026-06, -07, -08 and the AGM-2026 standing items' },
          { label: 'Actions open', value: String(acts.filter((x) => x.state !== 'DONE').length), sub: `${acts.filter((x) => x.state !== 'DONE' && x.due <= addDays(today(), 7)).length} due within a week`, go: '#/S52-resolutions/actions' },
        ]) +
        `<div class="row between mt-3 mb-2">${UI.seg([['all', 'All'], ['standing', 'Standing'], ['flagged', 'Law check'], ['general', 'General meetings'], ['written', 'Written / round robin'], ['superseded', 'Superseded'], ['actions', 'Actions']].map(([k, l]) => ({ label: `${l}${k !== 'actions' && sets[k] ? ' · ' + sets[k].length : ''}`, go: `#/S52-resolutions/${k}`, active: k === tab || (k === 'all' && !sets[tab] && tab !== 'actions') })))}${tab !== 'actions' ? '<input class="input" id="res-search" placeholder="Search text, number or rule…" style="max-width:280px">' : ''}</div>` + table;
    },
    mount(el) { const i = el.querySelector('#res-search'); if (!i) return; i.addEventListener('input', () => { const q = i.value.toLowerCase(); el.querySelectorAll('#res-table tbody tr').forEach((tr) => { tr.style.display = tr.textContent.toLowerCase().includes(q) ? '' : 'none'; }); }); },
  });
  Tally.action('res:review', (id) => { const r = UI.resolution(id);
    UI.drawer.open({ kicker: id, title: 'Review a standing resolution', subtitle: esc(r.text), body: lawCheck(r).map((f) => UI.callout(f.tone, esc(f.text))).join(''),
      fields: [{ name: 'outcome', label: 'Proposal for the next trustee meeting', type: 'radio', options: [['REVOKE', 'Revoke it: CP-2026 applies to every amount'], ['AMEND', 'Amend it and set a review date'], ['KEEP', 'Keep it, with a review date and the reason']] }, { name: 'review', label: 'Review date', type: 'date', value: '2027-06-17' }, { name: 'why', label: 'Reason', type: 'textarea' }],
      submit: 'Put on the TM-2027-01 agenda', onSubmit: (v) => { r.reviewOn = v.review; r.reviewNote = `${v.outcome} proposed ${UI.date(today(), 'short')}: ${v.why || ''}`; const tm = W().meetings.find((m) => m.id === 'TM-2027-01'); tm.draftAgenda.push(`Review ${id}: ${v.outcome.toLowerCase()} (law check)`); UI.toast(`${id}: ${v.outcome.toLowerCase()} proposed and on the TM-2027-01 agenda; review date set.`); Tally.refresh(); } }); });
  Tally.action('act:done', (id) => { const x = W().actions.find((a) => a.id === id);
    UI.drawer.open({ kicker: id, title: 'Mark the action done', subtitle: esc(x.text), fields: [{ name: 'on', label: 'Done on', type: 'date', value: today() }, { name: 'note', label: 'What was done', type: 'textarea' }, { name: 'ev', label: 'Evidence', type: 'file' }], submit: 'Mark done', onSubmit: (v) => { x.state = 'DONE'; x.doneOn = v.on; if (v.ev) x.evidenceFile = v.ev; UI.toast(`${id} done.`); Tally.refresh(); } }); });
  Tally.action('res:export', () => { const rows = [['id', 'date', 'kind', 'state', 'rule', 'reviewOn', 'text']].concat(W().resolutions.map((r) => [r.id, r.date, r.kind, r.state, r.rule || '', r.reviewOn || '', r.text])); const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n'); const aEl = document.createElement('a'); aEl.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); aEl.download = 'mopanie-resolutions-sample.csv'; document.body.appendChild(aEl); aEl.click(); aEl.remove(); UI.toast(`Register exported: ${rows.length - 1} resolutions (sample).`); });


  /* ---------- S53 Resolution ---------- */
  const LINKS = [['policy', 'Policy'], ['valuation', 'Valuation'], ['claim', 'Claim'], ['finalNotice', 'Final notice'], ['arrearsCase', 'Arrears file'], ['ruleAmendment', 'Rule change'], ['consent', 'Consent'], ['conductCase', 'Conduct case'], ['repairDemand', 'Repair demand'], ['improvement', 'Improvement'], ['maintenancePlan', 'Plan'], ['levyNotice', 'Levy notice'], ['interestRule', 'Interest rule'], ['collectionPolicy', 'Collection policy'], ['direction', 'Direction'], ['meetingCalled', 'Meeting called'], ['document', 'Document'], ['basis', 'Basis'], ['implementedBy', 'Carried out by'], ['monthEndPack', 'Month-end pack'], ['excessRequest', 'Excess request']];
  Tally.screen({
    id: 'S53-resolution', title: 'Resolution', defaultParam: 'tr-2026-12',
    journeys: ['J3 The AGM (each resolution\'s record)', 'J2 The burst geyser (TM-2026-11/2)', 'J4 One missed levy to a CSOS order (TM-2026-11/3)'],
    concepts: ['Resolution', 'RoundRobin (written resolution: every trustee signs)', 'Vote', 'Action', 'Supersession'],
    persona: 'Trustees. Today: Anele Dube still has to sign the round robin TR-2026-12 (closes Fri 18 Dec).',
    rules: ['PMR 14(4)(b) written resolutions', 'PMR 20(1)', 'STSMA s1', 'CSOS Act s41 60 days', 'PMR 20(9)'],
    reads: ['resolutions[id]', 'actions', 'meetings', 'documents'],
    notes: 'Opens on the open round robin TR-2026-12 (the valuer). Lerato and Pieter signed; switch persona to Anele Dube (maintenance) and "Sign" to make it valid: the valuation obligation and the action update. Try TM-2026-11/3 (the conditional decision on section 7), SGM-2026-01/1 (the special resolution test) and TR-2026-07 (supersedes TR-2025-04). "Supersede…" drafts the replacement and links both.',
    render(ctx) {
      const w = W(); const id = PU(ctx, 'tr-2026-12');
      const r = UI.resolution(id) || UI.resolution('TR-2026-12');
      const acts = w.actions.filter((x) => x.resolution === r.id);
      const mt = r.meeting ? w.meetings.find((m) => m.id === r.meeting) : null;
      const sup = r.supersedes ? UI.resolution(r.supersedes) : null; const by = r.supersededBy ? UI.resolution(r.supersededBy) : null;
      const vw = voidWindow(r); const flags = lawCheck(r);
      const v = r.votes || {};
      const sigs = r.signatures || (r.signedBy || []).map((p) => ({ person: p, on: r.date, reply: 'Signed' }));
      const me = Tally.personId(); const mine = (r.signatures || []).find((s) => s.person === me);
      const links = LINKS.filter(([k]) => r[k]).map(([k, l]) => `<div class="row between"><span class="muted small">${l}</span>${String(r[k]).startsWith('DOC-') ? UI.docChip(r[k]) : UI.ref(r[k])}</div>`).join('');
      const others = w.resolutions.filter((x) => x.state === 'OPEN' || ['TM-2026-11/3', 'SGM-2026-01/1', 'TR-2026-07', 'TM-2026-08/2'].includes(x.id)).filter((x) => x.id !== r.id);
      return journey('S52', 'back to the register', '#/S52-resolutions') +
        UI.pageHeader({ crumbs: meetingCrumbs({ label: 'Resolution register', go: '#/S52-resolutions' }).concat([r.id]), kicker: `S53 · ${r.id} · ${UI.date(r.date, 'long')}`, title: esc((() => { const t = r.text.split(/ \(|; |: /)[0]; return t.length > 110 ? t.slice(0, t.lastIndexOf(' ', 105)) + '…' : t; })()),
          status: `${stateBadge(r.state)} ${kindBadge(r.kind)} ${r.rehearsal ? UI.badge('Rehearsal', 'blue') : ''} ${mt ? UI.ref(mt.id) : ''} ${UI.rule(r.rule)}`,
          actions: [r.state === 'OPEN' ? { label: mine && mine.on ? 'You have signed' : mine ? 'Sign the resolution…' : 'Remind the trustee', kind: 'primary', action: mine && !mine.on ? 'rr:sign' : mine ? null : 'rr:remind', arg: r.id, disabled: !!(mine && mine.on) } : null, r.state === 'IN_FORCE' ? { label: 'Supersede…', action: 'res:supersede', arg: r.id } : null, { label: 'New round robin…', action: 'rr:new' }].filter(Boolean) }) +
        (r.state === 'OPEN' ? UI.stats([
          { label: 'Signed', value: `${sigs.filter((s) => s.on).length} of ${sigs.length}`, size: 'xl', dark: true, sub: 'every trustee must sign (PMR 14(4)(b))' },
          { label: 'Closes', value: UI.date(r.closesOn, 'short'), tone: left(r.closesOn) <= 1 ? 'red' : 'amber', sub: UI.rel(r.closesOn) },
          { label: 'Sent by', value: esc((r.channel || 'Email').split(' ')[0]), sub: `${esc(r.channel || 'Email')}; exact text, replies kept as the record` },
          { label: 'Effect', value: 'None yet', tone: 'amber', sub: 'valid only when the last signature is in' },
        ]) : '') +
        flags.map((f) => UI.callout(f.tone, `<b>Law check.</b> ${esc(f.text)} ${f.tone === 'red' ? UI.button({ label: 'Review…', size: 'small', action: 'res:review', arg: r.id }) : ''}`)).join('') +
        `<div class="split mt-3"><div>${UI.sectionLabel('Exact text')}<div class="card"><div class="card-body" style="font-family:var(--font-display);font-size:17px;line-height:1.55">“${esc(r.text)}”</div></div>` +
        (r.signatures ? UI.sectionLabel('Signatures and replies', 'captured unconditionally, archived as the record') + UI.timeline(r.signatures.map((s) => ({ date: s.on ? s.on.slice(0, 10) : null, time: s.on ? UI.time(s.on) : '', title: `${esc(UI.name(s.person))} ${s.on ? UI.badge('Signed', 'green') : UI.badge('Waiting', 'amber')}`, text: s.reply ? `“${esc(s.reply)}”` : 'Reminder by WhatsApp sent 17 Dec 08:00', tone: s.on ? 'green' : 'amber', future: !s.on }))) : '') +
        (v.forValue != null || v.for != null ? UI.sectionLabel('Votes') + (v.forValue != null ? `<div class="grid-3">${UI.stat({ label: 'For (value)', value: fmtPQ(v.forValue), tone: 'green', sub: v.forNumber != null ? `${v.forNumber} members` : '' })}${UI.stat({ label: 'Against (value)', value: fmtPQ(v.againstValue || 0), tone: v.againstValue ? 'red' : '', sub: (v.against || []).map((s) => 'section ' + UI.secNo(s)).join(', ') || (v.againstNumber != null ? `${v.againstNumber} members` : '') })}${UI.stat({ label: 'Present', value: fmtPQ(v.presentValue || (mt && mt.quorum ? mt.quorum.presentValue : 0)), sub: esc(v.method || '') })}</div>${v.test ? UI.callout('green', esc(v.test)) : ''}${v.note ? `<div class="small muted mt-1">${esc(v.note)}</div>` : ''}` : `<div class="card card-pad"><b>${v.for}–${v.against}</b> ${v.abstain ? `, ${v.abstain} abstained` : ''} <span class="muted small">${esc(v.note || '')}</span>${v.recused ? `<div class="small warn-text">Recused: ${v.recused.map(UI.name).join(', ')} (declared interest, PMR 8(2))</div>` : ''}</div>`) : (r.signedBy ? UI.sectionLabel('Signed by') + `<div class="card card-pad">${r.signedBy.map(UI.name).join(', ')} <span class="muted small">· written resolution, all trustees</span></div>` : '')) +
        (r.conditional ? UI.sectionLabel('Condition') + UI.card({ body: UI.dl([['If', esc(r.conditional.condition)], ['Then', esc(r.conditional.then)], ['Status', `<b>${esc(r.conditional.status)}</b>`]]) }) : '') +
        UI.sectionLabel('Actions', `${acts.length}`) + (acts.length ? UI.checklist(acts.map((x) => ({ done: x.state === 'DONE', label: esc(x.text), who: x.owner, due: x.due, note: x.doneOn ? `Done ${UI.date(x.doneOn, 'short')}${x.evidence ? ' · ' + x.evidence : ''}` : '', action: x.state !== 'DONE' ? { label: 'Done…', action: 'act:done', arg: x.id } : null }))) : '<div class="muted small">No follow-up actions.</div>') +
        `</div><div class="stack">${UI.card({ label: 'Record', title: 'How it stands', body: UI.dl([['Body', r.body === 'GENERAL_MEETING' ? 'General meeting (owners)' : 'Trustees'], ['Rule relied on', UI.rule(r.rule) || '—'], ['Effective', r.state === 'PASSED_AWAITING_CSOS' ? 'From the CSOS certificate' : r.state === 'OPEN' ? 'When all have signed' : UI.date(r.date, 'short')], ['Review date', r.reviewOn ? UI.date(r.reviewOn) : standing(r) ? '<span class="neg">none set</span>' : 'n/a (one-off)'], ['Void window (s41)', vw.open ? `<span class="warn-text">open until ${UI.date(vw.end, 'short')}</span>` : `closed ${UI.date(vw.end, 'short')}`], r.effect ? ['What happened', esc(r.effect)] : null, r.consequence ? ['Consequence', esc(r.consequence)] : null, r.note ? ['Note', esc(r.note)] : null]) })}` +
        (sup || by ? UI.card({ label: 'Supersession', body: `${sup ? `<div>Replaces ${UI.ref(sup.id)} <span class="small muted">${esc(sup.text.slice(0, 80))}…</span></div>` : ''}${by ? `<div>Replaced by ${UI.ref(by.id)} on ${UI.date(by.date, 'short')}</div>` : ''}` }) : '') +
        (links ? UI.card({ label: 'Linked records', title: 'What it touches', body: links }) : '') +
        UI.card({ label: 'Also worth a look', title: 'Other resolutions', body: others.slice(0, 6).map((x) => `<div class="row between"><a href="#/S53-resolution/${enc(x.id)}">${esc(x.id)}</a>${stateBadge(x.state)}</div>`).join('') }) + `</div></div>`;
    },
  });
  Tally.action('rr:sign', (id) => { const r = UI.resolution(id); const s = r.signatures.find((x) => x.person === Tally.personId());
    UI.drawer.open({ kicker: id, title: 'Sign the written resolution', subtitle: 'Your reply is kept word for word as the record.', body: `<div class="card card-pad" style="font-family:var(--font-display)">“${esc(r.text)}”</div>`,
      fields: [{ name: 'reply', label: 'Your reply', type: 'radio', options: [['I agree to the resolution as worded.', 'I agree to the resolution as worded'], ['I do not agree.', 'I do not agree']] }],
      after: UI.callout('blue', 'A reply with conditions ("yes, if…") is not a signature. Disagree and propose a new text instead.'),
      submit: 'Sign', onSubmit: (v) => {
        if (/not agree/.test(v.reply)) { s.reply = v.reply; s.on = null; r.note = 'Anele Dube did not agree; the resolution fails and goes to TM-2027-01.'; UI.toast('Recorded: not agreed. The resolution cannot pass in writing.', 'amber'); Tally.refresh(); return; }
        s.on = `${today()}T${new Date().toTimeString().slice(0, 5)}`; s.reply = v.reply;
        if (r.signatures.every((x) => x.on)) { r.state = 'IN_FORCE'; r.note = `All three trustees signed; in force from ${UI.date(today())}.`; const act = W().actions.find((a) => a.id === 'ACT-2026-12-02'); if (act) { act.state = 'DONE'; act.doneOn = today(); } const ob = (W().obligations || []).find((o) => o.id === 'OBL-2026-21'); if (ob) { ob.state = 'DONE'; ob.doneOn = today(); } UI.toast(`${id} signed by all three trustees: in force. Capital Valuations can be appointed (VAL-2027-01).`); }
        else UI.toast('Signed. Waiting for the others.');
        Tally.refresh();
      } }); });
  Tally.action('rr:remind', (id) => { const r = UI.resolution(id); const p = r.signatures.find((x) => !x.on); UI.toast(`Reminder sent to ${esc(UI.name(p.person))} by WhatsApp and email (closes ${UI.date(r.closesOn, 'short')}).`); });
  Tally.action('rr:new', () => {
    UI.drawer.open({ kicker: 'Round robin', title: 'New written trustee resolution', subtitle: 'Sent to all three trustees with the exact text and a closing date. Valid only when every trustee signs (PMR 14(4)(b)).',
      fields: [{ name: 'text', label: 'Exact text', type: 'textarea', placeholder: 'e.g. Approve Fixit Gutters R1,900 for the block D gutters (WO-2026-023).' }, { name: 'rule', label: 'Rule relied on', value: 'PMR 14(4)(b)' }, { name: 'closes', label: 'Closes on', type: 'date', value: addDays(today(), 5) }, { name: 'via', label: 'Send by', type: 'select', options: ['Email with WhatsApp reminder', 'Email', 'WhatsApp'] }],
      submit: 'Send to the trustees', onSubmit: (v) => { if (!v.text || v.text.length < 15) { UI.toast('Write the exact text: it is what each trustee signs.', 'amber'); return false; }
        const w = W(); const n = w.resolutions.filter((r) => /^TR-2026-/.test(r.id)).length + 1; const id = `TR-2026-${String(n).padStart(2, '0')}`;
        w.resolutions.push({ id, date: today(), body: 'TRUSTEES', kind: 'ROUND_ROBIN', text: v.text, rule: v.rule, state: 'OPEN', closesOn: v.closes, channel: v.via, signatures: w.trusteeBoard.terms.filter((t) => t.state === 'IN_OFFICE').map((t) => ({ person: t.person, on: t.person === Tally.personId() ? `${today()}T08:00` : null, reply: t.person === Tally.personId() ? 'I agree to the resolution as worded.' : null })) });
        UI.toast(`${id} sent; you signed as proposer.`); Tally.go(`#/S53-resolution/${enc(id)}`); } });
  });
  Tally.action('res:supersede', (id) => { const r = UI.resolution(id);
    UI.drawer.open({ kicker: id, title: 'Supersede this resolution', subtitle: 'The new one is drafted as a round robin; the old one becomes "superseded" when the new one is in force.', fields: [{ name: 'text', label: 'New text', type: 'textarea', value: r.text }, { name: 'why', label: 'Why', type: 'textarea' }],
      submit: 'Draft the replacement', onSubmit: (v) => { const w = W(); const n = w.resolutions.filter((x) => /^TR-2026-/.test(x.id)).length + 1; const nid = `TR-2026-${String(n).padStart(2, '0')}`; w.resolutions.push({ id: nid, date: today(), body: 'TRUSTEES', kind: 'ROUND_ROBIN', text: v.text, rule: r.rule, supersedes: id, state: 'OPEN', closesOn: addDays(today(), 7), channel: 'Email', signatures: w.trusteeBoard.terms.filter((t) => t.state === 'IN_OFFICE').map((t) => ({ person: t.person, on: null, reply: null })), note: v.why }); UI.toast(`${nid} drafted to replace ${id}.`); Tally.go(`#/S53-resolution/${enc(nid)}`); } }); });

  /* ---------- S54 Trustee meeting ---------- */
  const dueItems = () => {
    const w = W();
    return [
      { id: 'i1', text: 'December pack P-2026-12 and both reconciliations', ref: 'P-2026-12', why: 'Month-end (PMR 9(a)-(c))' },
      { id: 'i2', text: 'Section 12: December levy unpaid; final notice on 11 Jan if January is missed', ref: 'ARR-2026-012', why: 'Arrears case, CP-2026 step 2' },
      { id: 'i3', text: 'Section 7: instalment 2 of AOD-2026-001 due 7 Jan', ref: 'AOD-2026-001', why: 'Condition in TM-2026-11/3' },
      { id: 'i4', text: 'Close claim CLM-2026-002 (control account at zero)', ref: 'CLM-2026-002', why: 'Open claim' },
      { id: 'i5', text: 'Clearance certificate CLR-2026-001 (section 1): resolution to sign', ref: 'CLR-2026-001', why: 'Two trustees sign on a resolution' },
      { id: 'i6', text: 'Draft budgets FY2027/28 and reserve test', ref: 'BUD-2027-28-ADMIN-DRAFT', why: 'OBL-2027-02, due 31 Jan' },
      { id: 'i7', text: 'Fidelity cover above the minimum for the 1 Apr renewal', ref: 'FID-2027-28-EST', why: 'OBL-2027-03 at risk' },
      { id: 'i8', text: 'Interim increase decision (draft +10.7%, cap 10%)', ref: 'OBL-2027-04', why: 'By 28 Feb (PMR 21(3)(b))' },
      { id: 'i9', text: 'Rule 15: CSOS certificate status; CON-2026-006 waiting', ref: 'RA-2026-01', why: 'Rule change' },
      { id: 'i10', text: 'Review TM-2026-08/2 (stale standing resolution)', ref: 'TM-2026-08/2', why: 'Law check' },
      { id: 'i11', text: 'Payments over the D1 cap: none waiting', ref: null, why: 'Delegations TR-2026-08' },
      { id: 'i12', text: 'Records request AR-2026-004 answered?', ref: 'AR-2026-004', why: 'Due 24 Dec' },
    ];
  };
  Tally.screen({
    id: 'S54-trustee-meeting', title: 'Trustee meeting', defaultParam: 'tm-2027-01',
    journeys: ['J1 The levy month (decisions at the monthly meeting)', 'J2 The burst geyser (TM-2026-11/2)', 'J4 One missed levy (TM-2026-11/3)'],
    concepts: ['Meeting (TRUSTEE)', 'Agenda assembled from what is due', 'Interest declaration and recusal', 'Interim resolution (inquorate)'],
    persona: 'Lerato Mokoena, chair: sends the agenda 7 days before; Pieter and Anele bring their items.',
    rules: ['PMR 11(1) 7 days\' notice', 'PMR 13(1) quorum 50%, two', 'PMR 8(2) interests', 'PMR 14 casting vote', 'PMR 13(4) interim resolutions'],
    reads: ['meetings (TRUSTEE)', 'resolutions', 'actions', 'arrearsCases', 'claims', 'obligations'],
    notes: 'TM-2027-01 (Thu 28 Jan) is planned: Tally has assembled the agenda from what is due, each item with its evidence. Tick or untick items and "Send the agenda" (by 21 Jan). "Declare an interest" records a recusal. Switch to TM-2026-11 to see a held meeting with its five resolutions and actions.',
    render(ctx) {
      const w = W(); const id = PU(ctx, 'tm-2027-01');
      const tms = w.meetings.filter((m) => m.kind === 'TRUSTEE');
      const mt = tms.find((m) => m.id === id) || tms.find((m) => m.id === 'TM-2027-01');
      const seg = `<div class="row mb-2">${UI.seg(['TM-2027-01', 'TM-2026-11', 'TM-2026-10', 'TM-2026-09'].map((x) => ({ label: x, go: `#/S54-trustee-meeting/${enc(x)}`, active: x === mt.id })))}</div>`;
      const board = w.trusteeBoard;
      if (mt.state === 'PLANNED') {
        const g = gs(); if (!g.tmAgenda) g.tmAgenda = Object.fromEntries(dueItems().map((i) => [i.id, true]));
        const items = dueItems(); const extra = (mt.draftAgenda || []).filter((t) => /^Review /.test(t));
        return UI.pageHeader({ crumbs: meetingCrumbs('Trustee meeting'), kicker: `S54 · ${mt.id}`, title: `Trustee meeting, ${UI.date(mt.date, 'long')}`, subtitle: `${mt.time} · ${esc(mt.place)}. Agenda to the trustees by ${UI.date(mt.noticeDueBy, 'long')} (7 days, PMR 11(1)).`,
          status: g.tmAgendaSentOn ? UI.badge(`Agenda sent ${UI.date(g.tmAgendaSentOn, 'short')}`, 'green') : UI.badge('PLANNED'),
          actions: [{ label: g.tmAgendaSentOn ? 'Agenda sent' : 'Send the agenda…', kind: 'primary', action: 'tm:send', disabled: !!g.tmAgendaSentOn }, { label: 'Declare an interest…', action: 'tm:interest' }, { label: 'Add an item…', action: 'tm:add' }] }) + seg +
          UI.stats([{ label: 'Days to the meeting', value: String(left(mt.date)), size: 'xl', dark: true, sub: 'no meeting on 31 Dec (agreed at TM-2026-11)' }, { label: 'Agenda by', value: UI.date(mt.noticeDueBy, 'short'), tone: 'amber', sub: `${left(mt.noticeDueBy)} days` }, { label: 'Items', value: String(Object.values(g.tmAgenda).filter(Boolean).length + extra.length), sub: 'assembled from what is due' }, { label: 'Quorum', value: '2 of 3', sub: esc(board.quorumRule) }]) +
          `<div class="split mt-3"><div>${UI.sectionLabel('Agenda assembled from what is due', 'untick to leave an item off')}${UI.table({ columns: [{ label: '', render: (i) => `<input type="checkbox" data-tmitem="${i.id}" ${g.tmAgenda[i.id] ? 'checked' : ''}>`, width: '28px' }, { label: 'Item', render: (i) => `<b>${esc(i.text)}</b><div class="tiny muted">${esc(i.why)}</div>` }, { label: 'Evidence', render: (i) => (i.ref ? UI.ref(i.ref) : '') }], rows: items })}
            ${extra.length ? UI.sectionLabel('Added from the register') + UI.checklist(extra.map((t) => ({ done: true, label: esc(t) }))) : ''}</div>
            <div class="stack">${UI.card({ label: 'Trustees', body: board.terms.filter((t) => t.state === 'IN_OFFICE').map((t) => `<div class="row between"><span>${esc(UI.name(t.person))} <span class="muted small">${esc(t.office.toLowerCase())}</span></span>${(t.interestsDeclared || []).length ? UI.badge('Interest: Volt Electrical', 'amber') : ''}</div>`).join('') + `<div class="small muted mt-1">${esc(board.castingVote)}</div>` })}
            ${UI.callout('blue', '<b>If only one trustee comes,</b> the meeting is inquorate: decisions are interim and have no effect until confirmed at a quorate meeting (PMR 13(4)).')}</div></div>`;
      }
      const res = mt.resolutions.map((x) => UI.resolution(x)); const acts = w.actions.filter((a) => mt.resolutions.includes(a.resolution));
      return UI.pageHeader({ crumbs: meetingCrumbs('Trustee meeting'), kicker: `S54 · ${mt.id}`, title: `Trustee meeting, ${UI.date(mt.date, 'long')}`, subtitle: esc(mt.note || ''), status: `${UI.badge('MINUTES_DISTRIBUTED')} ${mt.minutes ? UI.docChip(mt.minutes.document) : ''}`, actions: [{ label: 'Minutes', go: `#/S51-minutes/${enc(mt.id)}` }] }) + seg +
        UI.stats([{ label: 'Present', value: `${mt.present.length} of 3`, dark: true, sub: mt.present.map(UI.name).join(', ') }, { label: 'Resolutions', value: String(res.length), sub: `${res.filter((r) => r.state === 'IN_FORCE').length} still in force` }, { label: 'Actions', value: String(acts.length), sub: `${acts.filter((a) => a.state !== 'DONE').length} open` }, { label: 'Minutes sent', value: mt.minutes ? UI.date(mt.minutes.distributedOn, 'short') : '—', tone: 'green', sub: mt.minutes ? `${UI.daysBetween(mt.date, mt.minutes.distributedOn)} days after` : '' }]) +
        `<div class="split mt-3"><div>${mt.agenda ? UI.sectionLabel('Agenda') + `<ol class="small">${mt.agenda.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}${UI.sectionLabel('Resolutions')}${res.map((r) => UI.card({ label: r.id, title: esc(r.text.slice(0, 140)) + (r.text.length > 140 ? '…' : ''), go: `#/S53-resolution/${enc(r.id)}`, right: stateBadge(r.state), body: `<span class="small muted">${esc((r.votes || {}).note || '')}</span> ${UI.rule(r.rule)}` })).join('')}</div>
        <div>${UI.sectionLabel('Actions')}${UI.checklist(acts.map((x) => ({ done: x.state === 'DONE', label: esc(x.text), who: x.owner, due: x.due })))}${(mt.interests || []).length ? UI.callout('amber', mt.interests.map((i) => `${esc(UI.name(i.person))} declared an interest in ${esc(i.item)} and left the room.`).join(' ')) : UI.callout('green', 'No interests declared.')}</div></div>`;
    },
    mount(el) { el.querySelectorAll('[data-tmitem]').forEach((c) => c.addEventListener('change', () => { gs().tmAgenda[c.dataset.tmitem] = c.checked; })); },
  });
  Tally.action('tm:send', () => { const g = gs(); const n = Object.values(g.tmAgenda || {}).filter(Boolean).length; UI.confirm({ title: 'Send the agenda for TM-2027-01?', body: `<p>${n} items with their evidence, to Pieter van Wyk and Anele Dube by email; owners may ask to attend as observers (PMR 11(3)).</p>`, confirm: 'Send', onConfirm: () => { g.tmAgendaSentOn = today(); UI.toast(`Agenda sent: ${n} items, ${left('2027-01-28')} days ahead (7 required).`); Tally.refresh(); } }); });
  Tally.action('tm:interest', () => { UI.drawer.open({ kicker: 'TM-2027-01', title: 'Declare an interest', fields: [{ name: 'who', label: 'Trustee', type: 'select', options: W().trusteeBoard.terms.filter((t) => t.state === 'IN_OFFICE').map((t) => [t.person, UI.name(t.person)]), value: Tally.personId() }, { name: 'item', label: 'Item or supplier', placeholder: 'e.g. Volt Electrical (walkway lights)' }, { name: 'nature', label: 'Nature of the interest', type: 'textarea' }], after: UI.callout('blue', 'The trustee leaves the room for that item and does not vote (PMR 8(2)); the register of trustees records it.'), submit: 'Record', onSubmit: (v) => { if (!v.item) { UI.toast('Name the item.', 'amber'); return false; } const t = W().trusteeBoard.terms.find((x) => x.person === v.who); t.interestsDeclared = (t.interestsDeclared || []).concat([{ date: today(), meeting: 'TM-2027-01', item: v.item }]); UI.toast(`Interest recorded: ${esc(UI.name(v.who))} recuses on ${esc(v.item)}.`); Tally.refresh(); } }); });
  Tally.action('tm:add', () => { UI.drawer.open({ kicker: 'TM-2027-01', title: 'Add an agenda item', fields: [{ name: 'text', label: 'Item' }], submit: 'Add', onSubmit: (v) => { if (!v.text) return false; W().meetings.find((m) => m.id === 'TM-2027-01').draftAgenda.push('Review ' + v.text.replace(/^Review /, '')); UI.toast('Added.'); Tally.refresh(); } }); });


  /* ---------- S55 Rules library ---------- */
  const FLAGS = { 1: 'Consent with conditions', 3: 'Use of common property', 4: 'Consent needed', 5: 'Consent needed', 12: 'Owner\'s obligation (tenants)', 9: 'Safety' };
  Tally.screen({
    id: 'S55-rules', title: 'Rules library',
    journeys: ['J4 (tenant receives the rules)', 'C10 Rules and conduct: what the rules say when a neighbour complains'],
    concepts: ['RuleSet (management: PMR; conduct: Mopanie 2019)', 'Rule', 'Certificate (STSMA s10)', 'RuleAmendment (pending)'],
    persona: 'Lerato Mokoena, chair, and any owner or occupier (the rules are free to them).',
    rules: ['STSMA s10(2)-(5)', 'STSMA s10(6) delivery', 'PMR 27(5)-(6) on request, 5 days, free', 'STSMA s10(7)-(8) fines need a rule'],
    reads: ['rules.managementRules', 'rules.conductRules', 'ruleAmendments', 'occupancies.rulesDeliveredOn'],
    notes: 'The rules in force: the prescribed management rules (unchanged) and Mopanie\'s conduct rules certified by CSOS in 2019, consolidated and searchable. Rule 15 (solar) is shown as passed but not in force: it cannot be applied until CSOS certifies it. There is no fining rule, so the trustees cannot fine anyone; Tally says so wherever a fine might come up. Search filters as you type; "Deliver the rules" sends them to a new occupier and records it.',
    render(ctx) {
      const w = W(); const cr = w.rules.conductRules; const mr = w.rules.managementRules;
      const undelivered = w.occupancies.filter((o) => o.basis !== 'OWNER' && !o.rulesDeliveredOn);
      return UI.pageHeader({ crumbs: rulesCrumbs(), kicker: 'S55 · rules library', title: 'What the rules say',
        subtitle: `${cr.items.length} conduct rules in force (certified ${UI.date(cr.certifiedOn, 'long')}), the prescribed management rules, and one change at CSOS.`,
        actions: [{ label: 'Ask a question', kind: 'primary', go: '#/S60-ask' }, { label: 'Deliver the rules…', action: 'rules:deliver' }, { label: 'Propose a rule change…', action: 'ra:new' }] }) +
        UI.stats([
          { label: 'Conduct rules in force', value: String(cr.items.length), dark: true, sub: `CSOS certificate ${UI.date(cr.certifiedOn, 'short')}` },
          { label: 'Waiting for CSOS', value: '1', tone: 'amber', sub: 'rule 15 (solar), RA-2026-01', go: '#/S56-rule-change/ra-2026-01' },
          { label: 'Fining rule', value: 'None', tone: 'red', sub: 'no fines can be imposed (STSMA s10(7)-(8))' },
          { label: 'Tenants without the rules', value: String(undelivered.length), tone: undelivered.length ? 'amber' : 'green', sub: undelivered.length ? undelivered.map((o) => 'section ' + UI.secNo(o.section)).join(', ') : 'all delivered (s10(6))' },
        ]) +
        `<div class="split mt-3"><div><div class="row between">${UI.sectionLabel('Conduct rules, consolidated')}<input class="input" id="rule-search" placeholder="Search: pets, noise, parking…" style="max-width:260px"></div>` +
        `<div id="rule-list">${cr.items.map((r) => `<div class="card mb-1" data-rule="${esc((r.title + ' ' + r.text).toLowerCase())}"><div class="card-body"><div class="row between"><div class="h3"><span class="mono muted">${r.no}.</span> ${esc(r.title)}</div><div class="row">${r.pcr ? `<span class="chip rule">${esc(r.pcr)}</span>` : '<span class="chip">Mopanie\'s own</span>'}${FLAGS[r.no] ? UI.badge(FLAGS[r.no], 'blue') : ''}</div></div><div class="small mt-1">${esc(r.text)}</div></div></div>`).join('')}
          ${cr.pending.map((p) => `<div class="card mb-1 tone-amber" data-rule="${esc(p.title.toLowerCase())} solar inverter battery"><div class="card-body"><div class="row between"><div class="h3"><span class="mono muted">${p.no}.</span> ${esc(p.title)}</div>${UI.badge('Passed, not in force', 'amber')}</div><div class="small mt-1">${esc(w.ruleAmendments.find((a) => a.id === p.amendment).wording)}</div><div class="small warn-text mt-1">Cannot be applied until CSOS issues the certificate (STSMA s10(5)). ${UI.ref(p.amendment)}</div></div></div>`).join('')}</div></div>` +
        `<div class="stack">${UI.card({ label: 'Management rules', title: 'Prescribed Management Rules', body: `<p class="small">${esc(mr.source)}</p>${UI.dl([['To change', esc(mr.changeNeeds)], ['Note', esc(mr.note)]])}` })}
          ${UI.card({ label: 'Conduct rules', title: 'Certificate', body: UI.dl([['Source', esc(cr.source)], ['Certified', UI.date(cr.certifiedOn)], ['Certificate', UI.docChip(cr.certificate)], ['To change', esc(cr.changeNeeds)], ['Fines', `<span class="neg">${esc(cr.fines)}</span>`]]) })}
          ${UI.card({ label: 'Delivered to', body: UI.table({ dense: true, columns: [{ label: 'Sec', render: (o) => UI.secNo(o.section) }, { label: 'Occupier', render: (o) => esc(UI.name(o.occupant)) }, { label: 'Rules', render: (o) => (o.rulesDeliveredOn ? UI.date(o.rulesDeliveredOn, 'short') : `<span class="warn-text">not yet</span>`) }], rows: w.occupancies.filter((o) => o.basis !== 'OWNER') }) })}
          ${UI.callout('blue', 'Owners and occupiers get the rules free within 5 days of asking (PMR 27(5)-(6)). Every new owner and occupier gets them (STSMA s10(6)).')}</div></div>`;
    },
    mount(el) { const i = el.querySelector('#rule-search'); if (i) i.addEventListener('input', () => { const q = i.value.toLowerCase(); el.querySelectorAll('[data-rule]').forEach((c) => { c.style.display = c.dataset.rule.includes(q) ? '' : 'none'; }); }); },
  });
  Tally.action('rules:deliver', () => { const occ = W().occupancies.filter((o) => o.basis !== 'OWNER');
    UI.drawer.open({ kicker: 'Rules', title: 'Deliver the rules', fields: [{ name: 'occ', label: 'To', type: 'select', options: occ.map((o) => [o.id, `Section ${UI.secNo(o.section)} · ${UI.name(o.occupant)}${o.rulesDeliveredOn ? ' (had them ' + UI.date(o.rulesDeliveredOn, 'short') + ')' : ''}`]) }, { name: 'how', label: 'How', type: 'select', options: ['Email', 'WhatsApp (PDF)', 'By hand'] }],
      after: UI.callout('green', 'Sent: management rules, consolidated conduct rules, the 2019 certificate and a note that rule 15 is pending. No charge.'),
      submit: 'Send and record', onSubmit: (v) => { const o = W().occupancies.find((x) => x.id === v.occ); o.rulesDeliveredOn = today(); UI.toast(`Rules delivered to ${esc(UI.name(o.occupant))} by ${v.how.toLowerCase()}; recorded.`); Tally.refresh(); } }); });

  /* ---------- S56 Rule change ---------- */
  const UNDESIRABLE = [[/fine|penalt/i, 'A fine needs a fining rule approved by CSOS, smaller than the monthly levy, after warnings and a hearing.'], [/access|gate|remote|tag/i, 'Denying access to a section or common property is not allowed (CSOS PD 2025).'], [/vote/i, 'Voting rights can only be limited as the Act allows (unpaid orders).'], [/arrear/i, 'Rules may not punish arrears beyond interest and the PMR 25 steps.'], [/water|electric|switch off/i, 'Services may not be cut off by the body corporate.']];
  Tally.screen({
    id: 'S56-rule-change', title: 'Rule change', defaultParam: 'ra-2026-01',
    journeys: ['C10 A rule change from the AGM floor to the s10 certificate'],
    concepts: ['RuleAmendment (DRAFT → NOTICED → PASSED → LODGED → UNDER_QA → CERTIFIED)', 'Form B', 'Certificate', 'Undesirable-rule pre-check'],
    persona: 'Lerato Mokoena, chair: lodged Form B and answered the CSOS referral.',
    rules: ['STSMA s10(2)(a) unanimous (management)', 'STSMA s10(2)(b) special (conduct)', 'STSMA s10(3)-(5)', 'CSOS Act s59(b) Form B in 10 days', 'PD 2025 undesirable rules'],
    reads: ['ruleAmendments', 'resolutions["SGM-2026-01/1"]', 'consents["CON-2026-006"]', 'documents'],
    notes: 'RA-2026-01 (rule 15, solar) passed on 22 Oct with 85.3% by value and 83.3% by number, was lodged on 30 Oct (8 days, inside 10), referred back on 26 Nov and relodged on 4 Dec. It waits for the certificate; Tally checks on 15 Jan. "Record the certificate" puts the rule in force from its date, starts the 7-business-day clock to tell owners and frees CON-2026-006. "Propose a rule change" drafts a new one and runs the undesirable-rule pre-check as you type.',
    render(ctx) {
      const w = W(); const id = PU(ctx, 'ra-2026-01');
      const ra = w.ruleAmendments.find((x) => x.id === id) || w.ruleAmendments[0];
      const res = ra.passedAt ? UI.resolution(ra.passedAt) : null;
      const lodgeDays = ra.formB ? UI.daysBetween(ra.passedOn, ra.formB.lodgedOn) : null;
      const STEPS = ['DRAFT', 'NOTICED', 'PASSED', 'LODGED', 'UNDER_QA', 'CERTIFIED', 'OWNERS_TOLD'];
      const at = STEPS.indexOf(ra.state === 'UNDER_QA' ? 'UNDER_QA' : ra.state);
      const tl = (ra.steps || []).map((s) => ({ date: s.on, title: esc(s.what), ref: s.ref && !s.ref.startsWith('DOC-') ? s.ref : null, docs: s.document ? [s.document] : s.ref && s.ref.startsWith('DOC-') ? [s.ref] : null, tone: 'green' }));
      if (ra.state === 'UNDER_QA') tl.push({ date: ra.nextCheck, title: 'Tally checks CSOS Connect for the certificate', future: true, tone: 'blue' });
      if (ra.certifiedOn) tl.push({ date: ra.certifiedOn, title: `Certificate ${esc(ra.certificateNo)} recorded: rule 15 in force`, tone: 'green' }, { date: ra.tellBy, title: 'Owners and occupiers told; consolidated rules delivered', future: !ra.toldOn, tone: 'amber' });
      return UI.pageHeader({ crumbs: rulesCrumbs('Rule change'), kicker: `S56 · ${ra.id} · conduct rule ${ra.rule}`, title: esc(ra.title),
        subtitle: esc(ra.why || ''), status: `${UI.badge(ra.state === 'UNDER_QA' ? 'At CSOS quality assurance' : ra.state.replace(/_/g, ' ').toLowerCase(), ra.state === 'CERTIFIED' ? 'green' : ra.state === 'DRAFT' ? 'grey' : 'violet')} ${res ? UI.ref(res.id) : ''} ${ra.formB ? `<span class="chip">${esc(ra.formB.csosRef)}</span>` : ''}`,
        actions: [ra.state === 'UNDER_QA' ? { label: 'Record the certificate…', kind: 'primary', action: 'ra:cert', arg: ra.id } : null, ra.state === 'CERTIFIED' && !ra.toldOn ? { label: 'Tell owners and deliver rules', kind: 'primary', action: 'ra:tell', arg: ra.id } : null, { label: 'Propose a rule change…', action: 'ra:new' }].filter(Boolean) }) +
        (w.ruleAmendments.length > 1 ? `<div class="row mb-2">${UI.seg(w.ruleAmendments.map((x) => ({ label: x.id, go: `#/S56-rule-change/${enc(x.id)}`, active: x.id === ra.id })))}</div>` : '') +
        UI.stats([
          { label: 'Special resolution', value: res ? '85.3%' : '—', dark: true, sub: res ? 'by value; 83.3% by number (needs 75% of both)' : 'not yet voted' },
          { label: 'Form B lodged', value: lodgeDays != null ? `${lodgeDays} days` : '—', tone: 'green', sub: 'after the vote; limit 10 days (CSOS Act s59(b))' },
          { label: 'At CSOS since', value: ra.formB ? UI.date(ra.formB.relodgedOn, 'short') : '—', sub: ra.formB ? `${UI.daysBetween(ra.formB.relodgedOn, today())} days since relodging · ${UI.daysBetween(ra.formB.lodgedOn, today())} since first lodging` : '' },
          { label: 'In force', value: ra.certifiedOn ? UI.date(ra.certifiedOn, 'short') : 'Not yet', tone: ra.certifiedOn ? 'green' : 'amber', sub: ra.certifiedOn ? 'from the certificate date' : 'only from the certificate (s10(5))' },
        ]) +
        `<div class="row mt-2" style="gap:4px">${STEPS.map((s, i) => `<span class="badge ${i < at ? 'green' : i === at ? 'violet' : 'grey'}">${i + 1}. ${s.replace(/_/g, ' ').toLowerCase()}</span>`).join('<span class="muted">→</span>')}</div>` +
        `<div class="split mt-3"><div>${UI.sectionLabel('Exact wording')}<div class="card"><div class="card-body" style="font-family:var(--font-display);font-size:16px;line-height:1.55">${esc(ra.wording)}</div></div>${UI.sectionLabel('What happened')}${UI.timeline(tl)}</div>
          <div class="stack">${ra.formB ? UI.card({ label: 'Form B pack', title: 'What CSOS asked for', body: UI.checklist(ra.formB.attachments.map((x) => ({ done: true, label: esc(x) }))) + '<div class="small muted mt-1">Referred back 26 Nov for the consolidated rules and the signed attendance register; both sent 4 Dec, within 30 business days.</div>' }) : ''}
          ${UI.card({ label: 'Pre-check', title: 'Undesirable-rule check', body: (() => { const hits = UNDESIRABLE.filter(([re]) => re.test(ra.wording)); return hits.length ? hits.map(([, t]) => UI.callout('amber', esc(t))).join('') : UI.callout('green', 'Nothing CSOS lists as undesirable: consent with reasonable conditions, owner pays, insurer told.'); })() })}
          ${UI.card({ label: 'Waiting on this rule', body: `<div class="row between"><span>${UI.ref('CON-2026-006')} section 23 inverter</span>${UI.badge(ra.certifiedOn ? 'Can be decided' : 'On hold', ra.certifiedOn ? 'green' : 'amber')}</div>` })}</div></div>`;
    },
  });
  Tally.action('ra:cert', (id) => { const ra = W().ruleAmendments.find((x) => x.id === id);
    UI.drawer.open({ kicker: id, title: 'Record the CSOS certificate', subtitle: 'The rule takes effect from the certificate date (STSMA s10(5)).', fields: [{ name: 'on', label: 'Certificate date', type: 'date', value: today() }, { name: 'no', label: 'Certificate number', value: 'CSOS/GP/RC/2026/08814' }, { name: 'file', label: 'Certificate (PDF)', type: 'file' }],
      submit: 'Record and bring into force', onSubmit: (v) => { ra.state = 'CERTIFIED'; ra.certifiedOn = v.on; ra.certificateNo = v.no; ra.tellBy = addBiz(v.on, 7); const c = W().consents.find((x) => x.id === 'CON-2026-006'); if (c) { c.state = 'REQUESTED'; c.waitingFor = 'Trustees\' decision under rule 15'; } W().rules.conductRules.items.push({ no: 15, title: ra.title, text: ra.wording, certified: v.on }); W().rules.conductRules.pending = []; W().documents.push({ id: 'DOC-RULES-CERT-2026', title: 'CSOS certificate: conduct rule 15', kind: 'RULES', date: v.on, retention: 'PERMANENT', access: 'MEMBERS', link: id, file: v.file || 'csos-certificate-rule-15.pdf' }); UI.toast(`Rule 15 in force from ${UI.date(v.on)}. Tell owners by ${UI.date(ra.tellBy)} (7 business days). CON-2026-006 can now be decided.`); Tally.refresh(); } }); });
  Tally.action('ra:tell', (id) => { const ra = W().ruleAmendments.find((x) => x.id === id); ra.toldOn = today(); ra.state = 'OWNERS_TOLD'; UI.toast('Owners and occupiers told; consolidated rules sent to 31 people (simulated).'); Tally.refresh(); });
  Tally.action('ra:new', () => {
    UI.drawer.open({ kicker: 'Rules', title: 'Propose a rule change', subtitle: 'Draft → trustees approve the wording → 30 days\' notice with the exact wording → vote → Form B in 10 days → CSOS certificate.',
      fields: [{ name: 'kind', label: 'Which rules', type: 'radio', options: [['CONDUCT', 'Conduct rule: special resolution (75% by value and number)'], ['MANAGEMENT', 'Management rule: unanimous resolution']] }, { name: 'title', label: 'Title', placeholder: 'e.g. Short-term letting' }, { name: 'wording', label: 'Exact wording', type: 'textarea', placeholder: 'An owner may let a section for less than 30 days only…' }],
      after: '<div id="ra-check" class="mt-2"></div>',
      onOpen: (d) => { const f = d.querySelector('form'); const box = d.querySelector('#ra-check'); const upd = () => { const t = (UI.formValues(f).wording || '') + ' ' + (UI.formValues(f).title || ''); const hits = UNDESIRABLE.filter(([re]) => re.test(t)); box.innerHTML = t.trim().length < 5 ? '' : hits.length ? hits.map(([, x]) => UI.callout('red', '<b>Pre-check:</b> ' + esc(x))).join('') : UI.callout('green', 'Pre-check: nothing on the CSOS undesirable list.'); }; f.addEventListener('input', upd); },
      submit: 'Save the draft', onSubmit: (v) => { if (!v.title || !v.wording) { UI.toast('Give a title and the exact wording.', 'amber'); return false; } const w = W(); const id = `RA-2027-0${w.ruleAmendments.filter((x) => /2027/.test(x.id)).length + 1}`; w.ruleAmendments.push({ id, kind: v.kind === 'CONDUCT' ? 'CONDUCT_RULE_ADD' : 'MANAGEMENT_RULE_CHANGE', rule: v.kind === 'CONDUCT' ? 16 : '—', title: v.title, wording: v.wording, state: 'DRAFT', why: `Drafted ${UI.date(today(), 'short')}; for the AGM 2027 agenda (30 days\' notice).`, steps: [{ on: today(), what: 'Draft saved' }] }); UI.toast(`${id} drafted. Add it to the AGM 2027 agenda in the builder.`); Tally.go(`#/S56-rule-change/${enc(id)}`); } });
  });

  /* ---------- S57 Consents ---------- */
  const CK = { PET: 'Pet', ALTERATION: 'Alteration', INSTALLATION: 'Installation', PARKING: 'Parking', APPEARANCE: 'Appearance' };
  Tally.screen({
    id: 'S57-consents', title: 'Consents',
    journeys: ['C10 Permissions with written conditions'],
    concepts: ['Consent (REQUESTED → GRANTED | REFUSED | ON_HOLD → WITHDRAWN)', 'Condition (with reference image)', 'Resolution'],
    persona: 'The trustees decide by resolution; Lerato sends the letter with the conditions and the reference image.',
    rules: ['Conduct rule 1 (pets: not unreasonably withheld)', 'Conduct rules 4, 5', 'STA s24 extensions', 'Zelrich (conditions as evidence)'],
    reads: ['consents', 'resolutions', 'ruleAmendments'],
    notes: 'Each consent is a small file: request, decision by resolution, written conditions, validity, and withdrawal on breach. CON-2026-006 (section 23 inverter) is held until rule 15 is certified; the patio enclosure was refused because it would extend the section. "New request" takes a photo or plan by drag and drop; "Withdraw" on a granted consent needs a resolution and notice.',
    render() {
      const w = W(); const cs = w.consents.slice().sort((a, b) => String(b.decidedOn || b.requestedOn).localeCompare(String(a.decidedOn || a.requestedOn)));
      return UI.pageHeader({ crumbs: rulesCrumbs('Consents'), kicker: 'S57 · consents', title: 'Permissions, with their conditions in writing', subtitle: `${cs.filter((c) => c.state === 'GRANTED').length} in force, ${cs.filter((c) => c.state === 'ON_HOLD').length} on hold, ${cs.filter((c) => c.state === 'REFUSED').length} refused.`, actions: [{ label: 'New request…', kind: 'primary', action: 'con:new' }] }) +
        UI.stats([{ label: 'Granted', value: String(cs.filter((c) => c.state === 'GRANTED').length), dark: true, sub: 'pets in sections 6 and 8' }, { label: 'On hold', value: String(cs.filter((c) => c.state === 'ON_HOLD').length), tone: 'amber', sub: 'waiting for rule 15' }, { label: 'Refused', value: String(cs.filter((c) => c.state === 'REFUSED').length), sub: 'patio enclosure (needs STA s24)' }, { label: 'Breaches open', value: '0', tone: 'green', sub: 'no withdrawal pending' }]) +
        `<div class="grid-2 mt-3">${cs.map((c) => UI.card({ label: `${c.id} · ${CK[c.kind] || c.kind} · section ${UI.secNo(c.section)}`, title: esc(c.subject), right: UI.badge(c.state === 'ON_HOLD' ? 'Held' : c.state === 'REQUESTED' ? 'To decide' : c.state.charAt(0) + c.state.slice(1).toLowerCase(), { GRANTED: 'green', REFUSED: 'red', ON_HOLD: 'amber', WITHDRAWN: 'red', REQUESTED: 'blue' }[c.state]),
          body: UI.dl([['Applicant', esc(UI.name(c.applicant)) + (c.coSignedBy ? ` (co-signed by ${esc(UI.name(c.coSignedBy))})` : '')], ['Decision', c.decidedAt ? `${UI.ref(c.decidedAt)} · ${UI.date(c.decidedOn, 'short')}` : c.decidedOn ? UI.date(c.decidedOn, 'short') : `requested ${UI.date(c.requestedOn, 'short')}`], ['Rule', `<span class="chip rule">${esc(c.rule)}</span>`], c.conditions ? ['Conditions', `<ul class="small" style="margin:0;padding-left:18px">${c.conditions.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`] : null, c.waitingFor ? ['Waiting for', `<span class="warn-text">${esc(c.waitingFor)}</span>`] : null, c.note ? ['Note', `<span class="small">${esc(c.note)}</span>`] : null, c.photo ? ['Reference image', `<span class="chip doc"><span class="ic"></span>${esc(c.photo)}</span>`] : null]),
          foot: c.state === 'GRANTED' ? UI.button({ label: 'Withdraw for breach…', size: 'small', kind: 'danger', action: 'con:withdraw', arg: c.id }) : c.state === 'ON_HOLD' || c.state === 'REQUESTED' ? UI.button({ label: 'Decide…', size: 'small', kind: 'primary', action: 'con:decide', arg: c.id }) : '' })).join('')}</div>`;
    },
  });
  Tally.action('con:new', () => { UI.drawer.open({ kicker: 'Consents', title: 'New consent request', fields: [{ name: 'section', label: 'Section', type: 'select', options: W().sections.map((s) => [s.id, `Section ${s.number} · ${UI.ownerName(s.id)}`]) }, { name: 'kind', label: 'Kind', type: 'select', options: Object.entries(CK) }, { name: 'subject', label: 'What is asked', placeholder: 'e.g. Satellite dish on the north balcony' }, { name: 'photo', label: 'Photo, plan or reference image', type: 'file', accept: 'JPG, PNG, PDF' }, { name: 'conds', label: 'Proposed conditions (one per line)', type: 'textarea', value: 'Installed by a qualified installer\nNot visible from the street\nRemoved and made good on sale unless the buyer takes it over' }],
    submit: 'Log the request', onSubmit: (v) => { if (!v.subject) { UI.toast('Say what is asked.', 'amber'); return false; } const w = W(); const id = `CON-2026-0${w.consents.length + 2}`; w.consents.push({ id, kind: v.kind, section: v.section, applicant: (UI.ownership(v.section) || {}).votesThrough, subject: v.subject, state: 'REQUESTED', requestedOn: today(), rule: v.kind === 'PET' ? 'Conduct rule 1' : 'Conduct rule 5', conditions: v.conds.split('\n').filter(Boolean), photo: v.photo || null, waitingFor: 'Trustees\' decision (TM-2027-01 or a round robin)' }); UI.toast(`${id} logged; on the trustees' list to decide.`); Tally.refresh(); } }); });
  Tally.action('con:decide', (id) => { const c = W().consents.find((x) => x.id === id); const ra = W().ruleAmendments.find((x) => x.id === 'RA-2026-01');
    if (c.state === 'ON_HOLD' && /rule 15/i.test(c.rule) && ra.state === 'UNDER_QA') { UI.modal.open({ title: 'Not yet', body: UI.callout('amber', `Rule 15 is passed but not certified, so the trustees cannot consent under it (STSMA s10(5)). Mr Jacobs\'s electrician\'s plan (received 9 Nov) is on file. Record the certificate on ${UI.link('S56-rule-change/ra-2026-01', 'S56')} first.`) }); return; }
    UI.drawer.open({ kicker: id, title: 'Decide the consent', fields: [{ name: 'd', label: 'Decision', type: 'radio', options: [['GRANTED', 'Grant on the conditions'], ['REFUSED', 'Refuse, with reasons']] }, { name: 'conds', label: 'Conditions (one per line)', type: 'textarea', value: (c.conditions || ['Registered electrician\'s CoC on completion', 'Insurer told; any extra premium for the owner']).join('\n') }, { name: 'by', label: 'Decided by', type: 'select', options: [['RR', 'Round robin (all trustees)'], ['TM', 'TM-2027-01']] }],
      submit: 'Record decision', onSubmit: (v) => { c.state = v.d; c.decidedOn = today(); c.conditions = v.conds.split('\n').filter(Boolean); c.waitingFor = null; UI.toast(`${id} ${v.d.toLowerCase()}; letter with conditions sent.`); Tally.refresh(); } }); });
  Tally.action('con:withdraw', (id) => { const c = W().consents.find((x) => x.id === id); UI.confirm({ title: `Withdraw ${id}?`, body: `<p>Consent may be withdrawn when a condition is breached (conduct rule 1).</p>${UI.callout('amber', 'Fair process first: a written notice naming the condition breached, a chance to respond, then a trustee resolution. Tally opens a conduct case to run those steps.')}`, confirm: 'Open a conduct case', onConfirm: () => { Tally.actions['cc:new'] && Tally.actions['cc:new'](c.section); } }); });


  /* ---------- S58 Conduct case ---------- */
  const DUE = [['COMPLAINT', 'Complaint with evidence'], ['FIRST_NOTICE', 'First notice citing the rule'], ['SECOND_NOTICE', 'Second notice, invitation to a hearing'], ['HEARING', 'Hearing: the person\'s side, witnesses'], ['DECISION', 'Decision minuted and sent'], ['FINE', 'Fine (only under a CSOS-approved fining rule)'], ['OUTCOME', 'Compliance, or a CSOS application (s39)']];
  const ccStage = (c) => { if (c.state === 'RESOLVED') return 6; if (c.state === 'FINAL_WARNING') return 4; const n = (c.steps || []).length; return Math.min(n, 3); };
  Tally.screen({
    id: 'S58-conduct-case', title: 'Conduct case', defaultParam: 'cc-2026-002',
    journeys: ['C10 A neighbour complains: fair enforcement, step by step'],
    concepts: ['ConductCase (REPORTED → NOTICED → HEARING → DECIDED → RESOLVED | CSOS)', 'Notice', 'Hearing', 'Fine (needs a fining rule)'],
    persona: 'Lerato Mokoena sends the notices and chairs the hearing; Werner Steyn (section 12) complained.',
    rules: ['Conduct rules 10, 12, 13', 'STSMA s10(3) occupiers bound', 'STSMA s10(7)-(8) fines', 'CSOS Act s39(4)', 'Tshwane noise by-laws'],
    reads: ['conductCases', 'meetings["HEARING-2026-12-01"]', 'resolutions["TR-2026-11"]', 'rules.conductRules'],
    notes: 'CC-2026-002 (loud music, section 13 tenant) went through every step: two letters, a hearing on 1 Dec, a final written warning on 2 Dec. "Propose a fine" shows why Mopanie cannot fine: no fining rule. "Log a complaint" starts a new case with evidence by drag and drop; "Send the next notice" drafts the letter quoting the rule. Barking or music may also be a municipal noise matter; Tally says so.',
    render(ctx) {
      const w = W(); const id = PU(ctx, 'cc-2026-002');
      const c = w.conductCases.find((x) => x.id === id) || w.conductCases[1];
      const st = ccStage(c); const rule = w.rules.conductRules.items.filter((r) => String(c.rule).includes(' ' + r.no) || String(c.rule).includes('rules ' + r.no) || String(c.rule).match(new RegExp('\\b' + r.no + '\\b')));
      const hearing = w.meetings.find((m) => m.kind === 'HEARING' && m.outcome && c.steps.some((s) => s.ref === m.id));
      return UI.pageHeader({ crumbs: rulesCrumbs(c.id), kicker: `S58 · ${c.id} · ${c.kind.toLowerCase()} · section ${UI.secNo(c.section)}`, title: esc(c.facts),
        subtitle: `Respondent ${esc(UI.name(c.respondent))}${c.owner ? ` (owner ${esc(UI.name(c.owner))} copied: rule 12, the owner answers for the tenant)` : ''}. Reported by ${esc(UI.name(c.reportedBy))} on ${UI.date(c.reportedOn, 'short')}.`,
        status: `${UI.badge(c.state === 'FINAL_WARNING' ? 'Final warning given' : c.state === 'RESOLVED' ? 'Resolved' : 'Open', c.state === 'RESOLVED' ? 'green' : c.state === 'FINAL_WARNING' ? 'amber' : 'blue')} <span class="chip rule">${esc(c.rule)}</span>`,
        actions: [{ label: 'Log a complaint…', kind: 'primary', action: 'cc:new' }, c.state !== 'RESOLVED' ? { label: c.state === 'FINAL_WARNING' ? 'Record a further breach…' : 'Send the next notice…', action: 'cc:next', arg: c.id } : null, { label: 'Propose a fine…', kind: 'ghost', action: 'cc:fine', arg: c.id }].filter(Boolean) }) +
        `<div class="row mb-2">${UI.seg(w.conductCases.map((x) => ({ label: `${x.id} · ${x.kind.toLowerCase()}`, go: `#/S58-conduct-case/${enc(x.id)}`, active: x.id === c.id })))}</div>` +
        UI.sectionLabel('Due process', 'every step before any sanction') +
        `<div class="grid-4" style="grid-template-columns:repeat(7,minmax(0,1fr))">${DUE.map(([k, l], i) => `<div class="stat ${k === 'FINE' ? '' : i <= st ? 'tone-green' : ''}" style="padding:10px;${k === 'FINE' ? 'background:#fcefec;border-color:#e9c3bd' : i === st ? 'border:2px solid var(--green-700)' : ''}"><div class="label">${i + 1}</div><div class="small" style="font-weight:600;margin-top:4px">${l}</div><div class="tiny muted mt-1">${k === 'FINE' ? '<span class="neg">Not available: no fining rule</span>' : i < st || (i === st && c.state === 'RESOLVED') ? 'done' : i === st ? 'here now' : 'later'}</div></div>`).join('')}</div>` +
        `<div class="split mt-3"><div>${UI.sectionLabel('The file')}${UI.timeline([{ date: c.reportedOn, title: 'Complaint received', text: `From ${esc(UI.name(c.reportedBy))}`, tone: 'amber' }].concat(c.steps.map((s) => ({ date: s.on, title: esc(s.what), ref: s.ref, tone: /warning|Hearing/.test(s.what) ? 'blue' : 'green' }))).concat(c.reviewOn ? [{ date: c.reviewOn, title: 'Review: close if no further complaint', future: true, tone: 'blue' }] : []))}</div>
          <div class="stack">${UI.card({ label: 'The rules relied on', body: rule.map((r) => `<div class="mb-1"><b>${r.no}. ${esc(r.title)}</b><div class="small">${esc(r.text)}</div></div>`).join('') || `<span class="chip rule">${esc(c.rule)}</span>` })}
          ${hearing ? UI.card({ label: 'Hearing', title: UI.date(hearing.date, 'long'), body: UI.dl([['Trustees', hearing.present.map(UI.name).join(', ')], ['Attended', hearing.attendees.map((a) => `${esc(UI.name(a.person))} <span class="muted small">${esc(a.role)}</span>`).join('<br>')], ['Decision', UI.ref(hearing.outcome)]]) }) : ''}
          ${c.nextIfBreach ? UI.callout('blue', `<b>If it happens again:</b> ${esc(c.nextIfBreach)}`) : ''}
          ${c.kind === 'NOISE' || c.kind === 'PET' ? UI.callout('blue', 'Noise and barking can also be reported to the City of Tshwane under its noise by-laws; the complainant may do both.') : ''}</div></div>`;
    },
  });
  Tally.action('cc:new', (sec) => { UI.drawer.open({ kicker: 'Conduct', title: 'Log a complaint', subtitle: 'Facts and evidence first; the respondent will get the rule and a chance to answer.',
    fields: [{ name: 'section', label: 'About section', type: 'select', value: sec || 'SEC-13', options: W().sections.map((s) => [s.id, `Section ${s.number} · ${UI.occupancy(s.id) ? UI.name(UI.occupancy(s.id).occupant) : UI.ownerName(s.id)}`]) }, { name: 'rule', label: 'Rule', type: 'select', options: W().rules.conductRules.items.map((r) => [`Conduct rule ${r.no}`, `${r.no}. ${r.title}`]) }, { name: 'by', label: 'Complaint from', type: 'select', options: W().ownerships.map((o) => [o.votesThrough, `Section ${UI.secNo(o.section)} · ${UI.name(o.votesThrough)}`]) }, { name: 'facts', label: 'What happened, when', type: 'textarea', placeholder: 'e.g. Dog barking for hours on 12 and 13 Dec while the owner was out' }, { name: 'ev', label: 'Evidence (photo, recording)', type: 'file', accept: 'JPG, MP4, M4A, PDF' }],
    submit: 'Open the case', onSubmit: (v) => { if (!v.facts) { UI.toast('Write down what happened: it is the evidence.', 'amber'); return false; } const w = W(); const id = `CC-2026-00${w.conductCases.length + 1}`; const occ = UI.occupancy(v.section); w.conductCases.push({ id, kind: 'OTHER', section: v.section, respondent: occ ? occ.occupant : (UI.ownership(v.section) || {}).votesThrough, owner: occ && occ.basis !== 'OWNER' ? (UI.ownership(v.section) || {}).votesThrough : null, reportedBy: v.by, reportedOn: today(), rule: v.rule, facts: v.facts, state: 'REPORTED', steps: v.ev ? [{ on: today(), what: `Evidence filed: ${v.ev}` }] : [] }); UI.toast(`${id} opened. Next: the first notice citing ${v.rule}.`); Tally.go(`#/S58-conduct-case/${enc(id)}`); } }); });
  Tally.action('cc:next', (id) => { const c = W().conductCases.find((x) => x.id === id); const n = c.steps.filter((s) => /letter|notice|warning/i.test(s.what)).length;
    const what = c.state === 'FINAL_WARNING' ? 'Further breach recorded; CSOS application for an order prepared (s39(4))' : n === 0 ? `First notice to ${UI.name(c.respondent)} quoting ${c.rule}` : `Second notice with an invitation to a hearing on ${UI.date(addDays(today(), 14))}`;
    UI.drawer.open({ kicker: id, title: c.state === 'FINAL_WARNING' ? 'Record a further breach' : n === 0 ? 'First notice' : 'Second notice and hearing', body: `<div class="paper" style="padding:24px 28px;font-size:14px"><p>Dear ${esc(UI.name(c.respondent))},</p><p>The trustees have received a complaint that ${esc(c.facts.toLowerCase())}</p><p>${esc(c.rule)} says: <i>${esc((W().rules.conductRules.items.find((r) => c.rule.includes(String(r.no))) || {}).text || '')}</i></p><p>${n === 0 ? 'Please make sure this does not happen again. If you see it differently, reply within 7 days.' : `You are invited to a hearing on ${UI.date(addDays(today(), 14), 'long')} at 18:30 to give your side; you may bring a witness.`}</p><p>Lerato Mokoena, for the trustees</p></div>`,
      fields: [{ name: 'how', label: 'Send by', type: 'select', options: ['Email and WhatsApp', 'By hand', 'Email'] }], submit: c.state === 'FINAL_WARNING' ? 'Record' : 'Send', onSubmit: () => { c.steps.push({ on: today(), what }); if (c.state === 'REPORTED') c.state = 'NOTICED'; UI.toast(what + ' (simulated).'); Tally.refresh(); } }); });
  Tally.action('cc:fine', () => { UI.modal.open({ title: 'A fine is not possible here', body: UI.callout('red', '<b>Mopanie\'s conduct rules have no fining rule.</b> Trustees may fine only under a rule approved by CSOS that provides for fines (STSMA s10(7)-(8)), after a warning, a second notice and a hearing, and the fine must be smaller than the monthly levy. A fine imposed without that cannot be charged to the levy account.') + `<p class="small mt-2">What you can do: the final written warning (done for CC-2026-002), then a CSOS application for an order (CSOS Act s39(4)). To be able to fine in future, propose a fining rule on ${UI.link('S56-rule-change', 'Rule change')}.</p>`, actions: [{ label: 'Close' }, { label: 'Draft a fining rule', kind: 'primary', onClick: () => { Tally.actions['ra:new'](); } }] }); });

  /* ---------- S59 Disputes ---------- */
  const DST = ['Internal attempt (s40)', 'Lodged with CSOS', 'Conciliation', 'Adjudication', 'Order', 'Appeal window (30 days)', 'Enforcement (s56)'];
  Tally.screen({
    id: 'S59-disputes', title: 'Disputes',
    journeys: ['J4 From one missed levy to a CSOS order (the contingent application)'],
    concepts: ['Dispute (INTERNAL → LODGED → CONCILIATION → ADJUDICATION → ORDER → APPEAL | ENFORCED | RESOLVED | CONTINGENT)', 'CsosApplication', 'Order'],
    persona: 'The trustees; Pieter holds the section 7 file, Lerato the lodging resolution.',
    rules: ['CSOS Act s38 application', 'CSOS Act s39 prayers', 'CSOS Act s40 internal first', 'CSOS Act s57 appeal (30 days, law)', 'CSOS Act s56 enforcement'],
    reads: ['disputes', 'csosApplications', 'resolutions["TM-2026-11/3"]', 'paymentArrangements'],
    notes: 'DSP-2026-001 is contingent: the CSOS application for section 7 is prepared and held, to be lodged only if the acknowledgement of debt is breached (next instalment 7 Jan). DSP-2026-002 (Mr Steyn and the July adjustment) was settled internally. "Lodge with CSOS" checks for the lodging resolution and the internal attempt; "Record an order" computes the 30-day appeal window.',
    render() {
      const w = W(); const ds = w.disputes;
      const stage = (d) => ({ CONTINGENT: 0, RESOLVED: 0, LODGED: 1, CONCILIATION: 2, ADJUDICATION: 3, ORDER: 5 }[d.state] || 0);
      return UI.pageHeader({ crumbs: rulesCrumbs('Disputes'), kicker: 'S59 · disputes', title: 'Disputes, and where each one stands', subtitle: 'Internal attempt first, with proof; CSOS only on a resolution; every date of the process kept.', actions: [{ label: 'Record an internal dispute…', kind: 'primary', action: 'dsp:new' }] }) +
        UI.stats([{ label: 'Live at CSOS', value: String(ds.filter((d) => ['LODGED', 'CONCILIATION', 'ADJUDICATION', 'ORDER'].includes(d.state)).length), dark: true, sub: 'none lodged this year' }, { label: 'Contingent', value: String(ds.filter((d) => d.state === 'CONTINGENT').length), tone: 'amber', sub: 'section 7, if the AOD is breached' }, { label: 'Settled internally', value: String(ds.filter((d) => d.state === 'RESOLVED').length), tone: 'green', sub: 'section 12, July' }, { label: 'Amount if lodged today', value: UI.money(ds[0].amountIfLodgedToday), sub: 'recomputed on the day of lodging' }]) +
        ds.map((d) => UI.card({ label: `${d.id} · ${d.kind.replace(/_/g, ' ').toLowerCase()} · section ${UI.secNo(d.section)}`, title: esc(d.claim || d.note || ''), right: UI.badge(d.state === 'CONTINGENT' ? 'Contingent, held' : d.state === 'RESOLVED' ? 'Resolved internally' : d.state, d.state === 'RESOLVED' ? 'green' : d.state === 'CONTINGENT' ? 'amber' : 'violet'),
          body: `<div class="row mb-2" style="gap:4px">${DST.map((s, i) => `<span class="badge ${d.state === 'RESOLVED' && i === 0 ? 'green' : i < stage(d) ? 'green' : i === stage(d) && d.state !== 'RESOLVED' ? 'amber' : 'grey'}">${s}</span>`).join('')}</div>` +
            UI.dl([['Parties', d.parties.map((p) => (p === 'SCH-MOPANIE' ? 'Body corporate' : esc(UI.name(p)))).join(' v ')], ['Opened', UI.date(d.opened)], d.basis ? ['Lodging resolution', UI.ref(d.basis)] : null, d.application ? ['Application', UI.ref(d.application)] : null, d.amountNote ? ['Amount', esc(d.amountNote)] : null, d.answer ? ['Answer given', esc(d.answer)] : null, d.outcome ? ['Outcome', esc(d.outcome)] : null, d.route ? ['Route', esc(d.route)] : null, d.order ? ['Order', `${UI.date(d.order.on)} · comply by ${UI.date(d.order.complyBy)} · appeal (on law) until ${UI.date(d.order.appealBy)}`] : null]),
          foot: d.state === 'CONTINGENT' ? UI.buttons([{ label: 'Lodge with CSOS…', size: 'small', kind: 'danger', action: 'dsp:lodge', arg: d.id }, { label: 'Arrangement', size: 'small', go: '#/S24-arrangement/aod-2026-001' }]) : ['LODGED', 'ADJUDICATION'].includes(d.state) ? UI.button({ label: 'Record an order…', size: 'small', kind: 'primary', action: 'dsp:order', arg: d.id }) : '' })).join('');
    },
  });
  Tally.action('dsp:lodge', (id) => { const d = W().disputes.find((x) => x.id === id); const aod = W().paymentArrangements.find((p) => p.id === 'AOD-2026-001');
    UI.modal.open({ title: 'Lodge the CSOS application?', body: UI.checklist([{ done: true, label: 'Lodging resolution', note: 'TM-2026-11/3 authorises the chair and finance trustee' }, { done: true, label: 'Internal attempt with proof (s40)', note: 'Final notice FN-2026-011, offer COM-2026-11-25' }, { state: aod && aod.state === 'CURRENT' ? 'fail' : 'done', label: 'Condition met', note: aod && aod.state === 'CURRENT' ? 'Not met: AOD-2026-001 is current (instalment 1 paid 7 Dec). Lodging now would breach the agreement.' : 'Instalment missed' }]),
      actions: [{ label: 'Cancel' }, { label: 'Lodge anyway (simulated)', kind: 'danger', onClick: () => { if (aod && aod.state === 'CURRENT') { UI.toast('Refused: the condition in TM-2026-11/3 is not met.', 'red'); return; } d.state = 'LODGED'; Tally.refresh(); } }] }); });
  Tally.action('dsp:order', (id) => { const d = W().disputes.find((x) => x.id === id); UI.drawer.open({ kicker: id, title: 'Record the order', fields: [{ name: 'on', label: 'Order date', type: 'date', value: today() }, { name: 'comply', label: 'Comply by', type: 'date', value: addDays(today(), 30) }, { name: 'file', label: 'Order (PDF)', type: 'file' }], submit: 'Record', onSubmit: (v) => { d.state = 'ORDER'; d.order = { on: v.on, complyBy: v.comply, appealBy: addDays(v.on, 30) }; UI.toast(`Order recorded; appeal window to ${UI.date(d.order.appealBy)}.`); Tally.refresh(); } }); });
  Tally.action('dsp:new', () => { UI.drawer.open({ kicker: 'Disputes', title: 'Record an internal dispute', subtitle: 'CSOS will ask what was done to resolve it internally first (CSOS Act s40).', fields: [{ name: 'section', label: 'Section', type: 'select', options: W().sections.map((s) => [s.id, `Section ${s.number} · ${UI.ownerName(s.id)}`]) }, { name: 'claim', label: 'What is disputed', type: 'textarea' }, { name: 'ev', label: 'Letter or email', type: 'file' }], submit: 'Record', onSubmit: (v) => { if (!v.claim) return false; const w = W(); w.disputes.push({ id: `DSP-2026-00${w.disputes.length + 1}`, kind: 'OTHER', section: v.section, parties: [(UI.ownership(v.section) || {}).votesThrough, 'SCH-MOPANIE'], state: 'INTERNAL', opened: today(), claim: v.claim, route: 'Internal first; CSOS (s38) if not resolved' }); UI.toast('Dispute recorded; answer within 14 days and keep the proof.'); Tally.refresh(); } }); });


  /* ---------- S60 Ask (the rules assistant) ---------- */
  const GO_RQ = { 'RQ-01': ['S57-consents', 'Consents'], 'RQ-02': ['S36-incident/inc-2026-031', 'The geyser incident'], 'RQ-03': ['S55-rules', 'Rules library'], 'RQ-04': ['S49-attendance/agm-2027', 'Proxies and attendance'], 'RQ-05': ['S66-access-requests', 'Access requests'], 'RQ-06': ['S56-rule-change/ra-2026-01', 'Rule change RA-2026-01'], 'RQ-07': ['S27-collection-policy', 'Collection policy'] };
  const EXTRA = [
    { id: 'RQ-08', question: 'How much notice for a special resolution?', answer: '30 days\' written notice, with the exact wording of the resolution, to every member (and bondholders who asked). For ordinary business at a general meeting it is 14 days. CSOS PD 2025 reads "30 business days"; Tally plans for the longer reading. For AGM 2027 with the backup-power resolution that means sending by Tue 4 May 2027.', sources: ['STSMA s6(2)', 'PMR 15(1)', 'PD 2025 cl 4.14'], confidence: 'MEDIUM', uncertainty: 'Calendar or business days: the sources conflict [CONFLICT].', go: ['S48-notice/agm-2027', 'Notice'], tags: 'notice days special unanimous resolution period agm sgm meeting how much' },
    { id: 'RQ-09', question: 'Can we charge the downstairs owner an excess?', answer: 'Only the owner whose section the damage came from, and only if the cause was something that owner must maintain. In the geyser case the excess was asked from section 14 (the geyser\'s owner), not section 9 below, under TM-2026-11/2. The excess never goes on the levy account as a levy; it is a separate request with proof.', sources: ['PMR 23(2)(b)', 'TM-2026-11/2', 'POL-2026-27'], confidence: 'MEDIUM', uncertainty: 'Depends on the cause and the policy wording; a different cause can change who pays.', go: ['S44-claim/clm-2026-002', 'Claim CLM-2026-002'], tags: 'excess downstairs below owner charge insurance claim geyser leak pay' },
    { id: 'RQ-10', question: 'Can we stop a tenant\'s gate access because the owner is in arrears?', answer: 'No. The body corporate may not deny access or cut services for arrears. The debt is the owner\'s. What it can do: the PMR 25(2) final notice, an acknowledgement of debt, or a CSOS application, which may include an order that the tenant pays rent to the body corporate.', sources: ['CSOS PD 2025', 'CSOS Act s39(1)(f)', 'PMR 25(2)'], confidence: 'HIGH', go: ['S27-collection-policy', 'Collection policy'], tags: 'gate access remote tag stop deny tenant arrears block' },
    { id: 'RQ-11', question: 'What is the quorum for the AGM, and what if we do not reach it?', answer: 'One-third of the votes in value (0.3334 of PQ) and at least two persons, counting proxies and remote attendance. If there is no quorum within 30 minutes the meeting stands adjourned to the same day next week, same time and place, and those present then form the quorum.', sources: ['PMR 19(2)', 'PMR 19(4)', 'PMR 17(10)'], confidence: 'HIGH', go: ['S50-meeting-room/agm-2027', 'Meeting room'], tags: 'quorum agm adjourn adjourned value persons enough people' },
    { id: 'RQ-12', question: 'How soon must the minutes go out?', answer: 'Within 7 days of the meeting, to every member (PMR 9(e)), for trustee and general meetings alike. Mopanie\'s were all sent within 7 days this year.', sources: ['PMR 9(e)', 'PMR 27(2)(a)'], confidence: 'HIGH', go: ['S51-minutes/tm-2026-11', 'Minutes'], tags: 'minutes days send distribute how soon deadline' },
    { id: 'RQ-13', question: 'How long must we keep records?', answer: 'Financial records for six years after the transaction; minutes, rules, registers and resolutions for the life of the scheme. Electronic copies are fine. Tally proposes a purge after retention, never automatically.', sources: ['PMR 26(3)', 'PMR 27(1)', 'PMR 27(8)'], confidence: 'HIGH', go: ['S65-documents', 'Documents'], tags: 'records keep retention years how long documents destroy purge' },
    { id: 'RQ-14', question: 'Can we ban Airbnb?', answer: 'Only with a specific, reasonable conduct rule passed by special resolution and certified by CSOS. Until the certificate, the trustees cannot enforce it. Mopanie\'s rule 12 only requires the tenant\'s details and the rules within 7 days.', sources: ['STSMA s10(2)(b)', 'STSMA s10(5)', 'Conduct rule 12'], confidence: 'HIGH', go: ['S56-rule-change', 'Propose a rule change'], tags: 'airbnb short term letting let rent ban holiday' },
    { id: 'RQ-15', question: 'How much interest may we charge on arrears?', answer: 'Mopanie charges 1.5% a month, compounded monthly, under TR-2026-07, stated in the levy notice. The ceiling read from CSOS PD 2025 and NCR reg 42 is 2% a month.', sources: ['PMR 21(3)(c)', 'TR-2026-07', 'PD 2025'], confidence: 'MEDIUM', uncertainty: 'Which NCA class applies is disputed [CONFLICT]; 1.5% is below either reading.', go: ['S27-collection-policy', 'Collection policy'], tags: 'interest rate arrears percent charge overdue maximum' },
  ];
  const answers = () => W().rulesAnswers.map((r) => Object.assign({}, r, { go: GO_RQ[r.id], tags: '' })).concat(EXTRA);
  const STOP = new Set('the a an i we my our can to of is it for in on be do does what how much may if and or are you me with not at by from this that'.split(' '));
  const words = (s) => String(s).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter((x) => x.length > 2 && !STOP.has(x));
  const match = (q) => { const qs = words(q); let best = null, score = 0; answers().forEach((a) => { const hay = new Set(words(a.question + ' ' + a.tags + ' ' + a.answer.slice(0, 80))); const s = qs.reduce((n, w) => n + (hay.has(w) ? (words(a.question).includes(w) ? 2 : 1) : 0), 0); if (s > score) { score = s; best = a; } }); return { best, score }; };
  const answerCard = (x) => { const a = x.a; const sure = x.score >= 2; return `<div class="card mb-2"><div class="card-body"><div class="row between"><div class="kicker">${sure ? 'Answer' : 'Not sure: the closest answer'}</div><div class="row">${UI.badge(a.confidence === 'HIGH' ? 'High confidence' : 'Medium confidence', a.confidence === 'HIGH' ? 'green' : 'amber')}<span class="muted tiny">${esc(x.at)}</span></div></div>
    <div class="small muted mt-1">You asked: “${esc(x.q)}”</div>${sure ? '' : UI.callout('amber', 'Tally did not find a rule that answers this directly. Below is the closest; ask the trustees or a professional before acting.')}
    <div class="mt-2" style="font-family:var(--font-display);font-size:17px;line-height:1.5">${esc(a.answer)}</div>${a.note ? `<div class="small muted mt-1">${esc(a.note)}</div>` : ''}
    <div class="row mt-2"><span class="muted small">Cited:</span>${a.sources.map((s) => (/^[A-Z]{2,4}-\d{4}/.test(s) ? UI.ref(s) : UI.rule(s))).join(' ')}</div>
    ${a.uncertainty ? `<div class="small warn-text mt-1">⚑ ${esc(a.uncertainty)}</div>` : ''}
    <div class="row between mt-2"><span class="tiny muted">Logged as ${esc(a.id)} · the assistant proposes; trustees decide.</span>${a.go ? UI.button({ label: `Open ${esc(a.go[1])} →`, size: 'small', kind: 'primary', go: '#/' + a.go[0] }) : ''}</div></div></div>`; };
  Tally.screen({
    id: 'S60-ask', title: 'Ask (rules assistant)',
    journeys: ['C19 The rules assistant: a question in plain words, answered with the clause'],
    concepts: ['Question', 'Answer (with sources and confidence)', 'Uncertainty [CONFLICT]', 'Answer log'],
    persona: 'Any trustee (and owners through the portal, S70). Anele Dube uses it most: new in June.',
    rules: ['Answers cite the scheme\'s rules, the PMR, the PCR, CSOS directives', 'Every legal or financial act still needs a trustee'],
    reads: ['rulesAnswers', 'rules', 'resolutions', 'ruleAmendments'],
    notes: 'Type a question or click one of the suggestions. The answer comes from Mopanie\'s own rules, the PMR and CSOS directives, with the clause cited, the uncertainty flagged where sources conflict, and a button to the screen that does the work. Questions Tally cannot answer get an honest "not sure" with the closest answer. Drop a document (a policy wording, an invoice) and it proposes what it means, never decides. Canned answers in this mockup.',
    render() {
      const g = gs(); const all = answers();
      return UI.pageHeader({ crumbs: rulesCrumbs('Ask'), kicker: 'S60 · ask the rules', title: 'Ask a question in plain words', subtitle: 'Answered from Mopanie\'s rules, the Act, the PMR and CSOS directives, with the clause. It proposes; the trustees decide.' }) +
        `<div class="split"><div><div class="card"><div class="card-body"><form id="ask-form" class="row" style="flex-wrap:nowrap"><input class="input" id="ask-q" placeholder="e.g. Can we stop a tenant's gate access?" style="flex:1;font-size:16px;padding:12px"><button type="submit" class="btn primary big">Ask</button></form>
          <div class="row mt-2" style="gap:6px">${all.slice(0).filter((a, i) => [7, 8, 9, 2, 3, 13, 5, 10].includes(i)).map((a) => `<button type="button" class="chip" data-action="ask:q" data-arg="${esc(a.question)}">${esc(a.question)}</button>`).join('')}</div></div></div>
          <div class="mt-3" id="ask-answers">${g.asked.length ? g.asked.slice().reverse().map(answerCard).join('') : UI.empty({ title: 'Ask anything about the rules', text: 'Try one of the suggestions above.' })}</div></div>
          <div class="stack">${UI.card({ label: 'Read a document', title: 'Drop a policy, invoice or letter', body: UI.dropzone({ id: 'ask-doc', title: 'Drop a file to read', hint: 'PDF, JPG · Tally proposes, never decides', sample: { label: 'Try the building policy', action: 'ask:doc', arg: 'DOC-POL-2026-27' } }) + '<div id="ask-doc-out" class="mt-2"></div>' })}
          ${UI.card({ label: 'What it can answer', body: `<div class="small">${all.length} worked answers in this mockup, on pets, parking, fines, proxies, notice, quorum, minutes, records, access, interest, solar and letting.</div>` })}
          ${UI.card({ label: 'Answer log', title: `${g.asked.length + 14} questions this year`, body: '<div class="small muted">Every question and answer is kept, so the trustees can see what owners ask and where the rules are unclear. Most asked: proxies (RQ-04), inverters (RQ-06), visitors\' parking (RQ-03).</div>' })}</div></div>`;
    },
    mount(el) {
      const f = el.querySelector('#ask-form'); if (f) f.addEventListener('submit', (e) => { e.preventDefault(); const q = el.querySelector('#ask-q').value.trim(); if (q) Tally.actions['ask:q'](q); });
      const z = el.querySelector('#ask-doc'); if (z) z.addEventListener('tally:file', (e) => Tally.actions['ask:doc'](e.detail.name));
    },
  });
  Tally.action('ask:q', (q) => {
    let m = match(q); const at = new Date().toTimeString().slice(0, 5);
    if (m.score < 2) { const qs = words(q); const r = W().rules.conductRules.items.find((it) => qs.some((w) => words(it.title + ' ' + it.text).includes(w)));
      if (r) m = { score: 2, best: { id: `RULE-${r.no}`, question: q, answer: `Mopanie's conduct rule ${r.no} (${r.title}) says: “${r.text}” Anything beyond that is for the trustees to decide, by resolution, applied the same way to everyone.`, sources: [`Conduct rule ${r.no}`], confidence: 'MEDIUM', uncertainty: 'Read from the rule text; no worked answer for this exact question.', go: ['S55-rules', 'Rules library'] } };
      else m = { score: 0, best: { id: 'RQ-NONE', question: q, answer: 'Tally has no rule or worked answer for this. It is probably a matter for the trustees to decide at a meeting, or for a professional. The question is logged so the trustees can see it.', sources: ['No source found'], confidence: 'MEDIUM', go: ['S54-trustee-meeting/tm-2027-01', 'the next trustee meeting'] } }; }
    gs().asked.push({ q, a: m.best, score: m.score, at }); Tally.refresh(); });
  Tally.action('ask:doc', (name) => { const out = document.getElementById('ask-doc-out'); if (!out) return; const pol = /POL|polic/i.test(name);
    out.innerHTML = UI.callout('blue', pol ? `<b>Read ${esc(name)}.</b> Building policy KMI-ST-0042871, 1 Apr 2026–31 Mar 2027, sum insured R43,200,000, excess R2,000 per claim for resultant water damage. <b>Proposal:</b> the sum insured follows the 2024 valuation plus escalation; the new valuation (VAL-2027-01) is due before renewal. ${UI.rule('PMR 23(3)')} ${UI.ref('POL-2026-27')}` : `<b>Read ${esc(name)}.</b> It looks like an invoice. <b>Proposal:</b> match it to an approved work order and a budget line before loading the payment; above R15,000 it needs a trustee resolution (D1 cap, TR-2026-08). ${UI.ref('TR-2026-08')}`); });

})();

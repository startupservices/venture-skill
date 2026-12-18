/* world-governance.js — meetings (AGM, SGM, trustee meetings), attendance and proxies, the resolution register and actions,
 * directions, rules and the rule change, consents, conduct cases, disputes, the compliance year, CSOS return, audit, tax,
 * documents, access requests, handover.
 * SAMPLE DATA. Fictional scheme; the rules cited are real. */
window.WORLD = window.WORLD || {};
(function () {
  const sec = (n) => `SEC-${String(n).padStart(2, '0')}`;
  const pq = (n) => (n <= 8 ? 0.035 : n <= 20 ? 0.0425 : 0.0525);
  const att = (n, person, mode, extra) => Object.assign({ section: sec(n), person, value: pq(n), mode }, extra || {});
  window.WORLD.meetings = [
    { id: 'AGM-2026', kind: 'AGM', title: 'Annual general meeting 2026', date: '2026-06-18', time: '18:30', place: 'Garden lapa, Mopanie Gardens, with remote attendance by video', remote: 'Video link, two-way, identifiable (PMR 17(10))', calledBy: 'Trustees (TR-2026-03)', state: 'MINUTES_DISTRIBUTED',
      deadline: '2026-06-30 (within four months of 28 Feb 2026; PMR 17(1))',
      notice: { sentOn: '2026-05-15', periodDays: 34, required: '14 days (no special or unanimous resolution on the agenda; PMR 15(1))', recipients: { members: 24, bondholders: 14, managingAgent: 0 }, methods: { email: 19, hand: 5 }, documents: ['Agenda (PMR 17(6) order)', 'Minutes of AGM 2025', 'Audited AFS FY2025/26', 'Trustees\' report', 'Draft admin and reserve budgets FY2026/27', 'MRRP 2026-2036 and implementation report', 'Insurance replacement value schedule', 'Form C proxy form', 'Nomination form (48 hours before, with consent; PMR 7(2))'], communication: 'COM-2026-05-01', document: 'DOC-AGM-2026-NOTICE' },
      chair: 'per-lerato-mokoena',
      quorum: { required: '0.3334 of votes in value (one-third) and at least two persons (PMR 19(2))', presentValue: 0.4300, presentPersons: 10, achievedAt: '18:34', quorate: true, adjournmentRule: 'Had fewer than 0.3334 been present by 19:00, the meeting would have stood adjourned to Thursday 25 June 2026 at 18:30, same place, where those present would form the quorum (PMR 19(4)).' },
      attendance: [
        att(2, 'per-johan-pretorius', 'IN_PERSON', { role: 'Trustee (outgoing)' }), att(5, 'per-pieter-vanwyk', 'IN_PERSON', { role: 'Trustee' }),
        att(9, 'per-jabulani-molefe', 'IN_PERSON'), att(12, 'per-werner-steyn', 'IN_PERSON'), att(14, 'per-riana-botha', 'REMOTE'), att(16, 'per-anele-dube', 'IN_PERSON', { role: 'Nominee' }), att(18, 'per-danie-smit', 'IN_PERSON'),
        att(21, 'per-lerato-mokoena', 'IN_PERSON', { role: 'Chair' }),
        att(11, 'per-themba-nkosi', 'PROXY', { proxyHolder: 'per-danie-smit', proxy: 'PRX-2026-01' }), att(22, 'per-anand-reddy', 'PROXY', { proxyHolder: 'per-lerato-mokoena', proxy: 'PRX-2026-02' }),
      ],
      observers: [{ person: 'per-kgomotso-ledwaba', role: 'Bookkeeper (presented the AFS; no vote, no proxies)' }, { person: 'per-refilwe-sebego', role: 'Auditor (by video for the AFS item)' }],
      proxies: [
        { id: 'PRX-2026-01', grantor: 'per-themba-nkosi', section: sec(11), holder: 'per-danie-smit', form: 'Form C', lodgedAt: '2026-06-16T09:12', valid: true, checks: ['Form C', 'Lodged 48 h before', 'Holder not the managing agent or an employee', 'Holder holds 1 proxy (max 2, STSMA s6(5))'] },
        { id: 'PRX-2026-02', grantor: 'per-anand-reddy', section: sec(22), holder: 'per-lerato-mokoena', form: 'Form C', lodgedAt: '2026-06-15T20:40', valid: true, checks: ['Form C', 'Lodged 48 h before', 'Holder holds 1 proxy'] },
        { id: 'PRX-2026-03', grantor: 'per-sipho-mthembu', section: sec(6), holder: 'per-kgomotso-ledwaba', form: 'Form C', lodgedAt: '2026-06-17T08:05', valid: false, rejected: 'The bookkeeper may be a "managing agent" under Regs reg 1 and may not hold proxies (PMR 20(6); course.md 8.5). Mr Mthembu was told the same day and chose not to appoint another proxy.' },
      ],
      agenda: ['(a) Proxies and voting', '(b) Quorum', '(c) Chair', '(d) Proof of notice', '(e) Agenda', '(f) Minutes of AGM 2025', '(g) Unfinished business: none', '(h) Requisitioned business: none', '(j)(i) Trustees\' report', '(j)(ii) Insurance replacement value schedule', '(j)(iii) Public liability and fidelity cover', '(j)(iv) Admin and reserve budgets', '(j)(v) AFS FY2025/26', '(j)(vi) Auditor', '(j)(vii) Number of trustees', '(j)(viii) Election of trustees', 'PMR 22(3)-(4): MRRP and implementation report', '(k) Rule amendments: none lodged', '(l) New business: solar and inverters (owners asked for a rule)', '(m) Directions to the trustees', '(n) Close'],
      resolutions: ['AGM-2026-01', 'AGM-2026-02', 'AGM-2026-03', 'AGM-2026-04', 'AGM-2026-05', 'AGM-2026-06', 'AGM-2026-07', 'AGM-2026-08', 'AGM-2026-09', 'AGM-2026-10'],
      minutes: { draftedBy: 'per-lerato-mokoena', signedBy: ['per-lerato-mokoena', 'per-pieter-vanwyk'], distributedOn: '2026-06-24', dueBy: '2026-06-25', document: 'DOC-MIN-AGM-2026' },
      closedAt: '20:52' },
    { id: 'SGM-2026-01', kind: 'SGM', title: 'Special general meeting: conduct rule 15 (solar panels, inverters and batteries)', date: '2026-10-22', time: '18:30', place: 'Garden lapa, with remote attendance by video', calledBy: 'Trustees (TR-2026-09)', state: 'MINUTES_DISTRIBUTED',
      notice: { sentOn: '2026-09-04', periodDays: 48, businessDays: 32, required: '30 days with the exact wording because a special resolution is proposed (STSMA s6(2)); Tally uses the longer reading of 30 business days (PD 2025 cl 4.14) [CONFLICT]', methods: { hand: 5, registeredPost: 2, electedEmail: 17 }, note: 'Special resolution notice by hand or registered post unless the member elected email in writing (STSMA s6(3)-(4)) [CONFLICT]', communication: 'COM-2026-09-01', document: 'DOC-SGM-2026-01-NOTICE' },
      chair: 'per-lerato-mokoena',
      quorum: { required: '0.3334 and two persons', presentValue: 0.5275, presentPersons: 12, quorate: true, achievedAt: '18:31' },
      attendance: [att(2, 'per-johan-pretorius', 'IN_PERSON'), att(3, 'per-nomvula-khumalo', 'IN_PERSON'), att(5, 'per-pieter-vanwyk', 'IN_PERSON'), att(9, 'per-jabulani-molefe', 'IN_PERSON'), att(11, 'per-themba-nkosi', 'IN_PERSON'), att(14, 'per-riana-botha', 'IN_PERSON'), att(16, 'per-anele-dube', 'IN_PERSON'), att(18, 'per-danie-smit', 'REMOTE'), att(21, 'per-lerato-mokoena', 'IN_PERSON'), att(22, 'per-anand-reddy', 'IN_PERSON'), att(23, 'per-mark-jacobs', 'IN_PERSON'), att(24, 'per-sibusiso-khoza', 'PROXY', { proxyHolder: 'per-mark-jacobs', proxy: 'PRX-2026-04' })],
      proxies: [{ id: 'PRX-2026-04', grantor: 'per-sibusiso-khoza', section: sec(24), holder: 'per-mark-jacobs', form: 'Form C', lodgedAt: '2026-10-20T12:00', valid: true }],
      resolutions: ['SGM-2026-01/1'],
      minutes: { signedBy: ['per-lerato-mokoena', 'per-anele-dube'], distributedOn: '2026-10-28', dueBy: '2026-10-29', document: 'DOC-MIN-SGM-2026-01' } },
  ];
  // trustee meetings, standing date: last Thursday of the month (TR-2026-08; PMR 11(2))
  const TM = (id, date, present, resolutions, extra) => Object.assign({ id, kind: 'TRUSTEE', title: `Trustee meeting ${id.slice(3)}`, date, time: '18:30', place: 'Section 21 lounge and video', state: 'MINUTES_DISTRIBUTED', present, quorum: { required: 2, present: present.length, quorate: present.length >= 2 }, resolutions }, extra || {});
  const pre = ['per-lerato-mokoena', 'per-pieter-vanwyk', 'per-johan-pretorius'];
  const post = ['per-lerato-mokoena', 'per-pieter-vanwyk', 'per-anele-dube'];
  window.WORLD.meetings.push(
    TM('TM-2026-03', '2026-03-26', pre, ['TM-2026-03/1', 'TM-2026-03/2', 'TM-2026-03/3'], { minutes: { distributedOn: '2026-04-01', document: 'DOC-MIN-TM-2026-03' } }),
    TM('TM-2026-04', '2026-04-30', pre, ['TM-2026-04/1', 'TM-2026-04/2', 'TM-2026-04/3'], { minutes: { distributedOn: '2026-05-06', document: 'DOC-MIN-TM-2026-04' } }),
    TM('TM-2026-05', '2026-05-28', ['per-lerato-mokoena', 'per-pieter-vanwyk'], ['TM-2026-05/1', 'TM-2026-05/2'], { apologies: ['per-johan-pretorius'], minutes: { distributedOn: '2026-06-02', document: 'DOC-MIN-TM-2026-05' } }),
    TM('TM-2026-06', '2026-06-25', post, ['TM-2026-06/1', 'TM-2026-06/2', 'TM-2026-06/3', 'TM-2026-06/4'], { note: 'First trustee meeting after the AGM (PMR 12). The written resolutions TR-2026-06, TR-2026-07 and TR-2026-08 were signed by all three trustees the same evening.', minutes: { distributedOn: '2026-06-30', document: 'DOC-MIN-TM-2026-06' } }),
    TM('TM-2026-07', '2026-07-30', post, ['TM-2026-07/1', 'TM-2026-07/2', 'TM-2026-07/3'], { minutes: { distributedOn: '2026-08-05', document: 'DOC-MIN-TM-2026-07' } }),
    TM('TM-2026-08', '2026-08-27', post, ['TM-2026-08/1', 'TM-2026-08/2', 'TM-2026-08/3', 'TM-2026-08/4'], { observers: [{ person: 'per-fatima-patel', item: 'Patio enclosure (spoke, did not vote; PMR 11(3))' }], minutes: { distributedOn: '2026-09-02', document: 'DOC-MIN-TM-2026-08' } }),
    TM('TM-2026-09', '2026-09-23', post, ['TM-2026-09/1', 'TM-2026-09/2', 'TM-2026-09/3', 'TM-2026-09/4'], { note: 'Moved to Wednesday because Thursday 24 Sep is Heritage Day; notice given 15 Sep (PMR 11(1)).', interests: [{ person: 'per-anele-dube', item: 'Volt Electrical', declared: true }], minutes: { distributedOn: '2026-09-29', document: 'DOC-MIN-TM-2026-09' } }),
    TM('TM-2026-10', '2026-10-29', post, ['TM-2026-10/1', 'TM-2026-10/2', 'TM-2026-10/3', 'TM-2026-10/4', 'TM-2026-10/5'], { minutes: { distributedOn: '2026-11-04', document: 'DOC-MIN-TM-2026-10' } }),
    TM('TM-2026-11', '2026-11-26', post, ['TM-2026-11/1', 'TM-2026-11/2', 'TM-2026-11/3', 'TM-2026-11/4', 'TM-2026-11/5'], { agendaSentOn: '2026-11-19', agendaBy: 'per-lerato-mokoena', interests: [], observers: [], note: 'All three present; quorum two (PMR 13(1)). No interests declared. General business: no meeting on the standing date of 31 Dec; next meeting Thu 28 Jan 2027.',
      agenda: ['Confirm October pack and reconciliations', 'Claim INC-2026-031: approval received 25 Nov; AOL needs two signatures and a resolution', 'Section 7: final notice FN-2026-011 expired 24 Nov unpaid; options and cost so far', 'Section 22: R490 credit', 'December payments; CSOS Q4; AGM pack start (MRRP update, valuation quotes)', 'RD-2026-001 progress (noted, no resolution)', 'CC-2026-002 hearing on 1 Dec (noted)', 'General: December meeting'],
      minutes: { draftedBy: 'per-lerato-mokoena', signedBy: ['per-lerato-mokoena', 'per-pieter-vanwyk'], dueBy: '2026-12-03', distributedOn: '2026-12-03', document: 'DOC-MIN-TM-2026-11' } }),
    { id: 'HEARING-2026-12-01', kind: 'HEARING', title: 'Conduct hearing CC-2026-002 (noise, section 13)', date: '2026-12-01', time: '18:30', place: 'Section 21 lounge', present: post, attendees: [{ person: 'per-ruan-botes', role: 'Tenant (respondent)' }, { person: 'per-lindiwe-mabaso', role: 'Owner (landlord), by phone' }, { person: 'per-werner-steyn', role: 'Witness' }, { person: 'per-riana-botha', role: 'Witness (written statement)' }], state: 'DECIDED', outcome: 'TR-2026-11' },
    { id: 'TM-2027-01', kind: 'TRUSTEE', title: 'Trustee meeting 2027-01', date: '2027-01-28', time: '18:30', place: 'Section 21 lounge and video', state: 'PLANNED', noticeDueBy: '2027-01-21',
      draftAgenda: ['December pack P-2026-12 and both reconciliations', 'Close CLM-2026-002; claims register', 'Close RD-2026-001 and report', 'Section 7: instalment 2 (due 7 Jan)', 'Section 12: arrears; final notice if January unpaid', 'Clearance certificate CLR-2026-001 (section 1): resolution to sign', 'Draft budgets FY2027/28 and reserve test RT-2027-28-DRAFT', 'MRRP-2027-DRAFT: painting escalation question; boundary wall item', 'Valuation VAL-2027-01 progress', 'Fidelity cover for the 1 Apr 2027 renewal (FID-2027-28-EST)', 'Interim increase decision (by 28 Feb; draft +10.7%, cap 10%)', 'CSOS levy Q4 paid 29 Jan', 'Rule 15: CSOS certificate status', 'Standing resolutions due for review in June: TR-2026-06, TR-2026-07 and TR-2026-08'] },
    { id: 'AGM-2027', kind: 'AGM', title: 'Annual general meeting 2027', date: '2027-06-17', time: '18:30', place: 'Garden lapa and video', state: 'PLANNED', deadline: '2027-06-30', noticeBy: '2027-05-14 (30 business days if IMP-2026-001 or a rule change is tabled; else 14 days)', builder: 'S47 countdown from 28 Feb 2027' },
  );
})();

/* ---------- resolution register (S53) ----------
 * Every decision: number, date, body, kind, text, votes, rule, effect, actions, review date, supersession.
 * Written trustee resolutions are valid when signed by all trustees (PMR 14(4)(b)); round robins are captured and archived. */
(function () {
  const L = 'per-lerato-mokoena', P = 'per-pieter-vanwyk', A = 'per-anele-dube', J = 'per-johan-pretorius';
  const R = (id, date, body, kind, text, o) => Object.assign({ id, date, body, kind, text, state: 'IN_FORCE' }, o || {});
  const tm = (meeting) => ({ meeting, votes: { for: 3, against: 0, abstain: 0, note: '3-0' } });
  window.WORLD.resolutions = [
    // inherited from the managing agent's time and the first self-managed year
    R('TM-2025-06/2', '2025-06-26', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Decline to renew the managing agent agreement with Capitol Managers when it ends on 31 Aug 2025; the body corporate becomes self-managed from 1 Sep 2025.', { meeting: null, rule: 'PMR 28(8)', state: 'SPENT', effect: 'Agent records received 10 Sep 2025 (HO-2025-01, PMR 27(7)).', signedBy: [L, P, J] }),
    R('TR-2025-04', '2025-06-27', 'TRUSTEES', 'WRITTEN_TRUSTEE', 'Interest on overdue amounts at 1.5% per month, compounded monthly in arrear.', { rule: 'PMR 21(3)(c)', state: 'SUPERSEDED', supersededBy: 'TR-2026-07', signedBy: [L, P, J] }),
    R('TR-2025-05', '2025-06-27', 'TRUSTEES', 'WRITTEN_TRUSTEE', 'Raise FY2025/26 contributions per the approved budgets (admin R452,000; reserve R72,000), by PQ, monthly in advance.', { rule: 'STSMA s3(1)(e)-(f), s3(2)', state: 'SUPERSEDED', supersededBy: 'TR-2026-06', note: 'Carried over March-June 2026 under PMR 25(3) until TR-2026-06.', signedBy: [L, P, J] }),
    R('TR-2025-06', '2025-09-01', 'TRUSTEES', 'WRITTEN_TRUSTEE', 'Delegations after self-management (payments up to R10,000 by one trustee, release by a second).', { rule: 'PMR 21(3)(g)', state: 'SUPERSEDED', supersededBy: 'TR-2026-08', delegation: 'D-2025-1', signedBy: [L, P, J] }),
    R('TM-2025-08/3', '2025-08-28', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Appoint Ledwaba Bookkeeping as external bookkeeper from 1 Sep 2025 at R2,500 a month; view-only bank access; no signing authority.', { rule: 'PMR 9(d); PMR 21(3)(e)', reviewOn: '2027-08-31', contract: 'org-ledwaba-bookkeeping' }),
    // FY2026/27 written resolutions
    R('TR-2026-01', '2026-02-26', 'TRUSTEES', 'WRITTEN_TRUSTEE', 'No interim increase for March 2026; FY2025/26 contributions carry over under PMR 25(3) until the new budget is approved.', { rule: 'PMR 21(3)(b); PMR 25(3)', state: 'SPENT', signedBy: [L, P, J], consequence: 'Caused the July back-dated adjustment of R14,133.40 (LR-2026-07ADJ).' }),
    R('TR-2026-02', '2026-03-12', 'TRUSTEES', 'WRITTEN_TRUSTEE', 'Renew the building policy with Kudu Mutual Insurance from 1 Apr 2026 (premium R120,000, R10,000 a month by debit order); approve the debit order mandate on the admin account.', { rule: 'PMR 23; PMR 24(4)', policy: 'POL-2026-27', reviewOn: '2027-03-15', signedBy: [L, P, J] }),
    R('TR-2026-03', '2026-05-13', 'TRUSTEES', 'WRITTEN_TRUSTEE', 'Call the AGM for Thu 18 Jun 2026 18:30 with the agenda, budgets, MRRP and AFS in the pack; notice by 15 May.', { rule: 'PMR 15(1); PMR 17(6)', meetingCalled: 'AGM-2026', state: 'SPENT', signedBy: [L, P, J] }),
    R('TR-2026-04', '2026-05-28', 'TRUSTEES', 'WRITTEN_TRUSTEE', 'Approve the audited annual financial statements for FY2025/26 for tabling at the AGM; chair and finance trustee to sign.', { rule: 'PMR 26(1)(c)', state: 'SPENT', document: 'DOC-AFS-2025-26', signedBy: [L, P, J] }),
    R('TR-2026-05', '2026-05-28', 'TRUSTEES', 'WRITTEN_TRUSTEE', 'Consent to a second small dog for section 8 (CON-2026-003) on the usual conditions; consent revocable on breach.', { rule: 'Conduct rule 1 (PCR 1)', consent: 'CON-2026-003', signedBy: [L, P, J] }),
    R('TR-2026-06', '2026-06-25', 'TRUSTEES', 'WRITTEN_TRUSTEE', 'Raise the FY2026/27 contributions per the approved budget (AGM-2026-04), by PQ, monthly in advance (admin R40,000; reserve R7,200 a month); back-dated adjustment for March-June charged 1 July 2026.', { rule: 'STSMA s3(1)(e)-(f), s3(2)', basis: 'AGM-2026-04', levySchedule: 'LS-FY2026-27', levyRuns: ['LR-2026-07', 'LR-2026-07ADJ', 'LR-2026-08', 'LR-2026-09', 'LR-2026-10', 'LR-2026-11', 'LR-2026-12'], reviewOn: '2027-06-17', signedBy: [L, P, A] }),
    R('TR-2026-07', '2026-06-25', 'TRUSTEES', 'WRITTEN_TRUSTEE', 'Interest on overdue amounts at 1.5% per month, compounded monthly in arrear; adopt the collection policy CP-2026.', { rule: 'PMR 21(3)(c); PMR 25(1)(c)', interestRule: 'IR-2026', collectionPolicy: 'CP-2026', supersedes: 'TR-2025-04', reviewOn: '2027-06-17', signedBy: [L, P, A], note: '1.5% is below the 2%-a-month ceiling read from CSOS PD 2025 and NCR reg 42 [CONFLICT on which NCA class applies].' }),
    R('TR-2026-08', '2026-06-25', 'TRUSTEES', 'WRITTEN_TRUSTEE', 'Delegations D1-D3 with spending caps; standing trustee meetings on the last Thursday of each month.', { rule: 'PMR 21(3)(g); PMR 11(2)', delegations: ['D1', 'D2', 'D3'], supersedes: 'TR-2025-06', reviewOn: '2027-06-17', signedBy: [L, P, A] }),
    R('TR-2026-09', '2026-08-14', 'TRUSTEES', 'WRITTEN_TRUSTEE', 'Call a special general meeting for Thu 22 Oct 2026 to adopt conduct rule 15 (solar panels, inverters and batteries) by special resolution; send the exact wording with the notice.', { rule: 'STSMA s10(2)(b); s6(2); PMR 15', meetingCalled: 'SGM-2026-01', state: 'SPENT', signedBy: [L, P, A] }),
    R('TR-2026-10', '2026-09-28', 'TRUSTEES', 'WRITTEN_TRUSTEE', 'Consent to one dog for the tenant of section 6 (CON-2026-005) on conditions, after CC-2026-003; the owner co-signs.', { rule: 'Conduct rule 1 (PCR 1)', consent: 'CON-2026-005', conductCase: 'CC-2026-003', signedBy: [L, P, A] }),
    R('TR-2026-11', '2026-12-02', 'TRUSTEES', 'WRITTEN_TRUSTEE', 'CC-2026-002 (noise, section 13): after the hearing of 1 Dec, issue a final written warning to the occupier and the owner; any further breach goes to CSOS for an order (no fines: the rules have no fining rule).', { rule: 'Conduct rules 3 and 13; STSMA s10(3)', conductCase: 'CC-2026-002', signedBy: [L, P, A] }),
    R('TR-2026-12', '2026-12-15', 'TRUSTEES', 'ROUND_ROBIN', 'Appoint Capital Valuations to do the replacement valuation for insurance at R7,800 (lowest of three quotes; VAL-2027-01), report by 12 Mar 2027.', { rule: 'PMR 23(3); PMR 14(4)(b)', state: 'OPEN', closesOn: '2026-12-18', channel: 'Email with WhatsApp reminder', valuation: 'VAL-2027-01', budgetLine: 'BL-SUNDRY',
      signatures: [{ person: L, on: '2026-12-15T19:02', reply: 'I agree to the resolution as worded.' }, { person: P, on: '2026-12-16T07:40', reply: 'Agreed.' }, { person: A, on: null, reply: null }],
      note: 'Two of three signed. Written resolutions need every trustee\'s signature; Anele\'s is pending (today card).' }),
  ];
  const add = (...r) => window.WORLD.resolutions.push(...r);
  add(
    R('TM-2026-03/1', '2026-03-26', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Note the February month-end pack and year-end close; approve the draft AFS for the auditor.', tm('TM-2026-03')),
    R('TM-2026-03/2', '2026-03-26', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Approve the March payment schedule including pest control (R2,400) and the gate motor service.', tm('TM-2026-03')),
    R('TM-2026-03/3', '2026-03-26', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Section 2: the duplicate March payment (R1,544.70) stays on the account as a credit and is used against April; no refund asked.', Object.assign(tm('TM-2026-03'), { section: 'SEC-02' })),
    R('TM-2026-04/1', '2026-04-30', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Note the March pack and reconciliations.', tm('TM-2026-04')),
    R('TM-2026-04/2', '2026-04-30', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Pay the CSOS levy for Q1 (R1,540.20) on 30 Apr from the CSOS control.', tm('TM-2026-04')),
    R('TM-2026-04/3', '2026-04-30', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Draft budgets FY2026/27: admin R483,600 expenditure (R480,000 by levy), reserve R86,400; to the AGM.', tm('TM-2026-04')),
    R('TM-2026-05/1', '2026-05-28', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Note the April pack; section 6 paid May late on 12 May.', { meeting: 'TM-2026-05', votes: { for: 2, against: 0, abstain: 0, note: '2-0 (Johan Pretorius apologised)' } }),
    R('TM-2026-05/2', '2026-05-28', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Confirm the AGM pack is complete and was sent on 15 May.', { meeting: 'TM-2026-05', votes: { for: 2, against: 0, abstain: 0, note: '2-0' } }),
    R('TM-2026-06/1', '2026-06-25', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Elect Lerato Mokoena as chair.', Object.assign(tm('TM-2026-06'), { rule: 'PMR 12' })),
    R('TM-2026-06/2', '2026-06-25', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Portfolios: Pieter van Wyk finance; Anele Dube maintenance (handover from Johan Pretorius, HO-2026-01).', tm('TM-2026-06')),
    R('TM-2026-06/3', '2026-06-25', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Bank mandate: remove Johan Pretorius, add Anele Dube as signatory on both accounts (two to sign); update the CSOS CS 1A for the new trustee.', Object.assign(tm('TM-2026-06'), { rule: 'CSOS Act s59-60; CS 1A', effect: 'CS 1A filed 29 Jun 2026.' })),
    R('TM-2026-06/4', '2026-06-25', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Send the PMR 25(1) levy notice and s3(5) certificates on 26 Jun (LN-2026-06).', Object.assign(tm('TM-2026-06'), { levyNotice: 'LN-2026-06', state: 'SPENT' })),
    R('TM-2026-07/1', '2026-07-30', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Note the June pack; note DSP-2026-002 (section 12 adjustment) resolved on 17 Jul.', tm('TM-2026-07')),
    R('TM-2026-07/2', '2026-07-30', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Pay the audit fee of R18,000 to Jacaranda Audit (above the D1 cap of R15,000).', Object.assign(tm('TM-2026-07'), { rule: 'TR-2026-08 D1 cap', budgetLine: 'BL-AUDIT', amount: 18000 })),
    R('TM-2026-07/3', '2026-07-30', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Pay the CSOS levy for Q2 (R1,680) on 30 Jul.', tm('TM-2026-07')),
    R('TM-2026-08/1', '2026-08-27', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Note the July pack and the back-dated adjustment collection (all but section 12 paid by 20 Jul).', tm('TM-2026-08')),
    R('TM-2026-08/2', '2026-08-27', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Small claims: amounts under R1,000 owing on a closed month are noted and followed up at the next reminder, not separately pursued.', tm('TM-2026-08')),
    R('TM-2026-08/3', '2026-08-27', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Refuse consent under PCR 5 to enclose the patio outside section 4 (IMP-2026-002): the patio is common property, so enclosing it would extend section 4, which needs an owners\' special resolution and an extension of the section under STA s24, not trustees\' consent.', Object.assign(tm('TM-2026-08'), { improvement: 'IMP-2026-002', consent: 'CON-2026-004', rule: 'PCR 5; STA s24' })),
    R('TM-2026-08/4', '2026-08-27', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Approve the wording of conduct rule 15 and the SGM notice (sent 4 Sep).', tm('TM-2026-08')),
    R('TM-2026-09/1', '2026-09-23', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Note the August pack.', tm('TM-2026-09')),
    R('TM-2026-09/2', '2026-09-23', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Anele Dube declared an interest in Volt Electrical (his cousin is an apprentice there) and left the room; the other two trustees approved Volt for the walkway lights on the lowest of three quotes.', { meeting: 'TM-2026-09', votes: { for: 2, against: 0, abstain: 0, recused: [A], note: '2-0, Anele Dube recused' }, rule: 'PMR 8(2)', contractor: 'ctr-volt', relatedParty: true }),
    R('TM-2026-09/3', '2026-09-23', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Section 20 balcony waterproofing and drain are the owner\'s to maintain (exclusive use area, STSMA s13(1)(c) and the rules); send a repair demand.', Object.assign(tm('TM-2026-09'), { repairDemand: 'RD-2026-001' })),
    R('TM-2026-09/4', '2026-09-23', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Note CC-2026-001 (boat trailer, section 17) resolved after the first letter.', Object.assign(tm('TM-2026-09'), { conductCase: 'CC-2026-001' })),
    R('TM-2026-10/1', '2026-10-29', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Note the September pack and reconciliations.', tm('TM-2026-10')),
    R('TM-2026-10/2', '2026-10-29', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Authorise the chair to lodge Form B for conduct rule 15 with CSOS within 10 days of the SGM (lodged 30 Oct).', Object.assign(tm('TM-2026-10'), { ruleAmendment: 'RA-2026-01' })),
    R('TM-2026-10/3', '2026-10-29', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Boundary wall (CMP-BOUNDARY): do not raise a special levy now; add the rebuild to MRRP-2027-DRAFT and the AGM.', Object.assign(tm('TM-2026-10'), { specialLevy: 'SL-2026-01' })),
    R('TM-2026-10/4', '2026-10-29', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'RD-2026-001: extend the repair date to 30 Nov at the owner\'s request (contractor booked).', Object.assign(tm('TM-2026-10'), { repairDemand: 'RD-2026-001' })),
    R('TM-2026-10/5', '2026-10-29', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Pay the CSOS levy for Q3 (R1,680) on 29 Oct.', tm('TM-2026-10')),
    // November, exactly per one-case 9.1
    R('TM-2026-11/1', '2026-11-26', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Note the October month-end pack and both October bank reconciliations; note November matching complete with no unallocated receipts.', Object.assign(tm('TM-2026-11'), { rule: 'PMR 9(a)-(c)', monthEndPack: 'P-2026-10', state: 'SPENT' })),
    R('TM-2026-11/2', '2026-11-26', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Claim INC-2026-031: ratify the lodging on 12 Nov; authorise Lerato Mokoena and Anele Dube to sign the acceptance of loss for the body corporate; request the R2,000 excess from the owner of section 14; pay the plumber (R11,800) and, on completion and sign-off, the ceiling contractor (R6,400) from the admin fund against the claim.', Object.assign(tm('TM-2026-11'), { rule: 'PMR 10(1)(b); PMR 23(2)(b)', claim: 'CLM-2026-002', incident: 'INC-2026-031', excessRequest: 'ER-2026-031', payments: ['PAY-2026-11-08', 'PAY-2026-12-06'], state: 'SPENT' })),
    R('TM-2026-11/3', '2026-11-26', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Section 7: the final notice FN-2026-011 of 10 Nov expired on 24 Nov unpaid. Offer the owner a written acknowledgement of debt with a payment arrangement, to be signed by Monday 7 December 2026. If not signed by then, or if an instalment is missed, the chair and the finance trustee are authorised to lodge a CSOS application under CSOS Act s39(1)(e) for the amount owed as at the date of lodging, with the statement history, the levy notice, TR-2026-07 and the final notice.', Object.assign(tm('TM-2026-11'), { rule: 'PMR 25(2)(c); CSOS Act s38, s39(1)(e)', section: 'SEC-07', finalNotice: 'FN-2026-011', arrearsCase: 'ARR-2026-007', conditional: { condition: 'AOD not signed by 2026-12-07, or an instalment missed', then: 'Lodge CSOS-APP-2026-001', status: 'AOD signed 4 Dec; first instalment paid 7 Dec; condition not triggered; watch 7 Jan and 5 Feb' }, reviewOn: '2027-02-05' })),
    R('TM-2026-11/4', '2026-11-26', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Section 22: hold the R490 credit against December\'s levy unless Dr Reddy asks for a refund in writing, in which case the trustees will decide.', Object.assign(tm('TM-2026-11'), { section: 'SEC-22', state: 'SPENT', effect: 'Credit used against the December levy on 1 Dec; Dr Reddy paid R2,020 on 1 Dec.' })),
    R('TM-2026-11/5', '2026-11-26', 'TRUSTEES', 'ORDINARY_TRUSTEE', 'Approve the December payment schedule; schedule the CSOS Q4 levy payment (R1,680) for Friday 29 January 2027; start the AGM pack: update the MRRP and obtain quotes for the replacement valuation, last done March 2024 (sample), due by March 2027.', Object.assign(tm('TM-2026-11'), { rule: 'PMR 22(1), 26(1)(d); PD 2025 cl 11.40; PMR 23(3)', valuation: 'VAL-2027-01', maintenancePlan: 'MRRP-2027-DRAFT' })),
  );
})();

/* general meeting resolutions: votes counted by value (PQ) on a poll where asked, PMR 20(1) */
(function () {
  const R = (id, text, o) => Object.assign({ id, date: '2026-06-18', body: 'GENERAL_MEETING', kind: 'ORDINARY', meeting: 'AGM-2026', text, state: 'IN_FORCE' }, o || {});
  const all = { forValue: 0.4300, againstValue: 0, abstainValue: 0, method: 'Show of hands; no poll asked', note: 'Carried unanimously by those present' };
  window.WORLD.resolutions.push(
    R('AGM-2026-01', 'Confirm the minutes of the AGM of 19 Jun 2025.', { votes: all, rule: 'PMR 17(6)(f)', state: 'SPENT' }),
    R('AGM-2026-02', 'Receive and consider the audited annual financial statements for FY2025/26 (unqualified opinion).', { votes: all, rule: 'PMR 17(6)(j)(v); PMR 26(1)(c)', document: 'DOC-AFS-2025-26', state: 'SPENT' }),
    R('AGM-2026-03', 'Receive the trustees\' report for FY2025/26, including the MRRP implementation report.', { votes: all, rule: 'PMR 17(6)(j)(i); PMR 22(4)', state: 'SPENT' }),
    R('AGM-2026-04', 'Approve the FY2026/27 admin fund budget (R483,600 expenditure; R480,000 to be raised by levy after R3,600 of bank interest) and reserve fund budget (R86,400 contribution).', { votes: { forValue: 0.3875, againstValue: 0.0425, abstainValue: 0, method: 'Poll asked by Mr Steyn (section 12)', against: ['SEC-12'], note: 'Carried 0.3875 to 0.0425' }, rule: 'PMR 17(6)(j)(iv); PMR 26(1)(e); PMR 20(1)', budgets: ['BUD-2026-27-ADMIN', 'BUD-2026-27-RESERVE'], implementedBy: 'TR-2026-06', reviewOn: '2027-06-17' }),
    R('AGM-2026-05', 'Approve the maintenance, repair and replacement plan (MRRP) 2026-2036.', { votes: all, rule: 'PMR 22(1), (3)', maintenancePlan: 'MRRP-2026', reviewOn: '2027-06-17' }),
    R('AGM-2026-06', 'Approve the insurance replacement value schedule (R43,200,000); public liability R10 million; fidelity cover R250,000.', { votes: all, rule: 'PMR 17(6)(j)(ii)-(iii); PMR 23(4), (6), (7); CSOS Regs reg 15', policy: 'POL-2026-27', fidelityCheck: 'FID-2026-27', reviewOn: '2027-06-17' }),
    R('AGM-2026-07', 'Reappoint Jacaranda Audit Inc. as auditor for FY2026/27.', { votes: all, rule: 'PMR 17(6)(j)(vi); PMR 26(1)(c)', organisation: 'org-jacaranda-audit', reviewOn: '2027-06-17' }),
    R('AGM-2026-08', 'The number of trustees is three.', { votes: all, rule: 'PMR 5(3); PMR 17(6)(j)(vii)', reviewOn: '2027-06-17' }),
    R('AGM-2026-09', 'Elect Lerato Mokoena, Pieter van Wyk and Anele Dube as trustees (three nominations for three seats, each with written consent, lodged before the 48-hour cut-off).', { votes: all, rule: 'PMR 7; PMR 17(6)(j)(viii)', elected: ['per-lerato-mokoena', 'per-pieter-vanwyk', 'per-anele-dube'], retired: ['per-johan-pretorius'], nominations: [{ person: 'per-lerato-mokoena', proposer: 'SEC-18', seconder: 'SEC-09', consent: true, lodged: '2026-06-10' }, { person: 'per-pieter-vanwyk', proposer: 'SEC-21', seconder: 'SEC-14', consent: true, lodged: '2026-06-10' }, { person: 'per-anele-dube', proposer: 'SEC-02', seconder: 'SEC-05', consent: true, lodged: '2026-06-12' }], reviewOn: '2027-06-17' }),
    R('AGM-2026-10', 'Direction to the trustees: no unbudgeted admin expenditure above R50,000 in total in FY2026/27 without first reporting to the owners in writing; reserve spending only on MRRP items.', { kind: 'DIRECTION', votes: all, rule: 'PMR 17(6)(m); STSMA s4(c)', direction: 'DIR-2026-01', reviewOn: '2027-06-17' }),
    { id: 'SGM-2026-01/1', date: '2026-10-22', body: 'GENERAL_MEETING', kind: 'SPECIAL', meeting: 'SGM-2026-01', text: 'Add conduct rule 15 (solar panels, inverters and backup batteries) in the wording circulated with the notice of 4 Sep 2026.', rule: 'STSMA s1 (special resolution), s10(2)(b), s10(3)-(5)', state: 'PASSED_AWAITING_CSOS',
      votes: { forValue: 0.4500, againstValue: 0.0775, abstainValue: 0, forNumber: 10, againstNumber: 2, presentValue: 0.5275, presentNumber: 12, against: ['SEC-02', 'SEC-09'], method: 'Poll (value and number)',
        test: 'Special resolution: at least 75% of votes present by value and by number. Value 0.4500 / 0.5275 = 85.3%; number 10 / 12 = 83.3%. Passed.', note: 'Members could ask for the resolution to be held for a week if they had not had the wording; none did. The minutes were closed on 29 Oct after the one-week period for members absent to lodge any objection (PMR 20(9) reading, sample).' },
      ruleAmendment: 'RA-2026-01' },
  );
  window.WORLD.directions = [
    { id: 'DIR-2026-01', resolution: 'AGM-2026-10', text: 'No unbudgeted admin expenditure above R50,000 in total in FY2026/27 without first reporting to the owners in writing; reserve spending only on MRRP items.', capTotal: 50000, usedToDate: 0, reviewOn: '2027-06-17', note: 'Unbudgeted spend so far: none. The R7,800 valuation is from the sundry line (budgeted).' },
  ];
  // action register: every resolution's follow-ups, with owner and due date
  const A = (id, resolution, text, owner, due, state, o) => Object.assign({ id, resolution, text, owner, due, state }, o || {});
  window.WORLD.actions = [
    A('ACT-2026-11-01', 'TM-2026-11/2', 'Sign the acceptance of loss (two trustees) and send with the plumber\'s invoice, CoC and ceiling quote', 'per-lerato-mokoena', '2026-11-26', 'DONE', { doneOn: '2026-11-26', evidence: 'DOC-AOL-2026-002' }),
    A('ACT-2026-11-02', 'TM-2026-11/2', 'Send the written request for the R2,000 excess to Ms Botha (proof within 7 days)', 'per-pieter-vanwyk', '2026-11-26', 'DONE', { doneOn: '2026-11-26', evidence: 'DOC-ER-2026-031' }),
    A('ACT-2026-11-03', 'TM-2026-11/2', 'Pay Moot Ceilings R6,400 on completion and Mr Molefe\'s sign-off', 'per-anele-dube', '2026-12-11', 'DONE', { doneOn: '2026-12-08', evidence: 'PAY-2026-12-06' }),
    A('ACT-2026-11-04', 'TM-2026-11/3', 'Send the acknowledgement of debt and payment arrangement offer to Mr Naidoo (sign by Mon 7 Dec)', 'per-pieter-vanwyk', '2026-11-27', 'DONE', { doneOn: '2026-11-27', evidence: 'COM-2026-11-25' }),
    A('ACT-2026-11-05', 'TM-2026-11/3', 'Watch the AOD instalments (7 Jan R1,200; 5 Feb R1,013.03); if missed, lodge CSOS-APP-2026-001', 'per-pieter-vanwyk', '2027-02-05', 'OPEN', { arrangement: 'AOD-2026-001' }),
    A('ACT-2026-11-06', 'TM-2026-11/4', 'Apply the R490 credit on section 22 against December', 'per-pieter-vanwyk', '2026-12-01', 'DONE', { doneOn: '2026-12-01' }),
    A('ACT-2026-11-07', 'TM-2026-11/5', 'Release the December payments as scheduled', 'per-pieter-vanwyk', '2026-12-31', 'IN_PROGRESS', { remaining: ['PAY-2026-12-09', 'PAY-2026-12-10', 'PAY-2026-12-11'] }),
    A('ACT-2026-11-08', 'TM-2026-11/5', 'Pay the CSOS Q4 levy of R1,680 on Fri 29 Jan 2027', 'per-pieter-vanwyk', '2027-01-29', 'SCHEDULED'),
    A('ACT-2026-11-09', 'TM-2026-11/5', 'Update the MRRP (walk-round 19 Dec) for the AGM pack', 'per-anele-dube', '2027-01-21', 'IN_PROGRESS', { maintenancePlan: 'MRRP-2027-DRAFT' }),
    A('ACT-2026-11-10', 'TM-2026-11/5', 'Get three quotes for the replacement valuation and propose one', 'per-anele-dube', '2026-12-15', 'DONE', { doneOn: '2026-12-15', evidence: 'TR-2026-12' }),
    A('ACT-2026-11-11', 'TM-2026-11/1', 'Distribute the minutes of TM-2026-11 within 7 days', 'per-lerato-mokoena', '2026-12-03', 'DONE', { doneOn: '2026-12-03' }),
    A('ACT-2026-10-01', 'TM-2026-10/2', 'Lodge Form B for conduct rule 15 with CSOS', 'per-lerato-mokoena', '2026-11-05', 'DONE', { doneOn: '2026-10-30' }),
    A('ACT-2026-10-02', 'TM-2026-10/2', 'Answer the CSOS referral on rule 15 (consolidated rules and attendance register) and relodge', 'per-lerato-mokoena', '2026-12-10', 'DONE', { doneOn: '2026-12-04' }),
    A('ACT-2026-10-03', 'TM-2026-10/3', 'Add the boundary wall rebuild to the MRRP draft with two estimates', 'per-anele-dube', '2027-01-21', 'IN_PROGRESS'),
    A('ACT-2026-10-04', 'TM-2026-10/4', 'Inspect section 20\'s balcony repair and close RD-2026-001 with a report to section 19', 'per-anele-dube', '2026-12-18', 'OPEN', { repairDemand: 'RD-2026-001' }),
    A('ACT-2026-09-01', 'TM-2026-09/3', 'Send the repair demand to Mr Sithole', 'per-anele-dube', '2026-09-30', 'DONE', { doneOn: '2026-09-25' }),
    A('ACT-2026-12-01', 'TR-2026-11', 'Send the final written warning to Mr Botes and Ms Mabaso', 'per-lerato-mokoena', '2026-12-04', 'DONE', { doneOn: '2026-12-03', evidence: 'COM-2026-12-03' }),
    A('ACT-2026-12-02', 'TR-2026-12', 'Sign the round robin on the valuation appointment', 'per-anele-dube', '2026-12-18', 'OPEN'),
    A('ACT-2026-06-01', 'TM-2026-06/3', 'Change the bank mandate and file CS 1A', 'per-lerato-mokoena', '2026-07-09', 'DONE', { doneOn: '2026-06-29' }),
  ];
})();

/* ---------- rules: management rules (PMR, prescribed), conduct rules (Mopanie's own, certified 2019), the change in progress ---------- */
window.WORLD.rules = {
  managementRules: { source: 'Prescribed Management Rules, Annexure 1 to the STSMA Regulations (2016), unchanged by Mopanie', changeNeeds: 'Unanimous resolution (STSMA s10(2)(a)) and CSOS approval', note: 'Tally quotes the PMR by number; the text is the regulation\'s.' },
  conductRules: { source: 'Mopanie Gardens conduct rules, substituted 2019 (based on the Prescribed Conduct Rules, Annexure 2, with additions)', certifiedBy: 'CSOS', certifiedOn: '2019-08-14', certificate: 'DOC-RULES-CERT-2019', changeNeeds: 'Special resolution (STSMA s10(2)(b)) and CSOS approval (s10(3)-(5))', fines: 'NONE: the rules contain no fining rule, so the trustees cannot impose fines (STSMA s10(7)-(8) needs a rule that provides for them)',
    items: [
      { no: 1, title: 'Pets', pcr: 'PCR 1', text: 'An owner or occupier may keep a pet only with the trustees\' written consent, which may not be unreasonably withheld and may carry reasonable conditions. Consent may be withdrawn if a condition is breached. Guide, hearing and assistance dogs need no consent.' },
      { no: 2, title: 'Refuse disposal', pcr: 'PCR 2', text: 'Keep refuse in the section until collection day; use the refuse room only for sealed bags.' },
      { no: 3, title: 'Vehicles and parking', pcr: 'PCR 3', text: 'No vehicle may be parked, left or repaired on common property except in the bay allocated; visitors\' bays are for visitors only, for no more than 24 hours; no boats, caravans or trailers without the trustees\' written consent.' },
      { no: 4, title: 'Damage, alterations or additions to common property', pcr: 'PCR 4', text: 'No owner may mark, paint, drive nails into or damage common property without the trustees\' written consent.' },
      { no: 5, title: 'Appearance from outside', pcr: 'PCR 5', text: 'Nothing that changes the appearance of a section or the common property from outside may be done without the trustees\' written consent (awnings, security gates, satellite dishes, patio enclosures).' },
      { no: 6, title: 'Signs and notices', pcr: 'PCR 6', text: 'No sign or notice on common property without consent; for-sale and to-let boards only at the main gate on the board provided.' },
      { no: 7, title: 'Littering', pcr: 'PCR 7', text: 'No littering on common property.' },
      { no: 8, title: 'Laundry', pcr: 'PCR 8', text: 'Laundry may be hung only in the drying yards, not on balconies or windows facing the street.' },
      { no: 9, title: 'Storage of inflammable material', text: 'No inflammable or dangerous material in a section or on common property beyond normal household quantities.' },
      { no: 10, title: 'Behaviour of occupiers', text: 'Owners and occupiers must not use their section or common property in a way that causes a nuisance to other occupiers.' },
      { no: 11, title: 'Eradication of pests', text: 'Keep the section free of pests; allow the body corporate\'s pest controller in on reasonable notice.' },
      { no: 12, title: 'Letting', text: 'An owner who lets must give the trustees the tenant\'s name and contact details and a signed copy of these rules within 7 days of occupation; the owner stays responsible for the tenant\'s compliance.' },
      { no: 13, title: 'Noise', text: 'No noise that disturbs other occupiers; quiet hours 22:00-07:00 on weekdays and 23:00-08:00 on weekends. Building work only 08:00-17:00 on weekdays and 08:00-13:00 on Saturdays.' },
      { no: 14, title: 'Braai and lapa', text: 'Gas braais only on balconies; the lapa may be booked through the trustees; clean up by 22:00.' },
    ],
    pending: [{ no: 15, title: 'Solar panels, inverters and backup batteries', amendment: 'RA-2026-01' }],
  },
};
window.WORLD.ruleAmendments = [
  { id: 'RA-2026-01', kind: 'CONDUCT_RULE_ADD', rule: 15, title: 'Solar panels, inverters and backup batteries', state: 'UNDER_QA',
    wording: 'An owner may install an inverter and lithium battery inside a section, and solar panels on the roof area allocated by the trustees, only with the trustees\' prior written consent, given on: (a) a registered electrician\'s installation plan and an electrical certificate of compliance on completion; (b) no change to the outside appearance other than panels on the allocated roof area; (c) the owner bearing installation, maintenance, removal and roof-repair costs; (d) proof that the installation is noted with the body corporate\'s insurer, with any additional premium for the owner\'s account; (e) the owner\'s written undertaking to remove the installation and restore the roof when the section is sold, unless the buyer takes over the undertaking.',
    why: 'Owners asked at the AGM of 18 Jun 2026 (new business). Section 23 is waiting (CON-2026-006).',
    passedAt: 'SGM-2026-01/1', passedOn: '2026-10-22',
    steps: [
      { on: '2026-08-27', what: 'Wording approved by the trustees', ref: 'TM-2026-08/4' },
      { on: '2026-09-04', what: 'Notice of the SGM with the exact wording (48 days)', ref: 'COM-2026-09-01' },
      { on: '2026-10-22', what: 'Special resolution passed: 85.3% by value, 83.3% by number of those present', ref: 'SGM-2026-01/1' },
      { on: '2026-10-30', what: 'Form B lodged with CSOS (within 10 days; STSMA s10(3); CSOS Act s59(b))', ref: 'TM-2026-10/2', document: 'DOC-FORMB-2026-01' },
      { on: '2026-11-26', what: 'CSOS referred back: asked for the consolidated set of rules and the signed attendance register', ref: 'DOC-CSOS-REFER-2026-01' },
      { on: '2026-12-04', what: 'Relodged with the consolidated rules, signed minutes and attendance register', ref: 'DOC-FORMB-2026-01B' },
    ],
    formB: { lodgedOn: '2026-10-30', relodgedOn: '2026-12-04', csosRef: 'CSOS-QA-2026-GP-08814', attachments: ['Form B', 'Consolidated conduct rules with rule 15', 'Notice of SGM with wording', 'Signed minutes of SGM-2026-01', 'Attendance register and proxy', 'Resolution SGM-2026-01/1'] },
    effective: 'Only when CSOS issues the certificate and the rules are filed (STSMA s10(5)); until then rule 15 cannot be applied',
    nextCheck: '2027-01-15' },
];
window.WORLD.consents = [
  { id: 'CON-2024-002', kind: 'PET', section: 'SEC-08', applicant: 'per-annelie-duplessis', subject: 'One small dog (Maltese, "Bella")', state: 'GRANTED', decidedOn: '2024-04-11', conditions: ['Leashed on common property', 'Owner cleans up', 'Consent withdrawn on repeated nuisance (rule 1)'], rule: 'Conduct rule 1' },
  { id: 'CON-2026-003', kind: 'PET', section: 'SEC-08', applicant: 'per-annelie-duplessis', subject: 'Second small dog (Maltese, "Max")', state: 'GRANTED', decidedAt: 'TR-2026-05', decidedOn: '2026-05-28', conditions: ['As CON-2024-002', 'No more than two dogs'], rule: 'Conduct rule 1' },
  { id: 'CON-2026-004', kind: 'ALTERATION', section: 'SEC-04', applicant: 'per-fatima-patel', subject: 'Enclose the ground-floor patio with aluminium sliding doors', state: 'REFUSED', decidedAt: 'TM-2026-08/3', decidedOn: '2026-08-27', improvement: 'IMP-2026-002', rule: 'Conduct rule 5; STA s24', communication: 'COM-2026-08-03' },
  { id: 'CON-2026-005', kind: 'PET', section: 'SEC-06', applicant: 'per-kabelo-moloi', coSignedBy: 'per-sipho-mthembu', subject: 'One dog (Jack Russell, "Rex")', state: 'GRANTED', decidedAt: 'TR-2026-10', decidedOn: '2026-09-28', conditions: ['Owner co-signs', 'Dog not left alone on the balcony', 'Barking complaints reviewed after one warning'], conductCase: 'CC-2026-003', rule: 'Conduct rule 1' },
  { id: 'CON-2026-006', kind: 'INSTALLATION', section: 'SEC-23', applicant: 'per-mark-jacobs', subject: '5 kW inverter and 10 kWh lithium battery inside the section; no panels yet', state: 'ON_HOLD', requestedOn: '2026-07-14', waitingFor: 'RA-2026-01 (rule 15) certificate from CSOS', note: 'Trustees replied 20 Jul: they will decide under rule 15 once it is in force; Mr Jacobs may send the electrician\'s plan meanwhile (received 9 Nov).', rule: 'Conduct rule 15 (pending)' },
];
window.WORLD.conductCases = [
  { id: 'CC-2026-001', kind: 'PARKING', section: 'SEC-17', respondent: 'per-henk-coetzee', reportedBy: 'per-danie-smit', reportedOn: '2026-08-30', rule: 'Conduct rule 3', facts: 'Boat trailer left in a visitors\' bay for 9 days.', state: 'RESOLVED',
    steps: [{ on: '2026-08-30', what: 'Complaint with photos' }, { on: '2026-09-01', what: 'Letter to Mr Coetzee quoting rule 3, removal within 7 days' }, { on: '2026-09-04', what: 'Trailer moved to a storage yard' }], closedOn: '2026-09-04', notedAt: 'TM-2026-09/4' },
  { id: 'CC-2026-002', kind: 'NOISE', section: 'SEC-13', respondent: 'per-ruan-botes', owner: 'per-lindiwe-mabaso', reportedBy: 'per-werner-steyn', reportedOn: '2026-10-11', rule: 'Conduct rules 10 and 13', facts: 'Loud music after 23:00 on weekends: 11 Oct, 25 Oct, 8 Nov, 22 Nov (complaints from sections 12 and 14).', state: 'FINAL_WARNING',
    steps: [
      { on: '2026-10-12', what: 'First letter to the tenant, copy to the owner (rule 12: owner responsible)' },
      { on: '2026-11-09', what: 'Second complaint; second letter, invitation to a hearing on 1 Dec' },
      { on: '2026-11-23', what: 'Third complaint (22 Nov) with a recording from section 14' },
      { on: '2026-12-01', what: 'Hearing: Mr Botes attended, Ms Mabaso by phone; Mr Botes accepted the complaints', ref: 'HEARING-2026-12-01' },
      { on: '2026-12-02', what: 'Final written warning decided', ref: 'TR-2026-11' },
      { on: '2026-12-03', what: 'Final warning sent to tenant and owner', ref: 'COM-2026-12-03' },
    ],
    nextIfBreach: 'CSOS application for an order under CSOS Act s39(4) (behaviour); no fines (no fining rule)', reviewOn: '2027-03-03' },
  { id: 'CC-2026-003', kind: 'PET', section: 'SEC-06', respondent: 'per-kabelo-moloi', owner: 'per-sipho-mthembu', reportedBy: 'per-lerato-mokoena', reportedOn: '2026-09-10', rule: 'Conduct rule 1', facts: 'A dog kept in section 6 without consent.', state: 'RESOLVED',
    steps: [{ on: '2026-09-10', what: 'Letter: apply for consent within 14 days or remove the dog' }, { on: '2026-09-17', what: 'Application received, co-signed by the owner' }, { on: '2026-09-28', what: 'Consent granted on conditions', ref: 'TR-2026-10' }], closedOn: '2026-09-28', consent: 'CON-2026-005' },
];
window.WORLD.disputes = [
  { id: 'DSP-2026-001', kind: 'LEVY_ARREARS', section: 'SEC-07', parties: ['SCH-MOPANIE', 'per-suresh-naidoo'], state: 'CONTINGENT', opened: '2026-11-26', basis: 'TM-2026-11/3', application: 'CSOS-APP-2026-001', note: 'A CSOS application (s39(1)(e)) is prepared and held. It becomes live only if the AOD is breached.', amountIfLodgedToday: 2238.76, amountNote: 'Balance at 17 Dec R2,213.03 plus interest accrued 1-17 Dec R25.73 (posted 31 Dec); Tally recomputes on the day of lodging.' },
  { id: 'DSP-2026-002', kind: 'LEVY_QUERY', section: 'SEC-12', parties: ['per-werner-steyn', 'SCH-MOPANIE'], state: 'RESOLVED', opened: '2026-07-03', raisedBy: 'per-werner-steyn',
    claim: 'The back-dated adjustment (R600.67 for March-June) is unlawful: the old levy was paid in full.',
    answer: 'Under STSMA s3(2) and PMR 25(3) the old contributions carried over until the new budget was approved; the approved budget (AGM-2026-04) applies to the whole financial year, so the difference for March-June is due. Sent with the budget, TR-2026-06 and the levy notice.', answeredOn: '2026-07-17', outcome: 'Mr Steyn paid R600.67 on 20 Jul (interest of R5.23 on the delay posted 31 Jul under TR-2026-07).', notedAt: 'TM-2026-07/1', route: 'Internal first; CSOS (s38) if not resolved' },
];

/* ---------- compliance calendar FY2026/27 (from data/law/calendar.csv, 28 Feb year-end) ---------- */
(function () {
  const O = (id, due, title, rule, state, o) => Object.assign({ id, due, title, rule, state }, o || {});
  window.WORLD.obligations = [
    O('OBL-2026-01', '2026-02-28', 'Financial year-end FY2025/26; close the books', 'PMR 21(1); PMR 26(1)(a)-(c)', 'DONE', { doneOn: '2026-03-20', owner: 'per-pieter-vanwyk' }),
    O('OBL-2026-02', '2026-02-28', 'Optional interim increase of up to 10% (written trustee resolution)', 'PMR 21(3)(b)', 'DONE', { doneOn: '2026-02-26', evidence: 'TR-2026-01', note: 'Decided not to; levies carried over' }),
    O('OBL-2026-03', '2026-03-31', 'Hand books to the auditor', 'PMR 26(5)(a)', 'DONE', { doneOn: '2026-03-27', evidence: 'AUD-2025-26' }),
    O('OBL-2026-04', '2026-03-31', 'Renew building insurance (policy year from 1 Apr)', 'PMR 23', 'DONE', { doneOn: '2026-03-12', evidence: 'TR-2026-02' }),
    O('OBL-2026-05', '2026-04-30', 'CSOS levy Q1 (Apr-Jun 2026) paid', 'PD 2025 cl 11.40', 'DONE', { doneOn: '2026-04-30', evidence: 'CSOS-Q1-2026/27' }),
    O('OBL-2026-06', '2026-05-31', 'Trustees\' annual report; finalise budgets, MRRP report, insurance schedule', 'PMR 26(1)(f); PMR 22(4); PMR 23(4)', 'DONE', { doneOn: '2026-05-13', evidence: 'TR-2026-03' }),
    O('OBL-2026-07', '2026-06-03', 'AGM notice (14 days; ordinary business)', 'PMR 15(1),(3)', 'DONE', { doneOn: '2026-05-15', evidence: 'COM-2026-05-01' }),
    O('OBL-2026-08', '2026-06-30', 'Audited AFS signed (within 4 months of year-end)', 'PMR 26(5)(d)', 'DONE', { doneOn: '2026-05-28', evidence: 'TR-2026-04' }),
    O('OBL-2026-09', '2026-06-30', 'Hold the AGM', 'PMR 17(1)', 'DONE', { doneOn: '2026-06-18', evidence: 'AGM-2026' }),
    O('OBL-2026-10', '2026-06-25', 'Distribute AGM minutes (7 days)', 'PMR 9(e)', 'DONE', { doneOn: '2026-06-24' }),
    O('OBL-2026-11', '2026-07-02', 'Levy notice and s3(5) certificates (14 days after the budget)', 'PMR 25(1); STSMA s3(5)', 'DONE', { doneOn: '2026-06-26', evidence: 'LN-2026-06' }),
    O('OBL-2026-12', '2026-07-09', 'First trustee meeting: chair, dates, delegations', 'PMR 12(3); PMR 11(2); PMR 21(3)(g)', 'DONE', { doneOn: '2026-06-25', evidence: 'TR-2026-08' }),
    O('OBL-2026-13', '2026-06-30', 'CSOS annual return CS2 with AFS, draft minutes, resolutions, levy schedule', 'CSOS Act s59(b); CSOS Regs reg 18(1)', 'DONE', { doneOn: '2026-06-26', evidence: 'CS2-2026' }),
    O('OBL-2026-14', '2026-07-09', 'CS 1A for the change of trustees', 'CSOS Act s59-60', 'DONE', { doneOn: '2026-06-29', evidence: 'TM-2026-06/3' }),
    O('OBL-2026-15', '2026-07-30', 'CSOS levy Q2 (Jul-Sep 2026) paid', 'PD 2025 cl 11.40', 'DONE', { doneOn: '2026-07-30', evidence: 'CSOS-Q2-2026/27' }),
    O('OBL-2026-16', '2026-08-31', 'Income tax return ITR14 for FY2025/26 (s10(1)(e) receipts exempt; interest above R50,000 taxable)', 'Income Tax Act s10(1)(e)', 'DONE', { doneOn: '2026-08-21', evidence: 'TAX-2026-ITR14' }),
    O('OBL-2026-17', '2026-10-30', 'CSOS levy Q3 (Oct-Dec 2026) paid', 'PD 2025 cl 11.40', 'DONE', { doneOn: '2026-10-29', evidence: 'CSOS-Q3-2026/27' }),
    O('OBL-2026-18', '2026-11-05', 'Form B for SGM-2026-01/1 (10 days)', 'PMR 27(1)(a); STSMA s10(5)', 'DONE', { doneOn: '2026-10-30', evidence: 'RA-2026-01' }),
    O('OBL-2026-19', '2026-11-30', 'Mid-year check: reserve spend vs plan; budget variance', 'PMR 24(5),(6)', 'DONE', { doneOn: '2026-11-26', evidence: 'P-2026-10' }),
    O('OBL-2026-20', '2026-12-31', 'Start the AGM pack: update the MRRP', 'PMR 22(1); PMR 26(1)(d)', 'IN_PROGRESS', { owner: 'per-anele-dube', evidence: 'MRRP-2027-DRAFT', note: 'Walk-round Sat 19 Dec' }),
    O('OBL-2026-21', '2026-12-31', 'Replacement valuation due (last March 2024): commission it', 'PMR 23(3)', 'IN_PROGRESS', { owner: 'per-anele-dube', evidence: 'TR-2026-12', note: 'Round robin closes 18 Dec' }),
    O('OBL-2026-22', '2026-12-24', 'Records request from section 19 (10 days)', 'PMR 27(3)', 'DUE_SOON', { owner: 'per-lerato-mokoena', evidence: 'AR-2026-004' }),
    O('OBL-2027-01', '2027-01-29', 'CSOS levy Q4 (Jan-Mar 2027) paid (scheduled Fri 29 Jan)', 'PD 2025 cl 11.40', 'SCHEDULED', { owner: 'per-pieter-vanwyk', evidence: 'TM-2026-11/5' }),
    O('OBL-2027-02', '2027-01-31', 'Draft FY2027/28 budgets; Reg 2 reserve test', 'Regs reg 2; PMR 22(2); PMR 26(1)(e)', 'IN_PROGRESS', { owner: 'per-pieter-vanwyk', evidence: 'BUD-2027-28-ADMIN-DRAFT' }),
    O('OBL-2027-03', '2027-01-31', 'Review insurance schedule, public liability and fidelity minimum', 'PMR 23(4),(6),(7); CSOS Regs reg 15', 'AT_RISK', { owner: 'per-lerato-mokoena', evidence: 'FID-2027-28-EST', note: 'Estimated minimum R319,980 at 28 Feb 2027 is above the R250,000 cover; raise at renewal' }),
    O('OBL-2027-04', '2027-02-28', 'Year-end FY2026/27; optional interim increase up to 10%', 'PMR 21(1); PMR 21(3)(b)', 'UPCOMING', { owner: 'per-pieter-vanwyk', note: 'Draft budget is +10.7%; an interim 10% increase would cut the back-dated adjustment' }),
    O('OBL-2027-05', '2027-03-12', 'Valuation report received (three years after VAL-2024-01)', 'PMR 23(3)', 'UPCOMING', { evidence: 'VAL-2027-01' }),
    O('OBL-2027-06', '2027-03-31', 'Renew building insurance with the new schedule', 'PMR 23', 'UPCOMING', { evidence: 'POL-2026-27' }),
    O('OBL-2027-07', '2027-04-30', 'CSOS levy Q1 (Apr-Jun 2027)', 'PD 2025 cl 11.40', 'UPCOMING'),
    O('OBL-2027-08', '2027-06-30', 'AGM 2027 (planned 17 Jun)', 'PMR 17(1)', 'UPCOMING', { evidence: 'AGM-2027' }),
    O('OBL-2027-09', '2027-06-30', 'CS2 annual return 2027', 'CSOS Act s59(b)', 'UPCOMING'),
  ];
  window.WORLD.csosReturns = [
    { id: 'CS2-2026', form: 'CS2', year: 'FY2025/26', filedOn: '2026-06-26', dueBy: '2026-06-30', by: 'per-lerato-mokoena', channel: 'CSOS Connect', attachments: ['AFS FY2025/26 (DOC-AFS-2025-26)', 'Draft AGM minutes (DOC-MIN-AGM-2026)', 'Resolutions AGM-2026-01..10', 'Approved levy schedule LS-FY2026-27'], state: 'ACKNOWLEDGED', reference: 'CSOS ref GP/55120/2026' },
    { id: 'CS1A-2026', form: 'CS 1A', reason: 'Change of trustees (Pretorius out, Dube in)', filedOn: '2026-06-29', by: 'per-lerato-mokoena', state: 'ACKNOWLEDGED' },
    { id: 'CS2-2027', form: 'CS2', year: 'FY2026/27', dueBy: '2027-06-30', state: 'NOT_STARTED' },
  ];
  window.WORLD.audits = [
    { id: 'AUD-2025-26', year: 'FY2025/26', auditor: 'org-jacaranda-audit', partner: 'per-refilwe-sebego', appointedAt: 'AGM-2025', booksHandedOn: '2026-03-27', fieldworkOn: ['2026-04-14', '2026-04-15'], queries: 6, queriesClosedOn: '2026-05-08', opinion: 'Unqualified', signedOn: '2026-05-28', fee: 18000, paidBy: 'PAY-2026-07-10', approvedAt: 'TR-2026-04', document: 'DOC-AFS-2025-26', note: 'Paid 31 Jul on TM-2026-07/2.' },
    { id: 'AUD-2026-27', year: 'FY2026/27', auditor: 'org-jacaranda-audit', partner: 'per-refilwe-sebego', appointedAt: 'AGM-2026-07', state: 'PLANNED', booksDueOn: '2027-03-31', signBy: '2027-06-30', pack: { state: 'BUILDING', items: [
      { item: 'Monthly packs March 2026 to February 2027 with both reconciliations', state: '9 of 12 closed (P-2026-12 in progress)' },
      { item: 'Resolution register with evidence', state: 'READY' },
      { item: 'Owner ledgers and age analysis at 28 Feb', state: 'AT_YEAR_END' },
      { item: 'Reserve fund movements and MRRP spend', state: 'READY (no reserve spend this year)' },
      { item: 'CSOS levy control and proof of payments', state: 'READY to Q3; Q4 on 29 Jan' },
      { item: 'Claims register and control account', state: 'READY (CLM-2026-002 at zero)' },
      { item: 'Bank confirmations (FNB)', state: 'REQUEST IN MARCH' },
    ] },
      openQueries: [{ id: 'AQ-2026-01', from: 'per-refilwe-sebego', on: '2026-12-09', text: 'Interim question: please confirm the basis for the July back-dated adjustment and how the CSOS levy was treated on it.', answer: 'TR-2026-06 and the levy notice of 26 Jun; no CSOS levy charged on the adjustment (trustee decision, noted in the July pack).', answeredBy: 'per-pieter-vanwyk', answeredOn: '2026-12-10', state: 'ANSWERED' }, { id: 'AQ-2026-02', from: 'per-refilwe-sebego', on: '2026-12-09', text: 'Please send the claim file for CLM-2026-002 once closed, to test the control account.', state: 'OPEN', due: '2027-01-29' }] },
  ];
  window.WORLD.taxReturns = [
    { id: 'TAX-2026-ITR14', form: 'ITR14', taxYear: 'FY2025/26 (year ended 28 Feb 2026)', taxRef: '9xxxxxx412 (masked)', filedOn: '2026-08-21', preparedBy: 'org-ledwaba-bookkeeping', fee: 1500, feePayment: 'PAY-2026-08-07', basis: 'Levies exempt under s10(1)(e); interest and other income: first R50,000 exempt', interestIncome: { admin: 3540, reserve: 5880, total: 9420 }, taxableIncome: 0, assessment: { on: '2026-09-04', result: 'Nil assessment' }, state: 'ASSESSED' },
    { id: 'TAX-2027-ITR14', form: 'ITR14', taxYear: 'FY2026/27', state: 'NOT_STARTED', estimatedInterest: { admin: 3600, reserve: 7900 }, note: 'Below R50,000; nil expected' },
  ];
})();

/* ---------- document library (S66). Every DOC-* id used anywhere in the world is listed here.
 * retention: PMR 26(3) financial records 6 years; PMR 27(1) minutes, rules, registers for the life of the scheme. ---------- */
(function () {
  const D = (id, title, kind, date, o) => Object.assign({ id, title, kind, date, file: `${id.toLowerCase()}.pdf`, access: 'MEMBERS' }, o || {});
  const docs = [
    D('DOC-RULES-CERT-2019', 'CSOS certificate: Mopanie conduct rules (2019)', 'RULES', '2019-08-14', { retention: 'PERMANENT' }),
    D('DOC-VAL-2024-01', 'Replacement valuation report, Capital Valuations', 'VALUATION', '2024-03-12', { retention: 'PERMANENT' }),
    D('DOC-AFS-2025-26', 'Audited annual financial statements FY2025/26', 'AFS', '2026-05-28', { retention: '6 years', link: 'AUD-2025-26' }),
    D('DOC-AGM-2026-NOTICE', 'Notice of AGM 18 Jun 2026 with pack', 'NOTICE', '2026-05-15', { link: 'AGM-2026' }),
    D('DOC-MIN-AGM-2026', 'Minutes: AGM 18 Jun 2026 (signed)', 'MINUTES', '2026-06-24', { retention: 'PERMANENT', link: 'AGM-2026' }),
    D('DOC-LN-2026-06', 'Levy notice FY2026/27 (PMR 25(1)) with s3(5) certificates', 'LEVY_NOTICE', '2026-06-26', { link: 'LN-2026-06' }),
    D('DOC-LC-2026', 'Levy certificates FY2026/27 (24)', 'LEVY_CERTIFICATE', '2026-06-26', { access: 'OWNER_OWN' }),
    D('DOC-TR-2026-07', 'Written trustee resolution TR-2026-07 (interest and collection policy), signed', 'RESOLUTION', '2026-06-25', { retention: 'PERMANENT', link: 'TR-2026-07' }),
    D('DOC-SGM-2026-01-NOTICE', 'Notice of SGM 22 Oct 2026 with the exact wording of rule 15', 'NOTICE', '2026-09-04', { link: 'SGM-2026-01' }),
    D('DOC-MIN-SGM-2026-01', 'Minutes: SGM 22 Oct 2026 (signed) and attendance register', 'MINUTES', '2026-10-28', { retention: 'PERMANENT', link: 'SGM-2026-01' }),
    D('DOC-FORMB-2026-01', 'Form B: notification of rule change (rule 15)', 'CSOS', '2026-10-30', { link: 'RA-2026-01' }),
    D('DOC-CSOS-REFER-2026-01', 'CSOS quality assurance: referral back of rule 15', 'CSOS', '2026-11-26', { link: 'RA-2026-01' }),
    D('DOC-FORMB-2026-01B', 'Form B relodged with consolidated rules', 'CSOS', '2026-12-04', { link: 'RA-2026-01' }),
    D('DOC-POL-2026-27', 'Building policy schedule KMI-ST-0042871 (1 Apr 2026-31 Mar 2027)', 'INSURANCE', '2026-03-30', { link: 'POL-2026-27' }),
    D('DOC-RD-2026-001', 'Repair demand to section 20 (balcony)', 'LETTER', '2026-10-01', { access: 'TRUSTEES_AND_PARTIES', link: 'RD-2026-001' }),
    D('DOC-FN-2026-011', 'Final notice PMR 25(2), section 7', 'FINAL_NOTICE', '2026-11-10', { access: 'TRUSTEES_AND_OWNER', personal: true, link: 'FN-2026-011' }),
    D('DOC-PACK-2026-10', 'Month-end pack October 2026', 'MONTH_END_PACK', '2026-11-09', { retention: '6 years', link: 'P-2026-10' }),
    D('DOC-PACK-2026-11', 'Month-end pack November 2026', 'MONTH_END_PACK', '2026-12-08', { retention: '6 years', link: 'P-2026-11' }),
    D('DOC-AOD-2026-001', 'Acknowledgement of debt and payment arrangement, section 7 (signed 4 Dec)', 'AGREEMENT', '2026-12-04', { access: 'TRUSTEES_AND_OWNER', personal: true, link: 'AOD-2026-001' }),
    D('DOC-CSOS-APP-2026-001', 'CSOS application pack, section 7 (prepared, not lodged)', 'CSOS', '2026-12-01', { access: 'TRUSTEES', personal: true, link: 'CSOS-APP-2026-001' }),
    D('DOC-CLR-2026-001', 'Levy clearance certificate, section 1', 'CLEARANCE', '2026-12-11', { access: 'TRUSTEES_AND_OWNER', link: 'CLR-2026-001' }),
    D('DOC-INC-2026-031', 'Incident report: burst geyser, section 14', 'INCIDENT', '2026-11-12', { link: 'INC-2026-031' }),
    D('DOC-COC-14-2019', 'Plumbing CoC, section 14 geyser (2019)', 'COC', '2019-05-07', { retention: 'PERMANENT', link: 'CMP-GEY-14' }),
    D('DOC-COC-14-2026', 'Plumbing CoC, section 14 geyser replacement (2026)', 'COC', '2026-11-13', { retention: 'PERMANENT', link: 'CMP-GEY-14' }),
    D('DOC-QT-2026-019-A', 'Quote: Moot Ceilings, section 9 ceiling', 'QUOTE', '2026-11-16', { link: 'WO-2026-019' }),
    D('DOC-QT-2026-020-A', 'Quote A: Pretoria Coatings, exterior painting', 'QUOTE', '2026-12-09', { link: 'QT-2026-020-A' }),
    D('DOC-QT-2026-020-B', 'Quote B: Highveld Painters, exterior painting', 'QUOTE', '2026-12-10', { link: 'QT-2026-020-B' }),
    D('DOC-QT-2026-020-C', 'Quote C: Rooftop Seal, exterior painting', 'QUOTE', '2026-12-14', { link: 'QT-2026-020-C' }),
    D('DOC-CLM2-FORM', 'Claim form LB-26-4471', 'CLAIM', '2026-11-12', { link: 'CLM-2026-002' }),
    D('DOC-CLM2-PHOTOS', 'Claim photos (7)', 'CLAIM', '2026-11-12', { link: 'CLM-2026-002' }),
    D('DOC-CLM2-PLUMBREP', 'Plumber\'s report', 'CLAIM', '2026-11-13', { link: 'CLM-2026-002' }),
    D('DOC-CLM2-ASSESS', 'Assessor\'s report', 'CLAIM', '2026-11-17', { link: 'CLM-2026-002' }),
    D('DOC-CLM2-APPROVAL', 'Insurer\'s approval letter', 'CLAIM', '2026-11-25', { link: 'CLM-2026-002' }),
    D('DOC-AOL-2026-002', 'Acceptance of loss, signed by two trustees', 'CLAIM', '2026-11-26', { link: 'CLM-2026-002' }),
    D('DOC-ER-2026-031', 'Excess request and proof of payment', 'CLAIM', '2026-11-26', { link: 'ER-2026-031' }),
    D('DOC-CLM2-INVOICES', 'Plumber and ceiling invoices', 'CLAIM', '2026-12-04', { link: 'CLM-2026-002' }),
    D('DOC-CLM2-SIGNOFF', 'Completion photos and owner sign-off', 'CLAIM', '2026-12-04', { link: 'CLM-2026-002' }),
    D('DOC-CLM2-REMIT', 'Insurer\'s remittance advice', 'CLAIM', '2026-12-15', { link: 'CLM-2026-002' }),
    D('DOC-LF-0925', 'Leak detection report, LeakFind (Sep 2025)', 'REPORT', '2025-09-25'),
  ];
  for (let i = 1; i <= 24; i++) { const s = String(i).padStart(2, '0'); docs.push(D(`DOC-LC-2026-${s}`, `Levy certificate FY2026/27, section ${i} (STSMA s3(5))`, 'LEVY_CERTIFICATE', '2026-06-26', { access: 'TRUSTEES_AND_OWNER', section: `SEC-${s}`, link: `LC-2026-${s}` })); }
  for (const m of ['03', '04', '05', '06', '07', '08', '09', '10', '11']) docs.push(D(`DOC-MIN-TM-2026-${m}`, `Minutes: trustee meeting TM-2026-${m} (signed)`, 'MINUTES', null, { retention: 'PERMANENT', access: 'MEMBERS', link: `TM-2026-${m}` }));
  for (const n of [1, 2, 3, 5, 6, 7, 9, 10, 12, 13, 14, 15, 16, 19, 21, 22, 23, 24]) { const s = String(n).padStart(2, '0'); docs.push(D(`DOC-ELECT-${s}`, `Written election of email for notices, section ${n} (PMR 4(5))`, 'SERVICE_ELECTION', null, { access: 'TRUSTEES_AND_OWNER', personal: true, section: `SEC-${s}` })); }
  const mt = Object.fromEntries((window.WORLD.meetings || []).map((m) => [m.id, m]));
  for (const d of docs) if (!d.date && d.link && mt[d.link]) d.date = (mt[d.link].minutes && mt[d.link].minutes.distributedOn) || mt[d.link].date;
  for (const p of window.WORLD.people || []) { const e = p.serviceAddress && p.serviceAddress.evidence; const d = e && docs.find((x) => x.id === e); if (d && (!d.date || p.serviceAddress.electedOn < d.date)) d.date = p.serviceAddress.electedOn; }
  window.WORLD.documents = docs;
})();

/* ---------- records access requests (PMR 27(3): within 10 days; costs per PMR 27(5)) ---------- */
window.WORLD.accessRequests = [
  { id: 'AR-2026-001', requester: 'per-werner-steyn', section: 'SEC-12', receivedOn: '2026-07-06', asked: 'The approved budget and the AGM minutes showing the vote', basis: 'PMR 27(3)', dueBy: '2026-07-16', providedOn: '2026-07-07', state: 'CLOSED', provided: ['DOC-MIN-AGM-2026', 'DOC-LN-2026-06'], cost: 0 },
  { id: 'AR-2026-002', requester: 'per-yusuf-mahomed', for: 'Sale of section 1 (CLR-2026-001)', receivedOn: '2026-12-09', asked: 'Levy clearance figures, the conduct rules and the latest AGM minutes for the buyer', basis: 'STSMA s15B(3)(a)(i)(aa); PMR 27(3)', dueBy: '2026-12-19', providedOn: '2026-12-11', state: 'CLOSED', provided: ['DOC-CLR-2026-001 (figures)', 'DOC-RULES-CERT-2019', 'DOC-MIN-AGM-2026'], cost: 0, note: 'The certificate itself is signed by two trustees on a resolution once the amount is paid (TM-2027-01).' },
  { id: 'AR-2026-003', requester: 'per-suresh-naidoo', section: 'SEC-07', receivedOn: '2026-12-10', asked: 'Full statement history for section 7 since March, with interest workings', basis: 'PMR 25(7) (statement on request); PMR 27(3)', dueBy: '2026-12-20', providedOn: '2026-12-11', state: 'CLOSED', provided: ['Statement SEC-07 1 Mar-11 Dec 2026 (generated)'], cost: 0 },
  { id: 'AR-2026-004', requester: 'per-grace-mokwena', section: 'SEC-19', receivedOn: '2026-12-14', asked: 'The repair demand to section 20, the plumber\'s findings and the trustees\' minute on responsibility (her ceiling damage)', basis: 'PMR 27(3)', dueBy: '2026-12-24', state: 'OPEN', owner: 'per-lerato-mokoena', draft: ['DOC-RD-2026-001', 'DOC-MIN-TM-2026-09'], redact: 'Section 20 owner\'s ID number and bank details', note: 'Due Thu 24 Dec (10 days).' },
];

/* ---------- registers (PMR 27(1)) as projections over the records above ---------- */
window.WORLD.registers = [
  { id: 'REG-MEMBERS', title: 'Register of members (owners) and their service addresses', rule: 'PMR 27(1)(a); PMR 4', source: 'ownerships, people.serviceAddress', updatedOn: '2026-12-11' },
  { id: 'REG-TRUSTEES', title: 'Register of trustees, terms and declared interests', rule: 'PMR 27(1)(b); PMR 8', source: 'trusteeBoard', updatedOn: '2026-09-23' },
  { id: 'REG-BONDHOLDERS', title: 'Register of bondholders', rule: 'PMR 27(1)(a)', source: 'bondholders', updatedOn: '2026-07-15' },
  { id: 'REG-OCCUPIERS', title: 'Register of tenants and occupiers', rule: 'Conduct rule 12', source: 'occupancies', updatedOn: '2026-10-02' },
  { id: 'REG-RESOLUTIONS', title: 'Register of resolutions', rule: 'PMR 27(1)(c)', source: 'resolutions', updatedOn: '2026-12-16' },
  { id: 'REG-CONSENTS', title: 'Register of consents and pets', rule: 'Conduct rules 1, 4, 5', source: 'consents', updatedOn: '2026-09-28' },
  { id: 'REG-CONTRACTORS', title: 'Contractors and their COIDA, liability cover and expiries', rule: 'PMR 9(d); OHSA', source: 'contractors', updatedOn: '2026-12-07' },
  { id: 'REG-ASSETS', title: 'Assets and components (MRRP)', rule: 'PMR 22', source: 'components', updatedOn: '2026-12-10' },
  { id: 'REG-CLAIMS', title: 'Insurance claims register', rule: 'PMR 23', source: 'claims', updatedOn: '2026-12-15' },
  { id: 'REG-KEYS', title: 'Keys, remotes and access tags', rule: 'Scheme practice', source: 'keys', updatedOn: '2026-11-02' },
];
window.WORLD.keys = [
  { id: 'KEY-GATE', what: 'Gate remotes', issued: 52, spare: 4, holder: 'per-anele-dube', note: 'Each section 2; 4 spares in the key safe' },
  { id: 'KEY-PLANT', what: 'Pump room and DB keys', issued: 3, holder: 'per-anele-dube', note: 'Handed over by Johan Pretorius (HO-2026-01)' },
  { id: 'KEY-LAPA', what: 'Lapa key', issued: 1, holder: 'per-lerato-mokoena' },
  { id: 'KEY-BANK', what: 'FNB online banking (users, not keys)', holders: ['per-lerato-mokoena', 'per-pieter-vanwyk', 'per-anele-dube'], viewOnly: ['per-kgomotso-ledwaba'], note: 'Johan Pretorius revoked 22 Jun 2026' },
];

/* ---------- handovers (S77): from the agent, and trustee to trustee; plus the live pack ---------- */
window.WORLD.handovers = [
  { id: 'HO-2025-01', kind: 'AGENT_TO_BODY_CORPORATE', from: 'org-capitol-managers', to: 'SCH-MOPANIE', receivedBy: 'per-lerato-mokoena', demandedOn: '2025-09-01', dueBy: '2025-09-10', receivedOn: '2025-09-10', rule: 'PMR 27(7) (within 10 days)', state: 'CLOSED_WITH_GAPS',
    items: [
      { item: 'Owner ledgers and age analysis at 31 Aug 2025', state: 'RECEIVED' },
      { item: 'Bank statements and reconciliations (Mar-Aug 2025)', state: 'RECEIVED' },
      { item: 'Minutes book and resolutions', state: 'RECEIVED', note: 'No written interest resolution found; TR-2025-04 adopted 27 Jun 2025 already' },
      { item: 'Insurance policy and claims history', state: 'RECEIVED' },
      { item: 'Contractor contracts', state: 'PARTIAL', note: 'Security contract missing; re-signed with Sentinel Oct 2025' },
      { item: 'Building plans and sectional plan', state: 'MISSING', note: 'Copy obtained from the Deeds Office (SG plan) Nov 2025' },
      { item: 'Keys, remotes, alarm codes', state: 'RECEIVED' },
      { item: 'Bank mandate change (agent removed)', state: 'DONE', on: '2025-09-02' },
    ] },
  { id: 'HO-2026-01', kind: 'TRUSTEE_TO_TRUSTEE', from: 'per-johan-pretorius', to: 'per-anele-dube', portfolio: 'Maintenance', startedOn: '2026-06-19', completedOn: '2026-07-03', state: 'CLOSED',
    items: [
      { item: 'Open incidents and work orders', state: 'DONE', refs: ['WO-2026-007', 'WO-2026-009'] },
      { item: 'Contractor list with contacts and expiries', state: 'DONE' },
      { item: 'Component register and MRRP working file', state: 'DONE', refs: ['MRRP-2026'] },
      { item: 'Keys: pump room, DB, spare remotes', state: 'DONE', refs: ['KEY-PLANT', 'KEY-GATE'] },
      { item: 'Online banking user revoked; mandate changed', state: 'DONE', on: '2026-06-29', refs: ['TM-2026-06/3'] },
      { item: 'WhatsApp groups: admin rights moved', state: 'DONE' },
      { item: 'Walk-round of the buildings together', state: 'DONE', on: '2026-06-27' },
    ] },
  { id: 'HO-LIVE', kind: 'LIVE_PACK', for: 'Whoever takes over a portfolio next, or a managing agent', state: 'CURRENT', generatedOn: '2026-12-17',
    contents: [
      { section: 'Money', items: ['Owner balances at 17 Dec (ageAnalyses 2026-12-17)', 'Both reconciliations at 30 Nov (P-2026-11)', 'Unallocated: UNR-2026-12-01 R2,030', 'Payments awaiting release: PAY-2026-12-09, PAY-2026-12-10, PAY-2026-12-11', 'CSOS Q4 due 29 Jan'] },
      { section: 'Collections', items: ['ARR-2026-007 under arrangement (AOD-2026-001; next 7 Jan)', 'ARR-2026-012 and ARR-2026-015 (December unpaid)'] },
      { section: 'Decisions', items: ['Standing resolutions and their review dates (TR-2026-06, TR-2026-07 and TR-2026-08 review at AGM 2027)', 'Open round robin TR-2026-12'] },
      { section: 'Building', items: ['RD-2026-001 to close', 'WO-2026-020 painting quotes (COIDA issue on quote B)', 'MRRP-2027-DRAFT'] },
      { section: 'Insurance', items: ['CLM-2026-002 ready to close', 'Valuation VAL-2027-01', 'Fidelity estimate above cover'] },
      { section: 'Rules and people', items: ['RA-2026-01 at CSOS', 'CC-2026-002 final warning (review 3 Mar)', 'AR-2026-004 due 24 Dec'] },
      { section: 'Access', items: ['Bank users', 'CSOS Connect holder: Lerato Mokoena', 'SARS eFiling: Ledwaba Bookkeeping (tax practitioner)', 'Keys register'] },
    ] },
];

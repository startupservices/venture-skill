/* world-comms.js — notices and communications with delivery proof, the message log (WhatsApp, email, calls),
 * owner questions, rules-assistant answers, tasks and the Today screen per trustee, the schemes list,
 * the outside rooms (bookkeeper, auditor, broker) and the owner/tenant portal.
 * SAMPLE DATA. Fictional scheme; the rules cited are real. */
window.WORLD = window.WORLD || {};
(function () {
  const C = (id, sentOn, kind, subject, o) => Object.assign({ id, sentOn, kind, subject }, o || {});
  window.WORLD.communications = [
    C('COM-2026-05-01', '2026-05-15', 'NOTICE_AGM', 'Notice of the annual general meeting, Thu 18 June 2026', { from: 'per-lerato-mokoena', audience: 'ALL_MEMBERS_AND_BONDHOLDERS', recipients: 38, channels: { email: 33, hand: 5 }, document: 'DOC-AGM-2026-NOTICE', meeting: 'AGM-2026', rule: 'PMR 15(1),(3)', proof: 'Email log: 33 delivered; hand: 5 signed receipts' }),
    C('COM-2026-06-01', '2026-06-24', 'MINUTES', 'Minutes of the AGM of 18 June 2026', { from: 'per-lerato-mokoena', audience: 'ALL_MEMBERS', recipients: 24, channels: { email: 19, hand: 5 }, document: 'DOC-MIN-AGM-2026', rule: 'PMR 9(e)' }),
    C('COM-2026-06-02', '2026-06-26', 'LEVY_NOTICE', 'Your levy for FY2026/27 and the July adjustment', { from: 'per-pieter-vanwyk', audience: 'ALL_OWNERS', recipients: 24, channels: { email: 19, hand: 5 }, document: 'DOC-LN-2026-06', levyNotice: 'LN-2026-06', rule: 'PMR 25(1); STSMA s3(5)',
      body: 'From 1 July your monthly levy is R1,670.00 (70 m²), R2,030.00 (85 m²) or R2,510.00 (105 m²), payable in advance on the 1st of each month or the next business day. A once-off adjustment for March to June is charged on 1 July. Interest on overdue amounts is 1.5% a month (TR-2026-07). If you dispute an amount, write to the trustees first; then CSOS (CSOS Act s38).' }),
    C('COM-2026-08-03', '2026-08-28', 'LETTER', 'Your request to enclose the patio (section 4)', { from: 'per-lerato-mokoena', to: ['per-fatima-patel'], channels: { whatsapp: 1, hand: 1 }, consent: 'CON-2026-004', resolution: 'TM-2026-08/3' }),
    C('COM-2026-09-01', '2026-09-04', 'NOTICE_SGM', 'Notice of a special general meeting, Thu 22 October 2026: conduct rule 15 (solar and inverters)', { from: 'per-lerato-mokoena', audience: 'ALL_MEMBERS_AND_BONDHOLDERS', recipients: 38, channels: { electedEmail: 31, hand: 5, registeredPost: 2 }, document: 'DOC-SGM-2026-01-NOTICE', meeting: 'SGM-2026-01', rule: 'STSMA s6(2)-(4)', proof: 'Registered post slips RD 4471 2xx ZA and RD 4471 3xx ZA (sections 13 and 15 absentee owners without email election on file for special notices)' }),
    C('COM-2026-10-01', '2026-10-01', 'LETTER', 'Repair demand: balcony waterproofing and drain, section 20', { from: 'per-anele-dube', to: ['per-bongani-sithole'], cc: ['per-grace-mokwena'], channels: { email: 0, hand: 1 }, document: 'DOC-RD-2026-001', repairDemand: 'RD-2026-001', rule: 'STSMA s13(1)(c); s4(e)' }),
    C('COM-2026-10-02', '2026-10-12', 'LETTER', 'Noise complaints (conduct rule 13)', { from: 'per-lerato-mokoena', to: ['per-ruan-botes'], cc: ['per-lindiwe-mabaso'], channels: { whatsapp: 1, email: 1 }, conductCase: 'CC-2026-002' }),
    C('COM-2026-11-01', '2026-11-03', 'REMINDER', 'Reminder: November levy', { from: 'per-pieter-vanwyk', to: ['per-suresh-naidoo'], channels: { email: 1 }, reminder: 'REM-2026-11-01', delegation: 'D3' }),
    C('COM-2026-11-07', '2026-11-04', 'EMAIL', 'Please confirm your payment of R2,030.00 (ref "NOV LEVY")', { from: 'per-pieter-vanwyk', to: ['per-themba-nkosi'], channels: { email: 1 }, unallocated: 'UNR-2026-11-01', reply: { on: '2026-11-05', text: 'Yes that is mine, section 11. Sorry, I always forget the MG11.' } }),
    C('COM-2026-11-12', '2026-11-10', 'FINAL_NOTICE', 'Final notice: section 7 levy account (PMR 25(2))', { from: 'per-pieter-vanwyk', to: ['per-suresh-naidoo'], channels: { email: 1, hand: 1 }, finalNotice: 'FN-2026-011', document: 'DOC-FN-2026-011', deliveries: ['DLV-2026-11-021', 'DLV-2026-11-022'], delegation: 'D3', notTo: ['per-palesa-mahlangu'] }),
    C('COM-2026-11-20', '2026-11-19', 'AGENDA', 'Agenda: trustee meeting Thu 26 November', { from: 'per-lerato-mokoena', to: ['per-pieter-vanwyk', 'per-anele-dube'], channels: { email: 2 }, meeting: 'TM-2026-11', rule: 'PMR 11(1)' }),
    C('COM-2026-11-25', '2026-11-27', 'LETTER', 'Section 7: acknowledgement of debt and payment arrangement offer', { from: 'per-pieter-vanwyk', to: ['per-suresh-naidoo'], channels: { email: 1 }, resolution: 'TM-2026-11/3', attachments: ['Statement 1 Mar-27 Nov', 'Draft AOD (three instalments)', 'TR-2026-07', 'FN-2026-011'], deadline: '2026-12-07' }),
    C('COM-2026-11-26', '2026-11-26', 'LETTER', 'Excess for your geyser claim: R2,000', { from: 'per-pieter-vanwyk', to: ['per-riana-botha'], channels: { email: 1, whatsapp: 1 }, excessRequest: 'ER-2026-031', document: 'DOC-ER-2026-031' }),
    C('COM-2026-12-01', '2026-12-03', 'MINUTES', 'Minutes: trustee meeting 26 November', { from: 'per-lerato-mokoena', audience: 'ALL_MEMBERS', recipients: 24, channels: { email: 19, hand: 5 }, document: 'DOC-MIN-TM-2026-11', rule: 'PMR 9(e)', redacted: 'Section 7 item shown as "an owner in arrears" in the members\' copy' }),
    C('COM-2026-12-03', '2026-12-03', 'LETTER', 'Final written warning: noise (conduct rules 10 and 13)', { from: 'per-lerato-mokoena', to: ['per-ruan-botes', 'per-lindiwe-mabaso'], channels: { email: 2, hand: 1 }, conductCase: 'CC-2026-002', resolution: 'TR-2026-11' }),
    C('COM-2026-12-05', '2026-12-04', 'NOTICE', 'Gutter cleaning, Mon 21 December: please move cars from block D bays 07:30-12:00', { from: 'per-anele-dube', audience: 'BLOCK_D', recipients: 5, channels: { whatsapp: 4, hand: 1 }, workOrder: 'WO-2026-023' }),
    C('COM-2026-12-09', '2026-12-07', 'EMAIL', 'Which section and month is the R2,030.00 (ref RNT-0458) for?', { from: 'per-pieter-vanwyk', to: ['per-carla-smuts', 'per-kevin-govender', 'per-priya-govender'], channels: { email: 3 }, unallocated: 'UNR-2026-12-01', reply: null }),
    C('COM-2026-12-10', '2026-12-11', 'LETTER', 'Statement history for section 7 (your request of 10 December)', { from: 'per-pieter-vanwyk', to: ['per-suresh-naidoo'], channels: { email: 1 }, accessRequest: 'AR-2026-003', rule: 'PMR 25(7)' }),
    C('COM-2026-12-12', '2026-12-15', 'ROUND_ROBIN', 'Round robin TR-2026-12: appoint the valuer (closes Fri 18 Dec)', { from: 'per-lerato-mokoena', to: ['per-pieter-vanwyk', 'per-anele-dube'], channels: { email: 2, whatsapp: 1 }, resolution: 'TR-2026-12' }),
    C('COM-2026-12-14', '2026-12-16', 'NOTICE', 'Festive season: office hours, emergency numbers, levy due Mon 4 January', { from: 'per-lerato-mokoena', audience: 'ALL_OCCUPIERS', recipients: 31, channels: { whatsappGroup: 1, email: 24, hand: 5 }, state: 'SENT',
      body: 'The January levy is due on Monday 4 January 2027 (1 January is a public holiday). For a burst pipe or geyser, close the water at the meter and call Anele Dube on 072 555 0116. Bulwer Plumbing is on standby 24 Dec-3 Jan.' }),
  ];
  window.WORLD.deliveries = [
    { id: 'DLV-2026-11-021', communication: 'COM-2026-11-12', channel: 'EMAIL', to: 's.naidoo@example.co.za', sentAt: '2026-11-10T09:14:00+02:00', deliveredAt: '2026-11-10T09:14:07+02:00', openedAt: '2026-11-11T21:02:00+02:00', basis: 'Elected service address (DOC-ELECT-07)', proof: 'SMTP 250 OK, message id <fn-2026-011.7f3c@tally.example>' },
    { id: 'DLV-2026-11-022', communication: 'COM-2026-11-12', channel: 'HAND', to: 'Section 7 letterbox, addressed to Mr S. Naidoo', deliveredAt: '2026-11-10T17:40:00+02:00', by: 'per-pieter-vanwyk', proof: 'Photo of the envelope in the letterbox, with time stamp' },
  ];
  // message log: WhatsApp, email and calls captured against records
  const M = (id, at, channel, from, to, text, o) => Object.assign({ id, at, channel, from, to, text }, o || {});
  window.WORLD.messages = [
    M('CALL-2026-10-12', '2026-10-12T17:15', 'CALL', 'per-pieter-vanwyk', 'per-suresh-naidoo', 'Voicemail: October levy not received; please call back.', { arrearsCase: 'ARR-2026-007', duration: '0:40' }),
    M('MSG-2026-11-12', '2026-11-12T06:52', 'WHATSAPP', 'per-riana-botha', 'per-anele-dube', 'Anele my geyser burst!! Water coming through the ceiling downstairs at Jabu. Turned off the mains.', { incident: 'INC-2026-031', attachments: 3 }),
    M('MSG-2026-11-13', '2026-11-12T07:10', 'WHATSAPP', 'per-anele-dube', 'per-riana-botha', 'Coming now. Please don\'t throw anything away, take photos first. Bulwer on the way.', { incident: 'INC-2026-031' }),
    M('MSG-2026-11-30', '2026-11-30T19:20', 'WHATSAPP', 'per-jabulani-molefe', 'per-anele-dube', 'Ceiling guys can come Thursday 3rd?', { workOrder: 'WO-2026-019' }),
    M('CALL-2026-12-03', '2026-12-03T12:30', 'CALL', 'per-suresh-naidoo', 'per-pieter-vanwyk', 'Called back: tenant\'s rent was late in October and he was abroad; asked for three instalments. Agreed to sign the AOD by Friday.', { arrearsCase: 'ARR-2026-007', duration: '11:20', notedBy: 'per-pieter-vanwyk' }),
    M('MSG-2026-12-04', '2026-12-04T15:44', 'EMAIL', 'per-suresh-naidoo', 'per-pieter-vanwyk', 'Signed AOD attached. First instalment with the December levy on Monday.', { arrangement: 'AOD-2026-001', attachments: 1 }),
    M('MSG-2026-12-09', '2026-12-09T16:50', 'EMAIL', 'per-sibusiso-khoza', 'per-anele-dube', 'Gutters on block D overflowing again; water down my mother\'s wall.', { incident: 'INC-2026-034' }),
    M('MSG-2026-12-14', '2026-12-14T09:05', 'WHATSAPP', 'per-pieter-vanwyk', 'per-priya-govender', 'Good morning Mrs Govender. We received R2,030 from Menlyn Rentals on 4 Dec with ref RNT-0458. Is this your December levy for section 15? Thanks, Pieter (finance trustee)', { unallocated: 'UNR-2026-12-01', read: true, reply: null }),
    M('MSG-2026-12-14B', '2026-12-14T11:30', 'EMAIL', 'per-grace-mokwena', 'per-lerato-mokoena', 'I would like copies of the letter to section 20 and whatever the trustees decided about my ceiling. Under the rules I can ask for these.', { accessRequest: 'AR-2026-004' }),
    M('MSG-2026-12-16', '2026-12-16T10:30', 'CALL', 'per-gladys-khoza', 'per-anele-dube', 'Damp patch on the bathroom wall. Can someone look?', { incident: 'INC-2026-036', duration: '4:10' }),
    M('MSG-2026-12-16B', '2026-12-16T20:14', 'WHATSAPP', 'per-anele-dube', 'per-lerato-mokoena', 'Will sign the valuation RR tomorrow evening, at a site all day.', { resolution: 'TR-2026-12' }),
  ];
  window.WORLD.ownerQuestions = [
    { id: 'Q-2026-011', from: 'per-palesa-mahlangu', section: 'SEC-07', askedOn: '2026-11-18', via: 'PORTAL', question: 'I got a letter under the door about arrears. Will my gate remote be cut off? I pay my rent every month.', answer: 'No. The levy is your landlord\'s debt, not yours, and the body corporate will not limit your access or services because of it. The letter was addressed to the owner. If you have questions about your rent, speak to your landlord.', answeredBy: 'per-lerato-mokoena', answeredOn: '2026-11-18', rule: 'PMR 4(6); CSOS PD 2025 (undesirable rules)', public: false },
    { id: 'Q-2026-012', from: 'per-danie-smit', section: 'SEC-18', askedOn: '2026-11-20', via: 'EMAIL', question: 'Why is my levy R2,030 when the budget went up only 6.2%?', answer: 'The admin budget to be raised went from R452,000 to R480,000 (+6.2%), and the reserve contribution from R72,000 to R86,400 (+20%); your 85 m² section pays 4.25% of both, plus the CSOS levy. R1,700 + R306 + R24 = R2,030. Last year R1,600.83 + R255 + R22.02 = R1,877.85. The difference also shows the reserve top-up agreed at the AGM.', answeredBy: 'per-pieter-vanwyk', answeredOn: '2026-11-21', public: true },
    { id: 'Q-2026-013', from: 'per-mark-jacobs', section: 'SEC-23', askedOn: '2026-12-01', via: 'PORTAL', question: 'Any news on the solar rule? Load shedding is back in the forecast.', answer: 'CSOS asked for the consolidated rules; we relodged on 4 December. We will tell everyone the day the certificate arrives; then we can decide your application under rule 15.', answeredBy: 'per-lerato-mokoena', answeredOn: '2026-12-02', public: true, ruleAmendment: 'RA-2026-01' },
    { id: 'Q-2026-014', from: 'per-lucas-mahlaba', section: 'SEC-10', askedOn: '2026-12-15', via: 'PORTAL', question: 'My gate remote does not work. Who fixes it?', answer: 'Remotes belong to the occupier. Try a new battery first; a new remote from GateWise is R350 at your cost. The gate itself is working.', answeredBy: 'per-anele-dube', answeredOn: '2026-12-15', incident: 'INC-2026-035', public: true },
    { id: 'Q-2026-015', from: 'per-elna-venter', section: 'SEC-01', askedOn: '2026-12-16', via: 'WHATSAPP', question: 'Do we have to pay the January levy if transfer is in February?', answer: null, state: 'OPEN', assignedTo: 'per-pieter-vanwyk', draft: 'Yes: you stay the owner and liable for each levy until the day of registration (STSMA s3(1)); the clearance figures include January and February.' },
  ];
  // rules assistant (S60): answers drawn from Mopanie's rules, the PMR and the Act, always with the source, never legal advice
  window.WORLD.rulesAnswers = [
    { id: 'RQ-01', question: 'Can I put a satellite dish on my balcony?', answer: 'Only with the trustees\' written consent, because it changes how the building looks from outside (conduct rule 5). Send a photo of where it will go; the trustees decide at their next meeting.', sources: ['Conduct rule 5'], confidence: 'HIGH' },
    { id: 'RQ-02', question: 'My upstairs neighbour\'s shower leaks into my ceiling. Who pays?', answer: 'If the leak comes from pipes or fittings that serve only their section (a shower trap or seal), the owner of that section must fix it and the resulting damage may be claimed from them or, for the building damage, under the building policy with an excess. If it comes from a pipe that serves more than one section, it is the body corporate\'s. The trustees will inspect.', sources: ['STSMA s13(1)(c)', 'STSMA s3(1)(r)', 'Policy POL-2026-27'], confidence: 'MEDIUM', note: 'Facts decide this; Tally routes it to an incident (S36).' },
    { id: 'RQ-03', question: 'Can the trustees fine me for parking in a visitors\' bay?', answer: 'No. Mopanie\'s rules do not have a fining rule, so the trustees can write to you and, if it continues, ask CSOS for an order, but they cannot fine you.', sources: ['Conduct rule 3', 'STSMA s10(7)-(8)'], confidence: 'HIGH' },
    { id: 'RQ-04', question: 'How many proxies can one person hold?', answer: 'Two members at most, and not the managing agent or its employees.', sources: ['STSMA s6(5)', 'PMR 20(6)'], confidence: 'HIGH' },
    { id: 'RQ-05', question: 'Can I see the minutes of the trustee meetings?', answer: 'Yes. Write to the trustees; they must give you access within 10 days. Copies may carry a reasonable cost.', sources: ['PMR 27(3)', 'PMR 27(5)'], confidence: 'HIGH' },
    { id: 'RQ-06', question: 'Can I install an inverter?', answer: 'Not yet. The owners passed a new conduct rule 15 on 22 October; it takes effect only when CSOS certifies it. Until then the trustees cannot consent. You can send your electrician\'s plan now.', sources: ['RA-2026-01', 'STSMA s10(5)'], confidence: 'HIGH' },
    { id: 'RQ-07', question: 'Can the body corporate switch off my tenant\'s water because I am behind?', answer: 'No. Arrears are the owner\'s debt; the body corporate may not limit services or access. It may ask CSOS for an order that the tenant pays rent to the body corporate until the arrears are cleared.', sources: ['CSOS Act s39(1)(f)', 'CSOS PD 2025'], confidence: 'HIGH' },
  ];
})();

/* ---------- tasks and the Today screen (S03) per trustee, at Thu 17 Dec 2026 ---------- */
(function () {
  const T = (id, owner, title, due, priority, ref, o) => Object.assign({ id, owner, title, due, priority, ref, state: 'OPEN' }, o || {});
  const L = 'per-lerato-mokoena', P = 'per-pieter-vanwyk', A = 'per-anele-dube';
  window.WORLD.tasks = [
    // Lerato (chair)
    T('TASK-L-01', L, 'Release the City of Tshwane payment R6,240.00 (due Fri 18 Dec)', '2026-12-18', 'NOW', 'PAY-2026-12-10', { kind: 'RELEASE_PAYMENT', why: 'Loaded by Pieter; needs a second trustee to release (D1).' }),
    T('TASK-L-02', L, 'Records request from Ms Mokwena (section 19): send by Thu 24 Dec', '2026-12-24', 'SOON', 'AR-2026-004', { kind: 'ACCESS_REQUEST' }),
    T('TASK-L-03', L, 'Fidelity cover: the estimated minimum at 28 Feb (R319,980) is above the R250,000 cover; ask the broker for a quote before renewal', '2027-01-28', 'PLAN', 'FID-2027-28-EST', { kind: 'INSURANCE' }),
    T('TASK-L-04', L, 'Rule 15 at CSOS: check for the certificate', '2027-01-15', 'WAIT', 'RA-2026-01', { kind: 'RULE_CHANGE' }),
    T('TASK-L-05', L, 'Clearance certificate for section 1: put the resolution on the January agenda', '2027-01-21', 'PLAN', 'CLR-2026-001', { kind: 'CLEARANCE' }),
    T('TASK-L-06', L, 'Send the agenda for TM-2027-01 (7 days before)', '2027-01-21', 'PLAN', 'TM-2027-01', { kind: 'MEETING' }),
    // Pieter (finance)
    T('TASK-P-01', P, 'Unallocated R2,030.00 from Menlyn Rentals (ref RNT-0458): find the section and month', '2026-12-18', 'NOW', 'UNR-2026-12-01', { kind: 'UNALLOCATED', why: 'Probably section 15 December (Ms Ndlovu\'s rental agent); no reply yet from Mrs Govender.' }),
    T('TASK-P-02', P, 'Section 12: December levy unpaid (R2,030.00); reminder sent 4 Dec', '2027-01-11', 'WATCH', 'ARR-2026-012', { kind: 'ARREARS', why: 'Final notice on 11 Jan (10 Jan is a Sunday) if January is also missed.' }),
    T('TASK-P-03', P, 'Release the Volt Electrical payment R2,300.00 (Anele may not release Volt)', '2026-12-18', 'NOW', 'PAY-2026-12-09', { kind: 'RELEASE_PAYMENT', why: 'Loaded by Anele; related party, so the release must be by Lerato or Pieter.' }),
    T('TASK-P-04', P, 'Approve the Fixit gutter payment R1,900.00 when the work is done (21 Dec)', '2026-12-22', 'SOON', 'PAY-2026-12-11', { kind: 'PAYMENT' }),
    T('TASK-P-05', P, 'Close December: P-2026-12 (statements to 31 Dec, interest, reconciliations)', '2027-01-08', 'PLAN', 'P-2026-12', { kind: 'MONTH_END' }),
    T('TASK-P-06', P, 'January payment schedule', '2027-01-04', 'PLAN', 'P-2026-12', { kind: 'PAYMENT' }),
    T('TASK-P-07', P, 'Pay CSOS Q4 levy R1,680.00 on Fri 29 Jan', '2027-01-29', 'PLAN', 'TM-2026-11/5', { kind: 'CSOS_LEVY' }),
    T('TASK-P-08', P, 'Draft FY2027/28 budgets and the Reg 2 test for TM-2027-01', '2027-01-21', 'PLAN', 'BUD-2027-28-ADMIN-DRAFT', { kind: 'BUDGET' }),
    T('TASK-P-09', P, 'Decide on an interim increase (draft +10.7%; cap 10%) by 28 Feb', '2027-02-26', 'PLAN', 'OBL-2027-04', { kind: 'LEVY' }),
    T('TASK-P-10', P, 'Answer Mrs Venter: January levy before transfer', '2026-12-18', 'SOON', 'Q-2026-015', { kind: 'QUESTION' }),
    // Anele (maintenance)
    T('TASK-A-01', A, 'Sign round robin TR-2026-12 (valuation): closes Fri 18 Dec', '2026-12-18', 'NOW', 'TR-2026-12', { kind: 'SIGN' }),
    T('TASK-A-02', A, 'Inspect the damp patch at section 24, Fri 18 Dec 10:00', '2026-12-18', 'NOW', 'INC-2026-036', { kind: 'INSPECTION' }),
    T('TASK-A-03', A, 'Inspect section 20\'s balcony repair and close the repair demand (87 days)', '2026-12-18', 'SOON', 'RD-2026-001', { kind: 'REPAIR_DEMAND' }),
    T('TASK-A-04', A, 'MRRP walk-round Sat 19 Dec; update PI-01 with the painting quotes', '2026-12-19', 'SOON', 'MRRP-2027-DRAFT', { kind: 'PLAN' }),
    T('TASK-A-05', A, 'Painting quotes: quote B is cheapest but the COIDA letter expired 30 Nov; ask for a current letter or exclude', '2027-01-15', 'PLAN', 'QT-2026-020-B', { kind: 'QUOTES' }),
    T('TASK-A-06', A, 'Gutter cleaning block D, Mon 21 Dec (Fixit)', '2026-12-21', 'SOON', 'WO-2026-023', { kind: 'WORK_ORDER' }),
    T('TASK-A-07', A, 'Close the geyser claim at TM-2027-01 (control account at zero)', '2027-01-28', 'PLAN', 'CLM-2026-002', { kind: 'CLAIM' }),
    T('TASK-A-08', A, 'Fixit\'s public liability cover expires 15 Jan: ask for the renewal', '2027-01-08', 'PLAN', 'ctr-fixit', { kind: 'CONTRACTOR' }),
  ];
  window.WORLD.today = {
    date: '2026-12-17',
    greeting: 'Thursday 17 December',
    byPerson: {
      [P]: { headline: 'Two things need you today', cards: [
        { kind: 'MONEY', title: 'Money at a glance', lines: ['Admin account R61,439.36 (17 Dec)', 'Reserve account R172,680.00', 'Owners owe R6,273.03 (sections 7, 12, 15)', 'Unallocated R2,030.00'], ref: 'P-2026-12' },
        { kind: 'TASK', ref: 'TASK-P-01' }, { kind: 'TASK', ref: 'TASK-P-03' }, { kind: 'TASK', ref: 'TASK-P-10' }, { kind: 'TASK', ref: 'TASK-P-04' },
        { kind: 'WATCH', title: 'Section 7 is on track', text: 'Instalment 1 of 3 paid 7 Dec. Next R1,200 on 7 Jan.', ref: 'AOD-2026-001' },
        { kind: 'COMING', title: 'Coming up', lines: ['Close December (by 8 Jan)', 'CSOS Q4 levy Fri 29 Jan', 'Budgets for TM-2027-01'] },
      ] },
      [L]: { headline: 'One payment to release and a records request', cards: [
        { kind: 'TASK', ref: 'TASK-L-01' }, { kind: 'TASK', ref: 'TASK-L-02' }, { kind: 'TASK', ref: 'TASK-L-03' },
        { kind: 'DECISION', title: 'Round robin TR-2026-12', text: '2 of 3 signed; Anele pending; closes Fri 18 Dec.', ref: 'TR-2026-12' },
        { kind: 'COMING', title: 'Coming up', lines: ['TM-2027-01 Thu 28 Jan (agenda by 21 Jan)', 'AGM 2027 planned Thu 17 Jun', 'Rule 15 at CSOS'] },
      ] },
      [A]: { headline: 'A signature, an inspection and a walk-round', cards: [
        { kind: 'TASK', ref: 'TASK-A-01' }, { kind: 'TASK', ref: 'TASK-A-02' }, { kind: 'TASK', ref: 'TASK-A-03' }, { kind: 'TASK', ref: 'TASK-A-04' }, { kind: 'TASK', ref: 'TASK-A-06' },
        { kind: 'BUILDING', title: 'Building', lines: ['Open incidents: INC-2026-034 (gutters, booked), INC-2026-036 (damp, inspect tomorrow)', 'Claim CLM-2026-002 at zero, ready to close'] },
      ] },
    },
  };
  window.WORLD.schemesList = [
    { scheme: 'SCH-MOPANIE', name: 'Mopanie Gardens', role: 'Trustee', units: 24, mode: 'SELF_MANAGED', alerts: 3, for: ['per-lerato-mokoena', 'per-pieter-vanwyk', 'per-anele-dube'] },
    { scheme: 'SCH-PROTEA', name: 'Protea Place', role: 'Trustee', units: 16, mode: 'OVERSIGHT', alerts: 4, for: ['per-jabu-ngcobo'] },
    { scheme: 'SCH-MOPANIE', name: 'Mopanie Gardens', role: 'Bookkeeper', for: ['per-kgomotso-ledwaba'] },
    { scheme: 'SCH-BOUGAINVILLEA', name: 'Bougainvillea Court (sample)', role: 'Bookkeeper', units: 12, mode: 'SELF_MANAGED', for: ['per-kgomotso-ledwaba'] },
    { scheme: 'SCH-KIAAT', name: 'Kiaat Mews (sample)', role: 'Bookkeeper', units: 30, mode: 'SELF_MANAGED', for: ['per-kgomotso-ledwaba'] },
  ];
})();

/* ---------- outside rooms (S82-S84 style): what each outside person sees and does ---------- */
window.WORLD.outsideRooms = {
  bookkeeper: { person: 'per-kgomotso-ledwaba', access: 'View all money records for Mopanie; prepare packs, matching suggestions and the ITR14; no release, no signing, no owner contact without a trustee', schemes: ['SCH-MOPANIE', 'SCH-BOUGAINVILLEA', 'SCH-KIAAT'],
    queue: [
      { id: 'BK-01', scheme: 'SCH-MOPANIE', what: 'Import the 17 Dec statement lines (admin and reserve)', state: 'DONE', on: '2026-12-17' },
      { id: 'BK-02', scheme: 'SCH-MOPANIE', what: 'Suggest a match for UNR-2026-12-01 (needs a trustee to confirm)', state: 'SUGGESTED', suggestion: 'SEC-15 December', ref: 'UNR-2026-12-01' },
      { id: 'BK-03', scheme: 'SCH-MOPANIE', what: 'Draft P-2026-12 after the 31 Dec interest run', state: 'WAITING', due: '2027-01-08', ref: 'P-2026-12' },
      { id: 'BK-04', scheme: 'SCH-MOPANIE', what: 'Answer audit query AQ-2026-02 with the claim file when CLM-2026-002 closes', state: 'WAITING', ref: 'AQ-2026-02' },
      { id: 'BK-05', scheme: 'SCH-BOUGAINVILLEA', what: 'November reconciliation: 3 unmatched lines', state: 'OPEN', due: '2026-12-18' },
      { id: 'BK-06', scheme: 'SCH-KIAAT', what: 'Draft budget FY2027/28', state: 'OPEN', due: '2027-01-15' },
    ],
    otherSchemes: [
      { id: 'SCH-BOUGAINVILLEA', name: 'Bougainvillea Court (sample)', units: 12, suburb: 'Hatfield', yearEnd: '02-28', lastPack: 'P-2026-10', overdue: 1 },
      { id: 'SCH-KIAAT', name: 'Kiaat Mews (sample)', units: 30, suburb: 'Garsfontein', yearEnd: '06-30', lastPack: 'P-2026-11', overdue: 0 },
    ] },
  auditor: { person: 'per-refilwe-sebego', access: 'Read-only for FY2026/27 and prior years; may raise queries; sees evidence behind every figure', audit: 'AUD-2026-27', queries: ['AQ-2026-01', 'AQ-2026-02'],
    samples: [{ test: 'Levy run LR-2026-11 to resolution TR-2026-06 and budget AGM-2026-04', result: 'Agrees' }, { test: 'Interest on SEC-07 for October and November, recomputed', result: 'Agrees: R24.24 and R48.79' }, { test: 'Payments over R15,000 have a resolution', result: 'Agrees: PAY-2026-07-10 (TM-2026-07/2)' }, { test: 'Claim control account CLM-2026-002', result: 'Nets to zero at 15 Dec' }] },
  broker: { person: 'per-elmarie-joubert', access: 'Policy, schedule, claims and the renewal pack; no money records', policy: 'POL-2026-27', claims: ['CLM-2026-002'],
    renewal: { due: '2027-04-01', packDue: '2027-02-01', asks: ['New schedule after VAL-2027-01', 'Fidelity cover: quote for R350,000 (FID-2027-28-EST R319,980)', 'Claims history 3 years: CLM-2023-001, CLM-2025-001, CLM-2026-001, CLM-2026-002'] } },
};

/* ---------- owner and tenant portal (demo views) ---------- */
window.WORLD.portal = {
  owner: { person: 'per-jabulani-molefe', section: 'SEC-09', balance: 0, statementLatest: '2026-12-01', nextDue: { date: '2027-01-04', amount: 2030.00, reference: 'MG09' }, documents: ['DOC-MIN-AGM-2026', 'DOC-MIN-TM-2026-11', 'DOC-LN-2026-06', 'DOC-RULES-CERT-2019'], myIncidents: ['INC-2026-031'], notices: ['COM-2026-12-14', 'COM-2026-12-01'], questions: [] },
  landlord: { person: 'per-suresh-naidoo', section: 'SEC-07', balance: 2213.03, arrangement: 'AOD-2026-001', nextDue: [{ date: '2027-01-04', amount: 1670.00, what: 'January levy' }, { date: '2027-01-07', amount: 1200.00, what: 'Arrangement instalment 2' }], tenant: 'per-palesa-mahlangu', notices: ['COM-2026-11-12', 'COM-2026-11-25', 'COM-2026-12-10'] },
  tenant: { person: 'per-palesa-mahlangu', section: 'SEC-07', sees: ['Notices for occupiers', 'Conduct rules', 'Report a problem', 'Ask a question'], neverSees: ['The owner\'s levy account', 'Arrears letters'], questions: ['Q-2026-011'], notices: ['COM-2026-12-14'] },
};

/*
 * Tally: the drawings for the concept page.
 * Software for the volunteer trustees of small South African sectional title schemes.
 * Mopanie Gardens is fictional sample data.
 * Ids used by the page:
 *   flow-model, flow-context, flow-arch, flow-journey-levy, flow-journey-geyser,
 *   flow-journey-agm, flow-journey-arrears, flow-ia, flow-steel
 */
(function () {
  const { box, edge, frame, table, hexNode, lift, DEP, INNER, FAINT, TEAL, BAD, KIND } = window.ArchDiagrams;

  // A grid: c is the column, r the row; boxes are 200 wide unless given.
  const grid = (pc, pr, ox, oy) => ({
    b: (id, c, r, kind, title, sub, w) => box(id, (ox || 0) + c * pc, (oy || 0) + r * pr, kind, title, sub, w || 200),
    f: (id, c0, r0, c1, r1, title, col) => frame(id, (ox || 0) + c0 * pc - 20, (oy || 0) + r0 * pr - 40,
      (c1 - c0) * pc + 240, (r1 - r0) * pr + 135, title, col[0], col[1]),
  });
  const PURPLE = ['#7c3aed', 'rgba(250,245,255,0.5)'];
  const GREEN = ['#0f766e', 'rgba(240,253,250,0.45)'];
  const GREY = ['#94a3b8', 'rgba(248,250,252,0.6)'];
  const AMBER = ['#ca8a04', 'rgba(254,252,232,0.45)'];
  const BLUE = ['#2563eb', 'rgba(239,246,255,0.5)'];

  // ------------------------------------------------- 1. the concept model
  const m = grid(250, 130);
  const A = 5.5, B = 6.5, C = 7.5; // the building rows
  const model = {
    kinds: ['entity', 'value', 'policy', 'event', 'readmodel', 'outside'],
    edgeKeys: [
      { label: 'holds, produces or leads to', colour: INNER },
      { label: 'from or to an outside system', colour: FAINT, dashed: true },
      { label: 'no such link: only by consent or order', colour: BAD, dashed: true },
    ],
    nodes: lift([
      m.f('fr-scheme', 0, 0, 1, 2, 'Scheme & Ownership', GREEN),
      m.f('fr-plan', 0, 3.3, 1, 4.3, 'Plan', AMBER),
      m.f('fr-money', 2, -1, 6, 3, 'Money', PURPLE),
      m.f('fr-dec', 7, 0, 9, 4, 'Decisions & Records', BLUE),
      m.f('fr-build', 0, A, 4, C, 'Building & Insurance', GREEN),

      // Scheme & Ownership
      m.b('scheme', 0, 0, 'entity', 'Scheme', 'the body corporate and its sections'),
      m.b('section', 1, 0, 'entity', 'Section', 'with its participation quota (PQ)'),
      m.b('own', 0, 1, 'entity', 'Ownership', 'who owns a section, from when'),
      m.b('occ', 1, 1, 'entity', 'Occupancy', 'owner or tenant living there'),
      m.b('person', 0, 2, 'entity', 'Person', 'with a service address'),
      m.b('board', 1, 2, 'entity', 'TrusteeBoard', 'the trustees and their roles'),

      // Plan
      m.b('rt', 0, 3.3, 'entity', 'ReserveTest', 'Reg 2 floor against the plan'),
      m.b('bud', 1, 3.3, 'entity', 'Budget', 'admin and reserve, per year'),
      m.b('mrrp', 0, 4.3, 'entity', 'MaintenancePlan (MRRP)', 'the 10-year plan'),
      m.b('item', 1, 4.3, 'value', 'PlanItem', 'what, when, how much'),

      // Money
      m.b('unalloc', 4, -1, 'entity', 'UnallocatedReceipt', 'money in, not yet placed'),
      m.b('si', 2, 0, 'entity', 'StatementImport', 'one bank file, imported once'),
      m.b('sl', 3, 0, 'value', 'StatementLine', 'date, amount, reference'),
      m.b('alloc', 4, 0, 'value', 'Allocation', 'at the value date'),
      m.b('oa', 5, 0, 'entity', 'OwnerAccount', 'per section, to the cent'),
      m.b('ir', 6, 0, 'entity', 'InterestRule', 'the rate and from when'),
      m.b('ls', 2, 1, 'entity', 'LevySchedule', 'the levy per section, by PQ'),
      m.b('lr', 3, 1, 'entity', 'LevyRun', "one month's charges"),
      m.b('ch', 4, 1, 'value', 'Charge', 'admin, reserve, CSOS, special, interest...'),
      m.b('pi', 6, 1, 'policy', 'Policy: interest only with a written trustee resolution', 'and the rate in the levy notice'),
      m.b('ba', 2, 2, 'entity', 'BankAccount', "the scheme's accounts"),
      m.b('cp', 3, 2, 'entity', 'CollectionPolicy', 'the steps the trustees agreed'),
      m.b('pr', 4, 2, 'policy', 'Policy: recovery only 14 days after a final notice', null),
      m.b('fn', 5, 2, 'entity', 'FinalNotice', 'amount, interest, 14 days'),
      m.b('del', 6, 2, 'entity', 'Delegation', 'who may pay what'),
      m.b('fund', 2, 3, 'entity', 'Fund', 'admin or reserve'),
      m.b('csl', 3, 3, 'entity', 'CsosLevyControl', 'CSOS levy collected, paid over'),
      m.b('pa', 4, 3, 'entity', 'PaymentArrangement', 'instalments agreed'),
      m.b('ac', 5, 3, 'entity', 'ArrearsCase', 'from final notice to order'),
      m.b('pay', 6, 3, 'entity', 'Payment', 'loaded by one, released by another'),

      // Decisions & Records
      m.b('meet', 7, 0, 'entity', 'Meeting', 'AGM, special or trustee meeting'),
      m.b('res', 7, 1, 'entity', 'Resolution', 'the basis of every act'),
      m.b('reg', 7, 2, 'entity', 'ResolutionRegister', 'with review dates'),
      m.b('act', 7, 3, 'entity', 'Action', 'who does what by when'),
      m.b('cons', 7, 4, 'entity', 'Consent', 'an owner agrees in writing'),
      m.b('rs', 8, 0, 'entity', 'RuleSet', 'conduct and management rules'),
      m.b('ram', 8, 1, 'entity', 'RuleAmendment', 'adopted and filed'),
      m.b('cc', 8, 2, 'entity', 'ConductCase', 'a complaint under the rules'),
      m.b('disp', 8, 3, 'entity', 'Dispute', 'internal first, then CSOS'),
      m.b('obl', 8, 4, 'value', 'Obligation', 'a duty with a due date'),
      m.b('rec', 9, 0, 'entity', 'Record', 'kept, findable, retained'),
      m.b('ho', 9, 1, 'entity', 'Handover', 'everything to the next trustees'),
      m.b('mep', 9, 2, 'readmodel', 'MonthEndPack', 'read model: the month in one pack'),
      m.b('closed', 9, 3, 'event', 'Month closed', 'the pack is issued'),

      // Building & Insurance
      m.b('rd', 0, A, 'entity', 'RepairDemand', 'an owner is told to repair'),
      m.b('con', 1, A, 'entity', 'Contractor', 'with documents (e.g. CoC)'),
      m.b('wo', 2, A, 'entity', 'WorkOrder', 'what, who, cost'),
      m.b('inc', 3, A, 'entity', 'Incident', 'origin and affected sections'),
      m.b('comp', 4, A, 'entity', 'Component', 'geyser, roof, pipes; records'),
      m.b('pol', 3, B, 'entity', 'Policy', 'insurance schedule, excesses'),
      m.b('clm', 4, B, 'entity', 'Claim', 'lodged, assessed, settled'),
      m.b('val', 3, C, 'value', 'Valuation', 'replacement value'),
      m.b('er', 4, C, 'entity', 'ExcessRecovery', 'request to the owner, not a levy'),

      // Outside
      m.b('bank', 2, -2, 'outside', 'Bank', 'statements (CSV, OFX, MT940)'),
      m.b('mas', 5, -2, 'outside', "Managing agent's system", 'read for trustees'),
      m.b('csos', 3, 4, 'outside', 'CSOS', 'levy, forms, orders'),
      m.b('ins', 5, C, 'outside', 'Insurer / broker', 'assesses and pays claims'),
    ]),
    edges: [
      edge('scheme', 'section', 'divided into', { sh: 'sr', th: 'l', colour: INNER }),
      edge('section', 'own', 'owned by', { sh: 'sl', th: 'r', colour: INNER }),
      edge('section', 'occ', 'lived in', { colour: INNER }),
      edge('own', 'person', 'owner', { colour: INNER }),
      edge('occ', 'person', 'occupier', { sh: 'sl', th: 'r', colour: INNER }),
      edge('person', 'board', 'elected', { sh: 'sr', th: 'l', colour: INNER }),
      edge('section', 'ls', 'PQ shares', { sh: 'sr', th: 'l', colour: INNER }),

      edge('bud', 'ls', 'levy totals', { sh: 'sr', th: 'l', colour: INNER }),
      edge('bud', 'rt', 'tested by', { sh: 'sl', th: 'r', colour: INNER }),
      edge('mrrp', 'item', 'items', { sh: 'sr', th: 'l', colour: INNER }),
      edge('mrrp', 'rt', 'reserve need', { sh: 'st', th: 'tb', colour: INNER }),
      edge('item', 'pay', 'paid from reserve', { th: 'tb', colour: INNER }),

      edge('bank', 'si', 'statements', { colour: FAINT, dashed: true }),
      edge('si', 'sl', 'lines', { sh: 'sr', th: 'l', colour: INNER }),
      edge('sl', 'alloc', 'matched', { sh: 'sr', th: 'l', colour: INNER }),
      edge('alloc', 'unalloc', 'no match', { sh: 'st', th: 'tb', colour: INNER }),
      edge('alloc', 'oa', 'credits', { sh: 'sr', th: 'l', colour: INNER }),
      edge('ls', 'lr', 'drives', { sh: 'sr', th: 'l', colour: INNER }),
      edge('lr', 'ch', 'posts', { sh: 'sr', th: 'l', colour: INNER }),
      edge('ch', 'oa', 'debits', { sh: 'sr', th: 'l', colour: INNER }),
      edge('ir', 'oa', 'interest', { sh: 'sl', th: 'r', colour: INNER }),
      edge('ir', 'pi', null, { colour: INNER }),
      edge('oa', 'fn', 'if unpaid', { colour: INNER }),
      edge('cp', 'pr', 'includes', { sh: 'sr', th: 'l', colour: INNER }),
      edge('pr', 'fn', null, { sh: 'sr', th: 'l', colour: INNER }),
      edge('fn', 'ac', 'opens', { colour: INNER }),
      edge('ac', 'pa', 'may agree', { sh: 'sl', th: 'r', colour: INNER }),
      edge('ba', 'fund', 'holds', { colour: INNER }),
      edge('del', 'pay', 'limits', { colour: INNER }),
      edge('csl', 'csos', 'paid over', { colour: FAINT, dashed: true }),
      edge('mas', 'oa', 'balances, read only', { colour: FAINT, dashed: true }),

      edge('meet', 'res', 'passes', { colour: INNER }),
      edge('res', 'reg', 'recorded in', { colour: INNER }),
      edge('reg', 'act', 'follow-up', { colour: INNER }),
      edge('res', 'ch', 'basis for', { sh: 'st', th: 't', colour: INNER }),
      edge('res', 'ir', 'basis for', { sh: 'sl', th: 'r', colour: INNER }),
      edge('res', 'del', 'basis for', { sh: 'sl', th: 'r', colour: INNER }),
      edge('res', 'pay', 'basis for', { sh: 'sl', th: 'r', colour: INNER }),
      edge('res', 'ram', 'adopts', { sh: 'sr', th: 'l', colour: INNER }),
      edge('rs', 'ram', 'changed by', { colour: INNER }),
      edge('cc', 'disp', 'may become', { colour: INNER }),
      edge('rec', 'ho', 'handed over', { colour: INNER }),
      edge('closed', 'mep', 'issues', { sh: 'st', th: 'tb', colour: INNER }),

      edge('comp', 'inc', 'fails', { sh: 'sl', th: 'r', colour: INNER }),
      edge('inc', 'wo', 'repair', { sh: 'sl', th: 'r', colour: INNER }),
      edge('wo', 'con', 'done by', { sh: 'sl', th: 'r', colour: INNER }),
      edge('inc', 'clm', 'claim', { colour: INNER }),
      edge('pol', 'clm', 'under', { sh: 'sr', th: 'l', colour: INNER }),
      edge('val', 'pol', 'sum insured', { sh: 'st', th: 'tb', colour: INNER }),
      edge('clm', 'er', 'excess', { colour: INNER }),
      edge('ins', 'clm', 'assesses, pays', { sh: 'sl', th: 'r', colour: FAINT, dashed: true }),
      edge('clm', 'oa', 'only by consent or order (PMR 25(5))', { sh: 'sr', th: 'l', colour: BAD, dashed: true }),
    ],
    height: 900,
  };

  // ------------------------------------------------- 2. the context map
  const x = grid(270, 150);
  const W2 = 210;
  const context = {
    kinds: ['corecontext', 'context', 'outside'],
    edgeKeys: [
      { label: 'what flows between contexts', colour: TEAL },
      { label: 'to or from an outside system', colour: FAINT, dashed: true },
      { label: 'no link: excess only by consent or order', colour: BAD, dashed: true },
    ],
    nodes: lift([
      x.b('c-scheme', 1, 0, 'context', 'Scheme & Ownership', 'sections, PQ, owners by date', W2),
      x.b('c-plan', 3, 0, 'corecontext', 'Plan & Reserve', 'budget, 10-year plan, reserve test', W2),
      x.b('c-meet', 0, 1, 'context', 'Meetings & Resolutions', 'open host: the basis of every act', W2),
      x.b('c-lev', 2, 1, 'corecontext', 'Levies & Collections', 'levy runs, accounts, arrears', W2),
      x.b('c-rules', 4, 1, 'context', 'Rules & Disputes', 'rules, conduct, CSOS cases', W2),
      x.b('c-funds', 1, 2.2, 'corecontext', 'Funds & Banking', 'bank, allocation, payments', W2),
      x.b('c-maint', 2, 3.4, 'context', 'Maintenance & Works', 'incidents, work orders', W2),
      x.b('c-ins', 3, 3.4, 'context', 'Insurance & Claims', 'policy, claims, excess', W2),
      x.b('c-rec', 1, 4.6, 'context', 'Records & Compliance', 'conformist to every context', W2),
      x.b('c-comm', 4, 4.6, 'context', 'Communication', 'downstream of every context', W2),

      x.b('o-conv', 0, 0, 'outside', 'Conveyancer / Deeds Office', 'transfers, clearance', W2),
      x.b('o-mas', 2, -1, 'outside', "Managing agent's system", 'ACL: read for trustees', W2),
      x.b('o-csos', 5, 1, 'outside', 'CSOS', 'conformist: forms, levy, returns, orders', W2),
      x.b('o-bank', -1, 2.2, 'outside', 'Bank', 'ACL: statements in', W2),
      x.b('o-att', 5, 2.2, 'outside', 'Attorney', null, W2),
      x.b('o-bk', 0, 3.4, 'outside', "Bookkeeper's accounting package", 'ACL: journals out', W2),
      x.b('o-aud', 0, 4.6, 'outside', 'Auditor', null, W2),
      x.b('o-con', 2, 4.6, 'outside', 'Contractors', null, W2),
      x.b('o-insurer', 3, 4.6, 'outside', 'Insurer & broker', 'ACL', W2),
      x.b('o-mun', 0, 5.8, 'outside', 'Municipality', null, W2),
      x.b('o-sars', 1, 5.8, 'outside', 'SARS', null, W2),
      x.b('o-wa', 4, 5.8, 'outside', 'WhatsApp / email', null, W2),
    ]),
    edges: [
      edge('c-scheme', 'c-lev', 'sections, PQ, owners by date', { sh: 'sr', th: 't', colour: TEAL }),
      edge('c-plan', 'c-lev', 'levy totals', { sh: 'sl', th: 't', colour: TEAL }),
      edge('c-lev', 'c-funds', 'partnership: agree to the cent', { colour: TEAL }),
      edge('c-funds', 'c-lev', 'partnership', { sh: 'sr', th: 'tb', colour: TEAL }),
      edge('c-meet', 'c-lev', 'resolutions as basis (open host)', { sh: 'sr', th: 'l', colour: TEAL }),
      edge('c-meet', 'c-scheme', null, { sh: 'st', th: 'tb', colour: TEAL }),
      edge('c-meet', 'c-funds', null, { th: 't', colour: TEAL }),
      edge('c-maint', 'c-ins', 'incidents', { sh: 'sr', th: 'l', colour: TEAL }),
      edge('c-ins', 'c-funds', 'claim money', { sh: 'st', th: 'r', colour: TEAL }),
      edge('c-ins', 'c-lev', 'no link: excess only by consent/order', { sh: 'sr', th: 'tb', colour: BAD, dashed: true }),
      edge('c-lev', 'c-rules', 'arrears for CSOS', { sh: 'sr', th: 'l', colour: TEAL }),
      edge('c-rules', 'c-lev', 'orders', { sh: 'st', th: 't', colour: TEAL }),
      edge('c-funds', 'c-rec', 'conformist', { colour: TEAL }),
      edge('c-maint', 'c-rec', null, { sh: 'sl', th: 'r', colour: TEAL }),
      edge('c-rules', 'c-comm', 'downstream of all', { colour: TEAL }),
      edge('c-maint', 'c-comm', null, { colour: TEAL }),
      edge('c-ins', 'c-comm', null, { colour: TEAL }),

      edge('o-conv', 'c-scheme', 'transfers', { sh: 'sr', th: 'l', colour: FAINT, dashed: true }),
      edge('o-mas', 'c-lev', 'ACL', { colour: FAINT, dashed: true }),
      edge('c-rules', 'o-csos', 'conformist', { sh: 'sr', th: 'l', colour: FAINT, dashed: true }),
      edge('c-rules', 'o-att', null, { th: 'l', colour: FAINT, dashed: true }),
      edge('o-bank', 'c-funds', 'statements in', { sh: 'sr', th: 'l', colour: FAINT, dashed: true }),
      edge('c-funds', 'o-bk', 'journals out', { colour: FAINT, dashed: true }),
      edge('c-maint', 'o-con', 'work orders', { colour: FAINT, dashed: true }),
      edge('c-ins', 'o-insurer', 'claims', { colour: FAINT, dashed: true }),
      edge('c-rec', 'o-aud', 'audit pack', { sh: 'sl', th: 'r', colour: FAINT, dashed: true }),
      edge('c-rec', 'o-sars', null, { colour: FAINT, dashed: true }),
      edge('c-rec', 'o-mun', null, { colour: FAINT, dashed: true }),
      edge('c-comm', 'o-wa', 'messages', { colour: FAINT, dashed: true }),
    ],
    height: 800,
  };

  // ------------------------------------------------- 3. the architecture in outline
  const cm = (id, c, r, title, sub) => box(id, 250 + c * 180, 195 + r * 75, 'core', title, sub, 165);
  const pt = (id, x0, y0, title, sub) => box(id, x0, y0, 'port', title, sub, x0 === 830 ? 150 : 165);
  const dv = (id, y0, kind, title, sub) => box(id, 1180, y0, kind, title, sub, 220);
  const arch = {
    kinds: ['app', 'core', 'port', 'driving', 'driven', 'later', 'saas'],
    edgeKeys: [
      { label: 'calls or depends on', colour: DEP },
      { label: 'later: planned, not built', colour: INNER, dashed: true },
      { label: 'outside service', colour: FAINT, dashed: true },
    ],
    nodes: lift([
      hexNode(1100, 700, 0, 0, 'Tally: one application, ten modules'),
      frame('fr-core', 230, 155, 565, 340, 'Core: the business rules', '#7c3aed', 'rgba(245,243,255,0.7)'),
      cm('m-scheme', 0, 0, 'Scheme & Ownership', 'sections, PQ, owners'),
      cm('m-lev', 1, 0, 'Levies & Collections', 'levy runs, arrears'),
      cm('m-funds', 2, 0, 'Funds & Banking', 'allocation, payments'),
      cm('m-plan', 0, 1, 'Plan & Reserve', 'budget, MRRP'),
      cm('m-maint', 1, 1, 'Maintenance & Works', 'incidents, work orders'),
      cm('m-ins', 2, 1, 'Insurance & Claims', 'policy, claims'),
      cm('m-meet', 0, 2, 'Meetings & Resolutions', 'AGM, votes, register'),
      cm('m-rules', 1, 2, 'Rules & Disputes', 'conduct, CSOS'),
      cm('m-rec', 2, 2, 'Records & Compliance', 'records, handover'),
      cm('m-comm', 0, 3, 'Communication', 'notices, messages'),
      cm('m-table', 1, 3, 'Rules table', '117 obligations, 92 figures, configurable conflicts'),
      cm('m-outbox', 2, 3, 'Event outbox', 'events between modules'),

      pt('p-doc', 250, 60, 'DocumentStore', null),
      pt('p-stmt', 430, 60, 'StatementSource', null),
      pt('p-msg', 610, 60, 'Messaging', null),
      pt('p-sig', 830, 190, 'SignatureService', null),
      pt('p-acc', 830, 440, 'AccountingExport', null),
      pt('p-pay', 250, 560, 'PaymentsGateway', null),
      pt('p-read', 430, 560, 'DocumentReader', 'AI, human sign-off'),
      pt('p-csos', 610, 560, 'CsosForms', null),

      box('a-web', -330, 140, 'driving', 'Trustee web app', 'desktop and mobile', 200),
      box('a-portal', -330, 230, 'driving', 'Owner & tenant portal', null, 200),
      box('a-wa', -330, 320, 'driving', 'WhatsApp bot', null, 200),
      box('a-rooms', -330, 410, 'driving', 'Outside rooms', 'bookkeeper, auditor, broker', 200),
      box('a-sched', -330, 500, 'driving', 'Scheduler', 'calendar clocks', 200),

      dv('d-obj', -200, 'driven', 'Object store in South Africa', 'POPIA'),
      dv('d-imp', -125, 'driven', 'CSV / OFX / MT940 importers', 'FNB, Standard Bank, Absa, Nedbank, Capitec'),
      dv('d-mail', -35, 'driven', 'Email', 'with proof of sending'),
      dv('d-wa', 40, 'driven', 'WhatsApp Business API', null),
      dv('d-sig', 110, 'driven', 'e-signature', null),
      dv('d-pg', 250, 'driven', 'Postgres', 'one schema per module'),
      dv('d-xero', 400, 'driven', 'Xero / Sage journal export', null),
      dv('d-pdf', 560, 'driven', 'PDF renderer', 'packs, notices, CSOS forms'),
      dv('d-payshap', 640, 'later', 'PayShap Request', 'via a licensed provider'),
      dv('d-llm', 720, 'later', 'LLM document reader', null),

      box('s-mas', 1470, -200, 'saas', "Managing agent's system", 'exports read for trustees', 200),
      box('s-bank', 1470, -125, 'saas', 'Banks', 'statement files', 200),
      box('s-ins', 1470, -35, 'saas', 'Insurer / broker', null, 200),
      box('s-csos', 1470, 560, 'saas', 'CSOS Connect', 'no API: packs and forms', 200),
    ]),
    edges: [
      edge('a-web', 'fr-core', 'start the work', { sh: 'sr', th: 'l', colour: DEP }),
      edge('a-portal', 'fr-core', null, { sh: 'sr', th: 'l', colour: DEP }),
      edge('a-wa', 'fr-core', null, { sh: 'sr', th: 'l', colour: DEP }),
      edge('a-rooms', 'fr-core', null, { sh: 'sr', th: 'l', colour: DEP }),
      edge('a-sched', 'fr-core', null, { sh: 'sr', th: 'l', colour: DEP }),

      edge('p-doc', 'd-obj', null, { sh: 'st', th: 'l', colour: DEP }),
      edge('p-stmt', 'd-imp', null, { sh: 'st', th: 'l', colour: DEP }),
      edge('p-msg', 'd-mail', null, { sh: 'st', th: 'l', colour: DEP }),
      edge('p-msg', 'd-wa', null, { sh: 'st', th: 'l', colour: DEP }),
      edge('p-sig', 'd-sig', null, { sh: 'sr', th: 'l', colour: DEP }),
      edge('fr-core', 'd-pg', 'stores', { sh: 'sr', th: 'l', colour: DEP }),
      edge('p-acc', 'd-xero', null, { sh: 'sr', th: 'l', colour: DEP }),
      edge('p-csos', 'd-pdf', null, { th: 'l', colour: DEP }),
      edge('p-pay', 'd-payshap', null, { th: 'l', colour: INNER, dashed: true }),
      edge('p-read', 'd-llm', null, { th: 'l', colour: INNER, dashed: true }),

      edge('s-mas', 'd-imp', null, { sh: 'sl', th: 'r', colour: FAINT, dashed: true }),
      edge('s-bank', 'd-imp', 'files in', { sh: 'sl', th: 'r', colour: FAINT, dashed: true }),
      edge('d-mail', 's-ins', null, { sh: 'sr', th: 'l', colour: FAINT, dashed: true }),
      edge('d-pdf', 's-csos', 'filed by hand', { sh: 'sr', th: 'l', colour: FAINT, dashed: true }),
    ],
    height: 820,
  };

  // ------------------------------------------------- journeys: one lane per actor
  // spec: [key, lane name, rows]; a box sits in a column (time) and a lane (who).
  function lanesOf(spec, ncols, px, title) {
    const ys = {};
    const nodes = [];
    const w = (ncols - 1) * px + 240;
    let y = 0;
    spec.forEach(([key, name, rows]) => {
      ys[key] = y;
      const ht = 140 + ((rows || 1) - 1) * 110;
      nodes.push(frame(`lane-${key}`, -20, y - 32, w, ht, name, '#94a3b8', 'rgba(248,250,252,0.6)'));
      y += ht + 10;
    });
    nodes.unshift(frame('jt', -40, -80, w + 40, y + 60, title, TEAL, 'rgba(240,253,250,0.25)'));
    const at = (id, col, key, kind, t, s, row) => box(id, col * px, ys[key] + (row || 0) * 110, kind, t, s, 200);
    return { nodes, at };
  }
  const next = (a, b, label, sh, th) => edge(a, b, label, { sh: sh || 'sr', th: th || 'l', colour: TEAL });
  const JKINDS = ['person', 'business', 'readmodel', 'event'];
  const JKEYS = [{ label: 'what happens next', colour: TEAL }];

  // ------------------------------------------------- 4. the November levy month
  const L = lanesOf([
    ['fin', 'Finance trustee (Pieter van Wyk)'],
    ['sec', 'Second trustee (Lerato Mokoena)'],
    ['own', 'Owners'],
    ['tally', 'Tally', 2],
  ], 12, 225, 'The November levy month at Mopanie Gardens (sample)');
  const journeyLevy = {
    kinds: JKINDS,
    edgeKeys: JKEYS,
    nodes: lift([
      ...L.nodes,
      L.at('t0', 0, 'tally', 'business', 'Levy run LR-2026-11 ready', '1 Nov: R47,760 (admin 40,000 / reserve 7,200 / CSOS 560) after 7 checks'),
      L.at('p1', 1, 'fin', 'person', 'Checks and posts the run', '1 Nov (S11)'),
      L.at('o2', 2, 'own', 'business', 'Owners pay', '2 Nov: 23 credits at the bank'),
      L.at('p3', 3, 'fin', 'person', 'Imports the bank CSV', '3 Nov (S15)'),
      L.at('t4a', 4, 'tally', 'business', 'Matches 21 by reference', 'suggests MG81 → section 18 (S16)'),
      L.at('t4b', 4, 'tally', 'business', 'Flags a part and an over payment', 'section 3 R670 short; section 22 R490 over', 1),
      L.at('t5a', 5, 'tally', 'readmodel', 'Unallocated list (S17)', '"NOV LEVY" left unallocated'),
      L.at('t5b', 5, 'tally', 'business', 'Reminders held', '4 Nov: sections 3 and 7, until unallocated is reviewed', 1),
      L.at('p6', 6, 'fin', 'person', 'Confirms section 11', '5 Nov: value date 2 Nov'),
      L.at('p7', 7, 'fin', 'person', 'Loads the reserve transfer', '10 Nov: R7,200 (S29)'),
      L.at('l8', 8, 'sec', 'person', 'Releases the transfer', '10 Nov: second pair of eyes (S29)'),
      L.at('t9', 9, 'tally', 'event', 'Final notice FN-2026-011 given', '10 Nov, to the section 7 owner (S23)'),
      L.at('o9', 9, 'own', 'readmodel', 'Section 7 owner gets the notice', 'R3,379.39 incl. R39.39 interest; R1.68/day; act after 24 Nov'),
      L.at('t10', 10, 'tally', 'event', 'Interest posted', '30 Nov: R48.79 + R4.36'),
      L.at('p11', 11, 'fin', 'readmodel', 'Month-end pack P-2026-11 (S20)', '1 Dec: admin 38,295.00; reserve 165,480.00; arrears 2,927.39'),
    ]),
    edges: [
      next('t0', 'p1', null, 'sr', 'tb'),
      next('p1', 'o2', 'levy notices', 'sr', 't'),
      next('o2', 'p3', null, 'sr', 'tb'),
      next('p3', 't4a', null, 'sr', 't'),
      next('t4a', 't4b', null, 'b', 't'),
      next('t4b', 't5a'),
      next('t5a', 't5b', null, 'b', 't'),
      next('t5b', 'p6', 'review', 'sr', 'tb'),
      next('p6', 'p7'),
      next('p7', 'l8', null, 'sr', 't'),
      next('l8', 't9'),
      next('t9', 'o9', null, 'st', 'tb'),
      next('t9', 't10'),
      next('t10', 'p11', 'month closed', 'sr', 'tb'),
    ],
    height: 720,
  };

  // ------------------------------------------------- 5. the burst geyser
  const G = lanesOf([
    ['o14', 'Owner of section 14 (Ms Botha)'],
    ['o9', 'Owner of section 9 (Mr Molefe)'],
    ['mt', 'Maintenance trustee (Anele Dube)'],
    ['tr', 'Trustees (meeting)'],
    ['br', 'Broker & insurer'],
    ['tally', 'Tally', 2],
  ], 13, 225, 'The burst geyser in section 14 (sample)');
  const journeyGeyser = {
    kinds: JKINDS,
    edgeKeys: JKEYS,
    nodes: lift([
      ...G.nodes,
      G.at('g0', 0, 'o14', 'event', 'Geyser bursts', '12 Nov, 06:40'),
      G.at('g1', 1, 'o14', 'person', 'Makes safe, takes photos, reports', 'in the owner portal (S73)'),
      G.at('g2a', 2, 'tally', 'event', 'Incident INC-2026-031', 'origin 14, affected 9 (S36)'),
      G.at('g2b', 2, 'tally', 'business', 'Who fixes what', 'geyser = owner 14 (PMR 31(1)); insured by the body corporate', 1),
      G.at('g3a', 3, 'tally', 'readmodel', 'Insurance schedule', 'R2,000 excess per geyser event'),
      G.at('g3', 3, 'mt', 'person', 'Lodges claim LB-26-4471', '(S44)'),
      G.at('g4', 4, 'mt', 'business', 'Plumber replaces the geyser', '13 Nov: new CoC to SANS 10254; invoice R11,800'),
      G.at('g5', 5, 'mt', 'business', 'Ceiling quote', '16 Nov: R6,400'),
      G.at('g6a', 6, 'tally', 'readmodel', 'Old 2019 CoC', 'from the component record'),
      G.at('g6', 6, 'br', 'business', 'Assessor visits', '17 Nov'),
      G.at('g7', 7, 'br', 'event', 'Claim approved', '25 Nov: R18,200 - R2,000 = R16,200'),
      G.at('g8', 8, 'tr', 'person', 'Resolve TM-2026-11/2', '26 Nov: AOL signed by two trustees'),
      G.at('g9', 9, 'o14', 'readmodel', 'Excess request ER-2026-031', 'proof in 7 days; NOT on the levy account'),
      G.at('g10a', 10, 'tally', 'business', 'Plumber paid R11,800', '27 Nov, to claim control'),
      G.at('g11', 11, 'o9', 'person', 'Ceiling repaired, signs off', '3 Dec'),
      G.at('g12a', 12, 'tally', 'readmodel', 'Claim control nets to zero', '11,800 + 6,400 = 16,200 + 2,000'),
      G.at('g12b', 12, 'tally', 'readmodel', 'Claims register', 'the claim closed', 1),
    ]),
    edges: [
      next('g0', 'g1'),
      next('g1', 'g2a', null, 'sr', 't'),
      next('g2a', 'g2b', null, 'b', 't'),
      next('g2b', 'g3a'),
      next('g3a', 'g3', 'lodge', 'st', 'tb'),
      next('g3', 'g4'),
      next('g4', 'g5'),
      next('g5', 'g6', null, 'sr', 't'),
      next('g6a', 'g6', 'evidence', 'st', 'tb'),
      next('g6', 'g7'),
      next('g7', 'g8', null, 'sr', 'tb'),
      next('g8', 'g9', 'excess', 'sr', 'tb'),
      next('g8', 'g10a', 'AOL', 'sr', 't'),
      next('g10a', 'g11', null, 'sr', 'tb'),
      next('g11', 'g12a', null, 'sr', 't'),
      next('g12a', 'g12b', null, 'b', 't'),
    ],
    height: 860,
  };

  // ------------------------------------------------- 6. the AGM cycle
  const M = lanesOf([
    ['tr', 'Trustees'],
    ['own', 'Owners'],
    ['aud', 'Auditor'],
    ['tally', 'Tally', 2],
  ], 12, 225, 'The AGM cycle (28 Feb year-end, sample)');
  const journeyAgm = {
    kinds: JKINDS,
    edgeKeys: JKEYS,
    nodes: lift([
      ...M.nodes,
      M.at('a0', 0, 'tr', 'person', 'Update the 10-year plan', 'Dec: and valuation quotes (S33)'),
      M.at('a1a', 1, 'tally', 'business', 'Draft budgets and reserve test', 'Jan (S31, S32)'),
      M.at('a1b', 1, 'tally', 'readmodel', 'Reserve test', 'Reg 2 floor R72,000 vs plan R86,400 → R86,400', 1),
      M.at('a2', 2, 'tr', 'event', 'Year-end', '28 Feb'),
      M.at('a3a', 3, 'tally', 'readmodel', 'Audit pack to the auditor', 'Mar (S63)'),
      M.at('a4', 4, 'aud', 'business', 'Signs the AFS', null),
      M.at('a5a', 5, 'tally', 'business', 'AGM notice', 'May: 14 days (30 if special resolution); agenda per PMR 17(6); proxies Form C (S47, S48)'),
      M.at('a6', 6, 'own', 'person', 'Give proxies or vote online', 'max 2 proxies per holder, never the agent (S75)'),
      M.at('a7a', 7, 'tally', 'readmodel', 'AGM: quorum, live count (S50)', 'one-third by value'),
      M.at('a7b', 7, 'tally', 'business', 'No quorum in 30 minutes', 'adjourned to the same day next week; those present form a quorum', 1),
      M.at('a8', 8, 'own', 'person', 'Vote', 'ordinary: by value; special: value and number'),
      M.at('a9', 9, 'tr', 'person', 'Minutes within 7 days', '(S51)'),
      M.at('a10a', 10, 'tally', 'business', 'Levy notice', 'within 14 days of budget approval (S13)'),
      M.at('a10b', 10, 'tally', 'business', 'CS 2 return to CSOS', 'within 4 months: AFS, draft minutes, levy schedule (S62)', 1),
      M.at('a11a', 11, 'tally', 'readmodel', 'Resolution register updated', 'with review dates (S52)'),
    ]),
    edges: [
      next('a0', 'a1a', null, 'sr', 't'),
      next('a1a', 'a1b', null, 'b', 't'),
      next('a1b', 'a2', null, 'sr', 'tb'),
      next('a2', 'a3a', null, 'sr', 't'),
      next('a3a', 'a4', null, 'sr', 'tb'),
      next('a4', 'a5a', null, 'sr', 't'),
      next('a5a', 'a6', null, 'sr', 'tb'),
      next('a6', 'a7a', null, 'sr', 't'),
      next('a7a', 'a7b', 'if no quorum', 'b', 't'),
      next('a7a', 'a8', 'quorum met', 'sr', 'tb'),
      next('a8', 'a9', null, 'sr', 'tb'),
      next('a9', 'a10a', null, 'sr', 't'),
      next('a10a', 'a10b', null, 'b', 't'),
      next('a10b', 'a11a'),
    ],
    height: 760,
  };

  // ------------------------------------------------- 7. one missed levy to a CSOS order
  const R = lanesOf([
    ['own', 'Owner (landlord)'],
    ['ten', 'Tenant'],
    ['fin', 'Finance trustee'],
    ['tr', 'Trustees'],
    ['csos', 'CSOS'],
    ['tally', 'Tally', 2],
  ], 13, 225, 'One missed levy to a CSOS order');
  const journeyArrears = {
    kinds: JKINDS.concat(['hotspot']),
    edgeKeys: JKEYS.concat([{ label: 'optional', colour: TEAL, dashed: true }]),
    nodes: lift([
      ...R.nodes,
      R.at('r0', 0, 'tally', 'event', 'Due date passes', 'the value date rule decides'),
      R.at('h0', 0, 'tally', 'hotspot', 'Warn: prescription', 'at 36 months; warning at 30', 1),
      R.at('r1', 1, 'tally', 'business', 'Reminder', 'day +2'),
      R.at('h1', 1, 'tally', 'hotspot', 'Warn: in duplum', 'at 80% of capital', 1),
      R.at('r2', 2, 'fin', 'person', 'Gives the final notice (PMR 25(2))', 'first missed payment: pay now, interest to date, daily interest, 14 days'),
      R.at('r3', 3, 'tally', 'business', '14 days pass', 'agenda item with options and cost so far'),
      R.at('r4', 4, 'tr', 'person', 'Resolve: offer AOD and arrangement', 'internal step (CSOS Act s40)'),
      R.at('r5', 5, 'own', 'person', 'Signs the acknowledgement of debt', 'and the arrangement'),
      R.at('r6a', 6, 'tally', 'business', 'Instalments tracked', null),
      R.at('r6b', 6, 'tally', 'event', 'Instalment missed', null, 1),
      R.at('r7', 7, 'tr', 'person', 'Resolve to lodge with CSOS', 'the lodging resolution'),
      R.at('r8', 8, 'tally', 'readmodel', 'CSOS pack (S25)', 'statements, levy notice, interest resolution, final notice, lodging resolution', 1),
      R.at('r9', 9, 'csos', 'business', 'Application s39(1)(e)', 'fixed amount at the lodging date'),
      R.at('r9t', 9, 'ten', 'business', 'Optional s39(1)(f): rent redirected', 'tenant pays rent to the body corporate; never locked out (Parklands)'),
      R.at('r10', 10, 'csos', 'business', 'Conciliation → adjudication', 'ends in an order'),
      R.at('r11', 11, 'own', 'event', 'Order unpaid', 'vote lost on ordinary resolutions only (PMR 20(2)(a))'),
      R.at('r12', 12, 'tally', 'business', 'Sale: clearance certificate', 'blocks transfer until paid (S26)'),
    ]),
    edges: [
      next('r0', 'r1'),
      next('r1', 'r2', null, 'sr', 'tb'),
      next('r2', 'r3', null, 'sr', 't'),
      next('r3', 'r4', null, 'sr', 'tb'),
      next('r4', 'r5', 'offer', 'sr', 'tb'),
      next('r5', 'r6a', 'signed', 'sr', 't'),
      next('r6a', 'r6b', 'missed', 'b', 't'),
      next('r6b', 'r7', null, 'sr', 'tb'),
      next('r7', 'r8', null, 'sr', 't'),
      next('r8', 'r9', null, 'sr', 'tb'),
      edge('r9', 'r9t', 'optional', { sh: 'st', th: 'tb', colour: TEAL, dashed: true }),
      next('r9', 'r10'),
      next('r10', 'r11', 'order', 'sr', 'tb'),
      next('r11', 'r12', 'on sale', 'sr', 't'),
    ],
    height: 800,
  };

  // ------------------------------------------------- 8. the information architecture
  Object.assign(KIND, {
    screen: { bg: '#ffffff', border: '#0f766e', label: 'Screen or group of screens' },
  });
  const group = (id, gx, title, col, items) => [
    frame(id, gx - 20, 220, 240, 40 + (items.length - 1) * 75 + 70, title, col[0], col[1]),
    ...items.map(([sid, t, s], i) => box(sid, gx, 260 + i * 75, 'screen', t, s, 200)),
  ];
  const ia = {
    kinds: ['start', 'readmodel', 'screen'],
    edgeKeys: [
      { label: 'goes to (with an example card)', colour: TEAL },
      { label: 'another way in', colour: FAINT, dashed: true },
    ],
    nodes: lift([
      box('i-sign', 520, -120, 'start', 'Sign in', null, 200),
      box('i-today', 520, 30, 'readmodel', 'Today (S01)', 'where you are, what matters now, next step', 200),
      ...group('g-money', 0, 'Money', PURPLE, [
        ['i-lev', 'Levies', 'S10–S14'], ['i-bank', 'Bank', 'S15–S20'], ['i-arr', 'Arrears', 'S21–S27'],
        ['i-pay', 'Payments', 'S28–S30'], ['i-plan', 'Plan', 'S31–S34']]),
      ...group('g-build', 260, 'Building', GREEN, [
        ['i-maint', 'Maintenance', 'S35–S42'], ['i-ins', 'Insurance', 'S43–S45']]),
      ...group('g-gov', 520, 'Governance', BLUE, [
        ['i-meet', 'Meetings', 'S46–S54'], ['i-rules', 'Rules', 'S55–S60'], ['i-rec', 'Records', 'S61–S67']]),
      ...group('g-people', 780, 'People', AMBER, [
        ['i-owners', 'Owners', 'S68–S70'], ['i-agent', 'Agent', 'S78–S81, only in with-agent mode'],
        ['i-hand', 'Handover', 'S77']]),
      ...group('g-set', 1040, 'Settings', GREY, [
        ['i-s02', 'Schemes', 'S02'], ['i-s03', 'Tasks', 'S03'], ['i-s05', 'Set-up', 'S05'], ['i-s06', 'Settings', 'S06']]),
      ...group('g-portal', 1340, 'Owner & tenant portal', GREEN, [
        ['i-s71', 'Owner home', 'S71'], ['i-s72', 'Statement', 'S72'], ['i-s73', 'Report a problem', 'S73'],
        ['i-s74', 'Documents', 'S74'], ['i-s75', 'Proxy & vote', 'S75'], ['i-s76', 'Tenant home', 'S76']]),
      ...group('g-rooms', 1600, 'Outside rooms', GREY, [
        ['i-s82', 'Bookkeeper', 'S82'], ['i-s83', 'Auditor', 'S83'], ['i-s84', 'Broker', 'S84']]),
    ]),
    edges: [
      edge('i-sign', 'i-today', 'trustees', { colour: TEAL }),
      edge('i-today', 'g-money', '2 receipts unallocated; final notice due', { th: 't', colour: TEAL }),
      edge('i-today', 'g-build', 'claim needs AOL', { th: 't', colour: TEAL }),
      edge('i-today', 'g-gov', 'resolution due for review', { th: 't', colour: TEAL }),
      edge('i-today', 'g-people', null, { th: 't', colour: TEAL }),
      edge('i-today', 'g-set', null, { th: 't', colour: TEAL }),
      edge('i-sign', 'g-portal', 'owners and tenants', { sh: 'sr', th: 't', colour: FAINT, dashed: true }),
      edge('i-sign', 'g-rooms', 'bookkeeper, auditor, broker', { sh: 'sr', th: 't', colour: FAINT, dashed: true }),
    ],
    height: 760,
  };

  // ------------------------------------------------- 9. the steel thread
  const layer = (id, y, title, col) => frame(id, -20, y, 2130, 140, title, col[0], col[1]);
  const at9 = (id, x0, y0, kind, t, s) => box(id, x0, y0, kind, t, s, 190);
  const steel = {
    kinds: ['screen', 'usecase', 'entity', 'readmodel', 'driven', 'later'],
    edgeKeys: [
      { label: 'calls or depends on', colour: DEP },
      { label: 'must equal the test', colour: BAD, dashed: true },
    ],
    nodes: lift([
      layer('l-scr', 0, 'Screens (working)', GREEN),
      layer('l-uc', 180, 'Use cases', PURPLE),
      layer('l-dom', 360, 'Domain (invariants)', PURPLE),
      layer('l-ad', 540, 'Adapters', GREY),
      frame('l-later', -20, 720, 1710, 120, 'Drawn, not working', '#7c3aed', 'rgba(255,255,255,0.6)'),

      at9('s01', 0, 40, 'screen', 'S01 Today', null),
      at9('s11', 210, 40, 'screen', 'S11 Levy run', null),
      at9('s12', 420, 40, 'screen', 'S12 Owner account', null),
      at9('s15', 630, 40, 'screen', 'S15 Bank import', null),
      at9('s16', 840, 40, 'screen', 'S16 Matching', null),
      at9('s17', 1050, 40, 'screen', 'S17 Unallocated', null),
      at9('s21', 1260, 40, 'screen', 'S21 Arrears', 'age analysis'),
      at9('s23', 1470, 40, 'screen', 'S23 Final notice', null),
      at9('s29', 1680, 40, 'screen', 'S29 Reserve transfer', 'approval'),
      at9('s20', 1890, 40, 'screen', 'S20 Month-end pack', null),

      at9('u-lr', 210, 220, 'usecase', 'PostLevyRun', null),
      at9('u-imp', 630, 220, 'usecase', 'ImportStatement', null),
      at9('u-alloc', 945, 220, 'usecase', 'SuggestAndAllocate', null),
      at9('u-int', 1260, 220, 'usecase', 'PostInterest', null),
      at9('u-fn', 1470, 220, 'usecase', 'GiveFinalNotice', null),
      at9('u-tr', 1680, 220, 'usecase', 'ProposeAndReleaseTransfer', null),
      at9('u-close', 1890, 220, 'usecase', 'CloseMonthAndIssuePack', null),

      at9('d-lr', 210, 400, 'entity', 'LevyRun', 'LC1 LC2 X1'),
      at9('d-si', 630, 400, 'entity', 'StatementImport', 'FB8 X2'),
      at9('d-oa', 945, 400, 'entity', 'OwnerAccount', 'LC5 LC6 LC9 LC10'),
      at9('d-ir', 1260, 400, 'entity', 'InterestRule', null),
      at9('d-fn', 1470, 400, 'entity', 'FinalNotice', null),
      at9('d-tr', 1680, 400, 'entity', 'InterFundTransfer', 'FB6 X4'),
      at9('d-mep', 1890, 400, 'readmodel', 'MonthEndPack', 'read model'),

      at9('a-csv', 630, 580, 'driven', 'CSV importer', 'one SA bank format'),
      at9('a-pg', 1050, 580, 'driven', 'Postgres', null),
      at9('a-pdf', 1470, 580, 'driven', 'PDF renderer', null),
      at9('a-mail', 1890, 580, 'driven', 'Email stub', 'logged, not sent'),

      table('test', 2200, 0, 'readmodel', 'The test: November (sample)', [
        'levy roll              47,760.00',
        'receipts               46,580.00',
        'unallocated at end          0.00',
        'interest  48.79 + 4.36 =   53.15',
        'closing owners          2,927.39',
        '  s7 3,413.03  s3 4.36  s22 -490.00',
        'final notice            3,379.39',
        '  interest 39.39; 1.68/day',
        '  act after 24 Nov',
        'reserve transfer        7,200.00',
        'admin bank             38,295.00',
        'reserve bank          165,480.00',
      ], 320),

      at9('x-pay', 0, 760, 'later', 'Payments approval', 'beyond the transfer'),
      at9('x-claims', 210, 760, 'later', 'Claims', null),
      at9('x-meet', 420, 760, 'later', 'Meetings', null),
      at9('x-rules', 630, 760, 'later', 'Rules', null),
      at9('x-portal', 840, 760, 'later', 'Owner portal', null),
      at9('x-agent', 1050, 760, 'later', 'Agent mode', null),
      at9('x-wa', 1260, 760, 'later', 'WhatsApp', null),
      at9('x-payshap', 1470, 760, 'later', 'PayShap', null),
    ]),
    edges: [
      edge('s01', 'u-lr', null, { colour: DEP }),
      edge('s11', 'u-lr', null, { colour: DEP }),
      edge('s12', 'u-lr', null, { colour: DEP }),
      edge('s15', 'u-imp', null, { colour: DEP }),
      edge('s16', 'u-alloc', null, { colour: DEP }),
      edge('s17', 'u-alloc', null, { colour: DEP }),
      edge('s21', 'u-int', null, { colour: DEP }),
      edge('s23', 'u-fn', null, { colour: DEP }),
      edge('s29', 'u-tr', null, { colour: DEP }),
      edge('s20', 'u-close', null, { colour: DEP }),

      edge('u-lr', 'd-lr', null, { colour: DEP }),
      edge('u-imp', 'd-si', null, { colour: DEP }),
      edge('u-alloc', 'd-oa', null, { colour: DEP }),
      edge('u-int', 'd-ir', null, { colour: DEP }),
      edge('u-int', 'd-oa', 'posts to', { colour: DEP }),
      edge('u-fn', 'd-fn', null, { colour: DEP }),
      edge('u-tr', 'd-tr', null, { colour: DEP }),
      edge('u-close', 'd-mep', null, { colour: DEP }),

      edge('d-si', 'a-csv', null, { colour: DEP }),
      edge('l-dom', 'a-pg', 'stores', { colour: DEP }),
      edge('d-fn', 'a-pdf', null, { colour: DEP }),
      edge('d-mep', 'a-pdf', null, { colour: DEP }),
      edge('d-fn', 'a-mail', null, { colour: DEP }),
      edge('d-mep', 'test', 'must equal', { sh: 'sr', th: 'l', colour: BAD, dashed: true }),
    ],
    height: 900,
  };

  window.ArchDiagrams.render({
    'flow-model': model,
    'flow-context': context,
    'flow-arch': arch,
    'flow-journey-levy': journeyLevy,
    'flow-journey-geyser': journeyGeyser,
    'flow-journey-agm': journeyAgm,
    'flow-journey-arrears': journeyArrears,
    'flow-ia': ia,
    'flow-steel': steel,
  });
})();

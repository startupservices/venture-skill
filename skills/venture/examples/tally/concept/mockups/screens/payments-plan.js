/* screens/payments-plan.js — Money › Payments and Money › Plan:
 * S28 Payments, S29 Payment, S30 Delegations and mandate, S31 Budget, S32 Reserve test, S33 10-year plan, S34 Plan item.
 * SAMPLE DATA. Reads WORLD.payments, delegations, bankAccounts, budgetLines, budgets, budgetVsActual, maintenancePlans,
 * reserveTests, quotes, contractors, trusteeBoard, claims. Every action changes WORLD in memory only (a reload resets it).
 *
 * Decisions taken here (headless run, nobody asked):
 * - "Budget left on a line" = annual budget − cleared payments on that line since 1 Mar 2026 − payments loaded and not yet
 *   cleared (committed). City of Tshwane splits count against each of their lines.
 * - The release check follows D1 and the declared interest exactly: the releaser must be a different trustee from the loader,
 *   must be a bank releaser, and may not be a trustee with a declared interest in the payee (Anele Dube for Volt Electrical).
 *   Default persona Pieter loaded PAY-2026-12-10, so he cannot release it: switch to Lerato or Anele in the top bar.
 * - A released payment shows RELEASED until the bank statement shows the debit (then CLEARED, from the import on S15).
 * - Loading PAY-2026-12-11 (Fixit, gutters) is allowed now but Tally marks it "release on completion" (work booked 21 Dec).
 * - Plan item funded % uses the allocation at 17 Dec (R172,680 across the items); the AFS disclosure at 30 Nov is shown beside it.
 * - The reserve test rerun drawer recomputes Reg 2 live; exactly 25% is put in tier (a), as the world's note says.
 */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const r2 = (x) => Math.round(x * 100) / 100;
  const P = (ctx) => String(ctx.param || '').toUpperCase();
  const FY_START = '2026-03-01';
  const payCrumbs = (label) => ['Money', { label: 'Payments', go: '#/S28-payments' }].concat(label ? [label] : []);
  const enc = (s) => encodeURIComponent(String(s).toLowerCase());

  /* more specific routes first: budget lines open the budget, quotes open their work order */
  UI.refRoutes.unshift([/^BL-/, () => '#/S31-budget']);
  UI.refRoutes.unshift([/^QT-2026-020-/, () => '#/S38-work-order/wo-2026-020']);

  const PP = (window.TallyPP = window.TallyPP || {});
  PP.lineName = (id) => { const b = W().budgetLines.find((x) => x.id === id); return b ? b.name : id; };
  PP.payments = () => W().payments;
  PP.pay = (id) => W().payments.find((p) => p.id === String(id || '').toUpperCase());
  PP.linesOf = (p) => (p.split ? Object.entries(p.split).map(([l, a]) => ({ line: l, amount: a })) : [{ line: p.line, amount: p.amount }]);
  /** spent (cleared) and committed (loaded / released, not cleared) on a budget line this financial year */
  PP.lineUse = (lineId, exceptId) => {
    let spent = 0, committed = 0;
    for (const p of W().payments) {
      if (p.date < FY_START || p.id === exceptId || p.state === 'REJECTED') continue;
      for (const l of PP.linesOf(p)) if (l.line === lineId) { if (p.state === 'CLEARED') spent += l.amount; else if (p.state === 'APPROVED' || p.state === 'RELEASED') committed += l.amount; }
    }
    const b = W().budgetLines.find((x) => x.id === lineId);
    const annual = b ? b.annual : 0;
    return { annual, spent: r2(spent), committed: r2(committed), left: r2(annual - spent - committed) };
  };
  PP.basisText = (p) => {
    const b = p.basis || {};
    if (b.kind === 'BUDGET_LINE') return `Budget line ${PP.linesOf(p).map((l) => UI.ref(l.line, l.line)).join(' + ')} <span class="muted small">admin fund</span>`;
    if (b.kind === 'CLAIM') return `Insurer-approved claim ${UI.ref(b.ref)} <span class="muted small">claim control account</span>`;
    if (b.kind === 'MANDATE') return `Debit order on ${UI.ref(b.ref)}`;
    if (b.kind === 'TRANSFER_POLICY') return `Reserve transfer policy ${UI.ref(b.ref)}`;
    if (b.kind === 'CSOS') return `CSOS levy control <span class="mono small">${esc(b.ref)}</span>`;
    if (b.kind === 'RESOLUTION') return `Trustee resolution ${UI.ref(b.ref)}`;
    if (b.kind === 'PLAN_ITEM') return `Plan item + resolution ${UI.ref(b.ref)}`;
    if (b.kind === 'URGENT') return 'Urgent reserve resolution (PMR 24(5))';
    return esc(b.kind || '—');
  };
  PP.basisShort = (p) => ({ BUDGET_LINE: 'Budget line', CLAIM: 'Claim', MANDATE: 'Debit order', TRANSFER_POLICY: 'Reserve transfer', CSOS: 'CSOS levy', RESOLUTION: 'Resolution', PLAN_ITEM: 'Plan item', URGENT: 'Urgent' }[(p.basis || {}).kind] || '—');
  PP.conflicted = (p) => { const c = (W().contractors || []).find((x) => x.id === p.payee); return c && c.relatedParty ? c.relatedParty.trustee : null; };
  PP.releasers = () => (W().bankAccounts.find((b) => b.id === 'BA-ADMIN').mandate.releasers || []);
  /** who may release this payment now, and why not for the others */
  PP.canRelease = (p, who) => {
    if (p.state !== 'APPROVED') return { ok: false, why: p.state === 'PROPOSED' ? 'It has not been loaded yet: a trustee loads it first.' : `It is ${UI.STATES[p.state] ? UI.STATES[p.state][1].toLowerCase() : p.state}.` };
    if (!PP.releasers().includes(who)) return { ok: false, why: `${UI.name(who)} is not a releaser on the bank mandate.` };
    if (p.loadedBy === who) return { ok: false, why: `${UI.name(who)} loaded it. A different trustee must release it (D1; the bank's dual authorisation).` };
    if (PP.conflicted(p) === who) return { ok: false, why: `${UI.name(who)} declared an interest in ${UI.name(p.payee)} (TM-2026-09) and may never release its payments.` };
    if (p.amount > 15000 && p.basis.kind === 'BUDGET_LINE') return { ok: false, why: 'Above the R15 000 cap in D1: it needs a trustee resolution first.' };
    return { ok: true };
  };
  PP.eligible = (p) => PP.releasers().filter((x) => PP.canRelease(p, x).ok);
  const STATE_ORDER = ['PROPOSED', 'APPROVED', 'RELEASED', 'CLEARED'];

  /* ---------- S28 Payments ---------- */
  const FILTERS = [['act', 'To act on'], ['2026-12', 'December'], ['2026-11', 'November'], ['year', 'Whole year']];
  Tally.screen({
    id: 'S28-payments', title: 'Payments',
    journeys: ['J1 The levy month (step 5: four payments loaded by Pieter, released by Lerato on her phone)', 'J2 The burst geyser (step 6: the plumber paid against the claim)'],
    concepts: ['Payment (PROPOSED → APPROVED (loaded) → RELEASED → CLEARED | REJECTED)', 'FundingBasis (budget line · claim · plan item + resolution · urgent reserve resolution)', 'Delegation D1', 'dual authorisation'],
    persona: 'Pieter van Wyk loads; Lerato Mokoena or Anele Dube releases. Nothing goes out on one signature.',
    rules: ['PMR 21(3)(g)', 'PMR 24(5) reserve payments', 'PMR 6(3) declared interest', 'TR-2026-08 (D1 R15 000)'],
    reads: ['payments (99 since 1 Mar 2026)', 'budgetLines', 'delegations D1', 'bankAccounts[].mandate', 'contractors[].relatedParty'],
    notes: 'Every rand that leaves the admin account, with its basis and both names. Three payments wait at 17 Dec: <b>PAY-2026-12-10</b> City of Tshwane R 6 240.00 (loaded by Pieter, due 18 Dec), <b>PAY-2026-12-09</b> Volt R 2 300.00 (loaded by Anele, who may not release Volt) and <b>PAY-2026-12-11</b> Fixit R 1 900.00, proposed but not loaded. "Load a payment" opens the quick capture; release from the card or from the payment itself.',
    render(ctx) {
      const w = W();
      const f = FILTERS.some(([k]) => k === Tally.state.payFilter) ? Tally.state.payFilter : 'act';
      const all = w.payments.filter((p) => p.date >= FY_START);
      const waiting = all.filter((p) => p.state === 'APPROVED');
      const proposed = all.filter((p) => p.state === 'PROPOSED');
      const released = all.filter((p) => p.state === 'RELEASED');
      const dec = all.filter((p) => p.date.slice(0, 7) === '2026-12' && p.state === 'CLEARED');
      const twoNames = all.filter((p) => p.loadedBy && p.releasedBy).length;
      const debit = all.filter((p) => p.method === 'DEBIT_ORDER' || p.method === 'BANK_DEBIT').length;
      const rows = (f === 'act' ? all.filter((p) => ['APPROVED', 'PROPOSED', 'RELEASED'].includes(p.state)) : f === 'year' ? all : all.filter((p) => p.date.slice(0, 7) === f)).slice().sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
      const me = Tally.personId();
      const card = (p) => {
        const chk = PP.canRelease(p, me);
        const cf = PP.conflicted(p);
        return UI.card({ tone: p.dueOn && UI.daysFromToday(p.dueOn) <= 1 ? 'red' : 'amber', label: `${p.id} · ${p.state === 'PROPOSED' ? 'proposed, not loaded' : 'loaded by ' + UI.firstName(p.loadedBy)}`, title: `<span class="bignum" style="font-size:26px">${UI.money(p.amount)}</span>`, right: UI.badge(p.state), go: `#/S29-payment/${enc(p.id)}`,
          body: `<div><b>${esc(UI.name(p.payee))}</b></div><div class="small muted">${esc(p.description)}</div><div class="small mt-1">${PP.basisText(p)}</div>` +
            (p.dueOn ? `<div class="small mt-1"><b class="neg">Due ${UI.date(p.dueOn)}</b> (${UI.rel(p.dueOn)})</div>` : '') +
            (cf ? `<div class="small mt-1 warn-text">${esc(UI.name(cf))} declared an interest in this payee: cannot release.</div>` : '') +
            `<div class="small mt-1 muted">${p.state === 'APPROVED' ? 'Can release: ' + (PP.eligible(p).map((x) => esc(UI.firstName(x))).join(' or ') || 'nobody') : 'Any trustee may load it (D1)'}</div>`,
          foot: p.state === 'APPROVED' ? (chk.ok ? UI.button({ label: 'Release as second trustee', kind: 'primary', size: 'small', action: 'pay:release', arg: p.id }) : `<span class="small muted">${esc(chk.why)}</span>`) + UI.button({ label: 'Open', size: 'small', go: `#/S29-payment/${enc(p.id)}` })
            : UI.button({ label: 'Load for release', kind: 'primary', size: 'small', action: 'pay:load', arg: p.id }) + UI.button({ label: 'Open', size: 'small', go: `#/S29-payment/${enc(p.id)}` }) });
      };
      const byBasis = {};
      all.filter((p) => p.state === 'CLEARED').forEach((p) => { const k = PP.basisShort(p); byBasis[k] = (byBasis[k] || 0) + p.amount; });
      return UI.pageHeader({ crumbs: payCrumbs(), kicker: 'S28 · payments · admin account FNB 62•• ••• 4418', title: 'What is going out, on what basis, and who released it',
        subtitle: `${UI.plural(all.length, 'payment')} since 1 March 2026. Every one is loaded by one trustee and released by another, or runs on a debit order the trustees resolved.`,
        actions: [{ label: '+ Load a payment…', kind: 'primary', action: 'pay:new' }, { label: 'Delegations and mandate', go: '#/S30-delegations' }] }) +
        UI.stats([
          { label: 'Waiting for a second trustee', value: UI.money(waiting.reduce((s, p) => s + p.amount, 0)), dark: true, sub: `${UI.plural(waiting.length, 'payment')} loaded · ${released.length ? released.length + ' released, not yet on the statement' : 'oldest ' + (waiting.length ? UI.date(waiting.map((p) => p.date).sort()[0], 'short') : '—')}` },
          { label: 'Proposed, not loaded', value: UI.money(proposed.reduce((s, p) => s + p.amount, 0)), tone: proposed.length ? 'amber' : 'green', sub: proposed.map((p) => esc(UI.name(p.payee))).join(', ') || 'nothing waiting to be loaded' },
          { label: 'Cleared in December', value: UI.money(dec.reduce((s, p) => s + p.amount, 0)), sub: `${UI.plural(dec.length, 'payment')} on the statement to 17 Dec` },
          { label: 'Out on one signature', value: '0', tone: 'green', sub: `${twoNames} with two names; ${debit} bank debits and debit orders on resolution` },
        ]) +
        (waiting.length || proposed.length ? UI.sectionLabel('Waiting on someone', `you are ${esc(UI.name(me))}`) + `<div class="grid-3">${waiting.concat(proposed).map(card).join('')}</div>` : UI.callout('green', 'Nothing is waiting: every loaded payment has been released.')) +
        `<div class="row between mt-3">${UI.sectionLabel('The payments register')}${UI.seg(FILTERS.map(([k, l]) => ({ label: l, action: 'pay:filter', arg: k, active: k === f })))}</div>` +
        UI.table({ dense: true, columns: [
          { label: 'Date', render: (p) => `<span class="nowrap">${UI.date(p.date, 'short')}</span>` },
          { label: 'Payment', render: (p) => `<span class="mono small">${esc(p.id)}</span>` },
          { label: 'Payee', render: (p) => `<b>${esc(UI.name(p.payee))}</b><div class="tiny muted">${esc(p.description || '')}</div>` },
          { label: 'Basis', render: (p) => `<span class="small">${esc(PP.basisShort(p))}</span><div class="tiny muted mono">${esc((p.basis || {}).ref || '')}</div>` },
          { label: 'Loaded', render: (p) => `<span class="small">${p.loadedBy ? esc(UI.firstName(p.loadedBy)) : p.method ? '<span class="muted">bank</span>' : '—'}</span>` },
          { label: 'Released', render: (p) => `<span class="small">${p.releasedBy ? esc(UI.firstName(p.releasedBy)) : p.method === 'DEBIT_ORDER' ? '<span class="muted">debit order</span>' : p.method ? '<span class="muted">bank charge</span>' : '—'}</span>` },
          { label: 'Amount', num: true, render: (p) => `<b>${UI.money(p.amount)}</b>` },
          { label: 'State', render: (p) => UI.badge(p.state) },
        ], rows, rowGo: (p) => `#/S29-payment/${enc(p.id)}`, rowClass: (p) => (p.state === 'APPROVED' ? 'hl' : ''),
          foot: ['', `<b>${rows.length}</b>`, '', '', '', '', `<b>${UI.money(rows.reduce((s, p) => s + p.amount, 0))}</b>`, ''], empty: 'Nothing in this view.' }) +
        `<div class="grid-2 mt-3"><div>${UI.sectionLabel('Cleared this year by basis')}${UI.card({ body: UI.hbars(Object.entries(byBasis).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ label: esc(k), value: v }))) + '<div class="small muted mt-2">Claim costs sit in the claim control account (CLM-2026-002), never in R&amp;M plumbing. The reserve transfer is a movement between the scheme\'s own accounts.</div>' })}</div>
        <div>${UI.sectionLabel('The rules every payment passes')}${UI.card({ body: UI.checklist([
          { done: true, label: 'A basis: a budget line, an approved claim, a plan item with a resolution, or an urgent reserve resolution', note: 'No basis, no load. Anything else goes to a trustee resolution.' },
          { done: true, label: 'Loaded by one trustee, released by a different one', note: 'Mirrors the bank\'s dual authorisation on both accounts (S30).' },
          { done: true, label: 'Within D1: R15 000 a payment on a budgeted admin line or an approved claim', note: `${UI.ref('TR-2026-08')} · above the cap or unbudgeted needs a resolution` },
          { done: true, label: 'Never from the reserve account under a delegation', note: 'Reserve payments need a resolution and a plan item, or an urgent-expense resolution (PMR 24(5)).' },
          { state: 'warn', label: 'Declared interest: Anele Dube and Volt Electrical', note: 'He may load Volt payments but never release them.' },
        ]) })}</div></div>`;
    },
  });
  Tally.action('pay:filter', (k) => { Tally.state.payFilter = k; Tally.refresh(); });
  Tally.action('pay:new', () => Tally.quickCapture('payment'));
})();

/* ---------- S29 Payment (part 2) ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const PP = window.TallyPP;
  const enc = (s) => encodeURIComponent(String(s).toLowerCase());
  const SHOW = ['PAY-2026-12-10', 'PAY-2026-12-09', 'PAY-2026-12-11', 'PAY-2026-11-08', 'PAY-2026-12-06'];

  Tally.screen({
    id: 'S29-payment', title: 'Payment', defaultParam: 'pay-2026-12-10',
    journeys: ['J1 The levy month (step 5: load and release)', 'J2 The burst geyser (step 6: PAY-2026-11-08 R 11 800.00 to Bulwer Plumbing against CLM-2026-002, then PAY-2026-12-06 R 6 400.00 to Moot Ceilings)'],
    concepts: ['Payment', 'FundingBasis', 'Delegation D1 (cap R15 000)', 'budget left on the line', 'declared interest', 'verified banking details'],
    persona: 'The second trustee: Lerato Mokoena releases on her phone what Pieter loaded. Anele Dube may release too, except Volt.',
    rules: ['PMR 21(3)(g)', 'PMR 6(3); PMR 14', 'STSMA s8(2)(b)', 'TR-2026-08', 'PMR 24(5)'],
    reads: ['payments[id]', 'budgetLines', 'payments (spent and committed per line)', 'contractors[payee].bank and .relatedParty', 'bankAccounts BA-ADMIN mandate', 'workOrders', 'claims CLM-2026-002 controlAccount'],
    notes: 'The release screen checks everything a careful second signatory would: the basis, the D1 cap, what is left on the budget line after this payment, the payee\'s banking details (verified by phone), a declared interest, and that the releaser is not the loader. Signed in as Pieter, PAY-2026-12-10 refuses to let you release your own load: switch to <b>Lerato</b> (chair) in the top bar and release it. On PAY-2026-12-09 (Volt) Anele is barred by his declared interest. Drop an invoice on the drop zone to attach it.',
    render(ctx) {
      const w = W();
      const p = PP.pay(ctx.param) || PP.pay('PAY-2026-12-10');
      const me = Tally.personId();
      const chk = PP.canRelease(p, me);
      const ctr = (w.contractors || []).find((c) => c.id === p.payee);
      const org = (w.organisations || []).find((o) => o.id === p.payee);
      const cf = PP.conflicted(p);
      const lines = PP.linesOf(p).filter((l) => /^BL-/.test(l.line));
      const wo = p.wo ? w.workOrders.find((x) => x.id === p.wo) : null;
      const claim = p.claim || (p.basis.kind === 'CLAIM' ? p.basis.ref : null);
      const clm = claim ? w.claims.find((c) => c.id === claim) : null;
      const cap = 15000;
      const seg = SHOW.includes(p.id) ? SHOW : SHOW.concat([p.id]);
      const stIdx = ['PROPOSED', 'APPROVED', 'RELEASED', 'CLEARED'].indexOf(p.state);
      const useTotals = lines.map((l) => ({ l, u: PP.lineUse(l.line, p.id) }));
      const leftAfter = useTotals.reduce((s, x) => s + x.u.left - x.l.amount, 0);
      const bank = ctr ? ctr.bank : null;
      const checks = [
        { done: true, label: `Basis: ${PP.basisText(p)}`, note: p.basis.kind === 'CLAIM' ? 'Insurer approval 25 Nov and TM-2026-11/2. No budget line: it goes to the claim control account (model M12), not R&M plumbing.' : p.basis.kind === 'BUDGET_LINE' ? 'A budgeted admin-fund line: the trustees approved it in the AGM budget.' : '' },
        { state: p.amount <= cap ? 'done' : 'fail', label: `Within delegation D1: ${UI.money(p.amount)} of ${UI.money(cap)}`, note: p.amount <= cap ? `${UI.ref('D1')} on ${UI.ref('TR-2026-08')}` : 'Above the cap: a trustee resolution is needed first.' },
        lines.length ? { state: leftAfter >= 0 ? 'done' : 'warn', label: `Budget left after this payment: ${UI.money(leftAfter)}`, note: useTotals.map((x) => `${esc(x.l.line)}: annual ${UI.money(x.u.annual)}, spent ${UI.money(x.u.spent)}, committed ${UI.money(x.u.committed)}`).join('<br>') } : null,
        { state: bank ? (bank.verified ? 'done' : 'fail') : 'done', label: bank ? (bank.verified ? `Banking details verified ${UI.date(bank.verifiedOn, 'short')} (${esc(bank.account)})` : 'Banking details NOT verified') : 'Payee is a public body paid by its own reference', note: bank && bank.verified ? `${esc(bank.method || 'Verified by phone')}${bank.verifiedBy ? ' · ' + esc(UI.name(bank.verifiedBy)) : ''}` : bank ? 'Phone the number on the letterhead before anything is released (S39).' : esc(org ? org.name : '') },
        { state: cf ? 'warn' : 'done', label: cf ? `Declared interest: ${esc(UI.name(cf))}` : 'No declared interest in this payee', note: cf ? `${esc(ctr.relatedParty.nature)}. ${esc(ctr.relatedParty.handling)}.` : '' },
        { state: p.state === 'PROPOSED' ? '' : p.releasedBy ? 'done' : chk.ok ? 'done' : 'warn', label: p.releasedBy ? `Released by ${esc(UI.name(p.releasedBy))}, a different trustee from the loader` : 'A different trustee releases', note: p.state === 'APPROVED' ? `Can release now: ${PP.eligible(p).map((x) => esc(UI.name(x))).join(' or ') || 'nobody'}` : '' },
      ].filter(Boolean);
      const person = (id, role, empty) => `<div class="card card-pad" style="flex:1;min-width:200px"><div class="kicker">${role}</div>${id ? `<div class="h3">${esc(UI.name(id))}</div><div class="small muted">${esc(((w.trusteeBoard.terms.find((t) => t.person === id) || {}).office || '').toLowerCase())} trustee</div>` : `<div class="h3 muted">${empty}</div>`}</div>`;
      const tl = [
        { date: p.date, title: p.state === 'PROPOSED' ? 'Proposed' : 'Loaded', text: p.loadedBy ? `by ${esc(UI.name(p.loadedBy))}` : p.method ? 'Bank debit; no load needed' : 'Waiting for a trustee to load it', tone: 'blue' },
      ];
      if (p.releasedBy) tl.push({ date: p.releasedOn || p.date, title: 'Released', text: `by ${esc(UI.name(p.releasedBy))}`, tone: 'green' });
      if (p.state === 'CLEARED') tl.push({ date: p.date, title: 'Cleared on the statement', text: p.statementLine ? UI.ref(p.statementLine) : '', tone: 'green' });
      else tl.push({ date: p.dueOn || w.meta.today, title: p.state === 'RELEASED' ? 'Clears when the statement shows the debit' : 'Waiting', future: true });
      if (p.rejected) tl.push({ date: p.rejected.on, title: 'Rejected', text: esc(p.rejected.why), tone: 'red' });
      return UI.pageHeader({ crumbs: ['Money', { label: 'Payments', go: '#/S28-payments' }, p.id], kicker: `S29 · payment · ${p.account === 'BA-ADMIN' ? 'admin account' : 'reserve account'}`,
        title: `${UI.money(p.amount)} to ${esc(UI.name(p.payee))}`, subtitle: esc(p.description || ''),
        status: `${UI.badge(p.state)} ${p.delegation ? UI.ref(p.delegation) : ''} ${wo ? UI.ref(wo.id) : ''} ${claim ? UI.ref(claim) : ''} ${p.dueOn ? `<span class="badge red">due ${UI.date(p.dueOn, 'short')}</span>` : ''}`,
        actions: p.state === 'APPROVED' ? [{ label: 'Release as second trustee', kind: 'primary', action: 'pay:release', arg: p.id, disabled: !chk.ok, title: chk.ok ? '' : chk.why }, { label: 'Reject…', kind: 'ghost', action: 'pay:reject', arg: p.id }]
          : p.state === 'PROPOSED' ? [{ label: 'Load for release', kind: 'primary', action: 'pay:load', arg: p.id }, { label: 'Reject…', kind: 'ghost', action: 'pay:reject', arg: p.id }] : [{ label: 'All payments', go: '#/S28-payments' }] }) +
        `<div class="row mb-2">${UI.seg(seg.map((id) => ({ label: `${esc(UI.name((PP.pay(id) || {}).payee).replace(/ \(fictional\)| Automation| Plumbing| Electrical| Maintenance/g, ''))} · ${UI.money((PP.pay(id) || {}).amount, { dp: 0 })}`, go: `#/S29-payment/${enc(id)}`, active: id === p.id })))}</div>` +
        (p.state === 'APPROVED' ? (chk.ok ? UI.callout('green', `<b>You can release this.</b> You are ${esc(UI.name(me))}; ${esc(UI.name(p.loadedBy))} loaded it. Releasing here mirrors the second authorisation on the FNB app.`)
          : UI.callout('amber', `<b>You cannot release this.</b> ${esc(chk.why)} ${PP.eligible(p).length ? `Switch to ${PP.eligible(p).map((x) => esc(UI.name(x))).join(' or ')} in the top bar, or ` : ''}${UI.button({ label: 'Ask them to release', size: 'small', action: 'pay:nudge', arg: p.id })}`)) : '') +
        UI.stats([
          { label: 'Amount', value: UI.money(p.amount), dark: true, sub: `${p.account === 'BA-ADMIN' ? 'from the admin account' : 'from the reserve account'} · ${UI.date(p.date, 'short')}` },
          { label: 'Delegation used', value: `${Math.round((p.amount / cap) * 100)}%`, sub: UI.meter(p.amount, cap, p.amount > cap ? 'red' : '') + `<div class="mt-1">of the R15 000 D1 cap</div>` },
          lines.length ? { label: 'Line budget left after this', value: UI.money(leftAfter), tone: leftAfter < 0 ? 'red' : 'green', sub: lines.map((l) => esc(PP.lineName(l.line))).join(' · ') } : { label: 'Claim control after this', value: clm ? UI.money(0) : '—', tone: 'green', sub: clm ? 'nets to zero at close: 11 800 + 6 400 = 16 200 + 2 000' : '' },
          { label: 'Signatures', value: `${(p.loadedBy ? 1 : 0) + (p.releasedBy ? 1 : 0)} of 2`, tone: p.releasedBy ? 'green' : 'amber', sub: p.releasedBy ? 'loaded and released by two trustees' : p.loadedBy ? 'waiting for the second' : 'not yet loaded' },
        ]) +
        `<div class="split mt-3"><div>${UI.sectionLabel('Two trustees')}<div class="row top" style="align-items:stretch">${person(p.loadedBy, '1 · Loaded by', p.method ? 'Bank debit' : 'Not yet loaded')}<div style="align-self:center;font-size:22px;color:var(--muted)">→</div>${person(p.releasedBy, '2 · Released by', 'Waiting')}</div>` +
        UI.sectionLabel('Checked before release') + UI.card({ body: UI.checklist(checks) }) +
        (p.split ? UI.sectionLabel('Split across budget lines') + UI.table({ dense: true, columns: [{ label: 'Line', render: (l) => `${UI.ref(l.line)} ${esc(PP.lineName(l.line))}` }, { label: 'This payment', num: true, render: (l) => UI.money(l.amount) }, { label: 'Annual', num: true, render: (l) => UI.money(PP.lineUse(l.line, p.id).annual) }, { label: 'Left after', num: true, render: (l) => { const u = PP.lineUse(l.line, p.id); return UI.money(u.left - l.amount); } }], rows: PP.linesOf(p) }) : '') +
        (clm ? UI.sectionLabel('Claim control account', clm.id) + UI.table({ dense: true, columns: [{ label: 'Date', render: (e) => UI.date(e.date, 'short') }, { label: 'Entry', render: (e) => esc(e.text) + (e.payment === p.id ? ' <span class="badge blue">this payment</span>' : '') }, { label: 'Amount', num: true, render: (e) => UI.money(e.amount) }], rows: clm.controlAccount.entries, rowClass: (e) => (e.payment === p.id ? 'hl' : ''), foot: ['', '<b>Balance</b>', `<b>${UI.money(clm.controlAccount.balance)}</b>`] }) +
          `<div class="row mt-2">${UI.button({ label: 'Next in the geyser journey: claims register →', kind: 'primary', size: 'small', go: '#/S45-claims-register' })}${UI.button({ label: 'The claim', size: 'small', go: '#/S44-claim/clm-2026-002' })}</div>` : '') +
        `</div><div class="stack">${UI.card({ label: 'Payee', title: esc(UI.name(p.payee)), body: UI.dl([['Trade', esc(ctr ? ctr.trade : org ? org.kind.charAt(0) + org.kind.slice(1).toLowerCase().replace(/_/g, ' ') : '—')], ['Bank', esc(bank ? bank.account || 'not verified' : 'municipal account reference')], ['COIDA', ctr && ctr.coida ? `${UI.badge(ctr.coida.state)} to ${UI.date(ctr.coida.validTo, 'short')}` : '—']]), foot: ctr ? UI.button({ label: 'Contractor record', size: 'small', go: `#/S39-contractors/${p.payee}` }) : '' })}
          ${UI.card({ label: 'Invoice', body: (p.invoice || (wo && wo.invoice) ? UI.docChip({ id: 'INV-' + (p.invoice || wo.invoice), title: `Invoice ${p.invoice || wo.invoice}` }) : p.payee === 'org-city-tshwane' ? UI.docChip({ id: 'INV-COT-2026-12', title: 'City of Tshwane statement 9 Dec 2026' }) : '<span class="small muted">No invoice attached yet.</span>') +
            `<div class="mt-2">${UI.dropzone({ id: 'pay-invoice', title: 'Drop the invoice here', hint: 'PDF or photo from WhatsApp · attached to this payment' })}</div>` })}
          ${wo ? UI.card({ label: 'Work order', title: `${UI.ref(wo.id)} ${UI.badge(wo.state)}`, body: `<div class="small">${esc(wo.title)}</div>${wo.signOff ? `<div class="small muted mt-1">Signed off by ${esc(UI.name(wo.signOff.by))} ${UI.date(wo.signOff.on, 'short')}</div>` : '<div class="small muted mt-1">Pay on completion and sign-off.</div>'}`, go: `#/S38-work-order/${enc(wo.id)}` }) : ''}
          ${UI.card({ label: 'History', body: UI.timeline(tl) })}</div></div>`;
    },
    mount(el, ctx) {
      const z = el.querySelector('#pay-invoice');
      if (z) z.addEventListener('tally:file', (e) => { const p = PP.pay(ctx.param) || PP.pay('PAY-2026-12-10'); p.invoice = e.detail.name; W().documents.push({ id: 'DOC-INV-' + p.id, title: e.detail.name, kind: 'INVOICE', date: W().meta.today, link: p.id, access: 'TRUSTEES', retention: '6 years (PMR 26(3))', captured: true }); UI.toast(`${esc(e.detail.name)} attached to ${p.id}.`); setTimeout(() => Tally.refresh(), 400); });
    },
  });

  Tally.action('pay:release', (id) => {
    const p = PP.pay(id); const me = Tally.personId(); const chk = PP.canRelease(p, me);
    if (!chk.ok) { UI.toast(esc(chk.why), 'amber'); return; }
    UI.confirm({ title: `Release ${UI.money(p.amount)} to ${esc(UI.name(p.payee))}?`, body: `<p>Loaded by <b>${esc(UI.name(p.loadedBy))}</b>; you are <b>${esc(UI.name(me))}</b>, the second trustee. Basis: ${PP.basisText(p)}.</p><p class="small muted">In the product this hands over to the FNB app for the second authorisation. The payment clears when the statement shows the debit.</p>`, confirm: 'Release',
      onConfirm: (close) => { p.releasedBy = me; p.releasedOn = W().meta.today; p.state = 'RELEASED'; close(); UI.toast(`${p.id} released by ${esc(UI.name(me))}: two trustees, as D1 requires.`); Tally.refresh(); } });
  });
  Tally.action('pay:load', (id) => {
    const p = PP.pay(id); const me = Tally.personId();
    const wo = p.wo ? W().workOrders.find((x) => x.id === p.wo) : null;
    const notDone = wo && !wo.completed;
    UI.confirm({ title: `Load ${p.id} for release?`, body: `<p>You load it as <b>${esc(UI.name(me))}</b>; a different trustee releases it.</p>${notDone ? UI.callout('amber', `<b>Release on completion.</b> ${esc(wo.title)} is booked for ${UI.date(wo.booked)}; Tally holds the release until the work is signed off.`) : ''}`, confirm: 'Load',
      onConfirm: (close) => { p.loadedBy = me; p.state = 'APPROVED'; p.date = W().meta.today; if (notDone) p.holdUntil = 'sign-off'; close(); UI.toast(`${p.id} loaded. Waiting for a second trustee.`); Tally.refresh(); } });
  });
  Tally.action('pay:reject', (id) => {
    const p = PP.pay(id);
    UI.drawer.open({ kicker: p.id, title: 'Reject this payment', subtitle: `${UI.money(p.amount)} to ${esc(UI.name(p.payee))}`, fields: [{ name: 'why', label: 'Why (goes on the record and to the loader)', type: 'textarea', placeholder: 'e.g. Invoice is for 12 m², the scope was 9 m²' }], submit: 'Reject', danger: true,
      onSubmit: (v) => { if (!v.why) { UI.toast('Give the reason: the loader needs it.', 'amber'); return false; } p.state = 'REJECTED'; p.rejected = { on: W().meta.today, by: Tally.personId(), why: v.why }; UI.toast(`${p.id} rejected; ${esc(UI.firstName(p.loadedBy || Tally.personId()))} is told why.`); Tally.refresh(); } });
  });
  Tally.action('pay:nudge', (id) => { const p = PP.pay(id); UI.toast(`WhatsApp sent to ${PP.eligible(p).map((x) => esc(UI.firstName(x))).join(' and ')}: "${p.id} ${UI.money(p.amount)} is waiting for your release in Tally."`); });
})();

/* ---------- S30 Delegations and mandate, S31 Budget (part 3) ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const PP = window.TallyPP;

  Tally.screen({
    id: 'S30-delegations', title: 'Delegations and mandate',
    journeys: ['J1 The levy month (who may load and release)', 'J5 A new trustee takes over (delegations lapse with the old term; the bank mandate changes)'],
    concepts: ['Delegation (power, maximum, conditions, resolution, term)', 'BankMandate (signatories, loaders, releasers, dual authorisation)', 'declared interest'],
    persona: 'Lerato Mokoena (chair) keeps the delegations and the bank mandate in step with the trustees in office.',
    rules: ['PMR 21(3)(g)', 'PMR 24(5)', 'PMR 6(3); PMR 14', 'TR-2026-08', 'TM-2026-06/3'],
    reads: ['delegations', 'bankAccounts[].mandate', 'trusteeBoard.terms (interestsDeclared)', 'payments (use of D1)'],
    notes: 'One page that answers "who may do what with our money". The matrix is computed from the mandate and the declared interests, so it changes when a trustee leaves office or declares an interest. Granting or revoking a delegation needs a trustee resolution, so the buttons put a proposal on the agenda; nothing changes on a click.',
    render() {
      const w = W();
      const terms = w.trusteeBoard.terms;
      const inOffice = terms.filter((t) => t.state === 'IN_OFFICE').map((t) => t.person);
      const adm = w.bankAccounts.find((b) => b.id === 'BA-ADMIN'); const res = w.bankAccounts.find((b) => b.id === 'BA-RESERVE');
      const stale = adm.mandate.signatories.filter((s) => !inOffice.includes(s));
      const d1 = w.payments.filter((p) => p.delegation === 'D1' && p.date >= '2026-06-25');
      const maxD1 = d1.reduce((m, p) => Math.max(m, p.amount), 0);
      const people = inOffice;
      const cell = (ok, note) => `<span class="${ok ? 'pos' : 'neg'}" style="font-weight:700">${ok ? '✓' : '✕'}</span>${note ? `<div class="tiny muted">${note}</div>` : ''}`;
      const matrix = [
        ['Load an admin payment up to R15 000 (D1)', (p) => cell(adm.mandate.loaders.includes(p))],
        ['Release a payment someone else loaded', (p) => cell(adm.mandate.releasers.includes(p))],
        ['Release a Volt Electrical payment', (p) => cell(p !== 'per-anele-dube', p === 'per-anele-dube' ? 'declared interest' : '')],
        ['Order emergency make-safe work up to R5 000 (D2)', (p) => cell(p === 'per-anele-dube', p === 'per-anele-dube' ? 'per incident' : '')],
        ['Send reminders and final notices (D3)', (p) => cell(p === 'per-pieter-vanwyk')],
        ['Pay from the reserve account', () => cell(false, 'only on a resolution + plan item')],
      ];
      return UI.pageHeader({ crumbs: ['Money', { label: 'Payments', go: '#/S28-payments' }, 'Delegations'], kicker: 'S30 · delegations and mandate', title: 'Who may do what with the scheme\'s money',
        subtitle: `Granted in writing by ${UI.ref('TR-2026-08')} on 25 Jun 2026, to the end of the 2027 AGM. The bank mandate was last changed ${UI.date(adm.mandate.lastChanged, 'short')}.`,
        actions: [{ label: 'Propose a delegation…', kind: 'primary', action: 'del:propose' }, { label: 'Record a mandate change…', action: 'del:mandate' }] }) +
        UI.stats([
          { label: 'Delegations in force', value: String(w.delegations.filter((d) => d.state === 'ACTIVE').length), dark: true, sub: 'D1 payments · D2 emergencies · D3 collections' },
          { label: 'D1 cap', value: UI.money(15000, { dp: 0 }), sub: `largest use since 25 Jun: ${UI.money(maxD1)} (${d1.length} payments)` },
          { label: 'Dual authorisation', value: adm.mandate.dualAuthorisation && res.mandate.dualAuthorisation ? 'On, both' : 'OFF', tone: 'green', sub: 'admin and reserve accounts at FNB' },
          { label: 'Signatories not in office', value: String(stale.length), tone: stale.length ? 'red' : 'green', sub: stale.length ? stale.map(UI.name).join(', ') : 'Johan Pretorius removed 29 Jun (TM-2026-06/3)' },
        ]) +
        UI.sectionLabel('Delegations', 'PMR 21(3)(g): written, with a maximum and conditions') +
        `<div class="grid-3">${w.delegations.filter((d) => d.state === 'ACTIVE').map((d) => UI.card({ label: d.id, title: esc(d.power), right: UI.badge(d.state),
          body: `<div class="bignum">${d.maxAmount ? UI.money(d.maxAmount, { dp: 0 }) : 'No spend'}</div><div class="small muted">${d.perIncident ? 'per incident' : d.maxAmount ? 'per payment' : ''}</div>` +
            UI.dl([['Holder', esc(d.holder.startsWith('per-') ? UI.name(d.holder) + ' (' + d.holderRole + ')' : d.holder)], ['Conditions', `<span class="small">${esc(d.conditions)}</span>`], ['Resolution', UI.ref(d.resolution)], ['Term', `${UI.date(d.from, 'short')} to ${esc(d.to)}`]].concat(d.usedOn ? [['Used', d.usedOn.map((u) => `${UI.ref(u.incident)} <span class="small">${esc(u.note)}</span>`).join('')]] : []), { kw: 30 }),
          foot: UI.button({ label: 'Revoke…', size: 'small', kind: 'ghost', action: 'del:revoke', arg: d.id }) })).join('')}</div>` +
        w.delegations.filter((d) => d.state !== 'ACTIVE').map((d) => UI.callout('blue', `<b>${esc(d.id)} lapsed ${UI.date(d.to, 'short')}.</b> ${esc(d.power)} held by ${esc(UI.name(d.holder))}. ${esc(d.note || '')}; superseded by ${UI.ref('TR-2026-08')}.`)).join('') +
        `<div class="grid-2 mt-3"><div>${UI.sectionLabel('Who may do what, today')}` +
        UI.table({ columns: [{ label: '', render: (r) => `<span class="small">${r[0]}</span>` }].concat(people.map((p) => ({ label: UI.firstName(p), render: (r) => r[1](p) }))), rows: matrix }) +
        `<div class="mt-2">${UI.callout('amber', `<b>Declared interest.</b> ${esc(terms.find((t) => t.person === 'per-anele-dube').interestsDeclared[0].interest)} ${UI.rule('PMR 6(3); PMR 14')}`)}</div></div>` +
        `<div>${UI.sectionLabel('Bank mandate')}${[adm, res].map((b) => UI.card({ label: b.fund === 'ADMIN' ? 'Admin account' : 'Reserve account', title: `${esc(b.product)}`, right: UI.badge(b.mandate.dualAuthorisation ? 'Dual authorisation' : 'Single', b.mandate.dualAuthorisation ? 'green' : 'red'),
          body: UI.dl([['Account', `<span class="mono">${esc(b.accountNo)}</span> · branch ${esc(b.branchCode)}`], ['Signatories', b.mandate.signatories.map((s) => esc(UI.name(s))).join(', ')], b.mandate.loaders ? ['Online loaders', b.mandate.loaders.map((s) => esc(UI.firstName(s))).join(', ')] : null, b.mandate.releasers ? ['Online releasers', b.mandate.releasers.map((s) => esc(UI.firstName(s))).join(', ')] : null, b.mandate.debitOrders ? ['Debit orders', b.mandate.debitOrders.map((d) => `${esc(UI.name(d.payee))} ${UI.money(d.amount)} ${esc(d.day)} ${UI.ref(d.resolution)}`).join('<br>')] : null, ['View only', b.viewers.filter((v) => !b.mandate.signatories.includes(v)).map((v) => esc(UI.name(v)) + ' (bookkeeper)').join(', ')], b.mandate.note ? ['Note', `<span class="small">${esc(b.mandate.note)}</span>`] : null, b.mandate.change ? ['Last change', `${esc(b.mandate.change)}`] : null]) })).join('<div class="mt-2"></div>')}</div></div>`;
    },
  });
  Tally.action('del:propose', () => UI.drawer.open({ kicker: 'S30', title: 'Propose a delegation', subtitle: 'A delegation is granted only by a written trustee resolution (PMR 21(3)(g)). This drafts it for the next meeting.',
    fields: [{ name: 'holder', label: 'To', type: 'select', options: [['per-lerato-mokoena', 'Lerato Mokoena'], ['per-pieter-vanwyk', 'Pieter van Wyk'], ['per-anele-dube', 'Anele Dube'], ['ANY', 'Any trustee']] }, { name: 'power', label: 'Power', type: 'text', placeholder: 'e.g. Sign contractor orders for the painting project' }, { name: 'max', label: 'Maximum (R)', type: 'number', value: 5000 }, { name: 'conditions', label: 'Conditions', type: 'textarea', placeholder: 'e.g. Report at the next meeting; never from the reserve account' }],
    submit: 'Put on the agenda of TM-2027-01', onSubmit: (v) => { if (!v.power) { UI.toast('Say what power is delegated.', 'amber'); return false; } UI.toast(`Draft delegation "${esc(v.power)}" (${UI.money(Number(v.max || 0))}) is on the agenda of TM-2027-01, 28 Jan.`); } }));
  Tally.action('del:revoke', (id) => UI.confirm({ title: `Revoke ${id}?`, body: `<p>Revoking also needs a trustee resolution. Tally drafts it for TM-2027-01 and reminds you to change the bank's online-banking roles the same day.</p>`, confirm: 'Draft the resolution', onConfirm: (c) => { c(); UI.toast(`Resolution to revoke ${id} drafted for TM-2027-01.`); } }));
  Tally.action('del:mandate', () => UI.drawer.open({ kicker: 'Bank mandate', title: 'Record a mandate change', subtitle: 'Upload the bank\'s confirmation; Tally checks every signatory is a trustee in office.',
    fields: [{ name: 'account', label: 'Account', type: 'select', options: [['BA-ADMIN', 'Admin 62•• ••• 4418'], ['BA-RESERVE', 'Reserve 62•• ••• 7730']] }, { name: 'change', label: 'Change', type: 'text', placeholder: 'e.g. Add Thandi as releaser' }, { name: 'resolution', label: 'Resolution', type: 'text', placeholder: 'e.g. TM-2027-01/4' }, { name: 'doc', label: 'Bank confirmation', type: 'file' }],
    submit: 'Record', onSubmit: (v) => { if (!v.resolution) { UI.toast('A mandate change needs its resolution.', 'amber'); return false; } UI.toast('Mandate change recorded with the bank confirmation.'); } }));

  /* ---------- S31 Budget ---------- */
  Tally.screen({
    id: 'S31-budget', title: 'Budget',
    journeys: ['J3 The AGM (Jan: draft budgets and run the reserve test)'],
    concepts: ['Budget (DRAFT → TABLED → APPROVED | NOT_APPROVED)', 'BudgetLine (fund, behaviour, timing)', 'levy per section size', 'interim increase (≤10%)', 'fidelity minimum'],
    persona: 'Pieter van Wyk drafts; Lerato Mokoena tables it in the AGM pack.',
    rules: ['PMR 26(1)(e) two itemised budgets', 'PMR 17(6)(j)(iv)', 'PMR 21(3)(b) interim increase 10%', 'PMR 25(1) levy notice in 14 days', 'PMR 25(3) carry-over', 'CSOS Regs reg 15(3)'],
    reads: ['budgets BUD-2027-28-ADMIN-DRAFT, BUD-2026-27-*', 'budgetLines', 'budgetVsActual.ytdToNov', 'reserveTests RT-2027-28-DRAFT', 'fidelityChecks'],
    notes: 'The FY2027/28 draft beside this year\'s budget and the actual to 30 Nov, line by line, with the reason for every change. The 85 m² section goes from R 2 030.00 to R 2 247.88 a month (+10.7%), more than the 10% an interim increase may add, so the trustees will see a back-dated adjustment after the AGM unless they say otherwise. "Change a line" edits the draft in memory and every total follows.',
    render() {
      const w = W();
      const cur = w.budgets.find((b) => b.id === 'BUD-2026-27-ADMIN');
      const dr = w.budgets.find((b) => b.id === 'BUD-2027-28-ADMIN-DRAFT');
      const rt = w.reserveTests.find((r) => r.id === 'RT-2027-28-DRAFT');
      const fid = w.fidelityChecks.find((f) => f.id === 'FID-2027-28-EST');
      const ytd = w.budgetVsActual.ytdToNov;
      const rows = w.budgetLines.filter((b) => b.kind !== 'INCOME').map((b) => { const c = dr.changes.find((x) => x.line === b.id); const a = ytd.find((y) => y.line === b.id) || {}; return { b, draft: c ? c.to : b.annual, why: c ? c.why : 'Unchanged', ytd: a.actualYtd || 0, budgetYtd: a.budgetYtd || 0 }; });
      const exp = rows.reduce((s, r) => s + r.draft, 0);
      const levy = exp - dr.otherIncome;
      const reserve = rt.proposed;
      const perSec = (size) => dr.perSection[size];
      const k85 = perSec('85');
      return UI.pageHeader({ crumbs: ['Money', { label: 'Plan', go: '#/S31-budget' }, 'Budget'], kicker: 'S31 · budget · FY2027/28 draft', title: 'Next year\'s two budgets',
        subtitle: `Drafted by ${esc(UI.name(dr.draftedBy))}, due ${esc(dr.due)}. Tabled at the 2027 AGM with the plan and the reserve test; levies follow from it.`,
        status: `${UI.badge('DRAFT')} ${UI.ref('BUD-2027-28-ADMIN-DRAFT')} ${UI.ref('RT-2027-28-DRAFT')} ${UI.ref('MRRP-2027-DRAFT')}`,
        actions: [{ label: 'Change a line…', kind: 'primary', action: 'bud:line' }, { label: 'Run the reserve test', go: '#/S32-reserve-test/rt-2027-28-draft' }, { label: 'Table in the AGM pack', action: 'bud:table' }] }) +
        UI.stats([
          { label: 'Admin expenditure', value: UI.money(exp, { dp: 0 }), dark: true, sub: `this year ${UI.money(cur.expenditure, { dp: 0 })} · +${((exp / cur.expenditure - 1) * 100).toFixed(1)}%` },
          { label: 'Admin levy needed', value: UI.money(levy, { dp: 0 }), sub: `after bank interest ${UI.money(dr.otherIncome, { dp: 0 })} · ${UI.money(levy / 12)} a month` },
          { label: 'Reserve contribution', value: UI.money(reserve, { dp: 0 }), tone: 'green', sub: `plan needs ${UI.money(rt.required)}; floor ${UI.money(rt.floor, { dp: 0 })} (tier ${rt.tier})` },
          { label: '85 m² section a month', value: UI.money(k85.next), tone: 'amber', sub: `now ${UI.money(k85.now)} · +${((k85.next / k85.now - 1) * 100).toFixed(1)}%` },
        ]) +
        UI.callout('amber', `<b>More than an interim increase can cover.</b> ${esc(dr.increase)} If the trustees resolve the full 10% from 1 March (PMR 21(3)(b)), owners pay R 2 233.00 on an 85 m² section until the AGM and the last R 14.88 a month comes as a back-dated adjustment.`) +
        UI.tabs({ id: 's31', active: 'admin', tabs: [
          { id: 'admin', label: 'Admin budget', count: rows.length, content: UI.table({ dense: true, columns: [
            { label: 'Line', render: (r) => `<b>${esc(r.b.name)}</b><div class="tiny muted mono">${esc(r.b.id)} · ${esc((r.b.behaviour || '').toLowerCase().replace('_', ' '))}${r.b.timing ? ' · ' + esc(r.b.timing.toLowerCase()) : ''}</div>` },
            { label: 'FY2026/27', num: true, render: (r) => UI.money(r.b.annual, { dp: 0 }) },
            { label: 'Actual to 30 Nov', num: true, render: (r) => `${UI.money(r.ytd, { dp: 0 })}<div class="tiny ${r.ytd > r.budgetYtd ? 'neg' : 'muted'}">${r.budgetYtd ? Math.round((r.ytd / r.budgetYtd) * 100) + '% of budget to date' : ''}</div>` },
            { label: 'Draft FY2027/28', num: true, render: (r) => `<b>${UI.money(r.draft, { dp: 0 })}</b>` },
            { label: 'Change', num: true, render: (r) => (r.draft !== r.b.annual ? `<span class="${r.draft > r.b.annual ? 'neg' : 'pos'}">${UI.money(r.draft - r.b.annual, { dp: 0, sign: true })}</span>` : '<span class="muted">—</span>') },
            { label: 'Why', render: (r) => `<span class="small">${esc(r.why)}</span>` },
          ], rows, rowClass: (r) => (r.draft !== r.b.annual ? 'hl' : ''), foot: ['<b>Expenditure</b>', UI.money(cur.expenditure, { dp: 0 }), '', `<b>${UI.money(exp, { dp: 0 })}</b>`, UI.money(exp - cur.expenditure, { dp: 0, sign: true }), `less interest ${UI.money(dr.otherIncome, { dp: 0 })} = levy <b>${UI.money(levy, { dp: 0 })}</b>`] }) },
          { id: 'reserve', label: 'Reserve budget', content: `<div class="grid-2">${UI.card({ label: 'Reserve contribution FY2027/28', title: `<span class="bignum">${UI.money(reserve, { dp: 0 })}</span>`, body: UI.dl([['Reg 2 floor', `${UI.money(rt.floor, { dp: 0 })} <span class="small muted">${esc(rt.floorRule)}</span>`], ['Plan needs (PMR 22(2))', UI.money(rt.required)], ['Proposed', `${UI.money(reserve, { dp: 0 })} = ${UI.money(reserve / 12)} a month`], ['Rounding', `<span class="small">${esc(dr.roundingNote)}</span>`]]), foot: UI.button({ label: 'See the test →', size: 'small', go: '#/S32-reserve-test/rt-2027-28-draft' }) })}
            ${UI.card({ label: 'Planned reserve spend', title: 'None in FY2027/28', body: '<div class="small">No plan item falls due next year. The nearest is the gate and access system (PI-02, FY2028/29 in the draft). Reserve interest stays in the reserve (PMR 24(3)(c)).</div>', foot: UI.button({ label: '10-year plan →', size: 'small', go: '#/S33-plan' }) })}</div>` },
          { id: 'sizes', label: 'Per section', content: UI.table({ columns: [{ label: 'Size', render: (r) => `<b>${r[0]} m²</b> <span class="muted small">PQ ${r[0] === '70' ? '0.0350' : r[0] === '85' ? '0.0425' : '0.0525'} · ${r[0] === '70' ? 8 : r[0] === '85' ? 12 : 4} sections</span>` }, { label: 'Now', num: true, render: (r) => UI.money(r[1].now) }, { label: 'Admin', num: true, render: (r) => UI.money(r[1].admin) }, { label: 'Reserve', num: true, render: (r) => UI.money(r[1].reserve) }, { label: 'CSOS', num: true, render: (r) => UI.money(r[1].csos) }, { label: 'Next year', num: true, render: (r) => `<b class="bignum" style="font-size:20px">${UI.money(r[1].next)}</b>` }, { label: 'A month more', num: true, render: (r) => `<span class="neg">${UI.money(r[1].next - r[1].now, { sign: true })}</span>` }], rows: Object.entries(dr.perSection) }) + '<p class="small muted mt-2">CSOS levy: the lesser of R40 or 2% of the admin levy above R500 (CSOS Regs reg 11(3)(a)).</p>' },
          { id: 'fidelity', label: 'Fidelity minimum', content: UI.callout('red', `<b>Fidelity cover must rise.</b> Reg 15(3): reserves at last year-end ${UI.money(fid.reservesAtLastYearEnd)} + 25% of the operational budget ${UI.money(fid.operationalBudget * 0.25)} = <b>${UI.money(fid.minimum)}</b> against cover of ${UI.money(fid.cover, { dp: 0 })}. ${esc(fid.action)} ${UI.link('S43-insurance', 'Insurance →')}`) },
        ] }) +
        UI.sectionLabel('The levy cycle from here') + UI.timeline([
          { date: '2027-01-28', title: 'Trustees review the draft and the reserve test', text: 'TM-2027-01', future: true },
          { date: '2027-02-26', title: 'Interim increase decision (up to 10%)', text: 'written trustee resolution and notice to owners before 1 March', future: true },
          { date: '2027-02-28', title: 'Year-end; rerun with the actual reserve and contributions', future: true },
          { date: '2027-05-20', title: 'Budgets tabled in the AGM notice', text: 'approval or non-approval with reasons (PMR 17(8)); levies carried over meanwhile (PMR 25(3))', future: true },
          { date: '2027-06-17', title: 'AGM, then the levy notice within 14 days and the adjustment run', future: true },
        ]);
    },
  });
  Tally.action('bud:line', () => {
    const w = W(); const dr = w.budgets.find((b) => b.id === 'BUD-2027-28-ADMIN-DRAFT');
    UI.drawer.open({ kicker: 'BUD-2027-28-ADMIN-DRAFT', title: 'Change a line in the draft', fields: [{ name: 'line', label: 'Line', type: 'select', options: w.budgetLines.filter((b) => b.kind !== 'INCOME').map((b) => [b.id, `${b.name} (now ${UI.money(b.annual, { dp: 0 })})`]) }, { name: 'to', label: 'Draft amount for the year (R)', type: 'number', step: '100' }, { name: 'why', label: 'Why (owners will read this)', type: 'text', placeholder: 'e.g. Broker\'s renewal indication +12%' }],
      submit: 'Update the draft', onSubmit: (v) => { const to = Number(v.to); if (!to) { UI.toast('Enter the amount.', 'amber'); return false; } const c = dr.changes.find((x) => x.line === v.line); const b = w.budgetLines.find((x) => x.id === v.line); if (c) { c.to = to; c.why = v.why || c.why; } else dr.changes.push({ line: v.line, from: b.annual, to, why: v.why || 'Changed by ' + UI.firstName(Tally.personId()) }); UI.toast(`${esc(b.name)}: ${UI.money(to, { dp: 0 })} in the draft. Totals updated.`); Tally.refresh(); } });
  });
  Tally.action('bud:table', () => UI.toast('Both budgets, the reserve test and the per-section effect are queued for the AGM pack (S47). They are tabled once the trustees approve the draft at TM-2027-01.'));
})();

/* ---------- S32 Reserve test (part 4) ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const r2 = (x) => Math.round(x * 100) / 100;
  const planCrumbs = (label) => ['Money', { label: 'Plan', go: '#/S31-budget' }].concat(label ? [label] : []);
  /** Regs reg 2 plus PMR 22(2): returns the arithmetic */
  const runTest = (i) => {
    const ratio = i.A ? i.R / i.A : 0;
    const tier = ratio <= 0.25 ? 'a' : ratio < 1 ? 'b' : 'c';
    const floor = tier === 'a' ? r2(0.15 * i.B) : tier === 'b' ? i.M : 0;
    return { ratio, tier, floor, required: Math.max(floor, i.planSum) };
  };
  window.TallyPP.runTest = runTest;

  Tally.screen({
    id: 'S32-reserve-test', title: 'Reserve test', defaultParam: 'rt-2026-27',
    journeys: ['J3 The AGM (Jan: run the reserve test on the draft budget)'],
    concepts: ['ReserveTest (R, A, B, M, tier, floor, plan sum, required)', 'Reg 2 floor vs PMR 22(2) need: the higher wins', '"25% is a trigger, not a target"'],
    persona: 'Pieter van Wyk runs it; the trustees and owners read the plain-language explanation.',
    rules: ['Regs reg 2(a)–(c)', 'PMR 22(2)', 'PMR 24(3)(a)', 'DRAFTING GAP at exactly 25%'],
    reads: ['reserveTests RT-2026-27, RT-2027-28-DRAFT', 'maintenancePlans (plan sum)', 'budgets'],
    notes: 'Two separate tests most trustees confuse. The <b>floor</b> (Regulation 2) depends on how big the reserve was at last year-end against last year\'s admin contributions: R 96 000 ÷ R 452 000 = 21.2%, below 25%, so at least 15% of this year\'s admin budget = R 72 000. The <b>need</b> is the plan: R 86 400. The higher wins. Next year the ratio is 39.5% (tier b): the floor becomes the R&M budget, R 62 000, but the plan needs R 106 812.01. "Rerun with other figures" recomputes it live.',
    render(ctx) {
      const w = W();
      const t = w.reserveTests.find((x) => x.id === String(ctx.param || '').toUpperCase()) || w.reserveTests[0];
      const i = t.inputs; const res = runTest(i);
      const draft = t.state !== 'PASSED';
      const tierCard = (k, label, rule, val) => `<div class="card card-pad" style="flex:1;${res.tier === k ? 'border:2px solid var(--green-700);background:var(--green-100)' : 'opacity:.6'}"><div class="kicker">Tier (${k}) ${res.tier === k ? '· applies' : ''}</div><div class="h3">${label}</div><div class="small muted">${rule}</div><div class="bignum mt-1" style="font-size:22px">${val}</div></div>`;
      return UI.pageHeader({ crumbs: planCrumbs('Reserve test'), kicker: `S32 · reserve test · ${t.financialYear}`, title: 'Floor against need: how much must go into the reserve',
        subtitle: draft ? 'Draft estimate on the FY2027/28 draft budget; rerun with the actual figures at 28 Feb 2027.' : 'The test behind this year\'s reserve levy of R 7 200.00 a month, approved at the AGM of 18 June 2026.',
        status: `${UI.badge(draft ? 'DRAFT' : 'PASSED', draft ? null : 'green')} ${UI.ref(draft ? 'BUD-2027-28-ADMIN-DRAFT' : 'BUD-2026-27-RESERVE')} ${UI.ref(draft ? 'MRRP-2027-DRAFT' : 'MRRP-2026')}`,
        actions: [{ label: 'Rerun with other figures…', kind: 'primary', action: 'rt:rerun', arg: t.id }, { label: 'Explain to owners', action: 'rt:explain', arg: t.id }] }) +
        `<div class="row mb-2">${UI.seg(w.reserveTests.map((x) => ({ label: `${x.financialYear}${x.state === 'PASSED' ? ' · in force' : ' · draft'}`, go: `#/S32-reserve-test/${x.id.toLowerCase()}`, active: x.id === t.id })))}</div>` +
        UI.stats([
          { label: 'R ÷ A', value: UI.pct(res.ratio), dark: true, size: 'xl', sub: `${UI.money(i.R, { dp: 0 })} reserve at last year-end ÷ ${UI.money(i.A, { dp: 0 })} last year's admin contributions` },
          { label: 'Floor (Reg 2)', value: UI.money(res.floor, { dp: 0 }), sub: esc(t.floorRule) },
          { label: 'Plan needs (PMR 22(2))', value: UI.money(i.planSum), sub: 'Σ (cost − past contribution) ÷ years' },
          { label: 'Required contribution', value: UI.money(res.required), tone: 'green', sub: `${res.required === i.planSum ? 'the plan is higher than the floor' : 'the floor is higher'} · ${UI.money(res.required / 12)} a month` },
        ]) +
        UI.sectionLabel('Which floor applies', 'Regulation 2, by the ratio R ÷ A') +
        `<div class="row top" style="align-items:stretch">${tierCard('a', 'Below 25%', 'at least 15% of this year\'s admin budget B', UI.money(0.15 * i.B, { dp: 0 }))}${tierCard('b', '25% to 100%', 'at least the admin budget for R&M of common property M', UI.money(i.M, { dp: 0 }))}${tierCard('c', '100% or more', 'no minimum', UI.money(0))}</div>` +
        `<div class="grid-2 mt-3"><div>${UI.sectionLabel('The arithmetic')}${UI.card({ body: `<table class="t dense"><tr><td>R · reserve at last year-end</td><td class="num">${UI.money(i.R)}</td></tr><tr><td>A · last year's admin contributions</td><td class="num">${UI.money(i.A)}</td></tr><tr><td>B · this year's budgeted admin contributions</td><td class="num">${UI.money(i.B)}</td></tr><tr><td>M · budgeted admin R&amp;M of common property</td><td class="num">${UI.money(i.M)}</td></tr><tr><td>R ÷ A</td><td class="num mono">${UI.num(i.R)} ÷ ${UI.num(i.A)} = ${(res.ratio * 100).toFixed(2)}%</td></tr><tr><td>Floor</td><td class="num mono">${res.tier === 'a' ? `15% × ${UI.num(i.B)} = ${UI.num(res.floor, 2)}` : res.tier === 'b' ? `M = ${UI.num(i.M, 2)}` : '0.00'}</td></tr><tr><td>Plan sum</td><td class="num mono">${UI.num(i.planSum, 2)}</td></tr><tfoot><tr><td><b>Required = the higher</b></td><td class="num"><b class="bignum" style="font-size:22px">${UI.money(res.required)}</b></td></tr></tfoot></table>` +
          (t.budgeted ? `<div class="small mt-2">Budgeted ${UI.money(t.budgeted)} = ${UI.money(t.budgeted / 12)} a month = 18% of the admin levy.</div>` : `<div class="small mt-2">Proposed ${UI.money(t.proposed)} (${UI.money(t.proposed / 12)} a month), rounded up from the plan sum.</div>`) })}</div>
          <div>${UI.sectionLabel('What it means')}${UI.callout('blue', '<b>25% is a trigger, not a target.</b> Getting the reserve above 25% of admin contributions only changes which floor applies; the plan still decides what the building needs.')}${UI.callout('amber', `<b>Drafting gap.</b> ${esc(t.note)}`)}
          ${UI.card({ label: 'If the transfer is skipped', body: `<div class="small">Mopanie transfers the reserve levy raised every month (TR-2026-08). Skip it for a year and R ÷ A falls back below 25%: the floor returns and the R 420 000 painting in six years arrives unfunded, as a special levy of about R 17 500 per section. Today shows any month the transfer did not happen.</div>` })}</div></div>`;
    },
  });
  Tally.action('rt:rerun', (id) => {
    const t = W().reserveTests.find((x) => x.id === id); const i = t.inputs;
    const out = '<div id="rt-out" class="mt-2"></div>';
    UI.drawer.open({ kicker: id, title: 'Rerun the reserve test', subtitle: 'Change any input; the tier, floor and required contribution follow.', fields: [{ name: 'R', label: 'R · reserve at last year-end', type: 'number', value: i.R }, { name: 'A', label: 'A · last year\'s admin contributions', type: 'number', value: i.A }, { name: 'B', label: 'B · this year\'s admin budget', type: 'number', value: i.B }, { name: 'M', label: 'M · admin R&M of common property', type: 'number', value: i.M }, { name: 'planSum', label: 'Plan sum (PMR 22(2))', type: 'number', value: i.planSum }], after: out, submit: 'Done',
      onOpen: (d, form) => { const calc = () => { const v = UI.formValues(form); const n = {}; ['R', 'A', 'B', 'M', 'planSum'].forEach((k) => { n[k] = Number(v[k] || 0); }); const r = runTest(n); d.querySelector('#rt-out').innerHTML = UI.callout('green', `R ÷ A = <b>${UI.pct(r.ratio)}</b> → tier (${r.tier}); floor ${UI.money(r.floor)}; plan ${UI.money(n.planSum)}; <b>required ${UI.money(r.required)}</b> (${UI.money(r.required / 12)} a month).`); }; form.addEventListener('input', calc); calc(); } });
  });
  Tally.action('rt:explain', (id) => { const t = W().reserveTests.find((x) => x.id === id); const r = runTest(t.inputs); UI.modal.open({ title: 'For the owners, in plain words', body: `<div class="paper" style="padding:28px 34px"><p>The reserve fund pays for the big jobs the building will need: painting, roofs, paving, the gate. The law sets two tests and we must meet the higher one.</p><p><b>The minimum.</b> At the end of last year the reserve held ${UI.money(t.inputs.R, { dp: 0 })}, which is ${UI.pct(r.ratio)} of what owners paid in admin levies. Because that is ${r.tier === 'a' ? 'below' : 'above'} 25%, the minimum is ${UI.money(r.floor, { dp: 0 })} for the year.</p><p><b>What the plan needs.</b> Our 10-year plan needs ${UI.money(t.inputs.planSum)} a year so that each job is paid for when it falls due.</p><p>The plan is the higher figure, so the budget puts ${UI.money(t.budgeted || t.proposed)} into the reserve: ${UI.money((t.budgeted || t.proposed) / 12)} a month across 24 sections, shared by participation quota.</p></div>`, actions: [{ label: 'Close' }, { label: 'Add to the AGM pack', kind: 'primary', onClick: () => UI.toast('Added to the AGM pack (S47) under the budgets.') }] }); });
})();

/* ---------- S33 10-year plan, S34 Plan item (part 5) ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const r2 = (x) => Math.round(x * 100) / 100;
  const planCrumbs = (label) => ['Money', { label: 'Plan', go: '#/S31-budget' }].concat(label ? [label] : []);
  const plan = () => W().maintenancePlans.find((m) => m.id === 'MRRP-2026');
  const draft = () => W().maintenancePlans.find((m) => m.id === 'MRRP-2027-DRAFT');
  const FY = (n) => `FY${2026 + n}/${String(27 + n).padStart(2, '0')}`;
  const ITEM_STATES = ['PLANNED', 'DUE', 'QUOTED', 'APPROVED_FOR_SPEND', 'IN_PROGRESS', 'DONE', 'RENEWED'];

  Tally.screen({
    id: 'S33-plan', title: '10-year plan',
    journeys: ['J3 The AGM (Dec: update the plan; the walk-round on Sat 19 Dec)'],
    concepts: ['MaintenancePlan (MRRP: DRAFT → APPROVED)', 'PlanItem', 'major capital item (PMR 2)', 'past contribution, expected life, annual contribution', 'funded % and shortfall (PMR 26(1)(c)(iv))', 'reserve fully allocated (X6)'],
    persona: 'Anele Dube (maintenance) keeps the plan; Lerato Mokoena walks the property with him; the AGM approves it.',
    rules: ['PMR 22(1)–(4)', 'PMR 2 major capital items', 'PMR 26(1)(c)(iv)', 'PMR 24(5)', 'PMR 29 (improvements excluded)'],
    reads: ['maintenancePlans MRRP-2026, MRRP-2027-DRAFT', 'components', 'reserveTests', 'quotes QT-2026-020-A/B/C'],
    notes: 'Four items, R 599 000, approved at the AGM of 18 June 2026; the reserve (R 172 680.00 at 17 Dec) is fully allocated to them, so each item\'s funded % can be disclosed. The draft for 2027 re-prices painting from the three quotes (R 455 000) and adds the boundary wall (PI-05) after INC-2026-028. Owners see the same chart in the portal and the AGM pack. "Add an item" puts it in the draft; non-maintenance items (a carport) are refused and sent to an improvement (S42).',
    render() {
      const w = W(); const m = plan(); const d = draft();
      const tab = Tally.state.planTab === 'draft' ? 'draft' : 'approved';
      const alloc = m.allocationAt['2026-12-17'];
      const totalCost = m.totals.estimatedCost;
      const funded = alloc.total / totalCost;
      const items = tab === 'draft' ? d.items : m.items;
      const yearsBars = Array.from({ length: 10 }, (_, n) => { const cost = items.filter((it) => it.yearsUntil === n).reduce((s, it) => s + it.estimatedCost, 0); return { label: "'" + String(27 + n + (tab === 'draft' ? 1 : 0)), value: cost, show: cost ? `R${Math.round(cost / 1000)}k` : '', tone: cost > 200000 ? 'now' : '' }; });
      const approvedTable = UI.table({ columns: [
        { label: 'Item', render: (it) => `<div style="min-width:170px"><b>${esc(it.name)}</b> ${UI.badge(it.state)}</div><div class="small">${esc(it.presentCondition)}</div><div class="tiny muted">${esc(it.majorCapitalItem)} · ${UI.plural((it.components || []).length, 'component')}</div>` },
        { label: 'When', render: (it) => `<span class="nowrap">${esc(it.whenNeeded)}</span><div class="tiny muted">${it.yearsUntil} years</div>` },
        { label: 'Cost', num: true, render: (it) => UI.money(it.estimatedCost, { dp: 0 }) },
        { label: 'Annual', num: true, render: (it) => `${UI.money(it.annualContribution, { dp: 0 })}<div class="tiny muted mono">(${UI.num(it.estimatedCost)} − ${UI.num(it.pastContribution)}) ÷ ${it.yearsUntil}</div>` },
        { label: 'Allocated 17 Dec', num: true, render: (it) => UI.money(alloc[it.id]) },
        { label: 'Funded', render: (it) => `<div style="min-width:64px">${UI.meter(alloc[it.id], it.estimatedCost, alloc[it.id] / it.estimatedCost < 0.25 ? 'amber' : '')}<div class="tiny">${UI.pct(alloc[it.id] / it.estimatedCost)}</div></div>` },
      ], rows: m.items, rowGo: (it) => `#/S34-plan-item/${it.id.toLowerCase()}`, foot: ['<b>4 items</b>', '', `<b>${UI.money(totalCost, { dp: 0 })}</b>`, `<b>${UI.money(m.totals.annualContribution, { dp: 0 })}</b>`, `<b>${UI.money(alloc.total)}</b>`, UI.pct(funded)] });
      const draftTable = UI.table({ columns: [
        { label: 'Item', render: (it) => `<b>${esc(it.name)}</b>${it.change ? ` <span class="badge ${it.change === 'New' ? 'blue' : 'amber'}">${esc(it.change)}</span>` : ''}${it.openQuestion ? `<div class="tiny warn-text">${esc(it.openQuestion)}</div>` : ''}` },
        { label: 'Source', render: (it) => `<span class="small">${esc(it.source)}</span>` },
        { label: 'Years', num: true, render: (it) => it.yearsUntil },
        { label: 'Cost', num: true, render: (it) => UI.money(it.estimatedCost, { dp: 0 }) },
        { label: 'Past contribution (est.)', num: true, render: (it) => UI.money(it.pastContributionEst) },
        { label: 'Annual', num: true, render: (it) => `<b>${UI.money(it.annualContribution)}</b>` },
      ], rows: d.items, rowGo: (it) => `#/S34-plan-item/${it.id.toLowerCase()}`, foot: [`<b>${d.items.length} items</b>`, '', '', `<b>${UI.money(d.items.reduce((s, x) => s + x.estimatedCost, 0), { dp: 0 })}</b>`, UI.money(d.totals.pastContributionEst), `<b>${UI.money(d.items.reduce((s, x) => s + x.annualContribution, 0))}</b>`] });
      return UI.pageHeader({ crumbs: planCrumbs('10-year plan'), kicker: 'S33 · maintenance, repair and replacement plan', title: 'What the building will need, and whether the reserve is ready',
        subtitle: `${esc(m.title)}: approved ${UI.date(m.approvedOn, 'long')} (${UI.ref(m.approvedAt)}). The 2027 update is in draft for the AGM; walk-round ${UI.date(d.walkThrough.planned)} with ${d.walkThrough.by.map((x) => esc(UI.firstName(x))).join(' and ')}.`,
        status: `${UI.badge('APPROVED', 'green')} ${UI.ref('MRRP-2026')} ${UI.badge('DRAFT')} ${UI.ref('MRRP-2027-DRAFT')} ${UI.ref('RT-2026-27')}`,
        actions: [{ label: '+ Add an item…', kind: 'primary', action: 'plan:add' }, { label: 'Implementation report', action: 'plan:report' }, { label: 'Table at the AGM', action: 'plan:table' }] }) +
        UI.stats([
          { label: 'Reserve at 17 Dec', value: UI.money(alloc.total, { dp: 0 }), dark: true, sub: 'fully allocated to the plan\'s items (X6)' },
          { label: 'Plan cost, 10 years', value: UI.money(totalCost, { dp: 0 }), sub: `draft update ${UI.money(d.items.reduce((s, x) => s + x.estimatedCost, 0), { dp: 0 })}` },
          { label: 'Funded overall', value: UI.pct(funded), tone: funded < 0.35 ? 'amber' : 'green', sub: UI.meter(alloc.total, totalCost, 'amber') },
          { label: 'Contribution a year', value: UI.money(m.totals.annualContribution, { dp: 0 }), tone: 'green', sub: `draft ${UI.money(d.totals.annualContribution)} · above the Reg 2 floor` },
        ]) +
        `<div class="row mt-2 mb-2">${UI.seg([{ label: 'Approved plan 2026–2036', action: 'plan:tab', arg: 'approved', active: tab === 'approved' }, { label: 'Draft update 2027–2037', action: 'plan:tab', arg: 'draft', active: tab === 'draft' }])}</div>` +
        `${UI.sectionLabel('Items', 'click an item for its condition, quotes and allocation')}${tab === 'draft' ? draftTable : approvedTable}
          <div class="grid-2 mt-3">${UI.card({ label: 'When the money is needed', title: `Cost falling due by year`, body: UI.bars(yearsBars, { height: 140 }) + '<div class="small muted mt-1">The painting and waterproofing is the big one: plan for it now or it arrives as a special levy.</div>' })}
          ${UI.card({ label: 'Funding', title: 'Reserve against each item', body: UI.hbars(m.items.map((it) => ({ label: `<span class="small">${esc(it.id)} ${esc(it.majorCapitalItem)}</span>`, value: alloc[it.id], show: `R${Math.round(alloc[it.id] / 1000)}k of R${Math.round(it.estimatedCost / 1000)}k` }))) })}</div></div>` +
        `<div class="grid-3 mt-3">${UI.card({ label: 'Not in the reserve', title: 'Paid from the admin fund', body: UI.checklist(m.notInReserve.map((x) => ({ done: true, label: esc(x.name), note: `${x.line} ${x.component ? '· ' + x.component : ''}` }))) })}
          ${UI.card({ label: 'Excluded', title: 'Left out, with the reason', body: UI.checklist(m.excluded.map((x) => ({ state: 'fail', label: esc(x.name), note: esc(x.reason) }))) })}
          ${UI.card({ label: 'Considered', title: 'For the 2027 update', body: UI.checklist(d.considered.map((x) => ({ state: 'warn', label: `${esc(x.name)} · ${UI.money(x.cost, { dp: 0 })}`, note: esc(x.decision) }))) })}</div>`;
    },
  });
  Tally.action('plan:tab', (k) => { Tally.state.planTab = k; Tally.refresh(); });
  Tally.action('plan:add', () => UI.drawer.open({ kicker: 'MRRP-2027-DRAFT', title: 'Add an item to the draft plan', subtitle: 'Only maintenance, repair and replacement of common property belongs here. Additions are improvements (PMR 29).',
    fields: [{ name: 'name', label: 'Item', type: 'text', required: true, placeholder: 'e.g. Camera inspection and relining of the block A sewer' }, { name: 'kind', label: 'Major capital item (PMR 2)', type: 'select', options: ['Plumbing and drainage', 'Electrical systems', 'Roofing', 'Painting and waterproofing', 'Paving', 'Security systems', 'Other', 'Not maintenance: something new'] }, { name: 'cost', label: 'Estimated cost (R)', type: 'number' }, { name: 'years', label: 'Years until needed', type: 'number', value: 3 }, { name: 'source', label: 'Source of the cost', type: 'select', options: ['Quote', 'Inspector or engineer', 'Trustee estimate'] }, { name: 'photo', label: 'Photo of the present condition', type: 'file', accept: 'JPG, PNG' }],
    submit: 'Add to the draft', onSubmit: (v) => {
      if (!v.name) { UI.toast('Name the item.', 'amber'); return false; }
      if (/^Not maintenance/.test(v.kind)) { UI.toast('That is an improvement, not a plan item: open it on S42 (PMR 29).', 'amber'); Tally.go('#/S42-improvement/imp-2026-001'); return; }
      const d = draft(); const cost = Number(v.cost || 0); const yrs = Math.max(1, Number(v.years || 1)); const id = 'PI-' + String(d.items.length + 1).padStart(2, '0');
      d.items.push({ id, name: v.name, estimatedCost: cost, pastContributionEst: 0, yearsUntil: yrs, annualContribution: r2(cost / yrs), source: v.source, change: 'New' }); d.totals.annualContribution = r2(d.items.reduce((s, x) => s + x.annualContribution, 0));
      Tally.state.planTab = 'draft'; UI.toast(`${id} added to the draft: ${UI.money(cost / yrs)} a year. The reserve test will rerun on it.`); Tally.refresh(); } }));
  Tally.action('plan:report', () => { const m = plan(); UI.modal.open({ title: 'Implementation report for the 2027 AGM (PMR 22(4))', wide: true, body: UI.table({ columns: [{ label: 'Item', render: (it) => esc(it.name) }, { label: 'Planned this year', render: () => 'Contribution only' }, { label: 'Done', render: (it) => (it.id === 'PI-02' ? 'Gate motor board replaced (admin, WO-2026-011)' : it.id === 'PI-04' ? 'Patch at the gate (admin, WO-2026-004)' : '—') }, { label: 'Deferred / why', render: (it) => (it.id === 'PI-01' ? 'Not due; re-priced from three quotes (WO-2026-020)' : '—') }], rows: m.items }) + `<p class="small muted mt-2">Reserve spend this year: ${UI.money(m.spendThisYear)}. The boundary wall (INC-2026-028) was monitored, not repaired; it joins the plan as PI-05.</p>`, actions: [{ label: 'Close' }, { label: 'Add to the AGM pack', kind: 'primary', onClick: () => UI.toast('Implementation report added to the AGM pack (S47).') }] }); });
  Tally.action('plan:table', () => UI.toast('The draft goes to TM-2027-01 for the trustees, then into the AGM notice for the members to approve (PMR 22(1)).'));

  /* ---------- S34 Plan item ---------- */
  Tally.screen({
    id: 'S34-plan-item', title: 'Plan item', defaultParam: 'pi-01',
    journeys: ['J3 The AGM (re-pricing the painting from three quotes before the plan update)'],
    concepts: ['PlanItem (PLANNED → DUE → QUOTED → APPROVED_FOR_SPEND → IN_PROGRESS → DONE → RENEWED | DEFERRED)', 'Component', 'Quote', 'funded % and shortfall', 'per-section cost of a shortfall'],
    persona: 'Anele Dube updates condition and quotes; the trustees approve spend by resolution.',
    rules: ['PMR 22(2)', 'PMR 24(5) reserve spend only on a resolution', 'PMR 26(1)(c)(iv)', 'PMR 21(3)(a) special levy', 'STSMA s4(e) borrowing'],
    reads: ['maintenancePlans[].items', 'components', 'quotes', 'workOrders WO-2026-020', 'sections (PQ for the per-section cost)'],
    notes: 'PI-01, the painting and waterproofing, is the item that becomes a special levy if nobody plans for it. Three quotes on one scope (WO-2026-020): the cheapest, Highveld Painters at R 432 500, cannot be used because its COIDA letter expired on 30 Nov and the guarantee is short. The lowest compliant quote less the boundary wall becomes the draft cost of R 455 000. Approving spend from the reserve needs a resolution, so the button drafts one.',
    render(ctx) {
      const w = W(); const m = plan(); const d = draft();
      const id = String(ctx.param || 'PI-01').toUpperCase();
      const it = m.items.find((x) => x.id === id); const di = d.items.find((x) => x.id === id);
      const base = it || di;
      if (!base) return UI.empty({ title: 'No such plan item', action: { label: 'Back to the plan', go: '#/S33-plan' } });
      const alloc = m.allocationAt;
      const fp = (m.fundedPercentAt30Nov || {})[id];
      const quotes = w.quotes.filter((q) => id === 'PI-01' && q.workOrder === 'WO-2026-020');
      const comps = (base.components || (it && it.components) || []).map((c) => w.components.find((x) => x.id === c)).filter(Boolean);
      const cost = di ? di.estimatedCost : it.estimatedCost;
      const held = it ? alloc['2026-12-17'][id] : 0;
      const short = Math.max(0, cost - held);
      const st = it ? (it.state || 'PLANNED') : 'PLANNED';
      const perSize = [[70, 0.035, 8], [85, 0.0425, 12], [105, 0.0525, 4]];
      return UI.pageHeader({ crumbs: planCrumbs(`Plan item ${id}`), kicker: `S34 · plan item · ${esc(it ? it.majorCapitalItem : 'new in the draft')}`, title: esc(base.name),
        subtitle: `${it ? `Needed ${esc(it.whenNeeded)} (in ${it.yearsUntil} years). ` : ''}${esc(base.source || '')}`,
        status: `${UI.badge(st)} ${it ? UI.ref('MRRP-2026') : ''} ${di ? UI.ref('MRRP-2027-DRAFT') : ''} ${id === 'PI-01' ? UI.ref('WO-2026-020') : ''}`,
        actions: [{ label: 'Update condition…', kind: 'primary', action: 'pi:condition', arg: id }, { label: 'Approve for spend…', action: 'pi:spend', arg: id }, id === 'PI-01' ? { label: 'Quotes (WO-2026-020)', go: '#/S38-work-order/wo-2026-020' } : null].filter(Boolean) }) +
        `<div class="row mb-2">${UI.seg(d.items.map((x) => ({ label: `${x.id} ${esc(x.name.split(/[,:]/)[0])}`, go: `#/S34-plan-item/${x.id.toLowerCase()}`, active: x.id === id })))}</div>` +
        UI.stats([
          { label: 'Estimated cost', value: UI.money(cost, { dp: 0 }), dark: true, sub: it && di && it.estimatedCost !== di.estimatedCost ? `was ${UI.money(it.estimatedCost, { dp: 0 })} in the approved plan` : 'in today\'s rand' },
          { label: 'Reserve held for it', value: UI.money(held), sub: it ? `at 17 Dec · ${UI.pct(held / cost)} funded` : 'new: nothing allocated yet' },
          { label: 'Shortfall', value: UI.money(short, { dp: 0 }), tone: 'amber', sub: fp ? `AFS disclosure at 30 Nov: ${UI.money(fp.shortfall)} (${UI.pct(fp.funded)})` : '' },
          { label: 'Contribution a year', value: UI.money(di ? di.annualContribution : it.annualContribution), tone: 'green', sub: di ? `(${UI.num(di.estimatedCost)} − ${UI.num(di.pastContributionEst, 2)}) ÷ ${di.yearsUntil}` : '' },
        ]) +
        UI.sectionLabel('Where it stands') + `<div class="row">${ITEM_STATES.map((s) => `${UI.badge(s, s === st ? 'dark' : ITEM_STATES.indexOf(s) < ITEM_STATES.indexOf(st) ? 'green' : 'grey', { plain: s !== st })}`).join('<span class="muted">→</span>')}</div>` +
        `<div class="split mt-3"><div>` +
        (quotes.length ? UI.sectionLabel('Quotes on one scope', 'SCOPE-2026-020') + UI.table({ columns: [
          { label: 'Contractor', render: (q) => `<b>${esc(UI.name(q.contractor))}</b><div class="tiny muted">${UI.date(q.date, 'short')} · valid ${q.validDays} days</div>` },
          { label: 'Amount', num: true, render: (q) => `<b>${UI.money(q.amount, { dp: 0 })}</b>` },
          { label: 'Guarantees', render: (q) => `<span class="small">${esc(q.guarantees)}</span>` },
          { label: 'COIDA', render: (q) => UI.badge(/EXPIRED/.test(q.compliance.coida) ? 'EXPIRED' : 'VALID') },
          { label: 'Usable', render: (q) => (q.flags ? `<span class="small neg">${q.flags.map(esc).join('; ')}</span>` : '<span class="pos">✓</span>') },
        ], rows: quotes, rowClass: (q) => (q.flags ? 'hl-red' : q.id === 'QT-2026-020-A' ? 'hl' : '') }) + UI.callout('blue', `<b>Re-priced.</b> ${esc(di.source)}`) : '') +
        UI.sectionLabel('Condition and components') + UI.card({ body: UI.dl([['Present condition', esc(it ? it.presentCondition : '—')]].concat(comps.map((c) => [c.id, `${esc(c.name)}<div class="small muted">${esc(c.condition || '')}${c.lastDone ? ' · last done ' + esc(c.lastDone) : ''}${c.certificates && c.certificates.length ? ' · ' + c.certificates.map((x) => esc(x.kind) + (x.expires ? ' to ' + UI.date(x.expires, 'short') : '')).join(', ') : ''}</div>`]))) }) +
        UI.sectionLabel('If it falls due short', 'per section, by participation quota') + UI.table({ dense: true, columns: [{ label: 'Option', render: (o) => `<b>${o[0]}</b><div class="tiny muted">${o[1]}</div>` }].concat(perSize.map(([a, pq, n]) => ({ label: `${a} m² (${n})`, num: true, render: (o) => o[2](pq) }))), rows: [
          ['Keep contributing (the plan)', 'spread over the years left', (pq) => `${UI.money(((di ? di.annualContribution : it.annualContribution) * pq) / 12)}/mo`],
          ['Special levy now', 'PMR 21(3)(a): only for a necessary expense that cannot wait', (pq) => UI.money(short * pq, { dp: 0 })],
          ['Borrow', 'special resolution (STSMA s4(e)); interest on top', (pq) => `≈ ${UI.money((short * pq * 1.12) / 36, { dp: 0 })}/mo × 36`],
          ['Defer', 'with a reason in the implementation report', () => '—'],
        ] }) +
        `</div><div class="stack">${it ? UI.card({ label: 'Reserve allocated to it', body: UI.table({ dense: true, columns: [{ label: 'At', render: (r) => UI.date(r[0], 'short') }, { label: 'Allocated', num: true, render: (r) => UI.money(r[1][id]) }], rows: Object.entries(alloc) }) + `<div class="tiny muted mt-1">${esc(alloc['2026-12-17'].method)}</div>` }) : ''}
          ${UI.card({ label: 'Spent against it', body: `<div class="bignum">${UI.money(0)}</div><div class="small muted">No reserve payment this year. Reserve spend needs a trustee resolution and this item, or an urgent-expense resolution (PMR 24(5)).</div>` })}
          ${UI.card({ label: 'Photos', body: UI.dropzone({ id: 'pi-photo', title: 'Drop condition photos', hint: 'from the walk-round on Sat 19 Dec' }) })}</div></div>`;
    },
    mount(el, ctx) { const z = el.querySelector('#pi-photo'); if (z) z.addEventListener('tally:file', (e) => UI.toast(`${esc(e.detail.name)} filed on ${String(ctx.param || 'PI-01').toUpperCase()} with today's date.`)); },
  });
  Tally.action('pi:condition', (id) => { const it = plan().items.find((x) => x.id === id) || draft().items.find((x) => x.id === id);
    UI.drawer.open({ kicker: id, title: 'Update the condition', fields: [{ name: 'cond', label: 'Present condition', type: 'textarea', value: it.presentCondition || '' }, { name: 'when', label: 'Still needed in', type: 'select', options: ['As planned', 'One year earlier', 'One year later'] }, { name: 'photo', label: 'Photos', type: 'file' }], submit: 'Save', onSubmit: (v) => { it.presentCondition = v.cond; if (v.when !== 'As planned' && it.yearsUntil) { it.yearsUntil += v.when === 'One year earlier' ? -1 : 1; } UI.toast(`Condition of ${id} updated${v.when !== 'As planned' ? '; timing changed, the annual contribution follows' : ''}.`); Tally.refresh(); } }); });
  Tally.action('pi:spend', (id) => UI.modal.open({ title: `Approve ${id} for spend?`, body: UI.callout('amber', '<b>Reserve money moves only on a trustee resolution.</b> It must name this plan item, the accepted quote and the amount (PMR 24(5)); then payments load against the item, never under D1.') + `<p class="small">${id === 'PI-01' ? 'PI-01 is not due until FY2032/33: the quotes were for re-pricing, not for an order.' : 'This item is not yet due.'}</p>`, actions: [{ label: 'Cancel' }, { label: 'Draft the resolution for TM-2027-01', kind: 'primary', onClick: () => UI.toast(`Draft resolution for ${id} on the agenda of TM-2027-01.`) }] }));
})();

/* screens/building.js — Building › Maintenance and Building › Insurance:
 * S35 Maintenance, S36 Incident, S37 Who fixes what, S38 Work order, S39 Contractors, S40 Components, S41 Repair demand,
 * S42 Improvement, S43 Insurance, S44 Claim, S45 Claims register.
 * SAMPLE DATA. Reads WORLD.incidents, workOrders, scopes, quotes, contractors, components, repairDemands, improvements,
 * policy, valuations, fidelityChecks, claims, claimsRegister, payments, documents. Every action changes WORLD in memory only.
 *
 * Decisions taken here (headless run, nobody asked):
 * - The "who fixes what" answers are a fixed table of 13 things drawn from course.md §6.1 and components.csv, with Mopanie's own
 *   rule notes; grey areas say "depends on your rules" and name what to check. They are not legal advice and say so.
 * - Routing an incident creates a draft record (CLM-2026-003, WO-2026-024, RD-2026-002 …) and opens it; drafts render with the
 *   same screens and an empty checklist.
 * - A work order can be approved under D1 only if: amount ≤ R15 000, an admin budget line or an approved claim, the contractor's
 *   COIDA letter is valid, and the approving trustee has no declared interest in the contractor. Otherwise it goes to a resolution.
 * - The excess request is a written request with 7 days for proof (PMR 23(2)(b)); Tally never posts it to an owner's account
 *   (PMR 25(5)). A new excess request defaults to the owner of the origin section.
 * - The claims register export builds a real CSV download in the browser.
 * - Default work order (no id in the route) is WO-2026-020, the painting quotes; the geyser journey links WO-2026-018 and 019.
 */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const enc = (s) => encodeURIComponent(String(s).toLowerCase());
  UI.refRoutes.unshift([/^CMP-/, (id) => `#/S40-components/${enc(id)}`]);
  UI.refRoutes.unshift([/^COC-14-/, () => '#/S40-components/cmp-gey-14']);
  UI.refRoutes.unshift([/^ctr-/, (id) => `#/S39-contractors/${enc(id)}`]);
  UI.refRoutes.unshift([/^SCOPE-2026-020|^QT-2026-020-/, () => '#/S38-work-order/wo-2026-020']);
  UI.refRoutes.unshift([/^QT-2026-019-/, () => '#/S38-work-order/wo-2026-019']);
  UI.refRoutes.unshift([/^LB-26-4471$/, () => '#/S44-claim/clm-2026-002']);

  const B = (window.TallyBLD = window.TallyBLD || {});
  B.inc = (id) => W().incidents.find((x) => x.id === String(id || '').toUpperCase());
  B.wo = (id) => W().workOrders.find((x) => x.id === String(id || '').toUpperCase());
  B.clm = (id) => W().claims.find((x) => x.id === String(id || '').toUpperCase());
  B.rd = (id) => W().repairDemands.find((x) => x.id === String(id || '').toUpperCase());
  B.place = (s) => esc(String(s || '—').replace(/SECTION\((\d+)\)/g, 'Section $1').replace(/COMMON_PROPERTY/g, 'Common property').replace(/ROOF_SPACE/, 'Roof space'));
  B.secs = (arr) => (arr || []).map((s) => (/^SEC-/.test(s) ? `section ${UI.secNo(s)}` : 'common property')).join(', ');
  B.party = (r) => { if (!r) return '—'; const p = r.party || ''; return p === 'OWNER' ? `Owner${r.person ? ' (' + esc(UI.ownerName('SEC-' + r.person.slice(-2))) + ')' : ''}` : p === 'BODY_CORPORATE' ? 'Body corporate' : p === 'OCCUPIER' ? 'Occupier' : p === 'UNDETERMINED' ? 'Not yet decided' : esc(p.replace(/_/g, ' ').toLowerCase()); };
  B.nextId = (prefix, list) => { let n = 1; const ids = list.map((x) => x.id); while (ids.includes(`${prefix}${String(n).padStart(3, '0')}`)) n++; return `${prefix}${String(n).padStart(3, '0')}`; };
  B.photoTiles = (n, cap) => `<div class="row" style="gap:8px">${Array.from({ length: Math.min(n, 8) }, (_, i) => `<div title="${esc(cap)} ${i + 1}" style="width:74px;height:56px;border-radius:6px;background:linear-gradient(135deg,#d9d2c2,#bfb6a2);display:flex;align-items:flex-end;justify-content:flex-end;padding:3px;font-size:10px;color:#4b463c">${i + 1}</div>`).join('')}</div>`;

  /* ---------- who fixes what: the table behind S37 and S36 ---------- */
  B.THINGS = [
    { id: 'geyser', label: 'Geyser (hot-water cylinder)', wheres: [['one', 'Serves one section (roof space above it)']], a: { one: { maintain: 'The owner of the section it serves', insure: 'The body corporate, on the building policy', rule: 'PMR 31(1)', route: 'CLAIM', excess: 'The owner pays the excess (PMR 23(2)(b)). Mopanie\'s policy: R 2 000 per geyser event, covering the geyser and all resultant damage in the same claim.', note: 'The owner maintains, repairs and replaces it although the body corporate insures it. A burst is a sudden event: claim through the body corporate, never directly.' } } },
    { id: 'ceiling', label: 'Ceiling damaged by water from above', wheres: [['inside', 'Inside the damaged section']], a: { inside: { maintain: 'The owner of the damaged section (inside the section)', insure: 'The building policy, as resultant damage of an insured event', rule: 'STSMA s13(1)(c)', route: 'CLAIM', excess: 'No second excess when it is part of the same geyser event.', note: 'Claim it with the event that caused it. If the cause is gradual neglect above, the route is a repair demand to the owner above.' } } },
    { id: 'balcony', label: 'Balcony tiles, waterproofing and drain', wheres: [['inside', 'Inside the section on the sectional plan'], ['common', 'Common property (or an exclusive use area)']], grey: true, a: { inside: { maintain: 'The owner of the section', insure: 'Not insured if the leak is gradual', rule: 'STSMA s13(1)(c)', route: 'RD', note: 'Mopanie section 20 (RD-2026-001). If it damages the section below, a written repair demand with a deadline (PMR 31(2)).' }, common: { maintain: 'The body corporate, unless a rule puts an exclusive use area on the owner', insure: 'Body corporate', rule: 'STSMA s3(1)(l); check your EUA rules', route: 'WO', note: 'Depends on your plan and rules: check the sectional plan sheet and any EUA rule.' } } },
    { id: 'shower', label: 'Shower trap, seal or waste pipe', wheres: [['inside', 'Inside a section, serving it only']], a: { inside: { maintain: 'The owner of the section', insure: 'Usually not: a gradual leak is not a sudden event', rule: 'STSMA s13(1)(c)', route: 'RD', note: 'If it damages a neighbour: repair demand with 14 days for the seal and 30 for the ceiling below; the body corporate must step in if it is not done (PMR 31(2)).' } } },
    { id: 'pipe', label: 'Water pipe inside a wall', wheres: [['riser', 'Cold-water riser serving more than one section'], ['own', 'Hot pipe, or a cold pipe serving one section within the median line']], grey: true, a: { riser: { maintain: 'The body corporate', insure: 'Body corporate (burst pipes, Regs reg 3)', rule: 'STSMA s3(1)(r)', route: 'WO', note: 'Pipes serving more than one section are common property services.' }, own: { maintain: 'The owner of the section', insure: 'Body corporate for a sudden burst; owner pays the excess', rule: 'STSMA s13(1)(c); PMR 23(2)(b)', route: 'CLAIM', note: 'Grey: where exactly the pipe runs decides it. Section 24\'s damp patch (INC-2026-036) is one of these until Anele inspects.' } } },
    { id: 'sewer', label: 'Sewer or stormwater drain', wheres: [['shared', 'Serves more than one section'], ['own', 'Inside one section, serving it only']], a: { shared: { maintain: 'The body corporate', insure: 'Not insured: blockages are maintenance', rule: 'STSMA s3(1)(r)', route: 'WO', note: 'Block A, September (WO-2026-013).' }, own: { maintain: 'The owner of the section', insure: 'Not insured', rule: 'STSMA s13(1)(c)', route: 'OWNER', note: 'The owner calls the plumber.' } } },
    { id: 'gutter', label: 'Gutters and downpipes', wheres: [['common', 'On the building']], a: { common: { maintain: 'The body corporate', insure: 'Storm damage insured; cleaning is maintenance', rule: 'STSMA s3(1)(l)', route: 'WO', note: 'Annual clean from the admin fund (BL-RM-GEN); replacement in the plan (PI-03).' } } },
    { id: 'roof', label: 'Roof sheeting and trusses', wheres: [['common', 'Over the blocks']], a: { common: { maintain: 'The body corporate', insure: 'Body corporate (storm, hail)', rule: 'STSMA s3(1)(l)', route: 'CLAIM', note: 'Insurers now ask for proof of roof maintenance: keep the log (S43 renewal pack).' } } },
    { id: 'window', label: 'Window or door in a boundary wall', wheres: [['boundary', 'In the outside wall of a section']], grey: true, a: { boundary: { maintain: 'Shared: costs are usually split; internal latches and glass breakage by the occupier are the owner\'s', insure: 'Glass: the building policy', rule: 'Depends on your rules; GMA practice', route: 'OWNER', note: 'Mopanie has no specific rule: the trustees decide case by case and minute it, the same way each time.' } } },
    { id: 'garage', label: 'Garage door', wheres: [['utility', 'On a utility section an owner owns'], ['common', 'On a common-property garage']], grey: true, a: { utility: { maintain: 'The owner of the utility section', insure: 'Building policy for insured events', rule: 'STSMA s13(1)(c)', route: 'OWNER', note: 'Mopanie has no utility sections: parking bays are common property.' }, common: { maintain: 'The body corporate', insure: 'Body corporate', rule: 'STSMA s3(1)(l)', route: 'WO', note: '' } } },
    { id: 'remote', label: 'Gate remote', wheres: [['own', 'An occupier\'s remote']], a: { own: { maintain: 'The occupier', insure: '—', rule: 'Remotes are the occupier\'s own (CMP-ACCESS)', route: 'OWNER', note: 'New battery, or a new remote from GateWise (R 350). INC-2026-035 was answered this way.' } } },
    { id: 'gate', label: 'Gate motor, intercom, electric fence', wheres: [['common', 'Common property']], a: { common: { maintain: 'The body corporate', insure: 'Body corporate (power surge limit R 50 000, excess R 1 500)', rule: 'STSMA s3(1)(q)', route: 'WO', note: 'Mopanie does not claim below R 5 000 (TM-2026-08/2).' } } },
    { id: 'db', label: 'Distribution board and wiring inside a section', wheres: [['inside', 'Inside the section'], ['supply', 'Supply cable up to the meter']], a: { inside: { maintain: 'The owner of the section', insure: 'Building policy for fire and surge', rule: 'STSMA s13(1)(c)', route: 'OWNER', note: 'A registered electrician issues the CoC.' }, supply: { maintain: 'The body corporate', insure: 'Body corporate', rule: 'STSMA s3(1)(r)', route: 'WO', note: '' } } },
  ];
  B.answer = (thingId, where) => { const t = B.THINGS.find((x) => x.id === thingId) || B.THINGS[0]; const w = t.a[where] ? where : t.wheres[0][0]; return { t, where: w, a: t.a[w] }; };
  B.ROUTE = { CLAIM: ['Claim', 'insured: open a claim (S44)'], WO: ['Work order', 'the body corporate fixes it (S38)'], RD: ['Repair demand', 'the owner fixes it, damaging others (S41)'], OWNER: ['Owner\'s own job', 'tell the owner, with the rule'] };

  /* ---------- quick capture: report an incident ---------- */
  Tally.action('bld:report', () => {
    const w = W();
    UI.drawer.open({ kicker: 'Maintenance · quick capture', title: 'Report an incident', subtitle: 'Water or electrical? Make it safe first: isolator off at the DB, water off at the stopcock, photos before anything is moved.',
      fields: [
        { name: 'title', label: 'What happened', type: 'text', required: true, placeholder: 'e.g. Water dripping through the block B stairwell ceiling' },
        { name: 'origin', label: 'Where it started', type: 'select', options: [['COMMON_PROPERTY', 'Common property']].concat(w.sections.map((s) => [`SECTION(${s.number})`, `Section ${s.number} · ${UI.ownerName(s.id)}`])) },
        { name: 'thing', label: 'What is it', type: 'select', options: B.THINGS.map((t) => [t.id, t.label]).concat([['unknown', 'Not sure yet']]) },
        { name: 'urgency', label: 'Urgency', type: 'radio', options: [['EMERGENCY', 'Emergency: water, electrical, security'], ['URGENT', 'This week'], ['ROUTINE', 'Routine']] },
        { name: 'safe', label: 'Made safe', type: 'checkbox', text: 'Isolator off / water off / area cordoned' },
        { name: 'photos', label: 'Photos (drag them here)', type: 'file', accept: 'JPG, PNG, HEIC' },
        { name: 'by', label: 'Reported by', type: 'select', options: [[Tally.personId(), UI.name(Tally.personId()) + ' (me)']].concat(w.people.filter((p) => p.sections && p.sections.length).map((p) => [p.id, p.name])) },
      ], submit: 'Open the incident',
      onSubmit: (v, close, d) => {
        if (!v.title) { UI.toast('Say what happened.', 'amber'); return false; }
        const n = Math.max(...w.incidents.filter((x) => /^INC-2026-/.test(x.id)).map((x) => Number(x.id.slice(-3)))) + 1;
        const nid = `INC-2026-${String(n).padStart(3, '0')}`;
        const photo = (d.querySelector('[data-dropzone]') || {}).dataset ? d.querySelector('[data-dropzone]').dataset.file : '';
        w.incidents.push({ id: nid, reportedBy: v.by, reportedAt: w.meta.today + 'T20:15', via: 'TRUSTEE', origin: v.origin + (v.thing !== 'unknown' ? ': ' + (B.THINGS.find((t) => t.id === v.thing) || {}).label.toLowerCase() : ''), affected: [], description: v.title, photos: photo ? 1 : 0, madeSafe: v.safe ? 'Made safe on report' : null, cause: 'UNKNOWN', thing: v.thing, responsibility: { party: 'UNDETERMINED' }, insured: 'UNKNOWN', outcomes: [], state: 'REPORTED', urgency: v.urgency, captured: true });
        close(); UI.toast(`${nid} opened${v.urgency === 'EMERGENCY' ? ' as an emergency: Anele may order make-safe work up to R 5 000 under D2' : ''}.`); Tally.go(`#/S36-incident/${nid.toLowerCase()}`);
      } });
  });

  /* ---------- S35 Maintenance ---------- */
  const COLS = [['REPORTED', 'Reported, not routed'], ['ROUTED', 'Routed: work under way'], ['MONITORING', 'Monitoring'], ['CLOSED_PENDING_REPORT', 'Done, report due']];
  Tally.screen({
    id: 'S35-maintenance', title: 'Maintenance',
    journeys: ['J2 The burst geyser (Anele sees INC-2026-031 on Today)', 'J7 A neighbour\'s leak, the Bay Ridge route'],
    concepts: ['Incident (REPORTED → ROUTED → CLOSED_PENDING_REPORT → CLOSED | MONITORING)', 'WorkOrder', 'RepairDemand', 'three routes: work order, claim, repair demand'],
    persona: 'Anele Dube, maintenance trustee (elected 18 Jun 2026). Owners and tenants report through the portal (S73).',
    rules: ['STSMA s3(1)(l), s3(1)(r)', 'STSMA s13(1)(a) access', 'PMR 31(1)–(2)', 'D2 emergency make-safe R5 000'],
    reads: ['incidents', 'workOrders', 'repairDemands', 'tasks TASK-A-*', 'contractors (expiries)'],
    notes: 'What is broken, whose it is and who is fixing it, on one page. Two incidents are open: the block D gutters (Fixit booked Mon 21 Dec) and the damp patch at section 24, which Anele inspects tomorrow at 10:00. "Report an incident" is the quick capture: drag photos in, and the incident opens ready for "who fixes this?".',
    render() {
      const w = W();
      const inc = w.incidents.filter((i) => !i.history);
      const open = inc.filter((i) => i.state !== 'CLOSED');
      const wos = w.workOrders;
      const woOpen = wos.filter((o) => !['CLOSED'].includes(o.state));
      const rds = w.repairDemands;
      const tasks = (w.tasks || []).filter((t) => t.owner === 'per-anele-dube' && t.state !== 'DONE');
      const age = (i) => UI.daysBetween(i.reportedAt.slice(0, 10), w.meta.today);
      const col = ([st, label]) => { const list = inc.filter((i) => i.state === st); return `<div class="card" style="background:var(--paper)"><div class="card-head"><div class="h3"><div class="kicker">${esc(label)}</div>${list.length}</div></div><div class="card-body stack-s">${list.map((i) => `<div class="card card-pad clickable" data-go="#/S36-incident/${enc(i.id)}" style="padding:10px 12px"><div class="row between"><span class="mono tiny">${esc(i.id)}</span><span class="tiny muted">${age(i)} d</span></div><div class="small"><b>${esc(i.description)}</b></div><div class="tiny muted">${B.place(i.origin)}</div><div class="row mt-1" style="gap:4px">${(i.outcomes || []).filter((o) => /^(WO|CLM|RD)-/.test(o)).map((o) => UI.ref(o)).join('')}</div></div>`).join('') || '<div class="small muted">Nothing here.</div>'}</div></div>`; };
      return UI.pageHeader({ crumbs: ['Building', 'Maintenance'], kicker: 'S35 · maintenance', title: 'What is broken, whose is it, who is fixing it',
        subtitle: `${UI.plural(open.length, 'incident')} open, ${UI.plural(woOpen.length, 'work order')} not closed, ${UI.plural(rds.filter((r) => r.state !== 'CLOSED').length, 'repair demand')} to close. Every job from the report to the certificate.`,
        actions: [{ label: '+ Report an incident', kind: 'primary', action: 'bld:report' }, { label: 'Who fixes this?', go: '#/S37-who-fixes' }, { label: 'Contractors', go: '#/S39-contractors' }] }) +
        UI.stats([
          { label: 'Open incidents', value: String(open.length), dark: true, sub: open.map((i) => i.id.slice(-3)).join(', ') },
          { label: 'Oldest open', value: open.length ? `${Math.max(...open.map(age))} days` : '—', sub: open.length ? esc(open.slice().sort((a, b) => age(b) - age(a))[0].description) : '' },
          { label: 'Repair demand, report to fixed', value: `${rds[0].daysReportToFix} days`, tone: 'green', sub: 'Bay Ridge took 37 months' },
          { label: 'Spent on R&M this year', value: UI.money(wos.filter((o) => o.fund === 'ADMIN' && o.paid).reduce((s, o) => s + o.amount, 0), { dp: 0 }), sub: 'admin fund; claim costs are in the claim control' },
        ]) +
        UI.sectionLabel('Incidents by state', 'click a card for the incident') + `<div class="grid-4">${COLS.map(col).join('')}</div>` +
        `<div class="split mt-3"><div>${UI.sectionLabel('Work orders', `${wos.length} this year`)}` +
        UI.table({ dense: true, columns: [
          { label: 'Work order', render: (o) => `<span class="mono small">${esc(o.id)}</span>` },
          { label: 'Job', render: (o) => `<b class="small">${esc(o.title)}</b>${o.incident ? `<div class="tiny muted">${esc(o.incident)}</div>` : ''}` },
          { label: 'Contractor', render: (o) => `<span class="small">${o.contractor ? esc(UI.name(o.contractor).replace(' (fictional)', '')) : o.quotes ? `${o.quotes.length} quotes` : '—'}</span>` },
          { label: 'Basis', render: (o) => `<span class="small">${o.fund === 'CLAIM' ? UI.ref(o.claim) : o.planItem ? UI.ref(o.planItem) : esc(o.line || '')}</span>` },
          { label: 'Amount', num: true, render: (o) => (o.amount ? UI.money(o.amount, { dp: 0 }) : '—') },
          { label: 'State', render: (o) => UI.badge(o.state) },
        ], rows: wos.slice().reverse(), rowGo: (o) => `#/S38-work-order/${enc(o.id)}`, rowClass: (o) => (o.state !== 'CLOSED' ? 'hl' : '') }) +
        `</div><div class="stack">${UI.card({ label: 'Anele\'s list', title: `${tasks.length} things to do`, body: UI.checklist(tasks.map((t) => ({ label: esc(t.title), note: t.due ? 'by ' + UI.date(t.due, 'short') : '' }))) })}
          ${rds.map((r) => UI.card({ label: 'Repair demand', title: `${UI.ref(r.id)} section ${UI.secNo(r.section)} → ${UI.secNo(r.affectedSection)}`, tone: 'green', go: `#/S41-repair-demand/${enc(r.id)}`, body: `<div class="small">${esc(r.next)}</div>` })).join('')}
          ${UI.card({ label: 'Contractor papers', title: 'Expiring', tone: 'amber', body: UI.checklist(w.contractors.filter((c) => (c.coida && c.coida.state !== 'VALID') || (c.publicLiability && c.publicLiability.state !== 'VALID')).map((c) => ({ state: c.coida && c.coida.state === 'EXPIRED' ? 'fail' : 'warn', label: esc(c.name.replace(' (fictional)', '')), note: c.coida && c.coida.state === 'EXPIRED' ? `COIDA expired ${UI.date(c.coida.validTo, 'short')}` : `Public liability expires ${UI.date(c.publicLiability.expires, 'short')}` }))), go: '#/S39-contractors' })}</div></div>`;
    },
  });
})();

/* ---------- S36 Incident (part 2) ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const B = window.TallyBLD;
  const enc = (s) => encodeURIComponent(String(s).toLowerCase());

  Tally.screen({
    id: 'S36-incident', title: 'Incident', defaultParam: 'inc-2026-031',
    journeys: ['J2 The burst geyser (step 1: INC-2026-031, origin 14, affected 9) → S37 → S44 → S38 → S29 → S45', 'J7 A neighbour\'s leak (INC-2026-026 → RD-2026-001)'],
    concepts: ['Incident', 'origin and affected locations', 'made safe', 'cause (sudden event · wear and tear · negligence · unknown)', 'Responsibility (derived, overridable with a reason)', 'insured?', 'route: work order · claim · repair demand'],
    persona: 'Anele Dube triages; Ms Botha reported this one from the portal at 07:05, 25 minutes after the burst.',
    rules: ['PMR 31(1) geyser', 'STSMA s13(1)(c)', 'STSMA s13(1)(a) access', 'PMR 23(2)(b) excess', 'D2 make-safe R5 000'],
    reads: ['incidents[id]', 'claims', 'workOrders', 'repairDemands', 'components CMP-GEY-14', 'policy.excesses'],
    notes: 'Report and triage in one place: where it started, what it damaged, the photos taken before anything moved, the cause, whose it is and whether the policy responds. Then one of three routes. For the geyser all three outcomes are linked; walk on with "Who fixes this?" and then the claim. Try INC-2026-036 (damp at section 24, not yet decided) and record the inspection, or INC-2026-026 (the balcony, routed to a repair demand). Drop photos on the drop zone to add them.',
    render(ctx) {
      const w = W();
      const i = B.inc(ctx.param) || B.inc('INC-2026-031');
      const resp = i.responsibility || { party: 'UNDETERMINED' };
      const thing = i.thing || (/geyser/i.test(i.origin) ? 'geyser' : /balcony/i.test(i.origin) ? 'balcony' : /bathroom|shower/i.test(i.origin) ? 'pipe' : /gutter/i.test(i.origin) ? 'gutter' : /remote/i.test(i.origin) ? 'remote' : /gate/i.test(i.origin) ? 'gate' : /sewer/i.test(i.origin) ? 'sewer' : null);
      const outs = (i.outcomes || []);
      const has = (re) => outs.find((o) => re.test(o));
      const reported = i.reportedAt || ''; const occurred = i.occurredAt || ''; const safeAt = i.madeSafeAt || '';
      const mins = (a, b) => (a && b ? Math.round((new Date(b) - new Date(a)) / 60000) : null);
      const open = w.incidents.filter((x) => !x.history && (x.state !== 'CLOSED' || x.id === i.id)).concat(['INC-2026-031', 'INC-2026-026'].map(B.inc)).filter((x, k, arr) => x && arr.indexOf(x) === k);
      const routeCard = (kind, re, title, text, action) => { const o = has(re); return UI.card({ tone: o ? 'green' : '', label: kind, title: o ? `${UI.ref(o)} ${title}` : title, body: `<div class="small">${text}</div>`, foot: o ? UI.button({ label: 'Open →', size: 'small', go: UI.refHref(o) }) : UI.button({ label: action, size: 'small', kind: 'primary', action: 'inc:route', arg: `${i.id}|${kind}` }) }); };
      const clm = B.clm(has(/^CLM-/));
      const tl = [];
      if (occurred) tl.push({ date: occurred.slice(0, 10), time: UI.time(occurred), title: 'It happened', tone: 'red' });
      if (safeAt) tl.push({ date: safeAt.slice(0, 10), time: UI.time(safeAt), title: 'Made safe', text: esc(i.madeSafe || ''), tone: 'amber' });
      tl.push({ date: reported.slice(0, 10), time: UI.time(reported), by: i.reportedBy, title: `Reported via ${esc(String(i.via || '').toLowerCase())}`, tone: 'blue' });
      if (clm) clm.steps.filter((s) => s.date && s.n > 2).slice(0, 12).forEach((s) => tl.push({ date: s.date, title: esc(s.step), text: esc(s.detail), tone: 'green' }));
      (i.monitoring || []).forEach((m) => tl.push({ date: m.date, title: 'Monitoring', text: esc(m.note) }));
      (i.log || []).forEach((m) => tl.push({ date: m.date, title: esc(m.title), text: esc(m.text), by: m.by, tone: 'blue' }));
      if (i.next) tl.push({ date: '2026-12-18', title: 'Next', text: esc(i.next), future: true });
      tl.sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')));
      return UI.pageHeader({ crumbs: ['Building', { label: 'Maintenance', go: '#/S35-maintenance' }, i.id], kicker: `S36 · incident · reported ${UI.date(reported.slice(0, 10), 'short')} ${UI.time(reported)}`,
        title: esc(i.description), subtitle: `Started in ${B.place(i.origin)}${(i.affected || []).length ? '; affected ' + B.secs(i.affected) : ''}. Reported by ${esc(UI.name(i.reportedBy))}.`,
        status: `${UI.badge(i.state)} ${i.urgency === 'EMERGENCY' ? UI.badge('Emergency', 'red') : ''} ${outs.filter((o) => /^(CLM|WO|RD)-/.test(o)).map((o) => UI.ref(o)).join(' ')}`,
        actions: [{ label: 'Who fixes this?', kind: 'primary', action: 'inc:who', arg: `${i.id}|${thing || ''}` }, i.state === 'REPORTED' && /036/.test(i.id) ? { label: 'Record the inspection…', action: 'inc:inspect', arg: i.id } : null, { label: 'Override responsibility…', action: 'inc:override', arg: i.id }, { label: 'Add a note…', kind: 'ghost', action: 'inc:note', arg: i.id }].filter(Boolean) }) +
        `<div class="row mb-2">${UI.seg(open.map((x) => ({ label: `${x.id.slice(-3)} · ${esc(x.description.split(/[;.]/)[0].slice(0, 26))}`, go: `#/S36-incident/${enc(x.id)}`, active: x.id === i.id })))}</div>` +
        UI.stats([
          { label: 'Made safe after', value: mins(occurred, safeAt) != null ? `${mins(occurred, safeAt)} min` : safeAt ? 'Yes' : i.madeSafe ? 'Yes' : '—', dark: true, sub: i.madeSafe ? esc(i.madeSafe) : 'not a water or electrical emergency' },
          { label: 'Reported after', value: mins(occurred, reported) != null ? `${mins(occurred, reported)} min` : UI.date(reported.slice(0, 10), 'short'), sub: `via ${esc(String(i.via || '').toLowerCase())}` },
          { label: 'Whose is it', value: resp.party === 'OWNER' ? 'Owner' : resp.party === 'BODY_CORPORATE' ? 'Body corp.' : resp.party === 'OCCUPIER' ? 'Occupier' : 'Undecided', size: 'm', tone: resp.party === 'UNDETERMINED' ? 'amber' : '', sub: resp.rule ? esc(resp.rule).slice(0, 90) : 'inspect, then decide' },
          { label: 'Insured', value: i.insured === 'YES' ? 'Yes' : i.insured === 'NO' ? 'No' : 'Unknown', size: 'm', tone: i.insured === 'YES' ? 'green' : i.insured === 'NO' ? '' : 'amber', sub: i.policyAnswer ? esc(i.policyAnswer).slice(0, 100) : esc(i.insuranceDecision || '').slice(0, 100) },
        ]) +
        (resp.party === 'UNDETERMINED' && resp.candidates ? UI.callout('amber', `<b>Not yet decided.</b> Two possibilities: ${resp.candidates.map(esc).join('; or ')}. ${esc(i.next || '')}`) : '') +
        `<div class="split mt-3"><div>` +
        UI.sectionLabel('Triage') + UI.card({ body: UI.dl([
          ['Origin', B.place(i.origin)], ['Affected', B.secs(i.affected) || '—'], ['Cause', esc(String(i.cause || '—').replace(/_/g, ' ').toLowerCase())],
          ['Responsibility', `<b>${B.party(resp)}</b> ${resp.rule ? UI.rule(resp.rule.split(':')[0]) : ''}<div class="small muted">${esc(resp.rule || '')}</div>${resp.resultant ? `<div class="small mt-1">Resultant damage: ${esc(resp.resultant)}</div>` : ''}${resp.decidedBy ? `<div class="small">Decided by ${UI.ref(resp.decidedBy)}</div>` : ''}${resp.overrideReason ? `<div class="small warn-text">Overridden: ${esc(resp.overrideReason)}</div>` : ''}`],
          ['Policy', i.policyAnswer ? esc(i.policyAnswer) : esc(i.insuranceDecision || '—')],
          thing === 'geyser' ? ['Component', `${UI.ref('CMP-GEY-14')} new CoC ${UI.ref('COC-14-2026')} filed 13 Nov; the 2019 CoC was shown to the assessor`] : null,
        ]) }) +
        UI.sectionLabel('Route it', 'one of three, or tell the owner') + `<div class="grid-3">${routeCard('Claim', /^CLM-/, 'Insured: claim through the body corporate', 'Policy check, broker, documents, AOL, excess to the responsible owner.', 'Raise a claim')}${routeCard('Work order', /^WO-/, 'The body corporate fixes it', 'Scope, quotes, compliance, approval within a delegation, sign-off.', 'Open a work order')}${routeCard('Repair demand', /^RD-/, 'The owner fixes it, others are damaged', 'Written demand with the report and a deadline (PMR 31(2)).', 'Draft a repair demand')}</div>` +
        (outs.filter((o) => /^WO-/.test(o)).length > 1 ? `<div class="small muted mt-1">Work orders: ${outs.filter((o) => /^WO-/.test(o)).map((o) => UI.ref(o)).join(' ')}</div>` : '') +
        UI.sectionLabel('Photos', `${i.photos || 0} on file · taken before anything was removed`) + UI.card({ body: (i.photos ? B.photoTiles(i.photos, i.id) : '<div class="small muted">No photos yet.</div>') + `<div class="mt-2">${UI.dropzone({ id: 'inc-photos', title: 'Drop photos here', hint: 'JPG, PNG or HEIC from a phone · stamped with date and who added them' })}</div>` }) +
        `</div><div class="stack">${UI.card({ label: 'What happened, in order', body: UI.timeline(tl) })}
          ${i.note ? UI.callout('blue', esc(i.note)) : ''}${i.answer ? UI.callout('green', esc(i.answer)) : ''}
          ${clm ? UI.card({ label: 'The claim', title: `${UI.ref(clm.id)} ${UI.badge(clm.state)}`, go: `#/S44-claim/${enc(clm.id)}`, body: UI.dl([['Gross', UI.money(clm.gross)], ['Excess', `${UI.money(clm.excess)} · Ms Botha`], ['Control account', `<b class="pos">${UI.money(clm.controlAccount.balance)}</b>`]]) }) : ''}</div></div>`;
    },
    mount(el, ctx) {
      const z = el.querySelector('#inc-photos');
      if (z) z.addEventListener('tally:file', () => { const i = B.inc(ctx.param) || B.inc('INC-2026-031'); i.photos = (i.photos || 0) + 1; UI.toast(`Photo added to ${i.id}, stamped ${UI.date(W().meta.today, 'short')} by ${esc(UI.firstName(Tally.personId()))}.`); setTimeout(() => Tally.refresh(), 400); });
    },
  });

  Tally.action('inc:who', (arg) => { const [id, thing] = arg.split('|'); Tally.state.wfIncident = id; Tally.go(`#/S37-who-fixes/${thing || 'pipe'}`); });
  Tally.action('inc:note', (id) => { const i = B.inc(id); UI.drawer.open({ kicker: id, title: 'Add a note', fields: [{ name: 'text', label: 'What happened', type: 'textarea', placeholder: 'e.g. Called Mrs Khoza; access confirmed for 10:00' }], submit: 'Add', onSubmit: (v) => { if (!v.text) return false; (i.log = i.log || []).push({ date: W().meta.today, title: 'Note', text: v.text, by: Tally.personId() }); UI.toast('Note added.'); Tally.refresh(); } }); });
  Tally.action('inc:override', (id) => { const i = B.inc(id); UI.drawer.open({ kicker: id, title: 'Override the responsibility', subtitle: 'Tally derives it from the component and the rules. An override needs a reason, and the trustees should confirm it by resolution.',
    fields: [{ name: 'party', label: 'Whose it is', type: 'select', options: [['OWNER', 'The owner'], ['BODY_CORPORATE', 'The body corporate'], ['SHARED', 'Shared'], ['OCCUPIER', 'The occupier']], value: (i.responsibility || {}).party }, { name: 'why', label: 'Reason', type: 'textarea', placeholder: 'e.g. Plumber\'s report shows the leak is in the riser, not the shower' }], submit: 'Override',
    onSubmit: (v) => { if (!v.why) { UI.toast('Give the reason: it will be read at CSOS if disputed.', 'amber'); return false; } i.responsibility = Object.assign({}, i.responsibility, { party: v.party, overrideReason: v.why, rule: (i.responsibility || {}).rule || 'Trustees\' decision' }); UI.toast('Responsibility changed, with the reason. Put it to the trustees at TM-2027-01.'); Tally.refresh(); } }); });
  Tally.action('inc:inspect', (id) => { const i = B.inc(id); UI.drawer.open({ kicker: id, title: 'Record the inspection', subtitle: 'Section 24, Fri 18 Dec 10:00, access agreed with Mrs Khoza (STSMA s13(1)(a)).',
    fields: [{ name: 'finding', label: 'What it is', type: 'radio', options: [['SHOWER', 'The shower seal or trap inside the section (owner)'], ['RISER', 'The cold-water riser in the wall (body corporate)'], ['UNKNOWN', 'Still unclear: call a leak-detection firm']] }, { name: 'notes', label: 'Notes', type: 'textarea' }, { name: 'photo', label: 'Photos', type: 'file' }], submit: 'Save the finding',
    onSubmit: (v) => { const f = v.finding; i.log = i.log || []; i.log.push({ date: W().meta.today, title: 'Inspection', text: v.notes || f, by: Tally.personId() });
      if (f === 'SHOWER') { i.responsibility = { party: 'OWNER', person: 'own-24', rule: 'STSMA s13(1)(c): shower seal inside section 24' }; i.insured = 'NO'; i.thing = 'shower'; UI.toast('The owner\'s: Tally suggests a written request to the Khoza Trust, or a repair demand if it damages others.'); }
      else if (f === 'RISER') { i.responsibility = { party: 'BODY_CORPORATE', rule: 'STSMA s3(1)(r): riser serves more than one section' }; i.insured = 'YES'; i.thing = 'pipe'; UI.toast('The body corporate\'s: open a work order; a burst pipe may be claimable (excess R 2 500).'); }
      else UI.toast('Logged. A leak-detection report decides it.', 'amber');
      Tally.refresh(); } }); });
  /** route an incident: creates the draft record and opens it */
  Tally.action('inc:route', (arg) => {
    const [id, kind] = arg.split('|'); const w = W(); const i = B.inc(id);
    const sec = (/SECTION\((\d+)\)/.exec(i.origin) || [])[1];
    if (kind === 'Claim') {
      const n = w.claims.filter((c) => /^CLM-2026-/.test(c.id)).length + 1; const cid = `CLM-2026-${String(n).padStart(3, '0')}`;
      w.claims.push({ id: cid, incident: i.id, policy: 'POL-2026-27', sectionsAffected: (i.affected || []).map((s) => ({ section: s, role: 'AFFECTED' })), peril: i.description, lodgedOn: null, state: 'NOTIFIED', stateHistory: [{ state: 'NOTIFIED', at: w.meta.today }], gross: null, excess: null, steps: [], documents: [], controlAccount: { entries: [], balance: 0 }, draft: true, originSection: sec ? `SEC-${String(sec).padStart(2, '0')}` : null });
      i.outcomes.push(cid); i.state = 'ROUTED'; w.claimsRegister.push({ claim: cid, date: w.meta.today, sections: i.affected || [], peril: i.description, gross: null, excess: null, excessPayer: '—', outcome: 'Open', state: 'NOTIFIED' });
      UI.toast(`${cid} opened from ${i.id}. Lodge it with the broker next.`); Tally.go(`#/S44-claim/${enc(cid)}`);
    } else if (kind === 'Work order') {
      const n = Math.max(...w.workOrders.map((o) => Number(o.id.slice(-3)))) + 1; const wid = `WO-2026-${String(n).padStart(3, '0')}`;
      w.workOrders.push({ id: wid, title: i.description, incident: i.id, state: 'DRAFT', fund: 'ADMIN', line: 'BL-RM-GEN', quotes: [], owner: Tally.personId(), draft: true });
      i.outcomes.push(wid); i.state = 'ROUTED'; UI.toast(`${wid} drafted. Write the scope and add a quote.`); Tally.go(`#/S38-work-order/${enc(wid)}`);
    } else {
      const rid = `RD-2026-${String(w.repairDemands.length + 1).padStart(3, '0')}`; const s = sec ? `SEC-${String(sec).padStart(2, '0')}` : null;
      w.repairDemands.push({ id: rid, incident: i.id, section: s, owner: s ? 'own-' + s.slice(-2) : null, person: s ? (UI.ownership(s) || { owners: [] }).owners[0] : null, affectedSection: (i.affected || []).find((x) => x !== s) || null, state: 'DRAFT', rule: 'PMR 31(2); STSMA s13(1)(c)', evidence: [], timeline: [{ date: w.meta.today, text: `Drafted from ${i.id}` }], demand: null, draft: true });
      i.outcomes.push(rid); i.state = 'ROUTED'; UI.toast(`${rid} drafted. Attach the report naming the cause before it is sent.`); Tally.go(`#/S41-repair-demand/${enc(rid)}`);
    }
  });
})();

/* ---------- S37 Who fixes what (part 3) ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const B = window.TallyBLD;
  const enc = (s) => encodeURIComponent(String(s).toLowerCase());

  Tally.screen({
    id: 'S37-who-fixes', title: 'Who fixes what', defaultParam: 'geyser',
    journeys: ['J2 The burst geyser (step 2: the geyser is section 14\'s to maintain and the body corporate\'s to insure; one R2 000 excess per event)', 'J7 A neighbour\'s leak (the shower trap is the upstairs owner\'s, s13(1)(c))'],
    concepts: ['Responsibility (maintain · insure · rule)', 'Component', 'grey area: "depends on your rules"', 'median line'],
    persona: 'Anele Dube, and any owner who asks "is that mine or yours?" (the answer can be sent with the rule).',
    rules: ['STSMA s3(1)(l), (q), (r)', 'STSMA s13(1)(c)', 'PMR 31(1)–(2)', 'PMR 23(2)(b)'],
    reads: ['components (responsibility)', 'policy.excesses', 'incidents (answered questions)', 'the who-fixes table (course.md §6.1, components.csv)'],
    notes: 'Pick a thing and where it is; Tally answers who must maintain it, who insures it and which rule says so, from the PMR and Mopanie\'s own notes, with the grey areas marked. Opened from an incident, "Use this answer" writes it onto the incident and offers the next step: for the geyser, the claim (S44). "Send to an owner" emails or WhatsApps the answer with the rule, so the argument ends with the law, not the trustee\'s opinion.',
    render(ctx) {
      const w = W();
      const thingId = String(ctx.param || 'geyser').toLowerCase();
      const { t, where, a } = B.answer(thingId, Tally.state.wfWhere);
      const inc = Tally.state.wfIncident ? B.inc(Tally.state.wfIncident) : null;
      const ex = t.id === 'geyser' ? w.policy.excesses[0] : null;
      const answered = w.incidents.filter((i) => i.answer || (i.responsibility && i.responsibility.rule && !i.history)).slice(-5).reverse();
      return UI.pageHeader({ crumbs: ['Building', { label: 'Maintenance', go: '#/S35-maintenance' }, 'Who fixes what'], kicker: 'S37 · who fixes what', title: 'Whose is it to fix, and whose to insure?',
        subtitle: 'The Prescribed Management Rules and Mopanie\'s own notes, as an answer you can send. Not legal advice: grey areas say what to check.',
        actions: [{ label: 'Send this answer to an owner…', kind: 'primary', action: 'wf:send', arg: `${t.id}|${where}` }, inc ? { label: `Use this answer on ${inc.id}`, action: 'wf:apply', arg: `${t.id}|${where}` } : null].filter(Boolean) }) +
        (inc ? UI.callout('blue', `<b>Opened from ${UI.ref(inc.id)}.</b> ${esc(inc.description)} <a href="#/S36-incident/${enc(inc.id)}">Back to the incident</a>`) : '') +
        UI.card({ body: `<div class="grid-2"><label class="field"><span class="lab">The thing</span><select data-wf="thing">${B.THINGS.map((x) => `<option value="${x.id}" ${x.id === t.id ? 'selected' : ''}>${esc(x.label)}</option>`).join('')}</select></label>
          <label class="field"><span class="lab">Where it is</span><select data-wf="where">${t.wheres.map(([k, l]) => `<option value="${k}" ${k === where ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></label></div>` }) +
        `<div class="grid-3 mt-3">${[['Who maintains, repairs, replaces', a.maintain, 'dark', ''], ['Who insures it', a.insure, '', ''], ['The rule', a.rule, t.grey ? 'tone-amber' : 'tone-green', t.grey ? 'grey area: depends on your plan and rules' : 'settled by the rule']].map(([l, v, c, sub]) => `<div class="stat ${c}"><div class="label">${esc(l)}</div><div style="font-family:var(--font-display);font-size:21px;line-height:1.25;margin-top:6px;font-weight:600;${c === 'tone-amber' ? 'color:var(--amber-700)' : c === 'tone-green' ? 'color:var(--green-700)' : ''}">${esc(v)}</div>${sub ? `<div class="sub">${sub}</div>` : ''}</div>`).join('')}</div>` +
        `<div class="split mt-3"><div>${UI.sectionLabel('The answer, as it would be sent')}<div class="paper" style="padding:26px 32px;font-size:14.5px"><div class="sample-stamp">SAMPLE</div>
          <p><b>${esc(t.label)}</b>, ${esc((t.wheres.find((x) => x[0] === where) || [])[1] || '').toLowerCase()}.</p>
          <p><b>Maintains it:</b> ${esc(a.maintain)}.<br><b>Insures it:</b> ${esc(a.insure)}.<br><b>Rule:</b> ${esc(a.rule)}.</p>
          ${a.excess ? `<p><b>The excess:</b> ${esc(a.excess)}</p>` : ''}<p>${esc(a.note || '')}</p>
          ${t.grey ? '<p><i>This depends on your sectional plan and your scheme\'s rules. Check the plan sheet for the section boundary and any rule on exclusive use areas; where the rules are silent, the trustees decide by resolution and apply it the same way each time.</i></p>' : ''}
          <p style="font-family:var(--font-sans);font-size:12px;color:var(--muted)">The trustees, Mopanie Gardens · from Tally</p></div></div>
          <div class="stack">${UI.card({ label: 'What to do next', title: esc(B.ROUTE[a.route][0]), tone: a.route === 'CLAIM' ? 'blue' : a.route === 'RD' ? 'amber' : '', body: `<div class="small">${esc(B.ROUTE[a.route][1])}</div>` + (ex ? `<div class="small mt-2">Policy ${UI.ref('POL-2026-27')}: <b>${UI.money(ex.amount, { dp: 0 })} per ${ex.per.toLowerCase()}</b>. ${esc(ex.note)}. Geyser cover: ${esc(w.policy.geyserCover.condition)}.</div>` : ''),
            foot: a.route === 'CLAIM' ? (t.id === 'geyser' ? UI.button({ label: 'Next: the claim CLM-2026-002 →', kind: 'primary', size: 'small', go: '#/S44-claim/clm-2026-002' }) : inc ? UI.button({ label: 'Raise a claim', kind: 'primary', size: 'small', action: 'inc:route', arg: `${inc.id}|Claim` }) : '') : a.route === 'RD' ? UI.button({ label: 'See the repair demand route →', size: 'small', go: '#/S41-repair-demand/rd-2026-001' }) : a.route === 'WO' && inc ? UI.button({ label: 'Open a work order', kind: 'primary', size: 'small', action: 'inc:route', arg: `${inc.id}|Work order` }) : '' })}
            ${t.id === 'geyser' ? UI.card({ label: 'At Mopanie', title: '24 geysers', body: `<div class="small">24 geysers, one per section, each the owner's to maintain. Section 14's burst on 12 Nov (${UI.ref('INC-2026-031')}); its new CoC is on ${UI.ref('CMP-GEY-14')}. Four geysers have no CoC on file (${UI.link('S40-components', 'Components')}).</div>` }) : ''}
            ${UI.card({ label: 'Recently answered', title: 'Questions already settled', body: UI.checklist(answered.map((i) => ({ done: true, label: `${UI.ref(i.id)} ${esc(i.description.slice(0, 60))}`, note: `${B.party(i.responsibility)} · ${esc((i.responsibility.rule || '').split(':')[0])}` }))) })}</div></div>` +
        UI.sectionLabel('The whole table', `${B.THINGS.length} things · amber = grey area`) +
        UI.table({ dense: true, columns: [{ label: 'Thing', render: (r) => `<a href="#/S37-who-fixes/${r.t.id}">${esc(r.t.label)}</a><div class="tiny muted">${esc(r.w[1])}</div>` }, { label: 'Maintains', render: (r) => `<span class="small">${esc(r.a.maintain)}</span>` }, { label: 'Insures', render: (r) => `<span class="small">${esc(r.a.insure)}</span>` }, { label: 'Rule', render: (r) => `<span class="mono tiny">${esc(r.a.rule)}</span>` }, { label: 'Route', render: (r) => UI.badge(B.ROUTE[r.a.route][0], r.a.route === 'CLAIM' ? 'blue' : r.a.route === 'RD' ? 'amber' : 'grey') }],
          rows: B.THINGS.flatMap((x) => x.wheres.map((wh) => ({ t: x, w: wh, a: x.a[wh[0]] }))), rowClass: (r) => (r.t.id === t.id && r.w[0] === where ? 'hl' : r.t.grey ? '' : '') });
    },
    mount(el) {
      const th = el.querySelector('[data-wf="thing"]'); const wh = el.querySelector('[data-wf="where"]');
      if (th) th.addEventListener('change', () => { Tally.state.wfWhere = null; Tally.go(`#/S37-who-fixes/${th.value}`); });
      if (wh) wh.addEventListener('change', () => { Tally.state.wfWhere = wh.value; Tally.refresh(); });
    },
  });
  Tally.action('wf:apply', (arg) => {
    const [tid, where] = arg.split('|'); const { t, a } = B.answer(tid, where); const i = B.inc(Tally.state.wfIncident);
    if (!i) return;
    if (!i.responsibility || i.responsibility.party === 'UNDETERMINED' || i.captured) { i.responsibility = { party: /^The owner/.test(a.maintain) ? 'OWNER' : /body corporate/i.test(a.maintain) ? 'BODY_CORPORATE' : /occupier/i.test(a.maintain) ? 'OCCUPIER' : 'SHARED', rule: `${a.rule}: ${t.label.toLowerCase()}` }; i.thing = tid; }
    (i.log = i.log || []).push({ date: W().meta.today, title: 'Who fixes what', text: `${a.maintain}; insured: ${a.insure} (${a.rule})`, by: Tally.personId() });
    UI.toast(`Answer recorded on ${i.id}: ${esc(B.ROUTE[a.route][0])} next.`); Tally.go(`#/S36-incident/${enc(i.id)}`);
  });
  Tally.action('wf:send', (arg) => {
    const [tid, where] = arg.split('|'); const { t, a } = B.answer(tid, where); const w = W();
    const def = Tally.state.wfIncident && B.inc(Tally.state.wfIncident) ? B.inc(Tally.state.wfIncident).reportedBy : 'per-riana-botha';
    UI.drawer.open({ kicker: 'Who fixes what', title: 'Send the answer to an owner', subtitle: 'In writing, with the rule, to the owner\'s service address (PMR 4(5)).',
      fields: [{ name: 'to', label: 'To', type: 'select', value: def, options: w.people.filter((p) => p.sections && p.sections.length && !p.org).map((p) => [p.id, `${p.name} · section ${UI.secNo(p.sections[0])}`]) }, { name: 'how', label: 'How', type: 'radio', options: [['EMAIL', 'Email'], ['WHATSAPP', 'WhatsApp']] }, { name: 'text', label: 'Message', type: 'textarea', value: `${t.label}: ${a.maintain} maintains it; ${a.insure.toLowerCase()} insures it (${a.rule}). ${a.excess || ''}` }],
      submit: 'Send', onSubmit: (v) => { w.messages.push({ id: `MSG-WF-${Date.now()}`, at: w.meta.today + 'T20:30', channel: v.how, from: Tally.personId(), to: v.to, text: v.text, captured: true }); UI.toast(`Sent to ${esc(UI.name(v.to))} by ${v.how === 'EMAIL' ? 'email' : 'WhatsApp'}; kept on the record.`); } });
  });
})();

/* ---------- S38 Work order (part 4) ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const B = window.TallyBLD;
  const enc = (s) => encodeURIComponent(String(s).toLowerCase());
  const ctr = (id) => (W().contractors || []).find((c) => c.id === id);
  B.quotesOf = (o) => (o.quotes || []).map((q, k) => (typeof q === 'string' ? W().quotes.find((x) => x.id === q) : Object.assign({ id: q.id || `${o.id}-Q${k + 1}` }, q))).filter(Boolean);
  B.compliance = (cid) => { const c = ctr(cid); if (!c) return { ok: true, text: 'not a registered contractor record' }; const coida = c.coida ? c.coida.state : 'NONE'; return { ok: coida === 'VALID', coida, pl: c.publicLiability ? c.publicLiability.state : 'NONE', bank: c.bank && c.bank.verified, related: c.relatedParty }; };
  const SEG = ['WO-2026-018', 'WO-2026-019', 'WO-2026-020', 'WO-2026-021', 'WO-2026-023'];

  Tally.screen({
    id: 'S38-work-order', title: 'Work order', defaultParam: 'wo-2026-020',
    journeys: ['J2 The burst geyser (step 4: WO-2026-018 geyser R 11 800 and WO-2026-019 ceiling R 6 400, both against the claim) → payment S29', 'J3 The AGM (WO-2026-020: three painting quotes to re-price PI-01)'],
    concepts: ['WorkOrder (12 steps: report → scope → quotes → compliance → approval → order → work → sign-off → certificates → invoice → paid → component updated)', 'Scope', 'Quote', 'contractor compliance (COIDA, public liability)', 'approval within a delegation'],
    persona: 'Anele Dube runs the job; a second trustee releases the payment; the owner below signs off resultant damage.',
    rules: ['TR-2026-08 (D1 R15 000; D2 make-safe R5 000)', 'COIDA s89: the client can be deemed the employer', 'OHS Act s37(2) agreement', 'PMR 6(3) declared interest'],
    reads: ['workOrders[id]', 'scopes', 'quotes', 'contractors', 'payments (wo)', 'components (certificates)'],
    notes: 'One job from report to payment. WO-2026-020 compares three quotes on one written scope: Highveld Painters is cheapest (R 432 500) but its COIDA letter expired on 30 Nov and its guarantee is shorter than the scope asks, so Tally will not let it be accepted. "Add a quote" takes the PDF by drag and drop. "Approve within delegation" checks the D1 cap, the basis, the contractor\'s papers and any declared interest before it lets you approve. The geyser\'s two work orders link to their payments.',
    render(ctx) {
      const w = W();
      const o = B.wo(ctx.param) || B.wo('WO-2026-020');
      const qs = B.quotesOf(o);
      const scope = o.scope && /^SCOPE-/.test(o.scope) ? w.scopes.find((s) => s.id === o.scope) : null;
      const pays = w.payments.filter((p) => p.wo === o.id || p.id === o.payment);
      const c = o.contractor ? ctr(o.contractor) : null;
      const comp = o.contractor ? B.compliance(o.contractor) : null;
      const inc = o.incident ? B.inc(o.incident) : null;
      const paid = pays.some((p) => p.state === 'CLEARED') || !!o.paid;
      const steps = [
        { label: 'Reported', done: true, note: inc ? `${UI.ref(inc.id)} ${esc(inc.description.slice(0, 70))}` : esc(o.purpose || 'Planned work') },
        { label: 'Scope written', done: !!o.scope, note: scope ? `${UI.ref(scope.id)} by ${esc(UI.name(scope.writtenBy))}, ${UI.date(scope.issuedOn, 'short')}` : esc(o.scope || 'Write what is to be done before asking for prices') },
        { label: 'Quotes on the same scope', done: qs.length > 0 || !!o.contractor, note: qs.length ? `${qs.length} quote${qs.length > 1 ? 's' : ''}${qs.length < 3 && o.amount > 5000 ? ' · three is practice, not law' : ''}` : o.contractorNote ? esc(o.contractorNote) : o.contractor ? 'Single supplier on contract or call-out' : 'None yet' },
        { label: 'Contractor compliance', state: comp ? (comp.ok ? 'done' : 'fail') : '', note: comp ? `COIDA ${comp.coida.toLowerCase()} · liability ${String(comp.pl).toLowerCase()} · bank ${comp.bank ? 'verified' : 'not verified'}${comp.related ? ' · declared interest: ' + esc(UI.name(comp.related.trustee)) : ''}` : 'Checked when a contractor is chosen' },
        { label: 'Approved', done: !!o.approval, note: o.approval ? esc(o.approval) : o.state === 'QUOTED' ? 'Not an order: quotes to re-price the plan' : 'Within D1 (≤ R15 000) or by resolution' },
        { label: 'Written order', done: !!o.ordered, note: o.ordered ? UI.date(o.ordered) : '' },
        { label: 'Work done', done: !!o.completed, note: o.completed ? UI.date(o.completed) : o.booked ? `Booked ${UI.date(o.booked)}` : '' },
        { label: 'Signed off with photos', done: !!o.signOff, note: o.signOff ? `${esc(UI.name(o.signOff.by))} ${UI.date(o.signOff.on, 'short')}${o.signOff.via ? ' in the ' + esc(o.signOff.via.toLowerCase()) : ''}${o.signOff.photos ? ` · ${o.signOff.photos} photos` : ''}` : '' },
        { label: 'Certificates filed', done: !!(o.certificatesFiled && o.certificatesFiled.length), state: o.certificatesFiled ? 'done' : '', note: o.certificatesFiled ? o.certificatesFiled.map(esc).join(', ') : 'none needed or not yet' },
        { label: 'Invoice', done: !!o.invoice, note: o.invoice ? `Invoice ${esc(o.invoice)}` : '' },
        { label: 'Paid', done: paid, note: pays.length ? pays.map((p) => `${UI.ref(p.id)} ${UI.badge(p.state)}`).join(' ') : o.paid ? UI.date(o.paid) : '' },
        { label: 'Component next-due updated', done: o.state === 'CLOSED', note: o.id === 'WO-2026-018' ? `${UI.ref('CMP-GEY-14')} installed 13 Nov 2026` : '' },
      ];
      const lowest = qs.filter((q) => !(q.flags && q.flags.length) && B.compliance(q.contractor).ok).sort((a, b) => a.amount - b.amount)[0];
      return UI.pageHeader({ crumbs: ['Building', { label: 'Maintenance', go: '#/S35-maintenance' }, o.id], kicker: `S38 · work order · ${o.fund === 'CLAIM' ? 'against a claim' : o.planItem ? 'for the plan' : 'admin fund'}`,
        title: esc(o.title), subtitle: `${c ? esc(c.name.replace(' (fictional)', '')) + ' · ' : ''}${o.amount ? UI.money(o.amount) : qs.length ? `${qs.length} quotes, ${UI.money(Math.min(...qs.map((q) => q.amount)), { dp: 0 })} to ${UI.money(Math.max(...qs.map((q) => q.amount)), { dp: 0 })}` : 'not priced yet'}${o.owner ? ' · run by ' + esc(UI.name(o.owner)) : ''}`,
        status: `${UI.badge(o.state)} ${o.incident ? UI.ref(o.incident) : ''} ${o.claim ? UI.ref(o.claim) : ''} ${o.planItem ? UI.ref(o.planItem) : ''} ${o.line ? UI.ref(o.line) : ''}`,
        actions: [{ label: '+ Add a quote…', kind: o.state === 'DRAFT' || o.state === 'QUOTED' ? 'primary' : '', action: 'wo:quote', arg: o.id }, { label: 'Approve within delegation…', kind: o.state === 'DRAFT' ? 'primary' : '', action: 'wo:approve', arg: o.id, disabled: !!o.approval }, { label: 'Sign off…', action: 'wo:signoff', arg: o.id, disabled: !!o.signOff || !o.approval }, { label: 'Load the payment', action: 'wo:pay', arg: o.id, disabled: !o.amount || pays.length > 0 || !o.approval }] }) +
        `<div class="row mb-2">${UI.seg(SEG.concat(w.workOrders.filter((x) => x.draft).map((x) => x.id)).map((id) => ({ label: `${id.slice(-3)} · ${esc(B.wo(id).title.split(/[,:(]/)[0].slice(0, 22))}`, go: `#/S38-work-order/${enc(id)}`, active: id === o.id })))}</div>` +
        UI.stats([
          { label: o.amount ? 'Amount' : 'Lowest usable quote', value: o.amount ? UI.money(o.amount) : lowest ? UI.money(lowest.amount, { dp: 0 }) : '—', dark: true, sub: o.amount ? (o.fund === 'CLAIM' ? 'paid through the claim control' : `${esc(o.line || '')} · admin fund`) : lowest ? esc(UI.name(lowest.contractor).replace(' (fictional)', '')) : 'add a quote' },
          { label: 'Steps done', value: `${steps.filter((s) => s.done || s.state === 'done').length} of 12`, sub: UI.meter(steps.filter((s) => s.done || s.state === 'done').length, 12) },
          { label: 'Approval', value: o.approval ? esc(o.approval.split(' ')[0]) : o.state === 'QUOTED' ? 'Not an order' : 'Needed', size: 'm', tone: o.approval ? 'green' : 'amber', sub: o.approval ? esc(o.approval) : 'D1 up to R15 000; above that a resolution' },
          { label: 'Contractor papers', value: comp ? (comp.ok ? 'In order' : 'Not in order') : qs.length ? `${qs.filter((q) => B.compliance(q.contractor).ok).length} of ${qs.length} ok` : '—', size: 'm', tone: comp ? (comp.ok ? 'green' : 'red') : qs.some((q) => !B.compliance(q.contractor).ok) ? 'amber' : '', sub: 'COIDA letter and public liability on file' },
        ]) +
        `<div class="split mt-3"><div>` +
        (qs.length ? UI.sectionLabel('Quotes on one scope', lowest ? `lowest usable: ${esc(lowest.id)}` : '') + UI.table({ columns: [
          { label: 'Quote', render: (q) => `<b>${esc(UI.name(q.contractor).replace(' (fictional)', ''))}</b><div class="tiny muted mono">${esc(q.id)}${q.date ? ' · ' + UI.date(q.date, 'short') : ''}${q.validDays ? ' · valid ' + q.validDays + ' d' : ''}</div>${q.document ? UI.docChip(q.document, 'PDF') : ''}` },
          { label: 'Amount', num: true, render: (q) => `<span class="bignum" style="font-size:18px">${UI.money(q.amount, { dp: 0 })}</span>` },
          { label: 'Guarantees', render: (q) => `<span class="small">${esc(q.guarantees || '—')}</span>` },
          { label: 'COIDA', render: (q) => UI.badge(B.compliance(q.contractor).coida === 'NONE' ? 'n/a' : B.compliance(q.contractor).coida, B.compliance(q.contractor).coida === 'NONE' ? 'grey' : null) },
          { label: 'Can be accepted', render: (q) => (q.flags && q.flags.length ? `<span class="small neg">✕ ${q.flags.map(esc).join('; ')}</span>` : !B.compliance(q.contractor).ok && B.compliance(q.contractor).coida !== 'NONE' ? '<span class="small neg">✕ papers not in order</span>' : `<span class="pos small">✓ ${lowest && q.id === lowest.id ? '<b>lowest usable</b>' : 'yes'}</span>`) },
        ], rows: qs, rowClass: (q) => (q.flags && q.flags.length ? 'hl-red' : lowest && q.id === lowest.id ? 'hl' : '') }) +
          (o.comparison ? UI.callout('amber', `<b>Comparison.</b> ${esc(o.comparison)} ${o.planItem ? `The re-priced figure goes into ${UI.ref('MRRP-2027-DRAFT')}: ${UI.link('S34-plan-item/pi-01', 'PI-01 →')}` : ''}`) : '') : '') +
        UI.sectionLabel('Scope of work') + UI.card({ body: scope ? `<div class="small muted mb-1">${esc(scope.title)}</div>` + UI.checklist(scope.items.map((x) => ({ done: true, label: esc(x) }))) : `<div>${esc(o.scope || 'No scope yet.')}</div>`, foot: UI.button({ label: 'Edit the scope…', size: 'small', action: 'wo:scope', arg: o.id }) }) +
        UI.sectionLabel('Drop documents', 'quote, invoice, CoC, completion photos') + UI.dropzone({ id: 'wo-docs', title: 'Drop a quote, invoice or certificate here', hint: 'Tally files it on this work order; a quote PDF opens the "add a quote" form' }) +
        `</div><div class="stack">${UI.card({ label: 'The job, step by step', body: UI.checklist(steps) })}
          ${c ? UI.card({ label: 'Contractor', title: esc(c.name), go: `#/S39-contractors/${c.id}`, body: UI.dl([['Trade', esc(c.trade)], ['COIDA', c.coida ? `${UI.badge(c.coida.state)} to ${UI.date(c.coida.validTo, 'short')}` : '—'], ['Liability', c.publicLiability ? `${UI.money(c.publicLiability.cover, { dp: 0 })} ${UI.badge(c.publicLiability.state)}` : '—'], c.relatedParty ? ['Interest', `<span class="warn-text small">${esc(c.relatedParty.handling)}</span>`] : null]) }) : ''}
          ${o.claim ? UI.card({ label: 'Geyser journey', title: 'Paid against the claim', body: `<div class="small">No budget line: the insurer approved it on 25 Nov and the trustees ratified it (${UI.ref('TM-2026-11/2')}).</div>`, foot: pays.map((p) => UI.button({ label: `Next: payment ${p.id} →`, kind: 'primary', size: 'small', go: `#/S29-payment/${enc(p.id)}` })).join('') }) : ''}</div></div>`;
    },
    mount(el, ctx) {
      const z = el.querySelector('#wo-docs');
      if (z) z.addEventListener('tally:file', (e) => { const o = B.wo(ctx.param) || B.wo('WO-2026-020'); if (/quote|qt/i.test(e.detail.name)) { Tally.actions['wo:quote'](o.id, null, ctx, e.detail.name); return; } W().documents.push({ id: `DOC-${o.id}-${Date.now() % 10000}`, title: e.detail.name, kind: 'WORK_ORDER', date: W().meta.today, link: o.id, captured: true }); UI.toast(`${esc(e.detail.name)} filed on ${o.id}.`); });
    },
  });

  Tally.action('wo:quote', (id, el, ctx, fileName) => {
    const w = W(); const o = B.wo(id);
    UI.drawer.open({ kicker: o.id, title: 'Add a quote', subtitle: 'Against the same scope as the others, or the comparison means nothing.',
      fields: [{ name: 'contractor', label: 'Contractor', type: 'select', options: w.contractors.filter((c) => c.kind !== 'SUPPLIER').map((c) => [c.id, c.name.replace(' (fictional)', '') + (c.coida && c.coida.state !== 'VALID' ? ' · COIDA ' + c.coida.state.toLowerCase() : '')]) }, { name: 'amount', label: 'Amount incl. VAT (R)', type: 'number', step: '0.01', required: true }, { name: 'guarantees', label: 'Guarantees', type: 'text', placeholder: 'e.g. 5 years workmanship' }, { name: 'valid', label: 'Valid for (days)', type: 'number', value: 30 }, { name: 'doc', label: 'The quote (PDF)', type: 'file' }],
      after: fileName ? `<p class="small">Dropped: <b>${esc(fileName)}</b></p>` : '', submit: 'Add the quote',
      onSubmit: (v) => { const amt = Number(v.amount || 0); if (!amt) { UI.toast('Enter the amount.', 'amber'); return false; }
        const letters = 'ABCDEFGH'; const qid = `QT-${o.id.slice(3)}-${letters[(o.quotes || []).length] || 'X'}`;
        const comp = B.compliance(v.contractor);
        const q = { id: qid, workOrder: o.id, contractor: v.contractor, date: w.meta.today, amount: amt, validDays: Number(v.valid || 30), scope: typeof o.scope === 'string' && /^SCOPE/.test(o.scope) ? o.scope : null, guarantees: v.guarantees || '—', compliance: { coida: comp.coida }, flags: comp.ok ? null : ['COIDA letter not valid: cannot be accepted until a current letter is on file'], document: v.doc || fileName ? { id: 'DOC-' + qid, title: v.doc || fileName } : null };
        if (q.document) { w.documents.push({ id: 'DOC-' + qid, title: q.document.title, kind: 'QUOTE', date: w.meta.today, link: o.id, captured: true }); q.document = 'DOC-' + qid; }
        w.quotes.push(q); o.quotes = (o.quotes || []).map((x) => (typeof x === 'string' ? x : (w.quotes.push(Object.assign({ id: `${o.id}-OLD-${Math.random().toString(36).slice(2, 6)}`, workOrder: o.id }, x)), w.quotes[w.quotes.length - 1].id))); o.quotes.push(qid);
        if (o.state === 'DRAFT') o.state = 'QUOTED';
        UI.toast(`${qid} added: ${UI.money(amt)} from ${esc(UI.name(v.contractor))}${comp.ok ? '' : ' (flagged: COIDA not valid)'}.`, comp.ok ? 'green' : 'amber'); Tally.refresh(); } });
  });
  Tally.action('wo:approve', (id) => {
    const w = W(); const o = B.wo(id); const me = Tally.personId();
    if (o.purpose && o.state === 'QUOTED' && o.planItem) { UI.modal.open({ title: 'Not an order', body: UI.callout('blue', `${esc(o.purpose)} Approving work on ${UI.ref(o.planItem)} needs a trustee resolution and reserve money (PMR 24(5)); it is not delegated.`), actions: [{ label: 'Close' }, { label: 'Open the plan item', kind: 'primary', onClick: (c) => { c(); Tally.go('#/S34-plan-item/pi-01'); } }] }); return; }
    const qs = B.quotesOf(o);
    const opts = qs.length ? qs.map((q) => [q.id, `${UI.name(q.contractor).replace(' (fictional)', '')} · R ${q.amount}`]) : [];
    UI.drawer.open({ kicker: o.id, title: 'Approve within delegation', subtitle: 'D1: up to R15 000 on a budgeted admin line or an approved claim. Tally checks the papers and any declared interest first.',
      fields: (opts.length ? [{ name: 'quote', label: 'Accept quote', type: 'select', options: opts }] : [{ name: 'contractor', label: 'Contractor', type: 'select', value: o.contractor, options: w.contractors.filter((c) => c.kind !== 'SUPPLIER').map((c) => [c.id, c.name.replace(' (fictional)', '')]) }, { name: 'amount', label: 'Amount (R)', type: 'number', value: o.amount || '' }]).concat([{ name: 'line', label: 'Budget line', type: 'select', value: o.line, options: w.budgetLines.filter((b) => b.commonPropertyRM).map((b) => [b.id, b.name]) }]),
      submit: 'Approve', onSubmit: (v) => {
        const q = v.quote ? qs.find((x) => x.id === v.quote) : null; const cid = q ? q.contractor : v.contractor; const amt = q ? q.amount : Number(v.amount || 0);
        const comp = B.compliance(cid); const c = ctr(cid);
        const fail = !amt ? 'Enter the amount.' : !comp.ok && comp.coida !== 'NONE' ? `${UI.name(cid)}'s COIDA letter is ${String(comp.coida).toLowerCase()}: the body corporate would be deemed the employer. Get a current letter first.` : c && c.relatedParty && c.relatedParty.trustee === me ? `You declared an interest in ${UI.name(cid)}: another trustee must approve.` : null;
        if (fail) { UI.toast(esc(fail), 'red'); return false; }
        if (amt > 15000) { UI.modal.open({ title: 'Above the D1 cap', body: UI.callout('amber', `${UI.money(amt)} is above R15 000: it needs a trustee resolution. Tally puts it on the agenda of TM-2027-01, or a round robin if it cannot wait.`), actions: [{ label: 'Close' }, { label: 'Start a round robin', kind: 'primary', onClick: () => UI.toast('Round robin drafted with the quotes and the scope.') }] }); return; }
        o.contractor = cid; o.amount = amt; o.line = v.line || o.line; o.approval = `D1 by ${UI.name(me)}, ${UI.date(w.meta.today, 'short')}`; o.state = 'APPROVED'; o.ordered = w.meta.today;
        UI.toast(`${o.id} approved under D1 and the written order sent to ${esc(UI.name(cid))}.`); Tally.refresh(); } });
  });
  Tally.action('wo:signoff', (id) => { const o = B.wo(id); UI.drawer.open({ kicker: o.id, title: 'Sign off the work', fields: [{ name: 'snags', label: 'Snag list (empty if none)', type: 'textarea' }, { name: 'photos', label: 'Completion photos', type: 'file', accept: 'JPG, PNG' }, { name: 'coc', label: 'Certificate (CoC), if any', type: 'file' }], submit: 'Sign off', onSubmit: (v) => { if (v.snags) { UI.toast('Snags recorded; sign-off waits for them.', 'amber'); return; } o.completed = o.completed || W().meta.today; o.signOff = { by: Tally.personId(), on: W().meta.today, photos: v.photos ? 1 : 0 }; o.state = 'COMPLETED'; if (v.coc) o.certificatesFiled = [v.coc]; UI.toast(`${o.id} signed off. Load the payment next.`); Tally.refresh(); } }); });
  Tally.action('wo:scope', (id) => { const o = B.wo(id); const sc = W().scopes.find((s) => s.id === o.scope); UI.drawer.open({ kicker: o.id, title: 'Scope of work', fields: [{ name: 'scope', label: 'What is to be done', type: 'textarea', value: sc ? sc.items.join('\n') : o.scope || '' }], submit: 'Save', onSubmit: (v) => { if (sc) sc.items = v.scope.split('\n').filter(Boolean); else o.scope = v.scope; UI.toast('Scope saved: every quote is asked against it.'); Tally.refresh(); } }); });
  Tally.action('wo:pay', (id) => {
    const w = W(); const o = B.wo(id); const me = Tally.personId();
    const n = w.payments.filter((p) => p.id.startsWith('PAY-2026-12-')).length + 1; const pid = `PAY-2026-12-${String(n).padStart(2, '0')}`;
    w.payments.push({ id: pid, account: 'BA-ADMIN', date: w.meta.today, payee: o.contractor, amount: o.amount, line: o.fund === 'CLAIM' ? 'CLAIM' : o.line, wo: o.id, claim: o.claim, basis: o.fund === 'CLAIM' ? { kind: 'CLAIM', ref: o.claim } : { kind: 'BUDGET_LINE', ref: o.line }, delegation: 'D1', loadedBy: me, releasedBy: null, state: 'APPROVED', description: `${o.title} (${o.id})`, statementLine: null });
    o.payment = pid; UI.toast(`${pid} loaded by ${esc(UI.firstName(me))}. A second trustee releases it.`); Tally.go(`#/S29-payment/${enc(pid)}`);
  });
})();

/* ---------- S39 Contractors, S40 Components (part 5) ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const B = window.TallyBLD;
  const enc = (s) => encodeURIComponent(String(s).toLowerCase());
  const short = (n) => String(n || '').replace(' (fictional)', '');

  Tally.screen({
    id: 'S39-contractors', title: 'Contractors',
    journeys: ['J2 The burst geyser (Bulwer Plumbing: PIRB licensed, insurer\'s preferred supplier)', 'J3 The AGM (painting quotes: who may be accepted)'],
    concepts: ['Contractor', 'contractor compliance (COIDA letter, public liability, trade registration)', 'verified banking details', 'related party'],
    persona: 'Anele Dube keeps the list; Pieter van Wyk verifies banking details by phone before the first payment.',
    rules: ['COIDA s89 (the client may be deemed the employer)', 'OHS Act s37(2)', 'PMR 6(3); STSMA s8(2)(b) declared interest', 'Banking changes verified by phone'],
    reads: ['contractors', 'workOrders (jobs)', 'quotes'],
    notes: 'Who may work here, and whose papers are about to lapse. Highveld Painters\' COIDA letter expired on 30 Nov, so its cheaper painting quote cannot be accepted; Fixit\'s public liability lapses on 15 Jan, after the gutter job on 21 Dec. Three painting contractors have not had their banking details verified: no payment can be loaded to them until someone phones the number on the letterhead. Click a row for the contractor\'s record.',
    render(ctx) {
      const w = W();
      const list = w.contractors;
      const sel = list.find((c) => c.id === String(ctx.param || '').toLowerCase());
      const bad = list.filter((c) => c.coida && c.coida.state === 'EXPIRED');
      const exp = list.filter((c) => (c.publicLiability && c.publicLiability.state === 'EXPIRING'));
      const unver = list.filter((c) => !c.bank || !c.bank.verified);
      const detail = sel ? UI.card({ label: 'Contractor', title: `${esc(sel.name)} ${sel.relatedParty ? UI.badge('Declared interest', 'amber') : ''}`, tone: sel.coida && sel.coida.state === 'EXPIRED' ? 'red' : '',
        body: `<div class="grid-2"><div>${UI.dl([['Trade', esc(sel.trade)], ['Contact', `${esc(sel.contact || '—')} ${sel.phone ? '· ' + esc(sel.phone) : ''}`], ['Registrations', (sel.registrations || []).map((r) => `${esc(r.kind)} <span class="mono tiny">${esc(r.number)}</span> to ${UI.date(r.expires, 'short')}`).join('<br>') || '—'], ['COIDA', sel.coida ? `${UI.badge(sel.coida.state)} <span class="mono tiny">${esc(sel.coida.letterNo)}</span> to ${UI.date(sel.coida.validTo)}${sel.coida.note ? `<div class="small warn-text">${esc(sel.coida.note)}</div>` : ''}` : '—'], ['Public liability', sel.publicLiability ? `${UI.money(sel.publicLiability.cover, { dp: 0 })} ${UI.badge(sel.publicLiability.state)} to ${UI.date(sel.publicLiability.expires)}` : '—']])}</div>
          <div>${UI.dl([['Banking', sel.bank && sel.bank.verified ? `${esc(sel.bank.account)} · verified ${UI.date(sel.bank.verifiedOn, 'short')}${sel.bank.method ? ' · ' + esc(sel.bank.method) : ''}` : '<span class="neg">Not verified</span>'], ['Contract', sel.contract ? `${UI.money(sel.contract.monthly)} a month to ${UI.date(sel.contract.to, 'short')} ${UI.ref(sel.contract.resolution)}` : '—'], ['Jobs', (sel.jobs || []).map((j) => UI.ref(j)).join(' ') || '—'], ['Quotes', (sel.quotes || []).map((q) => UI.ref(q)).join(' ') || '—'], ['Rating', sel.rating ? `${sel.rating} / 5` : '—'], sel.relatedParty ? ['Interest', `<span class="small">${esc(UI.name(sel.relatedParty.trustee))}: ${esc(sel.relatedParty.nature)}. ${esc(sel.relatedParty.handling)}. ${UI.ref(sel.relatedParty.declaredAt)}</span>`] : null])}</div></div>`,
        foot: UI.buttons([{ label: 'Upload COIDA letter…', size: 'small', action: 'ctr:papers', arg: sel.id }, { label: 'Verify banking details…', size: 'small', action: 'ctr:verify', arg: sel.id, disabled: sel.bank && sel.bank.verified }, { label: 'Close', size: 'small', kind: 'ghost', go: '#/S39-contractors' }]) }) : '';
      return UI.pageHeader({ crumbs: ['Building', { label: 'Maintenance', go: '#/S35-maintenance' }, 'Contractors'], kicker: 'S39 · contractors', title: 'Who may work here',
        subtitle: `${list.length} contractors and suppliers. The body corporate is the client: if a contractor's workers are not covered by COIDA, it can be deemed the employer.`,
        actions: [{ label: '+ Add a contractor…', kind: 'primary', action: 'ctr:add' }] }) +
        UI.stats([
          { label: 'Papers in order', value: `${list.filter((c) => !c.coida || c.coida.state === 'VALID').length} of ${list.length}`, dark: true, sub: 'COIDA letter of good standing on file' },
          { label: 'COIDA expired', value: String(bad.length), tone: bad.length ? 'red' : 'green', sub: bad.map((c) => short(c.name)).join(', ') || 'none' },
          { label: 'Liability expiring', value: String(exp.length), tone: exp.length ? 'amber' : 'green', sub: exp.map((c) => `${short(c.name)} ${UI.date(c.publicLiability.expires, 'short')}`).join(' · ') },
          { label: 'Bank not verified', value: String(unver.length), tone: unver.length ? 'amber' : 'green', sub: 'no payment until verified by phone' },
        ]) + (detail ? `<div class="mt-2">${detail}</div>` : '') +
        UI.sectionLabel('The list', 'click a row') + UI.table({ dense: true, columns: [
          { label: 'Contractor', render: (c) => `<b>${esc(short(c.name))}</b>${c.relatedParty ? ' ' + UI.badge('Interest', 'amber') : ''}<div class="tiny muted">${esc(c.trade)}</div>` },
          { label: 'Registration', render: (c) => `<span class="small">${(c.registrations || []).map((r) => esc(r.kind)).join(', ') || '—'}</span>` },
          { label: 'COIDA', render: (c) => (c.coida ? `${UI.badge(c.coida.state)}<div class="tiny muted">to ${UI.date(c.coida.validTo, 'short')}</div>` : '<span class="muted small">supplier</span>') },
          { label: 'Liability', render: (c) => (c.publicLiability ? `${UI.badge(c.publicLiability.state)}<div class="tiny muted">${UI.money(c.publicLiability.cover, { dp: 0 })} to ${UI.date(c.publicLiability.expires, 'short')}</div>` : '—') },
          { label: 'Bank', render: (c) => (c.bank && c.bank.verified ? `<span class="pos small">✓ ${esc(c.bank.account)}</span>` : `<span class="neg small">not verified</span>`) },
          { label: 'Jobs', num: true, render: (c) => (c.jobs || []).length + (c.quotes || []).length || '' },
          { label: '', render: (c) => (!c.bank || !c.bank.verified ? UI.button({ label: 'Verify', size: 'small', action: 'ctr:verify', arg: c.id }) : '') },
        ], rows: list, rowGo: (c) => `#/S39-contractors/${c.id}`, rowClass: (c) => (c.coida && c.coida.state === 'EXPIRED' ? 'hl-red' : sel && c.id === sel.id ? 'hl' : '') });
    },
  });
  Tally.action('ctr:verify', (id) => { const c = W().contractors.find((x) => x.id === id); UI.drawer.open({ kicker: short(c.name), title: 'Verify banking details', subtitle: 'Phone the number on the letterhead, not the number on the invoice or the email. Invoices with changed details are the commonest fraud.',
    fields: [{ name: 'phoned', label: 'Number phoned', type: 'text', value: c.phone || '' }, { name: 'who', label: 'Who confirmed', type: 'text', placeholder: 'e.g. the owner, by name' }, { name: 'account', label: 'Bank and last four digits confirmed', type: 'text', placeholder: 'e.g. FNB ••• 1234' }, { name: 'letter', label: 'Bank confirmation letter', type: 'file' }], submit: 'Record as verified',
    onSubmit: (v) => { if (!v.who || !v.account) { UI.toast('Who confirmed, and which account?', 'amber'); return false; } c.bank = { verified: true, verifiedOn: W().meta.today, verifiedBy: Tally.personId(), method: `Phoned ${v.phoned || 'the letterhead number'}; confirmed by ${v.who}`, account: v.account }; UI.toast(`${esc(short(c.name))}: banking details verified and logged.`); Tally.refresh(); } }); });
  Tally.action('ctr:papers', (id) => { const c = W().contractors.find((x) => x.id === id); UI.drawer.open({ kicker: short(c.name), title: 'Upload a COIDA letter of good standing', fields: [{ name: 'doc', label: 'Letter', type: 'file' }, { name: 'to', label: 'Valid to', type: 'date', value: '2027-03-31' }], submit: 'File it',
    onSubmit: (v) => { c.coida = Object.assign({}, c.coida, { validTo: v.to, state: v.to > W().meta.today ? 'VALID' : 'EXPIRED', note: null }); (W().quotes || []).filter((q) => q.contractor === c.id && q.flags).forEach((q) => { q.flags = q.flags.filter((f) => !/COIDA/.test(f)); q.compliance.coida = 'VALID'; if (!q.flags.length) q.flags = null; }); UI.toast(`COIDA letter filed for ${esc(short(c.name))}, valid to ${UI.date(v.to, 'short')}.`); Tally.refresh(); } }); });
  Tally.action('ctr:add', () => UI.drawer.open({ kicker: 'Contractors', title: 'Add a contractor', fields: [{ name: 'name', label: 'Name', type: 'text', required: true }, { name: 'trade', label: 'Trade', type: 'text' }, { name: 'phone', label: 'Phone (from the letterhead)', type: 'text' }, { name: 'coida', label: 'COIDA letter (drag it here)', type: 'file' }, { name: 'coidaTo', label: 'COIDA valid to', type: 'date' }, { name: 'pl', label: 'Public liability certificate', type: 'file' }, { name: 'related', label: 'Related to a trustee?', type: 'checkbox', text: 'A trustee or their family has an interest (declare it at the next meeting)' }], submit: 'Add',
    onSubmit: (v) => { if (!v.name) { UI.toast('Name the contractor.', 'amber'); return false; } const id = 'ctr-' + v.name.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, ''); W().contractors.push({ id, name: v.name, trade: v.trade || '—', phone: v.phone, coida: v.coidaTo ? { letterNo: v.coida || 'on file', validTo: v.coidaTo, state: v.coidaTo > W().meta.today ? 'VALID' : 'EXPIRED' } : { letterNo: '—', validTo: null, state: 'EXPIRED', note: 'No letter on file' }, publicLiability: v.pl ? { cover: 0, expires: null, state: 'VALID' } : null, bank: { verified: false }, relatedParty: v.related ? { trustee: Tally.personId(), nature: 'Declared on adding', handling: 'May not approve or release its work' } : null, jobs: [] }); UI.toast(`${esc(v.name)} added. Verify the banking details before the first payment.`); Tally.go(`#/S39-contractors/${id}`); } }));

  /* ---------- S40 Components ---------- */
  Tally.screen({
    id: 'S40-components', title: 'Components', defaultParam: 'cmp-gey-14',
    journeys: ['J2 The burst geyser (step 4: the new CoC filed on section 14\'s geyser; the 2019 CoC shown to the assessor)', 'J3 The AGM (components feed the plan items)'],
    concepts: ['Component (location, sections served, responsibility, installed, life, certificates, plan item)', 'Certificate of compliance (SANS 10254)', 'guarantee with expiry'],
    persona: 'Anele Dube keeps them; Elmarie Joubert (broker) asks for the CoC on every geyser claim.',
    rules: ['PMR 31(1) geysers', 'SANS 10254', 'STSMA s3(1)(l), (q), (r)', 'PMR 22 plan items'],
    reads: ['components (20 parts + 24 geysers)', 'maintenancePlans items', 'claims'],
    notes: 'The building\'s parts, each with whose it is, how long it lasts, its certificates and the plan item it belongs to. The CoC is the document the next geyser claim will ask for: section 14\'s new one (13 Nov) is here, and the 2019 one the assessor saw. Four geysers (sections 4, 10, 16 and 22) have no CoC on file. "File a CoC" takes the certificate by drag and drop.',
    render(ctx) {
      const w = W();
      const parts = w.components.filter((c) => !/^CMP-GEY-/.test(c.id));
      const gey = w.components.filter((c) => /^CMP-GEY-/.test(c.id));
      const sel = w.components.find((c) => c.id === String(ctx.param || '').toUpperCase()) || w.components.find((c) => c.id === 'CMP-GEY-14');
      const noCoc = gey.filter((g) => !g.certificates.length);
      const r = sel.responsibility || {};
      return UI.pageHeader({ crumbs: ['Building', { label: 'Maintenance', go: '#/S35-maintenance' }, 'Components'], kicker: 'S40 · components', title: 'The building\'s parts, and the paper behind each',
        subtitle: `${parts.length} parts of the common property and sections, and ${gey.length} geysers. Each one says whose it is, how long it lasts and which certificate proves it.`,
        actions: [{ label: 'File a CoC…', kind: 'primary', action: 'cmp:coc', arg: sel.id }, { label: 'Update condition…', action: 'cmp:cond', arg: sel.id }, { label: 'Ask owners for missing CoCs', action: 'cmp:ask' }] }) +
        UI.stats([
          { label: 'Geysers with a CoC', value: `${gey.length - noCoc.length} of ${gey.length}`, dark: true, sub: `missing: sections ${noCoc.map((g) => UI.secNo(g.serves[0])).join(', ')}` },
          { label: 'In the 10-year plan', value: String(parts.filter((c) => c.planItem).length), sub: 'parts linked to PI-01 … PI-04' },
          { label: 'Certificates expiring in 12 months', value: String(w.components.flatMap((c) => c.certificates || []).filter((x) => x.expires && x.expires < '2027-12-18').length), tone: 'amber', sub: 'fire service June 2027' },
          { label: 'Owner\'s responsibility', value: String(w.components.filter((c) => r && c.responsibility && c.responsibility.party === 'OWNER').length), sub: 'geysers and section 20\'s balcony' },
        ]) +
        `<div class="split mt-3"><div>${UI.card({ label: sel.id, title: esc(sel.name), tone: sel.id === 'CMP-GEY-14' ? 'blue' : '', body: UI.dl([['Location', B.place(sel.location)], ['Serves', Array.isArray(sel.serves) ? sel.serves.map((s) => UI.ref(s, `Section ${UI.secNo(s)}`)).join(' ') : esc(sel.serves || '—')], ['Maintains', `<b>${B.party(r)}</b>${r.insuredBy ? ' · insured by the body corporate' : ''}<div class="small muted">${esc(r.rule || '')}${r.schemeRule ? ' · ' + esc(r.schemeRule) : ''}${r.note ? ' · ' + esc(r.note) : ''}</div>`], ['Installed', esc(sel.installedOn || '—')], ['Life', sel.usefulLife ? `${esc(String(sel.usefulLife.years))} years <span class="tiny muted">${esc(sel.usefulLife.source)}</span>` : '—'], ['Last done', esc(sel.lastDone || '—')], ['Next due', esc(sel.nextDue || '—')], ['Condition', esc(sel.condition || '—')], ['SANS 10254', sel.sansCompliant ? esc(sel.sansCompliant) : null], ['Plan item', sel.planItem ? UI.ref(sel.planItem) : sel.fundedFrom ? 'Admin fund' : '—'], ['Linked', [].concat(sel.workOrders || [], sel.claims || [], sel.repairDemands || [], sel.incidents || []).map((x) => UI.ref(x)).join(' ') || '—']].filter((x) => x[1] != null)) })}` +
        UI.sectionLabel('Certificates and guarantees') + UI.table({ dense: true, columns: [{ label: 'Certificate', render: (c) => `<b>${esc(c.kind)}</b>${c.fittings ? `<div class="tiny muted">${c.fittings.map(esc).join(' · ')}</div>` : ''}${c.note ? `<div class="tiny muted">${esc(c.note)}</div>` : ''}` }, { label: 'By', render: (c) => `<span class="small">${esc(c.issuer ? short(UI.name(c.issuer)) : '—')}</span>` }, { label: 'Issued', render: (c) => (c.issued ? UI.date(c.issued, 'short') : '—') }, { label: 'Expires', render: (c) => (c.expires ? UI.date(c.expires, 'short') : '—') }, { label: 'State', render: (c) => (c.status ? UI.badge(c.status) : '') }, { label: '', render: (c) => (c.document ? UI.docChip(c.document, 'PDF') : '') }], rows: sel.certificates || [], empty: 'No certificate on file.' }) +
        `<div class="mt-2">${UI.dropzone({ id: 'cmp-coc', title: `Drop a certificate for ${esc(sel.id)}`, hint: 'CoC, guarantee or service certificate · PDF or photo' })}</div>` +
        `</div><div class="stack">${UI.card({ label: 'Geysers', title: '24 geysers, one per section', body: `<div class="grid-4" style="gap:6px">${gey.map((g) => `<a href="#/S40-components/${enc(g.id)}" class="chip" style="justify-content:space-between;${g.id === sel.id ? 'outline:2px solid var(--green-700);' : ''}${!g.certificates.length ? 'background:var(--amber-100);' : ''}">${UI.secNo(g.serves[0])}<span class="tiny">${g.certificates.length ? '✓' : '!'}</span></a>`).join('')}</div><div class="small muted mt-2">Amber: no CoC on file. Each geyser is the owner's to maintain and the body corporate's to insure (PMR 31(1)).</div>` })}</div></div>` +
        UI.sectionLabel('Parts of the building') + UI.table({ dense: true, columns: [{ label: 'Component', render: (c) => `<b>${esc(c.name)}</b><div class="tiny muted mono">${esc(c.id)}</div>` }, { label: 'Whose', render: (c) => `<span class="small">${B.party(c.responsibility)}</span>` }, { label: 'Life', render: (c) => `<span class="small">${c.usefulLife ? esc(String(c.usefulLife.years)) : '—'}</span>` }, { label: 'Next due', render: (c) => `<span class="small">${esc(c.nextDue || '—')}</span>` }, { label: 'Condition', render: (c) => `<span class="small">${esc(c.condition || '—')}</span>` }, { label: 'Plan', render: (c) => (c.planItem ? UI.ref(c.planItem) : c.fundedFrom ? '<span class="small muted">admin</span>' : c.planStatus ? '<span class="small muted">excluded</span>' : '') }], rows: parts, rowGo: (c) => `#/S40-components/${enc(c.id)}`, rowClass: (c) => (c.id === sel.id ? 'hl' : '') });
    },
    mount(el, ctx) { const z = el.querySelector('#cmp-coc'); if (z) z.addEventListener('tally:file', (e) => { const c = W().components.find((x) => x.id === String(ctx.param || 'CMP-GEY-14').toUpperCase()) || W().components.find((x) => x.id === 'CMP-GEY-14'); B.fileCoc(c, e.detail.name); }); },
  });
  B.fileCoc = (c, name) => { (c.certificates = c.certificates || []).forEach((x) => { if (x.status === 'CURRENT') x.status = 'SUPERSEDED'; }); c.certificates.push({ id: `COC-${c.id.slice(-2)}-UP`, kind: /GEY/.test(c.id) ? 'Plumbing CoC (SANS 10254)' : 'Certificate', issued: W().meta.today, status: 'CURRENT', document: name }); if (/GEY/.test(c.id)) c.sansCompliant = 'Yes (CoC on file)'; UI.toast(`${esc(name)} filed on ${c.id}. The next claim will find it here.`); setTimeout(() => Tally.refresh(), 400); };
  Tally.action('cmp:coc', (id) => { const c = W().components.find((x) => x.id === id); UI.drawer.open({ kicker: id, title: 'File a certificate', fields: [{ name: 'doc', label: 'Certificate', type: 'file' }], submit: 'File', onSubmit: (v) => { B.fileCoc(c, v.doc || 'certificate.pdf'); } }); });
  Tally.action('cmp:cond', (id) => { const c = W().components.find((x) => x.id === id); UI.drawer.open({ kicker: id, title: 'Update condition', fields: [{ name: 'cond', label: 'Condition', type: 'textarea', value: c.condition || '' }, { name: 'photo', label: 'Photo', type: 'file' }], submit: 'Save', onSubmit: (v) => { c.condition = v.cond; UI.toast('Condition updated with today\'s date.'); Tally.refresh(); } }); });
  Tally.action('cmp:ask', () => { const n = W().components.filter((c) => /^CMP-GEY-/.test(c.id) && !c.certificates.length).map((c) => UI.secNo(c.serves[0])); UI.toast(`Emailed the owners of sections ${n.join(', ')}: please send your geyser's CoC; a claim without it may be reduced.`); });
})();

/* ---------- S41 Repair demand, S42 Improvement (part 6) ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const B = window.TallyBLD;
  const enc = (s) => encodeURIComponent(String(s).toLowerCase());

  Tally.screen({
    id: 'S41-repair-demand', title: 'Repair demand', defaultParam: 'rd-2026-001',
    journeys: ['J7 A neighbour\'s leak, the Bay Ridge route (section 20\'s balcony into section 19\'s ceiling: 87 days from report to fixed)'],
    concepts: ['RepairDemand (DRAFT → SENT → DEADLINE → VERIFIED → CLOSED | STEPPED_IN → RECOVERED)', 'evidence naming the cause', 'deadline and extension by resolution', 'step-in and recovery'],
    persona: 'Anele Dube runs it; the trustees decide responsibility and extensions by resolution; Ms Mokwena (below) signs off.',
    rules: ['PMR 31(2)', 'STSMA s13(1)(c)', 'STSMA s13(1)(a) access', 'CSOS Act s39(6)(b)(i), s39(1)(e)', 'Bay Ridge CSOS 8183/KZN/23'],
    reads: ['repairDemands[id]', 'incidents INC-2026-026', 'components CMP-BAL-20', 'documents DOC-LF-0925, DOC-RD-2026-001'],
    notes: 'The route that took Bay Ridge 37 months and cost a downstairs owner R 70 000 held back on her sale, done at Mopanie in 87 days at no cost to the body corporate: a report naming the cause on day 11, a trustee decision on responsibility, a written demand with two deadlines, one extension by resolution, a witnessed flood test, and the neighbour\'s sign-off. What is left is to close it and report it at TM-2027-01. "Step in…" shows what would have happened if the deadline had passed.',
    render(ctx) {
      const w = W();
      const r = B.rd(ctx.param) || w.repairDemands[0];
      const d = r.demand;
      const owner = r.person ? UI.person(r.person) : null; const below = r.affectedPerson ? UI.person(r.affectedPerson) : null;
      const route = [
        { label: 'Log the report, with photos', done: true, note: `${UI.ref(r.incident)}` },
        { label: 'Contain it; access on notice (none in an emergency)', done: r.timeline.length > 1, note: 'STSMA s13(1)(a)' },
        { label: 'Find the cause: a report naming the source', done: (r.evidence || []).some((e) => /report/i.test(e)), note: (r.evidence || []).find((e) => /LeakFind/.test(e)) ? esc(r.evidence.find((e) => /LeakFind/.test(e))) : 'leak-detection or plumber\'s report' },
        { label: 'Decide responsibility by trustee resolution, citing the rule', done: !!(B.inc(r.incident) && B.inc(r.incident).responsibility && B.inc(r.incident).responsibility.decidedBy), note: B.inc(r.incident) && B.inc(r.incident).responsibility.decidedBy ? UI.ref(B.inc(r.incident).responsibility.decidedBy) : '' },
        { label: 'Check insurance', done: (r.evidence || []).some((e) => /Broker/.test(e)), note: 'Broker: gradual leak, not insured' },
        { label: 'Written demand with the report, the work and a deadline', done: !!(d && d.sentOn), note: d && d.sentOn ? `Sent ${UI.date(d.sentOn, 'short')} ${UI.ref(d.communication)}` : 'not yet sent' },
        { label: 'Follow up on the deadline', done: !!(d && d.requires.every((q) => q.done)), note: d ? d.requires.map((q) => `${esc(q.what)}: ${q.done ? 'done ' + UI.date(q.done, 'short') : 'by ' + esc(q.extendedTo || q.by)}`).join('<br>') : '' },
        { label: 'Step in if not done (stability, safety or prejudice)', state: r.state === 'STEPPED_IN' ? 'warn' : '', done: false, note: r.state === 'STEPPED_IN' ? 'Body corporate stepped in' : 'Not needed: the owner did the work' },
        { label: 'Recover the cost: written consent to a debit, or a CSOS order', state: '', note: `Cost to the body corporate: ${UI.money(r.costToBodyCorporate || 0)}` },
        { label: 'Sign-off with photos', done: r.state === 'VERIFIED' || r.state === 'CLOSED', note: r.timeline.find((t) => /signs off/.test(t.text)) ? esc(r.timeline.find((t) => /signs off/.test(t.text)).text) : '' },
        { label: 'Close and report to the trustees', done: r.state === 'CLOSED', note: esc(r.next || '') },
      ];
      const demandLetter = d ? `<div class="paper" style="padding:30px 38px;font-size:14px"><div class="sample-stamp">SAMPLE</div><div class="lh"><div><div class="bc">${esc(w.scheme.legalName)}</div>${esc(w.scheme.ssNumber)}</div><div style="text-align:right">${UI.date(d.sentOn, 'long')}<br>Our reference ${esc(r.id)}</div></div>
        <p>${esc(owner.title)} ${esc(owner.name)}<br>Owner of section ${UI.secNo(r.section)}</p><h3>Demand to repair: balcony of section ${UI.secNo(r.section)}</h3>
        <p>Water from the balcony of your section is damaging the ceiling of section ${UI.secNo(r.affectedSection)}. The report of LeakFind (LF-0925, attached) finds a failed waterproofing membrane under the tiles re-laid in 2025 and the drain outlet blocked with tile adhesive. The balcony is inside your section on the sectional plan, so it is yours to maintain (STSMA s13(1)(c)); the trustees resolved this on 23 September (TM-2026-09/3).</p>
        <table>${d.requires.map((q) => `<tr><td>${esc(q.what)}</td><td class="num">by ${esc(/^\d/.test(q.by) ? UI.date(q.by, 'short') : q.by)}</td></tr>`).join('')}</table>
        <p><b>${esc(d.stepInWarning)}.</b></p><div class="sig"><div>${esc(UI.name('per-anele-dube'))}<br>Maintenance trustee, for the trustees</div></div></div>` : UI.empty({ title: 'No demand sent yet', text: 'Attach the report naming the cause and decide responsibility first.', action: { label: 'Send the demand…', action: 'rd:send', arg: r.id } });
      return UI.pageHeader({ crumbs: ['Building', { label: 'Maintenance', go: '#/S35-maintenance' }, r.id], kicker: 'S41 · repair demand · PMR 31(2)',
        title: r.section ? `Section ${UI.secNo(r.section)}'s ${r.id === 'RD-2026-001' ? 'balcony' : 'repair'}, damaging section ${r.affectedSection ? UI.secNo(r.affectedSection) : '—'}` : 'Draft repair demand',
        subtitle: `${owner ? esc(owner.name) + ' must repair' : ''}${below ? '; ' + esc(below.name) + ' below is affected' : ''}. ${esc(r.comparedWith || '')}`,
        status: `${UI.badge(r.state === 'VERIFIED' ? 'Verified, to close' : r.state, r.state === 'VERIFIED' ? 'green' : null)} ${UI.ref(r.incident)} ${d ? UI.docChip(d.document, 'The demand') : ''} ${UI.rule(r.rule)}`,
        actions: [d ? null : { label: 'Send the demand…', kind: 'primary', action: 'rd:send', arg: r.id }, { label: 'Close and report', kind: r.state === 'VERIFIED' ? 'primary' : '', action: 'rd:close', arg: r.id, disabled: r.state === 'CLOSED' }, { label: 'Extend a deadline…', action: 'rd:extend', arg: r.id }, { label: 'Step in…', kind: 'ghost', action: 'rd:stepin', arg: r.id }].filter(Boolean) }) +
        UI.stats([
          { label: 'Report to fixed', value: r.daysReportToFix ? `${r.daysReportToFix} days` : '—', dark: true, sub: 'Bay Ridge: 37 months to an order' },
          { label: 'Requirements done', value: d ? `${d.requires.filter((q) => q.done).length} of ${d.requires.length}` : '0', tone: 'green', sub: d ? 'drain, membrane, ceiling below' : '' },
          { label: 'Cost to the body corporate', value: UI.money(r.costToBodyCorporate || 0), tone: 'green', sub: 'the owner paid his contractor and the ceiling (R 3 850.00)' },
          { label: 'Held back on any sale', value: UI.money(0), tone: 'green', sub: 'Bay Ridge: R 70 000' },
        ]) +
        `<div class="split mt-3"><div>${UI.sectionLabel('The route, step by step')}${UI.card({ body: UI.checklist(route) })}${UI.sectionLabel('The demand as sent')}${demandLetter}</div>
          <div class="stack">${UI.card({ label: 'Evidence', title: `${(r.evidence || []).length} items in the file`, body: UI.checklist((r.evidence || []).map((e) => ({ done: true, label: esc(e) }))) + `<div class="row mt-1">${UI.docChip('DOC-LF-0925', 'LeakFind report LF-0925')}</div><div class="mt-2">${UI.dropzone({ id: 'rd-evidence', title: 'Drop evidence', hint: 'photos, reports, the owner\'s replies' })}</div>` })}
          ${UI.card({ label: 'What happened, in order', body: UI.timeline(r.timeline.map((t) => ({ date: t.date, title: esc(t.text), tone: /TM-|demand/i.test(t.text) ? 'blue' : /fixed|repaired|signs off|no leak|re-waterproofed|cleared/i.test(t.text) ? 'green' : '' }))) })}
          ${UI.callout('blue', '<b>Bay Ridge, replayed.</b> The leak report named unit 34\'s balcony in January 2021. The agent "informed" the owner and nothing happened; the owner below went to CSOS herself in October 2023 and got an order 37 months after the report (CSOS 8183/KZN/23).')}</div></div>`;
    },
    mount(el, ctx) { const z = el.querySelector('#rd-evidence'); if (z) z.addEventListener('tally:file', (e) => { const r = B.rd(ctx.param) || W().repairDemands[0]; r.evidence = (r.evidence || []).concat([`${e.detail.name} (added ${UI.date(W().meta.today, 'short')})`]); UI.toast('Added to the evidence.'); setTimeout(() => Tally.refresh(), 400); }); },
  });
  Tally.action('rd:send', (id) => { const r = B.rd(id); UI.drawer.open({ kicker: id, title: 'Send the repair demand', subtitle: 'With the report naming the cause, what must be done, and deadlines. To the owner\'s service address.',
    fields: [{ name: 'w1', label: 'First requirement', type: 'text', placeholder: 'e.g. Replace the shower seal' }, { name: 'd1', label: 'By', type: 'date', value: '2026-12-31' }, { name: 'w2', label: 'Second requirement', type: 'text', placeholder: 'e.g. Make good the ceiling below at your cost' }, { name: 'd2', label: 'By', type: 'date', value: '2027-01-16' }, { name: 'report', label: 'Report naming the cause', type: 'file' }],
    submit: 'Send', onSubmit: (v) => { if (!v.w1) { UI.toast('Say what must be done.', 'amber'); return false; } r.demand = { sentOn: W().meta.today, document: `DOC-${id}`, communication: null, requires: [{ what: v.w1, by: v.d1 }].concat(v.w2 ? [{ what: v.w2, by: v.d2 }] : []), stepInWarning: 'If the work is not done by the deadline, the body corporate must remedy it and recover the reasonable cost (PMR 31(2))' }; r.state = 'SENT'; r.timeline.push({ date: W().meta.today, text: 'Written demand sent with the report and deadlines' }); if (v.report) r.evidence.push(v.report); UI.toast(`${id} sent. Today will raise "deadline passed: step in or extend?" on ${UI.date(v.d1, 'short')}.`); Tally.refresh(); } }); });
  Tally.action('rd:close', (id) => { const r = B.rd(id); UI.confirm({ title: `Close ${id}?`, body: '<p>All requirements done and signed off by the affected owner. Tally closes the file, closes the incident and puts a one-line report on the agenda of TM-2027-01 (28 Jan 2027).</p>', confirm: 'Close and report', onConfirm: (c) => { r.state = 'CLOSED'; r.timeline.push({ date: W().meta.today, text: 'Closed; reported at TM-2027-01' }); const i = B.inc(r.incident); if (i) i.state = 'CLOSED'; c(); UI.toast(`${id} closed; on the agenda of TM-2027-01.`); Tally.refresh(); } }); });
  Tally.action('rd:extend', (id) => UI.drawer.open({ kicker: id, title: 'Extend a deadline', subtitle: 'An extension is a trustee decision: Tally records it with the resolution (as TM-2026-10/4 did for section 20).', fields: [{ name: 'to', label: 'New deadline', type: 'date' }, { name: 'why', label: 'Why', type: 'textarea' }, { name: 'res', label: 'Resolution', type: 'text', placeholder: 'e.g. round robin TR-2027-01' }], submit: 'Record', onSubmit: (v) => { if (!v.res) { UI.toast('An extension needs the trustees\' resolution.', 'amber'); return false; } B.rd(id).timeline.push({ date: W().meta.today, text: `Deadline extended to ${v.to} (${v.res})` }); UI.toast('Extension recorded.'); Tally.refresh(); } }));
  Tally.action('rd:stepin', (id) => UI.modal.open({ title: 'Step in and recover the cost', body: UI.callout('amber', '<b>When the deadline passes.</b> If the failure affects stability or safety or materially prejudices others, the body corporate <b>must</b> do the work and may recover the reasonable cost from the owner (PMR 31(2)).') + UI.checklist([{ label: 'Trustee resolution to step in, citing the demand and the deadline' }, { label: 'Access on notice (STSMA s13(1)(a)); in an emergency, none' }, { label: 'Work order from the admin fund (S38), invoices kept' }, { label: 'Recover: the owner\'s written consent to a debit on the account, or a CSOS order to pay (s39(1)(e)) or repair (s39(6)(b)(i))' }]) + `<p class="small muted">${id === 'RD-2026-001' ? 'Not needed here: Mr Sithole did the work on 27 Nov.' : ''}</p>`, actions: [{ label: 'Close' }] }));

  /* ---------- S42 Improvement ---------- */
  Tally.screen({
    id: 'S42-improvement', title: 'Improvement', defaultParam: 'imp-2026-001',
    journeys: ['J3 The AGM (solar backup for the gate proposed for the 2027 AGM)', 'C17 Special levies and improvements'],
    concepts: ['Improvement (DRAFT → NOTICE_SENT → OBJECTION_WINDOW → RESOLVED | REFUSED)', 'reasonably necessary or not', '30 days\' notice; special resolution if a member asks', 'unanimous resolution otherwise', 'prepaid meters: 60 days'],
    persona: 'Anele Dube proposes; the chair sends the notice; the members decide.',
    rules: ['PMR 29(1)–(4)', 'STSMA s5', 'PCR 5', 'STA s24 extension of a section'],
    reads: ['improvements', 'incidents INC-2026-021', 'components CMP-GATE-MOTOR'],
    notes: 'Improvements are not repairs and have their own rules. The solar backup for the gate, intercom and common lights is reasonably necessary (the gate failed on load-shedding), so it needs 30 days\' written notice to every member with the cost, funding and drawings; if any member asks for a meeting within the period it needs a special resolution. The second tab is a request refused for the right reason: enclosing a common-property patio extends a section, which is a special resolution and a new sectional plan, not a trustees\' consent.',
    render(ctx) {
      const w = W();
      const m = w.improvements.find((x) => x.id === String(ctx.param || '').toUpperCase()) || w.improvements[0];
      const noticeEnds = m.noticeSentOn ? new Date(UI.parseDate(m.noticeSentOn).getTime() + 30 * 86400000).toISOString().slice(0, 10) : null;
      const seg = UI.seg(w.improvements.map((x) => ({ label: `${x.id} · ${esc(x.title.split(/[(,]/)[0].slice(0, 32))}`, go: `#/S42-improvement/${enc(x.id)}`, active: x.id === m.id })));
      if (m.state === 'REFUSED') {
        return UI.pageHeader({ crumbs: ['Building', { label: 'Maintenance', go: '#/S35-maintenance' }, m.id], kicker: 'S42 · improvement · request from an owner', title: esc(m.title), subtitle: `Asked by ${esc(UI.name(m.proposedBy))} on ${UI.date(m.requestedOn, 'short')}; decided ${UI.date(m.decidedOn, 'short')} (${UI.ref(m.decidedAt)}).`, status: `${UI.badge('REJECTED', 'red')} ${UI.ref(m.communication)}` }) +
          `<div class="row mb-2">${seg}</div>` + UI.callout('red', `<b>Refused, with the reason.</b> ${esc(m.decision)}`) +
          `<div class="grid-2 mt-3">${UI.card({ label: 'The lawful route, if the owner wants it', body: UI.checklist(m.routeExplained.map((x) => ({ label: esc(x) }))) })}${UI.card({ label: 'The owner\'s answer', body: `<div class="h3">"${esc(m.ownerResponse)}"</div><div class="small muted mt-1">Tally will bring it back when the 2027 AGM agenda is drafted.</div>` })}</div>`;
      }
      const steps = [
        { label: 'Reasonably necessary?', done: m.reasonablyNecessary != null, note: m.reasonablyNecessary ? `Yes: ${esc(m.why)}` : 'No: needs a unanimous resolution' },
        { label: 'Cost, funding and drawings ready', state: m.documentsReady ? 'done' : 'warn', note: m.documentsNeeded.map(esc).join(' · ') },
        { label: '30 days\' written notice to every member', done: !!m.noticeSentOn, note: m.noticeSentOn ? `Sent ${UI.date(m.noticeSentOn, 'short')}; window ends ${UI.date(noticeEnds)}` : 'with the cost, the funding and the drawings (PMR 29(2))' },
        { label: 'Any member asks for a general meeting?', note: 'then a special resolution: 75% by value and number' },
        { label: 'Go ahead, or resolve at the meeting', note: m.forMeeting ? `Planned for ${UI.ref(m.forMeeting)}` : '' },
      ];
      return UI.pageHeader({ crumbs: ['Building', { label: 'Maintenance', go: '#/S35-maintenance' }, m.id], kicker: 'S42 · improvement · PMR 29', title: esc(m.title),
        subtitle: `Proposed by ${esc(UI.name(m.proposedBy))}. ${esc(m.why)}.`,
        status: `${UI.badge(m.state)} ${UI.badge(m.reasonablyNecessary ? 'Reasonably necessary' : 'Not necessary', m.reasonablyNecessary ? 'blue' : 'grey')} ${UI.ref('INC-2026-021')} ${UI.rule(m.rule)}`,
        actions: [{ label: 'Send the 30-day notice…', kind: 'primary', action: 'imp:notice', arg: m.id, disabled: !!m.noticeSentOn }, { label: 'Table at the AGM', action: 'imp:table', arg: m.id }] }) +
        `<div class="row mb-2">${seg}</div>` +
        UI.stats([
          { label: 'Estimated cost', value: UI.money(m.estimatedCost, { dp: 0 }), dark: true, sub: esc(m.funding) },
          { label: 'Per 85 m² section', value: UI.money(m.estimatedCost * 0.0425, { dp: 0 }), sub: 'if raised as a special levy by PQ' },
          { label: 'Notice period', value: '30 days', tone: 'amber', sub: noticeEnds ? `ends ${UI.date(noticeEnds, 'short')}` : 'from the day the notice is sent' },
          { label: 'Resolution', value: 'Special, if asked', size: 'm', sub: 'otherwise none needed after the notice' },
        ]) +
        `<div class="split mt-3"><div>${UI.sectionLabel('The steps')}${UI.card({ body: UI.checklist(steps) })}${UI.callout('blue', `<b>Which rule applies.</b> ${esc(m.resolutionRequired)}`)}</div>
          <div class="stack">${UI.card({ label: 'Three kinds of improvement', body: UI.table({ dense: true, columns: [{ label: 'Kind', render: (r) => `<b class="small">${r[0]}</b>` }, { label: 'What it needs', render: (r) => `<span class="small">${r[1]}</span>` }], rows: [['Reasonably necessary', '30 days\' notice; special resolution if a member asks for a meeting (PMR 29(2))'], ['Not necessary (luxury)', 'Unanimous resolution (PMR 29(1))'], ['Prepaid meters', 'Special resolution and 60 days\' notice to members and occupiers (PMR 29(4))']], rowClass: (r, i) => (i === 0 ? 'hl' : '') }) })}
          ${UI.card({ label: 'Drawings and quotes', body: UI.dropzone({ id: 'imp-docs', title: 'Drop quotes and drawings', hint: 'two quotes, a single-line drawing, SSEG registration if grid-tied' }) })}</div></div>`;
    },
    mount(el, ctx) { const z = el.querySelector('#imp-docs'); if (z) z.addEventListener('tally:file', (e) => { const m = W().improvements.find((x) => x.id === String(ctx.param || 'IMP-2026-001').toUpperCase()) || W().improvements[0]; m.docs = (m.docs || 0) + 1; if (m.docs >= 2) m.documentsReady = true; UI.toast(`${esc(e.detail.name)} filed on ${m.id}.`); setTimeout(() => Tally.refresh(), 400); }); },
  });
  Tally.action('imp:notice', (id) => { const m = W().improvements.find((x) => x.id === id); UI.drawer.open({ kicker: id, title: 'Send the 30-day notice', subtitle: 'To every member at their service address, with the cost, the funding and the drawings (PMR 29(2)).', fields: [{ name: 'cost', label: 'Cost stated', type: 'number', value: m.estimatedCost }, { name: 'funding', label: 'How it will be paid for', type: 'select', options: ['Special levy by participation quota', 'A new plan item in the reserve', 'Admin fund surplus'] }, { name: 'drawings', label: 'Drawings', type: 'file' }], submit: 'Send to 24 owners', onSubmit: (v) => { if (!v.drawings && !m.documentsReady) { UI.toast('Attach the drawings: the notice must include them.', 'amber'); return false; } m.noticeSentOn = W().meta.today; m.state = 'NOTICE_SENT'; m.funding = v.funding; UI.toast('Notice sent to 24 owners; the 30-day window ends Sat 16 Jan 2027.'); Tally.refresh(); } }); });
  Tally.action('imp:table', () => UI.toast('Added to the 2027 AGM agenda as a proposed special resolution with the notice wording (S47).'));
})();

/* ---------- S43 Insurance (part 7) ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const B = window.TallyBLD;
  const enc = (s) => encodeURIComponent(String(s).toLowerCase());

  Tally.screen({
    id: 'S43-insurance', title: 'Insurance',
    journeys: ['J3 The AGM (Dec: valuation quotes; Jan: insurance and the fidelity minimum)', 'J2 The burst geyser (the excess schedule says one R2 000 excess per geyser event)'],
    concepts: ['Policy (insurer, broker, period, premium, risks, excess schedule)', 'replacement value and schedule', 'Valuation (every 3 years)', 'fidelity minimum (reg 15(3))', 'renewal pack'],
    persona: 'Lerato Mokoena (chair) deals with the broker at renewal; Elmarie Joubert (broker) reads the renewal pack in her room (S84).',
    rules: ['PMR 23(1)–(7)', 'Regs reg 3 risks', 'PMR 23(3) valuation every 3 years', 'PMR 23(6) public liability R10m', 'CSOS Regs reg 15(3) fidelity', 'PMR 26(1)(c)(v)'],
    reads: ['policy POL-2026-27', 'sections[].replacementValue', 'valuations VAL-2024-01, VAL-2027-01', 'fidelityChecks', 'claims', 'resolutions TR-2026-12'],
    notes: 'Are we properly insured? Five checks run against the policy: the schedule adds up to the sum insured (24 sections, R 43 200 000), the valuation is due by 12 Mar 2027 (the round robin to appoint Capital Valuations closes on 18 Dec), public liability is at the R10 million minimum, fidelity cover passes this year but fails next year as the reserve grows (R 319 980 needed against R 250 000), and the excess schedule is recorded as the wording states it. "Build the renewal pack" assembles what the broker needs.',
    render() {
      const w = W(); const p = w.policy;
      const sched = w.sections.reduce((s, x) => s + (x.replacementValue || 0), 0);
      const val = w.valuations.find((v) => v.id === 'VAL-2024-01'); const nv = w.valuations.find((v) => v.id === 'VAL-2027-01');
      const fid = w.fidelityChecks.find((f) => f.id === 'FID-2026-27'); const fid2 = w.fidelityChecks.find((f) => f.id === 'FID-2027-28-EST');
      const openClaims = w.claims.filter((c) => c.state !== 'CLOSED');
      const daysToValuation = UI.daysFromToday(val.nextDue);
      const bySize = [70, 85, 105].map((a) => { const ss = w.sections.filter((s) => s.floorArea === a); return { a, n: ss.length, v: ss[0] ? ss[0].replacementValue : 0 }; });
      return UI.pageHeader({ crumbs: ['Building', 'Insurance'], kicker: `S43 · insurance · policy ${esc(p.policyNo)}`, title: 'Are we properly insured?',
        subtitle: `${esc(UI.name(p.insurer))}, placed by ${esc(UI.name(p.broker))}. ${UI.date(p.period.from, 'short')} 2026 to ${UI.date(p.period.to, 'dmy')}; renewal ${UI.date(p.renewalDate, 'long')} (${UI.ref(p.renewalResolution)}).`,
        status: `${UI.badge(p.state)} ${UI.ref(p.id)} ${UI.docChip(p.document, 'Policy schedule')}`,
        actions: [{ label: 'Build the renewal pack', kind: 'primary', action: 'ins:pack' }, { label: 'Update the policy…', action: 'ins:update' }, { label: 'Claims register', go: '#/S45-claims-register' }] }) +
        UI.stats([
          { label: 'Buildings sum insured', value: UI.money(p.buildingsSumInsured, { dp: 0 }), dark: true, sub: esc(p.indexation) },
          { label: 'Premium', value: UI.money(p.premium.annual, { dp: 0 }), sub: `${UI.money(p.premium.monthly, { dp: 0 })} a month by debit order · broker commission ${esc(p.brokerCommission.split(' ')[0])}` },
          { label: 'Valuation due', value: `${daysToValuation} days`, tone: daysToValuation < 120 ? 'amber' : '', sub: `last ${UI.date(val.date, 'short')} 2024; due ${UI.date(val.nextDue)}` },
          { label: 'Fidelity next year', value: UI.money(fid2.minimum, { dp: 0 }), tone: 'red', sub: `needed from 1 Apr 2027; cover ${UI.money(fid2.cover, { dp: 0 })}` },
        ]) +
        UI.sectionLabel('Cover checks', 'run at renewal − 2 months and whenever the reserve moves') + UI.card({ body: UI.checklist([
          { done: sched === p.buildingsSumInsured, label: `Schedule adds up: 24 sections ${UI.money(sched, { dp: 0 })} = sum insured ${UI.money(p.buildingsSumInsured, { dp: 0 })}`, note: `${bySize.map((b) => `${b.n} × ${b.a} m² at ${UI.money(b.v, { dp: 0 })}`).join(' · ')} · approved at ${UI.ref(p.scheduleApprovedAt)} (PMR 23(4))` },
          { state: 'warn', label: `Replacement valuation due by ${UI.date(val.nextDue)} (every three years, PMR 23(3))`, note: `${esc(nv.proposal)} · ${UI.ref('TR-2026-12')} closes Fri 18 Dec`, action: { label: 'See the quotes', action: 'ins:valq' } },
          { done: p.publicLiability.ok, label: `Public liability ${UI.money(p.publicLiability.cover, { dp: 0 })} ≥ ${UI.money(p.publicLiability.minimum, { dp: 0 })}`, note: 'PMR 23(6)' },
          { done: fid.ok, label: `Fidelity this year: ${UI.money(fid.cover, { dp: 0 })} ≥ ${UI.money(fid.minimum, { dp: 0 })}`, note: `reserves at last year-end ${UI.money(fid.reservesAtLastYearEnd, { dp: 0 })} + 25% of the operational budget ${UI.money(fid.operationalBudget * 0.25, { dp: 0 })}` },
          { state: 'fail', label: `Fidelity next year: ${UI.money(fid2.cover, { dp: 0 })} < ${UI.money(fid2.minimum, { dp: 0 })}`, note: esc(fid2.action), action: { label: 'Ask the broker', action: 'ins:fid' } },
          { done: true, label: 'Average clause on units only; bondholders get 30 days\' notice of cancellation', note: `${esc(p.averageClause)} · ${esc(p.bondholderClause)}` },
        ]) }) +
        `<div class="grid-2 mt-3"><div>${UI.sectionLabel('Excess schedule', 'as the wording states it')}` + UI.table({ dense: true, columns: [{ label: 'Peril', render: (e) => `<b class="small">${esc(e.peril)}</b>${e.note ? `<div class="tiny muted">${esc(e.note)}</div>` : ''}` }, { label: 'Excess', num: true, render: (e) => (typeof e.amount === 'number' ? `<b>${UI.money(e.amount, { dp: 0 })}</b>` : `<span class="small">${esc(e.amount)}</span>`) }, { label: 'Per', render: (e) => `<span class="small">${esc(e.per.toLowerCase())}</span>` }], rows: p.excesses, rowClass: (e, i) => (i === 0 ? 'hl' : '') }) +
        UI.callout('blue', `<b>Who pays the excess.</b> The owner of the part the damage relates to (PMR 23(2)(b)), proof within 7 days of a written request; the body corporate for common property. Never posted to a levy account without consent or an order (PMR 25(5)).`) +
        `</div><div>${UI.sectionLabel('Risks covered')}${UI.card({ body: UI.checklist(p.risksCovered.map((r) => ({ done: true, label: esc(r) }))) + `<div class="small mt-2">Geysers: ${esc(p.geyserCover.condition)}; hotline ${esc(p.geyserCover.preferredSupplier.replace("Insurer's geyser hotline ", ''))}. Trustees' liability ${UI.money(p.trusteesLiability.cover, { dp: 0 })}.</div>` })}</div></div>` +
        `<div class="grid-2 mt-3"><div>${UI.sectionLabel('Renewal pack for the broker', `due ${UI.date(p.renewalPack.due, 'short')}`)}${UI.card({ body: UI.checklist(p.renewalPack.items.map((x) => ({ state: /READY/.test(x.state) ? 'done' : /WAITING|REQUESTED/.test(x.state) ? 'warn' : '', label: esc(x.item), note: esc(x.state) }))), foot: UI.button({ label: 'Open the broker room →', size: 'small', go: '#/S84-broker' }) })}</div>
          <div>${UI.sectionLabel('Claims', `${openClaims.length} not yet closed`)}${openClaims.map((c) => UI.card({ tone: 'blue', label: c.id, title: esc(c.peril), right: UI.badge(c.state), go: `#/S44-claim/${enc(c.id)}`, body: `<div class="small">${c.gross ? `Gross ${UI.money(c.gross)} · excess ${UI.money(c.excess)} · control account <b>${UI.money(c.controlAccount.balance)}</b>` : 'Draft claim'}</div>` })).join('') || '<div class="small muted">None.</div>'}
          <div class="mt-2">${UI.dropzone({ id: 'ins-doc', title: 'Drop the new policy schedule or a broker letter', hint: 'filed on POL-2026-27' })}</div></div></div>`;
    },
    mount(el) { const z = el.querySelector('#ins-doc'); if (z) z.addEventListener('tally:file', (e) => { W().documents.push({ id: `DOC-POL-UP-${Date.now() % 10000}`, title: e.detail.name, kind: 'INSURANCE', date: W().meta.today, link: 'POL-2026-27', captured: true }); UI.toast(`${esc(e.detail.name)} filed on POL-2026-27.`); }); },
  });
  Tally.action('ins:pack', () => { const p = W().policy; UI.modal.open({ title: 'Renewal pack for 1 April 2027', body: UI.checklist(p.renewalPack.items.map((x) => ({ state: /READY/.test(x.state) ? 'done' : 'warn', label: esc(x.item), note: esc(x.state) }))) + '<p class="small muted mt-2">Ready items are shared with Elmarie Joubert in the broker room now; the schedule follows the valuation in March.</p>', actions: [{ label: 'Close' }, { label: 'Share ready items with the broker', kind: 'primary', onClick: () => UI.toast('Shared in the broker room (S84): maintenance log, claims history.') }] }); });
  Tally.action('ins:fid', () => UI.toast('Already asked on 16 Dec: quote for R 350 000 fidelity cover from 1 Apr 2027. Tally reminds the chair on 15 Jan if there is no answer.', 'amber'));
  Tally.action('ins:valq', () => { const v = W().valuations.find((x) => x.id === 'VAL-2027-01'); UI.modal.open({ title: 'Valuation quotes (VAL-2027-01)', body: UI.table({ dense: true, columns: [{ label: 'Valuer', render: (q) => esc(UI.name(q.valuer)) }, { label: 'Amount', num: true, render: (q) => UI.money(q.amount) }, { label: 'Turnaround', render: (q) => esc(q.turnaround) }, { label: '', render: (q) => `<span class="small muted">${esc(q.note || '')}</span>` }], rows: v.quotes }) + `<p class="small mt-2">${esc(v.proposal)}. ${UI.ref('TR-2026-12')}</p>`, actions: [{ label: 'Close' }, { label: 'Open the round robin', kind: 'primary', onClick: (c) => { c(); Tally.go('#/S53-resolution/tr-2026-12'); } }] }); });
  Tally.action('ins:update', () => UI.drawer.open({ kicker: 'POL-2026-27', title: 'Update the policy', fields: [{ name: 'premium', label: 'Annual premium (R)', type: 'number', value: W().policy.premium.annual }, { name: 'fid', label: 'Fidelity cover (R)', type: 'number', value: W().policy.fidelity.cover }, { name: 'doc', label: 'Endorsement or schedule', type: 'file' }], submit: 'Save', onSubmit: (v) => { const p = W().policy; p.premium.annual = Number(v.premium); p.fidelity.cover = Number(v.fid); W().fidelityChecks.forEach((f) => { f.cover = Number(v.fid); f.ok = f.cover >= f.minimum; }); UI.toast('Policy updated; the cover checks rerun.'); Tally.refresh(); } }));
})();

/* ---------- S44 Claim (part 8) ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const B = window.TallyBLD;
  const enc = (s) => encodeURIComponent(String(s).toLowerCase());
  const CLAIM_STATES = ['NOTIFIED', 'LODGED', 'ASSESSED', 'APPROVED', 'AOL_SIGNED', 'REPAIRED', 'SETTLED', 'EXCESS_RECOVERED', 'CLOSED'];
  const template = () => { const g = B.clm('CLM-2026-002'); return { steps: g.steps.map((s) => ({ n: s.n, step: s.step, date: null, who: null, detail: '', done: false })), docs: g.documents.map((d) => ({ kind: d.kind.replace(/ INC-2026-031| ER-2026-031|: R18,200 - R2,000 = R16,200| R16,200|, section 9 ceiling/g, ''), state: 'OWED' })) }; };

  Tally.screen({
    id: 'S44-claim', title: 'Claim', defaultParam: 'clm-2026-002',
    journeys: ['J2 The burst geyser: incident S36 → who fixes S37 → <b>claim S44</b> → work orders S38 → payment S29 → claims register S45'],
    concepts: ['Claim (NOTIFIED → LODGED → ASSESSED → APPROVED → AOL_SIGNED → REPAIRED → SETTLED → CLOSED)', 'document checklist', 'claim control account (nets to zero)', 'ExcessRecovery ER-2026-031', 'acceptance of loss (two trustees on a resolution)'],
    persona: 'Anele Dube lodged it and runs it; Lerato Mokoena and Anele signed the AOL; Pieter van Wyk sent the excess request; Elmarie Joubert (broker) works it from her room.',
    rules: ['PMR 23(2)(b) excess payer', 'PMR 25(5) never on the levy account', 'PMR 10(1)(b) two trustees sign', 'PMR 24(3)(b) which fund', 'PMR 31(1) geyser', 'STSMA s13(1)(c)'],
    reads: ['claims CLM-2026-002 (steps, documents, controlAccount, excessRecovery, aol)', 'incidents INC-2026-031', 'workOrders WO-2026-018/019', 'payments PAY-2026-11-08, PAY-2026-12-06', 'policy.excesses'],
    notes: 'The whole geyser claim: section 14\'s geyser burst at 06:40 on 12 Nov and came through section 9\'s ceiling. R 18 200 gross (plumber R 11 800 + ceiling R 6 400) less one R 2 000 excess = R 16 200 from Kudu Mutual. The excess went to Ms Botha by written request with 7 days for proof, <b>not</b> onto her levy account, and Mr Molefe was not charged a second excess. The control account is at R 0.00 since 15 Dec; closing it (at TM-2027-01) writes the final line in the register. Every document is on the checklist with who supplied it; drag another one onto the drop zone.',
    render(ctx) {
      const w = W();
      const c = B.clm(ctx.param) || B.clm('CLM-2026-002');
      const t = template();
      const steps = c.steps && c.steps.length ? c.steps : t.steps;
      const docs = c.documents && c.documents.length ? c.documents : t.docs;
      const er = c.excessRecovery; const aol = c.aol; const ca = c.controlAccount || { entries: [], balance: 0 };
      const inc = B.inc(c.incident);
      const hist = {}; (c.stateHistory || []).forEach((h) => { hist[h.state] = h.at; });
      const curIdx = CLAIM_STATES.indexOf(c.state);
      const wos = w.workOrders.filter((o) => o.claim === c.id);
      const pays = w.payments.filter((p) => p.claim === c.id || (p.basis && p.basis.ref === c.id));
      let run = 0;
      const caRows = ca.entries.map((e) => { run = Math.round((run + e.amount) * 100) / 100; return Object.assign({ run }, e); });
      const progress = `<div class="row" style="gap:4px;flex-wrap:nowrap;overflow:auto">${CLAIM_STATES.map((s, k) => `<div style="flex:1;min-width:92px;padding:8px 10px;border-radius:8px;background:${hist[s] ? 'var(--green-100)' : 'var(--paper)'};border:1px solid ${c.state === s ? 'var(--green-700)' : 'var(--line)'}"><div class="tiny" style="font-weight:700;letter-spacing:.06em">${esc(s.replace(/_/g, ' '))}</div><div class="tiny muted">${hist[s] ? UI.date(String(hist[s]).slice(0, 10), 'short') + (String(hist[s]).length > 11 ? ' ' + UI.time(hist[s]) : '') : k > curIdx ? 'to come' : '—'}</div></div>`).join('')}</div>`;
      const excessTab = er ? `<div class="grid-2">${UI.card({ label: er.id, title: `${UI.money(er.amount)} from ${esc(UI.name(er.payer))} ${UI.badge(er.state)}`, body: UI.dl([['Rule', `${esc(c.excessPayer.rule)}`], ['Wording', esc(c.excessWording || '')], ['Request sent', `${UI.date(er.requestSentOn)} ${er.communication ? UI.ref(er.communication) : ''}`], ['Proof due', `<b>${UI.date(er.proofDueOn)}</b> (7 days)`], ['Options given', (er.options || []).map(esc).join('<br>')], ['Paid', er.paidOn ? `${UI.date(er.paidOn)} with reference <span class="mono">${esc(er.reference)}</span>, before the deadline` : 'not yet'], ['Document', er.document ? UI.docChip(er.document, 'Excess request') : '—']]) })}
          <div class="stack">${UI.callout('green', `<b>Not on her levy account.</b> ${esc(er.notOnLevyAccount)}`)}${c.excessPayer.notCharged ? UI.callout('blue', `<b>One excess per event.</b> ${esc(UI.name('per-jabulani-molefe'))} (section 9, the ceiling below) was not charged a second excess for the resultant damage.`) : ''}${er.proofNote ? UI.callout('amber', esc(er.proofNote)) : ''}</div></div>`
        : UI.empty({ title: 'No excess request yet', text: 'The excess is requested in writing from the owner responsible for the part (PMR 23(2)(b)), with 7 days for proof. It is never posted to the levy account.', action: { label: 'Record the excess request…', action: 'clm:excess', arg: c.id } });
      return UI.pageHeader({ crumbs: ['Building', { label: 'Insurance', go: '#/S43-insurance' }, c.id], kicker: `S44 · claim${c.brokerRef ? ' · broker ' + c.brokerRef : ''}${c.insurerRef ? ' · insurer ' + c.insurerRef : ''}`,
        title: c.id === 'CLM-2026-002' ? 'Geyser burst, section 14 → section 9' : `Claim ${esc(c.id)}: ${esc(c.peril)}`,
        subtitle: !c.draft && c.id !== 'CLM-2026-002' ? `Lodged ${UI.date(c.date)}. ${esc(c.outcome || '')}. Excess paid by ${esc(typeof c.excessPayer === 'string' ? c.excessPayer.replace(/own-(\d\d)/, (m, n) => UI.ownerName('SEC-' + n)) : '')}. Kept five years for the next insurer.` : c.draft ? `Opened from ${UI.ref(c.incident)} on ${UI.date(w.meta.today)}. Lodge it with the broker next.` : `Burst ${UI.date('2026-11-12', 'long')} at 06:40; lodged by ${esc(UI.name(c.lodgedBy))} the same morning. ${esc(c.nextState ? 'Next: ' + c.nextState : '')}.`,
        status: `${UI.badge(c.state)} ${UI.ref(c.incident)} ${wos.map((o) => UI.ref(o.id)).join(' ')} ${aol ? UI.ref(aol.resolution) : ''} ${er ? UI.ref(er.id) : ''}`,
        actions: c.draft && c.state === 'NOTIFIED' ? [{ label: 'Lodge with the broker…', kind: 'primary', action: 'clm:lodge', arg: c.id }, { label: 'Record the excess request…', action: 'clm:excess', arg: c.id }]
          : [{ label: 'Close the claim…', kind: ca.balance === 0 && c.state !== 'CLOSED' && !c.draft ? 'primary' : '', action: 'clm:close', arg: c.id, disabled: c.state === 'CLOSED' }, { label: er ? 'The excess request' : 'Record the excess request…', action: 'clm:excess', arg: c.id }, { label: 'Sign the AOL…', action: 'clm:aol', arg: c.id, disabled: !!aol }, { label: 'Broker room', kind: 'ghost', go: '#/S84-broker' }] }) +
        progress +
        UI.stats([
          { label: 'Gross', value: c.gross ? UI.money(c.gross) : '—', sub: c.grossMadeUpOf ? c.grossMadeUpOf.map((g) => `${esc(g.item.split('(')[0].trim())} ${UI.money(g.amount, { dp: 0 })}`).join(' + ') : 'estimate after the plumber\'s report' },
          { label: 'Excess (one per event)', value: c.excess ? UI.money(c.excess) : '—', tone: 'amber', sub: er ? `${esc(UI.name(er.payer))} · ${er.state === 'PAID' ? 'paid ' + UI.date(er.paidOn, 'short') : 'proof due ' + UI.date(er.proofDueOn, 'short')}` : 'payer by PMR 23(2)(b)' },
          { label: 'Insurer pays', value: c.settlement ? UI.money(c.settlement) : '—', sub: c.settlement ? `${c.id === 'CLM-2026-002' ? 'received ' + UI.date('2026-12-15', 'short') + ' into the' : 'settled into the'} ${c.settlementFund.toLowerCase().replace(/ \(.*/, '')} fund` : '' },
          { label: 'Control account', value: UI.money(ca.balance), dark: true, tone: Math.abs(ca.balance) < 0.005 ? 'green' : 'amber', sub: Math.abs(ca.balance) < 0.005 && ca.entries.length ? 'nets to zero: ready to close' : 'paid out vs due in' },
        ]) +
        `<div class="split mt-3"><div>` + UI.tabs({ id: 's44', active: 'docs', tabs: [
          { id: 'docs', label: 'Documents', count: docs.length, content: UI.table({ dense: true, columns: [
            { label: 'Document', render: (d) => `<b class="small">${esc(d.kind)}</b>${d.fields ? '<div class="tiny muted">notification form fields on file</div>' : ''}` },
            { label: 'From', render: (d) => `<span class="small">${d.by ? esc(UI.name(d.by).replace(' (fictional)', '')) : '—'}</span>` },
            { label: 'On', render: (d) => (d.on ? `<span class="nowrap small">${UI.date(d.on, 'short')}</span>` : '') },
            { label: 'State', render: (d) => UI.badge(d.state === 'OWED' ? 'Owed' : d.state, d.state === 'OWED' ? 'amber' : d.state === 'SENT' ? 'blue' : 'green') },
            { label: '', render: (d) => (d.doc ? UI.docChip(d.doc, 'Open') : '') },
          ], rows: docs }) + `<div class="mt-2">${UI.dropzone({ id: 'clm-doc', title: 'Drop a claim document here', hint: 'photos, the plumber\'s report, a CoC, quotes, invoices · shared with the broker' })}</div>` },
          { id: 'steps', label: 'The 14 steps', count: steps.filter((s) => s.done).length + '/14', content: UI.checklist(steps.map((s) => ({ done: s.done && !s.notApplicable, state: s.notApplicable ? '' : undefined, label: `${s.n}. ${esc(s.step)}${s.notApplicable ? ' <span class="muted small">(not applicable)</span>' : ''}`, note: `${s.date ? UI.date(s.date, 'short') + ' · ' : ''}${s.who ? esc(UI.name(s.who).replace(' (fictional)', '')) + ' · ' : ''}${esc(s.detail || '')}` }))) },
          { id: 'control', label: 'Control account', content: UI.table({ columns: [{ label: 'Date', render: (e) => UI.date(e.date, 'short') }, { label: 'Entry', render: (e) => `${esc(e.text)} ${e.payment ? UI.ref(e.payment) : ''}` }, { label: 'Paid out', num: true, render: (e) => (e.amount > 0 ? UI.money(e.amount) : '') }, { label: 'Received', num: true, render: (e) => (e.amount < 0 ? UI.money(-e.amount) : '') }, { label: 'Balance', num: true, render: (e) => `<b>${UI.money(e.run)}</b>` }], rows: caRows, foot: ['', '<b>At close</b>', '', '', `<b class="pos">${UI.money(ca.balance)}</b>`], empty: 'No money has moved on this claim yet.' }) +
            (ca.at30Nov ? UI.callout('blue', `<b>At 30 Nov (in the month-end pack):</b> paid out ${UI.money(ca.at30Nov.paidOut)}, committed ${UI.money(ca.at30Nov.committed)}, due from the insurer ${UI.money(ca.at30Nov.dueFromInsurer)}, due from the excess payer ${UI.money(ca.at30Nov.dueFromExcessPayer)}. Identity: <span class="mono">${esc(ca.at30Nov.identity)}</span>.`) : '') + (c.settlementFundNote ? UI.callout('amber', `<b>Which fund.</b> ${esc(c.settlementFundNote)}`) : '') },
          { id: 'excess', label: 'Excess', content: excessTab },
          { id: 'aol', label: 'AOL and form', content: aol ? `<div class="grid-2">${UI.card({ label: 'Acceptance of loss', title: `Signed ${UI.date(aol.signedOn, 'short')} by two trustees`, body: UI.dl([['Signatories', aol.signatories.map((s) => esc(UI.name(s))).join(' and ')], ['Authority', `${UI.ref(aol.resolution)} ${UI.rule(aol.rule)}`], ['Sent', `${UI.date(aol.sentOn, 'short')} with ${aol.sentWith.map(esc).join(', ')}`], ['Document', UI.docChip(aol.document, 'Signed AOL')]]) })}${(() => { const f = (docs.find((d) => d.fields) || {}).fields; return f ? UI.card({ label: 'Claim notification form', title: 'As lodged on 12 Nov', body: UI.dl(Object.entries(f).map(([k, v]) => [k.replace(/([A-Z])/g, ' $1').toLowerCase(), esc(String(v))]), { kw: 40 }) }) : ''; })()}</div>` : UI.empty({ title: 'No AOL yet', text: 'The insurer\'s acceptance of loss is signed by two trustees on a resolution (PMR 10(1)(b)) once the claim is approved.' }) },
        ] }) +
        `</div><div class="stack">${inc ? UI.card({ label: 'The incident', title: `${UI.ref(inc.id)} ${UI.badge(inc.state)}`, go: `#/S36-incident/${enc(inc.id)}`, body: `<div class="small">${esc(inc.description)}</div><div class="small muted mt-1">${esc(inc.madeSafe || '')}</div>` }) : ''}
          ${inc && inc.policyAnswer ? UI.card({ label: 'Policy answer', title: 'Covered: geyser and resultant damage', body: `<div class="small">${esc(inc.policyAnswer)}. Responsibility: ${esc(inc.responsibility.rule)}.</div>`, foot: UI.button({ label: 'Who fixes what →', size: 'small', go: '#/S37-who-fixes/geyser' }) }) : ''}
          ${wos.length ? UI.card({ label: 'Geyser journey: work and payment', title: 'Work orders and payments', body: wos.map((o) => `<div class="row between"><span>${UI.ref(o.id)} <span class="small">${esc(o.title.split('(')[0])}</span></span><b>${UI.money(o.amount, { dp: 0 })}</b></div>`).join('') + '<div class="hr"></div>' + pays.map((p) => `<div class="row between"><span>${UI.ref(p.id)} <span class="small">${esc(UI.firstName(p.loadedBy))} → ${esc(UI.firstName(p.releasedBy))}</span></span>${UI.badge(p.state)}</div>`).join(''), foot: UI.button({ label: 'Next: work order WO-2026-018 →', kind: 'primary', size: 'small', go: '#/S38-work-order/wo-2026-018' }) + UI.button({ label: 'Register', size: 'small', go: '#/S45-claims-register' }) }) : ''}
          ${c.brokerRoom ? UI.card({ label: 'Broker room', title: `Shared with ${esc(UI.name(c.brokerRoom.sharedWith))}`, body: UI.checklist(c.brokerRoom.requestsFromBroker.map((r) => ({ done: !!r.answeredOn, label: esc(r.ask), note: `asked ${UI.date(r.on, 'short')} · answered ${esc(r.answeredOn)}` }))) }) : ''}</div></div>`;
    },
    mount(el, ctx) { const z = el.querySelector('#clm-doc'); if (z) z.addEventListener('tally:file', (e) => { const c = B.clm(ctx.param) || B.clm('CLM-2026-002'); c.documents = c.documents && c.documents.length ? c.documents : template().docs; c.documents.push({ kind: e.detail.name, by: Tally.personId(), on: W().meta.today, state: 'RECEIVED', doc: null }); UI.toast(`${esc(e.detail.name)} added to ${c.id} and shared with the broker.`); setTimeout(() => Tally.refresh(), 400); }); },
  });

  Tally.action('clm:lodge', (id) => { const c = B.clm(id); UI.drawer.open({ kicker: id, title: 'Lodge with the broker', subtitle: `${esc(UI.name('org-lynnwood-brokers'))} · ${esc(UI.name('per-elmarie-joubert'))}. The claim form is filled from the incident.`, fields: [{ name: 'estimate', label: 'First estimate (R)', type: 'number' }, { name: 'desc', label: 'Description for the form', type: 'textarea', value: c.peril }, { name: 'photos', label: 'Photos before anything was removed', type: 'file' }], submit: 'Lodge',
    onSubmit: (v) => { c.state = 'LODGED'; c.lodgedOn = W().meta.today; c.lodgedBy = Tally.personId(); c.brokerRef = 'LB-26-' + (4600 + W().claims.length); c.estimate = Number(v.estimate || 0); c.stateHistory.push({ state: 'LODGED', at: W().meta.today }); c.documents = template().docs; c.documents[0].state = v.photos ? 'RECEIVED' : 'OWED'; c.steps = template().steps; c.steps.slice(0, 4).forEach((s) => { s.done = true; s.date = W().meta.today; }); c.brokerRoom = { sharedWith: 'per-elmarie-joubert', since: W().meta.today, requestsFromBroker: [] }; UI.toast(`Lodged: broker reference ${c.brokerRef}. The checklist shows what is still owed.`); Tally.refresh(); } }); });
  Tally.action('clm:excess', (id) => {
    const c = B.clm(id); const w = W();
    if (c.excessRecovery) { const er = c.excessRecovery; UI.modal.open({ title: `Excess request ${er.id}`, body: `<div class="paper" style="padding:26px 32px;font-size:14px"><div class="sample-stamp">SAMPLE</div><p>Dear Ms Botha</p><p>Your geyser burst on 12 November (claim ${esc(c.brokerRef)}). The insurer has approved the claim of ${UI.money(c.gross)} less the excess of <b>${UI.money(er.amount)}</b> per geyser event. Under rule 23(2)(b) of the Prescribed Management Rules the excess is payable by the owner responsible for the geyser. Please send proof of payment within 7 days, by ${UI.date(er.proofDueOn, 'long')}, either:</p><ul>${er.options.map((o) => `<li>${esc(o)}</li>`).join('')}</ul><p>The insurer's approval letter is attached. This amount will not be added to your levy account without your written consent.</p><p>The trustees</p></div>`, actions: [{ label: 'Close' }] }); return; }
    const origin = c.originSection || (c.sectionsAffected.find((s) => s.role === 'ORIGIN') || {}).section;
    const owners = w.people.filter((p) => p.sections && p.sections.length && (p.roles || []).includes('OWNER'));
    const def = origin ? (UI.ownership(origin) || { owners: [] }).owners[0] : owners[0].id;
    const due = new Date(UI.parseDate(w.meta.today).getTime() + 7 * 86400000).toISOString().slice(0, 10);
    UI.drawer.open({ kicker: id, title: 'Record the excess request', subtitle: 'A written request to the owner responsible for the part (PMR 23(2)(b)), with 7 days for proof. Never posted to the levy account (PMR 25(5)).',
      fields: [{ name: 'payer', label: 'Who pays', type: 'select', value: def, options: owners.map((p) => [p.id, `${p.name} · section ${UI.secNo(p.sections[0])}`]) }, { name: 'amount', label: 'Excess (R)', type: 'number', value: 2000 }, { name: 'rule', label: 'Why this owner', type: 'text', value: 'PMR 23(2)(b): the owner responsible for the part the damage relates to' }, { name: 'route', label: 'Ways to pay', type: 'radio', options: [['PAY', 'Pay to the admin account with a claim reference'], ['CONSENT', 'Or consent in writing to a debit on the account']] }, { name: 'letter', label: 'Insurer\'s approval letter', type: 'file' }],
      after: `<p class="small">Proof due <b>${UI.date(due, 'long')}</b>. If it does not come, the matter goes to the trustees' agenda, never to an automatic debit.</p>`, submit: 'Send the request',
      onSubmit: (v) => { const n = Number(v.amount || 0); if (!n) { UI.toast('Enter the excess.', 'amber'); return false; } c.excess = n; c.excessPayer = { person: v.payer, rule: v.rule }; c.excessRecovery = { id: `ER-2026-${id.slice(-3)}`, payer: v.payer, amount: n, requestSentOn: w.meta.today, proofDueOn: due, route: v.route, state: 'REQUESTED', options: ['Pay to the admin account with reference ' + c.id, 'Consent in writing to a debit on the levy account'], notOnLevyAccount: 'Receipted against the claim, never the levy account without written consent or an order (PMR 25(5)).' };
        UI.toast(`Excess request sent to ${esc(UI.name(v.payer))}: ${UI.money(n)}, proof by ${UI.date(due, 'short')}. Today will remind ${esc(UI.firstName(Tally.personId()))} on the day.`); Tally.refresh(); } });
  });
  Tally.action('clm:aol', (id) => UI.modal.open({ title: 'Sign the acceptance of loss', body: UI.callout('amber', '<b>Two trustees on a resolution.</b> The AOL binds the body corporate to the settlement, so it needs a trustee resolution and two signatures (PMR 10(1)(b)). Tally drafts the resolution with the approval letter for a round robin, then both sign.') + '<p class="small muted">The claim must be approved by the insurer first.</p>', actions: [{ label: 'Close' }, { label: 'Draft the round robin', kind: 'primary', onClick: () => UI.toast(`Round robin drafted for ${id}'s AOL.`) }] }));
  Tally.action('clm:close', (id) => {
    const c = B.clm(id); const w = W();
    if (Math.abs((c.controlAccount || {}).balance || 0) > 0.005 || c.draft) { UI.toast('Not yet: the control account must be at zero and every document in.', 'amber'); return; }
    UI.confirm({ title: `Close ${id}?`, body: `<p>The control account is at <b>${UI.money(0)}</b>: ${esc(c.controlAccount.at30Nov ? c.controlAccount.at30Nov.identity : '')}. Closing writes the final entry in the claims register and reports it at TM-2027-01; the documents stay on file for five years for the next insurer.</p>`, confirm: 'Close the claim',
      onConfirm: (cl) => { c.state = 'CLOSED'; c.stateHistory.push({ state: 'CLOSED', at: w.meta.today }); const r = w.claimsRegister.find((x) => x.claim === id); if (r) { r.state = 'CLOSED'; r.outcome = `Settled 15 Dec 2026; closed ${UI.date(w.meta.today, 'short')}`; } const i = B.inc(c.incident); if (i) i.state = 'CLOSED'; cl(); UI.toast(`${id} closed and written to the claims register.`); Tally.go('#/S45-claims-register'); } });
  });
})();

/* ---------- Part 9: S45 Claims register ----------
   Decisions: financial year runs March to February (FY2026/27 = 1 Mar 2026 – 28 Feb 2027), so the
   five-year window is FY2022/23 to FY2026/27. Settlement shown per claim from WORLD.claims.
   CSV export is a real Blob download. "Share with the broker" marks the register shared in Tally.state
   and opens the broker room (S84). The open geyser claim can be closed from here (same rules as S44). */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const B = window.TallyBLD;
  const fyOf = (d) => { const t = UI.parseDate(d); const y = t.getFullYear(); const s = t.getMonth() >= 2 ? y : y - 1; return `FY${s}/${String(s + 1).slice(-2)}`; };
  const FYS = ['FY2022/23', 'FY2023/24', 'FY2024/25', 'FY2025/26', 'FY2026/27'];
  const payerText = (r) => { const p = String(r.excessPayer || ''); const m = p.match(/own-(\d\d)/); return m ? `Owner, section ${Number(m[1])} (${esc(UI.ownerName('SEC-' + m[1]))})` : esc(p.replace(/\s*\(.*\)/, '')); };
  const isOwner = (r) => /own-\d\d/.test(String(r.excessPayer || ''));
  const rows = () => W().claimsRegister.map((r) => Object.assign({}, r, { c: B.clm(r.claim) || {}, fy: fyOf(r.date) })).sort((a, b) => (a.date < b.date ? 1 : -1));

  Tally.screen({
    id: 'S45-claims-register', title: 'Claims register',
    journeys: ['J2 The burst geyser: incident S36 → who fixes S37 → claim S44 → work orders S38 → payment S29 → <b>claims register S45</b> (the last line)', 'Renewal: the five-year history goes to the broker with the renewal pack (S43, S84)', 'Year end: the register feeds the AFS insurance note'],
    concepts: ['claims register (five years)', 'Claim', 'excess payer', 'settlement fund', 'loss ratio'],
    persona: 'Pieter van Wyk keeps it current as the finance trustee; Elmarie Joubert (broker) reads it at renewal; the auditor reads it at year end.',
    rules: ['PMR 26(1)(c)(v)', 'PMR 23(2)(b) excess payer', 'PMR 24(3)(b) which fund', 'PMR 25(5) never on the levy account', 'STSMA s13(1)(c)'],
    reads: ['claimsRegister', 'claims (settlement, settlementFund, incident)', 'policy (insurer, renewalDate)'],
    notes: 'Every claim in the last five financial years, one line each, with who paid the excess and which fund the money went to. Four claims, R65 900 gross; two of them geysers. The geyser claim CLM-2026-002 is settled and its control account is at zero, so it can be closed from here; closing it writes the final line. The CSV downloads for real; sharing puts the register in the broker room ahead of the 1 April renewal.',
    render(ctx) {
      const w = W(); const rs = rows(); const recent = rs.filter((r) => FYS.includes(r.fy));
      const gross = recent.reduce((s, r) => s + (r.gross || 0), 0);
      const exOwn = recent.filter(isOwner).reduce((s, r) => s + (r.excess || 0), 0);
      const exBc = recent.filter((r) => !isOwner(r)).reduce((s, r) => s + (r.excess || 0), 0);
      const settled = recent.reduce((s, r) => s + (r.c.settlement || 0), 0);
      const gey = recent.filter((r) => /geyser/i.test(r.peril));
      const open = rs.filter((r) => r.state !== 'CLOSED');
      const shared = Tally.state.s45Shared;
      const premium = w.policy.premium && (w.policy.premium.annual || w.policy.premium.amount || (typeof w.policy.premium === 'number' ? w.policy.premium : 0));
      return UI.pageHeader({
        crumbs: ['Building', 'Insurance', 'Claims register'], kicker: `S45 · ${esc(w.policy.insurer ? UI.name(w.policy.insurer) : 'Insurer')} · policy ${esc(w.policy.policyNo || '')}`,
        title: 'Claims register', subtitle: `Every claim of the last five financial years (${FYS[0]} to ${FYS[4]}). It goes with the renewal pack on ${UI.date(w.policy.renewalDate, 'long')} and into the AFS insurance note.`,
        actions: ([{ label: 'Download CSV', kind: 'primary', action: 'reg:csv' }, { label: shared ? 'Shared with the broker ✓' : 'Share with the broker', action: 'reg:share' }, { label: 'Insurance', go: '#/S43-insurance' }]),
      })
      + (open.length ? UI.callout('amber', open.map((r) => `<b>${UI.ref(r.claim)} is settled and its control account is at R 0.00.</b> ${esc(r.outcome)}. Close it to write the final line. ${UI.button({ label: 'Close ' + r.claim + '…', kind: 'primary', size: 'small', action: 'reg:close', arg: r.claim })} ${UI.button({ label: 'Open the claim', size: 'small', go: '#/S44-claim/' + r.claim.toLowerCase() })}`).join('<br>')) : UI.callout('green', '<b>No open claims.</b> Every line is closed and the control accounts are at zero.'))
      + UI.stats([
        { label: 'Claims, five years', value: String(recent.length), size: 'xl', sub: `${gey.length} geyser · ${recent.length - gey.length} storm or lightning` },
        { label: 'Gross claimed', value: UI.money(gross, { dp: 0 }), sub: `insurer paid ${UI.money(settled, { dp: 0 })}` },
        { label: 'Excesses', value: UI.money(exOwn + exBc, { dp: 0 }), sub: `owners ${UI.money(exOwn, { dp: 0 })} · body corporate ${UI.money(exBc, { dp: 0 })}` },
        { label: 'Geyser share', value: `${Math.round((gey.length / Math.max(recent.length, 1)) * 100)}%`, tone: gey.length >= 2 ? 'amber' : '', sub: '24 geysers, 9 over ten years old', dark: true },
      ])
      + UI.sectionLabel('The register')
      + UI.table({
        columns: [
          { label: 'Date', render: (r) => `<span class="nowrap">${UI.date(r.date, 'short')} ${String(r.date).slice(0, 4)}</span><div class="tiny muted">${esc(r.fy)}</div>` },
          { label: 'Claim', render: (r) => UI.ref(r.claim) + (r.c.incident ? `<div class="tiny">${UI.ref(r.c.incident)}</div>` : '') + `<div>${UI.badge(r.state)}</div>` },
          { label: 'What happened', render: (r) => `${esc(r.peril)}<div class="tiny muted">${esc(B.secs(r.sections))}</div><div class="tiny">${esc(r.outcome)}</div>` },
          { label: 'Gross', num: true, render: (r) => UI.money(r.gross, { dp: 0 }) },
          { label: 'Excess', num: true, render: (r) => UI.money(r.excess, { dp: 0 }) },
          { label: 'Excess paid by', render: (r) => `<span class="small">${payerText(r)}</span>` },
          { label: 'Settled', num: true, render: (r) => `${UI.money(r.c.settlement || 0, { dp: 0 })}<div class="tiny muted">${esc(String(r.c.settlementFund || '').replace(/ \(.*/, '').toLowerCase())} fund</div>` },
        ],
        rows: rs, rowGo: (r) => '#/S44-claim/' + r.claim.toLowerCase(),
        foot: ['<b>Five years</b>', '', '', `<b>${UI.money(gross, { dp: 0 })}</b>`, `<b>${UI.money(exOwn + exBc, { dp: 0 })}</b>`, '', `<b>${UI.money(settled, { dp: 0 })}</b>`],
      })
      + `<div class="grid-2" style="margin-top:18px">`
      + UI.card({ label: 'By financial year', title: 'Gross claimed', body: UI.bars(FYS.map((f) => ({ label: f.replace('FY20', "'").replace('/', '/'), value: recent.filter((r) => r.fy === f).reduce((s, r) => s + r.gross, 0), tone: f === w.meta.financialYear ? 'now' : '', show: (() => { const v = recent.filter((r) => r.fy === f).reduce((s, r) => s + r.gross, 0); return v ? UI.money(v / 1000, { dp: 1 }) + 'k' : 'none'; })() })), { height: 140 }) + `<p class="tiny muted">FY2023/24 and FY2024/25 had no claims.</p>` })
      + UI.card({ label: 'By peril', title: 'What the money was for', body: UI.hbars([['Geyser burst', /geyser/i], ['Storm (hail)', /storm|hail/i], ['Lightning', /lightning/i]].map(([l, re]) => { const v = recent.filter((r) => re.test(r.peril)).reduce((s, r) => s + r.gross, 0); return { label: l, value: v, show: UI.money(v, { dp: 0 }) }; })) + (premium ? `<p class="small muted">Against a premium of ${UI.money(premium, { dp: 0 })} a year.</p>` : '') + `<p class="small">Two geyser claims in sixteen months is what the broker will ask about. The answer is on S40: nine geysers over ten years old, with replacement in the plan.</p>`, foot: UI.button({ label: 'Geyser components →', size: 'small', go: '#/S40-components' }) })
      + `</div><div class="grid-3" style="margin-top:18px">`
      + UI.card({ label: 'Why it is kept', title: 'Five years, one line each', body: `<p class="small">An insurer at renewal asks for the five-year claims history; without it the scheme is quoted blind. The register is also the source for the insurance note in the annual financial statements (PMR 26(1)(c)(v)).</p>` })
      + UI.card({ label: 'Who paid the excess', title: 'Owner or body corporate', body: `<p class="small">Where the damage relates to a part one owner must maintain, that owner pays the excess (PMR 23(2)(b)): both geysers. Common-property claims carry the excess in the body corporate's books. An owner's excess is never posted to the levy account without written consent (PMR 25(5)).</p>` })
      + UI.card({ label: 'Which fund', title: 'Admin or reserve', body: `<p class="small">Settlements go back to the fund that paid for the repair (PMR 24(3)(b)): the roof and the gate motor to the reserve fund, the geysers to the admin fund.</p>` })
      + `</div>`;
    },
  });

  Tally.action('reg:csv', () => {
    const q = (v) => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
    const head = ['Date', 'Financial year', 'Claim', 'Incident', 'Sections', 'Peril', 'Gross', 'Excess', 'Excess paid by', 'Settlement', 'Fund', 'Outcome', 'State'];
    const lines = rows().map((r) => [r.date, r.fy, r.claim, r.c.incident || '', B.secs(r.sections), r.peril, r.gross, r.excess, String(r.excessPayer || ''), r.c.settlement || '', r.c.settlementFund || '', r.outcome, r.state].map(q).join(','));
    const blob = new Blob(['SAMPLE DATA (fictional scheme)\n' + head.map(q).join(',') + '\n' + lines.join('\n') + '\n'], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'mopanie-gardens-claims-register-5y.csv'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    UI.toast(`Claims register downloaded: ${lines.length} claims.`);
  });
  Tally.action('reg:share', () => {
    if (Tally.state.s45Shared) { Tally.go('#/S84-broker'); return; }
    UI.confirm({ title: 'Share the register with the broker?', body: `<p>${esc(UI.name('per-elmarie-joubert'))} sees the five-year register in the broker room, read-only, for the renewal on ${UI.date(W().policy.renewalDate, 'long')}. Owners' names show as section numbers.</p>`, confirm: 'Share',
      onConfirm: (cl) => { Tally.state.s45Shared = true; cl(); UI.toast('Shared with the broker room.'); Tally.refresh(); } });
  });
  Tally.action('reg:close', (id, el, ctx) => Tally.actions['clm:close'](id, el, ctx));
})();

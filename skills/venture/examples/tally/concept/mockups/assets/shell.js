/* shell.js — the Tally mockup shell: screen registry, hash router, menu, top bar, notes panel, quick capture, doors.
 * Public API (see README.md):
 *   Tally.screen({ id, title, area, journeys, concepts, persona, rules, reads, working, notes, defaultParam, render(ctx), mount(el, ctx) })
 *   Tally.action(name, (arg, el, ctx) => {})      — handlers for data-action="name" data-arg="…"
 *   Tally.go('#/S12-owner-account/sec-07')         — navigate;  Tally.refresh() — re-render the current screen
 *   Tally.state                                    — session state (persona, scheme, notes hidden, tabs, anything a screen wants to keep)
 *   Tally.catalog                                  — every screen id S01–S84 with its title, place and door
 *   Tally.WORKING_APP                              — URL of the steel-thread app
 */
(function () {
  const Tally = { screens: {}, actions: {}, state: {}, WORKING_APP: 'http://localhost:4417/' };
  window.Tally = Tally;

  /* ---------- the catalog: every screen in the concept (concept.md "The product, screen by screen") ---------- */
  const C = (id, title, place, extra) => Object.assign({ id, title, place }, extra || {});
  Tally.catalog = [
    C('S01-today', 'Today', 'today', { working: true }),
    C('S02-schemes', 'My schemes', 'settings'),
    C('S03-tasks', 'Tasks and approvals', 'today'),
    C('S05-setup', 'Scheme set-up', 'settings'),
    C('S06-settings', 'Scheme settings', 'settings'),
    C('S10-levy-roll', 'Levy roll', 'levies', { working: true }),
    C('S11-levy-run', 'Levy run', 'levies', { working: true }),
    C('S12-owner-account', "Owner's account", 'levies', { working: true, defaultParam: 'sec-07' }),
    C('S13-levy-schedule', 'Levy schedule and notice', 'levies'),
    C('S14-special-levy', 'Special levy', 'levies'),
    C('S15-bank-import', 'Bank import', 'bank', { working: true }),
    C('S16-matching', 'Matching', 'bank', { working: true }),
    C('S17-unallocated', 'Unallocated receipts', 'bank', { working: true }),
    C('S18-funds', 'Funds and accounts', 'bank'),
    C('S19-csos-levy', 'CSOS levy', 'bank'),
    C('S20-month-end', 'Month-end', 'bank', { working: true, defaultParam: 'p-2026-11' }),
    C('S21-arrears', 'Arrears', 'arrears', { working: true }),
    C('S22-arrears-file', 'Arrears file', 'arrears', { working: true, defaultParam: 'arr-2026-007' }),
    C('S23-final-notice', 'Final notice', 'arrears', { working: true, defaultParam: 'fn-2026-011' }),
    C('S24-arrangement', 'Payment arrangement', 'arrears', { defaultParam: 'aod-2026-001' }),
    C('S25-csos-application', 'CSOS application', 'arrears', { defaultParam: 'csos-app-2026-001' }),
    C('S26-clearance', 'Clearance', 'arrears', { defaultParam: 'clr-2026-001' }),
    C('S27-collection-policy', 'Collection policy and interest', 'arrears'),
    C('S28-payments', 'Payments', 'payments'),
    C('S29-payment', 'Payment', 'payments', { working: true, defaultParam: 'pay-2026-12-10' }),
    C('S30-delegations', 'Delegations and mandate', 'payments'),
    C('S31-budget', 'Budget', 'plan'),
    C('S32-reserve-test', 'Reserve test', 'plan'),
    C('S33-plan', '10-year plan', 'plan'),
    C('S34-plan-item', 'Plan item', 'plan'),
    C('S35-maintenance', 'Maintenance', 'maintenance'),
    C('S36-incident', 'Incident', 'maintenance', { defaultParam: 'inc-2026-031' }),
    C('S37-who-fixes', 'Who fixes what', 'maintenance'),
    C('S38-work-order', 'Work order', 'maintenance'),
    C('S39-contractors', 'Contractors', 'maintenance'),
    C('S40-components', 'Components', 'maintenance'),
    C('S41-repair-demand', 'Repair demand', 'maintenance', { defaultParam: 'rd-2026-001' }),
    C('S42-improvement', 'Improvement', 'maintenance'),
    C('S43-insurance', 'Insurance', 'insurance'),
    C('S44-claim', 'Claim', 'insurance', { defaultParam: 'clm-2026-002' }),
    C('S45-claims-register', 'Claims register', 'insurance'),
    C('S46-meetings', 'Meetings', 'meetings'),
    C('S47-agm-builder', 'AGM builder', 'meetings'),
    C('S48-notice', 'Notice', 'meetings'),
    C('S49-attendance', 'Proxies and attendance', 'meetings'),
    C('S50-meeting-room', 'Meeting room', 'meetings'),
    C('S51-minutes', 'Minutes', 'meetings'),
    C('S52-resolutions', 'Resolution register', 'meetings'),
    C('S53-resolution', 'Resolution', 'meetings'),
    C('S54-trustee-meeting', 'Trustee meeting', 'meetings'),
    C('S55-rules', 'Rules library', 'rules'),
    C('S56-rule-change', 'Rule change', 'rules'),
    C('S57-consents', 'Consents', 'rules'),
    C('S58-conduct-case', 'Conduct case', 'rules'),
    C('S59-disputes', 'Disputes', 'rules'),
    C('S60-ask', 'Ask (rules assistant)', 'rules'),
    C('S61-year', 'The year', 'records'),
    C('S62-csos-return', 'CSOS return', 'records'),
    C('S63-audit-pack', 'Audit pack', 'records'),
    C('S64-tax', 'Tax', 'records'),
    C('S65-documents', 'Documents', 'records'),
    C('S66-access-requests', 'Access requests', 'records'),
    C('S67-registers', 'Registers', 'records'),
    C('S68-owners', 'Owners', 'owners'),
    C('S69-send', 'Send', 'owners'),
    C('S70-questions', 'Owner questions', 'owners'),
    C('S71-owner-home', 'Owner home', 'portal', { door: 'portal' }),
    C('S72-owner-statement', 'My statement', 'portal', { door: 'portal' }),
    C('S73-owner-report', 'Report a problem', 'portal', { door: 'portal' }),
    C('S74-owner-documents', 'Documents', 'portal', { door: 'portal' }),
    C('S75-owner-meeting', 'Meeting', 'portal', { door: 'portal' }),
    C('S76-tenant-home', 'Tenant home', 'portal', { door: 'portal' }),
    C('S77-handover', 'Handover', 'handover'),
    C('S78-agent', 'Agent overview', 'agent'),
    C('S79-agent-mandate', 'Mandate', 'agent'),
    C('S80-agent-approvals', 'Agent approvals', 'agent'),
    C('S81-agent-money', 'Our money', 'agent'),
    C('S82-bookkeeper', "Bookkeeper's workbench", 'bookkeeper', { door: 'bookkeeper' }),
    C('S83-auditor', 'Audit room', 'auditor', { door: 'auditor' }),
    C('S84-broker', 'Broker room', 'broker', { door: 'broker' }),
  ];
  Tally.cat = (id) => Tally.catalog.find((c) => c.id === id);

  /* ---------- the menu (concept.md "Information architecture") ---------- */
  Tally.places = {
    today: { label: 'Today', group: null, home: 'S01-today', q: 'Where are we, what matters, what next?' },
    levies: { label: 'Levies', group: 'Money', home: 'S10-levy-roll', q: 'What does each owner owe, and on what basis?' },
    bank: { label: 'Bank', group: 'Money', home: 'S15-bank-import', q: 'Who paid, what is unmatched, do the books agree?' },
    arrears: { label: 'Arrears', group: 'Money', home: 'S21-arrears', q: 'Who is behind, what was done, what next?' },
    payments: { label: 'Payments', group: 'Money', home: 'S28-payments', q: 'What is going out, on what basis, who released it?' },
    plan: { label: 'Plan', group: 'Money', home: 'S31-budget', q: 'What will the year cost, what will the building need, is the reserve enough?' },
    maintenance: { label: 'Maintenance', group: 'Building', home: 'S35-maintenance', q: 'What is broken, whose is it, who is fixing it?' },
    insurance: { label: 'Insurance', group: 'Building', home: 'S43-insurance', q: 'Are we properly insured, and where is each claim?' },
    meetings: { label: 'Meetings', group: 'Governance', home: 'S46-meetings', q: 'Was it decided properly, and is it done?' },
    rules: { label: 'Rules', group: 'Governance', home: 'S55-rules', q: 'What do the rules say, and are we applying them fairly?' },
    records: { label: 'Records', group: 'Governance', home: 'S61-year', q: 'What is due, and can we prove it?' },
    owners: { label: 'Owners', group: 'People', home: 'S68-owners', q: 'Who owns and lives here, and what have we told them?' },
    agent: { label: 'Agent', group: 'People', home: 'S78-agent', q: 'Is the agent doing what we pay for, with our money in sight?', oversightOnly: true },
    handover: { label: 'Handover', group: 'People', home: 'S77-handover', q: 'What must the next trustee know?' },
    settings: { label: 'Settings', group: null, home: 'S06-settings', q: 'How is this scheme set up?' },
    portal: { label: 'Owner & tenant portal', door: true, home: 'S71-owner-home' },
    bookkeeper: { label: 'Bookkeeper room', door: true, home: 'S82-bookkeeper' },
    auditor: { label: 'Audit room', door: true, home: 'S83-auditor' },
    broker: { label: 'Broker room', door: true, home: 'S84-broker' },
  };
  Tally.menu = [
    { group: null, places: ['today'] },
    { group: 'Money', places: ['levies', 'bank', 'arrears', 'payments', 'plan'] },
    { group: 'Building', places: ['maintenance', 'insurance'] },
    { group: 'Governance', places: ['meetings', 'rules', 'records'] },
    { group: 'People', places: ['owners', 'agent', 'handover'] },
    { group: null, places: ['settings'] },
  ];
  Tally.doors = [
    { id: 'trustee', label: 'Trustee workbench', home: 'S01-today', sub: 'Lerato, Pieter, Anele' },
    { id: 'portal', label: 'Owner & tenant portal', home: 'S71-owner-home', sub: 'Mr Molefe, Mr Naidoo, Ms Mahlangu' },
    { id: 'bookkeeper', label: 'Bookkeeper room', home: 'S82-bookkeeper', sub: 'Kgomotso Ledwaba' },
    { id: 'auditor', label: 'Audit room', home: 'S83-auditor', sub: 'Refilwe Sebego CA(SA)' },
    { id: 'broker', label: 'Broker room', home: 'S84-broker', sub: 'Elmarie Joubert' },
  ];

  /* ---------- people you can be ---------- */
  Tally.personas = {
    finance: { id: 'per-pieter-vanwyk', label: 'Pieter van Wyk', role: 'Finance trustee', sec: 5 },
    chair: { id: 'per-lerato-mokoena', label: 'Lerato Mokoena', role: 'Chair', sec: 21 },
    maintenance: { id: 'per-anele-dube', label: 'Anele Dube', role: 'Maintenance trustee', sec: 16 },
    oversight: { id: 'per-jabu-ngcobo', label: 'Jabu Ngcobo', role: 'Chair, Protea Place', oversightOnly: true },
  };
})();

/* ---------- state, registry, router ---------- */
(function () {
  const Tally = window.Tally;
  const UI = window.UI;
  const esc = UI.esc;
  const store = {
    get(k, d) { try { const v = localStorage.getItem('tally.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('tally.' + k, JSON.stringify(v)); } catch (e) { /* file:// without storage */ } },
  };
  Tally.store = store;
  Tally.state = { persona: store.get('persona', 'finance'), scheme: store.get('scheme', 'MOPANIE'), notesHidden: store.get('notesHidden', false), tabs: store.get('tabs', {}), door: 'trustee', portalWho: store.get('portalWho', 'owner') };
  Tally.setState = (patch, persist) => { Object.assign(Tally.state, patch); (persist || []).forEach((k) => store.set(k, Tally.state[k])); };

  /** register a screen. Required: id (catalog id), render(ctx) → html string. Optional: mount(el, ctx) for custom wiring after render. */
  Tally.screen = (def) => {
    if (!def || !def.id) throw new Error('Tally.screen needs an id');
    const cat = Tally.cat(def.id);
    if (!cat) console.warn('Screen id not in the concept catalog:', def.id);
    Tally.screens[def.id] = Object.assign({ journeys: [], concepts: [], rules: [], reads: [], working: cat ? !!cat.working : false }, def);
  };
  /** register an action handler for data-action="name" */
  Tally.action = (name, fn) => { Tally.actions[name] = fn; };
  Tally.go = (hash) => { if (location.hash === hash) Tally.refresh(); else location.hash = hash; };
  Tally.parseHash = () => {
    const raw = (location.hash || '').replace(/^#\/?/, '');
    const parts = raw.split('/').filter(Boolean).map((p) => { try { return decodeURIComponent(p); } catch (e) { return p; } });
    return { id: parts[0] || 'S01-today', params: parts.slice(1) };
  };
  Tally.oversight = () => Tally.state.scheme === 'PROTEA';
  Tally.personId = () => (Tally.oversight() ? Tally.personas.oversight.id : (Tally.personas[Tally.state.persona] || Tally.personas.finance).id);
  Tally.schemeCrumb = () => `<a href="#/S01-today">${Tally.oversight() ? 'Protea Place' : 'Mopanie Gardens'}</a><span class="sep">·</span><span>FY2026/27</span>`;
  Tally.ownerFile = (id) => { const n = parseInt(id.slice(1), 10); if (n >= 28 && n <= 34) return 'screens/payments-plan.js'; if (n >= 35 && n <= 45) return 'screens/building.js'; if (n >= 46 && n <= 60) return 'screens/governance.js'; if (n >= 61 && n <= 67) return 'screens/records.js'; if (n >= 68 && n <= 77) return 'screens/people-portal.js'; if (n >= 78) return 'screens/agent-rooms.js'; if (n <= 6) return 'screens/global.js'; if (n <= 14) return 'screens/levies.js'; if (n <= 20) return 'screens/bank.js'; return 'screens/arrears.js'; };
  Tally.routeOf = (id) => { const d = Tally.screens[id]; const c = Tally.cat(id) || {}; const p = (d && d.defaultParam) || c.defaultParam; return `#/${id}${p ? '/' + p : ''}`; };

  Tally.ctx = () => {
    const r = Tally.parseHash();
    return { W: window.WORLD, id: r.id, params: r.params, param: r.params[0] || (Tally.screens[r.id] && Tally.screens[r.id].defaultParam) || (Tally.cat(r.id) || {}).defaultParam || null,
      persona: Tally.oversight() ? 'oversight' : Tally.state.persona, personId: Tally.personId(), oversight: Tally.oversight(), state: Tally.state, go: Tally.go, refresh: Tally.refresh,
      sectionId() { const p = (this.param || '').toUpperCase(); return /^SEC-\d\d$/.test(p) ? p : null; } };
  };

  /* ---------- render ---------- */
  Tally.refresh = () => Tally.render(true);
  Tally.render = (keepScroll) => {
    const ctx = Tally.ctx();
    const cat = Tally.cat(ctx.id) || { id: ctx.id, title: ctx.id, place: 'today' };
    const def = Tally.screens[ctx.id];
    const door = cat.door || 'trustee';
    Tally.state.door = door;
    document.body.dataset.door = door;
    Tally.renderTopbar(ctx, cat);
    const side = document.getElementById('sidebar');
    const main = document.getElementById('main');
    if (door === 'trustee') { side.style.display = ''; side.innerHTML = Tally.renderMenu(ctx, cat); main.classList.remove('door'); } else { side.style.display = 'none'; main.classList.add('door'); }
    const content = document.getElementById('content');
    let html = '';
    try {
      html = def ? def.render(ctx) : Tally.placeholder(cat);
    } catch (e) {
      Tally.reportError(e, ctx.id);
      html = `<div class="card card-pad">${UI.callout('red', `<b>This screen failed to draw.</b> ${esc(e.message)}`)}</div>`;
    }
    const doorBar = door === 'trustee' ? '' : Tally.renderDoorBar(door, cat);
    const oversightNote = ctx.oversight && door === 'trustee' && !['agent', 'today', 'settings'].includes(cat.place) ? `<div class="mb-2">${UI.callout('blue', '<b>Protea Place runs in oversight mode with light data.</b> Tally holds its agent, money and approvals (Today, S78–S81). This place shows Mopanie Gardens, the worked self-managed example.')}</div>` : '';
    const workBar = cat.working || (def && def.working) ? `<div class="row between mb-1" style="margin-top:-6px"><span></span><span class="row">${UI.working(true)}<a class="btn small ghost" href="${Tally.WORKING_APP}" target="_blank" rel="noopener" title="Start it first: node apps/tally/server.mjs">Open in the working app ↗</a></span></div>` : '';
    content.innerHTML = doorBar + `<div class="${door === 'trustee' ? '' : 'door-inner'}">${workBar}${oversightNote}${html}</div>`;
    document.getElementById('notes').innerHTML = Tally.renderNotes(ctx, cat, def);
    document.body.classList.toggle('notes-hidden', !!Tally.state.notesHidden);
    document.getElementById('notes-toggle').textContent = Tally.state.notesHidden ? 'Show notes' : 'Hide notes';
    document.title = `${(def && def.title) || cat.title} · Tally (sample)`;
    UI.wireDropzones(content);
    if (def && def.mount) { try { def.mount(content, ctx); } catch (e) { Tally.reportError(e, ctx.id + ' mount'); } }
    if (!keepScroll) window.scrollTo(0, 0);
  };

  Tally.placeholder = (cat) => {
    const place = Tally.places[cat.place] || {};
    return UI.pageHeader({ crumbs: [place.group, place.label].filter(Boolean), kicker: cat.id, title: esc(cat.title) }) +
      `<div class="placeholder"><div class="display" style="font-size:28px">To be drawn</div>
      <p class="mt-2 muted" style="max-width:620px">This screen is in the concept and in the menu, but has not been drawn yet. It will be drawn in <span class="mono">${esc(Tally.ownerFile(cat.id))}</span> with <span class="mono">Tally.screen({ id: '${esc(cat.id)}', … })</span>.</p>
      ${place.q ? `<p class="mt-2"><b>The question this place answers:</b> ${esc(place.q)}</p>` : ''}
      <div class="row mt-3">${UI.button({ label: '← Back to Today', go: '#/S01-today' })}${place.home && place.home !== cat.id ? UI.button({ label: `${esc(place.label)} home`, go: Tally.routeOf(place.home) }) : ''}</div></div>`;
  };

  Tally.reportError = (e, where) => {
    console.error(where, e);
    const box = document.getElementById('js-errors');
    if (box) { box.classList.add('has'); box.insertAdjacentHTML('beforeend', `<div>JS ERROR [${esc(where || '')}]: ${esc(e && (e.stack || e.message) || e)}</div>`); }
  };
})();

/* ---------- top bar, menu, door bar, notes ---------- */
(function () {
  const Tally = window.Tally;
  const UI = window.UI;
  const esc = UI.esc;

  Tally.renderTopbar = (ctx, cat) => {
    const W = window.WORLD; const door = Tally.state.door;
    const personaOpts = ctx.oversight
      ? `<option value="oversight" selected>Jabu Ngcobo · Chair</option>`
      : ['finance', 'chair', 'maintenance'].map((k) => `<option value="${k}" ${Tally.state.persona === k ? 'selected' : ''}>${esc(Tally.personas[k].label)} · ${esc(Tally.personas[k].role)}</option>`).join('');
    const doorWho = { portal: Tally.state.portalWho === 'tenant' ? 'Palesa Mahlangu · Tenant, section 7' : Tally.state.portalWho === 'landlord' ? 'Suresh Naidoo · Owner, section 7' : 'Jabulani Molefe · Owner, section 9', bookkeeper: 'Kgomotso Ledwaba · Bookkeeper', auditor: 'Refilwe Sebego · Auditor', broker: 'Elmarie Joubert · Broker' }[door];
    document.getElementById('topbar').innerHTML = `
      <div class="brand"><div class="mark">T</div><div class="word">Tally</div><div class="tier">${ctx.oversight ? 'Oversight' : 'Self-managed'}</div></div>
      <label class="tb-select" title="Switch scheme (S02)"><span class="k">Scheme</span><select data-shell="scheme">
        <option value="MOPANIE" ${!ctx.oversight ? 'selected' : ''}>Mopanie Gardens · 24 units · self-managed</option>
        <option value="PROTEA" ${ctx.oversight ? 'selected' : ''}>Protea Place · 16 units · oversight (agent)</option></select></label>
      ${door === 'trustee' ? `<label class="tb-select" title="Who you are: switching changes Today"><span class="k">You are</span><select data-shell="persona">${personaOpts}</select></label>`
        : `<div class="tb-select" style="cursor:default"><span class="k">Signed in as</span><b style="font-size:13.5px">${esc(doorWho || '')}</b></div>`}
      <label class="tb-select" title="Front doors on the same records"><span class="k">Door</span><select data-shell="door">${Tally.doors.map((d) => `<option value="${d.id}" ${door === d.id ? 'selected' : ''}>${esc(d.label)}</option>`).join('')}</select></label>
      <div class="tb-date"><b>Today</b>${esc(W.meta.todayLabel)}</div>
      <div class="tb-spacer"></div>
      ${door === 'trustee' ? `<input class="tb-search" data-shell="search" placeholder="Search: section 7, TM-2026-11/3, R2 030…">` : ''}
      ${door === 'trustee' ? `<div style="position:relative"><button class="btn new" data-action="shell:new-menu"><span class="plus">+</span> New</button>
        <div class="menu-pop" id="new-menu">
          <button data-action="shell:new" data-arg="payment"><b>Payment</b><span class="mi-sub">load for a second trustee</span></button>
          <button data-action="shell:new" data-arg="incident"><b>Incident</b><span class="mi-sub">something broke</span></button>
          <button data-action="shell:new" data-arg="note"><b>Note</b><span class="mi-sub">a call, a conversation</span></button>
          <button data-action="shell:new" data-arg="question"><b>Owner question</b><span class="mi-sub">record and assign</span></button>
          <button data-action="shell:new" data-arg="upload"><b>Upload</b><span class="mi-sub">statement, invoice, letter</span></button>
        </div></div>` : ''}`;
  };

  const placeCount = (place) => {
    const W = window.WORLD;
    try {
      if (place === 'bank') return (W.unallocatedReceipts || []).filter((u) => u.state !== 'ALLOCATED').length;
      if (place === 'arrears') return ((W.ageAnalyses['2026-12-17'] || {}).rows || []).filter((r) => r.total > 0.005).length;
      if (place === 'payments') return (W.payments || []).filter((p) => p.state === 'APPROVED').length;
      if (place === 'today') return (W.tasks || []).filter((t) => t.owner === Tally.personId() && t.state === 'OPEN' && t.priority === 'NOW').length;
      if (place === 'agent') return Tally.oversight() ? ((W.oversight.approvals || []).filter((a) => a.state === 'AWAITING_RELEASE').length) : 0;
    } catch (e) { return 0; }
    return 0;
  };

  Tally.renderMenu = (ctx, cat) => {
    let html = '';
    for (const g of Tally.menu) {
      if (g.group) html += `<div class="nav-group">${esc(g.group)}</div>`;
      for (const pid of g.places) {
        const p = Tally.places[pid];
        if (p.oversightOnly && !ctx.oversight) continue;
        const active = cat.place === pid;
        const n = placeCount(pid);
        html += `<a class="nav-item${active ? ' active' : ''}" href="${Tally.routeOf(p.home)}">${esc(p.label)}${n ? `<span class="count">${n}</span>` : ''}</a>`;
        if (active) {
          const subs = Tally.catalog.filter((c) => c.place === pid);
          html += `<div class="nav-sub">${subs.map((c) => `<a class="${c.id === cat.id ? 'active' : ''}" href="${Tally.routeOf(c.id)}"><span class="sid">${c.id.slice(0, 3)}</span>${esc(c.title)}${c.working ? '<span class="live" title="Working in the steel thread">●</span>' : !Tally.screens[c.id] ? '<span class="todo" title="To be drawn">…</span>' : ''}</a>`).join('')}</div>`;
        }
      }
    }
    html += `<div class="nav-group">Separate doors</div>`;
    html += Tally.doors.filter((d) => d.id !== 'trustee').map((d) => `<a class="nav-item" href="${Tally.routeOf(d.home)}" style="font-size:13px">${esc(d.label)} <span style="margin-left:auto;color:#6f9583">↗</span></a>`).join('');
    const drawn = Tally.catalog.filter((c) => Tally.screens[c.id]).length;
    html += `<div class="nav-foot">${drawn} of ${Tally.catalog.length} screens drawn · ● works in the steel thread<br>Sample data. Mopanie Gardens is fictional.</div>`;
    return html;
  };

  Tally.renderDoorBar = (door, cat) => {
    const ctxLinks = door === 'portal'
      ? Tally.catalog.filter((c) => c.door === 'portal').map((c) => `<a class="${c.id === cat.id ? 'active' : ''}" href="${Tally.routeOf(c.id)}">${esc(c.title)}</a>`).join('')
      : `<a class="active" href="${Tally.routeOf(cat.id)}">${esc(cat.title)}</a>`;
    const who = door === 'portal' ? `<select data-shell="portal-who" class="input" style="width:auto;padding:4px 8px;font-size:12.5px">
        <option value="owner" ${Tally.state.portalWho === 'owner' ? 'selected' : ''}>Mr Molefe (owner, section 9)</option>
        <option value="landlord" ${Tally.state.portalWho === 'landlord' ? 'selected' : ''}>Mr Naidoo (landlord, section 7)</option>
        <option value="tenant" ${Tally.state.portalWho === 'tenant' ? 'selected' : ''}>Ms Mahlangu (tenant, section 7)</option></select>` : '';
    return `<div class="door-bar" style="margin:-26px -34px 22px"><span class="kicker" style="margin:0 8px 0 0">${esc((Tally.places[cat.place] || {}).label || '')}</span>${ctxLinks}<span class="who">${who}</span><a href="#/S01-today" class="btn small">← Trustee workbench</a></div>`;
  };

  Tally.renderNotes = (ctx, cat, def) => {
    const d = def || {};
    const place = Tally.places[cat.place] || {};
    const list = (arr) => (arr && arr.length ? `<ul>${arr.map((x) => `<li>${x}</li>`).join('')}</ul>` : '<div class="muted">—</div>');
    const working = cat.working || d.working;
    return `<button class="btn small ghost n-hide" data-action="shell:toggle-notes">Hide ✕</button>
      <div class="n-id">${esc(cat.id)}${cat.door ? ' · own door' : ''}</div>
      <div class="n-title">${esc(d.title || cat.title)}</div>
      <div class="muted small mt-1">${esc([place.group, place.label].filter(Boolean).join(' › '))}</div>
      <div class="mt-2">${def ? UI.working(working) : '<span class="drawn-pill">To be drawn</span>'}</div>
      ${working ? `<div class="mt-1 small"><a href="${Tally.WORKING_APP}" target="_blank" rel="noopener">Open in the working app ↗</a><div class="muted tiny">The steel thread lives in <span class="mono">apps/tally</span>; start it with <span class="mono">node apps/tally/server.mjs</span> (port 4417).</div></div>` : ''}
      ${def ? `
      <h4>Journeys</h4>${list(d.journeys)}
      <h4>Concepts</h4><div class="chips">${(d.concepts || []).map((c) => `<span class="chip">${esc(c)}</span>`).join('') || '<span class="muted">—</span>'}</div>
      <h4>Persona</h4><div class="n-text">${d.persona || '—'}</div>
      <h4>Rules that apply</h4><div class="chips">${(d.rules || []).map((r) => UI.rule(r)).join('') || '<span class="muted">—</span>'}</div>
      <h4>What is behind it</h4>${list((d.reads || []).map((r) => `<span class="mono tiny">WORLD.${esc(r)}</span>`))}
      ${d.notes ? `<h4>Notes</h4><div class="n-text">${d.notes}</div>` : ''}` : `<h4>The question</h4><div class="n-text">${esc(place.q || '')}</div><h4>Who draws it</h4><div class="mono tiny">${esc(Tally.ownerFile(cat.id))}</div>`}
      <h4>Sample data</h4><div class="muted tiny">${esc(window.WORLD.meta.banner)}</div>`;
  };
})();

/* ---------- events, quick capture, start ---------- */
(function () {
  const Tally = window.Tally;
  const UI = window.UI;
  const esc = UI.esc;

  document.addEventListener('click', (e) => {
    const actEl = e.target.closest('[data-action]');
    if (actEl && !actEl.disabled) {
      e.preventDefault();
      const name = actEl.dataset.action; const fn = Tally.actions[name];
      if (fn) { try { fn(actEl.dataset.arg, actEl, Tally.ctx()); } catch (err) { Tally.reportError(err, 'action ' + name); } }
      else if (name) UI.toast(`“${esc(name)}” is drawn only in this mockup`, 'amber');
      return;
    }
    const tab = e.target.closest('[data-tab]');
    if (tab) {
      const bar = tab.closest('[data-tabs]'); const id = bar.dataset.tabs;
      bar.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t === tab));
      const panels = bar.nextElementSibling;
      if (panels) panels.querySelectorAll(':scope > .tab-panel').forEach((p) => p.classList.toggle('active', p.dataset.panel === tab.dataset.tab));
      if (id) { Tally.state.tabs[id] = tab.dataset.tab; Tally.store.set('tabs', Tally.state.tabs); }
      return;
    }
    const goEl = e.target.closest('[data-go]');
    if (goEl && !e.target.closest('a[href], button, input, select, label')) { Tally.go(goEl.dataset.go); return; }
    if (!e.target.closest('#new-menu') && !e.target.closest('[data-action="shell:new-menu"]')) { const m = document.getElementById('new-menu'); if (m) m.classList.remove('open'); }
  });

  document.addEventListener('change', (e) => {
    const s = e.target.closest('[data-shell]'); if (!s) return;
    const k = s.dataset.shell;
    if (k === 'persona') { Tally.setState({ persona: s.value }, ['persona']); UI.toast(`You are now ${esc(Tally.personas[s.value].label)} (${esc(Tally.personas[s.value].role)})`); Tally.go('#/S01-today'); }
    if (k === 'scheme') { Tally.setState({ scheme: s.value }, ['scheme']); UI.toast(s.value === 'PROTEA' ? 'Protea Place: oversight mode, with the managing agent' : 'Mopanie Gardens: self-managed'); Tally.go('#/S01-today'); Tally.refresh(); }
    if (k === 'door') { const d = Tally.doors.find((x) => x.id === s.value); Tally.go(Tally.routeOf(d.home)); }
    if (k === 'portal-who') { Tally.setState({ portalWho: s.value }, ['portalWho']); Tally.go(s.value === 'tenant' ? '#/S76-tenant-home' : '#/S71-owner-home'); Tally.refresh(); }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { UI.drawer.close(); UI.modal.close(); }
    const s = e.target.closest && e.target.closest('[data-shell="search"]');
    if (s && e.key === 'Enter') {
      const q = s.value.trim(); if (!q) return;
      const up = q.toUpperCase();
      const secM = q.match(/^(section|sec|unit|mg)\s*0?(\d{1,2})$/i) || q.match(/^0?(\d{1,2})$/);
      const href = UI.refHref(up) || UI.refHref(q);
      if (secM) { const n = Number(secM[secM.length - 1]); if (n >= 1 && n <= 24) { Tally.go(`#/S12-owner-account/sec-${String(n).padStart(2, '0')}`); return; } }
      if (href) { Tally.go(href); return; }
      const person = window.WORLD.people.find((p) => p.name.toLowerCase().includes(q.toLowerCase()) && p.sections && p.sections.length);
      if (person) { Tally.go(`#/S12-owner-account/${person.sections[0].toLowerCase()}`); return; }
      UI.toast(`Nothing found for “${esc(q)}”. Try a section number, an owner's name or a record id.`, 'amber');
    }
  });

  window.addEventListener('hashchange', () => Tally.render());

  /* built-in actions */
  Tally.action('shell:toggle-notes', () => { Tally.setState({ notesHidden: !Tally.state.notesHidden }, ['notesHidden']); document.body.classList.toggle('notes-hidden', Tally.state.notesHidden); document.getElementById('notes-toggle').textContent = Tally.state.notesHidden ? 'Show notes' : 'Hide notes'; });
  Tally.action('shell:new-menu', () => document.getElementById('new-menu').classList.toggle('open'));
  Tally.action('ui:doc', (arg) => UI.openDoc(arg));
  Tally.action('shell:new', (kind) => { document.getElementById('new-menu').classList.remove('open'); Tally.quickCapture(kind); });

  /* quick capture: each form changes the in-memory world and shows a toast */
  Tally.quickCapture = (kind) => {
    const W = window.WORLD; const me = Tally.personId();
    const secOpts = W.sections.map((s) => [s.id, `Section ${s.number} · ${UI.ownerName(s.id)}`]);
    const today = W.meta.today;
    if (kind === 'payment') {
      const lines = W.budgetLines.filter((b) => b.kind !== 'INCOME').map((b) => [b.id, b.name]);
      UI.drawer.open({ kicker: 'New · payment', title: 'Load a payment', subtitle: 'You load it; a different trustee releases it (D1, PMR 21(3)(g)). Nothing goes out on one signature.',
        fields: [
          { name: 'payee', label: 'Payee', type: 'select', options: W.contractors.map((c) => [c.id, c.name]).concat([['org-city-tshwane', 'City of Tshwane'], ['org-csos', 'CSOS']]) },
          { name: 'amount', label: 'Amount (R)', type: 'number', step: '0.01', placeholder: '0.00', required: true },
          { name: 'basis', label: 'Funding basis', type: 'radio', options: [['BUDGET_LINE', 'A budget line (admin fund)'], ['CLAIM', 'An insurer-approved claim'], ['PLAN_ITEM', 'A plan item + resolution (reserve fund)'], ['URGENT', 'An urgent reserve resolution (PMR 24(5))']] },
          { name: 'line', label: 'Budget line', type: 'select', options: lines },
          { name: 'description', label: 'What for', type: 'text', placeholder: 'e.g. Replace gate motor capacitor, invoice GW-1182' },
          { name: 'invoice', label: 'Invoice', type: 'file' },
        ], submit: 'Load for release',
        onSubmit(v) {
          const amt = Number(v.amount || 0);
          if (!amt) { UI.toast('Enter an amount', 'red'); return false; }
          const n = W.payments.filter((p) => p.id.startsWith('PAY-2026-12-')).length + 1;
          const id = `PAY-2026-12-${String(n).padStart(2, '0')}`;
          W.payments.push({ id, account: 'BA-ADMIN', date: today, payee: v.payee, amount: amt, line: v.line, basis: { kind: v.basis, ref: v.line }, delegation: amt <= 15000 ? 'D1' : null, loadedBy: me, releasedBy: null, state: amt <= 15000 ? 'APPROVED' : 'PROPOSED', description: v.description || 'Payment', waitingFor: 'a second trustee', captured: true });
          UI.toast(amt <= 15000 ? `${id} loaded: ${UI.money(amt)} to ${esc(UI.name(v.payee))}. Waiting for a second trustee.` : `${id} is over the R15 000 delegation (D1): it goes to a trustee resolution first.`, amt <= 15000 ? 'green' : 'amber');
          Tally.refresh();
        } });
    } else if (kind === 'incident') {
      UI.drawer.open({ kicker: 'New · incident', title: 'Report an incident', subtitle: 'Water or electrical? Make it safe first: isolator off, mains closed.',
        fields: [
          { name: 'title', label: 'What happened', type: 'text', required: true, placeholder: 'e.g. Water dripping from the ceiling in the block B stairwell' },
          { name: 'origin', label: 'Where it started', type: 'select', options: [['COMMON', 'Common property']].concat(secOpts) },
          { name: 'urgency', label: 'Urgency', type: 'radio', options: [['EMERGENCY', 'Emergency: water, electrical, security'], ['URGENT', 'Urgent: this week'], ['ROUTINE', 'Routine']] },
          { name: 'photos', label: 'Photos (before anything is removed)', type: 'file', accept: 'JPG, PNG, HEIC' },
          { name: 'reportedBy', label: 'Reported by', type: 'select', options: W.people.filter((p) => p.sections).map((p) => [p.id, p.name]) },
        ], submit: 'Open incident',
        onSubmit(v) {
          if (!v.title) { UI.toast('Say what happened', 'red'); return false; }
          const id = `INC-2026-0${37 + (W.incidents.filter((i) => i.captured).length)}`;
          W.incidents.push({ id, title: v.title, state: 'REPORTED', reportedOn: today, reportedBy: v.reportedBy, origin: v.origin, urgency: v.urgency, captured: true });
          UI.toast(`${id} opened. Anele sees it on Today; “who fixes what” is ready on S37.`);
          Tally.refresh();
        } });
    } else if (kind === 'note') {
      UI.drawer.open({ kicker: 'New · note', title: 'Record a conversation', subtitle: 'Calls, WhatsApps and hallway talks become part of the record, linked to the account or matter.',
        fields: [
          { name: 'about', label: 'About', type: 'select', options: secOpts.concat([['GENERAL', 'General scheme matter']]) },
          { name: 'channel', label: 'How', type: 'select', options: [['CALL', 'Phone call'], ['WHATSAPP', 'WhatsApp'], ['IN_PERSON', 'In person'], ['EMAIL', 'Email']] },
          { name: 'text', label: 'What was said', type: 'textarea', placeholder: 'Paste a WhatsApp thread or write a short note' },
        ], submit: 'Save note',
        onSubmit(v) {
          W.messages.push({ id: `NOTE-${Date.now()}`, at: today + 'T20:00', channel: v.channel, from: me, about: v.about, text: v.text || '(empty)', captured: true });
          UI.toast(`Note saved${v.about !== 'GENERAL' ? ' on ' + esc(UI.secLabel(v.about)) + "'s file" : ''}.`);
          Tally.refresh();
        } });
    } else if (kind === 'question') {
      UI.drawer.open({ kicker: 'New · owner question', title: 'Record an owner question', subtitle: 'Answered in writing by a named trustee, with a target time (S70).',
        fields: [
          { name: 'from', label: 'From', type: 'select', options: W.people.filter((p) => p.sections && !p.org).map((p) => [p.id, `${p.name} (section ${UI.secNo(p.sections[0])})`]) },
          { name: 'text', label: 'Question', type: 'textarea', required: true },
          { name: 'assign', label: 'Who answers', type: 'select', options: [['per-pieter-vanwyk', 'Pieter (money)'], ['per-lerato-mokoena', 'Lerato (chair)'], ['per-anele-dube', 'Anele (building)']] },
        ], submit: 'Save and assign',
        onSubmit(v) {
          const id = `Q-2026-0${16 + W.ownerQuestions.filter((q) => q.captured).length}`;
          W.ownerQuestions.push({ id, from: v.from, text: v.text, assignedTo: v.assign, state: 'OPEN', askedOn: today, target: '2026-12-21', captured: true });
          UI.toast(`${id} assigned to ${esc(UI.firstName(v.assign))}; target Mon 21 Dec.`);
          Tally.refresh();
        } });
    } else if (kind === 'upload') {
      UI.drawer.open({ kicker: 'New · upload', title: 'Upload a document', subtitle: 'Bank statements go to the bank import (S15); everything else is filed with its retention period.',
        fields: [
          { name: 'file', label: 'File', type: 'file' },
          { name: 'kind', label: 'What is it', type: 'select', options: [['BANK_STATEMENT', 'Bank statement (CSV, OFX, PDF)'], ['INVOICE', 'Invoice'], ['LETTER', 'Letter or email'], ['CERTIFICATE', 'Certificate (CoC, COIDA, insurance)'], ['PHOTO', 'Photo'], ['OTHER', 'Other']] },
          { name: 'link', label: 'Link it to', type: 'text', placeholder: 'e.g. SEC-07, CLM-2026-002, WO-2026-023' },
        ], submit: 'Upload',
        onSubmit(v, close, d) {
          const name = (d.querySelector('[data-dropzone]') || {}).dataset ? d.querySelector('[data-dropzone]').dataset.file : '';
          if (v.kind === 'BANK_STATEMENT') { Tally.state.pendingImport = name || 'FNB_62xx4418_2026-12-17.csv'; Tally.go('#/S15-bank-import'); UI.toast('Statement handed to the bank import'); return; }
          const id = `DOC-UP-${String(W.documents.length + 1).padStart(3, '0')}`;
          W.documents.push({ id, title: name || 'Uploaded document', kind: v.kind, date: today, link: v.link || null, access: 'TRUSTEES', retention: '6 years', captured: true });
          UI.toast(`Filed ${esc(name || 'document')} as ${id}${v.link ? ' on ' + esc(v.link) : ''}.`);
        } });
    }
  };

  Tally.start = () => {
    if (!location.hash) history.replaceState(null, '', '#/S01-today');
    Tally.render();
  };
})();

/* screens/people-portal.js — People › Owners (S68 Owners, S69 Send, S70 Owner questions), People › Handover (S77),
 * and the owner & tenant portal, its own door (S71 Owner home, S72 My statement, S73 Report a problem,
 * S74 Documents, S75 Meeting, S76 Tenant home).
 * SAMPLE DATA. Reads WORLD.people, sections, ownerships, occupancies, ownerAccounts, communications, deliveries,
 * ownerQuestions, rulesAnswers, documents, meetings, rules, budgetLines, incidents, paymentArrangements, handovers,
 * obligations, resolutions, keys, bankAccounts, portal. Everything done here changes WORLD in memory only.
 *
 * Decisions taken (headless run, no questions asked):
 * - The portal shows whoever the door bar's "who" select says (Tally.state.portalWho). A route param can choose too:
 *   #/S71-owner-home/landlord (Mr Naidoo, section 7), /owner (Mr Molefe, section 9), /tenant (Ms Mahlangu).
 * - A tenant who opens an owner-only page (S72 statement) gets a plain "this is the owner's" page, never the figures.
 * - WORLD has no POPIA consent field. Tally keeps the register under PMR 27 (a legal duty, no consent needed); the
 *   optional uses (WhatsApp, portal, scheme news) are opt-ins derived here from people.whatsapp, people.portal and
 *   people.prefers, dated from the service-address election (or 15 Sep 2025, the self-management start, if none).
 *   They are stored on person.popia in memory once a trustee edits them.
 * - Delivery proof: WORLD.deliveries holds the two final-notice deliveries. For other communications the screen
 *   shows the channel counts as delivered, plus one sample bounce on COM-2026-12-14 (Mr Mthembu's mailbox full,
 *   retried by WhatsApp) so the retry path can be shown. That bounce lives only in this file.
 * - Owner questions are answered within 5 business days (target), as the oversight scorecard measures for agents.
 * - AGM 2027 (Thu 17 Jun 2027) has no notice yet (due by 14 May). An owner may appoint a proxy now; Tally holds it
 *   and lodges it the day the notice goes out. The proxy checks are the real ones (Form C, 48 h, not the managing
 *   agent or the bookkeeper, at most two per holder, PMR 20(5)-(6); STSMA s6(5)).
 * - Portal screens carry a muted "trustee view" strip at the foot with links into the workbench (S12, S23...),
 *   for the mockup's reviewers only; an owner would not see it.
 */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const enc = (s) => encodeURIComponent(String(s).toLowerCase());
  const PP = (window.TallyPP = window.TallyPP || {});
  PP.W = W;
  PP.enc = enc;

  /* more specific record links (checked before the shell's generic ones) */
  UI.refRoutes.unshift(
    [/^COM-\d{4}-\d\d-\d+$/, (id) => `#/S69-send/${enc(id)}`],
    [/^DLV-/, (id) => { const d = (W().deliveries || []).find((x) => x.id === id); return d ? `#/S69-send/${enc(d.communication)}` : '#/S69-send'; }],
    [/^Q-\d{4}-\d+$/, (id) => `#/S70-questions/${enc(id)}`],
    [/^HO-/, (id) => `#/S77-handover/${enc(id)}`],
  );

  /* ---------- who is looking at the portal ---------- */
  PP.WHO = {
    owner: { person: 'per-jabulani-molefe', section: 'SEC-09', label: 'Mr Molefe (owner, section 9)' },
    landlord: { person: 'per-suresh-naidoo', section: 'SEC-07', label: 'Mr Naidoo (landlord, section 7)' },
    tenant: { person: 'per-palesa-mahlangu', section: 'SEC-07', label: 'Ms Mahlangu (tenant, section 7)' },
  };
  PP.whoKey = (ctx) => {
    const p = String((ctx && ctx.params && ctx.params[0]) || '').toLowerCase();
    if (PP.WHO[p]) {
      if (Tally.state.portalWho !== p) { Tally.setState({ portalWho: p }, ['portalWho']); PP._whoChanged = true; }
      return p;
    }
    return PP.WHO[Tally.state.portalWho] ? Tally.state.portalWho : 'owner';
  };
  PP.who = (ctx) => {
    const key = PP.whoKey(ctx);
    const d = PP.WHO[key];
    const p = UI.person(d.person);
    return { key, id: d.person, p, secId: d.section, sec: UI.section(d.section), acc: W().ownerAccounts[d.section], tenant: key === 'tenant', label: d.label };
  };
  /** after render: if a route param changed who is looking, redraw the top bar so "Signed in as" agrees */
  PP.syncTop = (ctx) => { if (PP._whoChanged) { PP._whoChanged = false; Tally.renderTopbar(Tally.ctx(), Tally.cat(ctx.id)); } };
  /** the mockup-only strip under portal screens */
  PP.behind = (links) => `<div class="mt-3 small muted" style="border-top:1px dashed var(--line);padding-top:10px">Mockup only, not shown to owners · the trustees' view of the same records: ${links}</div>`;

  /* ---------- consent and contact preferences ---------- */
  PP.consent = (p) => {
    if (p.popia) return p.popia;
    const since = (p.serviceAddress && p.serviceAddress.electedOn) || '2025-09-15';
    p.popia = {
      basis: 'Register kept under PMR 27 (a legal duty: no consent needed)',
      whatsapp: !!p.whatsapp, whatsappOn: p.whatsapp ? since : null,
      portal: p.portal === 'ACTIVE' || p.portal === 'TENANT_ACTIVE', portalOn: (p.portal || '').indexOf('ACTIVE') >= 0 ? since : null,
      news: p.prefers !== 'HAND', newsOn: p.prefers !== 'HAND' ? since : null,
      shareWithBookkeeper: true,
    };
    return p.popia;
  };
  PP.portalBadge = (s) => ({ ACTIVE: UI.badge('Active', 'green'), TENANT_ACTIVE: UI.badge('Tenant, active', 'green'), INVITED: UI.badge('Invited', 'amber'), TENANT_INVITED: UI.badge('Tenant, invited', 'amber'), NONE: UI.badge('No portal', 'grey') }[s] || UI.badge(s || 'None', 'grey'));
  PP.channelLabel = (c) => ({ WHATSAPP: 'WhatsApp', EMAIL: 'Email', HAND: 'By hand', CALL: 'Phone' }[c] || c);
  /** how a legal notice reaches this person: the service address (PMR 4(5)) */
  PP.noticeRoute = (p) => (p.serviceAddress && p.serviceAddress.kind === 'ELECTED_EMAIL' ? { method: 'EMAIL', to: p.serviceAddress.value, basis: `Elected in writing ${UI.date(p.serviceAddress.electedOn, 'dmy')}` } : { method: 'HAND', to: p.serviceAddress ? p.serviceAddress.value.split(',')[0] : 'the section', basis: 'No written election: the section is the service address' });

  /** the people of a section: owners (people who act), occupier */
  PP.sectionPeople = (secId) => {
    const o = UI.ownership(secId); const occ = UI.occupancy(secId);
    const actors = W().people.filter((p) => (p.sections || []).includes(secId) && (p.roles || []).some((r) => ['OWNER', 'DIRECTOR_OF_OWNER', 'TRUSTEE_OF_OWNER', 'LANDLORD'].includes(r)));
    const occupier = occ && occ.occupant && occ.basis !== 'OWNER' ? UI.person(occ.occupant) : null;
    return { o, occ, actors, occupier };
  };
})();

/* ---------- S68 Owners ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const PP = window.TallyPP;
  const FILTERS = [['all', 'All 24 sections'], ['let', 'Let to tenants'], ['noelect', 'No elected address'], ['portal', 'Portal not active'], ['nowa', 'No WhatsApp']];

  Tally.screen({
    id: 'S68-owners', title: 'Owners',
    journeys: ['J1 The levy month (service addresses for notices)', 'J4 One missed levy (the owner, never the tenant)', 'J3 The AGM (who gets notice, bondholders)'],
    concepts: ['Section', 'Ownership (natural, spouses, joint, company, trust)', 'Occupancy', 'ServiceAddress (PMR 4(5))', 'Contact preference', 'POPIA consent', 'PortalAccess'],
    persona: 'Lerato Mokoena (chair, information officer) keeps the register; Pieter relies on it for every notice.',
    rules: ['PMR 4(5) service address', 'PMR 4(6) occupiers', 'PMR 27(1)(a) register of members', 'PMR 20(7) who votes for a company, trust or joint owners', 'Conduct rule 12 letting', 'POPIA s11 lawful basis'],
    reads: ['sections', 'ownerships', 'occupancies', 'people[].serviceAddress', 'people[].prefers / whatsapp / portal', 'bondholders', 'ownerAccounts[].balance'],
    notes: 'One row per section: who owns it, who lives there, where a legal notice must go and how each person prefers to hear. Section 7 shows the split that matters: Mr Naidoo\'s elected email gets the money letters; Ms Mahlangu, the tenant, gets occupier notices at the section. Open "Details" to change preferences and consents; "Record an election" files a written email election (it changes where notices go). "Invite" sends a portal link.',
    render(ctx) {
      const w = W();
      const f = Tally.state.ownersFilter || 'all';
      const rows = w.sections.map((s) => Object.assign({ s }, PP.sectionPeople(s.id))).filter((r) => {
        if (f === 'let') return r.occ && r.occ.basis === 'TENANT';
        if (f === 'noelect') return r.actors.some((p) => !p.serviceAddress || p.serviceAddress.kind !== 'ELECTED_EMAIL');
        if (f === 'portal') return r.actors.concat(r.occupier ? [r.occupier] : []).some((p) => !/ACTIVE/.test(p.portal || ''));
        if (f === 'nowa') return r.actors.some((p) => !p.whatsapp);
        return true;
      });
      const people = w.people.filter((p) => (p.sections || []).length && (p.roles || []).some((r) => ['OWNER', 'DIRECTOR_OF_OWNER', 'TRUSTEE_OF_OWNER', 'LANDLORD', 'TENANT', 'OCCUPIER'].includes(r)));
      const owners = people.filter((p) => !(p.roles || []).some((r) => r === 'TENANT' || r === 'OCCUPIER'));
      const elected = owners.filter((p) => p.serviceAddress && p.serviceAddress.kind === 'ELECTED_EMAIL').length;
      const active = people.filter((p) => /ACTIVE/.test(p.portal || '')).length;
      const notActive = people.filter((p) => !/ACTIVE/.test(p.portal || '') && p.email);
      const tenants = w.occupancies.filter((o) => o.basis === 'TENANT').length;
      const person = (p, extra) => `<div style="line-height:1.35"><b>${UI.who(p.id)}</b>${extra || ''}<div class="tiny muted">${esc(p.phone || '')}${p.email ? ' · ' + esc(p.email) : ''}</div></div>`;
      const addr = (p) => {
        const r = PP.noticeRoute(p);
        return r.method === 'EMAIL' ? `<div class="small">✉ ${esc(r.to)}</div><div class="tiny muted">elected ${UI.date(p.serviceAddress.electedOn, 'dmy')} ${p.serviceAddress.evidence ? UI.docChip(p.serviceAddress.evidence, 'election') : ''}</div>` : `<div class="small">At the section</div><div class="tiny muted">no written election (PMR 4(5))</div>`;
      };
      const prefs = (p) => { const c = PP.consent(p); return `<div class="small">${esc(PP.channelLabel(p.prefers))}</div><div class="tiny muted">${c.whatsapp ? 'WhatsApp ✓' : 'no WhatsApp'} · ${c.news ? 'news ✓' : 'no news'}</div>`; };
      const table = UI.table({ columns: [
        { label: 'Sec', render: (r) => `<b class="bignum" style="font-size:20px">${r.s.number}</b><div class="tiny muted">${esc(r.s.block.replace('BLK-', 'Block '))} · ${esc(r.s.floor.toLowerCase())} · ${r.s.floorArea} m²</div>` },
        { label: 'Owner and who acts', render: (r) => { const type = r.o.ownerType; const orgName = r.o.owners.filter((x) => x.startsWith('org-')).map(UI.name)[0]; return (orgName ? `<div class="small strong">${esc(orgName)}</div>` : '') + r.actors.map((p) => person(p, r.o.votesThrough === p.id && r.actors.length > 1 ? ' <span class="badge blue plain">votes</span>' : '')).join('<div class="mt-1"></div>') + (type !== 'NATURAL' ? `<div class="tiny muted mt-1">${esc({ SPOUSES_IN_COMMUNITY: 'Spouses in community of property', COMPANY: 'Company: director votes (PMR 20(7))', JOINT: 'Joint owners: one appointed to vote', TRUST: 'Trust: trustee votes' }[type] || type)}</div>` : ''); } },
        { label: 'Who lives there', render: (r) => (r.occupier ? `${person(r.occupier)}<div class="mt-1">${UI.badge(r.occ.basis === 'TENANT' ? 'Tenant' : 'Family', 'blue')} <span class="tiny muted">since ${UI.date(r.occ.from, 'dmy')}${r.occ.rulesDeliveredOn ? ' · rules given' : ''}</span></div>` : `<span class="small muted">${r.o.owners[0].startsWith('org-') ? '—' : 'The owner'}</span>`) },
        { label: 'Legal notices go to', render: (r) => r.actors.map(addr).join('<div class="mt-1"></div>') },
        { label: 'Prefers', render: (r) => r.actors.map(prefs).join('<div class="mt-1"></div>') },
        { label: 'Portal', render: (r) => r.actors.concat(r.occupier ? [r.occupier] : []).map((p) => `<div>${PP.portalBadge(p.portal)}</div>`).join('') },
        { label: 'Account', num: true, render: (r) => { const b = (w.ownerAccounts[r.s.id] || {}).balance || 0; return `<a href="#/S12-owner-account/${r.s.id.toLowerCase()}" class="${b > 0.005 ? 'neg' : b < -0.005 ? 'pos' : 'muted'}">${UI.money(b)}</a>`; } },
        { label: '', render: (r) => r.actors.concat(r.occupier ? [r.occupier] : []).map((p) => UI.button({ label: UI.esc(p.name.split(' ')[0]) + '…', size: 'small', kind: 'ghost', action: 'pp:person', arg: p.id, title: 'Details, preferences and consent' })).join('') },
      ], rows, rowClass: (r) => (r.s.id === 'SEC-07' ? 'hl' : '') });
      return UI.pageHeader({ crumbs: ['People', { label: 'Owners', go: '#/S68-owners' }], kicker: 'S68 · register of members and occupiers', title: 'Who owns and lives here',
        subtitle: `24 sections, ${owners.length} owners and people who act for owners, ${tenants} tenants. Where each legal notice must go, how each person prefers to hear, and what they agreed to.`,
        actions: [{ label: `Invite ${notActive.length} to the portal`, kind: 'primary', action: 'pp:invite-all' }, { label: 'Record an election…', action: 'pp:elect' }, { label: 'Add a tenant…', action: 'pp:add-tenant' }, { label: 'Send a notice', go: '#/S69-send' }] }) +
        UI.stats([
          { label: 'Owners with an elected email', value: `${elected}<span class="muted" style="font-size:20px"> / ${owners.length}</span>`, sub: 'the rest are served at the section, by hand or registered post', tone: elected < owners.length ? 'amber' : 'green' },
          { label: 'On the portal', value: `${active}<span class="muted" style="font-size:20px"> / ${people.length}</span>`, sub: `${notActive.length} invited or not yet, with an email on file` },
          { label: 'Let to tenants', value: String(tenants), sub: 'tenants get occupier notices; never the owner\'s account (PMR 4(6))' },
          { label: 'Bondholders notified', value: String(w.bondholders.length), sub: 'they get every general meeting notice (PMR 15(1))' },
        ]) +
        `<div class="row mt-3 mb-1 between">${UI.seg(FILTERS.map(([k, l]) => ({ label: l, action: 'pp:owners-filter', arg: k, active: k === f })))}<span class="small muted">${UI.plural(rows.length, 'section')} shown · register updated ${UI.date((w.registers.find((r) => r.id === 'REG-MEMBERS') || {}).updatedOn || w.meta.today, 'dmy')}</span></div>` +
        table +
        `<div class="grid-2 mt-3">${UI.callout('blue', '<b>Why the address matters.</b> A notice counts only if it went to the service address the law recognises: the section, unless the owner elected another address in writing (PMR 4(5)). The final notice to section 7 went to Mr Naidoo\'s elected email and, as practice, by hand to the section, addressed to him. ' + UI.ref('FN-2026-011') + ' ' + UI.ref('DLV-2026-11-021'))}
        ${UI.callout('green', '<b>POPIA.</b> The register itself is kept because the law requires it (PMR 27), so no consent is needed for it. WhatsApp, the portal and scheme news are opt-ins, each with its date; owners can withdraw any of them in the portal. ID numbers are masked; the bookkeeper sees names and accounts, never ID numbers. Information officer: ' + esc(UI.name(w.scheme.informationOfficer)) + '.')}</div>`;
    },
  });

  Tally.action('pp:owners-filter', (k) => { Tally.state.ownersFilter = k; Tally.refresh(); });

  Tally.action('pp:person', (id) => {
    const p = UI.person(id); const c = PP.consent(p); const r = PP.noticeRoute(p);
    const sent = W().communications.filter((m) => (m.to || []).includes(id) || (m.audience && (m.audience === 'ALL_MEMBERS' || m.audience === 'ALL_OWNERS' || m.audience === 'ALL_MEMBERS_AND_BONDHOLDERS') && !(p.roles || []).includes('TENANT')) || (m.audience === 'ALL_OCCUPIERS'));
    const body = `<div class="row" style="gap:6px">${(p.roles || []).map((x) => UI.badge(x.replace(/_/g, ' ').toLowerCase().replace(/^./, (ch) => ch.toUpperCase()), 'grey')).join('')}${PP.portalBadge(p.portal)}</div>` +
      UI.dl([['Sections', (p.sections || []).map((s) => UI.ref(s, UI.secLabel(s))).join(' ')], ['Phone', esc(p.phone || '—')], ['Email', esc(p.email || '—')], ['ID number', `<span class="mono">${esc(p.idNumber || '—')}</span> <span class="tiny muted">masked</span>`], ['Lives', p.resident ? 'At the section' : esc(p.livesIn || 'Elsewhere')], ['Legal notices', `${r.method === 'EMAIL' ? '✉ ' : ''}${esc(r.to)}<div class="tiny muted">${esc(r.basis)}</div>`], ['Note', esc(p.note || '—')]]) +
      UI.sectionLabel('How they like to hear') +
      UI.fields([{ name: 'prefers', label: 'Preferred channel (for everything that is not a legal notice)', type: 'select', value: p.prefers, options: [['EMAIL', 'Email'], ['WHATSAPP', 'WhatsApp'], ['HAND', 'By hand'], ['CALL', 'Phone call']] },
        { name: 'whatsapp', label: 'WhatsApp', type: 'checkbox', value: c.whatsapp, text: `Agreed to WhatsApp messages${c.whatsappOn ? ' (since ' + UI.date(c.whatsappOn, 'dmy') + ')' : ''}` },
        { name: 'news', label: 'Scheme news', type: 'checkbox', value: c.news, text: 'Monthly scheme news: reserve against plan, work done, decisions' },
        { name: 'portal', label: 'Portal', type: 'checkbox', value: c.portal, text: 'May sign in to the owner or tenant portal' }]) +
      `<div class="small muted">Lawful basis for the register: ${esc(c.basis)}.</div>` +
      UI.sectionLabel('What we have sent them', `${sent.length}`) +
      (sent.length ? sent.slice(-6).reverse().map((m) => `<div class="row between small" style="border-bottom:1px dashed var(--line);padding:4px 0"><span>${UI.date(m.sentOn, 'short')} · ${esc(m.subject)}</span>${UI.ref(m.id)}</div>`).join('') : '<div class="small muted">Nothing yet.</div>');
    UI.drawer.open({ kicker: 'S68 · person', title: esc(p.name), subtitle: esc((p.sections || []).map(UI.secLabel).join(', ')), body, submit: 'Save preferences',
      onSubmit(v) {
        const today = W().meta.today;
        p.prefers = v.prefers;
        if (v.whatsapp !== c.whatsapp) { c.whatsapp = v.whatsapp; c.whatsappOn = v.whatsapp ? today : null; p.whatsapp = v.whatsapp; }
        if (v.news !== c.news) { c.news = v.news; c.newsOn = v.news ? today : null; }
        if (v.portal !== c.portal) { c.portal = v.portal; c.portalOn = v.portal ? today : null; if (!v.portal) p.portal = 'NONE'; else if (!/ACTIVE|INVITED/.test(p.portal || '')) p.portal = (p.roles || []).includes('TENANT') ? 'TENANT_INVITED' : 'INVITED'; }
        UI.toast(`Saved for ${esc(p.name)}. Changes are dated ${UI.date(today, 'dmy')} and kept in the register's history.`);
        Tally.refresh();
      } });
  });

  Tally.action('pp:invite-all', () => {
    const list = W().people.filter((p) => (p.sections || []).length && p.email && !/ACTIVE/.test(p.portal || '') && !(p.roles || []).includes('BUYER'));
    UI.confirm({ title: `Send ${list.length} portal invitations?`, body: `<p class="small">Each gets a personal link by email (and WhatsApp if they agreed). Owners see only their own account; tenants see the rules, occupier notices and "report a problem".</p>` + UI.checklist(list.map((p) => ({ done: true, label: `${esc(p.name)} · ${esc((p.sections || []).map(UI.secLabel).join(', '))}`, note: esc(p.email) }))),
      confirm: 'Send invitations', onConfirm: () => { list.forEach((p) => { p.portal = (p.roles || []).includes('TENANT') ? 'TENANT_INVITED' : 'INVITED'; p.invitedOn = W().meta.today; }); UI.toast(`${UI.plural(list.length, 'invitation')} sent. Links expire in 14 days.`); Tally.refresh(); } });
  });

  Tally.action('pp:elect', (personId) => {
    const owners = W().people.filter((p) => (p.sections || []).length && !(p.roles || []).some((r) => ['TENANT', 'OCCUPIER', 'BUYER'].includes(r)));
    UI.drawer.open({ kicker: 'S68 · service address', title: 'Record a written election', subtitle: 'From the day it is filed, legal notices to this owner go to the elected address (PMR 4(5)). Without the signed election on file, the section stays the service address.',
      fields: [
        { name: 'person', label: 'Owner', type: 'select', value: personId || 'per-themba-nkosi', options: owners.map((p) => [p.id, `${p.name} · ${(p.sections || []).map(UI.secLabel).join(', ')}${p.serviceAddress && p.serviceAddress.kind === 'ELECTED_EMAIL' ? ' (has one)' : ''}`]) },
        { name: 'email', label: 'Elected email address', type: 'email', placeholder: 'name@example.co.za', required: true },
        { name: 'on', label: 'Signed on', type: 'date', value: W().meta.today },
        { name: 'doc', label: 'The signed election', type: 'file', accept: 'PDF or a photo of the signed page' },
      ], submit: 'File the election',
      onSubmit(v) {
        if (!v.email || v.email.indexOf('@') < 1) { UI.toast('Enter the email address the owner elected.', 'red'); return false; }
        const p = UI.person(v.person); const n = (p.sections || ['SEC-00'])[0].slice(-2);
        const docId = `DOC-ELECT-${n}${W().documents.some((d) => d.id === 'DOC-ELECT-' + n) ? '-B' : ''}`;
        W().documents.push({ id: docId, title: `Written election of email for notices, section ${Number(n)} (PMR 4(5))`, kind: 'SERVICE_ELECTION', date: v.on, access: 'TRUSTEES_AND_OWNER', file: v.doc || null, captured: true });
        p.formerServiceAddress = p.serviceAddress; p.serviceAddress = { kind: 'ELECTED_EMAIL', value: v.email, electedOn: v.on, evidence: docId, rule: 'PMR 4(5)' };
        UI.toast(`${esc(p.name)}: legal notices now go to ${esc(v.email)}. Filed as ${docId}${v.doc ? '' : ' (attach the signed page when you have it)'}.`, v.doc ? 'green' : 'amber');
        Tally.refresh();
      } });
  });

  Tally.action('pp:add-tenant', () => {
    const w = W();
    const lettable = w.sections.filter((s) => (UI.ownership(s.id).owners || []).some((o) => { const p = UI.person(o); return p && p.resident === false; }) || s.id === 'SEC-15');
    UI.drawer.open({ kicker: 'S68 · occupier', title: 'Add a tenant', subtitle: 'Conduct rule 12: the owner gives the trustees the tenant\'s name and contact details and a signed copy of the rules within 7 days. The tenant is bound by the rules regardless of the lease (PCR 7(4)).',
      fields: [
        { name: 'section', label: 'Section', type: 'select', options: w.sections.map((s) => [s.id, `Section ${s.number} · ${UI.ownerName(s.id)}`]), value: lettable[0] ? lettable[0].id : 'SEC-06' },
        { name: 'name', label: 'Tenant\'s full name', type: 'text', required: true },
        { name: 'phone', label: 'Mobile', type: 'text', placeholder: '+27 …' },
        { name: 'email', label: 'Email', type: 'email' },
        { name: 'from', label: 'Lease starts', type: 'date', value: '2027-01-01' },
        { name: 'rules', label: 'Signed copy of the conduct rules', type: 'file' },
        { name: 'invite', label: 'Tenant portal', type: 'checkbox', value: true, text: 'Send a tenant portal invitation (rules, occupier notices, report a problem)' },
      ], submit: 'Add to the register',
      onSubmit(v) {
        if (!v.name) { UI.toast('Enter the tenant\'s name.', 'red'); return false; }
        const id = 'per-new-' + Date.now();
        w.people.push({ id, name: v.name, title: '', roles: ['TENANT'], sections: [v.section], resident: true, phone: v.phone, email: v.email, whatsapp: true, prefers: 'WHATSAPP', serviceAddress: { kind: 'SECTION', value: `Section ${UI.secNo(v.section)}, Mopanie Gardens, 27 Mopanie Avenue, Lynnwood 0081`, rule: 'PMR 4(5)' }, idNumber: '******····', portal: v.invite ? 'TENANT_INVITED' : 'NONE', captured: true });
        const occ = UI.occupancy(v.section); if (occ) Object.assign(occ, { occupant: id, basis: 'TENANT', from: v.from, rulesDeliveredOn: v.rules ? w.meta.today : null, onTenantList: true });
        UI.toast(`${esc(v.name)} added to section ${UI.secNo(v.section)}.${v.rules ? '' : ' Rules not yet signed: a reminder goes to the owner.'}`, v.rules ? 'green' : 'amber');
        Tally.refresh();
      } });
  });
})();

/* ---------- S69 Send ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const PP = window.TallyPP;
  const KINDS = [
    ['NEWS', 'Scheme news', false], ['NOTICE', 'Occupier notice (access, works, water off)', false], ['NOTICE_MAINT', 'Maintenance update', false],
    ['STATEMENT', 'Statement of account', true], ['REMINDER', 'Levy reminder (to the debtor only)', true], ['NOTICE_MEETING', 'Notice of a general meeting', true], ['MINUTES', 'Minutes', true],
  ];
  const KIND_LABEL = { NOTICE_AGM: 'AGM notice', NOTICE_SGM: 'SGM notice', MINUTES: 'Minutes', LEVY_NOTICE: 'Levy notice', LETTER: 'Letter', REMINDER: 'Reminder', EMAIL: 'Email', FINAL_NOTICE: 'Final notice', AGENDA: 'Agenda', ROUND_ROBIN: 'Round robin', NOTICE: 'Notice', NEWS: 'News', NOTICE_MAINT: 'Maintenance', STATEMENT: 'Statement', NOTICE_MEETING: 'Meeting notice' };
  const CH = { email: 'Email', hand: 'By hand', whatsapp: 'WhatsApp', whatsappGroup: 'WhatsApp group', electedEmail: 'Elected email', registeredPost: 'Registered post' };
  const isLegal = (kind) => (KINDS.find((k) => k[0] === kind) || [0, 0, true])[2];
  /* the one sample bounce (decision in the header) */
  const BOUNCES = { 'COM-2026-12-14': [{ id: 'DLV-2026-12-14-B1', person: 'per-sipho-mthembu', channel: 'EMAIL', to: 'sipho.mthembu@example.co.za', at: '2026-12-16T18:02', error: '552 Mailbox full', retried: null }] };

  const ownersList = () => W().sections.flatMap((s) => PP.sectionPeople(s.id).actors.map((p) => ({ p, s })));
  const occupiersList = (block) => W().sections.filter((s) => !block || s.block === block).flatMap((s) => { const sp = PP.sectionPeople(s.id); if (sp.occupier) return [{ p: sp.occupier, s }]; return sp.actors.filter((p) => p.resident).map((p) => ({ p, s })); });
  const route = (p, kind) => {
    const c = PP.consent(p);
    if (isLegal(kind)) { const r = PP.noticeRoute(p); return { method: r.method, to: r.to, why: r.basis + ' (PMR 4(5))' }; }
    if (c.whatsapp && p.prefers === 'WHATSAPP') return { method: 'WHATSAPP', to: p.phone, why: 'Prefers WhatsApp; opted in ' + (c.whatsappOn ? UI.date(c.whatsappOn, 'dmy') : '') };
    if (p.email && p.prefers !== 'HAND') return { method: 'EMAIL', to: p.email, why: 'Prefers email' };
    return { method: 'HAND', to: `Section ${UI.secNo((p.sections || ['SEC-00'])[0])} letterbox`, why: 'Prefers paper, by hand' };
  };
  const recipients = (v) => {
    let list;
    if (v.audience === 'ALL_OWNERS') list = ownersList();
    else if (v.audience === 'ALL_OCCUPIERS') list = occupiersList();
    else if (v.audience === 'BLOCK') list = occupiersList(v.block || 'BLK-A');
    else list = ownersList().concat(occupiersList().filter((x) => (x.p.roles || []).some((r) => r === 'TENANT' || r === 'OCCUPIER'))).filter((x) => v['to_' + x.p.id]);
    const seen = new Set();
    list = list.filter((x) => (seen.has(x.p.id) ? false : seen.add(x.p.id)));
    if (v.kind === 'REMINDER' || v.kind === 'STATEMENT') list = list.filter((x) => !(x.p.roles || []).some((r) => r === 'TENANT' || r === 'OCCUPIER'));
    return list.map((x) => Object.assign({ person: x.p.id, section: x.s.id }, route(x.p, v.kind)));
  };
  const preview = (v) => {
    const r = recipients(v);
    const by = (m) => r.filter((x) => x.method === m).length;
    const warn = [];
    if (v.kind === 'REMINDER' && r.length > 1) warn.push(UI.callout('red', '<b>One debtor at a time.</b> A reminder names a debt: it goes to that owner\'s service address only, never to a group, a list or the tenant (PMR 4(6); TPN 2024).'));
    if (v.kind === 'REMINDER' && r.some((x) => !((W().ownerAccounts[x.section] || {}).balance > 0.005))) warn.push(UI.callout('amber', 'Someone chosen owes nothing. Tally will not send them a reminder.'));
    if ((v.kind === 'REMINDER' || v.kind === 'STATEMENT') && v.audience !== 'CHOSEN') warn.push(UI.callout('amber', 'Statements and reminders go owner by owner: choose the owners below.'));
    if (v.kind === 'NOTICE_MEETING') warn.push(UI.callout('blue', 'A general meeting notice also goes to every registered bondholder (PMR 15(1)); special resolutions need 30 days and hand or registered post unless email was elected (STSMA s6(3)-(4)). The AGM builder (S47) does this with the agenda attached.'));
    return `<div class="row" style="gap:16px;margin:6px 0 8px"><div><div class="bignum">${r.length}</div><div class="tiny muted">recipients</div></div><div><div class="bignum" style="font-size:22px">${by('EMAIL')}</div><div class="tiny muted">email</div></div><div><div class="bignum" style="font-size:22px">${by('WHATSAPP')}</div><div class="tiny muted">WhatsApp</div></div><div><div class="bignum" style="font-size:22px">${by('HAND')}</div><div class="tiny muted">by hand</div></div></div>` + warn.join('') +
      (r.length ? `<div style="max-height:260px;overflow:auto">${UI.table({ dense: true, columns: [{ label: 'Sec', render: (x) => UI.secNo(x.section) }, { label: 'To', render: (x) => esc(UI.name(x.person)) }, { label: 'How', render: (x) => `<b class="small">${esc(PP.channelLabel(x.method))}</b> <span class="tiny muted">${esc(x.to || '')}</span><div class="tiny muted">${esc(x.why)}</div>` }], rows: r })}</div>` : '<div class="small muted">Nobody chosen yet.</div>');
  };

  const proofRows = (m) => {
    const real = (W().deliveries || []).filter((d) => d.communication === m.id);
    if (real.length) return real.map((d) => ({ channel: d.channel, to: d.to, when: d.deliveredAt, opened: d.openedAt, proof: d.proof, basis: d.basis, id: d.id, state: 'DELIVERED' }));
    const rows = Object.entries(m.channels || {}).filter(([, n]) => n > 0).map(([k, n]) => ({ channel: CH[k] || k, to: `${n} ${n === 1 ? 'recipient' : 'recipients'}`, when: m.sentOn, proof: { email: 'Mail server 250 OK per address, kept with the message id', electedEmail: 'Mail server 250 OK per elected address', hand: 'Signed receipts or a time-stamped photo per letterbox', whatsapp: 'WhatsApp Business delivery receipt (two ticks) per number', whatsappGroup: 'Posted in the owners\' group (not proof of notice; general news only)', registeredPost: m.proof || 'Post Office slips' }[k] || 'Kept', state: 'DELIVERED' }));
    (BOUNCES[m.id] || []).forEach((b) => rows.push({ channel: 'Email', to: `${UI.name(b.person)} · ${b.to}`, when: b.at, proof: b.retried ? `Retried by WhatsApp ${UI.date(b.retried.slice(0, 10), 'short')} ${UI.time(b.retried)}: delivered` : `Bounced: ${b.error}`, state: b.retried ? 'RETRIED' : 'BOUNCED', bounce: b }));
    return rows;
  };

  Tally.screen({
    id: 'S69-send', title: 'Send',
    journeys: ['J1 The levy month (reminders, statements)', 'J4 One missed levy (final notice by the right route)', 'J3 The AGM (notice to every member and bondholder)', 'J2 The burst geyser (occupier and excess notices)'],
    concepts: ['Communication', 'Delivery (proof per channel)', 'ServiceAddress', 'Audience', 'WhatsApp utility template', 'Bounce and retry'],
    persona: 'Any trustee: Lerato for notices and news, Pieter for statements and reminders, Anele for works notices.',
    rules: ['PMR 4(5) service address', 'PMR 4(6) occupiers', 'PMR 15(1) meeting notice', 'STSMA s6(3)-(4)', 'Never in the owners\' group (TPN 2024)'],
    reads: ['communications', 'deliveries', 'people[].serviceAddress / prefers / whatsapp', 'sections', 'occupancies', 'ownerAccounts[].balance'],
    notes: 'Write once, and Tally works out how each person gets it: legal notices to the service address (elected email or by hand at the section), everything else by preference (WhatsApp, email, paper). Choose "Chosen people" to tick a few owners; change the kind to "Levy reminder" to see the debtor-only guard. The history on the right keeps the proof: open COM-2026-11-12 (the final notice: SMTP receipt, opened 11 Nov 21:02, photo of the letterbox) or COM-2026-12-14 (one email bounced; retry it by WhatsApp).',
    render(ctx) {
      const w = W();
      const sel = ctx.param ? w.communications.find((m) => m.id.toLowerCase() === String(ctx.param).toLowerCase()) : null;
      const st = Tally.state.sendForm || { kind: 'NOTICE', audience: 'ALL_OCCUPIERS', block: 'BLK-D' };
      const hist = w.communications.slice().sort((a, b) => b.sentOn.localeCompare(a.sentOn));
      const bounced = Object.values(BOUNCES).flat().filter((b) => !b.retried).length;
      const chooser = `<div id="pp-chosen" style="${st.audience === 'CHOSEN' ? '' : 'display:none'};max-height:220px;overflow:auto;border:1px solid var(--line);border-radius:8px;padding:8px 10px;background:#fff" class="small">` +
        w.sections.map((s) => { const sp = PP.sectionPeople(s.id); const ppl = sp.actors.concat(sp.occupier ? [sp.occupier] : []); const bal = (w.ownerAccounts[s.id] || {}).balance || 0; return `<div class="row" style="gap:12px;padding:2px 0"><b style="width:22px">${s.number}</b>${ppl.map((p) => `<label class="row" style="gap:5px"><input type="checkbox" name="to_${p.id}" ${st['to_' + p.id] ? 'checked' : ''}> ${esc(p.name)}${(p.roles || []).includes('TENANT') ? ' <span class="tiny muted">tenant</span>' : ''}</label>`).join('')}${bal > 0.005 ? `<span class="tiny neg">owes ${UI.money(bal)}</span>` : ''}</div>`; }).join('') + '</div>';
      const form = `<form id="pp-send-form" autocomplete="off">` +
        UI.fields([
          { name: 'kind', label: 'What', type: 'select', value: st.kind, options: KINDS.map((k) => [k[0], k[1]]) },
          { name: 'audience', label: 'To', type: 'radio', value: st.audience, options: [['ALL_OWNERS', 'All owners'], ['ALL_OCCUPIERS', 'Everyone who lives here'], ['BLOCK', 'One block'], ['CHOSEN', 'Chosen people']] },
          { name: 'block', label: 'Block (for "one block")', type: 'select', value: st.block, options: w.scheme.blocks.map((b) => [b.id, b.name]) },
        ]) + chooser +
        UI.fields([
          { name: 'subject', label: 'Subject', type: 'text', value: st.subject || 'Water off in block D, Tue 5 January 08:00-12:00', required: true },
          { name: 'body', label: 'Message', type: 'textarea', value: st.body || 'Bulwer Plumbing replaces the block D main valve on Tuesday 5 January. Water will be off from 08:00 to 12:00. Please fill a kettle the night before. Questions: Anele Dube, 072 555 0116.' },
          { name: 'attach', label: 'Attach (optional)', type: 'file' },
        ]) + '</form>';
      const detail = sel ? (() => {
        const rows = proofRows(sel);
        return UI.card({ tone: rows.some((r) => r.state === 'BOUNCED') ? 'amber' : null, label: `${KIND_LABEL[sel.kind] || sel.kind} · sent ${UI.date(sel.sentOn)}`, title: esc(sel.subject), right: UI.ref(sel.id),
          body: UI.dl([['From', esc(UI.name(sel.from))], ['To', sel.to ? sel.to.map((p) => esc(UI.name(p))).join(', ') : `${esc((sel.audience || '').replace(/_/g, ' ').toLowerCase())} · ${sel.recipients || ''}`], sel.notTo ? ['Not sent to', sel.notTo.map((p) => `${esc(UI.name(p))} <span class="tiny muted">(occupier: the debt is not hers, PMR 4(6))</span>`).join(', ')] : null, sel.rule ? ['Rule', UI.rule(sel.rule)] : null, sel.document ? ['Document', UI.docChip(sel.document)] : null, sel.redacted ? ['Members\' copy', esc(sel.redacted)] : null,
            sel.finalNotice ? ['Record', `${UI.ref(sel.finalNotice)} ${UI.ref('ARR-2026-007')}`] : sel.resolution ? ['Record', UI.ref(sel.resolution)] : null, sel.reply ? ['Reply', `${UI.date(sel.reply.on, 'short')}: “${esc(sel.reply.text)}”`] : null]) +
            (sel.body ? `<div class="small mt-1" style="background:var(--paper);border-radius:8px;padding:8px 10px">${esc(sel.body)}</div>` : '') +
            UI.sectionLabel('Proof of delivery') +
            UI.table({ dense: true, columns: [{ label: 'How', render: (r) => `<b class="small">${esc(PP.channelLabel(r.channel))}</b>` }, { label: 'To', render: (r) => `<span class="small">${esc(r.to)}</span>${r.basis ? `<div class="tiny muted">${esc(r.basis)}</div>` : ''}` }, { label: 'When', render: (r) => `<span class="small nowrap">${r.when ? UI.date(r.when.slice(0, 10), 'short') + (UI.time(r.when) ? ' ' + UI.time(r.when) : '') : ''}</span>${r.opened ? `<div class="tiny pos">opened ${UI.date(r.opened.slice(0, 10), 'short')} ${UI.time(r.opened)}</div>` : ''}` }, { label: 'Proof', render: (r) => `<span class="tiny">${esc(r.proof)}</span> ${r.id ? UI.ref(r.id) : ''} ${r.state === 'BOUNCED' ? UI.button({ label: 'Retry by WhatsApp', size: 'small', kind: 'primary', action: 'pp:retry', arg: sel.id + '|' + r.bounce.id }) : r.state === 'RETRIED' ? UI.badge('Retried', 'green') : ''}` }], rows }),
          foot: UI.button({ label: 'Close', size: 'small', go: '#/S69-send' }) + UI.button({ label: 'Download proof (PDF)', size: 'small', action: 'pp:proof', arg: sel.id }) });
      })() : '';
      return UI.pageHeader({ crumbs: ['People', { label: 'Owners', go: '#/S68-owners' }, 'Send'], kicker: 'S69 · notices and messages with proof', title: 'Send it once, to the right address, and keep the proof',
        subtitle: 'Legal notices go to each owner\'s service address; everything else by the way each person prefers. Arrears never go to a group or to a tenant.',
        actions: [{ label: 'Final notice (S23)', go: '#/S23-final-notice/fn-2026-011' }, { label: 'Owners register', go: '#/S68-owners' }] }) +
        UI.stats([
          { label: 'Sent this year', value: String(w.communications.length), sub: `last ${UI.date(hist[0].sentOn, 'short')}: ${esc(hist[0].subject.slice(0, 38))}…` },
          { label: 'With a delivery record', value: `${w.communications.length}<span class="muted" style="font-size:20px"> / ${w.communications.length}</span>`, sub: 'every message keeps its proof per channel', tone: 'green' },
          { label: 'Bounced, not yet retried', value: String(bounced), tone: bounced ? 'amber' : 'green', sub: bounced ? 'retry on the next valid address' : 'nothing waiting', go: bounced ? '#/S69-send/com-2026-12-14' : null },
          { label: 'WhatsApp opted in', value: String(w.people.filter((p) => p.sections && p.whatsapp).length), sub: 'utility templates; replies filed on the record' },
        ]) +
        `<div class="split mt-3"><div class="stack">${detail}${UI.card({ label: 'New message', title: 'Write and send', body: form + `<div class="section-label">Who gets it, and how<span class="extra">worked out from the register</span></div><div id="pp-send-preview">${preview(st)}</div>`, foot: UI.button({ label: 'Send now', kind: 'primary', action: 'pp:send' }) + UI.button({ label: 'Save as draft', action: 'pp:send-draft' }) })}</div>` +
        `<div>${UI.sectionLabel('Sent', 'click for the proof')}${UI.table({ dense: true, columns: [{ label: 'Date', render: (m) => `<span class="nowrap">${UI.date(m.sentOn, 'short')}</span>` }, { label: 'What', render: (m) => `<div class="small strong">${esc(m.subject)}</div><div class="tiny muted">${esc(KIND_LABEL[m.kind] || m.kind)} · ${m.to ? esc(m.to.map(UI.shortName).join(', ')) : esc(String(m.recipients || '') + ' ' + (m.audience || '').replace(/_/g, ' ').toLowerCase())}</div>` }, { label: '', render: (m) => (BOUNCES[m.id] && BOUNCES[m.id].some((b) => !b.retried) ? UI.badge('Bounce', 'amber') : UI.badge('Delivered', 'green')) }], rows: hist, rowGo: (m) => `#/S69-send/${m.id.toLowerCase()}`, rowClass: (m) => (sel && m.id === sel.id ? 'hl-red' : '') })}</div></div>`;
    },
    mount(el) {
      const form = el.querySelector('#pp-send-form'); if (!form) return;
      const upd = () => { const v = UI.formValues(form); Tally.state.sendForm = v; el.querySelector('#pp-chosen').style.display = v.audience === 'CHOSEN' ? '' : 'none'; el.querySelector('#pp-send-preview').innerHTML = preview(v); };
      form.addEventListener('change', upd); form.addEventListener('input', (e) => { if (e.target.name === 'subject' || e.target.name === 'body') Tally.state.sendForm = UI.formValues(form); });
    },
  });

  Tally.action('pp:send', (arg, btn) => {
    const form = document.getElementById('pp-send-form'); const v = UI.formValues(form);
    const r = recipients(v);
    if (!v.subject) { UI.toast('Give it a subject.', 'red'); return; }
    if (!r.length) { UI.toast('Nobody to send to: choose an audience.', 'red'); return; }
    if (v.kind === 'REMINDER' && (r.length > 1 || r.some((x) => !((W().ownerAccounts[x.section] || {}).balance > 0.005)))) { UI.toast('A reminder goes to one owner who owes money. Choose one debtor.', 'red'); return; }
    if ((v.kind === 'REMINDER' || v.kind === 'STATEMENT') && v.audience !== 'CHOSEN') { UI.toast('Choose the owners one by one for statements and reminders.', 'red'); return; }
    const w = W(); const n = w.communications.filter((m) => m.id.startsWith('COM-2026-12-')).length + 20;
    const id = `COM-2026-12-${n}`; const now = w.meta.today + 'T20:15:00+02:00';
    const chans = {}; r.forEach((x) => { const k = x.method === 'EMAIL' ? 'email' : x.method === 'WHATSAPP' ? 'whatsapp' : 'hand'; chans[k] = (chans[k] || 0) + 1; });
    w.communications.push({ id, sentOn: w.meta.today, kind: v.kind, subject: v.subject, body: v.body, from: Tally.personId(), audience: v.audience === 'CHOSEN' ? null : v.audience, to: v.audience === 'CHOSEN' ? r.map((x) => x.person) : null, recipients: r.length, channels: chans, captured: true });
    r.forEach((x, i) => w.deliveries.push({ id: `DLV-${id.slice(4)}-${String(i + 1).padStart(3, '0')}`, communication: id, channel: x.method, to: x.method === 'HAND' ? `${x.to}, addressed to ${UI.name(x.person)}` : x.to, sentAt: now, deliveredAt: x.method === 'HAND' ? null : now, basis: x.why, proof: x.method === 'EMAIL' ? 'Mail server 250 OK (simulated)' : x.method === 'WHATSAPP' ? 'Delivered, two ticks (simulated)' : 'To deliver by hand: photo of the letterbox to be added' }));
    UI.toast(`${id} sent to ${UI.plural(r.length, 'person', 'people')}: ${Object.entries(chans).map(([k, c]) => `${c} ${k}`).join(', ')}.${chans.hand ? ' Hand deliveries are on Today as a task.' : ''}`);
    Tally.state.sendForm = null;
    Tally.go(`#/S69-send/${id.toLowerCase()}`);
  });
  Tally.action('pp:send-draft', () => { const form = document.getElementById('pp-send-form'); Tally.state.sendForm = UI.formValues(form); UI.toast('Draft kept for this session.'); });
  Tally.action('pp:retry', (arg) => {
    const [cid, bid] = arg.split('|'); const b = (BOUNCES[cid] || []).find((x) => x.id === bid); if (!b) return;
    const p = UI.person(b.person);
    UI.confirm({ title: 'Retry on the next valid address?', body: `<p class="small">${esc(p.name)}'s email bounced (${esc(b.error)}). This is general news, not a legal notice, so WhatsApp to ${esc(p.phone)} is fine: he opted in. For a legal notice Tally would retry at the service address (by hand to section ${UI.secNo(p.sections[0])}) and tell the trustee.</p>`, confirm: 'Send by WhatsApp',
      onConfirm: () => { b.retried = W().meta.today + 'T20:20'; UI.toast(`Sent to ${esc(p.name)} by WhatsApp; delivered. The bounce stays on the record.`); Tally.refresh(); } });
  });
  Tally.action('pp:proof', (id) => UI.toast(`Proof of delivery for ${UI.esc(id)} downloaded (simulated PDF: each address, time, receipt).`));
})();

/* ---------- S70 Owner questions ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const PP = window.TallyPP;
  const HOLIDAYS = ['2026-12-16', '2026-12-25', '2026-12-26', '2027-01-01'];
  PP.addBusinessDays = (iso, n) => { let d = UI.parseDate(iso); let k = 0; while (k < n) { d = new Date(d.getTime() + 86400000); const s = d.toISOString().slice(0, 10); if (d.getUTCDay() !== 0 && d.getUTCDay() !== 6 && !HOLIDAYS.includes(s)) k++; } return d.toISOString().slice(0, 10); };
  const target = (q) => q.target || PP.addBusinessDays(q.askedOn, 5);
  const isOpen = (q) => !q.answer;
  const suggest = (q) => { const t = (q.question || q.text || '').toLowerCase(); return W().rulesAnswers.filter((a) => a.question.toLowerCase().split(/\W+/).filter((w) => w.length > 4).some((w) => t.includes(w))).slice(0, 2); };
  const text = (q) => q.question || q.text || '';
  const sec = (q) => q.section || (UI.person(q.from) && (UI.person(q.from).sections || [])[0]);

  Tally.screen({
    id: 'S70-questions', title: 'Owner questions',
    journeys: ['J4 One missed levy (the tenant who asks whether her remote will be cut off)', 'J1 The levy month (why did my levy go up?)', 'J5 A new trustee takes over (the answers stay with the scheme, not in a WhatsApp chat)'],
    concepts: ['OwnerQuestion (OPEN → ANSWERED)', 'Answer (in writing, by a named trustee)', 'Target time (5 business days)', 'Public FAQ or private', 'RulesAnswer (S60)'],
    persona: 'Lerato Mokoena (chair) assigns; each trustee answers in their portfolio.',
    rules: ['PMR 27(4) records', 'PMR 4(6) occupiers', 'POPIA: private answers stay private'],
    reads: ['ownerQuestions', 'rulesAnswers', 'people', 'tasks (TASK-P-10)'],
    notes: 'Every question gets a written answer from a named trustee within 5 business days, kept on the record. Q-2026-015 (Mrs Venter, January levy before transfer) is open with Pieter\'s draft: edit and send it. Q-2026-011 shows a private answer to the tenant of section 7 ("will my remote be cut off?" No.). Answers marked public become the scheme\'s FAQ in the portal. "New question" records one that arrived by phone or WhatsApp.',
    render(ctx) {
      const w = W();
      const qs = w.ownerQuestions.slice().sort((a, b) => (isOpen(b) - isOpen(a)) || b.askedOn.localeCompare(a.askedOn));
      const q = qs.find((x) => x.id.toLowerCase() === String(ctx.param || '').toLowerCase()) || qs[0];
      const open = qs.filter(isOpen);
      const answered = qs.filter((x) => !isOpen(x));
      const onTime = answered.filter((x) => x.answeredOn <= target(x)).length;
      const days = answered.map((x) => UI.daysBetween(x.askedOn, x.answeredOn));
      const list = qs.map((x) => { const p = UI.person(x.from); const late = isOpen(x) && UI.today() > target(x); return `<a class="card clickable" href="#/S70-questions/${x.id.toLowerCase()}" style="display:block;padding:10px 12px;margin-bottom:8px;${x.id === q.id ? 'border-color:var(--green-700);box-shadow:0 0 0 2px var(--green-100)' : ''}">
          <div class="row between"><span class="tiny muted">${UI.date(x.askedOn, 'short')} · ${esc(PP.channelLabel(x.via === 'PORTAL' ? 'Portal' : x.via))} · section ${UI.secNo(sec(x))}</span>${isOpen(x) ? UI.badge(late ? 'Late' : 'Open', late ? 'red' : 'amber') : UI.badge(x.public ? 'Answered · FAQ' : 'Answered · private', 'green')}</div>
          <div class="small strong mt-1" style="color:var(--ink)">${esc(p ? p.name : x.from)}</div><div class="small" style="color:var(--ink-2)">${esc(text(x).slice(0, 90))}${text(x).length > 90 ? '…' : ''}</div></a>`; }).join('');
      const p = UI.person(q.from);
      const sugg = suggest(q);
      const detail = UI.card({ label: `${q.id} · asked ${UI.date(q.askedOn)} by ${PP.channelLabel(q.via === 'PORTAL' ? 'the portal' : q.via)}`, title: `${esc(p.name)} <span class="muted small">· ${esc((p.roles || []).includes('TENANT') ? 'tenant' : 'owner')}, section ${UI.secNo(sec(q))}</span>`, right: isOpen(q) ? UI.badge('OPEN') : UI.badge('Answered', 'green'),
        body: `<div class="display" style="font-size:22px;line-height:1.35">“${esc(text(q))}”</div>` +
          `<div class="row mt-2 small muted">Target: answer by <b>${UI.date(target(q))}</b> (5 business days) · ${q.assignedTo || q.answeredBy ? 'with ' + esc(UI.name(q.assignedTo || q.answeredBy)) : 'not assigned'} ${q.incident ? UI.ref(q.incident) : ''} ${q.ruleAmendment ? UI.ref(q.ruleAmendment) : ''}</div>` +
          (isOpen(q) ? `<form id="pp-answer" class="mt-2">${UI.fields([{ name: 'answer', label: 'Answer, in writing', type: 'textarea', value: q.draft || '' }, { name: 'public', label: 'Who sees the answer', type: 'radio', value: 'private', options: [['private', 'Only the person who asked'], ['public', 'Also the scheme FAQ in the portal (no names)']] }])}</form>` +
            (sugg.length ? UI.callout('blue', `<b>From the rules assistant.</b> ${sugg.map((a) => `<div class="mt-1"><i>${esc(a.question)}</i> ${esc(a.answer.slice(0, 160))}… <span class="tiny muted">${a.sources.map(esc).join('; ')}</span> ${UI.button({ label: 'Use', size: 'small', action: 'pp:q-use', arg: a.id })}</div>`).join('')}`) : '')
            : `<div class="mt-2" style="background:var(--green-100);border-radius:10px;padding:12px 14px"><div class="tiny muted">Answered ${UI.date(q.answeredOn)} by ${esc(UI.name(q.answeredBy))} · ${UI.daysBetween(q.askedOn, q.answeredOn) === 0 ? 'same day' : UI.plural(UI.daysBetween(q.askedOn, q.answeredOn), 'day')} · ${q.public ? 'public in the FAQ' : 'private'}</div><div class="mt-1">${esc(q.answer)}</div>${q.rule ? `<div class="mt-1">${UI.rule(q.rule)}</div>` : ''}</div>`),
        foot: isOpen(q) ? UI.button({ label: 'Send the answer', kind: 'primary', action: 'pp:q-answer', arg: q.id }) + UI.button({ label: 'Assign…', action: 'pp:q-assign', arg: q.id }) + UI.button({ label: 'Ask the rules assistant', go: '#/S60-ask' }) : UI.button({ label: q.public ? 'Make private' : 'Add to the FAQ', action: 'pp:q-public', arg: q.id }) + UI.button({ label: 'Follow-up…', action: 'pp:q-new', arg: q.from }) });
      return UI.pageHeader({ crumbs: ['People', { label: 'Owners', go: '#/S68-owners' }, 'Owner questions'], kicker: 'S70 · questions inbox', title: 'Answered in writing, by a named trustee',
        subtitle: 'Questions from the portal, email and WhatsApp land here, get an owner and a target, and the answer is kept on the record.',
        actions: [{ label: 'New question…', kind: 'primary', action: 'pp:q-new' }] }) +
        UI.stats([
          { label: 'Open', value: String(open.length), tone: open.length ? 'amber' : 'green', sub: open.map((x) => `${x.id} due ${UI.date(target(x), 'short')}`).join(' · ') || 'nothing waiting', dark: true },
          { label: 'Answered on time', value: `${onTime}<span class="muted" style="font-size:20px"> / ${answered.length}</span>`, sub: 'within 5 business days', tone: 'green' },
          { label: 'Typical time to answer', value: days.length ? `${Math.round(days.reduce((a, b) => a + b, 0) / days.length * 10) / 10} days` : '—', sub: 'average this quarter' },
          { label: 'In the public FAQ', value: String(answered.filter((x) => x.public).length), sub: 'shown to owners and tenants, without names' },
        ]) +
        `<div class="split-r mt-3"><div>${UI.sectionLabel('Inbox', `${qs.length} this quarter`)}${list}</div><div class="stack">${detail}${UI.callout('green', '<b>Kept private where it should be.</b> Q-2026-011 came from the tenant of section 7 about a letter addressed to her landlord. The answer told her the debt is not hers and her access will not change, without telling her anything about the owner\'s account (PMR 4(6)).')}</div></div>`;
    },
  });

  Tally.action('pp:q-use', (rid) => { const a = W().rulesAnswers.find((x) => x.id === rid); const t = document.querySelector('#pp-answer textarea'); if (t && a) { t.value = a.answer + ' (' + a.sources.join('; ') + ')'; t.focus(); } });
  Tally.action('pp:q-answer', (id) => {
    const q = W().ownerQuestions.find((x) => x.id === id); const v = UI.formValues(document.getElementById('pp-answer'));
    if (!v.answer || v.answer.length < 10) { UI.toast('Write the answer first.', 'red'); return; }
    Object.assign(q, { answer: v.answer, answeredBy: Tally.personId(), answeredOn: W().meta.today, public: v.public === 'public', state: 'ANSWERED' });
    const t = W().tasks.find((x) => x.ref === id); if (t) t.state = 'DONE';
    const p = UI.person(q.from);
    UI.toast(`Answer sent to ${UI.esc(p.name)} by ${UI.esc(PP.channelLabel(p.prefers))}${q.public ? ', and added to the FAQ' : ''}. Kept on the record.`);
    Tally.refresh();
  });
  Tally.action('pp:q-public', (id) => { const q = W().ownerQuestions.find((x) => x.id === id); q.public = !q.public; UI.toast(q.public ? 'Added to the portal FAQ (no names shown).' : 'Now private to the person who asked.'); Tally.refresh(); });
  Tally.action('pp:q-assign', (id) => {
    const q = W().ownerQuestions.find((x) => x.id === id);
    UI.drawer.open({ kicker: q.id, title: 'Assign the question', fields: [{ name: 'to', label: 'Who answers', type: 'select', value: q.assignedTo, options: [['per-pieter-vanwyk', 'Pieter van Wyk (money)'], ['per-lerato-mokoena', 'Lerato Mokoena (chair, rules)'], ['per-anele-dube', 'Anele Dube (building)']] }, { name: 'note', label: 'Note to the trustee', type: 'textarea' }], submit: 'Assign',
      onSubmit(v) { q.assignedTo = v.to; UI.toast(`${q.id} is with ${UI.esc(UI.firstName(v.to))}; it shows on their Today with the target date.`); Tally.refresh(); } });
  });
  Tally.action('pp:q-new', (from) => {
    const w = W();
    UI.drawer.open({ kicker: 'S70 · new question', title: 'Record a question', subtitle: 'For questions that arrived by phone, WhatsApp or in the passage. The person gets a written answer.',
      fields: [
        { name: 'from', label: 'From', type: 'select', value: from, options: w.people.filter((p) => (p.sections || []).length && !p.org && !(p.roles || []).includes('BUYER')).map((p) => [p.id, `${p.name} (section ${UI.secNo(p.sections[0])})`]) },
        { name: 'via', label: 'How it came', type: 'select', options: [['WHATSAPP', 'WhatsApp'], ['CALL', 'Phone call'], ['EMAIL', 'Email'], ['IN_PERSON', 'In person']] },
        { name: 'text', label: 'The question, in their words', type: 'textarea', required: true },
        { name: 'assign', label: 'Who answers', type: 'select', options: [['per-pieter-vanwyk', 'Pieter (money)'], ['per-lerato-mokoena', 'Lerato (chair)'], ['per-anele-dube', 'Anele (building)']] },
      ], submit: 'Save and assign',
      onSubmit(v) {
        if (!v.text) { UI.toast('Write the question.', 'red'); return false; }
        const id = `Q-2026-0${16 + w.ownerQuestions.filter((q) => q.captured).length}`;
        w.ownerQuestions.push({ id, from: v.from, section: UI.person(v.from).sections[0], askedOn: w.meta.today, via: v.via, question: v.text, answer: null, state: 'OPEN', assignedTo: v.assign, captured: true });
        UI.toast(`${id} recorded; ${UI.esc(UI.firstName(v.assign))} answers by ${UI.date(PP.addBusinessDays(w.meta.today, 5), 'short')}.`);
        Tally.go(`#/S70-questions/${id.toLowerCase()}`);
      } });
  });
})();

/* ---------- portal helpers, S71 Owner home, S72 My statement ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const PP = window.TallyPP;
  const GROUPS = [
    ['Building insurance', ['BL-INS'], '#5b3f86'], ['Water, electricity and refuse (common areas)', ['BL-ELEC', 'BL-WATER', 'BL-REFUSE'], '#285a85'],
    ['Security and the gate', ['BL-SECURITY'], '#22604a'], ['Garden, cleaning and pest control', ['BL-GARDEN', 'BL-CLEAN', 'BL-PEST'], '#2d7659'],
    ['Repairs and maintenance', ['BL-RM-GEN', 'BL-RM-PLUMB', 'BL-RM-ELEC', 'BL-RM-GATES', 'BL-RM-FIRE'], '#c98a1b'], ['Bookkeeping, audit, tax and bank', ['BL-AUDIT', 'BL-BOOKKEEPING', 'BL-TAX', 'BL-BANK'], '#6e6f66'],
    ['Legal, printing and contingency', ['BL-LEGAL', 'BL-PRINT', 'BL-CONSUMABLES', 'BL-SUNDRY'], '#9b8a6a'],
  ];
  /** an owner's monthly admin levy split by what it pays for (PQ × budget line ÷ 12) */
  PP.whereItGoes = (secId) => {
    const s = UI.section(secId); const lines = W().budgetLines;
    const sum = (ids) => lines.filter((l) => ids.includes(l.id)).reduce((a, l) => a + l.annual, 0);
    const rows = GROUPS.map(([label, ids, color]) => ({ label, color, annual: sum(ids), monthly: Math.round(s.levyPQ * sum(ids) / 12 * 100) / 100 }));
    const interest = Math.round(s.levyPQ * sum(['BL-INT-ADMIN']) / 12 * 100) / 100;
    return { rows, interest, admin: s.monthlyLevy.admin, reserve: s.monthlyLevy.reserve, csos: s.monthlyLevy.csos, total: s.monthlyLevy.total, pq: s.levyPQ };
  };
  PP.why = (e, sec) => {
    const pq = UI.pq(sec.levyPQ);
    if (e.type === 'ADMIN_LEVY') return e.adjustment ? 'Back-dated: the new admin levy for March to June, charged once on 1 July after the AGM approved the budget (TR-2026-06; levy notice of 26 Jun).' : e.period < '2026-07' ? 'Last year\'s levy, carried over until the AGM set the new one (STSMA s3(2)).' : `Your share (participation quota ${pq}) of the R480 000 admin budget approved at the AGM (AGM-2026-04), monthly from July (TR-2026-06).`;
    if (e.type === 'RESERVE_LEVY') return e.adjustment ? 'Back-dated reserve contribution for March to June (TR-2026-06).' : e.period < '2026-07' ? 'Last year\'s reserve contribution (R72 000 a year), carried over until the AGM set the new one (STSMA s3(2)).' : `Your share (${pq}) of the R86 400 a year set aside for the 10-year maintenance plan. It sits in a separate reserve account.`;
    if (e.type === 'CSOS_LEVY') return 'Collected for the Community Schemes Ombud Service and paid over every quarter; it is not the body corporate\'s money (CSOS Regs reg 11).';
    if (e.type === 'INTEREST') return 'Interest at 1.5% a month on the amount overdue, as the trustees resolved on 25 June 2026 (TR-2026-07) and the levy notice said.';
    if (e.type === 'RECEIPT') return `Your payment, received at the bank on ${UI.date(e.valueDate, 'dmy')}${e.note ? '. ' + e.note : ''}.`;
    return e.text;
  };
  PP.TYPE = { ADMIN_LEVY: ['Admin levy', 'grey'], RESERVE_LEVY: ['Reserve levy', 'blue'], CSOS_LEVY: ['CSOS levy', 'violet'], INTEREST: ['Interest', 'amber'], RECEIPT: ['Payment', 'green'] };
  PP.payBox = (sec, amount, extra) => `<div style="background:var(--paper);border-radius:10px;padding:12px 14px" class="small">${UI.dl([['Bank', 'FNB · Body Corporate of Mopanie Gardens'], ['Account', '<span class="mono">62•• ••• 4418</span> · branch 250655'], ['Reference', `<b class="mono" style="font-size:16px">${esc(sec.reference)}</b> <span class="tiny muted">so it is matched to you the same day</span>`], amount != null ? ['Amount', `<b>${UI.money(amount)}</b>`] : null])}${extra || ''}</div>`;
  PP.portalHead = (who, kicker, title, subtitle, actions) => `<div class="page-head"><div class="titles"><div class="kicker">${esc(kicker)}</div><div class="display">${title}</div>${subtitle ? `<div class="subtitle">${subtitle}</div>` : ''}</div>${actions ? `<div class="page-actions">${UI.buttons(actions)}</div>` : ''}</div>`;
  PP.tenantOnly = (who, what) => PP.portalHead(who, `Section ${who.sec.number} · tenant`, 'This page is for the owner', '') + UI.card({ body: `<p>${esc(what)} belongs to the owner of section ${who.sec.number}, Mr Naidoo. It is never shown to occupiers: the levy is the owner's debt, not yours (PMR 4(6)).</p><div class="row mt-2">${UI.button({ label: 'Your home page', kind: 'primary', go: '#/S76-tenant-home' })}${UI.button({ label: 'Report a problem', go: '#/S73-owner-report' })}${UI.button({ label: 'The conduct rules', go: '#/S74-owner-documents' })}</div>` });

  /* ---------- S71 Owner home ---------- */
  Tally.screen({
    id: 'S71-owner-home', title: 'Owner home',
    journeys: ['J4 One missed levy (Mr Naidoo sees his arrangement privately)', 'J2 The burst geyser (Mr Molefe followed the ceiling repair)', 'J1 The levy month (pay with the right reference)'],
    concepts: ['OwnerView', 'Statement balance', 'PaymentArrangement', 'Where the levy goes (budget lines × PQ)', 'Notice', 'Incident'],
    persona: 'Two owners: Mr Molefe (section 9, pays on the 1st) and Mr Naidoo (section 7, a landlord under an acknowledgement of debt). Switch with the select in the door bar, or open #/S71-owner-home/landlord.',
    rules: ['PMR 25(7) statement on request', 'PMR 4(6) tenant never sees it', 'PMR 20(2)(a) the vote stays', 'TR-2026-07 interest'],
    reads: ['portal.owner / portal.landlord', 'ownerAccounts[section]', 'paymentArrangements AOD-2026-001', 'budgetLines', 'communications', 'incidents', 'meetings AGM-2027'],
    notes: 'The owner\'s first screen: the balance, the next due date with the right reference, the latest notices and one tap to report or ask. Mr Molefe owes nothing; his levy is split into what it pays for (his share of each budget line). Mr Naidoo sees what he owes, the arrangement he signed and the next two payments, privately and plainly; nothing here shames him, and the tenant never sees it.',
    render(ctx) {
      const who = PP.who(ctx);
      if (who.tenant) return Tally.screens['S76-tenant-home'].render(ctx);
      const w = W(); const acc = who.acc; const sec = who.sec; const p = who.p;
      const land = who.key === 'landlord';
      const aod = land ? w.paymentArrangements.find((a) => a.id === 'AOD-2026-001') : null;
      const due = land ? w.portal.landlord.nextDue : [{ date: w.portal.owner.nextDue.date, amount: w.portal.owner.nextDue.amount, what: 'January levy' }];
      const months = ['2026-07', '2026-08', '2026-09', '2026-10', '2026-11', '2026-12'];
      const paidBy = months.map((m) => acc.entries.filter((e) => e.type === 'RECEIPT' && e.period === m).reduce((s, e) => s + e.credit, 0));
      const g = PP.whereItGoes(who.secId);
      const notices = (land ? w.portal.landlord.notices : w.portal.owner.notices).map((id) => w.communications.find((m) => m.id === id)).filter(Boolean);
      const inc = land ? [] : w.portal.owner.myIncidents.map((id) => w.incidents.find((i) => i.id === id));
      const agm = w.meetings.find((m) => m.id === 'AGM-2027');
      const owes = acc.balance > 0.005;
      const hero = `<div class="grid-2">
        ${UI.card({ body: `<div class="kicker">${owes ? 'Your balance today' : 'Your account'}</div><div class="bignum xl ${owes ? 'warn-text' : 'pos'}" style="font-family:var(--font-display)">${UI.money(acc.balance)}</div><div class="small muted">${owes ? `includes the arrangement balance; interest continues at 1.5% a month on what is overdue` : 'Nothing owed. Thank you: December was paid on 1 Dec.'}</div>
          <div class="section-label mt-2">Next ${due.length > 1 ? 'payments' : 'payment'}</div>${due.map((d) => `<div class="row between" style="padding:4px 0;border-bottom:1px dashed var(--line)"><span><b>${UI.date(d.date)}</b> <span class="small muted">${esc(d.what)}</span></span><b class="num">${UI.money(d.amount)}</b></div>`).join('')}
          <div class="mt-2">${PP.payBox(sec, null)}</div>`, foot: UI.button({ label: 'Pay now', kind: 'primary', action: 'pp:pay' }) + UI.button({ label: 'My statement', go: '#/S72-owner-statement' }) + UI.button({ label: 'Download statement (PDF)', action: 'pp:stmt-pdf' }) })}
        ${land ? UI.card({ tone: 'blue', label: 'Your arrangement', title: `Acknowledgement of debt, signed ${UI.date(aod.signedOn, 'dm')}`, body: `<div class="small">You acknowledged ${UI.money(aod.acknowledgedAmount)} at 30 November (${UI.money(aod.acknowledgedMadeUpOf.levies)} levies and ${UI.money(aod.acknowledgedMadeUpOf.interest)} interest), in three instalments, with every new levy paid on its due date.</div>` +
          UI.checklist(aod.instalments.map((i) => ({ done: i.state === 'PAID', label: `Instalment ${i.n}: ${UI.money(i.amount)}${i.plus ? ' plus interest to the day' : ''}`, note: i.state === 'PAID' ? `Paid ${UI.date(i.paidOn, 'dm')} · thank you` : `Due ${UI.date(i.due)}` }))) +
          UI.meter(1, 3, '') + `<div class="tiny muted mt-1">1 of 3 paid. If an instalment or a levy is missed, the full balance becomes due and the trustees may go to CSOS (clause 6).</div>`, foot: UI.docChip('DOC-AOD-2026-001', 'The signed agreement') + UI.button({ label: 'Ask about my account', size: 'small', action: 'pp:ask', arg: 'account' }) })
        : UI.card({ label: `Where your ${UI.money(g.total)} a month goes`, title: `Section ${sec.number} · ${sec.floorArea} m² · participation quota ${UI.pq(g.pq)}`, body: UI.hbars(g.rows.map((r) => ({ label: `<span class="small">${esc(r.label)}</span>`, value: r.monthly, color: r.color }))) + `<div class="row between small mt-1 muted"><span>Less your share of bank interest earned</span><span class="num">${UI.money(g.interest)}</span></div><div class="row between small strong"><span>Admin levy</span><span class="num">${UI.money(g.admin)}</span></div><div class="row between small"><span>Reserve for the 10-year plan</span><span class="num">${UI.money(g.reserve)}</span></div><div class="row between small"><span>CSOS levy (passed on to the Ombud)</span><span class="num">${UI.money(g.csos)}</span></div>`, foot: '<span class="small muted">From the FY2026/27 budget approved at the AGM of 18 June 2026.</span> ' + UI.button({ label: 'The budget', size: 'small', go: '#/S74-owner-documents' }) })}
      </div>`;
      return PP.portalHead(who, `Section ${sec.number}, Mopanie Gardens · ${UI.date(w.meta.today, 'long')}`, `Good evening, ${esc(p.title)} ${esc(p.name.split(' ').slice(-1)[0])}.`, land ? `You let section ${sec.number} to Ms Mahlangu. What you owe stays between you and the trustees: she does not see this page.` : 'Your levy, your building and your scheme, on your phone.',
        [{ label: 'Report a problem', kind: 'primary', go: '#/S73-owner-report' }, { label: 'Ask the trustees', action: 'pp:ask' }]) +
        hero +
        `<div class="grid-3 mt-3">
          ${UI.card({ label: 'Notices to you', title: `${notices.length} recent`, body: notices.map((m) => `<div style="padding:6px 0;border-bottom:1px dashed var(--line)"><div class="tiny muted">${UI.date(m.sentOn, 'short')} · from ${esc(UI.shortName(m.from))}</div><div class="small strong">${esc(m.subject)}</div>${m.document ? UI.docChip(m.document, 'Open') : ''}</div>`).join('') })}
          ${UI.card({ label: 'Payments this half-year', title: `${UI.money(paidBy.reduce((a, b) => a + b, 0))} paid`, body: UI.bars(months.map((m, i) => ({ label: UI.date(m + '-01', 'mon').slice(0, 3), value: paidBy[i], tone: paidBy[i] ? '' : 'alt', show: paidBy[i] ? '' : '—' })), { height: 110 }) + `<div class="tiny muted">${land ? 'October and November were not paid; December came with instalment 1.' : 'Paid on time every month with MG09.'}</div>` })}
          ${UI.card({ label: 'Your building', title: land ? 'Section 7 · Block A, first floor' : 'Your reports', body: land ? `<div class="small">Your tenant reports problems in the portal; you are copied on anything that is the owner's to fix. Nothing open on section 7.</div><div class="small mt-1">Tenant on the register: <b>Palesa Mahlangu</b>, since 1 Mar 2024, rules signed.</div>` : inc.map((i) => `<div class="small"><b>${esc(i.description)}</b></div><div class="tiny muted mt-1">Reported by Ms Botha (section 14) 12 Nov · your ceiling repaired 3 Dec · you signed it off 4 Dec · paid by the insurance, no excess for you</div><div class="mt-1">${UI.badge('Fixed', 'green')}</div>`).join(''), foot: UI.button({ label: 'Report a problem', size: 'small', go: '#/S73-owner-report' }) })}
        </div><div class="mt-3"></div>` +
        UI.card({ label: 'Coming up', title: `Annual general meeting · ${UI.date(agm.date, 'long')} · ${esc(agm.time)}`, right: UI.badge(`${UI.daysBetween(w.meta.today, agm.date)} days`, 'blue'), body: `<div class="small">${esc(agm.place)}. The notice and the pack come by 14 May. ${land ? 'You keep your vote: arrears alone never take it away (PMR 20(2)(a)). If you cannot come, appoint a proxy by link.' : 'You can attend by video, or appoint a proxy by link.'}</div>`, foot: UI.button({ label: 'Meeting and proxy', size: 'small', kind: 'primary', go: '#/S75-owner-meeting' }) }) +
        PP.behind(`${UI.ref(who.secId, 'S12 ' + UI.secLabel(who.secId) + ' account')} ${land ? UI.ref('FN-2026-011', 'S23 final notice') + ' ' + UI.ref('AOD-2026-001', 'S24 arrangement') + ' ' + UI.ref('ARR-2026-007', 'S22 file') : UI.ref('CLM-2026-002', 'S44 claim') + ' ' + UI.ref('INC-2026-031')} ${UI.link('S68-owners', 'S68 register')}`);
    },
    mount(el, ctx) { PP.syncTop(ctx); },
  });

  Tally.action('pp:pay', () => {
    const who = PP.who(Tally.ctx()); const land = who.key === 'landlord';
    const amt = land ? 1670 + 1200 : 2030;
    UI.modal.open({ title: 'Pay your levy', subtitle: 'By EFT from your own bank app: Tally never holds your money.', body: PP.payBox(who.sec, amt, land ? '<div class="tiny muted mt-1">January levy R1 670.00 (due Mon 4 Jan) plus instalment 2 R1 200.00 (due Thu 7 Jan). Pay them together if you like; the reference does the rest.</div>' : '<div class="tiny muted mt-1">The January levy is due on Monday 4 January (1 January is a public holiday).</div>') + UI.callout('blue', 'Payments reach the body corporate\'s own account at FNB. Tally matches your reference when the trustees import the statement, usually the next morning, and your statement shows it.'),
      actions: [{ label: 'Close' }, { label: 'Copy the details', kind: 'primary', onClick: () => UI.toast('Bank details and reference copied.') }] });
  });
  Tally.action('pp:stmt-pdf', () => UI.toast('Statement since 1 March 2026 downloaded (simulated PDF), with levies and interest shown separately (PMR 25(7)).'));
  Tally.action('pp:ask', (about) => {
    const who = PP.who(Tally.ctx());
    UI.drawer.open({ kicker: 'Ask the trustees', title: 'Your question', subtitle: 'A named trustee answers in writing, usually within 5 business days. Only you see the answer unless you agree otherwise.',
      fields: [{ name: 'topic', label: 'About', type: 'select', value: about === 'account' ? 'MONEY' : 'GENERAL', options: [['MONEY', 'My levy or account'], ['BUILDING', 'The building'], ['RULES', 'The rules'], ['MEETING', 'Meetings and decisions'], ['GENERAL', 'Something else']] }, { name: 'text', label: 'Your question', type: 'textarea', required: true, placeholder: 'e.g. Can I pay the January levy and the instalment together?' }, { name: 'file', label: 'Attach (optional)', type: 'file' }], submit: 'Send to the trustees',
      onSubmit(v) {
        if (!v.text) { UI.toast('Write your question.', 'red'); return false; }
        const w = W(); const id = `Q-2026-0${16 + w.ownerQuestions.filter((q) => q.captured).length}`;
        const to = v.topic === 'MONEY' ? 'per-pieter-vanwyk' : v.topic === 'BUILDING' ? 'per-anele-dube' : 'per-lerato-mokoena';
        w.ownerQuestions.push({ id, from: who.id, section: who.secId, askedOn: w.meta.today, via: 'PORTAL', question: v.text, answer: null, state: 'OPEN', assignedTo: to, captured: true });
        UI.toast(`Sent (${id}). ${UI.esc(UI.name(to))} will answer by ${UI.date(PP.addBusinessDays(w.meta.today, 5), 'short')}.`);
      } });
  });

  /* ---------- S72 My statement ---------- */
  Tally.screen({
    id: 'S72-owner-statement', title: 'My statement',
    journeys: ['J1 The levy month (Ms Khumalo\'s R4.36 of interest, explained)', 'J4 One missed levy (Mr Naidoo\'s statement, the same one CSOS would see)'],
    concepts: ['Statement', 'StatementLine (type, basis, rule)', 'Receipt (value date)', 'Interest (TR-2026-07)', 'Running balance'],
    persona: 'The owner: "Just show me what I\'m paying for." Mr Molefe (section 9) or Mr Naidoo (section 7).',
    rules: ['PMR 25(7) statement history', 'TR-2026-06 levies', 'TR-2026-07 interest', 'STSMA s3(2) carry-over', 'CSOS Regs reg 11'],
    reads: ['ownerAccounts[section].entries', 'sections[].levyPQ', 'budgets', 'resolutions TR-2026-06, TR-2026-07'],
    notes: 'Every line of the year with its type, its reason and the resolution behind it: the same ledger the trustees, the auditor and a CSOS adjudicator see (S12), written for an owner. Open the lines for July (the back-dated adjustment) and, for Mr Naidoo, October and November (interest at 1.5% a month: R24.24 and R48.79). "Query this line" sends a question about that exact line to the finance trustee.',
    render(ctx) {
      const who = PP.who(ctx);
      if (who.tenant) return PP.tenantOnly(who, 'The levy statement');
      const w = W(); const acc = who.acc; const sec = who.sec;
      const range = Tally.state.stmtRange || 'recent';
      const entries = acc.entries.filter((e) => range === 'year' || e.date >= '2026-10-01');
      const charged = acc.entries.filter((e) => e.type !== 'RECEIPT').reduce((s, e) => s + e.debit, 0);
      const paid = acc.entries.filter((e) => e.type === 'RECEIPT').reduce((s, e) => s + e.credit, 0);
      const interest = acc.entries.filter((e) => e.type === 'INTEREST').reduce((s, e) => s + e.debit, 0);
      const periods = [...new Set(entries.map((e) => e.period))];
      const body = periods.map((per) => {
        const es = entries.filter((e) => e.period === per);
        const end = es[es.length - 1].balance;
        return `<tr><td colspan="5" style="background:var(--paper);padding:8px 10px"><div class="row between"><b>${UI.date(per + '-01', 'month')}</b><span class="small muted">balance at month-end <b class="${end > 0.005 ? 'neg' : ''}">${UI.money(end)}</b></span></div></td></tr>` +
          es.map((e) => `<tr><td class="nowrap small">${UI.date(e.date, 'short')}</td><td><div class="row" style="gap:6px">${UI.badge(PP.TYPE[e.type][0], PP.TYPE[e.type][1])}<span class="small strong">${esc(e.text)}</span></div><div class="tiny muted mt-1" style="max-width:560px">${esc(PP.why(e, sec))}</div></td><td class="num">${e.debit ? UI.money(e.debit) : ''}</td><td class="num pos">${e.credit ? UI.money(e.credit) : ''}</td><td class="num"><b>${UI.money(e.balance)}</b><div><button type="button" class="btn small ghost" data-action="pp:line-query" data-arg="${e.id}" style="padding:1px 6px;font-size:11px">Query this line</button></div></td></tr>`).join('');
      }).join('');
      return PP.portalHead(who, `Section ${sec.number} · ${esc(UI.ownerName(who.secId))} · reference ${esc(sec.reference)}`, 'My statement', 'Every charge and payment since 1 March 2026, each with the reason and the decision behind it.',
        [{ label: 'Download PDF', kind: 'primary', action: 'pp:stmt-pdf' }, { label: 'Pay', action: 'pp:pay' }]) +
        UI.stats([
          { label: 'Balance today', value: UI.money(acc.balance), dark: true, sub: acc.balance > 0.005 ? 'see the arrangement on your home page' : 'nothing owed' },
          { label: 'Charged this year', value: UI.money(charged), sub: 'levies, the July adjustment, CSOS levy and interest' },
          { label: 'Paid this year', value: UI.money(paid), tone: 'green', sub: `${acc.entries.filter((e) => e.type === 'RECEIPT').length} payments` },
          { label: 'Interest this year', value: UI.money(interest), tone: interest > 0 ? 'amber' : 'green', sub: interest > 0 ? 'only on amounts paid late (TR-2026-07)' : 'never late, never charged' },
        ]) +
        `<div class="row mt-3 mb-1 between">${UI.seg([{ label: 'The whole year', action: 'pp:stmt-range', arg: 'year', active: range === 'year' }, { label: 'Since October', action: 'pp:stmt-range', arg: 'recent', active: range !== 'year' }])}<span class="small muted">Newest at the bottom · the levy is due on the 1st, or the next business day</span></div>` +
        `<div class="table-wrap"><table class="t"><thead><tr><th style="width:70px">Date</th><th>What and why</th><th class="num">Charged</th><th class="num">Paid</th><th class="num">Balance</th></tr></thead><tbody>${body}</tbody></table></div>` +
        `<div class="grid-2 mt-3">${UI.callout('blue', `<b>How your levy is worked out.</b> Section ${sec.number} is ${sec.floorArea} m² of the scheme's 2 000 m², so its participation quota is ${UI.pq(sec.levyPQ)}: it pays ${UI.pct(sec.levyPQ, 2)} of the admin budget and of the reserve contribution. Payments go first to interest, then to the oldest unpaid levy.`)}${UI.callout('green', 'If you think a line is wrong, use "Query this line". The finance trustee answers in writing; if you still disagree you may go to the trustees and then to CSOS (CSOS Act s38).')}</div>` +
        PP.behind(`${UI.ref(who.secId, 'S12 owner account')} ${who.key === 'landlord' ? UI.ref('FN-2026-011', 'S23 final notice') : ''} ${UI.ref('TR-2026-07')} ${UI.ref('TR-2026-06')}`);
    },
    mount(el, ctx) { PP.syncTop(ctx); },
  });
  Tally.action('pp:stmt-range', (r) => { Tally.state.stmtRange = r; Tally.refresh(); });
  Tally.action('pp:line-query', (eid) => {
    const who = PP.who(Tally.ctx()); const e = who.acc.entries.find((x) => x.id === eid);
    UI.drawer.open({ kicker: 'Query a line', title: `${UI.date(e.date)} · ${UI.esc(e.text)}`, subtitle: `${e.debit ? 'Charged ' + UI.money(e.debit) : 'Paid ' + UI.money(e.credit)} · line ${e.id}`, body: UI.callout('blue', UI.esc(PP.why(e, who.sec))),
      fields: [{ name: 'text', label: 'What looks wrong?', type: 'textarea', placeholder: 'e.g. I paid on the 1st; why is there interest?' }, { name: 'proof', label: 'Proof of payment (optional)', type: 'file' }], submit: 'Send to the finance trustee',
      onSubmit(v) {
        if (!v.text) { UI.toast('Say what looks wrong.', 'red'); return false; }
        const w = W(); const id = `Q-2026-0${16 + w.ownerQuestions.filter((q) => q.captured).length}`;
        w.ownerQuestions.push({ id, from: who.id, section: who.secId, askedOn: w.meta.today, via: 'PORTAL', question: `About ${e.id} (${e.text}): ${v.text}`, answer: null, state: 'OPEN', assignedTo: 'per-pieter-vanwyk', line: e.id, captured: true });
        UI.toast(`Sent as ${id} to Pieter van Wyk, with the line attached. Answer by ${UI.date(PP.addBusinessDays(w.meta.today, 5), 'short')}.`);
      } });
  });
})();

/* ---------- S73 Report a problem, S74 Documents ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const PP = window.TallyPP;
  const KINDS = {
    GEYSER: ['Geyser burst or leaking', 'red', 'Switch the geyser isolator off at your DB board, then close the water at the stopcock. Take photos before anything is moved or thrown away: the insurer needs them. Emergency: Anele Dube 072 555 0116; the insurer\'s geyser line +27 10 555 0199.'],
    WATER: ['Water leak, damp or a stain', 'amber', 'If water is running, close the stopcock. Photograph the stain with something for scale, and the room above if you can. A leak from the unit above is usually that owner\'s to fix (s13(1)(c)); the trustees will find out where it comes from.'],
    ELECTRICAL: ['Electrical: lights, sparks, tripping', 'red', 'Do not touch exposed wires. Switch the circuit off at the DB. Common-area lights and the gate are the body corporate\'s; anything after your own meter is yours.'],
    ROOF: ['Roof, gutters or outside walls', 'amber', 'Photograph from the ground; do not climb. Gutters overflowing in rain usually mean a blockage.'],
    GATE: ['Gate, remote or security', 'amber', 'If the gate is stuck open, tell Sentinel (armed response) as well. A remote that does not work: try a new battery first; remotes belong to the occupier.'],
    PESTS: ['Pests', 'blue', 'Common areas are treated twice a year (March, December). Inside your section, conduct rule 11 asks you to keep it free of pests.'],
    OTHER: ['Something else', 'blue', 'Describe it and add a photo. A trustee will tell you who fixes it, and when.'],
  };
  const PLACES = ['My section', 'The unit above or next to me', 'Stairwell or passage', 'Garden or lapa', 'Parking or driveway', 'Gate or boundary wall', 'Refuse area', 'Roof or gutters'];

  Tally.screen({
    id: 'S73-owner-report', title: 'Report a problem',
    journeys: ['J2 The burst geyser (Ms Botha reports at 07:05 with photos)', 'J7 A neighbour\'s leak (the tenant below reports stains)', 'J4 (the tenant reports; her landlord is copied)'],
    concepts: ['Incident (REPORTED → ROUTED → …)', 'Make-safe guidance', 'Photos as evidence', 'Who fixes what (S37)', 'Occupier as reporter'],
    persona: 'Any owner or tenant. Ms Mahlangu (tenant, section 7) reports most problems at her block because she lives there.',
    rules: ['STSMA s3(1)(l) body corporate maintains common property', 'STSMA s13(1)(c) owner maintains the section', 'PMR 31(1) geysers', 'PMR 23 insurance'],
    reads: ['incidents', 'policy (excess, geyser line)', 'people', 'sections'],
    notes: 'Pick what happened and the make-safe steps change (geyser: isolator off, stopcock, photos before anything moves). Drop photos, say where and how urgent, and "Send the report" opens an incident that Anele sees on Today and that "who fixes what" (S37) answers. Below: this person\'s reports and where each one stands.',
    render(ctx) {
      const who = PP.who(ctx); const w = W();
      const st = Tally.state.reportForm || { kind: 'WATER', urgency: 'URGENT' };
      const k = KINDS[st.kind] || KINDS.WATER;
      const mine = w.incidents.filter((i) => i.reportedBy === who.id || (i.affected || []).includes(who.secId) && !who.tenant || (who.key === 'landlord' && i.reportedBy === 'per-palesa-mahlangu')).sort((a, b) => String(b.reportedAt || b.reportedOn).localeCompare(String(a.reportedAt || a.reportedOn)));
      const last = Tally.state.lastReport ? w.incidents.find((i) => i.id === Tally.state.lastReport) : null;
      const form = `<form id="pp-report" autocomplete="off">` + UI.fields([
        { name: 'kind', label: 'What is it?', type: 'select', value: st.kind, options: Object.entries(KINDS).map(([id, v]) => [id, v[0]]) },
        { name: 'place', label: 'Where?', type: 'select', value: st.place, options: PLACES },
        { name: 'text', label: 'What do you see?', type: 'textarea', value: st.text || '', placeholder: 'e.g. A brown stain on my bathroom ceiling, bigger since Monday. It drips when the people upstairs shower.' },
        { name: 'urgency', label: 'How urgent?', type: 'radio', value: st.urgency, options: [['EMERGENCY', '<b>Emergency</b>: water running, sparks, gate open'], ['URGENT', '<b>This week</b>: getting worse'], ['ROUTINE', '<b>When you can</b>']] },
        { name: 'access', label: 'When can someone come in?', type: 'select', options: ['Weekdays after 17:00', 'Any weekday, a key is with a neighbour', 'Saturday morning', 'Call me first'] },
      ]) + `<div class="field"><span class="lab">Photos (before anything is moved)</span>${UI.dropzone({ id: 'pp-photos', title: 'Drop photos here', hint: 'or tap to take or choose · JPG, PNG, HEIC · up to 10' })}</div></form>`;
      return PP.portalHead(who, `${who.tenant ? 'Tenant' : 'Owner'}, section ${who.sec.number}`, 'Report a problem', 'Tell us once, with photos. You will see who fixes it and when.') +
        (last ? UI.callout('green', `<b>${esc(last.id)} is with the trustees.</b> Anele Dube (maintenance trustee) sees it now${last.urgency === 'EMERGENCY' ? ' and is phoned for an emergency' : ''}. ${who.key === 'tenant' ? 'Your landlord is copied if it is the owner\'s to fix.' : ''} You will get a WhatsApp when someone is booked.`) : '') +
        `<div class="split mt-2"><div>${UI.card({ title: 'Your report', body: form, foot: UI.button({ label: 'Send the report', kind: 'primary', action: 'pp:report' }) + `<span class="small muted">From ${esc(who.p.name)} · ${esc(who.p.phone)}</span>` })}</div>
        <div class="stack"><div id="pp-safe">${UI.card({ tone: k[1] === 'red' ? 'red' : k[1] === 'amber' ? 'amber' : null, label: 'First, make it safe', title: esc(k[0]), body: `<div class="small">${esc(k[2])}</div>` })}</div>
        ${UI.card({ label: 'Who fixes what', title: 'Usually', body: `<div class="small">${UI.dl([['Roof, gutters, outside walls, gardens, the gate, pipes serving more than one unit', 'The body corporate'], ['Inside your section, your geyser, your taps and fittings', 'The owner of the section'], ['A leak from the unit above', 'That owner; the building damage may be an insurance claim']], { kw: 62 })}</div>` })}
        ${UI.card({ label: `Your reports (${mine.length})`, body: mine.length ? mine.map((i) => `<div style="padding:6px 0;border-bottom:1px dashed var(--line)"><div class="row between"><span class="tiny muted">${UI.date(String(i.reportedAt || i.reportedOn).slice(0, 10), 'short')} · ${esc(i.id)}</span>${UI.badge(i.state)}</div><div class="small">${esc(i.description || i.title || '')}</div>${i.note ? `<div class="tiny muted">${esc(i.note)}</div>` : ''}</div>`).join('') : '<div class="small muted">None yet.</div>' })}</div></div>` +
        PP.behind(`${UI.link('S35-maintenance', 'S35 maintenance')} ${UI.ref('INC-2026-031')} ${UI.link('S37-who-fixes', 'S37 who fixes what')}`);
    },
    mount(el, ctx) {
      PP.syncTop(ctx);
      const f = el.querySelector('#pp-report'); if (!f) return;
      f.addEventListener('change', (e) => { const v = UI.formValues(f); Tally.state.reportForm = v; if (e.target.name === 'kind') { const k = KINDS[v.kind]; el.querySelector('#pp-safe').innerHTML = UI.card({ tone: k[1] === 'red' ? 'red' : k[1] === 'amber' ? 'amber' : null, label: 'First, make it safe', title: esc(k[0]), body: `<div class="small">${esc(k[2])}</div>` }); } });
    },
  });
  Tally.action('pp:report', () => {
    const who = PP.who(Tally.ctx()); const w = W();
    const f = document.getElementById('pp-report'); const v = UI.formValues(f);
    const photo = (document.querySelector('#pp-photos') || {}).dataset ? document.querySelector('#pp-photos').dataset.file : '';
    if (!v.text || v.text.length < 5) { UI.toast('Say what you see, in a sentence.', 'red'); return; }
    const n = w.incidents.filter((i) => /^INC-2026-0\d\d$/.test(i.id)).map((i) => Number(i.id.slice(-2))).reduce((a, b) => Math.max(a, b), 0) + 1;
    const id = `INC-2026-0${n}`;
    w.incidents.push({ id, reportedBy: who.id, reportedAt: w.meta.today + 'T20:30', via: 'PORTAL', origin: v.place === 'My section' ? `SECTION(${who.sec.number})` : `COMMON_PROPERTY: ${v.place.toLowerCase()}`, affected: [who.secId], description: v.text, kind: v.kind, urgency: v.urgency, photos: photo ? 1 : 0, access: v.access, state: 'REPORTED', captured: true });
    Tally.state.lastReport = id; Tally.state.reportForm = null;
    UI.toast(`${id} reported${photo ? ' with your photo' : ' (add photos later from your reports)'}.`, photo ? 'green' : 'amber');
    Tally.refresh();
  });

  /* ---------- S74 Documents ---------- */
  const CATS = [
    ['Rules', (d) => d.kind === 'RULES' || /^DOC-FORMB|^DOC-CSOS-REFER|^DOC-SGM/.test(d.id)],
    ['Meetings and minutes', (d) => d.kind === 'MINUTES' || d.kind === 'NOTICE'],
    ['Money', (d) => ['LEVY_NOTICE', 'AFS', 'MONTH_END_PACK', 'RESOLUTION', 'LEVY_CERTIFICATE'].includes(d.kind)],
    ['Insurance and the building', (d) => ['INSURANCE', 'VALUATION', 'INCIDENT', 'COC', 'REPORT'].includes(d.kind)],
    ['Your own', (d) => ['FINAL_NOTICE', 'AGREEMENT', 'SERVICE_ELECTION'].includes(d.kind)],
  ];
  const visible = (who) => {
    const n = String(who.sec.number).padStart(2, '0');
    return W().documents.filter((d) => {
      if (who.tenant) return d.kind === 'RULES';
      if (d.access === 'MEMBERS') return !['CLAIM', 'QUOTE'].includes(d.kind);
      if (d.access === 'OWNER_OWN' || d.access === 'TRUSTEES_AND_OWNER') return d.id.endsWith('-' + n) || (who.secId === 'SEC-07' && ['DOC-FN-2026-011', 'DOC-AOD-2026-001'].includes(d.id));
      return false;
    });
  };

  Tally.screen({
    id: 'S74-owner-documents', title: 'Documents',
    journeys: ['J3 The AGM (owners read the budget, the plan and the minutes)', 'J1 The levy month (the levy notice and the month-end pack)'],
    concepts: ['Document (access: members, owner\'s own, trustees)', 'Retention', 'AccessRequest (PMR 27)', 'Reserve against the plan'],
    persona: 'The owner: "Just show me what I\'m paying for." A tenant sees the conduct rules only.',
    rules: ['PMR 27(3)-(5) access to records', 'PMR 26(2) rules within 5 days', 'STSMA s10(2)(b) conduct rules', 'POPIA'],
    reads: ['documents (access MEMBERS, OWNER_OWN, TRUSTEES_AND_OWNER)', 'rules.conductRules', 'bankStatements.reserve.months', 'policy', 'ownerQuestions (public)'],
    notes: 'Owners see the scheme\'s shared documents and their own (levy certificate, service election; for Mr Naidoo the final notice and his signed arrangement), never another owner\'s. Search narrows the list. The reserve chart shows the money set aside for the 10-year plan, month by month. Anything not here can be asked for: "Ask for a record" starts a PMR 27 access request with its 10-day clock.',
    render(ctx) {
      const who = PP.who(ctx); const w = W();
      const docs = visible(who).sort((a, b) => b.date.localeCompare(a.date));
      const q = (Tally.state.docQuery || '').toLowerCase();
      const shown = docs.filter((d) => !q || (d.title + ' ' + d.id).toLowerCase().includes(q));
      const res = Object.values(w.bankStatements.reserve.months);
      const faq = w.ownerQuestions.filter((x) => x.public && x.answer);
      const pol = w.policy;
      const cats = CATS.map(([label, fn]) => [label, shown.filter(fn)]).filter(([, l]) => l.length);
      const listHtml = cats.map(([label, l]) => UI.sectionLabel(label, `${l.length}`) + `<div class="card">${l.map((d) => `<div class="row between" style="padding:9px 14px;border-bottom:1px solid var(--line)"><div style="min-width:0"><div class="small strong">${esc(d.title)}</div><div class="tiny muted">${UI.date(d.date)} · ${esc(d.id)}${d.access !== 'MEMBERS' ? ' · only you and the trustees' : ''}</div></div>${UI.docChip(d.id, 'Open')}</div>`).join('')}</div>`).join('') || '<div class="empty">No document matches.</div>';
      return PP.portalHead(who, `${who.tenant ? 'Tenant' : 'Owner'}, section ${who.sec.number}`, who.tenant ? 'The rules' : 'Documents', who.tenant ? 'As an occupier you see the conduct rules. Minutes, budgets and accounts are for owners.' : 'Minutes, budgets, the plan, the rules and the insurance: what every owner may see, and your own papers.',
        who.tenant ? null : [{ label: 'Ask for a record…', action: 'pp:access' }]) +
        `<div class="row mb-2"><input class="input" id="pp-doc-q" placeholder="Search: minutes, budget, rules, geyser…" value="${esc(Tally.state.docQuery || '')}" style="max-width:420px"><span class="small muted">${shown.length} of ${docs.length}</span></div>` +
        `<div class="split"><div>${who.tenant ? PP.rulesList() : listHtml}</div><div class="stack">` +
        (who.tenant ? '' : UI.card({ label: 'Reserve fund', title: `${UI.money(res[res.length - 1].closing, { dp: 0 })} set aside`, body: UI.bars(res.map((m) => ({ label: UI.date(m.month + '-01', 'mon').slice(0, 3), value: m.closing, tone: m.toDate ? 'now' : '' })), { height: 120 }) + '<div class="tiny muted mt-1">The reserve account at month-end since 1 March (R96 000). It pays for the 10-year plan: painting and waterproofing in 2032/33 is the big item.</div>' })) +
        UI.card({ tone: 'amber', label: 'If your geyser bursts', title: 'Four steps', body: UI.checklist([{ done: false, label: 'Geyser isolator off at your DB' }, { done: false, label: 'Close the water at the stopcock' }, { done: false, label: 'Photos before anything is moved' }, { done: false, label: 'Report it here, or call Anele Dube 072 555 0116' }]) + `<div class="tiny muted">The building policy (${esc(pol.policyNo)}, Kudu Mutual) covers geysers and the damage they cause. The excess is R2 000 per geyser event, paid by the owner of the geyser (PMR 23(2)(b)).</div>`, foot: who.tenant ? '' : UI.docChip('DOC-POL-2026-27', 'Policy schedule') }) +
        (faq.length ? UI.card({ label: 'Owners asked', title: 'Answers for everyone', body: faq.map((x) => `<details style="padding:5px 0;border-bottom:1px dashed var(--line)"><summary class="small strong" style="cursor:pointer">${esc(x.question)}</summary><div class="small mt-1">${esc(x.answer)}</div></details>`).join('') }) : '') +
        `</div></div>` + PP.behind(`${UI.link('S65-documents', 'S65 documents')} ${UI.link('S66-access-requests', 'S66 access requests')} ${UI.link('S51-minutes', 'S51 minutes')}`);
    },
    mount(el, ctx) {
      PP.syncTop(ctx);
      const i = el.querySelector('#pp-doc-q'); if (!i) return;
      i.addEventListener('keydown', (e) => { if (e.key === 'Enter') { Tally.state.docQuery = i.value; Tally.refresh(); setTimeout(() => { const j = document.getElementById('pp-doc-q'); if (j) { j.focus(); j.setSelectionRange(j.value.length, j.value.length); } }, 0); } });
      i.addEventListener('change', () => { Tally.state.docQuery = i.value; Tally.refresh(); });
    },
  });
  /** the conduct rules, readable (used by S74 for tenants and by S76) */
  PP.rulesList = () => {
    const cr = W().rules.conductRules;
    return `<div class="small muted mb-1">${esc(cr.source)}. Certified by CSOS ${UI.date(cr.certifiedOn, 'dmy')} ${UI.docChip(cr.certificate, 'certificate')}. They bind owners and tenants alike, whatever the lease says (PCR 7(4)).</div>` +
      `<div class="card">${cr.items.map((r) => `<details style="padding:9px 14px;border-bottom:1px solid var(--line)"><summary style="cursor:pointer"><b class="mono" style="color:var(--green-700)">${r.no}</b> <b>${esc(r.title)}</b>${r.pcr ? ` <span class="tiny muted">${esc(r.pcr)}</span>` : ''}</summary><div class="small mt-1" style="max-width:640px">${esc(r.text)}</div></details>`).join('')}</div>` +
      `<div class="mt-1">${UI.callout('blue', 'There is no fining rule, so nobody can be fined. Rule 15 (solar and inverters) was passed on 22 October and is waiting for CSOS; it applies only once certified.')}</div>`;
  };
  Tally.action('pp:access', () => {
    const who = PP.who(Tally.ctx());
    UI.drawer.open({ kicker: 'PMR 27(4)', title: 'Ask for a record', subtitle: 'Owners may inspect or copy the body corporate\'s records. The trustees must give access within 10 days (the rules within 5). A reasonable copying cost may apply.',
      fields: [{ name: 'what', label: 'Which record?', type: 'textarea', placeholder: 'e.g. The quotes for the exterior painting, and the trustees\' decision about them' }, { name: 'how', label: 'How', type: 'radio', options: [['COPY', 'Send me a copy (PDF)'], ['INSPECT', 'I want to inspect it in person']] }], submit: 'Send the request',
      onSubmit(v) {
        if (!v.what) { UI.toast('Say which record you want.', 'red'); return false; }
        const w = W(); const id = `AR-2026-00${(w.accessRequests || []).length + 1}`;
        (w.accessRequests = w.accessRequests || []).push({ id, from: who.id, section: who.secId, receivedOn: w.meta.today, what: v.what, how: v.how, dueBy: '2026-12-28', state: 'OPEN', captured: true });
        UI.toast(`${id} sent. The trustees must answer by Mon 28 Dec (10 days, counted to the next business day; PMR 27(4)).`);
      } });
  });
})();

/* ---------- S75 Meeting, S76 Tenant home ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const PP = window.TallyPP;
  /* decision (see header): AGM-2027 proxies held until the notice; Dr Reddy has already appointed Lerato, as in 2026 */
  const agm = () => { const m = W().meetings.find((x) => x.id === 'AGM-2027'); if (!m.proxies) m.proxies = [{ id: 'PRX-2027-01', grantor: 'per-anand-reddy', section: 'SEC-22', holder: 'per-lerato-mokoena', form: 'Form C', appointedOn: '2026-12-10', state: 'HELD_UNTIL_NOTICE', instructions: 'Proxy decides' }]; if (!m.remoteRegistered) m.remoteRegistered = []; return m; };
  const EXPECTED = [
    ['AFS', 'Receive the audited financial statements FY2026/27'], ['BUDGET', 'Approve the FY2027/28 admin and reserve budgets (draft: admin +10.7%)'], ['MRRP', 'Approve the updated 10-year plan (MRRP 2027)'],
    ['INSURANCE', 'Approve the insurance schedule after the March 2027 valuation'], ['AUDITOR', 'Appoint the auditor for FY2027/28'], ['TRUSTEES', 'Elect the trustees (three seats)'],
  ];
  const holders = () => W().people.filter((p) => (p.sections || []).length && (p.roles || []).some((r) => ['OWNER', 'DIRECTOR_OF_OWNER', 'TRUSTEE_OF_OWNER'].includes(r)));

  Tally.screen({
    id: 'S75-owner-meeting', title: 'Meeting',
    journeys: ['J3 The AGM (owners lodge proxies online; Tally checks the two-member limit and rejects the agent)', 'J4 (Mr Naidoo keeps his vote: no unpaid order)'],
    concepts: ['Meeting (PLANNED → NOTICED → HELD → MINUTES_DISTRIBUTED)', 'Proxy (Form C)', 'Remote attendance', 'Vote by value (PQ)', 'Resolution'],
    persona: 'The owner who rarely comes: Mr Molefe came in person last year; Mr Naidoo lives in Durban and gave no proxy.',
    rules: ['PMR 17(6) AGM agenda', 'PMR 17(10) remote attendance', 'PMR 19 quorum', 'PMR 20(5)-(6) proxies', 'STSMA s6(5) two per holder', 'PMR 20(2)(a) vote', 'PMR 15 notice'],
    reads: ['meetings AGM-2027, AGM-2026, SGM-2026-01', 'resolutions AGM-2026-*, SGM-2026-01/1', 'documents (minutes)', 'people'],
    notes: 'The next owners\' meeting is the AGM on Thu 17 June 2027; the notice and pack come by 14 May. Try "Appoint a proxy": choose Kgomotso Ledwaba (the bookkeeper) and Tally refuses (PMR 20(6)); choose Lerato Mokoena from both Mr Molefe and Mr Naidoo and the second is refused, because Dr Reddy already appointed her (two at most, STSMA s6(5)). "Join by video" registers for the link. Below: what last year\'s AGM and the SGM decided, with the minutes.',
    render(ctx) {
      const who = PP.who(ctx); const w = W(); const m = agm();
      if (who.tenant) return PP.portalHead(who, 'Tenant, section 7', 'Meetings are for owners', '') + UI.card({ body: '<p>General meetings are for the owners: they vote by the size of their section. As an occupier you get the notices that affect you (water off, works, the rules), and you can always report a problem or ask the trustees.</p>' + `<div class="row mt-2">${UI.button({ label: 'Your home page', kind: 'primary', go: '#/S76-tenant-home' })}${UI.button({ label: 'The rules', go: '#/S74-owner-documents' })}</div>` });
      const mine = m.proxies.find((x) => x.grantor === who.id);
      const remote = m.remoteRegistered.includes(who.id);
      const last = w.meetings.find((x) => x.id === 'AGM-2026'); const sgm = w.meetings.find((x) => x.id === 'SGM-2026-01');
      const attended = (last.attendance || []).find((a) => a.person === who.id);
      const res = w.resolutions.filter((r) => /^AGM-2026-|^SGM-2026-01\//.test(r.id));
      const days = UI.daysBetween(w.meta.today, m.date);
      const steps = [{ date: '2027-02-28', title: 'Year-end', text: 'The books close; the audit starts' }, { date: '2027-05-14', title: 'Notice and pack to you', text: 'Agenda, AFS, budgets, the plan, the valuation, nomination form and proxy form (Form C)', future: true }, { date: '2027-06-15', title: 'Last day to lodge a proxy', text: '48 hours before the meeting (PMR 20(5)); your proxy here is lodged automatically', future: true, tone: 'amber' }, { date: m.date, time: m.time, title: 'The AGM', text: `${esc(m.place)}. Quorum: one-third of the votes by value`, future: true, tone: 'blue' }, { date: '2027-06-24', title: 'Minutes to you', text: 'Signed, within 7 days', future: true }];
      return PP.portalHead(who, `${who.p.title} ${who.p.name} · section ${who.sec.number} · your vote ${UI.pq(who.sec.voteValue)} of 1.0000`, 'Annual general meeting 2027', `${UI.date(m.date, 'long')} at ${esc(m.time)} · ${esc(m.place)}`) +
        `<div class="strip"><div class="cell"><div class="k">In</div><div class="v">${days} days</div><div class="s">notice by 14 May 2027</div></div><div class="cell"><div class="k">Your vote</div><div class="v">${UI.pq(who.sec.voteValue)}</div><div class="s">by value, ${who.sec.floorArea} m²</div></div><div class="cell"><div class="k">How you take part</div><div class="v">${mine ? 'By proxy' : remote ? 'By video' : 'Not decided'}</div><div class="s">${mine ? 'held until the notice' : remote ? 'link on the day' : 'attend, join by video or appoint a proxy'}</div></div><div class="cell"><div class="k">Last year</div><div class="v">${attended ? (attended.mode === 'REMOTE' ? 'By video' : attended.mode === 'PROXY' ? 'By proxy' : 'In person') : 'Not there'}</div><div class="s">quorum 0.4300 of 0.3334 needed</div></div></div>` +
        (who.key === 'landlord' ? `<div class="mt-2">${UI.callout('green', '<b>Your vote stays.</b> Owing levies does not take away your vote; only an unpaid court or CSOS order does (PMR 20(2)(a)). Nothing about your account is shown at the meeting.')}</div>` : '') +
        `<div class="grid-3 mt-3">
          ${UI.card({ label: 'Option 1', title: 'Come in person', body: '<div class="small">Garden lapa, 18:30. Sign the attendance register at the door; it decides the quorum. Bring your ID.</div>', foot: UI.button({ label: 'Add to my calendar', size: 'small', action: 'pp:cal' }) })}
          ${UI.card({ tone: remote ? 'green' : null, label: 'Option 2', title: 'Join by video', body: `<div class="small">Two-way video where everyone can hear and be identified, so you count for the quorum and can vote (PMR 17(10)). The link comes on the day to ${esc(who.p.email)}.</div>${remote ? `<div class="mt-1">${UI.badge('Registered', 'green')}</div>` : ''}`, foot: UI.button({ label: remote ? 'Cancel video registration' : 'Register for the video link', size: 'small', kind: remote ? '' : 'primary', action: 'pp:remote' }) })}
          ${UI.card({ tone: mine ? 'green' : null, label: 'Option 3', title: 'Appoint a proxy', body: mine ? `<div class="small">You appointed <b>${esc(UI.name(mine.holder))}</b> on ${UI.date(mine.appointedOn, 'dm')}. Instructions: ${esc(mine.instructions)}.</div><div class="mt-1">${UI.badge('Held until the notice', 'blue')}</div><div class="tiny muted mt-1">Tally lodges it with the notice; you can change or withdraw it until 48 hours before.</div>` : '<div class="small">Someone votes for you: another owner or anyone you trust, but not the managing agent, the bookkeeper or their staff. One person may hold two proxies at most.</div>', foot: mine ? UI.button({ label: 'Withdraw', size: 'small', action: 'pp:proxy-withdraw' }) + UI.button({ label: 'Change…', size: 'small', action: 'pp:proxy' }) : UI.button({ label: 'Appoint a proxy…', size: 'small', kind: 'primary', action: 'pp:proxy' }) })}
        </div>` +
        `<div class="split mt-3"><div>${UI.sectionLabel('What will be decided', 'expected; the notice gives the exact wording')}${UI.table({ dense: true, columns: [{ label: '', render: (r, i) => `<b class="mono">${i + 1}</b>` }, { label: 'Item', render: (r) => esc(r[1]) }, { label: 'Kind', render: (r) => UI.badge(r[0] === 'TRUSTEES' ? 'Election' : 'Ordinary', 'grey') }], rows: EXPECTED })}
          ${UI.sectionLabel('What last year\'s meetings decided')}${UI.table({ dense: true, columns: [{ label: 'Resolution', render: (r) => `${UI.ref(r.id)}<div class="small mt-1">${esc(r.text)}</div>` }, { label: 'For', num: true, render: (r) => (r.votes ? UI.pq(r.votes.forValue) : '') }, { label: 'Against', num: true, render: (r) => (r.votes ? UI.pq(r.votes.againstValue) : '') }, { label: '', render: (r) => UI.badge(r.state === 'PASSED_AWAITING_CSOS' ? 'At CSOS' : r.state === 'SPENT' ? 'Done' : 'In force', r.state === 'PASSED_AWAITING_CSOS' ? 'violet' : 'green') }], rows: res })}</div>
          <div class="stack">${UI.card({ label: 'The road to the meeting', body: UI.timeline(steps) })}${UI.card({ label: 'Minutes', title: 'Read what was said', body: `<div class="stack-s">${UI.docChip('DOC-MIN-AGM-2026')}${UI.docChip('DOC-MIN-SGM-2026-01')}${UI.docChip('DOC-AFS-2025-26')}</div><div class="tiny muted mt-1">AGM 18 Jun 2026: quorate at 18:34 with 0.4300 by value. SGM 22 Oct 2026: rule 15 passed by special resolution, now at CSOS.</div>` })}</div></div>` +
        PP.behind(`${UI.link('S49-attendance', 'S49 proxies and attendance')} ${UI.link('S47-agm-builder', 'S47 AGM builder')} ${UI.link('S51-minutes', 'S51 minutes')} ${UI.ref('AGM-2026')}`);
    },
    mount(el, ctx) { PP.syncTop(ctx); },
  });
  Tally.action('pp:cal', () => UI.toast('Thu 17 Jun 2027 18:30, Mopanie Gardens AGM, added (simulated .ics).'));
  Tally.action('pp:remote', () => { const who = PP.who(Tally.ctx()); const m = agm(); const i = m.remoteRegistered.indexOf(who.id); if (i >= 0) { m.remoteRegistered.splice(i, 1); UI.toast('Video registration cancelled.'); } else { m.remoteRegistered.push(who.id); UI.toast(`Registered. The link goes to ${UI.esc(who.p.email)} on the day; you will be asked to show your face to be identified.`); } Tally.refresh(); });
  Tally.action('pp:proxy-withdraw', () => { const who = PP.who(Tally.ctx()); const m = agm(); m.proxies = m.proxies.filter((x) => x.grantor !== who.id); UI.toast('Proxy withdrawn.'); Tally.refresh(); });
  Tally.action('pp:proxy', () => {
    const who = PP.who(Tally.ctx()); const m = agm();
    const opts = holders().filter((p) => p.id !== who.id).map((p) => [p.id, `${p.name} (owner, section ${UI.secNo(p.sections[0])})`]).concat([['per-kgomotso-ledwaba', 'Kgomotso Ledwaba (the scheme\'s bookkeeper)'], ['OTHER', 'Someone else (not an owner)']]);
    UI.drawer.open({ kicker: 'Form C · AGM 2027', title: 'Appoint a proxy', subtitle: `${UI.esc(who.p.name)}, owner of section ${who.sec.number}, appoints:`,
      fields: [{ name: 'holder', label: 'Proxy', type: 'select', value: 'per-lerato-mokoena', options: opts }, { name: 'other', label: 'If someone else: full name and ID number', type: 'text' },
        { name: 'how', label: 'Instructions', type: 'radio', options: [['FREE', 'My proxy decides how to vote'], ['INSTRUCTED', 'I will instruct on each item when the notice is out']] },
        { name: 'sign', label: 'Signature', type: 'checkbox', text: 'I sign this proxy electronically (my portal sign-in and a one-time PIN to ' + UI.esc(who.p.phone) + ')' }],
      submit: 'Sign and appoint',
      onSubmit(v, close, d) {
        const fail = (msg) => { const box = d.querySelector('.pp-proxy-err') || (() => { const x = document.createElement('div'); x.className = 'pp-proxy-err'; d.querySelector('.drawer-body').prepend(x); return x; })(); box.innerHTML = UI.callout('red', msg); return false; };
        if (v.holder === 'per-kgomotso-ledwaba') return fail('<b>Not allowed.</b> The bookkeeper may count as a managing agent (Regs reg 1), and a managing agent or its staff may not hold proxies (PMR 20(6)). Last year Mr Mthembu\'s proxy to her was rejected for this reason. Choose someone else.');
        if (v.holder === 'OTHER' && !v.other) return fail('Give the full name and ID number of your proxy.');
        const held = m.proxies.filter((x) => x.holder === v.holder && x.grantor !== who.id).length;
        if (v.holder !== 'OTHER' && held >= 2) return fail(`<b>${UI.esc(UI.name(v.holder))} already holds two proxies</b> for this meeting. Nobody may hold more than two (STSMA s6(5)). Choose someone else.`);
        if (!v.sign) return fail('Tick the signature box: a proxy must be in writing and signed.');
        m.proxies = m.proxies.filter((x) => x.grantor !== who.id);
        m.proxies.push({ id: `PRX-2027-0${m.proxies.length + 2}`, grantor: who.id, section: who.secId, holder: v.holder === 'OTHER' ? v.other : v.holder, form: 'Form C', appointedOn: W().meta.today, state: 'HELD_UNTIL_NOTICE', instructions: v.how === 'FREE' ? 'Proxy decides' : 'Instructions to follow' });
        UI.toast(`Proxy signed: ${UI.esc(v.holder === 'OTHER' ? v.other : UI.name(v.holder))}${held === 1 ? ' (that is the second proxy they hold: the limit)' : ''}. Held until the notice goes out.`);
        Tally.refresh();
      } });
  });

  /* ---------- S76 Tenant home ---------- */
  Tally.screen({
    id: 'S76-tenant-home', title: 'Tenant home',
    journeys: ['J4 One missed levy, without touching the tenant (Ms Mahlangu is never told her landlord\'s debt)', 'J2 / J7 (occupiers report problems)'],
    concepts: ['OccupierView', 'Occupier notice (PMR 4(6))', 'Conduct rules (bind tenants, PCR 7(4))', 'Incident', 'Question'],
    persona: 'Ms Palesa Mahlangu, tenant of section 7 since March 2024: "I pay my rent, leave me out of it."',
    rules: ['PMR 4(6) occupiers', 'PCR 7(4) rules bind tenants', 'Conduct rule 12 letting', 'CSOS Act s39(1)(f) (only if ever ordered)'],
    reads: ['portal.tenant', 'communications (ALL_OCCUPIERS, block notices)', 'ownerQuestions Q-2026-011', 'incidents', 'rules.conductRules', 'occupancies occ-07'],
    notes: 'What a tenant sees: occupier notices, the rules, report a problem, her own questions and reports. What she never sees: Mr Naidoo\'s account, the final notice, the arrangement, or the fact that there is one. Her question of 18 Nov ("will my remote be cut off?") has its private answer. Choose her in the door bar ("Ms Mahlangu") or open #/S76-tenant-home/tenant.',
    render(ctx) {
      const w = W(); const p = UI.person('per-palesa-mahlangu'); const sec = UI.section('SEC-07'); const occ = UI.occupancy('SEC-07');
      if (ctx.id === 'S76-tenant-home' && Tally.state.portalWho !== 'tenant') { Tally.setState({ portalWho: 'tenant' }, ['portalWho']); PP._whoChanged = true; }
      const notices = w.communications.filter((m) => m.audience === 'ALL_OCCUPIERS' || (m.audience === 'BLOCK_A') || (m.to || []).includes(p.id)).sort((a, b) => b.sentOn.localeCompare(a.sentOn));
      const qs = w.ownerQuestions.filter((q) => q.from === p.id);
      const reps = w.incidents.filter((i) => i.reportedBy === p.id);
      const key = [1, 3, 10, 12].map((n) => w.rules.conductRules.items.find((r) => r.no === n)).filter(Boolean);
      return `<div class="page-head"><div class="titles"><div class="kicker">Section ${sec.number}, Mopanie Gardens · block A, ${sec.floor.toLowerCase()} floor · tenant since ${UI.date(occ.from, 'dmy')}</div><div class="display">Hello, Ms Mahlangu.</div><div class="subtitle">Notices for the people who live here, the rules, and a quick way to report a problem.</div></div><div class="page-actions">${UI.buttons([{ label: 'Report a problem', kind: 'primary', go: '#/S73-owner-report/tenant' }, { label: 'Ask the trustees', action: 'pp:ask' }])}</div></div>` +
        `<div class="strip"><div class="cell"><div class="k">Emergencies</div><div class="v">072 555 0116</div><div class="s">Anele Dube, maintenance trustee</div></div><div class="cell"><div class="k">Armed response</div><div class="v">Sentinel</div><div class="s">gate and alarm, 24 hours</div></div><div class="cell"><div class="k">Your parking bay</div><div class="v">${esc(sec.parkingBay)}</div><div class="s">visitors' bays: 24 hours at most</div></div><div class="cell"><div class="k">Festive season</div><div class="v">Bulwer Plumbing on standby</div><div class="s">24 Dec to 3 Jan</div></div></div>` +
        `<div class="split mt-3"><div class="stack">${UI.sectionLabel('Notices for occupiers', `${notices.length}`)}${notices.map((m) => UI.card({ label: `${UI.date(m.sentOn)} · from ${UI.shortName(m.from)}`, title: esc(m.subject), body: m.body ? `<div class="small">${esc(m.body)}</div>` : '' })).join('')}
          ${UI.sectionLabel('The rules that come up most')}${UI.card({ body: key.map((r) => `<div style="padding:6px 0;border-bottom:1px dashed var(--line)"><b class="mono" style="color:var(--green-700)">${r.no}</b> <b>${esc(r.title)}</b><div class="small">${esc(r.text)}</div></div>`).join(''), foot: UI.button({ label: 'All the conduct rules', size: 'small', go: '#/S74-owner-documents/tenant' }) + '<span class="tiny muted">You signed a copy on ' + UI.date(occ.rulesDeliveredOn, 'dmy') + ' (rule 12). They apply whatever the lease says (PCR 7(4)).</span>' })}</div>
          <div class="stack">${UI.card({ label: 'Your questions', body: qs.map((q) => `<div class="small"><i>“${esc(q.question)}”</i></div><div class="small mt-1" style="background:var(--green-100);border-radius:8px;padding:8px 10px">${esc(q.answer)}<div class="tiny muted mt-1">${esc(UI.name(q.answeredBy))}, ${UI.date(q.answeredOn, 'dm')} · only you see this</div></div>`).join('') || '<div class="small muted">None yet.</div>', foot: UI.button({ label: 'Ask a question', size: 'small', action: 'pp:ask' }) })}
          ${UI.card({ label: 'Your reports', body: reps.map((i) => `<div class="row between"><span class="small"><b>${esc(i.id)}</b> ${esc(i.description)}</span>${UI.badge(i.state)}</div><div class="tiny muted">${esc(i.note || '')}</div>`).join('') || '<div class="small muted">None.</div>', foot: UI.button({ label: 'Report a problem', size: 'small', go: '#/S73-owner-report/tenant' }) })}
          ${UI.card({ tone: 'green', label: 'Your privacy', title: 'What this page never shows', body: '<div class="small">The owner\'s levy account, letters about it, or whether there are any. The levy is the owner\'s debt, not yours, and the body corporate will never limit your water, electricity, gate or access because of it (PMR 4(6); CSOS PD 2025).</div>' })}</div></div>` +
        PP.behind(`${UI.ref('SEC-07', 'S12 section 7 account (trustees only)')} ${UI.ref('FN-2026-011', 'S23 final notice: not sent to her')} ${UI.ref('Q-2026-011')}`);
    },
    mount(el, ctx) { PP.syncTop(ctx); },
  });
})();

/* ---------- S77 Handover ---------- */
(function () {
  const W = () => window.WORLD;
  const esc = UI.esc;
  const PP = window.TallyPP;
  const st = () => (Tally.state.ho = Tally.state.ho || { confirmed: {}, notes: {}, frozen: null, incoming: { name: 'Thandi Mthembu (sample incoming trustee)', from: 'per-pieter-vanwyk', portfolio: 'Finance' } });
  const row = (title, sub, refs, right) => `<div class="row" style="padding:7px 0;border-bottom:1px dashed var(--line);flex-wrap:nowrap;align-items:flex-start"><div style="flex:1;min-width:0"><div class="small strong">${title}</div>${sub ? `<div class="tiny muted">${sub}</div>` : ''}</div><div class="row" style="gap:4px;justify-content:flex-end">${(refs || []).map((r) => UI.ref(r)).join('')}${right || ''}</div></div>`;

  const sections = () => {
    const w = W();
    const a17 = w.ageAnalyses['2026-12-17'];
    const adm = w.bankStatements.admin; const resv = w.bankStatements.reserve;
    const pend = w.payments.filter((p) => ['APPROVED', 'PROPOSED'].includes(p.state));
    const inForce = w.resolutions.filter((r) => r.state === 'IN_FORCE' && r.reviewOn).sort((a, b) => a.reviewOn.localeCompare(b.reviewOn));
    const obl = w.obligations.filter((o) => o.state !== 'DONE').sort((a, b) => a.due.localeCompare(b.due));
    const keys = w.keys;
    return [
      { id: 'open', label: 'Open matters', sub: 'Every file with its next step', items: [
        ...w.arrearsCases.map((c) => row(`Arrears: section ${UI.secNo(c.section)} · ${esc(UI.name(c.person))}`, c.next ? `${UI.date(c.next.date, 'short')}: ${esc(c.next.text)}` : 'Held while UNR-2026-12-01 (R2 030, Menlyn Rentals) is checked', [c.id].concat(c.arrangement ? [c.arrangement] : []), UI.badge(c.state))),
        row('Geyser claim, sections 14 and 9', 'Control account at R 0.00; close and report at TM-2027-01. The auditor wants the file (AQ-2026-02).', ['CLM-2026-002'], UI.badge('EXCESS_RECOVERED')),
        ...w.incidents.filter((i) => ['REPORTED', 'ROUTED', 'MONITORING'].includes(i.state)).map((i) => row(`Incident: ${esc((i.description || '').slice(0, 70))}`, esc(i.origin || ''), [i.id], UI.badge(i.state))),
        row('Repair demand, section 20 balcony', 'Repaired 27 Nov; inspect and close (Anele, 18 Dec)', ['RD-2026-001'], UI.badge('IN_PROGRESS')),
        row('Exterior painting quotes', 'Quote B is cheapest but its COIDA letter expired 30 Nov', ['QT-2026-020-B']),
        row('Conduct rule 15 (solar) at CSOS', 'Form B relodged 4 Dec; nothing may be consented until certified', ['RA-2026-01']),
        row('Noise case, section 13', 'Final written warning 3 Dec; review 3 Mar 2027', ['CC-2026-002']),
        row('Records request from Ms Mokwena (section 19)', 'Due Thu 24 Dec (10 days, PMR 27(4))', ['AR-2026-004'], UI.badge('DUE_SOON')),
        row('Round robin: appoint the valuer', '2 of 3 signed; Anele to sign; closes Fri 18 Dec', ['TR-2026-12'], UI.badge('OPEN')),
      ] },
      { id: 'money', label: 'Money', sub: 'Balances to the cent, and what is waiting', items: [
        row(`Admin account ${UI.money(adm.closing)}`, `FNB 62•• ••• 4418, statement to ${UI.date(adm.closingDate, 'short')}`, ['BA-ADMIN']),
        row(`Reserve account ${UI.money(resv.closing)}`, 'FNB call account; reserve payments need a resolution and a plan item (PMR 24(5))', ['BA-RESERVE']),
        row(`Owners owe ${UI.money(a17.totals.total)}`, `Sections ${a17.rows.filter((r) => r.total > 0.005).map((r) => UI.secNo(r.section)).join(', ')} · age analysis at 17 Dec`, ['ARR-2026-007']),
        row('Unallocated receipt R 2 030.00', 'Menlyn Rentals, ref RNT-0458: probably section 15 December', ['UNR-2026-12-01']),
        ...pend.map((p) => row(`${esc(UI.name(p.payee))} ${UI.money(p.amount)}`, `${esc(p.description)} · ${p.state === 'APPROVED' ? 'loaded, waiting for a second trustee' : 'proposed'}`, [p.id], UI.badge(p.state))),
        row('December month-end', 'P-2026-12 in progress; close by 8 Jan', ['P-2026-12']),
        row('Insurance premium debit order R 10 000.00', 'First business day of each month (TR-2026-02)', ['POL-2026-27']),
      ] },
      { id: 'res', label: 'Resolutions in force', sub: 'What binds the next trustee, and when each is reviewed', items: inForce.map((r) => row(esc(r.text.length > 110 ? r.text.slice(0, 110) + '…' : r.text), `review ${UI.date(r.reviewOn, 'dmy')}${r.rule ? ' · ' + esc(r.rule) : ''}`, [r.id])).concat(w.delegations.map((d) => row(`Delegation ${d.id}: ${esc(d.power)}`, `${esc(d.holder.startsWith('per-') ? UI.name(d.holder) : d.holder)} · up to ${UI.money(d.maxAmount, { dp: 0 })} · lapses ${esc(d.to)} (PMR 7(6))`, [d.id]))) },
      { id: 'dates', label: 'Deadlines', sub: 'The compliance year from today', items: obl.map((o) => row(esc(o.title), `${esc(o.rule || '')}${o.owner ? ' · ' + esc(UI.name(o.owner)) : ''}`, [o.id], `${UI.badge(o.state)}<span class="small nowrap" style="min-width:82px;text-align:right"><b>${UI.date(o.due, 'dmy')}</b></span>`)) },
      { id: 'access', label: 'Logins, keys and access', sub: 'Hand over, then change', items: [
        row('FNB online banking users', `${keys.find((k) => k.id === 'KEY-BANK').holders.map(UI.name).join(', ')}; view-only: Kgomotso Ledwaba`, ['KEY-BANK'], UI.badge('Change mandate', 'amber')),
        row('Bank mandate and signatories', 'Remove the outgoing trustee, add the incoming one: trustee resolution and the bank\'s form', ['BA-ADMIN'], UI.badge('Change', 'amber')),
        row('CSOS Connect login', `Holder: ${esc(UI.name(w.scheme.csosConnectHolder))}; update trustees on Form CS 1A within 30 days`, [], UI.badge('Change', 'amber')),
        row('SARS eFiling', 'Ledwaba Bookkeeping (tax practitioner); ITR14 filed', ['TAX-2026-ITR14']),
        row('trustees@mopanie.example.co.za mailbox', 'Password and recovery phone', [], UI.badge('Rotate', 'amber')),
        row('WhatsApp groups (trustees, owners)', 'Move admin rights', []),
        ...keys.filter((k) => k.id !== 'KEY-BANK').map((k) => row(esc(k.what), `${k.issued || ''} issued · held by ${esc(UI.name(k.holder))}${k.note ? ' · ' + esc(k.note) : ''}`, [])),
        row('Tally', 'The incoming trustee\'s access opens the day the minutes record the election; the outgoing trustee\'s ends on sign-off', []),
      ] },
    ];
  };

  Tally.screen({
    id: 'S77-handover', title: 'Handover', defaultParam: 'ho-live',
    journeys: ['J5 A new trustee takes over: walk the pack, confirm each item, the old access ends', 'J3 The AGM (the pack for newly elected trustees)'],
    concepts: ['Handover (LIVE_PACK, TRUSTEE_TO_TRUSTEE, AGENT_TO_BODY_CORPORATE)', 'HandoverItem', 'Sign-off', 'Frozen pack', 'Delegation lapses with the term'],
    persona: 'The newly elected trustee ("Don\'t make me sign numbers I can\'t check") and the one leaving.',
    rules: ['PMR 27(7) records within 10 days', 'PMR 7(6) term ends at the AGM', 'PMR 13(1)-(2) trustee quorum', 'Form CS 1A', 'PMR 24(5)'],
    reads: ['handovers HO-LIVE, HO-2026-01, HO-2025-01', 'arrearsCases', 'claims', 'incidents', 'payments', 'bankStatements', 'ageAnalyses["2026-12-17"]', 'resolutions (IN_FORCE, reviewOn)', 'delegations', 'obligations', 'keys'],
    notes: 'The pack is kept current all year from the records, so a new trustee gets what is open, the money to the cent, the resolutions that bind them, the deadlines and every login to change. The incoming trustee confirms each part (or notes a question); "Freeze the pack" dates it as the handover record and ends the outgoing trustee\'s access. The other tabs show two closed handovers: Johan Pretorius to Anele Dube (June 2026) and the managing agent\'s records under PMR 27(7) (September 2025, with gaps).',
    render(ctx) {
      const w = W(); const s = st();
      const id = String(ctx.param || 'ho-live').toUpperCase();
      const ho = w.handovers.find((h) => h.id === id) || w.handovers.find((h) => h.id === 'HO-LIVE');
      const seg = `<div class="row mb-2">${UI.seg([{ label: 'Live pack (today)', go: '#/S77-handover/ho-live', active: ho.id === 'HO-LIVE' }, { label: 'Johan → Anele, Jun 2026', go: '#/S77-handover/ho-2026-01', active: ho.id === 'HO-2026-01' }, { label: 'From the agent, Sep 2025', go: '#/S77-handover/ho-2025-01', active: ho.id === 'HO-2025-01' }])}</div>`;
      const crumbs = ['People', { label: 'Handover', go: '#/S77-handover' }];
      if (ho.id !== 'HO-LIVE') {
        const agent = ho.kind === 'AGENT_TO_BODY_CORPORATE';
        const tone = (x) => (x.state === 'MISSING' ? 'fail' : x.state === 'PARTIAL' ? 'warn' : 'done');
        return UI.pageHeader({ crumbs: crumbs.concat([ho.id]), kicker: `S77 · ${agent ? 'records handover from the managing agent' : 'trustee to trustee'}`, title: agent ? 'Capitol Sectional Managers handed back the records' : `${esc(UI.name(ho.from))} handed over to ${esc(UI.name(ho.to))}`, subtitle: agent ? `Demanded ${UI.date(ho.demandedOn, 'dmy')}, due ${UI.date(ho.dueBy, 'dmy')} (10 days, PMR 27(7)), received ${UI.date(ho.receivedOn, 'dmy')}.` : `${esc(ho.portfolio)} portfolio · started ${UI.date(ho.startedOn, 'dmy')} · completed ${UI.date(ho.completedOn, 'dmy')}`, status: `${UI.badge(ho.state === 'CLOSED_WITH_GAPS' ? 'Closed with gaps' : 'Closed', ho.state === 'CLOSED_WITH_GAPS' ? 'amber' : 'green')} ${UI.ref(ho.id)}` }) + seg +
          UI.stats([{ label: 'Items', value: String(ho.items.length), dark: true }, { label: 'Received or done', value: String(ho.items.filter((x) => ['RECEIVED', 'DONE'].includes(x.state)).length), tone: 'green' }, { label: 'Partial', value: String(ho.items.filter((x) => x.state === 'PARTIAL').length), tone: 'amber' }, { label: 'Missing', value: String(ho.items.filter((x) => x.state === 'MISSING').length), tone: ho.items.some((x) => x.state === 'MISSING') ? 'red' : 'green' }]) +
          `<div class="split mt-3">${UI.card({ title: 'What was handed over', body: UI.checklist(ho.items.map((x) => ({ state: tone(x), label: esc(x.item), note: [x.note ? esc(x.note) : '', x.on ? 'on ' + UI.date(x.on, 'dmy') : '', (x.refs || []).map((r) => UI.ref(r)).join(' ')].filter(Boolean).join(' · ') }))) })}
          <div class="stack">${agent ? UI.callout('amber', '<b>What the gaps cost.</b> No written interest resolution was found (the trustees adopted TR-2025-04 on 27 Jun 2025); the security contract was missing (re-signed with Sentinel); the building plans came from the Deeds Office in November. This is why Tally keeps the records with the body corporate, not with the person.') : UI.callout('green', '<b>Clean.</b> Johan Pretorius did not stand again at the AGM of 18 June 2026. His online banking user was revoked on 22 Jun and the mandate changed on 29 Jun (TM-2026-06/3); the walk-round was on 27 Jun.')}
          ${UI.card({ label: 'Rule', body: agent ? `<div class="small">An outgoing managing agent must hand over all records within 10 days (PMR 27(7)); the decision not to renew was ${UI.ref('TM-2025-06/2')}.</div>` : '<div class="small">A trustee\'s term ends at the AGM (PMR 7(6)); delegations to them lapse with it. The board stayed quorate (2 of 3, PMR 13(1)).</div>' })}</div></div>`;
      }
      const secs = sections();
      const done = secs.filter((x) => s.confirmed[x.id]).length;
      const a17 = w.ageAnalyses['2026-12-17'];
      const openCount = secs[0].items.length;
      const due90 = W().obligations.filter((o) => o.state !== 'DONE' && UI.daysFromToday(o.due) <= 90).length;
      return UI.pageHeader({ crumbs, kicker: `S77 · handover pack · generated ${UI.date(w.meta.today, 'long')}`, title: 'What the next trustee must know', display: true,
        subtitle: `Kept current all year from the records. ${s.frozen ? `Frozen on ${UI.date(s.frozen, 'dmy')} as the handover from ${esc(UI.name(s.incoming.from))} to ${esc(s.incoming.name)}.` : `Being walked by <b>${esc(s.incoming.name)}</b>, taking over the ${esc(s.incoming.portfolio.toLowerCase())} portfolio from ${esc(UI.name(s.incoming.from))}.`}`,
        status: `${s.frozen ? UI.badge('Frozen', 'green') : UI.badge('CURRENT')} ${UI.ref('HO-LIVE')}`,
        actions: [{ label: 'Start a handover…', action: 'ho:start' }, { label: s.frozen ? 'Frozen ✓' : 'Freeze the pack…', kind: 'primary', action: 'ho:freeze', disabled: !!s.frozen }, { label: 'Download PDF', action: 'ho:pdf' }] }) + seg +
        UI.stats([
          { label: 'Open matters', value: String(openCount), dark: true, sub: 'each with its next step and date' },
          { label: 'Money, both accounts', value: UI.money(w.bankStatements.admin.closing + w.bankStatements.reserve.closing, { dp: 0 }), sub: `admin ${UI.money(w.bankStatements.admin.closing, { dp: 0 })} · reserve ${UI.money(w.bankStatements.reserve.closing, { dp: 0 })}` },
          { label: 'Owners owe', value: UI.money(a17.totals.total), tone: 'amber', sub: '3 files, one under arrangement' },
          { label: 'Deadlines in 90 days', value: String(due90), tone: 'amber', sub: 'from the compliance year (S61)' },
        ]) +
        `<div class="card mt-3" style="padding:14px 18px"><div class="row between"><div><div class="kicker">Sign-off by the incoming trustee</div><div class="h3">${done} of ${secs.length} parts confirmed</div></div><div style="flex:1;max-width:420px">${UI.meter(done, secs.length, done === secs.length ? 'green' : '')}</div></div><div class="tiny muted mt-1">Nobody signs what they cannot see: each part is confirmed, or a question is noted for the outgoing trustee to answer before the freeze.</div></div>` +
        secs.map((x) => UI.card({ tone: s.confirmed[x.id] ? 'green' : null, label: x.sub, title: `${esc(x.label)} <span class="muted small">· ${x.items.length}</span>`, right: s.confirmed[x.id] ? UI.badge(`Confirmed ${UI.date(s.confirmed[x.id], 'short')}`, 'green') : (s.notes[x.id] ? UI.badge('Question noted', 'amber') : ''),
          body: x.items.join('') + (s.notes[x.id] ? `<div class="mt-1">${UI.callout('amber', `<b>Question:</b> ${esc(s.notes[x.id])}`)}</div>` : ''),
          foot: s.confirmed[x.id] ? UI.button({ label: 'Undo', size: 'small', kind: 'ghost', action: 'ho:confirm', arg: x.id }) : UI.button({ label: 'I have checked this', size: 'small', kind: 'primary', action: 'ho:confirm', arg: x.id }) + UI.button({ label: 'Note a question…', size: 'small', action: 'ho:question', arg: x.id }) })).join('<div class="mt-2"></div>') +
        `<div class="mt-3">${UI.callout('blue', '<b>If two of three trustees resign at once.</b> The quorum is two, so the remaining trustee and one newly appointed can act; the pack is already here. If the last trustee resigns, Tally tells the owners how to call a general meeting, and the records stay with the body corporate (PMR 13(2)).')}</div>`;
    },
  });

  Tally.action('ho:confirm', (id) => { const s = st(); if (s.confirmed[id]) delete s.confirmed[id]; else { s.confirmed[id] = W().meta.today; delete s.notes[id]; } Tally.refresh(); });
  Tally.action('ho:question', (id) => {
    const s = st();
    UI.drawer.open({ kicker: 'Handover', title: 'Note a question', subtitle: `For ${UI.esc(UI.name(s.incoming.from))} to answer before the pack is frozen.`, fields: [{ name: 'q', label: 'Question', type: 'textarea', value: s.notes[id] || '', placeholder: 'e.g. Why is the R2 030 from Menlyn Rentals still unallocated after two weeks?' }], submit: 'Save the question',
      onSubmit(v) { if (!v.q) { UI.toast('Write the question.', 'red'); return false; } s.notes[id] = v.q; UI.toast('Question noted; the outgoing trustee sees it on Today.'); Tally.refresh(); } });
  });
  Tally.action('ho:freeze', () => {
    const s = st(); const secs = sections(); const open = secs.filter((x) => !s.confirmed[x.id]);
    UI.confirm({ title: 'Freeze the handover pack?', body: (open.length ? UI.callout('amber', `<b>${open.length} part${open.length > 1 ? 's are' : ' is'} not confirmed:</b> ${open.map((x) => esc(x.label)).join(', ')}. You can freeze anyway; the unconfirmed parts are marked as such in the record.`) : UI.callout('green', 'Every part is confirmed.')) + `<p class="small">Freezing keeps a dated copy as the handover record, ends ${UI.esc(UI.name(s.incoming.from))}'s Tally access for this portfolio, and puts the bank mandate change and Form CS 1A on Today.</p>`, confirm: 'Freeze and sign off',
      onConfirm: () => { s.frozen = W().meta.today; W().handovers.find((h) => h.id === 'HO-LIVE').frozenOn = s.frozen; UI.toast('Pack frozen as the handover record. Bank mandate and CS 1A tasks added.'); Tally.refresh(); } });
  });
  Tally.action('ho:start', () => {
    const s = st();
    UI.drawer.open({ kicker: 'Handover', title: 'Start a handover', subtitle: 'The pack is already current; this names who is handing over and who walks it.',
      fields: [{ name: 'from', label: 'Outgoing trustee', type: 'select', value: s.incoming.from, options: [['per-pieter-vanwyk', 'Pieter van Wyk (finance)'], ['per-lerato-mokoena', 'Lerato Mokoena (chair)'], ['per-anele-dube', 'Anele Dube (maintenance)']] }, { name: 'name', label: 'Incoming trustee', type: 'text', value: s.incoming.name }, { name: 'email', label: 'Their email (for the invitation)', type: 'email' }, { name: 'portfolio', label: 'Portfolio', type: 'select', value: s.incoming.portfolio, options: ['Finance', 'Chair', 'Maintenance'] }, { name: 'elected', label: 'Elected at', type: 'select', options: [['AGM-2027', 'AGM 2027 (17 Jun 2027)'], ['TM', 'Appointed by the trustees to fill a vacancy (PMR 6)']] }],
      submit: 'Start', onSubmit(v) { if (!v.name) { UI.toast('Name the incoming trustee.', 'red'); return false; } Object.assign(s, { incoming: { name: v.name, from: v.from, portfolio: v.portfolio }, confirmed: {}, notes: {}, frozen: null }); UI.toast(`Handover started: ${UI.esc(v.name)} walks the pack.`); Tally.go('#/S77-handover/ho-live'); } });
  });
  Tally.action('ho:pdf', () => UI.toast('Handover pack downloaded (simulated PDF, 14 pages, with every record id).'));
})();

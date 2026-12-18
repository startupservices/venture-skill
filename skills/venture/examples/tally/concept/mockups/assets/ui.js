/* ui.js — Tally mockups UI kit. Plain JS, no build. Exposes window.UI.
 * Every helper returns an HTML string unless it says otherwise (UI.drawer, UI.modal, UI.toast act on the page).
 * Money style (used everywhere): "R 3 379.39" — a no-break space (U+00A0) after R and narrow no-break spaces (U+202F)
 * between thousands, a decimal point, two decimals; credits as "−R 490.00".
 * Dates: "Thu 10 Nov 2026" (UI.date), "10 Nov" (UI.date(d,'short')), "10 November 2026" (UI.date(d,'long')).
 */
(function () {
  const W = () => window.WORLD;
  const NNBSP = '\u202F';
  const UI = {};

  /* ---------- text and numbers ---------- */
  UI.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  UI.group = (int) => String(int).replace(/\B(?=(\d{3})+(?!\d))/g, NNBSP);
  /** UI.money(1234.5) → "R 1 234.50"; opts: {dp:0} whole rand, {sign:true} "+R", {blankZero:true} "—" for 0 */
  UI.money = (n, opts = {}) => {
    if (n == null || n === '' || isNaN(n)) return '—';
    const v = Number(n);
    if (opts.blankZero && Math.abs(v) < 0.005) return '<span class="muted">—</span>';
    const dp = opts.dp == null ? 2 : opts.dp;
    const abs = Math.abs(v).toFixed(dp);
    const [i, d] = abs.split('.');
    const body = 'R\u00A0' + UI.group(i) + (d ? '.' + d : '');
    if (v < 0 && Math.abs(v) >= 0.005) return '\u2212' + body;
    if (opts.sign && v > 0) return '+' + body;
    return body;
  };
  /** plain number with grouping: UI.num(1234.5, 2) → "1 234.50" */
  UI.num = (n, dp = 0) => { if (n == null || isNaN(n)) return '—'; const v = Number(n); const [i, d] = Math.abs(v).toFixed(dp).split('.'); return (v < 0 ? '\u2212' : '') + UI.group(i) + (d ? '.' + d : ''); };
  UI.pct = (x, dp = 1) => (x == null ? '—' : (x * 100).toFixed(dp) + '%');
  UI.pq = (x) => Number(x).toFixed(4);
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const DAYS_L = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const MON_L = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  UI.parseDate = (iso) => { const [y, m, d] = String(iso).slice(0, 10).split('-').map(Number); return new Date(Date.UTC(y, m - 1, d || 1)); };
  /** UI.date('2026-11-10') → "Tue 10 Nov 2026"; fmt 'short' → "10 Nov"; 'long' → "Tuesday 10 November 2026"; 'month' → "November 2026"; 'dm' → "10 November" */
  UI.date = (iso, fmt) => {
    if (!iso) return '—';
    const dt = UI.parseDate(iso); const d = dt.getUTCDate(), m = dt.getUTCMonth(), y = dt.getUTCFullYear(), wd = dt.getUTCDay();
    if (fmt === 'short') return `${d} ${MON[m]}`;
    if (fmt === 'long') return `${DAYS_L[wd]} ${d} ${MON_L[m]} ${y}`;
    if (fmt === 'month') return `${MON_L[m]} ${y}`;
    if (fmt === 'mon') return `${MON[m]} ${String(y).slice(2)}`;
    if (fmt === 'dm') return `${d} ${MON_L[m]}`;
    if (fmt === 'dmy') return `${d} ${MON[m]} ${y}`;
    return `${DAYS[wd]} ${d} ${MON[m]} ${y}`;
  };
  UI.time = (isoDT) => (isoDT && isoDT.length > 11 ? isoDT.slice(11, 16) : '');
  UI.today = () => (W() && W().meta ? W().meta.today : '2026-12-17');
  UI.daysBetween = (a, b) => Math.round((UI.parseDate(b) - UI.parseDate(a)) / 86400000);
  UI.daysFromToday = (iso) => UI.daysBetween(UI.today(), iso);
  /** "in 3 days", "today", "2 days ago" */
  UI.rel = (iso) => { const n = UI.daysFromToday(iso); if (n === 0) return 'today'; if (n === 1) return 'tomorrow'; if (n === -1) return 'yesterday'; return n > 0 ? `in ${n} days` : `${-n} days ago`; };
  UI.plural = (n, one, many) => `${n} ${n === 1 ? one : many || one + 's'}`;

  /* ---------- world lookups ---------- */
  UI.person = (id) => (W().people || []).find((p) => p.id === id) || (W().organisations || []).find((o) => o.id === id) || (W().contractors || []).find((c) => c.id === id) || null;
  /** display name for a person, organisation or contractor id; "Lerato Mokoena" */
  UI.name = (id) => { if (!id) return '—'; const p = UI.person(id); if (p) return p.name; const ba = (W().bankAccounts || []).find((b) => b.id === id); if (ba) return ba.fund === 'RESERVE' ? 'Reserve account' : 'Admin account'; return id; };
  UI.shortName = (id) => { const p = UI.person(id); if (!p) return UI.name(id); return p.title ? `${p.title} ${p.name.split(' ').slice(-1)[0]}` : p.name; };
  UI.firstName = (id) => { const p = UI.person(id); return p ? p.name.split(' ')[0] : id; };
  UI.section = (idOrN) => { const id = typeof idOrN === 'number' ? 'SEC-' + String(idOrN).padStart(2, '0') : String(idOrN).toUpperCase(); return (W().sections || []).find((s) => s.id === id) || null; };
  UI.ownership = (secId) => (W().ownerships || []).find((o) => o.section === secId) || null;
  UI.occupancy = (secId) => (W().occupancies || []).find((o) => o.section === secId) || null;
  /** owner name(s) of a section: "Suresh Naidoo"; for companies/trusts the organisation name */
  UI.ownerName = (secId) => { const o = UI.ownership(secId); if (!o) return '—'; return o.owners.map(UI.name).join(' & '); };
  UI.secNo = (secId) => Number(String(secId).slice(-2));
  UI.secLabel = (secId) => `Section ${UI.secNo(secId)}`;
  UI.find = (coll, id) => { const c = W()[coll]; if (!c) return null; return Array.isArray(c) ? c.find((x) => x.id === id) : c[id]; };
  UI.resolution = (id) => (W().resolutions || []).find((r) => r.id === id) || null;
  UI.doc = (id) => (W().documents || []).find((d) => d.id === id) || null;

  /* ---------- links between records ---------- */
  const enc = (s) => encodeURIComponent(String(s).toLowerCase());
  /** the route that shows a record, from its id; null if none. Other agents can add patterns with UI.refRoutes.push([regex, fn]). */
  UI.refRoutes = [
    [/^SEC-\d\d$/, (id) => `#/S12-owner-account/${enc(id)}`],
    [/^own-\d\d$/, (id) => `#/S12-owner-account/sec-${id.slice(-2)}`],
    [/^FN-/, (id) => `#/S23-final-notice/${enc(id)}`],
    [/^ARR-/, (id) => `#/S22-arrears-file/${enc(id)}`],
    [/^AOD-/, (id) => `#/S24-arrangement/${enc(id)}`],
    [/^CSOS-APP-/, (id) => `#/S25-csos-application/${enc(id)}`],
    [/^CLR-/, (id) => `#/S26-clearance/${enc(id)}`],
    [/^CP-/, () => '#/S27-collection-policy'],
    [/^IR-/, () => '#/S27-collection-policy'],
    [/^LR-/, (id) => `#/S11-levy-run/${enc(id)}`],
    [/^ROLL-/, (id) => `#/S10-levy-roll/${id.slice(5)}`],
    [/^LS-|^LN-|^LC-/, () => '#/S13-levy-schedule'],
    [/^SL-/, (id) => `#/S14-special-levy/${enc(id)}`],
    [/^UNR-/, (id) => `#/S17-unallocated/${enc(id)}`],
    [/^(ADM|RES)-\d{4}-\d\d-\d+$/, (id) => `#/S16-matching/${id.slice(4, 11)}`],
    [/^P-\d{4}-\d\d$/, (id) => `#/S20-month-end/${enc(id)}`],
    [/^CSOS-Q/, () => '#/S19-csos-levy'],
    [/^BA-/, () => '#/S18-funds'],
    [/^IFT-/, () => '#/S18-funds'],
    [/^PAY-/, (id) => `#/S29-payment/${enc(id)}`],
    [/^D\d$|^D-20/, () => '#/S30-delegations'],
    [/^BUD-/, () => '#/S31-budget'],
    [/^RT-/, () => '#/S32-reserve-test'],
    [/^MRRP-/, () => '#/S33-plan'],
    [/^PI-/, (id) => `#/S34-plan-item/${enc(id)}`],
    [/^INC-/, (id) => `#/S36-incident/${enc(id)}`],
    [/^WO-/, (id) => `#/S38-work-order/${enc(id)}`],
    [/^ctr-/, () => '#/S39-contractors'],
    [/^CMP-/, () => '#/S40-components'],
    [/^RD-/, (id) => `#/S41-repair-demand/${enc(id)}`],
    [/^IMP-/, (id) => `#/S42-improvement/${enc(id)}`],
    [/^POL-|^VAL-|^FID-/, () => '#/S43-insurance'],
    [/^CLM-/, (id) => `#/S44-claim/${enc(id)}`],
    [/^ER-/, () => '#/S44-claim/clm-2026-002'],
    [/^(AGM|SGM|TM)-\d{4}(-\d\d)?$/, (id) => `#/S46-meetings/${enc(id)}`],
    [/^(AGM|SGM|TM|TR)-\d{4}.*/, (id) => `#/S53-resolution/${enc(id)}`],
    [/^RA-/, (id) => `#/S56-rule-change/${enc(id)}`],
    [/^CON-/, () => '#/S57-consents'],
    [/^CC-/, (id) => `#/S58-conduct-case/${enc(id)}`],
    [/^DSP-/, () => '#/S59-disputes'],
    [/^OBL-/, () => '#/S61-year'],
    [/^CS2-/, () => '#/S62-csos-return'],
    [/^AUD-/, () => '#/S63-audit-pack'],
    [/^TAX-/, () => '#/S64-tax'],
    [/^DOC-/, () => '#/S65-documents'],
    [/^AR-/, () => '#/S66-access-requests'],
    [/^COM-|^DLV-/, () => '#/S69-send'],
    [/^Q-/, () => '#/S70-questions'],
    [/^HO-/, () => '#/S77-handover'],
    [/^TASK-/, () => '#/S03-tasks'],
  ];
  UI.refHref = (id) => { if (!id) return null; for (const [re, fn] of UI.refRoutes) if (re.test(id)) return fn(id); return null; };
  /** a monospace chip that links to the record: UI.ref('TM-2026-11/3'); label optional */
  UI.ref = (id, label) => { if (!id) return ''; const h = UI.refHref(id); const t = UI.esc(label || id); return h ? `<a class="chip ref" href="${h}">${t}</a>` : `<span class="chip ref">${t}</span>`; };
  /** a law/rule chip: UI.rule('PMR 25(2)') */
  UI.rule = (r) => (r ? String(r).split(/;\s*/).map((x) => `<span class="chip rule" title="Rule relied on">${UI.esc(x)}</span>`).join(' ') : '');
  /** a document chip: UI.docChip('DOC-FN-2026-011') or UI.docChip({title:'Statement.pdf'}) */
  UI.docChip = (d, label) => {
    const doc = typeof d === 'string' ? UI.doc(d) || { id: d, title: d } : d;
    return `<a class="chip doc" href="javascript:void 0" data-action="ui:doc" data-arg="${UI.esc(doc.id || doc.title)}" title="${UI.esc(doc.title)}"><span class="ic"></span>${UI.esc(label || doc.title)}</a>`;
  };
  /** link to a person (name only; owners link to their account) */
  UI.who = (id) => { const p = UI.person(id); if (!p) return UI.esc(UI.name(id)); if (p.sections && p.sections.length && (p.roles || []).some((r) => r === 'OWNER' || r === 'DIRECTOR_OF_OWNER' || r === 'TRUSTEE_OF_OWNER')) return `<a href="#/S12-owner-account/${enc(p.sections[0])}">${UI.esc(p.name)}</a>`; return UI.esc(p.name); };
  /** link to a screen: UI.link('S12-owner-account/sec-07', 'Section 7') */
  UI.link = (route, label) => `<a href="#/${route}">${label}</a>`;

  window.UI = UI;
})();

/* ---------- components (part 2) ---------- */
(function () {
  const UI = window.UI;
  const esc = UI.esc;
  const attrs = (o) => Object.entries(o).filter(([, v]) => v != null && v !== false).map(([k, v]) => (v === true ? k : `${k}="${esc(v)}"`)).join(' ');

  /* ---------- badges: one tone per domain state ---------- */
  UI.STATES = {
    // money
    POSTED: ['green', 'Posted'], DRAFT: ['grey', 'Draft'], CHECKED: ['blue', 'Checked'], REVERSED: ['red', 'Reversed'],
    ALLOCATED: ['green', 'Allocated'], SUGGESTED: ['blue', 'Suggested'], UNALLOCATED: ['amber', 'Unallocated'], REVIEWED: ['amber', 'Reviewed, waiting'], NOT_LEVY: ['grey', 'Not a levy'], NEW: ['blue', 'New'],
    REFERENCE_EXACT: ['green', 'Reference, exact'], REFERENCE_PARTIAL: ['amber', 'Reference, part/over'], SUGGESTED_HISTORY: ['blue', 'Suggested from history'], CONFIRMED_BY_OWNER: ['violet', 'Confirmed by owner'], MANUAL: ['grey', 'Manual'],
    PROPOSED: ['grey', 'Proposed'], APPROVED: ['amber', 'Loaded, to release'], RELEASED: ['blue', 'Released'], CLEARED: ['green', 'Cleared'], REJECTED: ['red', 'Rejected'],
    CURRENT: ['green', 'Current'], IN_ARREARS: ['amber', 'In arrears'], FINAL_NOTICE: ['red', 'Final notice'], UNDER_ARRANGEMENT: ['blue', 'Under arrangement'], DECISION_DUE: ['red', 'Decision due'], CSOS: ['violet', 'At CSOS'], SETTLED: ['green', 'Settled'], CREDIT: ['blue', 'In credit'],
    SENT: ['green', 'Sent'], HELD: ['amber', 'Held'], HELD_THEN_CANCELLED: ['grey', 'Held, not needed'], EXPIRED_UNPAID: ['red', 'Expired unpaid'], GIVEN: ['blue', 'Given, clock running'],
    PAID: ['green', 'Paid'], DUE: ['grey', 'Due'], MISSED: ['red', 'Missed'], OVERDUE: ['red', 'Overdue'],
    PREPARED_HELD: ['amber', 'Prepared, held'], LODGED: ['violet', 'Lodged'], FIGURES_ISSUED: ['blue', 'Figures issued'], CERTIFICATE_ISSUED: ['green', 'Certificate issued'],
    ISSUED: ['green', 'Issued'], IN_PROGRESS: ['amber', 'In progress'], CLOSED: ['grey', 'Closed'], OPEN: ['amber', 'Open'],
    NOTIFIED: ['green', 'Notified'], CARRIED_FORWARD: ['amber', 'Carried forward'], ADJUSTED: ['blue', 'Adjusted'], INTERIM_INCREASED: ['blue', 'Interim increase'],
    NOT_RAISED: ['grey', 'Not raised'], RAISED: ['green', 'Raised'], IN_FORCE: ['green', 'In force'], SUPERSEDED: ['grey', 'Superseded'], ACTIVE: ['green', 'Active'], EXPIRED: ['red', 'Expired'], EXPIRING: ['amber', 'Expiring'], VALID: ['green', 'Valid'],
    SCHEDULE_FILED: ['green', 'Paid, schedule filed'], ACCRUING: ['blue', 'Accruing'], SCHEDULED: ['blue', 'Scheduled'],
    // work
    NOW: ['red', 'Now'], SOON: ['amber', 'Soon'], PLAN: ['blue', 'Plan'], WATCH: ['grey', 'Watch'], WAIT: ['grey', 'Waiting'],
    DONE: ['green', 'Done'], UPCOMING: ['grey', 'Upcoming'], DUE_SOON: ['amber', 'Due soon'], AT_RISK: ['red', 'At risk'], NOT_APPLICABLE: ['grey', 'n/a'],
    PLANNED: ['blue', 'Planned'], MINUTES_DISTRIBUTED: ['green', 'Minutes distributed'], PASSED: ['green', 'Passed'],
    REPORTED: ['amber', 'Reported'], ROUTED: ['blue', 'Routed'], MONITORING: ['grey', 'Monitoring'], CLOSED_PENDING_REPORT: ['green', 'Closed, report due'], EXCESS_RECOVERED: ['green', 'Excess recovered'],
    SELF_MANAGED: ['green', 'Self-managed'], OVERSIGHT: ['violet', 'Oversight'], MANAGING_AGENT: ['violet', 'Managing agent'],
    WORKING: ['dark', '● Working'],
  };
  /** UI.badge('ALLOCATED') → state badge; UI.badge('Any text', 'amber') → free badge */
  UI.badge = (state, tone, opts = {}) => {
    if (state == null) return '';
    let t = tone, label = state;
    if (!tone && UI.STATES[state]) [t, label] = UI.STATES[state];
    if (!t) { t = 'grey'; label = String(state).replace(/_/g, ' ').toLowerCase().replace(/^./, (c) => c.toUpperCase()); }
    return `<span class="badge ${t}${opts.plain ? ' plain' : ''}" title="${esc(opts.title || state)}">${esc(label)}</span>`;
  };
  UI.stateTone = (state) => (UI.STATES[state] ? UI.STATES[state][0] : 'grey');
  UI.working = (yes) => (yes ? '<span class="working-pill" title="Works in the steel thread (apps/tally)">● Working in the steel thread</span>' : '<span class="drawn-pill" title="Drawn only; actions are simulated in memory">Drawn only</span>');

  /* ---------- buttons ---------- */
  /** UI.button({label, go:'#/S16-matching', action:'name', arg, kind:'primary'|'secondary'|'ghost'|'danger', size:'small'|'big', disabled, title, href (external)}) */
  UI.button = (o) => {
    if (typeof o === 'string') o = { label: o };
    const cls = ['btn', o.kind && o.kind !== 'secondary' ? o.kind : '', o.size || ''].filter(Boolean).join(' ');
    if (o.href) return `<a class="${cls}" href="${esc(o.href)}" target="_blank" rel="noopener" ${o.title ? `title="${esc(o.title)}"` : ''}>${o.label}</a>`;
    if (o.go && !o.disabled) return `<a class="${cls}" href="${esc(o.go)}" ${o.title ? `title="${esc(o.title)}"` : ''}>${o.label}</a>`;
    return `<button type="button" class="${cls}" ${attrs({ 'data-action': o.action, 'data-arg': o.arg, disabled: !!o.disabled, title: o.title })}>${o.label}</button>`;
  };
  UI.buttons = (list) => list.filter(Boolean).map(UI.button).join('');

  /* ---------- page header ---------- */
  /** UI.pageHeader({crumbs:['Money','Levies',{label:'Levy roll', go:'#/S10-levy-roll'}], kicker, title, subtitle, actions:[button opts], status:html, display:true}) */
  UI.pageHeader = (o) => {
    const crumbs = (o.crumbs || []).map((c) => (typeof c === 'string' ? `<span>${esc(c)}</span>` : `<a href="${esc(c.go)}">${esc(c.label)}</a>`)).join('<span class="sep">›</span>');
    const sch = window.Tally ? window.Tally.schemeCrumb() : '';
    return `<div class="crumbs">${sch}${crumbs ? '<span class="sep">›</span>' + crumbs : ''}</div>
      <div class="page-head"><div class="titles">${o.kicker ? `<div class="kicker">${esc(o.kicker)}</div>` : ''}
      <div class="${o.display ? 'display' : 'h1'}">${o.title}</div>${o.subtitle ? `<div class="subtitle">${o.subtitle}</div>` : ''}${o.status ? `<div class="row mt-1">${o.status}</div>` : ''}</div>
      ${o.actions && o.actions.length ? `<div class="page-actions">${UI.buttons(o.actions)}</div>` : ''}</div>`;
  };
  UI.display = (text) => `<div class="display">${text}</div>`;
  UI.h2 = (text) => `<div class="h2">${text}</div>`;
  /** UI.sectionLabel('Receipts', 'extra text on the right') */
  UI.sectionLabel = (text, extra) => `<div class="section-label">${esc(text)}${extra ? `<span class="extra">${extra}</span>` : ''}</div>`;

  /* ---------- stats ---------- */
  /** UI.stat({label, value (html; use UI.money), sub, tone:'red'|'amber'|'green', size:'xl'|'m', go, spark:[numbers], dark}) */
  UI.stat = (o) => `<div class="stat${o.tone ? ' tone-' + o.tone : ''}${o.dark ? ' dark' : ''}${o.go ? ' clickable' : ''}" ${o.go ? `data-go="${esc(o.go)}"` : ''}>
      ${o.spark ? `<div class="spark">${UI.spark(o.spark, { w: 70, h: 22, color: o.dark ? '#7fd1a6' : undefined })}</div>` : ''}
      <div class="label">${esc(o.label)}</div><div class="value${o.size ? ' ' + o.size : ''}">${o.value}</div>${o.sub ? `<div class="sub">${o.sub}</div>` : ''}</div>`;
  UI.stats = (list, cols) => `<div class="grid-${cols || Math.min(list.length, 4)}">${list.map(UI.stat).join('')}</div>`;

  /* ---------- cards and callouts ---------- */
  /** UI.card({title, label (eyebrow), right (html), body, foot, tone, pad:true, go}) */
  UI.card = (o) => `<div class="card${o.tone ? ' tone-' + o.tone : ''}${o.go ? ' clickable' : ''}" ${o.go ? `data-go="${esc(o.go)}"` : ''}>
      ${o.title ? `<div class="card-head"><div class="h3">${o.label ? `<div class="kicker">${esc(o.label)}</div>` : ''}${o.title}</div>${o.right || ''}</div>` : ''}
      <div class="${o.pad === false ? '' : 'card-body'}">${o.body || ''}</div>${o.foot ? `<div class="card-foot">${o.foot}</div>` : ''}</div>`;
  /** UI.callout('amber', '<b>Rule.</b> text') ; tones green | amber | red | blue */
  UI.callout = (tone, html) => `<div class="callout ${tone}"><span class="ic">${tone === 'green' ? '✓' : tone === 'red' ? '!' : tone === 'amber' ? '!' : 'i'}</span><div>${html}</div></div>`;
  /** definition list in two columns: UI.dl([['Owner', 'Mr Naidoo'], ...]) */
  UI.dl = (pairs, opts = {}) => `<table class="t dense" style="font-size:13px">${pairs.filter(Boolean).map(([k, v]) => `<tr><td class="muted" style="width:${opts.kw || 38}%">${esc(k)}</td><td>${v == null ? '—' : v}</td></tr>`).join('')}</table>`;

  /* ---------- tables ---------- */
  /** UI.table({columns:[{key,label,num:true,render:(row)=>html,width,cls}], rows, rowGo:(row)=>hash, rowClass:(row)=>'hl', foot:[cells html], dense, empty:'text', id})
   * Row click: rows with rowGo navigate; any element with data-action inside still works. */
  UI.table = (o) => {
    const cols = o.columns;
    const head = `<tr>${cols.map((c) => `<th class="${c.num ? 'num' : ''}" ${c.width ? `style="width:${c.width}"` : ''}>${esc(c.label || '')}</th>`).join('')}</tr>`;
    const body = o.rows.length ? o.rows.map((r, i) => {
      const go = o.rowGo ? o.rowGo(r, i) : null;
      const cls = [go ? 'click' : '', o.rowClass ? o.rowClass(r, i) || '' : ''].join(' ').trim();
      return `<tr class="${cls}" ${go ? `data-go="${esc(go)}"` : ''}>${cols.map((c) => `<td class="${c.num ? 'num' : ''} ${c.cls || ''}">${c.render ? c.render(r, i) : esc(r[c.key] == null ? '' : r[c.key])}</td>`).join('')}</tr>`;
    }).join('') : `<tr><td colspan="${cols.length}"><div class="empty">${o.empty || 'Nothing here.'}</div></td></tr>`;
    const foot = o.foot ? `<tfoot><tr>${o.foot.map((f, i) => `<td class="${cols[i] && cols[i].num ? 'num' : ''}">${f == null ? '' : f}</td>`).join('')}</tr></tfoot>` : '';
    return `<div class="table-wrap" ${o.id ? `id="${esc(o.id)}"` : ''}><table class="t${o.dense ? ' dense' : ''}"><thead>${head}</thead><tbody>${body}</tbody>${foot}</table></div>`;
  };

  /* ---------- tabs ---------- */
  /** UI.tabs({id, active, tabs:[{id,label,count,content}]}) — switching is handled by the shell (no rerender); the choice is remembered per tabs id */
  UI.tabs = (o) => {
    const remembered = window.Tally && o.id ? window.Tally.state.tabs[o.id] : null;
    const active = (o.tabs.find((t) => t.id === remembered) || o.tabs.find((t) => t.id === o.active) || o.tabs[0]).id;
    return `<div class="tabs" data-tabs="${esc(o.id || '')}">${o.tabs.map((t) => `<button type="button" class="tab${t.id === active ? ' active' : ''}" data-tab="${esc(t.id)}">${t.label}${t.count != null ? `<span class="count">${t.count}</span>` : ''}</button>`).join('')}</div>
      <div data-tabpanels="${esc(o.id || '')}">${o.tabs.map((t) => `<div class="tab-panel${t.id === active ? ' active' : ''}" data-panel="${esc(t.id)}">${t.content || ''}</div>`).join('')}</div>`;
  };
  /** segmented control of links: UI.seg([{label, go, active}]) */
  UI.seg = (items) => `<div class="seg">${items.map((i) => (i.go ? `<a href="${esc(i.go)}" class="${i.active ? 'active' : ''}">${i.label}</a>` : `<button type="button" class="${i.active ? 'active' : ''}" data-action="${esc(i.action || '')}" data-arg="${esc(i.arg || '')}">${i.label}</button>`)).join('')}</div>`;

  /* ---------- timeline and checklist ---------- */
  /** UI.timeline([{date, title, text, tone:'green'|'amber'|'red'|'blue', future:true, ref, by, docs:[ids]}]) */
  UI.timeline = (items) => `<div class="timeline">${items.map((it) => `<div class="tl-item ${it.tone || ''}${it.future ? ' future' : ''}">
      <div class="tl-date">${it.date ? UI.date(it.date) : ''}${it.time ? ' · ' + esc(it.time) : ''}${it.by ? ` · ${esc(UI.name(it.by))}` : ''}</div>
      <div class="tl-title">${it.title || ''} ${it.ref ? UI.ref(it.ref) : ''}</div>${it.text ? `<div class="tl-text">${it.text}</div>` : ''}${it.docs ? `<div class="row mt-1">${it.docs.map((d) => UI.docChip(d)).join('')}</div>` : ''}</div>`).join('')}</div>`;
  /** UI.checklist([{label, done:true|false, state:'done'|'fail'|'warn'|'', note, who, due, action:{label,action,arg}}]) */
  UI.checklist = (items) => `<ul class="checklist">${items.map((it) => {
    const st = it.state || (it.done ? 'done' : '');
    return `<li class="${st}"><span class="box">${st === 'done' ? '✓' : st === 'fail' ? '✕' : st === 'warn' ? '!' : ''}</span><div class="ck-body"><div class="ck-label">${it.label}</div>${it.note ? `<div class="ck-note">${it.note}</div>` : ''}${it.who || it.due ? `<div class="ck-note">${it.who ? esc(UI.name(it.who)) : ''}${it.due ? ` · by ${UI.date(it.due)}` : ''}</div>` : ''}</div>${it.action ? UI.button(Object.assign({ size: 'small' }, it.action)) : ''}</li>`;
  }).join('')}</ul>`;

  /* ---------- empty states and placeholders ---------- */
  UI.empty = (o) => `<div class="empty"><div class="e-title">${o.title || 'Nothing here yet'}</div><div>${o.text || ''}</div>${o.action ? `<div class="mt-2">${UI.button(Object.assign({ kind: 'primary' }, o.action))}</div>` : ''}</div>`;

  /* ---------- tiny charts ---------- */
  /** UI.spark([1,3,2,5], {w,h,color}) → inline SVG sparkline */
  UI.spark = (vals, o = {}) => {
    const w = o.w || 80, h = o.h || 24, c = o.color || '#2d7659';
    if (!vals || vals.length < 2) return '';
    const min = Math.min(...vals), max = Math.max(...vals), rng = max - min || 1;
    const pts = vals.map((v, i) => [(i / (vals.length - 1)) * (w - 4) + 2, h - 3 - ((v - min) / rng) * (h - 6)]);
    const last = pts[pts.length - 1];
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><polyline fill="none" stroke="${c}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" points="${pts.map((p) => p.map((x) => x.toFixed(1)).join(',')).join(' ')}"/><circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="2.6" fill="${c}"/></svg>`;
  };
  /** UI.bars([{label, value, tone:'alt'|'now', show}], {height, fmt}) → column chart with labels */
  UI.bars = (items, o = {}) => {
    const max = Math.max(...items.map((i) => Math.abs(i.value)), 1);
    return `<div class="bars" style="height:${o.height || 130}px">${items.map((i) => `<div class="b" title="${esc(i.label)}: ${esc(o.fmt ? o.fmt(i.value) : i.value)}">${i.show ? `<div class="bv">${i.show}</div>` : ''}<div class="col ${i.tone || ''}" style="height:${Math.max(2, (Math.abs(i.value) / max) * 100)}%"></div><div class="bl">${esc(i.label)}</div></div>`).join('')}</div>`;
  };
  /** UI.meter(value, max, tone) → progress bar */
  UI.meter = (v, max, tone) => `<div class="meter ${tone || ''}"><span style="width:${Math.max(0, Math.min(100, (v / (max || 1)) * 100))}%"></span></div>`;
  /** UI.hbars([{label, value, show}]) → labelled horizontal bars */
  UI.hbars = (items) => { const max = Math.max(...items.map((i) => i.value), 1); return items.map((i) => `<div class="hbar"><div>${i.label}</div><div class="track"><span style="width:${(i.value / max) * 100}%;${i.color ? 'background:' + i.color : ''}"></span></div><div class="right num">${i.show || UI.money(i.value)}</div></div>`).join(''); };

  /* ---------- form fields (for drawers and inline forms) ---------- */
  /** UI.field({name, label, type:'text'|'number'|'date'|'email'|'select'|'textarea'|'radio'|'checkbox'|'file'|'static', value, options:[[value,label]]|[strings], hint, required, placeholder}) */
  UI.field = (f) => {
    const id = 'f-' + f.name;
    let input;
    const opts = (f.options || []).map((o) => (Array.isArray(o) ? o : [o, o]));
    if (f.type === 'select') input = `<select id="${id}" name="${esc(f.name)}">${opts.map(([v, l]) => `<option value="${esc(v)}" ${String(v) === String(f.value) ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
    else if (f.type === 'textarea') input = `<textarea id="${id}" name="${esc(f.name)}" placeholder="${esc(f.placeholder || '')}">${esc(f.value || '')}</textarea>`;
    else if (f.type === 'radio') input = `<div class="radios">${opts.map(([v, l], i) => `<label><input type="radio" name="${esc(f.name)}" value="${esc(v)}" ${String(v) === String(f.value) || (f.value == null && i === 0) ? 'checked' : ''}> <span>${l}</span></label>`).join('')}</div>`;
    else if (f.type === 'checkbox') input = `<label class="row" style="gap:8px"><input type="checkbox" name="${esc(f.name)}" ${f.value ? 'checked' : ''}> <span>${f.text || ''}</span></label>`;
    else if (f.type === 'static') input = `<div>${f.value}</div>`;
    else if (f.type === 'file') input = `<div class="dropzone" data-dropzone="${esc(f.name)}"><div class="dz-title">Drop a file here</div><div class="muted small">or click to choose · ${esc(f.accept || 'PDF, JPG, PNG, CSV')}</div><input type="file" name="${esc(f.name)}" style="display:none"><div class="dz-file small mt-1"></div></div>`;
    else input = `<input id="${id}" type="${f.type || 'text'}" name="${esc(f.name)}" value="${esc(f.value == null ? '' : f.value)}" placeholder="${esc(f.placeholder || '')}" ${f.step ? `step="${f.step}"` : ''}>`;
    return `<label class="field"><span class="lab">${esc(f.label || '')}${f.required ? ' *' : ''}</span>${input}${f.hint ? `<div class="hint">${f.hint}</div>` : ''}</label>`;
  };
  UI.fields = (list) => list.map(UI.field).join('');
})();

/* ---------- interactive pieces (part 3): drawer, modal, toast ---------- */
(function () {
  const UI = window.UI;
  const esc = UI.esc;
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
  const scrim = () => document.getElementById('scrim');
  const formValues = (form) => { const v = {}; if (!form) return v; new FormData(form).forEach((val, k) => { v[k] = val instanceof File ? (val.name || '') : val; }); form.querySelectorAll('input[type=checkbox]').forEach((c) => { v[c.name] = c.checked; }); return v; };
  UI.formValues = formValues;

  /** UI.drawer.open({title, subtitle, body (html), fields:[UI.field specs], submit:'Save', cancel:'Cancel', danger, onSubmit(values, close) → return false to keep open, onOpen(el)})
   *  A right-side drawer with a form. Returns the drawer element. */
  UI.drawer = {
    open(o) {
      UI.drawer.close(true);
      const d = el(`<aside class="drawer" role="dialog" aria-label="${esc(o.title)}"><button class="x-close" data-close>×</button>
        <div class="drawer-head">${o.kicker ? `<div class="kicker">${esc(o.kicker)}</div>` : ''}<div class="h2">${o.title}</div>${o.subtitle ? `<div class="muted small mt-1">${o.subtitle}</div>` : ''}</div>
        <form class="drawer-body" autocomplete="off">${o.body || ''}${o.fields ? UI.fields(o.fields) : ''}${o.after || ''}</form>
        <div class="drawer-foot">${o.extraFoot || ''}<button type="button" class="btn" data-close>${esc(o.cancel || 'Cancel')}</button>${o.submit === false ? '' : `<button type="button" class="btn ${o.danger ? 'danger' : 'primary'}" data-submit>${esc(o.submit || 'Save')}</button>`}</div></aside>`);
      document.body.appendChild(d);
      const s = scrim(); s.classList.add('open'); s.onclick = () => UI.drawer.close();
      const form = d.querySelector('form');
      form.addEventListener('submit', (e) => { e.preventDefault(); d.querySelector('[data-submit]') && d.querySelector('[data-submit]').click(); });
      d.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => UI.drawer.close()));
      const sb = d.querySelector('[data-submit]');
      if (sb) sb.addEventListener('click', () => { const v = formValues(form); const r = o.onSubmit ? o.onSubmit(v, () => UI.drawer.close(), d) : undefined; if (r !== false) UI.drawer.close(); });
      UI.wireDropzones(d);
      requestAnimationFrame(() => d.classList.add('open'));
      if (o.onOpen) o.onOpen(d, form);
      const first = d.querySelector('input:not([type=hidden]):not([type=radio]):not([type=file]), select, textarea'); if (first) setTimeout(() => first.focus(), 230);
      return d;
    },
    close(instant) {
      document.querySelectorAll('aside.drawer').forEach((d) => { d.classList.remove('open'); if (instant) d.remove(); else setTimeout(() => d.remove(), 220); });
      if (!document.querySelector('.modal.open')) scrim() && scrim().classList.remove('open');
    },
  };

  /** UI.modal.open({title, body (html), wide, actions:[{label, kind, onClick(close)}]}) — centred dialog, for documents and confirmations */
  UI.modal = {
    open(o) {
      UI.modal.close(true);
      const m = el(`<div class="modal${o.wide ? ' wide' : ''}" role="dialog"><button class="x-close" data-close>×</button>
        ${o.title ? `<div class="drawer-head"><div class="h2">${o.title}</div>${o.subtitle ? `<div class="muted small mt-1">${o.subtitle}</div>` : ''}</div>` : ''}
        <div class="modal-body">${o.body || ''}</div>
        <div class="drawer-foot">${(o.actions || [{ label: 'Close' }]).map((a, i) => `<button type="button" class="btn ${a.kind || ''}" data-i="${i}">${esc(a.label)}</button>`).join('')}</div></div>`);
      document.body.appendChild(m);
      const s = scrim(); s.classList.add('open'); s.onclick = () => UI.modal.close();
      m.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => UI.modal.close()));
      m.querySelectorAll('[data-i]').forEach((b) => b.addEventListener('click', () => { const a = (o.actions || [{}])[+b.dataset.i]; const r = a.onClick ? a.onClick(() => UI.modal.close(), m) : undefined; if (r !== false) UI.modal.close(); }));
      requestAnimationFrame(() => m.classList.add('open'));
      if (o.onOpen) o.onOpen(m);
      return m;
    },
    close(instant) {
      document.querySelectorAll('.modal').forEach((m) => { m.classList.remove('open'); if (instant) m.remove(); else setTimeout(() => m.remove(), 180); });
      if (!document.querySelector('aside.drawer.open')) scrim() && scrim().classList.remove('open');
    },
  };
  /** UI.confirm({title, body, confirm:'Post', kind:'primary'|'danger', onConfirm()}) */
  UI.confirm = (o) => UI.modal.open({ title: o.title, body: o.body, actions: [{ label: 'Cancel' }, { label: o.confirm || 'Confirm', kind: o.kind || 'primary', onClick: (c) => o.onConfirm && o.onConfirm(c) }] });

  /** UI.toast('Posted LR-2027-01', 'green'|'amber'|'red') */
  UI.toast = (msg, tone) => {
    let host = document.querySelector('.toasts');
    if (!host) { host = el('<div class="toasts"></div>'); document.body.appendChild(host); }
    const t = el(`<div class="toast ${tone && tone !== 'green' ? tone : ''}"><span class="tk">${tone === 'red' ? '!' : tone === 'amber' ? '•' : '✓'}</span><span>${msg}</span></div>`);
    host.appendChild(t);
    setTimeout(() => { t.style.transition = 'opacity .3s'; t.style.opacity = '0'; setTimeout(() => t.remove(), 320); }, 3600);
  };

  /** drag-and-drop zones: any element with data-dropzone; calls opts.onFile(file|{name}) if given via UI.dropzone() */
  UI.wireDropzones = (root) => {
    (root || document).querySelectorAll('[data-dropzone]').forEach((z) => {
      if (z.dataset.wired) return; z.dataset.wired = '1';
      const input = z.querySelector('input[type=file]');
      const show = (name) => { const f = z.querySelector('.dz-file'); if (f) f.innerHTML = `<span class="chip doc"><span class="ic"></span>${esc(name)}</span>`; z.dataset.file = name; z.dispatchEvent(new CustomEvent('tally:file', { bubbles: true, detail: { name } })); };
      z.addEventListener('click', (e) => { if (e.target.closest('button,a')) return; input && input.click(); });
      if (input) input.addEventListener('change', () => { if (input.files[0]) show(input.files[0].name); });
      z.addEventListener('dragover', (e) => { e.preventDefault(); z.classList.add('over'); });
      z.addEventListener('dragleave', () => z.classList.remove('over'));
      z.addEventListener('drop', (e) => { e.preventDefault(); z.classList.remove('over'); const f = e.dataTransfer.files && e.dataTransfer.files[0]; show(f ? f.name : 'dropped-file'); });
    });
  };
  /** a standalone drop zone: UI.dropzone({id, title, hint, sample:{label, action, arg}}) — listen with Tally.action or the 'tally:file' event */
  UI.dropzone = (o) => `<div class="dropzone" data-dropzone="${esc(o.id || 'file')}" id="${esc(o.id || '')}"><div class="dz-title">${o.title || 'Drop a file here'}</div><div class="muted small mt-1">${o.hint || 'or click to choose'}</div><input type="file" style="display:none" ${o.accept ? `accept="${esc(o.accept)}"` : ''}><div class="dz-file small mt-1"></div>${o.sample ? `<div class="mt-2">${UI.button(Object.assign({ size: 'small' }, o.sample))}</div>` : ''}</div>`;

  /** opening a document chip shows a small record card (documents are not stored as files in the mockup) */
  UI.openDoc = (id) => {
    const d = UI.doc(id) || { id, title: id };
    UI.modal.open({ title: UI.esc(d.title || d.id), subtitle: `${UI.esc(d.id)} · sample document, not a real file`, body: `${UI.dl([['Kind', UI.esc(d.kind || '—')], ['Date', d.date ? UI.date(d.date) : '—'], ['Who may see it', UI.esc(d.access || 'Trustees')], ['Retention', UI.esc(d.retention || '6 years (PMR 26(3))')], ['Linked to', d.link ? UI.ref(d.link) : '—'], ['File', `<span class="mono">${UI.esc(d.file || (d.id || '').toLowerCase() + '.pdf')}</span>`]])}<div class="mt-2">${UI.callout('blue', 'In the product this opens the PDF. In the mockup, documents are records in <span class="mono">WORLD.documents</span>; see the full register on ' + UI.link('S65-documents', 'Documents (S65)') + '.')}</div>`, actions: [{ label: 'Close' }, { label: 'Download (simulated)', kind: 'primary', onClick: () => UI.toast(`Downloaded ${UI.esc(d.title || d.id)} (simulated)`) }] });
  };
})();

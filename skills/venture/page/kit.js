/*
 * The diagram kit: React Flow 11.11.4 helpers for every drawing on a venture page.
 * It holds the node helpers, the hexagon and the kinds of box. A page that needs a kind of its
 * own adds it with Object.assign(KIND, {...}).
 *
 * A page's own drawings file uses it like this:
 *   const { box, edge, frame, table, hexNode, lift, DEP, INNER, FAINT, TEAL, BAD } = window.ArchDiagrams;
 *   const domain = { kinds: [...], edgeKeys: [...], nodes: lift([...]), edges: [...], height: 700 };
 *   window.ArchDiagrams.render({ 'flow-domain': domain });
 * build.py beside this file puts React, React Flow, this kit and that file into the page.
 * Start a drawings file from example-flows.js beside this file.
 */
(function () {
  const RF = window.ReactFlow;
  const Flow = RF.ReactFlow || RF.default;
  const { Background, Controls, MarkerType, Handle, Position } = RF;
  const h = React.createElement;

  const hidden = { opacity: 0, width: 6, height: 6 };
  function BoxNode(props) {
    return h('div', null,
      h(Handle, { type: 'target', position: Position.Top, id: 't', style: hidden }),
      h(Handle, { type: 'target', position: Position.Left, id: 'l', style: hidden }),
      h(Handle, { type: 'target', position: Position.Right, id: 'r', style: hidden }),
      h(Handle, { type: 'target', position: Position.Bottom, id: 'tb', style: hidden }),
      h(Handle, { type: 'source', position: Position.Bottom, id: 'b', style: hidden }),
      h(Handle, { type: 'source', position: Position.Right, id: 'sr', style: hidden }),
      h(Handle, { type: 'source', position: Position.Left, id: 'sl', style: hidden }),
      h(Handle, { type: 'source', position: Position.Top, id: 'st', style: hidden }),
      props.data.label);
  }
  // A hexagon drawn behind the nodes it contains; it carries no edges.
  function HexNode(props) {
    const w = props.data.w, ht = props.data.h;
    const pts = [[0.22 * w, 0], [0.78 * w, 0], [w, ht / 2], [0.78 * w, ht], [0.22 * w, ht], [0, ht / 2]]
      .map((p) => p.join(',')).join(' ');
    return h('div', { style: { width: w, height: ht, position: 'relative' } },
      h('svg', { width: w, height: ht, style: { position: 'absolute', left: 0, top: 0 } },
        h('polygon', { points: pts, fill: '#faf5ff', stroke: '#7c3aed', strokeWidth: 2 })),
      h('div', { style: { position: 'absolute', bottom: 14, width: '100%', textAlign: 'center',
        fontSize: 11.5, fontWeight: 600, color: '#5b21b6' } }, props.data.title));
  }
  const NODE_TYPES = { box: BoxNode, hex: HexNode };

  const KIND = {
    business: { bg: '#ffffff', border: '#0f766e', label: 'Business step' },
    person: { bg: '#fefce8', border: '#ca8a04', label: 'A person decides' },
    core: { bg: '#f5f3ff', border: '#7c3aed', label: 'Core: the business rules' },
    port: { bg: '#eef2ff', border: '#4f46e5', label: 'Port: an interface the core owns' },
    adapter: { bg: '#f8fafc', border: '#64748b', label: 'Adapter or plumbing' },
    outside: { bg: '#ffffff', border: '#94a3b8', label: 'Outside system', dashed: true },
    app: { bg: '#faf5ff', border: '#7c3aed', label: 'The application: everything inside the hexagon' },
    usecase: { bg: '#ede9fe', border: '#6d28d9', label: 'Use case' },
    driving: { bg: '#f8fafc', border: '#0f766e', label: 'Driving adapter: starts the work' },
    driven: { bg: '#f8fafc', border: '#64748b', label: 'Driven adapter: does what the core needs' },
    event: { bg: '#ffedd5', border: '#ea580c', label: 'Domain event: something that happened' },
    command: { bg: '#dbeafe', border: '#2563eb', label: 'Command: a person asks for something' },
    policy: { bg: '#f3e8ff', border: '#9333ea', label: 'Policy: whenever X, do Y' },
    readmodel: { bg: '#dcfce7', border: '#16a34a', label: 'Read model: what a person reads to decide' },
    hotspot: { bg: '#fce7f3', border: '#db2777', label: 'Hotspot: a question or a risk' },
    context: { bg: '#ffffff', border: '#0f766e', label: 'Bounded context' },
    corecontext: { bg: '#f5f3ff', border: '#7c3aed', label: 'Bounded context in the core domain' },
  };

  function box(id, x, y, kind, title, sub, w) {
    const k = KIND[kind];
    return {
      id, type: 'box', position: { x, y },
      data: {
        label: h('div', { style: { textAlign: 'left' } },
          h('div', { style: { fontWeight: 600, fontSize: 12, lineHeight: '16px', color: '#0f172a' } }, title),
          sub ? h('div', { style: { fontSize: 10.5, color: '#64748b', marginTop: 3 } }, sub) : null),
      },
      style: {
        width: w || 190, padding: 8, borderRadius: 8, background: k.bg,
        border: `${k.dashed ? '1.5px dashed' : '1.5px solid'} ${k.border}`,
        boxShadow: '0 1px 2px rgba(15,23,42,0.06)',
      },
    };
  }

  function edge(source, target, label, o) {
    const opts = o || {};
    const colour = opts.colour || '#475569';
    return {
      id: `${source}-${target}-${opts.sh || 'b'}`, source, target, label,
      // Above the hexagon and frames (zIndex 0), below the boxes (zIndex 2): an edge between
      // two boxes inside the hexagon is otherwise hidden under its fill.
      zIndex: 1,
      type: opts.type || 'smoothstep', sourceHandle: opts.sh || 'b', targetHandle: opts.th || 't',
      markerEnd: { type: MarkerType.ArrowClosed, width: 15, height: 15, color: colour },
      style: { stroke: colour, strokeWidth: 1.3, strokeDasharray: opts.dashed ? '5 4' : undefined },
      labelStyle: { fontSize: 10.5, fill: '#334155' }, labelBgStyle: { fill: '#ffffff' },
    };
  }


  // ------------------------------------------------- kinds added for the diagram set
  Object.assign(KIND, {
    entity: { bg: '#ffffff', border: '#7c3aed', label: 'Entity: keeps its identity while its details change' },
    value: { bg: '#f5f3ff', border: '#a78bfa', label: 'Value object: defined only by its values' },
    state: { bg: '#ffffff', border: '#0f766e', label: 'State' },
    start: { bg: '#ecfeff', border: '#0e7490', label: 'Where a record enters' },
    crm: { bg: '#eff6ff', border: '#2563eb', label: 'CRM record' },
    pg: { bg: '#f0fdf4', border: '#16a34a', label: 'Database table' },
    file: { bg: '#fffbeb', border: '#d97706', label: 'Stored file' },
    cloud: { bg: '#f8fafc', border: '#475569', label: 'Cloud service' },
    saas: { bg: '#ffffff', border: '#94a3b8', label: 'Outside service', dashed: true },
    problem: { bg: '#fef2f2', border: '#dc2626', label: 'Finding: this part breaks a rule' },
    later: { bg: '#ffffff', border: '#7c3aed', label: 'Later: planned, not built', dashed: true },
  });
  const DEP = '#334155', INNER = '#6d28d9', FAINT = '#94a3b8', TEAL = '#0f766e', BAD = '#dc2626';

  // A container drawn behind the nodes it holds: a bounded context, a swimlane, a project.
  function frame(id, x, y, w, ht, title, colour, fill) {
    return {
      id, type: 'box', position: { x, y }, draggable: false, selectable: false, zIndex: 0,
      data: { label: h('div', { style: { fontSize: 12, fontWeight: 700, color: colour, textAlign: 'left' } }, title) },
      style: { width: w, height: ht, padding: 8, borderRadius: 12, background: fill,
        border: `1.5px dashed ${colour}`, boxShadow: 'none' },
    };
  }
  // An entity-relationship box: a title and one line per field.
  function table(id, x, y, kind, title, fields, w) {
    const k = KIND[kind];
    return {
      id, type: 'box', position: { x, y },
      data: { label: h('div', { style: { textAlign: 'left' } },
        h('div', { style: { fontWeight: 700, fontSize: 12, color: '#0f172a', borderBottom: `1px solid ${k.border}`, paddingBottom: 3, marginBottom: 3 } }, title),
        fields.map((f, i) => h('div', { key: i, style: { fontSize: 10.5, lineHeight: '14px', color: '#334155',
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' } }, f))) },
      style: { width: w || 200, padding: 8, borderRadius: 6, background: k.bg,
        border: `1.5px ${k.dashed ? 'dashed' : 'solid'} ${k.border}`, boxShadow: '0 1px 2px rgba(15,23,42,0.06)' },
    };
  }
  // The application's hexagon, drawn behind the nodes inside it.
  const hexNode = (w, ht, x, y, title) => ({
    id: 'hex', type: 'hex', position: { x, y }, data: { w, h: ht, title },
    draggable: false, selectable: false, zIndex: 0,
    style: { background: 'transparent', border: 'none', padding: 0 },
  });
  // Lifts every node above the frames and the hexagon.
  const lift = (nodes) => nodes.map((n) => (n.zIndex === 0 ? n : Object.assign(n, { zIndex: 2 })));

  function Legend(props) {
    const chips = props.kinds.map((k) => h('span', { key: k, className: 'flow-chip' },
      h('i', { style: { background: KIND[k].bg, borderColor: KIND[k].border, borderStyle: KIND[k].dashed ? 'dashed' : 'solid' } }), KIND[k].label));
    const lines = (props.edgeKeys || []).map((e) => h('span', { key: e.label, className: 'flow-chip' },
      h('svg', { width: 26, height: 10 }, h('line', { x1: 1, y1: 5, x2: 25, y2: 5, stroke: e.colour, strokeWidth: 1.6,
        strokeDasharray: e.dashed ? '5 4' : undefined })), e.label));
    return h('div', { className: 'flow-legend' }, chips.concat(lines));
  }

  function Diagram(props) {
    const g = props.graph;
    return h('div', null, h(Legend, { kinds: g.kinds, edgeKeys: g.edgeKeys }),
      h('div', { style: { height: g.height, border: '1px solid #e2e8f0', borderRadius: 10 } },
        h(Flow, {
          nodes: g.nodes, edges: g.edges, nodeTypes: NODE_TYPES, fitView: true,
          fitViewOptions: { padding: 0.06 }, nodesConnectable: false, minZoom: 0.3,
          proOptions: { hideAttribution: true },
        }, h(Background, { gap: 18, color: '#e2e8f0' }), h(Controls, { showInteractive: false }))));
  }


  function render(graphs) {
    for (const [id, graph] of Object.entries(graphs)) {
      const el = document.getElementById(id);
      if (el) ReactDOM.createRoot(el).render(h(Diagram, { graph }));
    }
  }

  window.ArchDiagrams = { h, KIND, box, edge, frame, table, hexNode, lift, render, DEP, INNER, FAINT, TEAL, BAD };
})();

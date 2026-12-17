/*
 * Worked example: two drawings for an invented business, a bicycle repair workshop.
 * 1. The concept model: the things the field deals in and how they connect.
 * 2. One journey: a repair from booking to collection, one lane per actor.
 * Copy it as the starting point for a page's drawings file. Keep the ids the page's divs use:
 *   <div id="flow-model" class="flow"></div>   <div id="flow-journey" class="flow"></div>
 */
(function () {
  const { box, edge, frame, lift, INNER, FAINT, TEAL } = window.ArchDiagrams;

  // ------------------------------------------------- 1. the concept model
  const model = {
    kinds: ['entity', 'value', 'policy', 'event', 'outside'],
    edgeKeys: [
      { label: 'holds or produces', colour: INNER },
      { label: 'comes from outside', colour: FAINT, dashed: true },
    ],
    nodes: lift([
      frame('bc', 200, -30, 760, 470, 'The workshop: the core of the product', '#7c3aed', 'rgba(250,245,255,0.5)'),
      box('cus', 230, 20, 'entity', 'Customer', 'name, phone, every bike they have brought in', 200),
      box('bike', 230, 160, 'entity', 'Bike', 'make, model, frame number, service history', 200),
      box('job', 500, 160, 'entity', 'Repair job', 'booked, in the stand, waiting for parts, ready, collected', 210),
      box('quote', 500, 20, 'value', 'Quote', 'labour and parts, approved or not, by whom and when', 210),
      box('part', 500, 300, 'value', 'Part used', 'part number, price, from stock or ordered', 210),
      box('rule', 750, 20, 'policy', 'Policy: work over the quote waits for approval', 'the mechanic stops and the customer is asked', 190),
      box('ev', 750, 300, 'event', 'Bike ready', 'the customer is told and the invoice is made', 190),
      box('sup', -60, 300, 'outside', 'Parts supplier', 'stock levels and delivery dates', 200),
      box('pay', 1010, 300, 'outside', 'Card payments', 'takes the money at collection', 200),
    ]),
    edges: [
      edge('cus', 'bike', 'owns', { colour: INNER }),
      edge('bike', 'job', 'has', { sh: 'sr', th: 'l', colour: INNER }),
      edge('job', 'quote', 'priced by', { sh: 'st', th: 'tb', colour: INNER }),
      edge('job', 'part', 'uses', { colour: INNER }),
      edge('quote', 'rule', null, { sh: 'sr', th: 'l', colour: INNER }),
      edge('job', 'ev', 'raises', { sh: 'sr', th: 'l', colour: INNER }),
      edge('sup', 'part', null, { sh: 'sr', th: 'l', colour: FAINT, dashed: true }),
      edge('ev', 'pay', null, { sh: 'sr', th: 'l', colour: FAINT, dashed: true }),
    ],
    height: 520,
  };

  // ------------------------------------------------- 2. one journey, one lane per actor
  const lanes = [['Customer', 0], ['Front desk', 150], ['Mechanic', 300], ['The product', 450]];
  const journey = {
    kinds: ['person', 'business', 'readmodel', 'event'],
    edgeKeys: [{ label: 'what happens next', colour: TEAL }],
    nodes: lift([
      ...lanes.map(([name, y]) => frame(`lane-${y}`, -20, y - 20, 1180, 130, name, '#94a3b8', 'rgba(248,250,252,0.6)')),
      box('j1', 20, 20, 'person', 'Books a service', 'online or by phone', 180),
      box('j2', 240, 170, 'business', 'Checks the bike in', 'notes the faults, takes photos', 180),
      box('j3', 460, 320, 'business', 'Finds a worn chain and cassette', 'over the quoted price', 190),
      box('j4', 460, 470, 'readmodel', 'Asks the customer to approve', 'the photos and the new price, by text', 200),
      box('j5', 700, 20, 'person', 'Approves from the text', null, 180),
      box('j6', 700, 320, 'business', 'Fits the parts and test rides', null, 180),
      box('j7', 920, 470, 'event', 'Bike ready', 'the customer is told; the invoice is made', 200),
      box('j8', 940, 20, 'person', 'Collects and pays', null, 180),
    ]),
    edges: [
      edge('j1', 'j2', null, { sh: 'sr', th: 'l', colour: TEAL }),
      edge('j2', 'j3', null, { sh: 'sr', th: 'l', colour: TEAL }),
      edge('j3', 'j4', null, { colour: TEAL }),
      edge('j4', 'j5', null, { sh: 'sl', th: 'l', colour: TEAL }),
      edge('j5', 'j6', null, { colour: TEAL }),
      edge('j6', 'j7', null, { sh: 'sr', th: 'l', colour: TEAL }),
      edge('j7', 'j8', null, { sh: 'st', th: 'tb', colour: TEAL }),
    ],
    height: 640,
  };

  window.ArchDiagrams.render({ 'flow-model': model, 'flow-journey': journey });
})();

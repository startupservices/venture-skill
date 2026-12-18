# Concept: the whole business, from canvas to steel thread

One document, `docs/concept/concept.md`, written from the beginning for a reader who knows nothing about it.

## Before writing

1. **Read the lead's words, `docs/domain/` and `docs/evidence/` in full.**
2. **Read a worked example in full.** `examples/README.md`, beside the skill, says which file to read. Match its depth, not its sentences, which are often too long. "How to write" in `SKILL.md` says how the prose should read.
3. **Send out the research** in parallel. One agent for each question, with a full brief, each writing a file of several thousand words in `docs/concept/research/`:
   - how the real client or business lives today, its systems, and where they fail to join up;
   - what you have already built that this can use;
   - the market: what buyers use now, what it costs, and who else sells this;
   - why now: what has changed that makes this possible and exciting.

## Write it

Follow `template.md`, beside the skill, in order. Every section is there, under its own name, in this one document.

- **Start at the beginning.** Each section rests on the one before it.
- **Write about the real work,** in the field's own words, with real figures and quotations.
- **Show how the hard cases are handled.** That is where the value is.
- **Add to the idea.** Infer the use cases the lead did not list.
- **Draw it.** React Flow for the concept model, the architecture, the journeys and the steel thread, drawn with `page/kit.js`. Start each drawings file from `page/example-flows.js`. The business model canvas, the empathy maps and the value proposition canvas are the grid canvases in `page/README.md`, never tables.
- **Build every page with `page/build.py`.** It carries the presentation standard.

## Agree the shape before the screens

Put the whole product on one page: each capability, its screens, the menu, and what the buyer stops doing. Every capability gets a place in the menu and screens that show finished work. Show it to the lead before any screen is drawn. A correction adds a line to `docs/evidence/client-list.md` and drops nothing. If the lead rejects a version, stop and redraw the shape.

## Check it against the client's list

Go through `docs/evidence/client-list.md` item by item, and rework the concept where it misses.

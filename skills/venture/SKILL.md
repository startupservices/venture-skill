---
name: venture
description: Take a startup idea to a deep business concept and a working prototype - rich data, what people know, the field, the concept from business model canvas to journeys, then every screen and a steel thread that works. `/venture run <idea>` goes end to end, several ideas run in parallel, `/venture <stage> <name>` runs one stage, `/venture status` lists them. Use when someone says "run this idea through the process", "develop this concept", "lean startup, design thinking and DDD", "new venture" or "run these ideas in parallel".
argument-hint: <run|status|data|workshop|digest|concept|prototype> [venture] [words]
---

# /venture: from an idea to a deep concept and a prototype

Four things make it work:

1. **Rich data.** Real records, documents, systems and past work.
2. **Human insight.** What the lead, the partner and the client know and want.
3. **Standard process and artefacts,** from Lean Startup, Design Thinking and Domain-Driven Design.
4. **Agents that hold all of it in context.**

The lead is the person running the venture. The partner brings the field and its records. The client is the business the product serves.

## The stages

| Order | Stage | What it does | Leaves behind |
|---|---|---|---|
| 1 | `data` | Gathers the real records and makes them usable | `data/` |
| 2 | `workshop` | Captures what the lead, the partner and the client said | `docs/workshops/`, `docs/evidence/client-list.md` |
| 3 | `digest` | Learns the field, down to how one real case is worked | `docs/domain/` |
| 4 | `concept` | Writes the whole concept, from business model canvas to steel thread | `docs/concept/concept.md` |
| 5 | `prototype` | Draws every screen on one modelled business, then makes the steel thread work | `docs/concept/mockups/`, `apps/` |

Each stage is a file in `stages/` beside this one. To run a stage, read its file in full and follow it. If the venture's folder is not set up yet, do step 1 of `run` first. Commit when the stage is done, and keep `docs/venture.md` current.

**Each stage builds on the one before.** The concept is written from the data and the field. The screens are drawn from the concept.

## `run`

1. Set up the folder: a git repo named `<name>/` in the folder this session started in. If the lead has already made the folder, keep what is in it and make it a git repo. Before the first commit, put `secure/` and `data/raw/` in `.gitignore`. Save the idea in the lead's own words, in full, at the top of `docs/evidence/client-list.md`.
2. Run the stages in order, and commit after each. When something is missing, look for it in the records, then use the best substitute and carry on.
3. Write the concept and draw the prototype in separate sessions or agents, so each starts with a clear context. Give each the full list of files to read.
4. Keep `docs/venture.md` current: what the venture is, which stages are done, and links to the concept and the prototype. A new session carries on from there.
5. Finish by telling the lead what to open.

When the lead or the client says something new, rework the concept around it, and then the screens.

## Several ideas

Start one session for each, from the folder that holds the ventures:

```bash
claude --bg --name venture-<name> --permission-mode auto "/venture run <name> <the idea, in the lead's words>"
```

A prototype costs almost nothing, so run them all. `/venture status` reads each `docs/venture.md`, and lists what each venture is, how far it has got, and the links to open.

## How to write

**The user's own writing preferences come first.** They may have set them for all their work, in their own `CLAUDE.md` or in a writing skill they have installed. Claude Code has already loaded that file into this session, so there is no need to open it. If they have a writing skill, load it before drafting. Where one of them disagrees with a rule below, theirs wins. The rules below cover whatever they leave open.

These rules apply to everything a person will read: the concept, the domain files, the research, the words on the screens, and messages to the lead.

- **One idea in each sentence.** Average under 20 words, and nothing over 30.
- **Answer first.** Open each section with its conclusion, then support it.
- **Use the plain word.** Where the field's own word matters, explain it the first time it appears.
- **One name for each thing,** the one in `docs/domain/glossary.md`.
- **Show the structure.** Parallel items are a list. Anything with the same fields for each item is a table. A sequence is a drawing.
- **Bring the fact to the reader.** Don't send them to another file to understand a sentence. A link may say where a fact came from.
- **Put a number or a real case behind each claim.**
- **Keep the history out.** Say what is true now, not what an earlier version said.

Going deep means more sections, cases and tables. It never means longer sentences. Quotations stay exactly as they were said.

When work goes to another agent, put the user's preferences and these rules in its brief. Before handing a document over, read it through and split any sentence that needs reading twice.

## Always

- **Cover the whole idea.** Never cut it down to a first version.
- **Go deep.** The value is in managing the complexity of the real work.
- **Never open `secure/`.** It holds a partner's confidential documents.
- **Nothing leaves the venture** without the lead's word.
- **Never invent a fact.** Sample data on a screen says that it is sample data.
- **Pages for people** are built with `page/build.py`, which carries the presentation standard: the page style, the canvases, and React Flow drawings. Open each one before handing it over.

# venture

A Claude Code skill that takes a startup idea to a deep business concept and a working prototype.

It runs five stages, each building on the one before:

| Stage | What it does |
|---|---|
| `data` | Gathers the real records and makes them usable |
| `workshop` | Captures what the lead, the partner and the client said |
| `digest` | Learns the field, down to how one real case is worked |
| `concept` | Writes the whole concept, from business model canvas to steel thread |
| `prototype` | Draws every screen on one modelled business, then makes the steel thread work |

## What you need

- **Claude Code**, on a paid Claude plan or with an API key. Use Opus 5.5: `claude --model claude-opus-5-5`.
- **git, Python 3 and pandoc.** On a Mac: `brew install pandoc`.
- **An internet connection when a page opens.** Pages load Tailwind, React Flow and KaTeX from public servers.

## Install

The repo is private, so you need a GitHub account that has been given access. Sign in to git with it first, for example with `gh auth login`. Then, in Claude Code:

```
/plugin marketplace add https://github.com/startupservices/venture-skill.git
/plugin install venture@venture
```

Then start a new Claude Code session.

## Use

Read [HOWTO.md](HOWTO.md) first. It explains what to gather, which inputs work and how to iterate.

Start Claude Code in the folder where your ventures should live, then:

```
/venture run <name> <the idea, in your own words>
```

It makes `<name>/` as a git repo and runs every stage. `docs/venture.md` in that folder says what is done and what to open.

- `/venture <stage> <name>` runs one stage again, for example after a workshop.
- `/venture status` lists every venture in the folder and how far each has got.

## How long a run takes

A full run is long. The worked example in `skills/venture/examples/` took 3 hours 38 minutes and about $188 at API prices. It wrote a 33,000-word concept, 64,000 words on the field and 80 screens. On a subscription plan, a run that size can reach the plan's usage limit. The session can carry on later from `docs/venture.md`.

To spread it out, run one stage at a time: `/venture data <name>`, then `workshop`, and so on.

## Several ideas

To run several ideas at once, start one background session for each:

```bash
claude --bg --name venture-<name> --permission-mode auto "/venture run <name> <the idea>"
```

## A partner's own documents

Put confidential documents in `<name>/secure/`. The skill tells agents never to open that folder, and git ignores it. It does not disguise documents for you. Decide what agents may work from, remove what they should not see, and put the result in `<name>/data/raw/`.

## Feedback

Please open an issue: https://github.com/startupservices/venture-skill/issues. Leave out client names and confidential details.

# venture

A Claude Code skill that takes a startup idea to a deep business concept and a working prototype.

It runs five stages, each building on the one before:

| Stage | What it does |
|---|---|
| `data` | Gathers the real records and makes them safe to use |
| `workshop` | Captures what the lead, the partner and the client said |
| `digest` | Learns the field, down to how one real case is worked |
| `concept` | Writes the whole concept, from business model canvas to steel thread |
| `prototype` | Draws every screen on one modelled business, then makes the steel thread work |

## What you need

- **Claude Code**, on a paid Claude plan or with an API key.
- **git, Python 3 and pandoc.** On a Mac: `brew install pandoc`.
- **An internet connection when a page opens.** Pages load Tailwind, React Flow and KaTeX from public servers.

## Install

In Claude Code:

```
/plugin marketplace add git@bitbucket.org:startupservices/venture-skill.git
/plugin install venture@venture
```

Then start a new Claude Code session.

## Use

Start Claude Code in the folder where your ventures should live, then:

```
/venture run <name> <the idea, in your own words>
```

It makes `<name>/` as a git repo and runs every stage. `docs/venture.md` in that folder says what is done and what to open.

- `/venture <stage> <name>` runs one stage again, for example after a workshop.
- `/venture status` lists every venture in the folder and how far each has got.

To run several ideas at once, start one background session for each:

```bash
claude --bg --name venture-<name> --permission-mode auto "/venture run <name> <the idea>"
```

## A partner's own documents

Put them in `<name>/secure/`. Agents never open that folder. Make a key file outside the repo that maps each real name to a placeholder, then make the safe copy:

```bash
python3 -I <skill>/tools/safe_copy.py apply <name>/secure --out <name>/data/safe --key ~/keys/<name>.json --scale
python3 -I <skill>/tools/safe_copy.py check <name>/data --key ~/keys/<name>.json
```

The top of `safe_copy.py` shows the key's format.

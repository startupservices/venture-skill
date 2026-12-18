# How to get a good result from the venture skill

The skill turns what you know, and the records you bring, into a deep concept and a prototype. It is only as good as those two things. Put your effort into the inputs and the corrections. Claude does the rest.

In short:

1. Use Opus 5.5.
2. Gather real records, and people's own words, before you start.
3. For your first venture, run one stage at a time and correct each one.
4. Expect to reject versions. Say what is wrong, with a real case, and run the stage again.

## How to think about it

**You are the one who knows.** Claude can research a field in depth. It cannot know how your client really works, what annoys them, or what you have seen go wrong. That has to come from you.

**Think of one real case.** Pick something that happens every week, such as an order, a claim or a month-end. Know it from its first event to its last, including the time it went wrong. That case will shape the domain model, the journeys and the working part of the prototype.

**Start from people, not features.** "It needs a dashboard and reports" gives you a dashboard and reports. "Every Friday she rebuilds the same spreadsheet because the bank file is wrong" gives you a product.

**Give it the whole idea.** The skill never cuts an idea down to a first version, so you don't need to either. Include the parts you think are too hard.

**Treat the first version as something to argue with.** It is there so that you, and the people who do the work, can point at it and say what is wrong.

## What to assemble

You do not need all of this. The first three matter most.

| What | Good examples | What it gives you |
|---|---|---|
| People's own words | Call transcripts, interview notes, emails, chat exports | What hurts, in language the client recognises |
| The records of one real case | The order, the messages about it, the invoice, the correction | A model that matches the real work |
| A few months of real data | Exports of orders, jobs, payments or bookings | Real volumes, patterns and exceptions |
| What they use today | Screenshots, spreadsheets, forms, checklists | Where the work falls between systems |
| The rules | Contracts, policies, price lists, laws that apply | The hard cases, handled correctly |
| Past work | Earlier reports, proposals, code, notes | A head start that nobody else has |

**If you have no records yet,** the skill will work from public sources. The worked example in this repo was made that way. Its own notes put interviews with real users first on the list of gaps to close.

### Inputs that work

- **Raw beats tidy.** A full transcript is better than your summary of it. The messy export is better than the cleaned chart.
- **Exact words, with who said them and when.**
- **Specific beats general.** "Order 103 was baked for the wrong day" is worth more than "orders sometimes go wrong".
- **Text, CSV, PDF and images** can be read directly. Export spreadsheets to CSV. Have audio and video transcribed first.

### Inputs that don't help much

- A one-line idea with nothing behind it.
- A list of features, or of competitor features to copy.
- Opinions about the market with no source.

### Where to put them

Make the venture's folder before you start, and put the files in it:

```
<name>/data/raw/     what Claude may read
<name>/secure/       confidential documents, which agents are told never to open
```

Remove anything from `data/raw/` that you are not free to share with Claude. The skill does not disguise documents for you.

## Use Opus 5.5

Start Claude Code with it:

```bash
claude --model claude-opus-5-5
```

In a session that is already open, type `/model` and pick it. The work depends on holding a lot of material in mind and writing at length. The worked example was made on Opus 5.5. We have not tested the skill on other models.

## Your first run, stage by stage

`/venture run` does everything in one go. It suits an idea you want to see quickly. For a venture you care about, go one stage at a time, because an early mistake is carried into everything after it.

| Step | Type | Then check |
|---|---|---|
| 1 | `/venture data <name> <the idea, in your own words>` | `data/MAP.md`: did it find and understand your records? |
| 2 | `/venture workshop <name>` | `docs/evidence/client-list.md`: is everything people asked for on the list, in their words? |
| 3 | `/venture digest <name>` | `docs/domain/one-case.md`: would someone who does this work agree with every step? |
| 4 | `/venture concept <name>` | The one page of capabilities, screens and menu. Is anything missing? Correct it before any screen is drawn |
| 5 | `/venture prototype <name>` | Walk each journey as the person who would use it |

In the worked example, the first four stages took about 1 hour 15 minutes. The prototype took more than 2 hours. That is why step 4 is the best place to stop and think.

## How to iterate

**Say what is wrong in plain words, and give the real case.** You do not need to know the fix.

- Weak: "Make the orders screen better."
- Strong: "The café changes its order at nine at night, when the dough is already mixed. This screen lets them. It should refuse, and say why."

**Go back to the earliest stage that is wrong.** Fixing a screen does not help if the concept behind it is wrong.

| What you see | Go back to |
|---|---|
| The facts or figures are wrong | `data` |
| It misses what people asked for | `workshop`, with their words |
| An expert would say "that's not how it works" | `digest`, with the case that proves it |
| The product is too small, or solves the wrong problem | `concept` |
| The idea is right but the screens are hard to use | `prototype` |

Then run the later stages again, so the correction reaches them:

```
/venture workshop <name> The baker said: "Never let anyone change an order after the dough is mixed."
/venture concept <name>
/venture prototype <name>
```

**Add, and don't replace.** A correction goes on the client's list beside everything already there. If something you asked for earlier has disappeared, say so.

**Ask for more depth.** When a part feels thin, name it: "Go deeper on what happens when a payment fails." You can also ask "what did you leave out?"

**Put it in front of someone who does the work.** Watch them use it and say little. Save what they say word for word, and feed it back through `workshop`. One real conversation is usually worth more than another run on the same material.

**Start a new session when you like.** `docs/venture.md` says where things stand, and each stage is saved in git, so you can always go back.

## Make it write your way

The skill has a short set of writing rules: short sentences, plain words, the answer first. Your own preferences override them.

Put your preferences in `~/.claude/CLAUDE.md`, the file Claude Code reads in every session. For example:

```
Write in British English. Address the reader as "you". Keep paragraphs to three sentences.
```

## Tell us how it went

Please open an issue: https://github.com/startupservices/venture-skill/issues

Useful things to include:

- What you were trying to do, and which stage you ran.
- What you gave it, described in general terms.
- What came out, and what you expected instead.
- What you had to correct more than once.
- Anything in this guide that was wrong or unclear.

Reports of what worked are as useful as reports of what didn't. Everyone with access to this repo can read its issues, so leave out client names and confidential details.

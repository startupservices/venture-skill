# Venture pages: one builder, one look

Every venture page for people is built by `build.py` beside this file. Every page gets three things:

- **The page shell.** A white card for each section, under a dark header, styled with Tailwind.
- **The page styles.** `style.css` widens the page to 1360px, styles quotes and headings, and draws the three canvases.
- **React Flow drawings.** `kit.js` draws them.

## Building a page

```bash
PAGE="<this skill's folder>/page/build.py"
python3 "$PAGE" docs/concept/concept.md --title "<Venture>: the concept" --meta "Internal · <date>" --flows docs/concept/concept-flows.js
python3 "$PAGE" docs/domain/glossary.md --title "The words of this field" --meta "Internal · <date>"
```

Keep a `docs/build.sh` in the venture that calls it once for each page. `--flows` is needed only on a page with drawings. The builder also turns each link to a `.md` page into a link to its `.html`. It needs Python 3 and pandoc.

## Drawings

Each drawing is a `<div id="flow-..." class="flow"></div>` in the markdown. The page's drawings file builds each graph with the kit and renders it by that id. Start the drawings file from `example-flows.js` beside this file.

## Canvases

The canvases are HTML grids, not drawings. They span the page and read at 13px, with no zoom or pan. Write each block as a list, so every item stands on its own line. Leave a blank line after each `<div class="cell ...">`, so the markdown inside it renders.

### The business model canvas

<div class="canvas bmc">
<div class="cell kp">

#### Key partners

- Who helps us deliver

</div>
<div class="cell ka">

#### Key activities

- What we must do well

</div>
<div class="cell kr">

#### Key resources

- What we must own

</div>
<div class="cell vp">

#### Value propositions

- **For one segment:** what they get

</div>
<div class="cell cr">

#### Customer relationships

- How we stay with them

</div>
<div class="cell ch">

#### Channels

- How we reach them

</div>
<div class="cell cs">

#### Customer segments

1. **The main customer.** Who they are

</div>
<div class="cell co">

#### Cost structure

- What it costs to run

</div>
<div class="cell rs">

#### Revenue streams

- What they pay for

</div>
</div>

### An empathy map

The person sits in the middle. Pains and gains are optional.

<div class="canvas empathy">
<div class="cell says">

#### Says

- "Their own words"

</div>
<div class="cell who">

The person

</div>
<div class="cell thinks">

#### Thinks

- What they worry about

</div>
<div class="cell does">

#### Does

- What they do today

</div>
<div class="cell feels">

#### Feels

- How it feels

</div>
<div class="cell pains">

#### Pains

- What gets in the way

</div>
<div class="cell gains">

#### Gains

- What they want

</div>
</div>

### The value proposition canvas

The value map is on the left and the customer profile on the right. Where each reliever answers one pain, number both lists, so reliever 3 answers pain 3.

<div class="canvas vpc">
<div class="cell side offer">

#### What we offer

- Products and services

#### How it relieves pains

1. What relieves the first pain

#### How it creates gains

1. What creates the first gain

</div>
<div class="cell side">

#### What the customer does

- Their jobs

#### Pains

1. The first pain

#### Gains

1. The first gain

</div>
</div>

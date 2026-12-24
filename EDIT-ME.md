# What to change, and where

> **Where the files live.** Every path in this document — `index.html`,
> `css/style.css`, `assets/resume.pdf` and the rest — is relative to the
> **`public/`** folder. That folder is the website; the repository root holds
> only these notes and `scripts/`, and is never published. See DEPLOY.md.

Everything you'd normally edit is in **`index.html`**. Open it in any text
editor (TextEdit works; VS Code is nicer), change the words between the tags,
leave the tags alone, save, refresh.

## The five pages

| File | What's on it |
|---|---|
| `index.html` | Home: your photo, name, one-line intro, availability, location and contact links on the left; About then Education on the right |
| `projects.html` | The list — one `<li>` per project: name, year, one line, tags |
| `project-1.html` … `-4.html` | One page per project, opened by clicking its row |
| `experience.html` | One `<li>` per role: dates, title, place, bullets |
| `skills.html` | Four rows — change the labels on the left to whatever fits you |
| `cv.html` | The whole CV in text: Education, Experience, Projects, Skills, Awards |

Your contact details live only on the home page, under your name: five rows
in `.contact` — **Champaign, Illinois** (plain text, no link), **Email**,
**LinkedIn**, **View résumé** (goes to `cv.html`, the CV as a web page) and
**Download PDF** (goes to `assets/resume.pdf`). LinkedIn is the only one that
leaves the site; it opens in the same tab, like every other link here.

Each row is its own little two-column grid — a fixed `1.125rem` icon track,
then the text — so the icons line up on a shared centre and every label
starts on the same x without the rows knowing about each other. To add a row,
copy an `<li>`, swap the inline `<svg>` and the label; nothing else needs
touching. Keep `aria-hidden="true"` on the icons: they repeat what the label
already says, and a screen reader should hear it once.

One thing to leave alone: `justify-self: start` on the label. Grid items fill
their track by default, and the `.ul` underline is a background sized to the
box — without it, each link drew its rule clear across the column.

The line above the links, `.avail`, is the one thing in the intro with a shelf
life — it says which internship you are after. Delete the whole `<p>` when it
stops being true.

If your education ever needs more than one line — a second
degree, awards, coursework — copy `skills.html` to `education.html`, give it
the Experience markup, and add it back to the nav.

### The About section

About is four groups, in this order: who you are, an **Interests** label with
four items under it, what you enjoy plus the link out to Projects, and finally
what you're looking for. Two spacing steps carry the structure and nothing
else does — `--ab-gap` between groups, `--ab-tight` inside one, both set on
`.intro-about`. Change those two and every gap in the section moves together.

The last group, `.ab-opps`, is a step smaller and in `--ink-80`: it is the
part that dates fastest, so it reads last. `--ink-80` exists for exactly this
— below full ink but above `--ink-60`, which at 15px was quieting the text
twice over. It measures 11.7:1 in dark and 10.7:1 in light.

The four interests are a two-column grid. Nothing separates them but the
alignment — no middot, rule or border — which only works because both rows
share a column start, so keep them on a grid rather than a wrapping flex
list. Source order is row-major, so the across-then-down reading on a wide
screen matches reading down the single column below 340px.

The footer is just the colophon, under a single rule — the `border-top` on
`footer` itself. Don't give `.fine` one as well; it used to have one, and two
hairlines a couple of centimetres apart read as a mistake.

Clicking a project row opens its own page. Each project page has a back link,
a facts table, a picture, and three short sections to fill in: **What it does**,
**How it works**, **What I'd change**.

### The CV page and the section pages overlap — on purpose

`cv.html` repeats what's on Projects, Experience and Skills. That's what a CV
is: the complete version in one place, for someone who wants to read it
straight through or print it. The section pages are for browsing.

The cost is that an edit in one place needs making in the other. If keeping
them in step becomes a chore, pick one as the real version and cut the other
down to a pointer.

The CV page prints cleanly — the nav, the background and the
"there's also a PDF" line are all dropped, and headings won't be orphaned at
the foot of a page. Worth checking with your browser's print preview before
you rely on the PDF.

### The shared header and footer

Every page carries its own copy of the `<head>`, the top bar and the footer.
There's no build step here, so nothing generates them — **if you change a nav
link, your name, or the footer line, you have to change it in all eight files.**

There's a comment above the header in each file reminding you. If this starts
to annoy you, that's the point at which a static site generator earns its
keep; until then, copying is less trouble than a build tool.

The `aria-current="page"` on one nav link is what underlines the page you're
on. If you add a page, give its link that attribute in its own file and leave
it off in the other four.

## Writing it

The headings are deliberately plain — **About**, **Projects**, **Skills**.
Don't turn them into slogans; the sections say what they are and the content
does the talking.

Same for the sentence under your name. One or two lines: what you're studying,
where, and what you want next.

## Common edits

**Add a project.** Two steps, because a project is now a row *and* a page:

1. Copy one of the `project-N.html` files to a new name — `pathfinder.html`,
   say. Rename it to whatever you'd like in the URL; the file name is what
   people see in the address bar, so `wheel-encoder.html` reads better than
   `project-4.html`. Change its `<h1>`, the facts table and the three sections.
2. In `projects.html`, copy a whole `<li>…</li>` and point its `href` at the
   file you just made.

If you rename an existing project page, update its `href` in `projects.html`
too, or the row will lead to a missing page.

**Remove a project.** Delete its `<li>` from `projects.html` and delete its
`project-N.html` file. Leaving the file behind is harmless but it stays
reachable by anyone who has the URL.

**A project picture.** Save it into `assets/`, then on the project page replace
the contents of `<div class="shot-slot">`:

```html
<div class="shot-slot"><img src="assets/pathfinder.png" alt="Pathfinder running"></div>
```

Keep the `<div>` — it's the frame, and it holds a 16:10 shape so the page
doesn't jump around while the image loads. The image is cropped to fill it.

**Add a role.** Copy an `<li>` from `class="roles"`. One or two bullets each —
three starts to look like padding. Experience and Education use the same
markup, so you can copy between them.

**Add a skills row.** Copy one `<div>` from `class="skills"`. The left side is
the label, the right is a plain comma-separated list.

**Drop a section.** Delete the whole `<section>` and its link in the `<nav>`.

## The top bar

Your name, a **Home** link, the section links, **CV** and the light/dark
toggle sit on one row down to 480px wide. Below that the nav drops to a row of
its own under the name, and the toggle stays up beside the name. The page
you're on is underlined in clay.

There are two ways back to the start page on purpose: your name on the left,
and the Home link in the nav. The name is the convention; the Home link is the
one people actually look for. Home is first in the nav so it reads first on a
phone.

Only one element carries `aria-current="page"` — the Home nav link on the home
page. The name is a plain link, so a screen reader doesn't announce the current
page twice.

All five links can't share a row with the name and the toggle below about
465px — measured, not guessed — so at 480px the nav moves to a row of its own
and all five stay visible, down to 320px and narrower. `flex-basis: 100%` is
what forces the break; `order: 3` keeps the toggle on the first row instead of
pushing it down to a third.

`overflow-x: auto` stays on the nav as a fallback for anything narrower still,
and with it a soft fade at the right edge. That fade is switched on by a line in
`js/main.js` that measures whether the nav actually overflows — tying it to a
screen width instead would fade the last link on screens where everything
already fits. Since the break landed, the fallback only applies to very narrow
screens, so you'll rarely see the fade.

To add a page: copy one of the section files, change its `<h1 class="page-title">`
and its content, then add a link to it in the nav of every page — and give that
link `aria-current="page"` **only** in the new file.

## Your photo

It's a circular frame at the top of the left column. Save your picture as
`assets/portrait.jpg`, then find `<div class="avatar-slot">` and replace its
contents:

```html
<div class="avatar-slot"><img src="assets/portrait.jpg" alt="Alex Zhong"></div>
```

Keep the `<div>` — it's the circle. The image is cropped to fill it with
`object-fit: cover`, so a square-ish photo works best; anything very wide or
very tall will be trimmed at the sides.

To change the size, edit `width` on `.avatar-slot` in `css/style.css` — in two
places: the base rule (132–170px, for the two-column layout) and the one inside
`@media (max-width: 860px)` (120–160px, where the column is the whole page and
the portrait reads off its width). It stays a circle on its own, since the
height follows from `aspect-ratio: 1`.

`object-position` on `.avatar-slot img` is set a little above centre so a face
keeps some room over the hair; nudge it to suit your own photo.

There are two rings: a 1px copper at 50% on `.avatar-slot` itself, hard against
the photo, and a fainter 25% one 5px outside it drawn by `.avatar::after`. The
outer one has to hang off the figure, not the slot — the slot clips its children
to the circle and would cut its own pseudo-element away. That is also why
`.avatar` carries `width: max-content`: a `<figure>` is a block, so without it
the ring would measure itself against the whole column. Change the gap with the
`inset` on `.avatar::after` (`-6px` gives 5px of clearance).

## Your résumé

Save it as `assets/resume.pdf`. Two links already point there — one in the
intro, one at the top of `cv.html`.

## Colours and type

There are two schemes and a toggle in the top bar. **Dark is the default** —
the page opens dark even if the visitor's system is set to light, and the
choice is remembered once they switch. To default to light instead, swap
`"light" : "dark"` in the small script at the top of `index.html`.

That script sets the scheme before the page paints, which is why there's no
white flash for someone who last chose dark. The toggle's two labels are both
in the HTML with CSS hiding one, so the wrong word can't flash either.

### The type scale

Everything is a `clamp()`, so there are no breakpoints to maintain — each size
reads its own floor and ceiling off the viewport:

| | phone | wide |
|---|---|---|
| body (`body`) | 18px | 20px, at 1.6 line height |
| your name (`.intro h1`) | 40px | 64px |
| section headings (`h2`) | 25px | 30px |
| page titles (`.page-title`) | 30px | 46px |
| subheads inside the CV and project pages | 22px | 26px |
| labels, dates, tags (`--mono`) | 13px | 13px, fixed |

Two of these are tied to things that are easy to forget. The name stops at
64px rather than climbing with the viewport because `--wrap` caps the page at
`72rem`: past about 1152px the column stops widening, so a size that kept
growing would break "Alex Zhong" over two lines on a wide screen but not on a
laptop. And the CV's own headings sit *below* the 30–36px section size on
purpose — a CV is a dense document, and its headings are internal structure,
not page titles. If you raise the body size, raise those two with it, or the
step from text to heading disappears.

There is one accent, the copper, in both schemes:

- **`--clay`** owns the left-hand label column (dates, skill and project-fact
  labels), the rule under every heading, the `–` list markers, the project
  years and tags, and the availability line on the home page.
- **`--accent`** owns anything you can act on — hover and keyboard focus —
  and it is now `var(--clay)`. It used to be a pale blue, a third colour on a
  page that needed two.

So what tells a link from a clay label is not colour. A link at rest is
ordinary ink text with `.ul` on it, which draws a real underline at a third
of the text's own strength — `text-decoration-color: color-mix(in srgb,
currentColor 32%, transparent)`, so it follows the text wherever that goes.
Hovering takes the text and the rule together to the copper: the link gets
*stronger*, where the old treatment wiped its underline away instead.

Keyboard focus is 2px of copper held 3px off the text. Don't drop the
`outline-offset`; without it the ring sits on the words and reads as part of
them.

Light uses a darker clay (`#8B4A24`) than dark mode does. That isn't a whim —
in light mode the labels can land on one of the background folds, and the
lighter terracotta failed WCAG AA there.

### The background

**Light — folded silk.** Mirrored pairs of soft diagonal bands read as creases
in cloth, with a white wash on top that keeps the middle clear so the folds
gather toward the edges. Each band is a `linear-gradient` with transparent
ends; the mirrored angles (`38deg` / `-38deg`) are what make them converge.

To make the folds more pronounced, raise the alphas on those bands — but see
the warning below first. To soften them, shrink the wash's radius so it clears
a wider area.

**Dark — a night sky.** A cool white bloom overhead, one quiet blue glow upper
right, a neutral lift lower left, over near-black. The stars are two SVG tiles,
`--stars-far` (120 small faint ones, 900×700) and `--stars-near` (34 larger,
1300×1000). Two tile sizes means their repeats fall out of step, so the pattern
never resolves into a grid.

The stars sit *below* the glows in the layer order, which is why they fade
beneath the bright bloom — the same thing real starlight does near a light
source.

Both backdrops live on a fixed layer (`body::before`) rather than on the body's
own background. iOS Safari ignores `background-attachment: fixed`, and the
glows would end up positioned against the whole document instead of the
viewport, throwing them off-screen.

The footer is translucent in both schemes, so the folds and the starfield carry
on through it instead of stopping at the seam.

The film grain is the one piece that isn't decoration: large smooth gradients
band into visible stripes on wide displays, and noise breaks the bands up. It
multiplies in light and screens in dark.

### The sky drifts

The two tiles are the baseline and the fallback. When `js/main.js` runs and
motion is allowed, it adds `.js-sky`, which blanks both tiles and hands the
sky to `<canvas class="sky">`, where a star can carry its own speed, twinkle
phase and trail instead of being frozen into a repeating image. If the script
never runs — reduced motion, no canvas, this file missing — the tiles stay and
the sky is simply still. That is the whole reduced-motion story: static stars,
no drift, no twinkle, no trails.

The handover happens at the *end* of the first drawn frame, so a failure
leaves the static sky rather than no sky at all.

What it does, all of it deliberately under the threshold of notice:

- **Drift.** Every star travels the same heading, a little left and a little
  down, at 0.18–0.46 CSS px/s — nearer (larger, brighter) stars faster. Measured
  across a minute it comes out around 0.36 px/s. Nothing else on the page moves:
  no parallax, nothing tied to scroll.
- **Trails.** About one star in sixteen. The tail starts just inside the star's
  own edge — measured from the centre, most of its length hides under the disc
  and only a stub shows — and steps out in four fading pieces, so the star is
  always at the leading tip. Length follows speed, so slower stars trail shorter.
  A trail is only offered to a star of at least 0.32 alpha; hung off a dim one it
  lands under the perceptual floor and is wasted work.
- **Twinkle.** About one star in ten breathes between 55% and 100% of its own
  brightness over 6–12s, each with a random starting phase. Never a blink, never
  all the way out. The other nine hold steady.
- **Quiet zone.** The canvas is masked with a centre-column fade, so the stars
  step back behind the reading column and stay open in the margins. It is a
  gradient, not a box, so there is no rectangle to notice. Its stops sit just
  outside `--wrap`'s half-width, so widen one and you should widen the other.
  Below `72rem` there are no margins left to protect, so the fade lifts to an
  even hush instead.

To make it quieter, lower the `0.55` trail alpha in `skyDraw` or `twinkleShare`
in the `SKY` block, in that order. Raising `fast` to make the trails more
obvious is the wrong lever — it speeds up the whole sky to show off 3px of tail.

The loop idles completely in light mode and while the tab is hidden, and the
first frame after a resume integrates a zero delta, so nothing lurches forward
to catch up. Density is per megapixel — 190 normally, 120 under 700px — so a
phone draws proportionally fewer.

### The circuit traces (removed)

The page used to carry a fixed layer of circuit artwork — two edge tiles
repeating down the left and right margins and a chip behind the content — on
`body::after`. It was removed on 2026-12-24, and `--wrap` went from `64rem` to
`72rem` with it: the column had been kept narrow to leave the traces room in
the margins, and that width is now the page's.

`assets/circuit-*.svg` and `scripts/generate_circuits.py` are still in the
repository but nothing references them. Delete both if you are sure.

### If you change the colours

Everything here was measured, in both schemes, against the plain background
**and** against the background's worst point — the brightest part of the dark
glow, and the darkest fold overlap in light. All of it passes WCAG AA.

Two things will quietly break that:

- **Darkening the light-mode folds.** Where three bands overlap they compound.
  At the original values the fold reached `rgb(183,192,206)` and the clay
  labels fell to 3.03:1, well under the 4.5 minimum.
- **Lightening `--glow-white`** in dark mode. That's where contrast is
  tightest there.

Two typefaces, loaded in the `<link>` at the top of every page: **Fraunces**
for everything read as language — headings and body copy both — and **Courier
Prime** for dates, labels and tags. Keep it to two. Fraunces is a variable
font, so the headings separate from the body on optical size and weight rather
than on a third family.

The body sets `font-variation-settings: "opsz" 14, "SOFT" 50, "WONK" 0`.
`"wght"` is left out on purpose: `font-variation-settings` beats `font-weight`,
so pinning a weight there would flatten every `<strong>` on the page. Each
heading sets its own `opsz`, so none of them inherit the body's.

## One thing about caching

The stylesheet is linked as `css/style.css?v=36`. If you redeploy and your
changes don't appear, bump that number (`?v=37`) in **every** page for both the
CSS and the `js/main.js` line. That forces browsers to fetch the new file.


## What came from the résumé, and what did not

On 24 December 2026 the project, experience, skills and CV pages were filled in
from `Alex Zhong Resume 27Sp.pdf`. Everything there is taken from that document
word for word in substance — the numbers (2.43 CoreMark/MHz, 0.77–0.92 IPC, 48
ISA tests, 42 FSM states, 3.94 GPA) are the résumé’s, not invented.

Three things in it are **still placeholders**, and they are marked as such on
the page rather than quietly filled with something plausible:

- **Repository links.** Every project page’s `Code` row says “Repository link —
  add when it’s public”. The résumé links to a GitHub profile, but the URL is
  not recoverable from the PDF’s text, so nothing was guessed.
- **“What I’d change”** on each project page. A résumé never says what you
  regret about a build, and that section is the one readers trust most — it is
  not worth filling with invention.
- **Awards & activities** in `cv.html`. The résumé has no such section. There is
  an HTML comment above it saying to fill it in or delete the heading outright.

Two things on the résumé were deliberately **left off the site**:

- **The phone number**, as page text. A résumé you hand to a named recruiter
  and a page any crawler can read are different audiences. Note that it is
  still *in* `assets/resume.pdf`, which anyone can download — so the number is
  public either way once the site is deployed. If that is not what you want,
  export a version of the résumé without it and overwrite that file.
- **“Languages spoken: English, Mandarin”**, which used to be a row on the
  skills page. It is not on the résumé, so it was not carried over as fact.

One date **disagrees** between the two and the site was not changed: the
résumé reads “Expected May 2028”, while `index.html` and `cv.html` read
“May 2025 — Dec 2028”, which is what you asked for earlier. Pick one and make
both files match.

`assets/resume.pdf` is a copy of `Alex Zhong Resume 27Sp.pdf`, added the same
day. To refresh it, overwrite that file — both links point at the path, not at
a version. The home page’s link carries `download="Alex-Zhong-Resume.pdf"`, so
it saves under a sensible name rather than opening in a tab; the CV page’s link
deliberately has no `download`, because the sentence around it offers the PDF
to people who want to **print** it, and a browser’s PDF viewer is where they
would do that.

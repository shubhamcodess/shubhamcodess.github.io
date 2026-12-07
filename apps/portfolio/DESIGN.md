# Design directives

How this site looks, moves and reads. Every rule here is live in the code. Change the rule and the code in the same piece of work.

The prototype in `site-try` is the visual reference only. This app is the production build, and where the two differ, this file wins.

## The idea

A developer's portfolio that reads like a well-kept workspace: black frame, rounded panels, quiet type, one moving light behind the name, and the work filed in folders. Subtle wins every tie.

## Principles

1. **Words first.** The name, role and builds are always the sharpest thing on screen. Decoration sits behind them and dimmer than them.
2. **One signature per screen.** The hero has the light. The work has the folder. Nothing else competes.
3. **Everything is true.** Summaries and numbers come from each project's README and its own benchmarks. Never round up. Private work gets no link.
4. **Nothing provisional ships.** No sample copy, stock imagery or placeholder sections. A part appears when its content is real.
5. **Tokens, not literals.** Components hold no raw color, size or duration. See `src/styles/tokens.css`.
6. **Config, not edits.** Copy, order, featured builds, light tuning and feature flags live in `src/config/site.ts`.
7. **Works without the extras.** No WebGL, reduced motion, touch, keyboard and 320px wide are all first-class.

## The frame

- A black backplate (`--backplate`) with rounded panels inset 10px (`--frame-inset`). Panels stack with the same 10px gap.
- Panel radius is `--frame-radius`: 24px on phones, up to 40px on wide screens. The prototype's fixed 48px ate too much of a phone screen.
- One content measure for every section: `.container`, 1240px wide with a `--page-gutter` edge. Headers, headings and grids share the same page edge.
- The hero and footer are **night** surfaces: dark in both themes. Every other panel follows the theme.
- Scrolling is native. The scrollbar is thin and takes the frame's colors.

## Color

Two palettes, chosen by `theme.palette` in the config. Each has a light and a dark theme. Switching the one value changes every page; nothing else needs touching.

**Signature (default).** The hero light has two colours, a deep blue and a warm amber, and each becomes a theme: midnight for dark, warm paper for light. Midnight is blue held close to black: a tint, not a colour. The frame is ink blue in both, so the site never sits on pure black or pure white.

| Role | Light: warm paper | Dark: midnight |
|---|---|---|
| `--backplate` (frame) | `#05070c` | `#05070c` |
| `--surface` (panel) | `#f3ede1` | `#0a0d14` |
| `--surface-raised` (sheets, cards) | `#fbf8f1` | `#11151e` |
| `--surface-sunken` (plates, wells) | `#e8dfce` | `#06080c` |
| `--ink` | `#1c1915` | `#e8ebf2` |
| `--ink-muted` | `#645b4e` | `#939aa9` |
| `--line` | `#dccfb9` | `#1e2331` |
| `--accent` (focus ring, a text link's dot sweep) | `#1e40af` | `#8fb4ff` |
| `--accent-warm` (the one call to act, e.g. I'd like to endorse) | `#a4480b` | `#f2a24e` |

- Night surfaces (hero, project title, contact) are `#030409`: almost black, with the frame's blue in it. The light shader paints on that same colour.
- Every themed panel has a soft wash of light from its top edge (`--panel-wash`): cream on paper, blue on midnight.
- Card shadows carry the theme's tint, warm on paper and blue-black on midnight.

**Plain.** The first palette: pure black frame, neutral grey-green panels (`#f5f6f2` light, `#161716` dark), no wash. Kept whole, as the fallback.

Rules for both:

- The only strong colour on the site is the light: blue with about one warm lane in five, in the hero and the scroll light at the frame's edge. Nothing else is blue.
- **Markers are ink.** Timelines, list dashes, years, icons and the current-link dot are drawn in the page's own ink (`--marker`, `--marker-strong`, `--marker-lane`), like a printed line. Bright blue timelines and glowing nodes were tried and removed: they read as generated.
- The accent is for focus rings and a text link's dot sweep. The warm accent, the hero light's amber, is kept for the single thing that asks the visitor to act. Don't use either for fills or decoration.
- Light is the default theme. The choice is saved, and restored before first paint.
- A new palette is one more `:root[data-palette='…']` block in `tokens.css` and one more name in `PaletteName`. It may only re-point semantic tokens.

## Type

- **Geist** for everything read. **Geist Mono** for labels, counts, stacks and facts: the developer's voice, used small.
- Weights: 400 for text, 500 for headings. No bold, no italics, no synthetic styles.
- Scale: `--text-xs` 12, `--text-sm` 14, `--text-md` 16, `--text-lg` 18, `--text-xl` 22, `--text-2xl` fluid 28 to 44.
- Large type tightens: -0.035em on the hero name, -0.02em on section titles. Mono labels are uppercase with 0.04em tracking.
- Headings balance their lines, paragraphs avoid orphans.
- A small mono label above a title always has `--space-3` between them, so they read as a pair.

## Logo

- **The SP mark:** an angular S and P interlocked, on a rounded tile. The tile has no fill of its own, so it is the panel it sits on, wash and grain included. A second tile behind it, offset down and right, is its shadow: the surface's own hue, a step darker on light and a step lighter on dark. The letters are ink.
- 42px in the header (`--logo-mark-size`), the letters at 82% of the tile.
- **Hover (and keyboard focus):** the tile skews back (skew -10°, 4°, scaled to 96%) while the letters come up off it (up and left, 6% larger), leaving their shadow on the tile in the step colour, over 340ms. Pointer devices only; reduced motion keeps the pose without the movement.
- **Browser icon:** `public/favicon.svg`, the same mark on a solid tile in the light paper colour, or the dark surface when the browser is dark. The letters are a little larger there, so they hold at 16px.
- The badge still sets SP in type.

## About

`/about/` ("About" in the dock and footer; route id `me` in the code): who the owner is, as a hard-bound book, *Beyond Stack*. On (`features.mePage`). It replaced the photo gallery (prototype 35); `/gallery/` now forwards to `/about/#off-the-clock`, and every gallery photo lives on in the book. Built straight to production, no prototype, at the owner's request.

- **Reached from** the dock, the footer index and "About me →" under the contact profiles. On phones its header holds only Contact; every other page is in the dock.
- **The page:** the usual page heading on the left: an "About" eyebrow, "Book / Beyond Stack" ("Book /" muted, a size smaller than other page titles) and the subtitle as its lead, then the book, the controls under it, then Professional experience and Say hello. The book takes the most room the screen allows: on wide screens a page is as tall as the screen less the header, heading and controls (`100svh − 18.5rem`, at least 17rem wide, a page 0.7 as wide as it is tall), and never wider than half the column.
- **Closed on landing.** The book stands turned a little towards the reader (rotated 25° about its upright, tipped 2°), so its rounded spine shows down the left: a separate face hinged to the front board, shaded like a curved back, with headband ridges and the title and name in foil running down it. It squares up as it opens; with a mouse it turns a touch further towards you on hover. The front board: the owner's portrait printed edge to edge, washed into black-grey cloth (greyscale, luminosity blend, black hue, never blue), a thin foil rule inset round it, and the title BEYOND STACK in one line running up the spine side, heavy capitals drawn only as a gold foil outline, so the photo shows through every letter. Subtitle: "A memoir of code, roads and everything in between." Both boards are glossy, laminated: a soft highlight from the top left and a long diagonal sheen that slides across under the pointer; the spine has a narrow highlight down its curve. Name top right, subtitle and volume bottom right. Nothing stuck on the boards.
- **Then:** an **inscription** inside the front board (a card tipped onto the patterned endpaper, written in italic: "For whoever opens this, …", signed Shubham, Bengaluru, 2026), the title page with the **postage stamp** (perforated white edges cut with a CSS mask, a rust face with INDIA and 2020, SP in the middle, a dotted road through three dots for the three cities, and a round postmark with wavy cancel lines struck across its corner), contents (each line turns the book there, leaf by leaf), preface, the chapters, **The end** (for now: a short thanks and the stamp again), a plain patterned back endpaper, and the back board (a photo of the owner looking out over the water, the same wash, the blurb low on the left, no stickers).
- **A chapter is one spread.** Left: a big number in the accent, "Chapter two" in mono, the title, a line under it, then what the chapter is (facts with an accent rule, a dashed route of cities, numbered steps, a build note with its number, or ruled lines still to write). Right: the story, a drop cap on the first chapter and the preface, links where they help. Every page carries something kept in it.
- **Keepsakes** sit at set places (percentages of the page) and turn a few degrees: prints with a white foot and the photo's title (or none, for a website's screenshot), held by two strips of torn tape, a red pushpin, a steel paper clip, or black photo corners. They lift a little under the pointer. A photo still to come is a **slot**: the same print, empty and hatched, with its place pencilled in ("Jamshedpur · photo to come"), shaped wide or tall.
- **Stickers:** die-cut vinyl, a rounded square in the brand's colour with its mark in white (ink on a light face) and a white cut edge, from Simple Icons (`content/sticker-marks.ts`). The book's own: IBM Bob is his mascot (from bob.ibm.com, `public/about/bob.webp`), cut round his outline with a white edge, and only on the desk with the other tools; IBM is its name in heavy white capitals cut by bars, on IBM blue, by the work; a camera, a bat and a lab flask are drawn for the book; the vegetarian mark is India's green dot in a green square. Under the pointer a corner peels up, showing the white back. No words on them; their names are for screen readers. Stickers go where they belong, never on the covers: IBM and Java by the work, the tools on the desk, the camera by photography, the green dot by food, the bat by Batman.
- **Paper:** warm in light mode (`#fbf7ee`), a dim blue-grey in dark (`#1c1f27`), with the site grain, faint long fibres and a soft light. Pages sit a little inside the boards; the gutter darkens into the spine; the stack of pages shows its edge under each side, thicker on the side with more of the book.
- **Turning:** each leaf is one element turning about the spine in CSS 3D (perspective 5.5 page widths), its two pages on its two faces, 1050ms on an ease that lifts quickly and settles slowly. The face swinging away darkens with a sheen across it. Turns are Web Animations of the transform and of each face's shading (opacity), so they run on the compositor and stay smooth on phones; only the page in view and its two neighbours keep a layer of their own, and only once a turn has landed, so nothing is drawn while a page is in the air. Nothing on a page uses a filter or a blend mode (the cover's tone and Bob's cut edge are baked into their images); the shading is drawn at a tenth of the page and scaled up; one page at a time clips nothing, and a page turned away is hidden once down; the book's shadow is a gradient, not a blur. Measured on a Mali-G610 phone at 3×: about 60 fps a turn. Grab a page and drag: its edge follows the pointer, and letting go past halfway or with a flick turns it, otherwise it falls back. A tap near a page's outer edge turns it too, so photos and text can be touched safely. The arrows below, the arrow keys, Home and End do the same. A corner lifts under the pointer to say a page can be turned. The book slides so what's open stays centred. Only the leaves near the open spread draw their pages.
- **Phones:** one page at a time by default, or both, with a switch under the controls ("One page", "Two pages", remembered). One page at a time is a one-page book: every page is its own leaf, and only the page in view and its two neighbours exist at all (more page layers run a phone out of graphics memory and it blanks the screen), and each turn is one continuous flip of the page in view, which lifts off its left edge and leaves the next page underneath. Nothing slides. A swipe left or a tap turns on (a tap on the left third goes back); a swipe right brings the last page back, following the finger.
- **The address follows the chapter** (`/about/#two-wheels`), so a link opens the book there.
- **Words** are in `content/about.ts`, in the owner's voice, and only what's true. A chapter is one entry; a photo is a name from `content/me.ts`. The book's text is also in the page's llms.txt section.
- **Photos** are WebP in `public/me/photos/`, a print copy (560px tall) and a large copy, with all metadata stripped, each with a title, a caption in the owner's voice and plain alt text in `content/me.ts`.

## Grain

A barely-there film grain on the page panels, so the background reads as a surface rather than a clean gradient. Chosen by `theme.texture` in the config (`'grain'` or `'none'`).

- **Where:** themed panels only (Featured, the experience teaser, All builds, Experience, Credentials, a build's story). Never the night panels (hero, project title, contact), never cards.
- **How much:** 9% grain on paper, 5.5% on midnight. It should be noticed only side by side with the clean version.
- The panel's top light (`--panel-wash`) falls over it, so the grain fades toward the top edge.
- Tried and removed: a blueprint drafting grid, and grain at 20%. Both changed the site's look instead of adding depth to it.
- Tuning is in `scripts/grain.mjs`, which renders the grain into two small WebP tiles (`pnpm grain`). It was a live SVG noise filter, which Chrome recomputed for every new tile while scrolling and dropped frames.

## Text links

A link that isn't a button (See all builds, Full experience, Credentials, Professional experience, Say hello, Code, Live, npm, a credential card's Verify, the book's links) carries a link's underline: `.link-dots` in `base.css`, our own dots (1px, every 3px) in very faded muted ink (`--link-underline`). On hover, keyboard focus or touch, a second row of the same dots in the theme's colour (`--link-sweep`, the accent) fills in from left to right (420ms), and when the pointer leaves it empties out to the right (320ms). Reduced motion: the colour switches without the sweep. Only the words are underlined, never the arrow.

## Buttons

Two styles, chosen by `theme.buttons` in the config. One value changes every chip and button on the site: the filter chips, the credentials index, the project section chips, and the frosted action chips in the hero and on project pages. Plain text links (Code, Live, See all builds) are not buttons and don't change.

| | Pill | Lean (default) |
|---|---|---|
| Shape | Fully round, 44px tall | Fully round, 34px tall (frosted actions 40px) |
| Label | Sans, 14px | Mono, 11px, uppercase, 0.06em tracking |
| Hover | Ink darkens, border firms | Same |
| Selected | Inverted: ink fill, paper text | Raised surface, firm ink border, full-strength count |

- **Lean** keeps the round shape that suits the site, slimmer, so filters don't swell into big blobs on phones.
- **No glow, no colour in button states.** A blue glow and a line of light on selected chips were tried and removed: they read as generated, not designed.
- **Pill** is the first design, kept whole.
- Sizes come from the `--button-*` tokens in `tokens.css`; `styles/buttons.css` holds the lean overrides. A new style is one more value in `ButtonStyle` and one more block there.

## Space and shape

- Spacing is a 4px grid, `--space-1` to `--space-9`. Pick from the scale.
- Radii: 8 (small controls), 14 (folder tab), 24 (cards), pill (chips and icon buttons).
- Hairlines are 1px in `--line`. Shadows are barely there and only lift folder sheets.
- Touch targets are at least 44px.

## Hero

- Name as a real `h1`, solid and crisp. One line on wide screens, two on phones, sized to its container.
- Under it: role and employer, then one sentence. At the bottom: two glass chips that lead into the work. They have no live blur: over the moving light a backdrop blur re-runs every frame, so they carry a denser tint instead.
- **The light** runs lanes along a floor toward the viewer and up a narrow wall far behind the name.
  - It is background. `intensity` stays at or under 0.6, the floor dims as it nears the viewer, and the wall fades as it rises.
  - The horizon sits above the name's centre, so the brightest part is behind the name, not under the reading text.
  - Fewer lanes on phones, so each stays a clean line.
- **Depth** comes from three things: the light scrolls slower than the page, it leans a little toward the pointer, and the words lean a few pixels the other way.
- **Frosted glass** is for things that sit over the light: a feathered plate with no visible edge behind the words, and the action chips. It is not a general card style. Phones get a plain dark feather instead of a blur, because blurring a moving canvas is slow there.

What was dropped from the prototype, and why:

| Dropped | Why |
|---|---|
| Hollow name that fills and empties, with a 2.5D outline | It fought the light and made the name hard to read for half of each cycle |
| Handwritten employer and italic serif "at" | Three typefaces in one line. One family reads calmer and more senior |
| Three.js | About 500 kB to draw one rectangle. The same shader now runs on raw WebGL2 |
| "Labs" and saved versions in the header and footer | Prototype scaffolding, not part of a portfolio |
| Full-brightness floor lanes at the screen edges | They pulled the eye away from the name |
| 3D carousel for three featured builds | It hid two of three projects. All featured builds now show at once |
| Stock photos on build cards | Not the projects. A real fact holds the space until real graphics exist |

## Folder card

The site's one card. A tab rises out of a sheet, over an optional plate.

- **Tab:** mono, uppercase, the kind of build only. No running numbers (they read as generated); `index` stays optional in the component for other uses. Its concave corner is built from fixed sizes, so it never stretches with the card.
- **Sheet:** title, summary, stack in mono, then links under a hairline.
- **Plate (feature variant):** the area above the sheet. It holds one headline fact now, and takes the project's drawing or screenshot later. It only peeks out above the sheet, like the back of a folder: just tall enough for the fact and the logo (`--card-plate-height`, 76 to 104px, plus the tab), with a little room under the fact before the tab. The fact's number is 40px on every screen (`--card-stat-size`), in the body weight on every screen, so it informs rather than shouts. Not proportional to the sheet; the sheet keeps its room.
- **Compact variant:** no plate. The fact, if any, sits inline above the stack. Used for the full index.
- Links are plain words with an arrow: Code, Live, npm, Download. They open in a new tab.
- Hover lifts the card 4px. Arrows nudge up and right. Nothing else moves.

## Motion

- One easing, `--ease-out`, and three durations: 180ms (color), 420ms (movement), 900ms (the light fading in).
- Motion responds to the visitor (hover, pointer, scroll) or sits in the background. Nothing animates to get attention.
- Reduced motion: the light holds one still frame, depth is off, transitions are instant, scrolling is immediate.
- The light stops when the hero is off screen or the tab is hidden.

## Touch

- A tap is a press, never a selection. The phone's grey tap box is off, and the text of links and buttons can't be selected by a tap. Paragraphs stay selectable.
- While a finger is on a link or button it dims to `--press-opacity` (55%), then returns. That is the only tap feedback; there is no lingering focus ring after a tap.
- Double-tap zoom is off on controls (`touch-action: manipulation`), so taps register at once.

## Accessibility

- One `h1` per page, headings in order, landmarks for header, main, nav and footer, and a skip link.
- Everything works by keyboard, with a visible focus ring on every surface.
- The light and icons are decorative and hidden from screen readers. Every fact also exists as text.
- Short link labels carry a fuller accessible name, for example "Code: whatcmd".
- No native `title` tooltips.

## Pages and navigation

| Page | Address | Reached from |
|---|---|---|
| Home | `/` | The logo, the footer |
| All builds | `/builds/` | Header, hero, featured section, footer |
| A build | `/builds/<slug>/` | Any build card, the previous and next links on a build |
| Experience | `/experience/` | Header, hero, the home teaser, the credentials page, footer |
| Credentials | `/credentials/` | The home teaser, the experience page, footer |
| Not found | any address with no page (`404.html`) | A mistyped or old link |

- **Home** is one scroll: hero, featured builds, research & writing, an experience teaser, contact.
- **Every page reaches every other,** through three things that work together: the header, the dock and the footer. The logo goes home in the header and the dock.
  - **The header** holds the home page's anchors (`nav` in the config): Builds, Research (Writing, the page, once there is a post), Experience and Contact, the same at every width with no More menu. Each page leaves out its own link, so on Experience the bar shows Builds and Contact. From 600px up the sound and theme switches end the bar; on phones they are in the dock and the footer. On home, on phones (under 600px), the bar holds only Writing (or Research) and Contact at their normal spacing: Builds and Experience (`phone: false` in `nav`) are the hero's own buttons there. Every other page keeps its links on phones; where there are three or four, under 430px they draw in (5px padding, no gap, the logo closer), and under 360px the type steps down to 13px as well.
  - **The dock** (`Dock`, `features.dock`, `dock` in the config) is a small solid pill floating at the foot of the screen over the page; nothing shifts under it. It holds the SP mark (home), a thin rule, and the name of the page you're on with a four-dot glyph. It rises while you scroll and settles away 1.4s after you stop (`dock.lingerMs`), staying while it's open, hovered, focused or a mouse is moving in the strip near it. It stays away while the header, the contact section or the footer is in view, since those already hold the links. It sits under the comet cursor, so the pointer always shows on top of it.
  - **The dock's list:** the page name opens every page above the bar (Home, Builds, Research, Experience, Credentials, About, Contact, from `sitePages()`, the same list as the footer), kept lean: 188px wide, 34px rows, just the names (an arrow shows on hover with a mouse), the current page in full ink on a soft filled row (ink at 10%, a step firmer than a hover at 5%), and the sound and theme switches, also 34px, past a hairline. Escape, a press outside or choosing a page closes it; Escape returns focus to the button.
  - **Tone:** the dock takes what's under it: raised paper over paper panels, a shade up from the night surface over the hero and other night panels.
  - From prototype `37-floating-dock`.
  - Writing joins with one entry when it exists.

- **The current link** is in full ink with a small ink dot beneath it. On home it follows the section being read: Builds over Featured, Experience over the experience teaser, Contact over contact.
- **Hash in the address bar:** on home, the address follows the section being read (`/#featured`, `/#experience`, `/#contact`, nothing at the top), replacing the history entry rather than adding to it. Opening `/#contact` from any page lands on that section.
- **Experience's foot:** "← All builds" on the left and "All credentials →" on the right. **Credentials' foot:** "← All builds" on the left and the experience link on the right.
- **Research & writing** (decision 020, from prototype 38) sits on home after Featured builds, at `#research`.
  - **The paper:** one raised card (`--surface-raised`, `--radius-lg`, the card shadow). Left: kind, year and category in mono, the title at `--text-2xl`, the subtitle, a short summary in muted ink, one headline number in the featured cards' voice (40px, body weight, a mono line under it), then Read the paper and View on GitHub as text links and the card's only pill, **Endorse on arXiv**, in the same lean chip as the builds filter (the `--button-*` tokens: slim, small mono capitals, a hairline edge, muted ink); hover firms the text and edge, and while its note is open it sits on the surface with a firm edge, like a selected filter chip. Right: the top of page one (title, author, the whole abstract, ending before the introduction) as a 4:5 portrait, rendered at twice the size so it can be read, in a frame that is the picture's own shape (nothing cut or faded), on white paper with its bottom right corner folded over (22px), turned 1.2°, with a second sheet turned further behind it; hovering straightens and lifts it. Up to 320px wide on wide screens. In dark the page dims a touch. Under 760px the page sits on top, centred, up to 240px wide, and the actions become one finished block: Read the paper and View on GitHub side by side at the card's edges, the endorse chip the full width under them (labels centred, 44px tall), and its note the same width above it.
  - **Endorse on arXiv** opens a small raised note above it: the category, one sentence asking for an endorsement, **I'd like to endorse →**, the note's call, as a text link in the theme's warm amber (`--accent-warm`, the hero light's second colour: deep amber on paper, a lighter amber at night) and the heading weight so it stands out, its dots sweeping in the same amber, then how endorsement works ↗ as a plain text link. The call opens an email to the owner with the subject and a short offer already written ("I've read your paper… found it insightful… please send me your endorsement code"; `research.endorse.mailSubject` and `mailBody`), so the owner replies with the code. Once the code is in the content, the note also shows it and links to arXiv's form; once listed, the button becomes Read on arXiv. Escape or a press outside closes it.
  - **Writing:** past a hairline, a mono "Writing" label with All writing on the right, then the latest posts as a vertical list, no lines between the rows: the title on one line (dotted, sweeping on hover), capped at 36rem and cut with an ellipsis when longer (a cut title shows in full on hover, keyboard focus or touch, in a small raised label just above it: our own, never the browser's tooltip), and, in mono, where it lives and the date. On phones the details sit under each title, which still keeps to one line. The list puts posts on this site first (tagged Here, newest first), then the Substack posts from the feed (`pnpm data` writes `content/writing.json`), leaving out a Substack post that is the same piece as one here (its title starts with the site post's title).
- **Writing** (from prototype 39): `/writing/` and one page per post, made from `content/writing/`. Nothing about it is on the site until there is a published post; then the header's Research gives way to **Writing**, the footer and dock list it after Research, and home's All writing leads to it instead of Substack.
  - **Posting:** one folder per post, `content/writing/<slug>/`; the folder name is the address. `index.md` is the post, from the one template, `content/writing/_template/index.md` (folders starting with `_` are never published). Everything else in the folder is its material: pictures, sketches, diagrams, used by file name. The front matter is strictly typed (`src/content/writing-loader.ts`): a missing, misspelt or unknown field fails the build, naming the file. `draft: true` keeps a post off the site. `category` is required: the filter on `/writing/` is made from the categories in use, and a chosen one is kept in the address as `?category=<slug>` (replacing the history entry; Back and Forward follow it).
  - **Drawings:** `content/writing/_template/DRAWING.md` is the guide for every diagram and sketch (give it to whichever AI draws them): SVG only, a `.dark` twin, attributes only (no CSS, scripts, links or background), `viewBox` only, the colour tokens per theme, 12px mono labels, 1.2 strokes, 10px corners, one accent. `sample-diagram.svg` and `sample-sketch.svg` beside it are the reference.
  - **Built once:** the Markdown becomes HTML at build time, so a post ships no parser and no script of its own; raw HTML in a post is shown as text. Each `##` heading becomes a typed section (`{ id, title }`, the title as plain text with entities decoded) for Contents; `{#id}` fixes an address; two headings with one address fail the build. Each picture gets its pixel size, loads lazily inside a button, and is copied beside the page. A picture with a `.dark` twin (`diagram.svg` and `diagram.dark.svg`) shows the one for the theme; the hidden one never downloads.
  - **The index:** the title, the count, the builds page's lean filter chips once there is more than one category, then every post newest first, grouped by year: the category, the kind (and "IBM · Private"), the title on one line, the summary, the date and reading time. Only posts on this site; Substack stays on home.
  - **A post:** a slim bar (All writing, and on phones and tablets a lean Contents chip that opens the sections and jumps to one), which stays under the top edge on phones and tablets with the page's own paper behind it once stuck (no blur, no fade). Then the masthead, a sheet of paper: a **letter** by default (half raised paper, half page, a plain box with a box shadow and a strip of even 14px ridges hanging under it; no mask or filter, so it never flickers while scrolling) or **torn** (`masthead: torn`: a tear along the foot, a strip of tape, faint ruled lines, turned half a degree, a chunky offset shadow). It holds only what the front matter gives: the kind, date and reading time in mono, the title (28 to 40px) and the summary; with `facts` a mono column beside them (Kind, the facts, Published, Reading); with `numbers` or `note` a row along its foot: the numbers an even grid (columns of at least 7.5rem, so four sit in a row on wide screens and two by two on phones), each at 2rem in the body weight and never broken across lines, the note on its own line under them.
  - **Reading:** a 42rem column at 17px, line height 1.7, with Contents as a sticky rail on the left from 1100px. Amber-ruled quotes, code on the sunken surface with a thin 4px scrollbar in the accent at 35% (never the browser's), dotted links, mono captions.
  - **Pictures open full size:** tapping one opens it over a dimmed page (layer 29: above the dock, under the comet cursor, so the pointer stays on top) with a round close button; Escape, the button or a tap outside closes it and focus returns to the picture.
  - **The foot:** one hairline, the tags as small pills, then Previous and Next: the posts written before and after it on this site, in the order they were written (oldest first; on the same day, by title), with no wrapping: the first post has only Next, the last only Previous, every post between has both. Each is named by its slug in mono, one line, cut with an ellipsis; screen readers hear the full title. Side by side, Next on the right. On phones the foot is calmer: the tags are one quiet line of small mono text separated by dots (no pills), and Previous and Next stay plain links as on wide screens (Previous left, Next right, the slug cut short), with more room above them. On every screen the foot has one even 2rem step from the rule to the tags, the tags to the links, and the links to the panel's end.
- **The footer is the site index:** every page and Contact, from every page. It also carries the sound and theme switches, so they are in reach from anywhere. On phones they share a row with the copyright.
- **All builds:** filter chips group it by kind; a kind needs at least two builds. At its foot: "← Professional experience" on the left and "Say hello →" on the right. In a two-link row the left link's arrow always points left.
- **A featured card's plate** holds the headline fact on the left and, on the right level with the number, the build's own logo as a small badge (`logo` in `content/builds.ts`, the marks under `public/logos/`, taken from the build's own site).
  - **The well:** a shallow indent pressed into the plate in the plate's own colour, 4px wider than the tile on each side, shaded inside along the top and catching a little light on its lower lip (a deeper shade and a fainter lip in dark).
  - **The tile:** exactly as tall as the headline number's line and level with it (`--card-stat-size`, corners at 27% of that), with a faint light from the top left and the mark at 60%. It casts a soft, blurred shadow toward the bottom right (2px 3px 8px), as from a light at the top left, and the mark's own shadow leans the same way. The same glass as the credential badges (`--glass-*`) lies over it.
  - **Light and dark:** each logo has two versions, as the builds' own sites do: in light mode dark strokes on a light tile with a hairline edge (`logo.light`, the `-light.svg` marks), in dark mode light strokes on the build's own dark tile. Both are in the page and the theme shows one.
  - EverythingTech's mark is its hashtag. A build without a logo shows no badge.
- Featured holds one to five builds, with a designed grid for each count: 1 full width, 2 halves, 3 thirds, 4 as two rows of two, 5 as two halves over three thirds.
- The hero's action chips fade out once the visitor has scrolled past them.
- **Not found:** home's header and night sky, a small mono `404`, "Page not found" in Geist at up to 72px (well under the hero name, so it isn't loud), the address that was typed in a mono chip, and Home and Builds as glass chips. No other sections. Status 404 and noindex. The words are `notFound` in the config. From prototype `33-not-found`.

## Project page

- **Title plate** (night): back link, the kind of build, the name very large, summary, outside links as frosted chips, then up to three facts as a title card. The hero light runs behind it at lower strength.
- **Stage:** a plain box for the build in motion (recording or motion graphic), with the build's repository in small mono at its top left, as @shubhamcodess/<name> (the title, for a private build); no browser dots or address, since the replays inside are windows of their own. The replay sits with equal room on every side. A build with no replay or recording yet shows no stage at all (`features.projectMediaPending: false`); set it to true to bring back the empty stage with its "coming" note.
- **Motion graphics:** where a build's own site has a replay (MCP Token Optimizer, whatcmd, fuzzy, classify), the stage plays that replay itself, brought over as code, not video: the build's own UI in its own colours (light or dark with the site's theme), set in Geist and Geist Mono. The screen has one fixed height (660px; on phones the smaller of 520px and 70% of the screen) and the replay is laid out to fill it exactly, never scaled, with the same room on every side. No captions inside the replays; Pause and Replay sit at the right of the stage's bar, the same for every build. On phones each replay shows only its heart at full size: MCP Token Optimizer the server's JSON being pruned and the token count falling (no chat), classify each message and its decision. It waits while off screen, and with reduced motion shows its last frame still, without the buttons.
- **EverythingTech's stage is a recording,** not a replay: a reader's session on the edition of Friday 30 October 2026 (chosen for its cover photo and headlines), taken from the live site. The front page, the cover story, the must-reads, the Wire filtered to AI, a quick hit opened, the foot of the page, the archive, and night then day, back where it began so it loops. A drawn pointer shows the clicks; on the phone take, a touch ring. It plays inside a macOS-style window (traffic lights, address bar) in the site's light or dark, filling the stage's fixed height from the top. A 1280 × 800 take for wide stages and a 390 × 844 take below 560px, H.264 at about 2.6 MB and 1.8 MB with a poster each, in `public/motion/everything-tech/`, fetched only when that stage nears the screen, and paused while off screen.
- **Rail:** section links, kind, year and stack. It stays in view on wide screens. On phones the section links become a row of chips stuck under the top edge.
- **Overview:** the opening paragraph, large, formatted to what it says: commands, paths and names on a small mono plate (`code`), the key phrases in full ink and a touch heavier, quotations in italics with their marks set apart, and keys to press as keycaps. Written with inline marks in `content/build-stories.ts` (see `ui/RichText.tsx`). Every command shown is a real one from the build's README.
- **Sections, in order:** What it does (tiles), Use case (prose, only when written), How it is built (notes on a thin ink lane), Honest limits (a quiet note). Each kind of content has its own shape; nothing is a plain divider list.
- A use-case write-up goes in `useCase` for that build in `content/build-stories.ts`. The recording goes in `media` in `content/builds.ts`.
- **Stack tags:** each tool in the rail is a small outlined pill in mono, with its mark in muted ink before the name. Marks are from Simple Icons (CC0), kept in `content/tech-icons.ts`; a tool with no mark shows its name alone.
- **npm downloads:** every npm package link (on cards and on the title plate) carries its live all-time download total after the label, small and in mono: "npm ↓595". Read from npm's public API in the visitor's browser (18-month spans added up, since npm answers no more per request) and kept for two hours. Rounded down when shortened (1.2k), never up. A total under 5 isn't shown, and nothing shows if npm can't be reached. `npmDownloads` in the config.
- **Previous and next:** quiet text links at the page foot, the same as every other page-onward row (back on the left, on at the right). `projectPage.onward: 'panels'` in the config brings back the two larger panels instead.

## Experience

- **A page of its own,** built as layers on one thin ink lane. The present is at the top, a filled dot with a faint ring that breathes; each employer is a layer beneath it, closed by a ring at the year it began. The lane fills as the page scrolls.
- A new employer is a new layer on top. Nothing else changes.
- **An employer layer:** the name very large, its span and place, then its roles, newest first.
- **A role is one card,** always open: its years, title, one sentence of scope, then two columns, Built and Delivered, two or three lines each. Only the strongest lines go in. No drawers, tabs or number tiles.
- At most three roles per employer. Fold small steps into the role they led to.
- **On phones** the cards drop their boxes: roles are plain reading on the lane, separated by a hairline, at reading sizes.
- **Recognition** is awards for the work, and sits under the layers. Certifications are not recognition. An award with a certificate shows it matted in a small frame, in its own colours behind the same glass as the credential badges (the `--glass-*` tokens: a faint sheen, a hairline edge, colours eased back only slightly, a touch dimmer in dark). Hovering shows it large beside the pointer, big enough to read; a tap or Enter opens it.
- **The home teaser** is the one-glance version. Its two columns share one top and one bottom edge: the left column's first label sits on the line of "IBM … 2020 to now", and its last link ends level with the last role card. Left, top: the headline, its line and "Full experience". Left, below a hairline, built the same way (label, title, one line): "Credentials", "AI & cloud certified.", its line, three featured credentials as **patches** (`featuredCredentials` in `content/experience.ts`: the highest level from each main issuer), then "All credentials (28)". A patch is a small raised card with a stitched dashed line just inside its edge: the award mark and the level in mono, the title, and the issuer held to the foot so every patch in the row ends on one line (or, with `homeCard: 'badge'`, the award mark and issuer over the credential's badge). It links to the credential's public record and leans like every card. Each patch shows the credential's badge behind its glass, kept small so it never shouts: three abreast it sits under the issuer at 40px; stacked on narrow phones it sits on the right at 44px, no taller than the text, so the row keeps its height. Right: every role as a card on one thin ink lane (the current role's dot filled, earlier roles as hollow rings), each with a years badge, the title and one line on what it covered, so the whole span reads with no gaps. Under both, inside the page edge: **tools of the trade**, one lean strip of small mono names, quieter than everything above it, drifting slowly, fading at its ends, pausing under the pointer, still with reduced motion. Names only, no chips. The list is `content/tools.ts`.

## Credentials

- **A page of its own,** indexed by issuer. The index shows each issuer with its count: a list that stays in view on wide screens, chips on phones.
- **The credential card** (`credentialsPage.card: 'badge'`, from prototype 34) is the same on this page and on home. A raised card with the patch's stitched dashed line just inside its edge. Top row: the award mark on the left, the credential's own badge on the right (56px). Then the level in mono (from the title: Professional, Associate, Foundations, Fundamentals…, or "Credential" when it names none), the name, the issuer, and Verify at the foot. The whole card is the link to the issuer's record. Badge images are in `public/badges/`, one per credential, found by the data script by title; when one is missing, the issuer's official mark (`public/issuers/`, `issuerLogos`) takes its place.
- **Badges sit under clear glass,** like a plaque (`ui/BadgeImage`, used on both cards): a rounded pane with a faint diagonal sheen across one corner and a hairline edge that catches the light. Nothing is blurred or washed; the badge reads exactly as it is, its colours eased back only slightly (a little less saturated, a touch dimmer in dark) so it sits with the page.
- **A short row keeps card width:** a group with one or two credentials keeps cards a third wide, as in a full row of three, instead of stretching across.
- **`card: 'classic'`** brings back this page's earlier plain cards (award mark, title, Verify link) in one switch.
- **Home keeps its patches** (see the home teaser above), not this card. Stacked on a phone, each patch also shows the credential's badge on its right. Three abreast, `credentialsPage.homeCard` picks: `'text'` (level, name, issuer, then the 40px badge; the default) or `'badge'` (the issuer in mono on top, a 56px badge in the middle). The patch's badge rules are scoped to `.patches`, so the glass's own `display: grid` can't override them whatever order the build loads the stylesheets in.
- The list is loaded after the page, from the Credly wallet as of the last data run. While it loads, a quiet mono line says so; if it fails, the line links to the wallet on Credly.
- Hackathon and challenge badges live here, with their issuer, not under recognition.

## Contact

- A night panel, about two thirds of a screen. Copy on the left: title, "Mail reaches me fastest", the address with a mail icon, then the other places as a plain list of rows (icon, name, handle). Rows, not buttons.
- **The badge** hangs from the panel's top edge on a woven strap with a buckle, swivel and ring. It is two-tone: a graphite frame around a near-black face, with a blue accent.
  - It swings on a spring: it drops in when first seen, leans after the pointer, and kicks when pressed.
  - The developer card is in front. The Labs card hangs behind, far enough to the side that "Labs" can be read. Pressing the badge swaps them.
  - **Replay:** a small, dim icon in the contact panel's bottom-right corner, well clear of the badge and its swing, plays the portrait's arrival and the swing again. It is hidden with reduced motion.
  - **The portrait** arrives the way a generated image loads: a field of soft, round-cornered, muted grey cells that says nothing about the picture, clearing slowly from the top down while the field breathes in rolling waves. The photo is monochrome from its first frame, so cells and photo share one tone. A trace of the hero's light lanes stays over it.
- On phones the badge hangs first and centred, and the copy follows at phone sizes of its own.

## Sound

A clean, cinematic quiet. **Voices only on actions.** Nothing plays on hover, on load or while idle. Off until the visitor turns it on with the speaker button beside the theme toggle; the choice is remembered on every page.

| Moment | Voice |
|---|---|
| Press any link or button, the badge and the sound toggle included | A small wooden tap |
| Scroll a good stretch | Paper sliding under the hand: a dry, grainy hiss that flutters, rising when going down, louder when faster |
| Turn a page of the About book | A leaf: a quick rustle as it lifts, a sweep through the air, a soft landing |
| Open or close the About book's board | The board: a stiff creak of the hinge, then a low, padded thump |

- **Made, not sampled.** Both are synthesised in the browser (Web Audio) in one small, warm room. No audio files; the engine loads only for visitors who have sound on.
- **Across pages:** the saved choice is the only truth. A page re-reads it when it is opened, when it comes back through Back or Forward, when its tab regains focus, and when another tab changes it.
- **Starting audio:** browsers allow it only from a click, tap or key press, on every page and after every return. The first one wakes the sound and is heard itself. Scrolling with a wheel or trackpad before any click stays silent; no site can change that.
- An element can opt out with `data-sound="none"`.
- **Add no more voices** without the owner asking (the book's leaf and board were asked for). Tried and removed as too much: hover ticks, a room tone, chimes, clinks, an opening chord, a galaxy swell.
- Level and scroll spacing are `sound` in the config. The voices are in `lib/sound/engine.ts`.

## Scrollbar

The browser's scrollbar is replaced by a thread of light in the frame's right edge. It runs down from the top as the page scrolls, with a bright drop at its head. It hides on pages too short to scroll, and the native bar returns when the flag is off.

## Link previews

Hovering an outside link shows a small frosted card that follows the pointer: the destination's social image, title and host. The previews are saved at build time, so nothing is fetched from other sites until the visitor clicks. Pointer only.

## Tilt

On hover, cards lean the slightest amount toward the pointer: felt, barely seen. Everything else about the card is unchanged.

- Any element with `data-tilt` takes part. Today: build cards, the home role cards, credential cards, recognition, project feature tiles, and the previous and next build panels when `onward` is `'panels'`.
- At most `tilt.maxDeg` (1.2°) at the edge, in 1000px of perspective, with the usual 4px lift.
- A very faint light (2% white, 90px across) sits under the pointer. It lives on the card's own surface: on a folder that is its sheet, so the light never fills the empty corner beside the tab.
- The lean follows in 220ms and settles back over 900ms, so it feels weighted.
- Not on large reading blocks (role cards on the Experience page, prose), and not on the badge, which has its own swing.
- Pointer only. Off with reduced motion. `features.tilt` turns it off everywhere.
- Tried and pulled back as too much: 3.5° lean, a large soft-light glow over the whole card box, then a 4% light 160px across.

## Comet cursor

The pointer is a comet. Switched by `features.cometCursor`, separately from the chalk trail; tuned by `cometCursor` in the config.

- **The head:** a sharp dart about the size of the system arrow, pointing up and left, its tip exactly on the click point, so it never feels out of place or imprecise.
- **The tail:** a thin tapered streak behind the head along its axis. A stub at rest; it stretches with speed (up to `tailMax` 1.25 times its length) and draws back in when the pointer stops.
- **Bending space:** a faint curved arc just ahead of the tip, like a bow wave, that appears once the comet is moving fast (`bowAt` 0.3).
- **Over something clickable** the head grows 12% and the bow wave holds quietly. **A press** squeezes the head.
- **Colour:** white, blended by difference, like the chalk trail: dark on paper, light on the hero and on midnight, inverted over text. Aware of the theme and of the surface beneath it, with no colour of its own.
- Pointer devices only; touch keeps nothing. With reduced motion it stays a comet but doesn't stretch. Turning it off brings back the system arrow.

## Chalk trail

A short hand-drawn line follows the pointer, like chalk dragged across the page, shedding a little dust. Switched by `features.chalkTrail`; tuned by `chalkTrail` in the config.

- **The line:** its tip eases after the pointer rather than sticking to it (`follow` 0.16), so it lags a little behind the hand. It is never longer than 60px (`maxLength`), however fast the pointer moves, and fades within about a fifth of a second. 1.5px at the tip, tapering to nothing, at 38% strength. Each segment is drawn in three slightly offset passes, so its edge is grainy like chalk rather than a clean vector stroke.
- **The dust:** about one move in three sheds a speck that drifts, slows and fades over a second.
- **Colour:** drawn white and blended by difference, so it is pale chalk on the dark hero and faint graphite on the paper, in both themes, with no colour of its own.
- Pointer only. Off with reduced motion. Nothing runs while the pointer is still.
- Keep it small. It should be noticed on the second look, not the first.

## Motion, in full

| Where | What moves |
|---|---|
| Page open | Name, role, statement and chips rise in, one after another |
| Scroll | Sections and cards rise in once, the first time they are seen |
| Between pages | The old page dims and sinks back a touch (260ms) while the new one rises gently into place (560ms). A build's title travels from its card to its page. The new page is shown only once fully drawn, so nothing jumps |
| Cards | Lift 4px and lean just over a degree toward the pointer, with a faint light on the card's surface. Pointer only; touch gets the lift |
| Theme toggle | The icon turns in |
| Experience | The lane fills with scroll; the present node pulses |
| Badge | Spring swing, card swap, portrait clearing from grey cells |
| Pointer | A short chalk line with a little dust, gone in a quarter of a second |

Everything uses `--ease-out`, the duration tokens and `--stagger`. Entrances play once and never replay on scroll back.

## Not decided yet

Don't build these until they are: an About section, the Labs site, the recordings for each build, scroll transitions between panels, and nothing else pending here.

## Footer

On the backplate under every page. Contact is not repeated here: it is its own section on home. Three layers: who (the SP mark and name, linking home; the role in a line; Bengaluru, India and the time there in IST, kept to the minute), then the pages in two short groups, Work (Builds, Experience, Credentials) and Read (Writing, Research, About), and Elsewhere (the profiles, each with its mark); then a base row over a hairline: © year, name, "Built with Vite and React, set in Geist.", the sound and theme switches, and Back to top. Four columns on wide screens, the who block across the top on tablets, two columns on phones. Built from prototype 40.

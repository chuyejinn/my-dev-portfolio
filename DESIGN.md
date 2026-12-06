---
name: Chu Yejin Portfolio
description: A Swiss grid in white, black and orange, softened to hairlines and small radii, where a backend developer's end-to-end delivery is set as measured, sourced figures and countable marks that assemble once and then follow the reader.
colors:
  ground: "#ffffff"
  ground-2: "#f4f4f2"
  ink: "#0e0e0e"
  ink-soft: "#55554f"
  line: "rgb(14 14 14 / 0.16)"
  ground-dark: "#0e0e0e"
  ground-2-dark: "#1a1a19"
  ink-dark: "#f2f2ef"
  ink-soft-dark: "#a6a6a0"
  line-dark: "rgb(242 242 239 / 0.18)"
  field: "#f75e27"
  on-field: "#0e0e0e"
  on-field-soft: "#3d1a0a"
  on-field-line: "rgb(14 14 14 / 0.28)"
  bar-before: "#ffffff"
  bar-after: "#0e0e0e"
  overlay: "rgb(14 14 14 / 0.72)"
  overlay-dark: "rgb(0 0 0 / 0.82)"
typography:
  display:
    fontFamily: "Wanted Sans Variable, Wanted Sans, Apple SD Gothic Neo, Noto Sans KR, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 6vw, 4.25rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
    fontFeature: "'tnum' 1"
  headline:
    fontFamily: "Wanted Sans Variable, Wanted Sans, Apple SD Gothic Neo, Noto Sans KR, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 3.4vw, 2.625rem)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Wanted Sans Variable, Wanted Sans, Apple SD Gothic Neo, Noto Sans KR, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  figure:
    fontFamily: "Wanted Sans Variable, Wanted Sans, Apple SD Gothic Neo, Noto Sans KR, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 3.2vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontFeature: "'tnum' 1"
  subtitle:
    fontFamily: "Wanted Sans Variable, Wanted Sans, Apple SD Gothic Neo, Noto Sans KR, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 2vw, 1.625rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Wanted Sans Variable, Wanted Sans, Apple SD Gothic Neo, Noto Sans KR, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.7
    fontFeature: "'tnum' 1"
  body-small:
    fontFamily: "Wanted Sans Variable, Wanted Sans, Apple SD Gothic Neo, Noto Sans KR, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.6
  label:
    fontFamily: "Wanted Sans Variable, Wanted Sans, Apple SD Gothic Neo, Noto Sans KR, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.5
rounded:
  md: "6px"
  lg: "10px"
  pill: "999px"
spacing:
  frame: "1240px"
  gutter: "clamp(20px, 5vw, 80px)"
  gap: "clamp(16px, 2vw, 24px)"
  section: "clamp(96px, 11vw, 160px)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.field}"
    textColor: "{colors.on-field}"
  button-small:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "38px"
  button-on-field:
    backgroundColor: "{colors.on-field}"
    textColor: "{colors.bar-before}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-on-field-hover:
    backgroundColor: "{colors.bar-before}"
    textColor: "{colors.on-field}"
  text-link:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  chip:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
  chip-filled:
    backgroundColor: "{colors.ground-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  segmented:
    backgroundColor: "{colors.ground-2}"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.pill}"
    padding: "3px"
  segmented-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.pill}"
    height: "34px"
  segmented-active-after:
    backgroundColor: "{colors.field}"
    textColor: "{colors.on-field}"
  field-panel:
    backgroundColor: "{colors.field}"
    textColor: "{colors.on-field}"
    rounded: "{rounded.lg}"
  result-row:
    backgroundColor: "{colors.field}"
    textColor: "{colors.on-field}"
    rounded: "{rounded.md}"
    padding: "24px"
  project-row-hover:
    backgroundColor: "{colors.field}"
    textColor: "{colors.on-field}"
    rounded: "{rounded.lg}"
  data-panel:
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "24px"
  site-header:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    height: "64px"
  project-sheet:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    width: "min(960px, 100vw)"
---

# Design System: Chu Yejin Portfolio

## Overview

**Creative North Star: "The Measured Poster"**

The page is a Swiss International Style poster on a 12-column grid, printed in three inks: white, black and one warm orange. Persuasion is done by type and by quantities drawn so they can be counted: heavy grotesk names and figures, a field of dots where each dot is one person, a board of checks where each check is one passed test, and a bar drawn to true scale. Every measured figure sits beside its source or basis; the system exists to make claims look measured, not styled.

The poster has been set in a softer hand. Rules are 1px hairlines, not structural 2px bars; interactive controls are pills; panels, the sheet and the carousel take small radii (6px and 10px); marks are round dots, not squares. The type ramp is moderate (the hero name tops out at 4.25rem, section titles at 2.625rem) inside a 1240px frame with a wide gutter, so the page reads as calm and spacious rather than packed. Surfaces stay flat: depth is a colour region, a hairline, or the sheet scrim.

The poster prints in two editions. Dark (black ground, warm off-white ink) is the first-visit default; light (white ground, black ink) is one toggle away and remembered. The orange field and everything printed on it are identical in both editions. Motion is part of the print run: the page assembles itself once on load, section heads draw their hairline as they arrive, countable marks fill in order when they enter view, and interaction answers with a solid fill that wipes or settles in.

**Key Characteristics:**
- White or black ground, the opposite as ink, orange regions with black text in both themes.
- One grotesk family (Wanted Sans) in heavy weights with tabular numerals, on a moderate ramp.
- Hairline grid: 1px rules close the header, section heads and rows; no 2px bars.
- Pills for controls, small radii (6px, 10px) for panels, round dot markers; no shadows, no glass.
- Numbers are shown as countable or to-scale marks (dots, checks, step chips, true-scale bars) with their source beside them.
- Entrance motion runs once, is gated on script, and is fully removed under reduced motion.

## Colors

Two neutrals that swap places between themes, plus one theme-invariant orange with fixed black-and-white companions.

### Primary
- **Signal Orange** (field, #f75e27): owns whole regions: the hero delivery-flow panel, the result row inside the project sheet, and the closing contact panel. It is the interaction colour: the button wipe, the project-row hover panel, the nav underline, the text-link underline sweep, the sheet close hover, the carousel progress line, the "on" Blur switch, text selection and the 3px focus ring. It is the measured mark: filled dots in a dot field, passed test checks and their cell outlines, the dashed outline of the duplicate step chip, the "after" segment and the after-state total bar in the before/after compare. Small rationed marks: the "× LLM" highlight in the hero role line, the 6px dots between ticker items and before approach examples, and the last (current) dot on the experience ladder.

### Neutral
- **Poster White / Press Black** (ground, ink in light; ground-dark, ink-dark in dark): page and header ground, running text, the ladder rule, the primary button fill (ink), the ticker band (ink), the active segment and the before-state total bar (ink).
- **Second Ground** (ground-2 / ground-2-dark): header tool hover, the segmented control track, filled metric chips, the compare bar track.
- **Soft Ink** (ink-soft / ink-soft-dark): secondary text only: section leads, meta values, fact labels, ladder years, source tags, footer, untested cells.
- **Hairline** (line / line-dark): every 1px rule on ground (header, section heads, rows, facts, chips, data panels, carousel frame) and the unfilled state of dots and checks.
- **On-Field Black** (on-field): every piece of text and every rule printed on orange, in both themes; the on-field button fill.
- **On-Field Soft** (on-field-soft): secondary text on orange: flow source, closing lead, contact captions.
- **Before / After** (bar-before, bar-after): the measured bars on orange. Before is white, after is black.
- **Scrim** (overlay / overlay-dark): the only translucent surface, behind the project sheet.

### Named Rules
**The Region Rule.** Orange is a field, a measured mark, or a transient state; never decoration. It fills a whole block (a panel, the result row, the closing panel), marks a counted unit (a filled dot, a passed check, the removed step, the after state), arrives as an interaction (wipe, underline, focus, selection), or is one of the listed small marks. It is never a static text colour or a decorative border or icon tint on ground.

**The Invariant Field Rule.** The orange field does not change with the theme. Text and rules on orange are always On-Field Black; anything that inverts on orange (the flow-row slab, the on-field button) uses fixed black and white, never the theme's ground or ink.

**The Measured Change Rule.** A before/after quantity is drawn at true scale. On orange: before white, after black, side by side; when its flow row inverts to a black slab, the after bar turns orange. On ground: one bar that redraws from full (ink) to its true proportion (orange) when the reader switches to after.

**The Source Rule.** Every measured figure carries its source or basis (0.8125rem, Soft Ink or On-Field Soft) directly beside or beneath it, including every dot field and the compare panel.

## Typography

**Display Font:** Wanted Sans Variable (with Apple SD Gothic Neo, Noto Sans KR, system-ui)
**Body Font:** Wanted Sans Variable (same family)

**Character:** One grotesk voice for Korean and Latin. Hierarchy comes from weight (800 for every heading and figure, 600 to 700 for labels, 400 to 500 for running text) and from negative tracking at larger sizes, never from a second family. Tabular numerals are on globally so figures align; Korean wraps by word (`keep-all`).

### Hierarchy
- **Display** (800, clamp(2.75rem, 6vw, 4.25rem), 1, -0.035em): the hero name. The side-project number shares the voice at clamp(3rem, 6vw, 4.25rem); the 404 code is the single exception at up to 6rem.
- **Headline** (800, clamp(1.875rem, 3.4vw, 2.625rem), 1.15, -0.03em): section titles. The closing statement sits beside it at clamp(1.75rem, 3.6vw, 2.75rem), 1.2; the sheet title at clamp(2.25rem, 4.6vw, 3.25rem), 1.05.
- **Title** (800, clamp(1.75rem, 3.2vw, 2.5rem), 1.05, -0.03em): project row titles.
- **Figure** (800, clamp(1.875rem, 3.2vw, 2.5rem), 1, -0.03em): hero stats. Related figures step down: OT count clamp(2.25rem, 4vw, 3rem), test summary clamp(1.5rem, 2.6vw, 2rem), result figure clamp(1.5rem, 3vw, 2.125rem), project key figure clamp(1.375rem, 2.2vw, 1.75rem), compare value 1.5rem.
- **Subtitle** (800, clamp(1.25rem, 2vw, 1.625rem), -0.02em): organisation names and the side-project title; approach titles at clamp(1.25rem, 1.8vw, 1.5rem); the hero role line at clamp(1.25rem, 2.2vw, 1.75rem); ladder roles at clamp(1.375rem, 2.6vw, 2rem). Sheet block titles and ledger headings are 1.0625rem/800.
- **Body** (400, 1.0625rem, 1.7): running text; measure held at 34 to 40em. Sheet prose 1rem/1.75.
- **Body Small** (500, 0.9375rem): section leads, project descriptions, list rows, ledger values, chips and step chips (0.875rem/700).
- **Label** (600, 0.8125rem): source tags, flow sources, figure labels, fact labels, footer, header tools. Sentence case; no uppercase tracking.

### Named Rules
**The One Oversized Element Rule.** Each section has one element clearly above the rest (a name, a section title, a project title, a number); everything else steps down beneath it. Size is moderate; dominance comes from weight and space, not scale.

**The Weight-Not-Family Rule.** Never introduce a second typeface. Contrast is made with weight 800 against 400 to 600.

## Layout

A 1240px max frame with a wide fluid gutter (clamp(20px, 5vw, 80px)) holds a 12-column grid with a fluid gap (clamp(16px, 2vw, 24px)). The recurring splits are 6 + 6 (hero copy beside the flow field), 7 + 5 (section title beside its lead), 4 + 5 + 3 (project row: title, description and meta, key figure), 4 + 8 (OT figure beside its dot field) and 4 + 7 (side-project number beside its body). Hero stats and the sheet facts run as four equal columns divided by hairlines.

The page order is a fixed reading line: header, hero with stats, the tech ticker band, approach, projects, side project, experience ladder with the OT dot field, skills and education ledgers, the orange closing panel, then the footer on ground. Sections open with clamp(96px, 11vw, 160px) of space and a head of title and lead closed by a 1px hairline. Lists are ruled rows, not containers. Anchor links scroll smoothly with 88px of scroll padding for the sticky header.

The closing panel sits inside the frame (same max width minus gutters) with 10px corners and its own inner padding; it is not full-bleed. Project detail lives in a sheet, not inline: a 960px-wide panel with 10px top corners that rises from the bottom over a scrim, with its own scroll and a top bar. Every project and every sheet section is deep-linkable by hash.

Breakpoints: 1080px stacks the hero; 960px stacks project rows and swaps the header links for a menu; 860px stacks section heads, ledgers, approach items, the side project and the OT field, and halves the stats and ladder; 760px halves the sheet facts; 640px full-widths the hero button and stacks problem-solving rows; 560px tightens the test board; 480px hides the header resume button.

## Elevation & Depth

Flat. There are no drop shadows anywhere. Depth is conveyed by colour regions (ground vs. orange field vs. the ink ticker band), by hairlines, by the Second Ground tint on tracks and filled chips, and by one scrim behind the project sheet. The optional Blur reading mode softens sections that are not in view (6px blur at 25% opacity); it is a reader-chosen state, not a surface material.

### Named Rules
**The Flat Poster Rule.** Surfaces never lift. No shadow, glass, or gradient fill; separation is a hairline, a colour block, a tint, or the sheet scrim. Blur exists only as the reader's focus mode.

## Shapes

Three radii and a pill. Pills (999px) for everything the hand touches and every token-like mark: buttons, header tools, the Blur switch and its round knob, the segmented control, chips and step chips, the dialog close control, bar ends and the carousel progress line. Medium (6px) for small data panels: the result row, test cells, the compare panel, the carousel frame, the hero role highlight. Large (10px) for regions: the flow field, the project-row hover panel, the closing panel, the sheet's top corners. Carousel arrows are 40px circles.

Every rule is 1px: Hairline on ground, On-Field Black or On-Field Hairline on orange, Ink only for the ladder rule. Markers are round: 6px dots in the ticker and approach lists, 5px Soft Ink dots before task lines, 13px dots on the ladder, 9px (8px wide variant) dots in dot fields, circular check badges on the test board. Bars are pill-ended rectangles drawn to true proportion.

## Components

### Buttons
Solid pills that answer with a wipe.
- **Shape:** pill (999px), 1px border matching the fill.
- **Primary:** Ink fill, Ground text, weight 700, 0.9375rem, 48px tall, 24px horizontal padding. Optional trailing caption (format) at 0.8125rem, 70% opacity; optional trailing arrow.
- **Hover / Focus:** an orange slab wipes in from the left (scaleX, 360ms, ease-out) and the label turns black; a trailing arrow nudges 4px right. Focus is the global 3px orange outline at 3px offset (On-Field Black inside orange regions).
- **Small:** 38px tall, 16px padding, 0.875rem (header resume button).
- **On field:** black fill, white text on orange; the hover wipe is white with black text.
- **Icon tools (header):** 40px pill, transparent, Second Ground fill on hover; 18px stroke icons.

### Text Links
Weight 700 with a 2px ink underline; on hover a second orange underline sweeps across it from the left (360ms). On orange the base line is black and the sweep is white.

### Chips
- **Outline chip:** 1px Hairline pill, 0.8125 to 0.875rem/700 (side-project facts, sheet stack chips).
- **Filled chip:** Second Ground pill, 6px 14px, 0.875rem/700 (the seven skin metrics); rise in at a 60ms stagger.
- **Step chip:** outline pill, 8px 14px; the duplicate step carries a dashed orange outline and collapses to nothing (width, padding and opacity over 520ms) when the compare switches to after.

### Segmented Control
A Second Ground pill track with 3px padding holding 34px pill buttons at 0.875rem/700 in Soft Ink. The pressed segment fills Ink with Ground text; in the after state it fills orange with black text. Colours cross-fade over 240ms.

### Navigation
A sticky ground bar, 64px tall, closed by a 1px hairline, sliding down on load. Name at 800 with role in Soft Ink; section links at 600, 0.875rem, with an orange 2px underline that grows from the left on hover and for the current section. Tools: VS Code view link, EN/KO switch, the Blur switch (a 34 x 18px pill track with a round knob that slides over an orange fill), theme toggle, then the small resume button. Below 960px the links fold into a menu that opens by height, listing links at 1.0625rem/700 on hairlines.

### Delivery Flow (signature)
The orange panel in the hero's right six columns, 10px corners. A head (title plus source) over five equal-height rows separated by On-Field Hairlines. Each row: step index, an 800-weight label with a 500-weight note, and a right-aligned figure (up to 1.375rem, 800). Hover or focus sweeps a black slab across the row from the left (420ms), turns the text white and nudges the figure 6px left. Each row links into the matching section of the project sheet. The auth row carries static Measured Bars (10px tall, pill ends): before white, after black at 0.5/0.7, drawing down once on load. On load the field reveals top-down (clip, 1000ms) and the rows slide in from the right in an 80ms stagger.

### Dot Field (signature)
One dot is one person. A grid of 9px round dots (8px with 4px gaps in the wide variant) in Hairline, which fill orange one after another (5ms per dot, 420ms each, growing from 40% scale) when the field scrolls into view; the legend sits beneath as a source tag. Used for the 300-person festival under the side project and the 320-person OT beside its count.

### Test Board (signature)
Ten weather-condition tests as a five-column grid of 6px-radius cells outlined in Hairline, each with a circular check badge and a label in Soft Ink. On reveal each passed cell checks off in turn (90ms stagger): outline and badge fill orange, label turns Ink. A figure-scale summary ("10/10") sits beneath. The compact variant is a single row of ten 16px check badges, right-aligned above the key figure in the project row. Resting, reduced-motion and no-script states show the checks filled.

### Before/After Compare (signature)
A 6px-radius Hairline panel, 24px padding: title and segmented control on one line, the traced request steps as step chips, a polite live line naming the removed step, then a total row: label, a 12px Second Ground pill track and a 1.5rem figure. Before: the bar is full and Ink. After: the duplicate chip collapses and the bar redraws to its true 0.5/0.7 proportion in orange (900ms ease-in-out). A source tag notes that the bar is to scale and the chips are not.

### Project Rows
Full-width rows separated by hairlines, each a single link: title, description and meta, and a right-aligned key figure with its label and an "open" cue. Hover or focus settles a 10px-radius orange panel behind the row, slightly wider than the text (fades in while scaling from 96%, 360 to 500ms), turns text black, shifts the title 8px right and rotates the plus cue 90 degrees. Activating opens the project sheet.

### Project Sheet
A Radix dialog styled as a 960px sheet with 10px top corners, rising from the bottom (560ms) over the scrim and dropping away on close (320ms). A hairline top bar carries the period and a pill close control that fills orange on hover. Inside: sheet title, lead, a four-column facts row, then blocks under hairline titles: overview prose, problem-solving rows with a 72px key column ending in an orange 6px-radius result row, the Before/After Compare, the Test Board with metric chips, tasks, achievements, gallery.

### Gallery Carousel
An embla carousel in a 6px-radius Hairline frame on a fixed white ground (screenshots read as prints in both themes); draggable with a grab cursor. Below it: caption, a counter, and 40px circular Hairline prev/next buttons that fill Ink on hover, then a 3px pill track with an orange progress line.

### Section Head
Headline-scale title beside a Soft Ink lead, closed by a 1px hairline. On scroll the title and lead rise 40px into place (900ms, the lead 150ms later) while the hairline draws from left to right (1100ms).

### Tech Ticker
A full-bleed Ink band between hero and body carrying the stack at 700 weight, separated by 6px orange dots, scrolling continuously (48s per loop) and pausing on hover.

### Ruled Ledger and Experience Ladder
Skills and education are definition rows between hairlines with an 800-weight key column. Experience is a ladder: a 1px Ink rule with 13px round rungs, the current rung orange; on scroll the rule draws and the rungs land in a 220ms stagger.

### Closing Panel and Footer
The contact block is a 10px-radius orange panel inside the frame: headline-scale statement, On-Field Soft lead, then an On-Field Hairline over the on-field resume button and captioned email and GitHub links. The footer sits on ground beneath it in Soft Ink at 0.8125rem.

## Do's and Don'ts

### Do:
- **Do** separate structure with 1px hairlines; keep the 1px Ink rule for the experience ladder only.
- **Do** make controls and token-like marks pills, data panels 6px and regions 10px.
- **Do** fill whole regions with Signal Orange (#f75e27) and print everything on it in On-Field Black (#0e0e0e), in both themes.
- **Do** show a number as something countable or to scale: one dot per person, one check per test, a bar at true proportion.
- **Do** place a source or basis beside every measured figure and every visualization.
- **Do** set every heading in Wanted Sans 800 with negative tracking (-0.01em to -0.035em) and keep tabular numerals on.
- **Do** answer hover with a solid fill that wipes in from an edge (buttons, links, flow rows) or settles in behind a whole row, using the shared ease-out (cubic-bezier(0.16, 1, 0.3, 1)).
- **Do** gate scroll-reveal hiding on the script flag so content is visible without script, show visualizations in their filled state at rest, and remove all animation and transition under prefers-reduced-motion.
- **Do** define every new colour for both themes, or make it explicitly theme-invariant like the field.

### Don't:
- **Don't** add drop shadows, glass, or gradient fills.
- **Don't** return to 2px structural rules, square corners or square markers.
- **Don't** wrap prose in cards; use ruled rows. Bordered panels are for data (test cells, the compare) and the sheet's result row.
- **Don't** use orange as a static text colour or as a decorative border or icon tint on ground; on ground it marks only a counted or changed unit.
- **Don't** use the theme's ground or ink for text on orange; on-field colours are fixed.
- **Don't** add a second typeface or uppercase tracked labels.
- **Don't** add decorative section numbers or counters to section headings or ruled lists; the only index in the system is the step order inside the delivery flow.
- **Don't** draw a figure that is not to scale as if it were; say so in the source tag (the compare's step chips are not to scale, its bar is).
- **Don't** let entrance motion repeat on scroll back; each element assembles once.

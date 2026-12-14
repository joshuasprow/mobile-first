---
name: What “mobile-first” means, 1998 to today
description: A drafting-table instrument for showing how mobile-first changed, era by era.
colors:
  vellum: "#f4f2ec"
  vellum-shade: "#e9e6dc"
  sheet: "#fffefb"
  graphite: "#1f2126"
  graphite-soft: "#555860"
  pencil-line: "#cbc6b9"
  primary: "#c3321c"
  redline-ink: "#a32614"
  vellum-night: "#16171a"
  vellum-shade-night: "#23252a"
  sheet-night: "#1c1e22"
  graphite-night: "#e9e6df"
  graphite-soft-night: "#a9a7a0"
  pencil-line-night: "#3c3f45"
  rule-night: "#4a4d54"
  rule-strong-night: "#8a8c92"
  redline-night: "#ef6a4f"
  redline-ink-night: "#ff8f75"
  code-ground: "#1f2126"
  code-ground-night: "#0e0f11"
  code-text: "#ecebe6"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Atkinson Hyperlegible Next, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Bricolage Grotesque, Atkinson Hyperlegible Next, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bricolage Grotesque, Atkinson Hyperlegible Next, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
  body:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.625rem"
    fontWeight: 600
    lineHeight: 1.2
rounded:
  hairline: "3px"
  sm: "4px"
  pill: "13px"
  dot: "10px"
spacing:
  xs: "4px"
  sm: "6px"
  md: "10px"
  lg: "16px"
  xl: "24px"
components:
  toggle-button:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.graphite-soft}"
    rounded: "{rounded.sm}"
    padding: "4px 9px 5px"
  width-tick:
    textColor: "{colors.graphite-soft}"
    typography: "{typography.label}"
  width-tick-current:
    textColor: "{colors.redline-ink}"
    typography: "{typography.label}"
  ruler-flag:
    backgroundColor: "{colors.vellum}"
    textColor: "{colors.redline-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.hairline}"
    padding: "2px 6px 3px"
  ruler-flag-on:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.sheet}"
    typography: "{typography.label}"
    rounded: "{rounded.hairline}"
  milestone-pill:
    backgroundColor: "{colors.vellum}"
    textColor: "{colors.graphite-soft}"
    rounded: "{rounded.pill}"
    padding: "1px 6px"
  meaning-box:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.sm}"
    padding: "12px 14px"
  code-block:
    backgroundColor: "{colors.code-ground}"
    textColor: "{colors.code-text}"
    rounded: "{rounded.sm}"
    padding: "12px 14px"
---

# Design System: What “mobile-first” means, 1998 to today

## Overview

**Creative North Star: "The Drafting Table"**

The page is a designer's drafting table with one specimen pinned to it. Faintly gridded vellum, graphite ink and one red markup pen frame a live example page that you measure, mark and resize. Everything around the specimen is a measuring instrument: a ruler with tick marks, flags that mark breakpoints in red, a drag handle and a timeline of stops. The specimen itself is the only thing allowed to have a look of its own; each era's example page wears its period's style inside the frame, and the table never imitates it.

Density is that of a spec sheet: small, precise controls with numbers set in mono, generous reading text in the notes, and one dominant work area. The system runs in light and dark. Dark is the same table at night: graphite paper, warm off-white ink, a lighter redline, and structural rules toned down so the edges stop shouting.

It never drifts toward a slide deck: no big gradients, hero cards or marketing gloss.

**Key Characteristics:**
- Wireframe instrument around a styled specimen.
- One accent, Redline, reserved for measurement and the current position.
- Flat surfaces; only the specimen frame lifts.
- Mono only for measurements and code.
- Light and dark as equal pairs, following the system setting on load.

## Colors

A restrained palette: tinted paper neutrals and graphite, with one red that means "measured here" or "you are here". Every role is a light/dark pair, written in CSS as `light-dark()` and chosen by `color-scheme`.

### Primary
- **Redline** (`primary`; light `#c3321c`, dark `#ef6a4f`): breakpoint lines and flags, the drag handle, the active timeline stop and the progress line, the filled stretch of the ruler's edge and its thumb, focus rings and text selection.
- **Redline Ink** (light `#a32614`, dark `#ff8f75`): red used as text, such as the quoted "mobile-first" in the title, flag labels and the current width tick. It is a darker (or, in dark mode, lighter) step of Redline so text keeps AA contrast.

### Neutral
- **Vellum** (light `#f4f2ec`, dark `#16171a`): the page ground, under a 24px grid of graphite at about 4% opacity.
- **Vellum Shade** (light `#e9e6dc`, dark `#23252a`): inline code chips and hover fills.
- **Sheet** (light `#fffefb`, dark `#1c1e22`): raised surfaces such as buttons, the meaning box, keycaps and the specimen frame.
- **Graphite** (light `#1f2126`, dark `#e9e6df`): text, and in light mode all structural rules.
- **Soft Graphite** (light `#555860`, dark `#a9a7a0`): secondary text such as hints, status details, era subtitles and milestone labels.
- **Pencil Line** (light `#cbc6b9`, dark `#3c3f45`): hairlines on controls, minor ruler ticks and pill borders.
- **Rules** (dark only: `#4a4d54` for structural borders, `#8a8c92` for ruler ticks, the timeline line and stop rings): in light mode both are Graphite.
- **Code Ground** (light `#1f2126`, dark `#0e0f11`) with **Code Text** (`#ecebe6`): the key-lines block, always dark in both modes.

### Named Rules
**The One Redline Rule.** Red marks a measurement or the current position: a breakpoint, the handle, the active stop, the current width. It is never decoration, never a background area, never a heading colour.

**The Night Rules Rule.** In dark mode, structural borders drop to the muted rule colours; only text keeps full-strength ink.

## Typography

**Display Font:** Bricolage Grotesque (with Atkinson Hyperlegible Next, sans-serif)
**Body Font:** Atkinson Hyperlegible Next (with system-ui)
**Label/Mono Font:** Martian Mono (with ui-monospace)

**Character:** A characterful grotesque with ink traps for the years and headings, a legibility-first sans for reading, and a technical mono kept to the numbers you measure with.

### Hierarchy
- **Display** (800, 3.5rem; 2.75rem on narrow screens, line-height 1, -0.04em): the era year in the notes, in Redline.
- **Headline** (700, 1.625rem, 1.15, -0.02em): the era title. The masthead title uses 800 at 1.375rem.
- **Title** (700, 0.9375rem): note headings, the code caption and the sources heading.
- **Body** (400, 1rem, 1.5): era notes and the status line, at a measure of 65ch or less.
- **Label** (Martian Mono 600, 0.625–0.875rem, tabular numerals): ruler numbers, flag labels and width ticks.

### Named Rules
**The Mono Means Measurement Rule.** Martian Mono appears only on numbers you measure with (px widths, ruler marks, breakpoint labels) and in code. Running text is never mono.

## Layout

On wide screens the desk is two columns. The notes sit on the left (20–26rem, with their own scroll) and the stage fills the rest. The masthead runs above both and the timeline below. Under 900px it becomes one column: stage first, then the notes, with the timeline fixed to the bottom. Under 600px the fixed timeline keeps only its stops, and the milestones move into the notes as "Around this time".

The stage stacks a status line, the ruler, and the frame area. The ruler is 80px tall plus 21px for each row of breakpoint flags the era uses (up to 122px), so the status line sits close to the ruler it explains. The ruler has one fixed scale (`--s`, the room left of the grip divided by 1600, never above 1 and never below 0.5: a stage narrower than 800px keeps that scale and scrolls the ruler and frame sideways together, following the frame's edge as the width changes), noted at its end just left of the 1600 mark ("at 60%"), and the breakpoint guides and the frame share it: 0 to 1600 always spans the stage, a guide sits exactly where its breakpoint falls on the specimen, and nothing moves along the ruler while the width changes. Gutters are 24px (16px narrow). Inner gaps step through 4, 6, 10, 12, 18 and 22px. The bottom bar and page padding respect safe-area insets.

## Elevation & Depth

Flat, with one lift. Surfaces separate by tone (Vellum, Sheet) and by rules, never by shadow. The single exception is the specimen frame, which casts a soft shadow so the example page reads as a sheet lying on the table.

### Shadow Vocabulary
- **Specimen lift** (`box-shadow: 0 1px 2px var(--shadow-near), 0 10px 30px -12px var(--shadow-far)`; near is graphite at 8% in light, black at 35% in dark; far is 25% and 60%): the example frame only.

### Named Rules
**The Single Lift Rule.** Only the specimen casts a shadow. Controls, panels and the timeline stay flat.

## Shapes

Small, square-ish corners: 3px for keycaps and flags, 4px for buttons, the meaning box and the code block. Fully round shapes are reserved for the timeline: stop dots (50%) and milestone pills (13px). Structural edges are 2px rules: under the masthead, beside the notes and above the timeline. Controls use 1px Pencil Line hairlines. Milestones hang from 1px stems ending in a small rotated-square diamond on the timeline.

## Components

Instrument-precise: small, exact, numbers in mono, quiet until touched.

### Buttons
- **Shape:** gently squared (4px).
- **Theme toggle:** Sheet ground, a 1px Pencil Line border, Soft Graphite label; hover darkens the border and the text. It carries a 16px moon or sun icon and the mode it switches to. Under 600px it shows only the icon, with the name in its `aria-label`.
- **Step arrows:** borderless 48px columns at each end of the timeline, with a Vellum Shade fill on hover and Pencil Line when disabled.

### Ruler Flags (signature)
- **Style:** Martian Mono 600 at 0.625rem, on Vellum with a 1.5px Redline border and a 3px radius. They hang left of the line for `max-width` rules (arrow points left) and right for `min-width` rules (arrow points right). Fixed-width rules use Graphite instead of Redline.
- **State:** a rule that applies at the current width fills solid Redline with Sheet text, and its dashed guide line turns solid. Flags that would collide drop to a second row 21px lower. The ruler always reaches 1600, so no rule falls past its end.
- **Motion:** when the era changes, guides slide to their new positions and the arrows rotate between directions (600ms, exponential ease-out).

### Drag Handle (signature)
- A 2px Redline line down the frame's right edge, with a 10×44px Redline tab marked by two Sheet grip lines. The tab widens on hover and while dragging. On touch screens the hit area is 30px wide with an 18×56px tab.

### Timeline Stops
- **Style:** 20px circles with a 2px stroke on Vellum, the year in Bricolage 800 and the era name in small Soft Graphite text.
- **State:** past stops get a Redline ring. The current stop fills Redline, scales to 1.2 and gets a Vellum gap plus a Redline halo ring. A Redline progress line runs up to it (700ms ease-out).

### Milestone Pills
- **Style:** a Vellum pill with a 1px Pencil Line border, the year in mono and the label in Soft Graphite. Only the pill is a link; the stem never takes taps.
- **State:** Redline border and Redline Ink text on hover. On touch screens pills are 26px tall on 30px rows.

### Cards / Containers
- **Meaning box:** Sheet ground, a 1.5px rule border, 4px radius, 12×14px padding, holding the one sentence of what mobile-first means in that era.
- **Code block:** Code Ground in both modes with Code Text in Martian Mono at 0.6875rem, 4px radius, scrolling sideways.

### Inputs / Fields
- **Width input (in the ruler):** the ruler is the slider. Its rows, top to bottom: breakpoint flags, preset labels, numbers and marks. Each preset is a label with the width in Martian Mono and the device in Soft Graphite, on a Paper chip, with a 1px stem down to its width; labels alternate between two rows so close pairs (320 and 375) never collide, and a narrow ruler shows only the numbers (a number that would sit beside a preset's stem is left out). The ruler's bottom edge is the track: a dashed Soft Graphite stub below 320, a 3px Redline fill up to the current width, and a 14px Redline thumb ringed in Paper, straight above the frame's grip. Press or drag along the bottom of the ruler (within 8px of a preset, 16px on touch, it lands on the preset); click a label to jump. A visually hidden native range carries focus (a Redline ring round the thumb), the arrow keys (1px), Home and End, and the value for screen readers. There is no separate readout: the current preset turns Redline Ink.

### Navigation
- **Keyboard:** ← → step through eras from anywhere, including inside the example page.
- **Focus:** a 2px Redline outline with a 2px offset on every control.

## Do's and Don'ts

### Do:
- **Do** keep the shell wireframe; only the example page inside the frame wears a period look.
- **Do** reserve Redline for measurement and current position (The One Redline Rule).
- **Do** set every measurement and code sample in Martian Mono, and everything else in Atkinson or Bricolage.
- **Do** define every colour as a light/dark pair, and drop structural rules to the muted rule colours in dark mode.
- **Do** keep controls at least 24px tall, and larger on coarse pointers (26px pills, a 30px drag handle).

### Don't:
- **Don't** drift toward a slide deck: no big gradients, hero cards or marketing gloss.
- **Don't** add shadows to controls or panels; only the specimen frame lifts (The Single Lift Rule).
- **Don't** use red for headings, decoration or background areas.
- **Don't** let the shell imitate an era's style.

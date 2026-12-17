---
name: Dayana Jad, Cloud & DevOps portfolio
description: A space-grey brushed-aluminium laptop lid covered in die-cut vinyl stickers, with a cat emblem that glows while the real backend answers.
colors:
  al-hi: "#3a3c42"
  al-1: "#2b2d32"
  al-2: "#1f2024"
  ink: "#eeeef2"
  ink-2: "#b9bbc3"
  term: "#101114"
  vinyl-edge: "#fbfbfd"
  vinyl-white: "#f4f4f7"
  vinyl-ink: "#17171b"
  pink: "#ff6fae"
  pink-soft: "#ffd3e6"
  pink-deep: "#2a0f1e"
  ok-green: "#57e389"
  vinyl-green: "#136c34"
  tint-blue: "#d3e5ff"
  tint-apricot: "#ffe2b8"
  tint-mint: "#cff3dc"
  terraform-purple: "#6f3bb3"
  aws-navy: "#232f3e"
  aws-orange: "#ff9900"
  docker-blue: "#1d63ed"
  linux-yellow: "#ffd23f"
  linkedin-blue: "#0a66c2"
  school-black: "#0b0b0c"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Figtree, system-ui, sans-serif"
    fontSize: "clamp(3.2rem, 7vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Bricolage Grotesque, Figtree, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 5vw, 3.8rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Bricolage Grotesque, Figtree, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 2.4vw, 1.75rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "clamp(1.1rem, 1.7vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 600
    lineHeight: 1.4
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.92rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "-0.01em"
    fontFeature: "tnum"
rounded:
  chip: "10px"
  node: "12px"
  sticker: "16px"
  card: "18px"
  panel: "22px"
  sheet: "24px"
  lid: "28px"
  pill: "999px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 3rem)"
  section: "clamp(4.5rem, 10vw, 8.5rem)"
  grid-gap: "clamp(0.6rem, 1.2vw, 1.1rem)"
  sticker-pad: "0.9rem 1.15rem"
components:
  sticker:
    backgroundColor: "{colors.vinyl-white}"
    textColor: "{colors.vinyl-ink}"
    rounded: "{rounded.sticker}"
    padding: "0.9rem 1.15rem"
  sticker-name:
    backgroundColor: "{colors.pink-soft}"
    textColor: "{colors.pink-deep}"
    rounded: "{rounded.sticker}"
    typography: "{typography.display}"
  sticker-button:
    backgroundColor: "{colors.vinyl-white}"
    textColor: "{colors.vinyl-ink}"
    rounded: "{rounded.sticker}"
    padding: "0.75rem 1.2rem"
  project-sticker:
    backgroundColor: "{colors.vinyl-white}"
    textColor: "{colors.vinyl-ink}"
    rounded: "{rounded.card}"
    padding: "1.15rem 1.3rem 1.2rem"
  chip:
    rounded: "{rounded.pill}"
    padding: "0.2rem 0.6rem"
    typography: "{typography.label}"
  status-pill:
    backgroundColor: "{colors.term}"
    textColor: "{colors.pink-soft}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1rem"
  readout:
    backgroundColor: "{colors.term}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    typography: "{typography.mono}"
  input:
    backgroundColor: "{colors.al-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.node}"
    padding: "0.7rem 0.85rem"
---

# Design System: Dayana Jad, Cloud & DevOps portfolio

## Overview

**Creative North Star: "The Sticker Laptop Lid"**

The page is Dayana's own laptop lid. The ground is brushed aluminium: a soft radial light falloff over a fine horizontal grain (1px lines every 3px). Everything that matters sits on it as a die-cut vinyl sticker, and each sticker stands for something actually built, earned or running. The laptop has one finish, space grey: the site is dark only. A second, light finish was built and then removed at Dayana's request, so the world is single-finish by decision.

The lid has one live element. In the middle sits a cat emblem that glows pink only while the real backend answers, and a status pill under it shows the live readout. Below the lid, the page is a series of fixed stations (Work, Projects, Journey, This site, Contact) on the same aluminium. The sticker vocabulary carries through them: project stickers on a backing sheet, sticker chips in the toolbox, sticker buttons. A terminal-dark readout surface holds the live data. The world rejects the standard developer portfolio of a dark hero with project cards.

**Key Characteristics:**
- Space-grey brushed aluminium ground, dark only, with no theme toggle.
- Die-cut stickers with thick white kiss-cut borders, small rotations, soft lifted shadows and a corner that peels on hover.
- Hot pink is reserved for live signals and focus. Brand colours appear only on their own stickers.
- Mono type only for live data and code.
- One authored SVG arrow set and no glyph icons.

## Colors

Neutral metal and near-white vinyl carry the page. Saturated colour appears only where a sticker earns it.

### Primary
- **Live Pink** (#ff6fae): the lit emblem's face and glow, the focus outline, the input focus border and caret, text selection, link underlines, and the pet-cat sticker.
- **Sticker Pink** (#ffd3e6): the name sticker's vinyl, the lit status-pill text, and pink as one tint among the diagram nodes (React box, RDS node).
- **Pink Ink** (#2a0f1e): text on pink vinyl, and selection text.

### Neutral
- **Space Grey ramp** (#3a3c42 highlight, #2b2d32 mid, #1f2024 base): the lid and ground. Ink #eeeef2, secondary ink #b9bbc3.
- **Terminal** (#101114): readouts and evidence panels.
- **Vinyl White** (#f4f4f7) with **Kiss-cut Edge** (#fbfbfd) and **Vinyl Ink** (#17171b): the default sticker.

### Tertiary (sticker tints and brand vinyl)
- **Tints:** Blueprint Blue (#d3e5ff), Apricot (#ffe2b8) and Mint (#cff3dc) mark projects and diagram tiers.
- **Brand vinyl:** Terraform Purple (#6f3bb3), AWS Navy (#232f3e) with AWS Orange (#ff9900), Docker Blue (#1d63ed), Linux Yellow (#ffd23f), LinkedIn Blue (#0a66c2) and 42 Black (#0b0b0c). Each appears only on its own sticker.
- **OK Green** (#57e389): the "up" status dot, healthy log lines and the outcome segment of the label strip. **Vinyl Green** (#136c34) is the same signal printed on light vinyl, used for finished-project status on project stickers.

### Named Rules
**The Reserved Pink Rule.** Hot pink (#ff6fae) marks things that are alive or focused: the lit emblem, the focus ring, selection, the caret and link underlines. The pet-cat sticker is the user's own exception ("pink and cats"). Sticker Pink (#ffd3e6) belongs to the name sticker. No other surface becomes pink just to decorate.

**The Brand-on-its-own-Sticker Rule.** A tech brand's colour appears only on that brand's sticker. It never tints a section, a heading or a control.

**The One Finish Rule.** The lid is space grey, and only space grey. The site is dark only by decision, so new surfaces add no light theme, no `[data-theme]` selectors and no finish toggle.

## Typography

**Display Font:** Bricolage Grotesque (variable 200–800, self-hosted), falling back to Figtree and system-ui. It is chunky and friendly at weight 800, with tight tracking. It is the sticker-print voice.
**Body Font:** Figtree (variable 300–900, self-hosted), falling back to system-ui. It is plain and warm.
**Mono Font:** JetBrains Mono 500 (self-hosted) with tabular numbers. It is used only for live data and code.

### Hierarchy
- **Display** (800, clamp 3.2–6rem, line-height 0.9, -0.04em): the name on the name sticker only.
- **Headline** (800, clamp 2.2–3.8rem, -0.035em, max 20ch): station titles. A sub-station title uses clamp 1.8–2.6rem.
- **Title** (700, clamp 1.4–1.75rem): headings inside stations. Sticker and project titles use 1.15–1.5rem.
- **Lead** (400, clamp 1.1–1.3rem, line-height 1.55, max 62ch, secondary ink): intro paragraphs.
- **Body** (400, 1.0625rem, line-height 1.6): running text, at most 62–64ch.
- **Label** (600, 0.78–0.95rem): meta lines, chips, the label strip and diagram labels. They use sentence case without letter-spacing.
- **Mono** (500, 0.8–0.92rem, -0.01em, tabular): the status pill, the readout rows, the raw JSON, console logs, diagram CIDR labels and inline `code`.

### Named Rules
**The Mono Means Live Rule.** If it isn't data a machine produced or code a person types, it isn't set in mono.

## Layout

- **Lid:** fills the first viewport (min-height 100svh), with a 28px rounded top, inset clamp(0.5rem, 1.6vw, 1.5rem) from the window. A hinge bar sits centred on its bottom edge. Content max width is 1360px.
- **Lid grid:** a strict 12-column by 6-row grid of named areas. Every sticker has a seat. On desktop, a few stickers overlap their neighbours on purpose with negative margins. The grid drops to 6 columns at 1080px or less. At 760px or less it becomes a **mini lid**: a framed, rounded 6-column lid with its own hinge that fits on about one phone screen, with fewer stickers (first terminal, how this site runs and LinkedIn are hidden; that information lives in Journey, This site and Contact). Stickers there still overlap and tilt, placed with explicit grid rows and columns. Never stack the lid into a single column.
- **Stations:** max width 1180px, top padding `section` (clamp 4.5–8.5rem), side padding `gutter` (clamp 1.25–3rem). The two-column layouts (work, evidence, site, contact, toolbox) collapse to one column at 760px or less.
- **Rhythm:** the grid gap is clamp(0.6–1.1rem). Sub-headings sit 3.5rem above their content and 1rem below their heading. On the backing sheet, project stickers in the big row are offset vertically (2.25rem and 0.75rem) so that it reads as stuck by hand.

## Elevation & Depth

The depth is physical: stickers sit slightly above the metal and lift as they peel. Panels on the metal are flat and tonal (a translucent white `panel` fill with a 1px `line`). Only vinyl casts shadows.

**Shadow Vocabulary**
- `shadow` (`0 1px 0 rgb(0 0 0/.25), 0 8px 18px -6px rgb(0 0 0/.7)`): every resting sticker, chip sticker, node and backing sheet.
- `shadow-lift` (`0 2px 0 rgb(0 0 0/.2), 0 22px 32px -10px rgb(0 0 0/.75)`): hovered or focused stickers, and the start of the landing animation.
- **Lid bevel:** `inset 0 1px 0 rgb(255 255 255/.22)` along the lid's top edge.
- **Emblem glow:** `drop-shadow(0 0 14px rgb(255 111 174/.95)) drop-shadow(0 0 48px rgb(255 111 174/.6))`, breathing on a 4.5s cycle, only while the API is up.

### Named Rules
**The Only Vinyl Casts Shadows Rule.** Panels, forms and readouts are flat. Shadows belong to things that are physically stuck on.

## Shapes

- **Kiss-cut border:** a thick #fbfbfd border on every sticker. It is 6px by default, 8px on the name sticker, 7px on the AWS badge, 5px on buttons and small projects, and 4px on chips and nodes.
- **Radii:** 10px chips, 12px nodes and the spec label, 16px stickers, 18px project stickers and readouts, 22px the diagram panel, 24px the backing sheet, 28px the lid, and fully round pills. The AWS sticker is a circle. The pet-cat sticker is a rounded head shape.
- **Rotation:** each sticker carries its own `--r`, between -6° and 7°. On hover it straightens to 40% of that.
- **Dashed lines** mean "printed" or "not yet": the VPC boundary, the hop line, meta dividers, and the outlines of "learning next" chips that are still on the backing.
- **Arrows:** one authored SVG set (`out` and `right`), with a 1.8 stroke and round caps, sized at 0.95em.

## Components

**Sticker.** The core unit. It is a vinyl colour inside a white kiss-cut border, with radius 16px, the resting `shadow` and its own rotation. It lands on load from 28px above, at a scale of 1.08 and rotated a further 10°, staggered 70ms by the order it was earned (`--i`). On hover or focus it straightens, rises 5px, takes `shadow-lift`, and its bottom-right corner peels to 30px, showing the paper back. Round stickers (AWS, cat) and the song sticker don't peel. A `div` sticker is a decoration and uses the default cursor.

**Name sticker.** The largest sticker, in Sticker Pink with Pink Ink and an 8px border. It carries the name in Display, the role in 700 display type, the pitch, and an availability line under a dashed divider. It doesn't play the landing animation.

**Sticker button.** A white sticker with a 5px border, 700 weight at 1rem, and a trailing arrow. It is the page's only button style ("See my work", "Read the Terraform on GitHub", "Send message"). When disabled, it uses the not-allowed cursor.

**Project sticker.** Sits on the backing sheet. It has a 6px border (5px when small) and an 18px radius. The big row is tinted blue, apricot and mint. A meta line in Label weight sits under a dashed divider, and finished status shows in OK Green. On hover or focus-within, it straightens and lifts 4px.

**Chips.** Text chips are pills with a 1.5px currentColor outline. Toolbox chips are mini stickers (4px border, 10px radius, rotated, with shadow): blue for labs, black for 42 KL, and dashed with no fill for "learning next".

**Label strip.** The one label grammar: an inline strip of segments split by 1px rules on the `panel` fill. The last segment shows the outcome in OK Green.

**Cat emblem and status pill.** The emblem is grey (#4a4c53) with a "zzz" when down, flickers while checking, and glows pink and breathes when up. The status pill is a dark translucent pill (rgb(14 15 17/.85)) with a status dot (amber while checking, green with a glow when up, grey when down) and mono text.

**Readout.** A terminal panel (#101114, 18px radius, 1px white/.08 border) with a head row, mono `dt`/`dd` rows on a 7.5rem label column, text-button actions underlined in pink, and a collapsible raw-JSON block in pink-soft.

**Inputs.** 12px radius, a 1.5px `line` border, the aluminium base fill (#1f2024) and a pink caret. On focus, the border turns pink with a 3px pink ring at 30% opacity. On error, the border is #ff6b6b with error text in #ff8f8f. When disabled, the fieldset drops to 60% opacity.

**Architecture diagram.** Nodes are small stickers (4px border, 12px radius) tinted by tier: apricot for the edge, blue for public, mint for the app, pink for the DB, and pale grey for side services. A dashed VPC boundary holds them, labelled in mono.

## Do's and Don'ts

### Do:
- **Do** put every new proof on a sticker with a white kiss-cut border (4–8px #fbfbfd), its own rotation, and `shadow` that lifts to `shadow-lift` on hover.
- **Do** keep hot pink (#ff6fae) for the live emblem, focus, selection, the caret and link underlines.
- **Do** set live data and code in JetBrains Mono with tabular numbers, and nothing else.
- **Do** use the authored `Arrow` SVG for every "opens elsewhere" or "flows into" cue.
- **Do** design every new surface for the space-grey finish only. The site is dark by decision.
- **Do** honour `prefers-reduced-motion`: no landing, breathing or flicker animations.

### Don't:
- **Don't** let a brand colour leave its own sticker.
- **Don't** add shadows to panels, forms or readouts. Only vinyl casts shadows.
- **Don't** add uppercase, letter-spaced kicker or eyebrow labels above titles. Labels use sentence case at 600 weight.
- **Don't** use text glyph arrows (↗ →) or icon-font icons.
- **Don't** add a light theme, a `[data-theme]` switch or a finish toggle.
- **Don't** fall back to a dark hero with a grid of identical project cards.

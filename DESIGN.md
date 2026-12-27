---
name: La vitrina — portafolio de Michael Steven Velásquez
description: Una vitrina de fieltro y latón donde las apps son las piezas expuestas.
colors:
  felt: "#1f3b33"
  felt-2: "#2b4c42"
  felt-deep: "#0f1a16"
  felt-edge: "#16302a"
  brass: "#c9a45c"
  brass-hi: "#ecd396"
  brass-lo: "#8f6c2d"
  brass-ink: "#4a3510"
  card: "#e9ece4"
  card-2: "#dfe3d8"
  ink: "#12241d"
  ink-2: "#3a4f45"
  on-felt: "#e9ece4"
  on-felt-2: "#b6c6bb"
  thread: "#d8cfb4"
  lamp-on: "#e39a2d"
typography:
  plaque-name:
    fontFamily: "Bricolage Grotesque Variable, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2rem, 5.2vw, 4.25rem)"
    fontWeight: 760
    lineHeight: 1
    letterSpacing: "-0.02em"
  section-title:
    fontFamily: "Bricolage Grotesque Variable, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.5vw, 3.25rem)"
    fontWeight: 760
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  case-title:
    fontFamily: "Bricolage Grotesque Variable, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 2.6vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.1
  body:
    fontFamily: "Bricolage Grotesque Variable, Segoe UI, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label-mono:
    fontFamily: "Red Hat Mono Variable, ui-monospace, Cascadia Mono, monospace"
    fontSize: "0.88rem"
    fontWeight: 500
    lineHeight: 1.3
rounded:
  plaque: "8px"
  button: "10px"
  case: "14px"
  icon: "23%"
  label: "6px"
spacing:
  gutter: "clamp(1rem, 4vw, 2.5rem)"
  rail: "3.5rem"
  section: "clamp(4.5rem, 10vw, 7.5rem)"
  page-max: "1240px"
components:
  button-brass:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.brass-ink}"
    rounded: "{rounded.button}"
    padding: "0.7rem 1.25rem"
    height: "3rem"
  button-line:
    backgroundColor: "rgba(15, 26, 22, 0.35)"
    textColor: "{colors.on-felt}"
    rounded: "{rounded.button}"
    padding: "0.7rem 1.2rem"
    height: "3rem"
  plaque:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.brass-ink}"
    rounded: "{rounded.plaque}"
  museum-label:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.label}"
  piece-tag:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
---

# Design System: La vitrina

## Overview

**Creative North Star: "La vitrina del taller"**

The portfolio is a lit display case in a workshop. Green felt lines the back, brass plaques carry names, and each app sits on a wooden shelf with a cardstock tag hanging from a thread. The visitor is not reading a CV; they are walking past a case of things someone made, and picking one up opens its sheet.

The apps are the protagonists. Everything else (the name plaque, the experience label, the contact plaque) uses the same materials so the page reads as one object, not a template with sections. Copy is short and factual; status is shown by a lamp, never by a number or a bar.

**Key Characteristics:**
- Four materials only: felt, brass, cardstock, glass.
- Real app icons and real screenshots, never mockups or phone frames.
- One signature motion: the shelf icon morphs into the sheet icon (View Transition).
- Status as a lamp: lit, half-lit, outline.
- Spanish, first person, no filler.

## Colors

Felt greens carry the page; brass is reserved for names, actions and the rail; cardstock carries reading text that needs dark-on-light.

**The Brass Is Metal Rule.** Brass always uses the raster texture (`/material/laton.webp`) over `--brass`, with an engraved text-shadow. Never a flat gold fill or a CSS gradient pretending to be metal.

**The Ink On Card Rule.** Long reading text (experience, facts) sits on `--card` in `--ink`. Text directly on felt is limited to `--on-felt` headings and `--on-felt-2` short lines.

## Typography

Bricolage Grotesque Variable does all the talking, using its width axis: names on brass are condensed (`font-stretch: 88%`, weight 760). Red Hat Mono is only for labels, status words, sizes and counters, with tabular numerals.

**The Scale Not Color Rule.** Hierarchy comes from size and weight, never from coloring headings differently.

## Layout

One centered column capped at 1240px with a fluid gutter. Sections are separated by large vertical space (`clamp(4.5rem, 10vw, 7.5rem)`), not by rules or cards. The sticky brass rail is 3.5rem tall and anchor scrolling accounts for it.

Shelves are CSS grids of `minmax(9.75rem, 1fr)` columns (10.5rem in the lead case). The plank runs wall to wall on every row, even an incomplete one. On phones the grid drops to two columns; nothing scrolls sideways except the screenshot carousel, which aligns with the page edge.

## Elevation & Depth

Depth is physical: plaques and buttons have inset highlights on top and a darker inset edge below, plus a soft cast shadow. The case has a diagonal glass reflection. Icons sit on a lit stage and cast a shadow on the plank. There are no floating glass panels or blurred backdrops.

## Shapes

Icons are rounded squares at 23% radius. Plaques 8px, buttons 10px, cases 14px, cardstock 6px. Screws are 0.7rem brass circles with a slot. Tags have a punched hole and hang at a small per-index tilt.

## Components

- **Plaque:** brass raster, engraved text, four screws. Used for the name (hero), the contact block and the 404.
- **Case:** a felt-backed section with a title, a hint, a glass reflection and shelves.
- **Piece:** a link holding the icon on its stage, the plank, and the hanging tag with name and status lamp.
- **Status lamp:** green (Disponible), lit amber (Beta), half (En desarrollo), outline (Prototipo), with the mono label beside it.
- **Brass button / line button:** 3rem minimum height. Brass for the primary action (download APK, email), line for secondary (code, copy).
- **Museum label:** cardstock with two pins for the experience entry.
- **Carousel:** scroll-snap track of real screenshots, brass prev/next, mono counter, arrow keys.

## Do's and Don'ts

- Do use the app's real icon and real screenshots taken from the running app.
- Do mark every app with one status lamp in the same place.
- Do keep the icon morph as the only page-level motion, and honor reduced motion.
- Don't add skill bars, percentages, counters or invented metrics.
- Don't frame screenshots in fake phones or devices.
- Don't introduce a fifth material or a new accent color.
- Don't publish employer code, screens, client documents or internal names.

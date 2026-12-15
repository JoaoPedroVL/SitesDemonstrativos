---
name: João Pizzaria
description: Editorial dark pizzeria home — the pizza assembles itself as you scroll.
colors:
  ink: "#14140F"
  ink-raised: "#1B1C16"
  ink-deep: "#26271F"
  cream: "#FFF9E1"
  green: "#2D5F4D"
  green-deep: "#204535"
  coral: "#EA524A"
  coral-ink: "#9C2B26"
  navy: "#232F5D"
  print-paper: "#FFFFFF"
  print-ink: "#111111"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.7rem, 5.4vw, 5.2rem)"
    fontWeight: 500
    lineHeight: 0.96
    letterSpacing: "-0.05em"
  hero:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(3rem, 6.2vw, 5.8rem)"
    fontWeight: 500
    lineHeight: 0.93
    letterSpacing: "-0.058em"
  accent:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "1em"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  label:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.18em"
  meta:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  small:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "0.86rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  body-sm:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  lead:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  stat:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.02em"
  craft-stat:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "clamp(2.1rem, 3.3vw, 3rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "-0.03em"
  quote:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "clamp(1.9rem, 3.5vw, 3.15rem)"
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  quote-compact:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "clamp(1.55rem, 2.5vw, 2.35rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  display-mobile:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.7rem, 12.2vw, 4rem)"
    fontWeight: 500
    lineHeight: 0.93
    letterSpacing: "-0.058em"
  assembly:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 5.2vw, 5.1rem)"
    fontWeight: 500
    lineHeight: 0.94
    letterSpacing: "-0.055em"
  assembly-tablet:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 8vw, 3.6rem)"
    fontWeight: 500
    lineHeight: 0.94
    letterSpacing: "-0.055em"
  assembly-mobile:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "2.1rem"
    fontWeight: 500
    lineHeight: 0.94
    letterSpacing: "-0.055em"
  closing:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(3rem, 7.4vw, 7rem)"
    fontWeight: 500
    lineHeight: 0.9
    letterSpacing: "-0.058em"
  closing-mobile:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(3rem, 14vw, 4.4rem)"
    fontWeight: 500
    lineHeight: 0.9
    letterSpacing: "-0.058em"
  footer-wordmark:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(3.2rem, 7vw, 6.2rem)"
    fontWeight: 600
    lineHeight: 0.8
    letterSpacing: "-0.062em"
  drawer:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.8rem, 8vw, 2.6rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.045em"
rounded:
  hairline: "2px"
  pill: "999px"
spacing:
  xs: "0.6rem"
  sm: "1rem"
  md: "1.5rem"
  lg: "clamp(2rem, 6vw, 7rem)"
  section: "clamp(5rem, 10vw, 9rem)"
  gutter: "clamp(1.25rem, 4.4vw, 4.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 1.5rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
    padding: "0 1.5rem"
    height: "3rem"
  filter-chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.55rem 1rem"
  dish-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.hairline}"
    padding: "1.25rem 0.75rem"
---

# Design System: João Pizzaria

## Overview

**Creative North Star: "The Open Oven"**

The page is built like the inside of a wood-fired oven at night: a slate field with the pizza lit at the center, cream type cut like a poster, and heat released only where the visitor can act. Nothing is boxed into cards. Content is set in rules and columns like a menu pinned to the wall, and the black field is allowed to breathe between chapters.

The system treats the client's film as architecture, not decoration. The sticky assembly section turns scroll into the ingredient that puts the pizza back together; every other section is arranged around that one mechanism. Material language is dry and matte: hairline rules, flat fills, no glossy panels.

**Key Characteristics:**
- Slate first: the base is near-black, and cream is the ink, not the background.
- Coral is a verb: it appears only on actions, prices, and the single emphasized word.
- Bricolage Grotesque carries the voice; Instrument Serif italic is a whisper, never the whole sentence.
- Full-bleed imagery from the film, framed by rules instead of cards.
- Quiet motion: reveals, a drifting hero plate, and one scroll-scrubbed film.

## Colors

A four-part palette supplied by the client, used as temperature: warm cream, cool navy shadow, green structure, coral heat.

### Primary
- **Forno Slate** (#14140F): page field, footer, and every dark scene. Slightly green-black, never pure #000.
- **Coral Heat** (#EA524A): the only action color. Primary buttons, the emphasized word in headlines, prices that need attention, the scroll progress bar.

### Secondary
- **Manjericão** (#2D5F4D): structural band (ticker), hover fill on menu rows, quote panel in the gallery. It is a surface, not a text accent on cream.
- **Deep Basil** (#204535): the testimonials field, one step darker so the green reads as depth rather than decoration.

### Tertiary
- **Cold Ash Navy** (#232F5D): a cool shadow tint inside the video and closing veils. Never a flat background.

### Neutral
- **Cream Ink** (#FFF9E1): primary type on dark, and the full background of editorial sections (story, menu, visit).
- **Raised Slate** (#1B1C16) and **Deep Slate** (#26271F): image wells and hover grounds, one step off the page field.
- **Coral Ink** (#9C2B26): the accessible darkened coral for small text on cream (prices, flags). Never use raw coral for small text on cream.
- **Hairlines**: `rgba(20,20,15,0.16)` on cream and `rgba(255,249,225,0.18)` on slate.

**The One Coral Rule.** Coral covers less than 8% of any viewport. If two coral elements compete in the same frame, one of them is wrong.

## Typography

**Display Font:** Bricolage Grotesque (with Segoe UI, system-ui)
**Body Font:** Bricolage Grotesque (same family, lighter role)
**Accent Font:** Instrument Serif italic (with Georgia)

**Character:** A tight, slightly eccentric grotesque that behaves like a poster face at display sizes and stays plain and readable at body sizes. The serif italic is the human aside — one phrase per headline, set in coral or cream, never a full sentence.

### Hierarchy
- **Hero** (500, `clamp(3rem, 6.2vw, 5.8rem)`, 0.93, -0.058em): the three-line promise, lower-left of the hero. Line breaks are intentional; do not let it auto-wrap into four.
- **Display** (500, `clamp(2.7rem, 5.4vw, 5.2rem)`, 0.96, -0.05em): section headlines, up to 13 characters per line.
- **Assembly title** (500, `clamp(2.4rem, 5.2vw, 5.1rem)`, 0.94): pinned over the film, two lines maximum.
- **Title** (600, 1.0–1.1rem, 1.2): dish names, craft items, chapter titles.
- **Body** (400, 1rem, 1.55; secondary 0.85–0.98rem, 1.5–1.62): paragraphs capped at 46–52ch.
- **Quote** (Instrument Serif, 400, `clamp(1.9rem, 3.5vw, 3.15rem)`, 1.06): testimonials and pull quotes only.
- **Label** (500, 0.72rem, 0.18em, uppercase): navigation meta, fact captions, map captions. Never below 0.72rem.

**The Serif Is a Whisper Rule.** Instrument Serif italic appears only as the last emphasized phrase of a headline or as a standalone quote. Roman Bricolage always carries the sentence.

## Layout

A 1440px max container (`width: min(1440px, 100% - 2 × gutter)`) with a fluid gutter of `clamp(1.25rem, 4.4vw, 4.5rem)`. The page alternates full-bleed dark scenes with cream editorial sections; there are no rounded page-level containers.

Page order: hero → ticker → assembly film → history → menu → gallery → voices → closing CTA → visit. The film comes second so the signature moment is found immediately after the first scroll.

- **Hero:** two-column grid (1.32fr / 0.68fr), headline bottom-left, supporting paragraph and actions bottom-right, facts row across the base above a hairline.
- **Story and menu:** asymmetric two-column heads (1.15fr / 0.85fr), then figure + craft list, or a two-column dish list with a shared top rule.
- **Assembly:** `340svh` tall, a `100svh` sticky frame. UI is a three-row flex column (meta, title/chapters, progress) over the full-bleed film.
- **Gallery:** three-column collage with the first and last images spanning both rows; one green quote panel occupies the middle cell.
- **Voices:** 0.9fr / 1.1fr split, heading and counter left, quote stage right.
- **Visit:** three columns (heading, info list, map tile), collapsing to one column below 900px.

Breakpoints: 1100px (desktop nav → drawer), 900px (two-column sections stack), 640px (single column, tighter section padding, floating WhatsApp becomes a circle).

## Elevation & Depth

Flat by default. Depth comes from tonal layering (slate → raised slate → cream) and photographic shade, not from drop shadows. Shadows exist in exactly two places: the floating WhatsApp button and the map pin, both as ambient lift over imagery. Rules and hairline borders do the work that cards usually do.

**The Hairline Rule.** If a boundary is needed, draw a 1px rule at 16–18% opacity. Do not wrap content in a shadowed card.

## Shapes

Corners are either nearly square (2px on images, panels, and the map tile) or fully round (999px pills for every button, filter, icon button, and avatar). Nothing in between. Images are cropped hard to the frame with `object-fit: cover`; the only decorative geometry is the circular pin and the circular avatar discs.

## Components

### Buttons
- **Shape:** pill (999px), min-height 3rem (2.5rem small, 3.5rem large).
- **Primary:** coral fill, slate text, arrow icon that nudges 3px on hover; hover inverts to cream.
- **Ghost:** transparent with a cream hairline border; hover fills cream and flips text to slate.
- **Icon buttons:** 2.85rem circle, cream hairline, hover fills cream.

### Filter Chips
- Transparent with a dark hairline on cream; active state is a solid slate pill with cream text. Horizontal scroll on mobile with the scrollbar hidden.

### Dish Rows
- Two-column list on a shared hairline grid. Each row: name + optional flag, description, right-aligned price in coral ink. Hover fills the row with green, flips text to cream, and indents it 0.4rem.

### Navigation
- Fixed header, transparent over the hero, then cream with a hairline and blur once scrolled. Desktop links are 0.8rem with an underline that scales from the right. Below 1100px the links move into a full-screen cream drawer with oversized numbered items.

### Signature: Scroll-Scrubbed Film
- Full-bleed `<video muted playsinline>` inside a sticky frame. Scroll progress is mapped in reverse (`currentTime = duration × (1 − progress)`) so the film starts with separated slices and assembles the pizza as the visitor scrolls down.
- Three chapters cross-fade at 0–34%, 34–72%, and 72–100%; a percentage counter and a coral progress line track the same value.
- The scrub stays live under `prefers-reduced-motion`: the visitor drives the motion with their own scroll, so it remains a deliberate interaction rather than an autoplay effect.

### Signature: Map Tile
- A real OpenStreetMap embed, filtered to dark grayscale (`grayscale(1) invert(0.92)`) so it sits in the palette. The address caption uses the serif face over a soft ink shadow, and the cream route bar turns coral on hover.

### Signature: Ticker
- Green band, uppercase 0.72rem cream text, coral dot separators. The loop runs and pauses on hover and focus; under reduced motion it slows to 48s rather than stopping.

## Do's and Don'ts

### Do:
- **Do** start dark and let cream sections arrive as a change of temperature.
- **Do** set large headlines with tight tracking (-0.05em to -0.058em) and intentional line breaks.
- **Do** keep coral for actions, prices, and exactly one emphasized phrase per headline.
- **Do** use hairline rules and the 2px/999px corner pair as the only boundaries.
- **Do** keep the film scrub under the visitor's control, so it still works when reduced motion is requested.
- **Do** keep functional labels at 0.72rem or larger.

### Don't:
- **Don't** introduce card grids with icon + title + paragraph.
- **Don't** use raw coral for small text on cream; use Coral Ink (#9C2B26).
- **Don't** set a full headline in Instrument Serif italic; the italic is an accent.
- **Don't** add gradients to text, hard drop shadows, or glass panels.
- **Don't** let the hero drift or entrance transitions run when the visitor asks for reduced motion; the ticker slows to 48s and the film stays scroll-driven.
- **Don't** add a kicker or eyebrow label above a headline that already says the same thing.

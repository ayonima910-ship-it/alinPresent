# DESIGN.md: Editorial Akademik

Reading this as: academic linear algebra presentation deck (16:9 stage) for university lecturers and students (16TKO3033), in a warm editorial mathematics textbook style, dial ENERGY 2 / RHYTHM 2 / MOTION 1.

## Dials

- **ENERGY:** 2 (Balanced: clear editorial framing, prominent mathematical proofs, disciplined hierarchy)
- **RHYTHM:** 2 (Consistent 16:9 folio frame with varied internal slide compositions across cover, split proof stage, and summary index)
- **MOTION:** 1 (Calm: hover/focus states and gentle step reveal without decorative loops; disabled under `prefers-reduced-motion`)

## Color Tokens

Core palette uses 2 primary colors (Academic Navy and Warm Paper/Charcoal neutral base) plus 1 deliberate Terracotta accent for correction notes (*Catatan Koreksi*) and active focal progress.

```css
:root,
[data-theme="light"] {
  --bg-outer: #EAE4D7;
  --bg-stage: #FAF7F0;
  --bg-surface: #F1ECE1;
  --bg-elevated: #FFFFFF;
  --ink-primary: #182232;
  --ink-secondary: #435063;
  --brand-primary: #1B3B6F;
  --brand-on-primary: #FAF7F0;
  --accent-terracotta: #9E3B24;
  --accent-surface: #FBF0EC;
  --border-rule: #D4CCC0;
  --border-strong: #9AA5B4;
}

[data-theme="dark"] {
  --bg-outer: #0E131B;
  --bg-stage: #151C28;
  --bg-surface: #1D2636;
  --bg-elevated: #232E42;
  --ink-primary: #F2EFE9;
  --ink-secondary: #B4C0D0;
  --brand-primary: #7BA7E8;
  --brand-on-primary: #0E131B;
  --accent-terracotta: #F08A6C;
  --accent-surface: #2B1D1E;
  --border-rule: #2C384E;
  --border-strong: #4B5D7A;
}
```

## Typography & Identity Motif

- **Serif Display (`--font-serif`):** `'Georgia', 'Cambria', 'Times New Roman', serif` for slide titles and Roman folio numbers, harmonizing visually with KaTeX Computer Modern notation.
- **Sans UI (`--font-sans`):** `'Segoe UI', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif` for readable Indonesian prose, navigation tabs, and control labels.
- **Identity Motif:** Monograph double-rule folio header (`BAB V · SUBBAB 1` through `BAB VI · SUBBAB 3`) with Roman chapter indices and `font-variant-numeric: tabular-nums` step counters.

## Design Rationale (R-31)

- **Color:** Warm archival paper (`#FAF7F0`) and deep slate ink (`#182232`) reduce projector glare in classroom presentations while ensuring WCAG AA contrast across light and dark modes.
- **Layout:** Asymmetric 34% problem rail + 66% progressive derivation grid fits both the prompt and 4-step proofs simultaneously inside 1600x900 without vertical scrolling.
- **Typography:** Classical serif headings paired with sans-serif UI labels distinguish theorem statements from presenter navigation controls.
- **Spacing:** Tighter card padding inside the 2-column derivation grid preserves breathing room around multi-row OBE matrices without clipping.
- **Elevation & Borders:** Flat hairline rules define structure on the stage; subtle shadow is reserved strictly for the outer 16:9 stage container and modal dialog.
- **Icons:** Minimal inline stroke glyphs convey navigation direction, theme polarity, keyboard help, and fullscreen state without decorative clutter.
- **Motion:** Brief opacity/border transitions mark newly revealed derivation steps without distracting from mathematical reading.

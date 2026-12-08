# AGENTS.md

## What this project is

An interactive, full-screen web presentation for Aljabar Linear (`16TKO3033`)
covering selected practice problems and solutions from **Bab V (Ruang Vektor)**
and **Bab VI (Ruang Hasil Kali Dalam)**. Built by a 4-member group for local
presentation only (no production deployment required).

## Source of truth & Scope

Authoritative lecture materials:

- `docs/materi/ALIN-5 2AB modif Nj.pdf` (Bab V: Ruang Vektor)
- `docs/materi/ALIN-6 2AB Modif Nj.pdf` (Bab VI: Ruang Hasil Kali Dalam)

Problem sets and reference solution slides:

- `docs/soal/ruangVektor/` and `docs/solusi/ruangVektor/`
- `docs/soal/ruangHasilKaliDalam/` and `docs/solusi/ruangHasilKaliDalam/`

### Problem selection rules

1. **Only use problems from `docs/soal/`.** Do not include end-of-chapter
   exercises (`Latihan Bab 5` or `Latihan Bab VI`) from the PDFs.
2. **Only cover subchapters that have lecture material in the PDFs AND a
   solution.**
   - **Bab V (`ruangVektor`) — 1 problem per subchapter:**
     - *Sifat Ruang Vektor* (material in `ALIN-5`; solutions for no. 1–5 in `docs/solusi/ruangVektor/`)
     - *Kombinasi Linier* (material in `ALIN-5`; solution for no. 1 in `docs/solusi/ruangVektor/`)
     - *Membangun dan Bebas Linier* (material in `ALIN-5`; no reference image in `docs/solusi/ruangVektor/` — derive the solution directly from `ALIN-5` definitions/OBE)
     - *Basis dan Dimensi* (material in `ALIN-5`; no reference image in `docs/solusi/ruangVektor/` — derive the solution directly from `ALIN-5` definitions/theorems)
     - *Ruang Baris, Kolom, dan Nol* (material in `ALIN-5`; no reference image in `docs/solusi/ruangVektor/` — derive the solution directly from `ALIN-5` OBE/transpose method)
     - *Rank dan Nulitas* (material in `ALIN-5`; no reference image in `docs/solusi/ruangVektor/` — derive the solution directly from `ALIN-5` homogeneous system/OBE method)
   - **Bab VI (`ruangHasilKaliDalam`) — 1 problem per subchapter:**
     - *Hasil Kali Dalam* (material in `ALIN-6`; solutions for no. 1–6 in `docs/solusi/ruangHasilKaliDalam/`)
     - *Sudut, Keortogonalan pada Ruang Hasil Kali Dalam dan Basis Ortonormal* (material in `ALIN-6`; solutions for no. 1–4 in `docs/solusi/ruangHasilKaliDalam/`)
     - *Proses Gram-Schmidt* (material in `ALIN-6`; solutions for no. 1–5 in `docs/solusi/ruangHasilKaliDalam/`)
   - **Excluded:**
     - *Perubahan Basis* (`docs/soal/ruangHasilKaliDalam/` & `docs/solusi/ruangHasilKaliDalam/`) — excluded because its material is not in `ALIN-5 2AB modif Nj.pdf` or `ALIN-6 2AB Modif Nj.pdf`.
3. **Discuss strictly 1 problem per subchapter.** Where `docs/solusi/` already
   provides solutions, pick a problem that has a reference solution.
4. **Do not invent theorems, problem statements, or numbers** that are not in
   the PDFs, `docs/soal/`, or mathematically derived from them.

### Mathematical accuracy & correction notes

When a reference image in `docs/solusi/` contradicts `ALIN-5 2AB modif Nj.pdf`,
`ALIN-6 2AB Modif Nj.pdf`, or valid mathematics, **the PDF material and valid
mathematics win**. Present the mathematically valid solution **and** include a
concise correction note (*Catatan Koreksi*) explaining the mistake in the
original reference solution if that problem is selected.

Known errors in `docs/solusi/` to guard against:

- `ruangVektor` *Sifat Ruang Vektor* no. 1a: uses test point `t = (1, 0, 0)`, which
  does not satisfy `x + 2y - 3z = 2` (use e.g. `(2, 0, 0)`).
- `ruangVektor` *Kombinasi Linier* no. 1: writes `-3w + 3x = 4` instead of
  `-2w + 3x = 4` (final conclusion remains inconsistent).
- `ruangHasilKaliDalam` *Hasil Kali Dalam* no. 4b: distributes `^(1/2)` linearly
  across terms; norm must be computed via `||x||^2 = <x, x>` before taking the
  square root.
- `ruangHasilKaliDalam` *Proses Gram-Schmidt* no. 2: squares components inside
  the norm and allows negative `alpha, beta` (violating positivity); the valid
  solution is `alpha = beta = 2`.
- `ruangHasilKaliDalam` *Proses Gram-Schmidt* no. 3: normalizes with the
  Euclidean norm instead of the weighted inner product `<u, v> = u1v1 + 2u2v2 + 3u3v3`.
- `ruangHasilKaliDalam` *Proses Gram-Schmidt* no. 4: divides by `sqrt(12)` and
  `sqrt(180)` instead of multiplying by `sqrt(12)` and `sqrt(180)` (since
  `||y_2|| = 1/sqrt(12)` and `||y_3|| = 1/sqrt(180)`).

## Presentation format & interactivity

- **Full-screen presentation mode:** Viewport-fitted 16:9 stage with keyboard
  and button navigation; slide content must fit cleanly without vertical page
  scrolling.
- **Step-by-step reveal:** Solution derivations reveal one logical step at a
  time (keypress/click) so the presenter can walk through the proof or OBE
  progressively.
- **Tab filter:** Interactive chapter/subchapter filter tabs (Bab V vs. Bab VI,
  and per-subchapter quick navigation) so the presenter or audience can jump
  directly to any topic.
- **No interactive calculator:** Do not build custom vector/matrix calculators or
  sandbox solvers.
- **Team member slots:** Include a dedicated member section (e.g., on the cover
  or closing view) with **4 placeholder slots** (`Nama` and `NIM`) ready for the
  user to fill in manually.

## Language & terminology

All user-visible copy must be formal, academic **Bahasa Indonesia**. Keep
terminology consistent with `ALIN-5` and `ALIN-6`: *ruang vektor*, *subruang*,
*kombinasi linear*, *membangun*, *bebas linear*, *basis*, *dimensi*, *ruang
baris*, *ruang kolom*, *ruang nol*, *rank*, *nulitas*, *ruang hasil kali dalam*,
*ortogonal*, *ortonormal*, *proyeksi orthogonal*, *proses Gram-Schmidt*, *OBE*.

## Tech stack & layout

- **Stack:** Vite 6 + React 19 + TypeScript + KaTeX (`publicDir: false` in `vite.config.ts` so `docs/` is never exposed or bundled into `dist/`).
- Keep `docs/` strictly as read-only source material (never modify files inside `docs/`).
- Directory layout:
  - `DESIGN.md`: Visual direction tokens (*Editorial Akademik* light/dark palettes, typography, rationale).
  - `index.html`, `package.json`, `tsconfig.json`, `vite.config.ts`: Root application config.
  - `src/types.ts`, `src/styles/theme.css`: Data contracts and 16:9 presentation stage styles.
  - `src/data/slides.ts`: Verified 9 selected problems (6 Bab V, 3 Bab VI), step-by-step derivations, and 3 *Catatan Koreksi*.
  - `src/data/team.ts`: 4 editable team member slots (`Nama` & `NIM`).
  - `src/components/`: `HeaderNav.tsx`, `CoverSlide.tsx`, `ProblemSlide.tsx`, `SummarySlide.tsx`, `FooterControls.tsx`, `ShortcutsDialog.tsx`, `MathTex.tsx`, `ErrorBoundary.tsx`, `Icons.tsx`.
  - `scripts/`: `verify-math.mjs` (mathematical & scope assertions) and `verify-ui.mjs` (headless Edge layout & click-through verification).
  - `docs/`: Read-only lecture PDFs, problem images, and reference solution images.

## Local preview

This project is intended for **local execution only** (no deployment setup required). Run the local presentation server with:

```powershell
npm install
npm run dev
```

*(Jika menggunakan lingkungan RTK, awali dengan `rtk npm install` lalu `rtk npm run dev`. Untuk verifikasi tambahan: `npm test` menjalankan uji matematis, `npm run build` membangun `dist/`, dan `npm run verify:ui` menguji tampilan 16:9 di Microsoft Edge headless.)*

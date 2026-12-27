# Design system

## Direction: "Billboards on the road"

The site belongs to a game developer, so the games are the loudest thing on it. Everything
else is near-black, white and quiet, and gets out of the way of the screenshots. Roughly 70%
dark gaming portfolio, 20% premium minimal, 10% futuristic detail.

The one bold move is the hero: a road through a procedural landscape, rendered live on the
visitor's device, with the most-played games standing beside it as billboards. The rest of
the page is disciplined around it.

Principles:

1. **The artwork is the color.** The palette is neutral charcoal so that thirteen very
   different screenshots can share a page. App stages use the app's own `tint`, dimmed.
2. **One accent, used for signal.** Electric green (`--signal`) marks the main action, the
   current thing (active section, current role) and the headline number. In a grid of games it
   appears only on hover.
3. **Every graphic is real.** The HUD numbers are measured by the renderer. The install
   split, meters, install bars and profiler are computed from `src/data.js`. Each data graphic
   has a text alternative. No skill percentages.
4. **Plates, not piles of cards.** Related facts share one plate split by 1px dividers
   (expertise, achievements, highlights, contact). Separate cards are for separate products.
5. **Plates over a scene.** The WebGL scene is fixed behind the page. The hero and contact are
   windows onto it; every other section is opaque, alternating `--paper` and `--paper-2`
   (`.section--alt`). The scene only renders while one of those windows is on screen.
6. **Motion with a job.** The name rises and the billboards settle once on load; sections fade
   up once; bars grow to their value; screenshots zoom 3.5% on hover. The scene is the only
   loop. Hover effects sit behind `(hover: hover)`, and everything stops under
   `prefers-reduced-motion`.

## Tokens (`src/styles/tokens.css`)

### Color

| Token | Dark (default) | Light | Use |
| --- | --- | --- | --- |
| `--paper` / `-2` | `#0b0d0d` / `#101313` | `#f3f5f4` / `#e9edeb` | Page, alternate sections |
| `--surface` / `-2` | `#171b1b` / `#222827` | `#ffffff` / `#e2e7e4` | Plates; tags, tracks and quiet buttons on them |
| `--ink` / `-2` / `-3` | `#f5f7f6` / `#b4bbb8` / `#8d9692` | `#0d1110` / `#414946` / `#59625e` | Text; all are at least 4.5:1 on every surface above |
| `--rule` / `--rule-strong` | `#252b2a` / `#3e4745` | `#d5dcd8` / `#aab4af` | Dividers and outlines |
| `--signal` / `-hover` | `#4be38a` / `#7cf0ab` | `#08703a` / `#0a5a30` | The accent |
| `--scene-line` / `--scene-light` / `--scene-strength` | `#71827c` / `#4be38a` / 0.5 | `#2c3633` / `#0a8a47` / 0.5 | Read by the WebGL scene; keep them hex |
| `--scrim` | alternate paper @ 82% | paper @ 86% | Plates over the scene (header, HUD, contact) |
| `--missing*` | `#ff00ff` / `#000` | same | Missing-texture checkerboard only |

Theme resolution: dark by default, whatever the system asks for. `html[data-theme]` is set before
paint by `public/index.html` from `localStorage.theme`, which the switch writes. The scene
watches `data-theme` and re-reads its colors.

### Type

One variable family, **Archivo**, used across its width axis instead of pairing fonts:

| Role | Width / weight |
| --- | --- |
| Name, headline numbers | 125% / 700–800 |
| Titles | `--wide` (118%) / 700 |
| Reading text, labels, buttons | 100% / 400–600 |
| HUD values | `--narrow` (88%) / 600, tabular figures |

Everything is sentence case. Scale: `--step--2` (12px) → `--step-0` (17px body) → `--step-5`
(headline number and "Get in touch"), fluid with `clamp()`. The hero name uses its own clamp.

### Space, shape and layout

4px base (`--space-1` … `--space-9`). Sections use `--section-y` (72–144px). Container max
88rem with a fluid gutter (16–48px). Corners grow with the object: `--radius-s` tags,
`--radius` buttons, `--radius-l` plates and screenshots.

Breakpoints (max-width): **1240** (more-apps shelf becomes a list), **1100** (desktop nav becomes
the Menu sheet; HUD stacks), **1000** (features stack; games two to a row), **900** (billboards
move above the name), **800** (timeline rail moves to the edge), **700** (one column),
**480**, **359**.

### Motion

`--ease-out` for entrances; `--dur-fast` 160ms (hover, press), `--dur` 260ms (UI), `--dur-slow`
700ms (reveals). Buttons press to 97%. Reveals: `data-reveal` goes on each card in a gallery (a
whole gallery is too tall to reach the observer's threshold on a phone), and on the plate itself
where cells share one, or its divider color shows as a slab before they fade in.

## The scene (`src/gl/terrain.js`)

Plain WebGL 1 and about 300 lines, with no Three.js (a 150 kB+ dependency for what is one
buffer and one shader). The terrain is a static grid of line segments (84 rows × 169 segments on
desktop, 56 × 109 under 700px) drawn with **one** `drawArrays` call. The vertex shader scrolls the
rows toward the camera, displaces them with 3-octave simplex noise, carves a flat road, and
computes fog, lighting and centre-line dashes. The fragment shader only mixes two colors.

- **Dynamic resolution:** if the smoothed frame interval exceeds 22ms, the render scale
  drops by 20% (floor 50%); after 6s of comfortable frames it climbs back.
- **Budget:** device pixel ratio capped at 2; `powerPreference: "low-power"`; the loop stops
  when neither the hero nor the contact section is on screen, and when the tab is hidden.
- **Fallbacks:** no WebGL → the plain backdrop stays and the HUD doesn't render. Context
  lost → the loop stops and resumes on restore. Reduced motion → one still frame, and
  the pointer and scroll are ignored.
- **Input:** pointer x/y moves the light and adds a little camera yaw/pitch; touch devices
  get a slow automatic drift instead; scroll progress lifts the camera toward the finale.

## Components

| Component | Notes |
| --- | --- |
| `Scene` | Fixed canvas; owns the renderer, theme/pointer/scroll/visibility wiring |
| `Header` | Floating bar; gets a blurred plate once scrolled. The blur is on the bar, not the header, or it would trap the fixed menu. Active section is a filled tab with a green mark. CSS scroll-progress line. Full-screen menu under 1100px |
| `SectionHead` | Number and name, wide h2, optional intro |
| `Hero` | Status line, name, roles, tagline, actions; `Billboards` (first three games, `aria-hidden`, one flat row under a CSS perspective); one HUD plate with two career numbers and the live `FrameReadout` |
| `About` | Large lede over one plate with the three kinds of work |
| `Work` | Company games as a gallery: 1 / 2 / 3 / 1 / 3 / 3. The 1st and 7th games are full-width features because their descriptions say what the owner built. If the order in `data.js` changes, revisit the `nth-child` rules in `Work.css`. Delisted games have no link |
| `IosConversion` | Closes the `Work` section: the conversion stages joined by a line, then the ten Terafort games on the App Store as `ProjectCard`s |
| `ProjectCard` | Screens on a stage, icon, title, text and store buttons. Portrait screens stand on the app's `tint` and run off its lower edge; a card without one shows a single wide shot |
| `Projects` | The five featured SK_Tech apps; the first leads at full width |
| `MoreApps` | The other five as a shelf, then `SoloProject` (Commando Shooting Stars) as a full-width feature |
| `Platforms` / `TechList` | Tags (`.tags` in `base.css`) for platforms and build tools |
| `Skills` | One plate, three groups to a row, skills as tags |
| `Achievements` | Downloads with the install split, then six numbers on the same plate |
| `Meter` | Before/after bars on a shared scale, with a hidden sentence for screen readers |
| `Shot` | 16:9 screenshot (9:16 with `portrait`), reserved size, blur-to-sharp load, missing-texture fallback |
| `Experience` | `Profiler` (years axis, bars from `lib/period.js`), then a timeline on a rail with the current role lit |
| `Contact` | Full-height finale over the scene; email, copy button and details on one plate |
| `Footer` | Legal bar, then the name set edge to edge into the bottom of the page |

## Static pages

`public/privacy-policy/index.html` and `public/terms-of-service/index.html` (palette and
type only; the text is legal copy and stays untouched) and `public/404.html` (missing-asset page on a scrolling magenta
checkerboard) copy the palette by hand and honour the saved theme. Keep them in step with
`tokens.css`.

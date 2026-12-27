# Design system

## Direction: "The console"

The site belongs to a game developer, so it is built around a game device. A 3D handheld,
modelled in code and rendered live on the visitor's machine, stands in the middle of the hero
and plays screenshots of the games the page is about. Around it: deep navy, electric lime,
oversized angular type and dashed construction lines.

Principles:

1. **Every section has its own composition.** Dashboard, staggered showcase, sideways device
   rail, store slab, list, sticker board, timeline, editorial spread, desk. No section is a grid of
   identical cards.
2. **The artwork is the color.** Navy and white stay quiet so that very different screenshots
   can share a page. The SK_Tech apps use their own `tint`, dimmed.
3. **One accent, used for signal.** Lime marks the main action, the current thing (active
   section, chosen game, current role) and headline numbers.
4. **Two shape languages.** Company games and the interface are square with one corner cut off
   (`--cut`). The SK_Tech apps, the phones and the iOS section are round, like the things they
   show. The difference keeps company work and personal work apart at a glance.
5. **Every graphic is real.** The hero readout is measured by the renderer. The install split,
   meters, install bars and profiler are computed from `src/data.js`. Each data graphic has a text
   alternative. No skill percentages.
6. **Motion with a job.** The console turns in once, then answers the pointer and the scroll.
   Pictures are uncovered once (`data-reveal="wipe"`), bars grow to their value. The console is the
   only loop. Hover effects sit behind `(hover: hover)`, and everything stops under
   `prefers-reduced-motion`.

## Tokens (`src/styles/tokens.css`)

### Color

| Token | Dark (default) | Light | Use |
| --- | --- | --- | --- |
| `--paper` / `-2` | `#080d1c` / `#0b1124` | `#eef1f8` / `#e3e8f3` | Page, alternate sections |
| `--surface` / `-2` | `#101a32` / `#1a2747` | `#ffffff` / `#d9e0ee` | Panels; tags and tracks on them |
| `--ink` / `-2` / `-3` | `#f5f7fa` / `#bcc5d8` / `#929bb0` | `#0a1024` / `#38425c` / `#535e79` | Text |
| `--rule` / `--rule-strong` | blue @ 16% / 38% | blue @ 16% / 40% | Dividers, outlines, dashed lines |
| `--signal` | `#a6ff00` | `#3c6300` | The accent where it is text or a thin mark |
| `--lime` / `-hover` / `--on-lime` | `#a6ff00` / `#c4ff57` / `#0a1204` | `#a6ff00` / `#95e600` / `#0a1204` | The accent as a fill, and the text on it. Never use `--lime` for text: it fails contrast in the light theme |
| `--haze` | blue @ 42% | blue @ 34% | Background glow |
| `--scene-shell` / `-dark` / `-lime` | see file | see file | Read by the WebGL console; keep them hex |
| `--frame` / `--frame-edge` | see file | see file | Device frames around the iOS screenshots |
| `--missing*` | `#ff00ff` / `#000` | same | Missing-texture checkerboard only |

Theme resolution: dark by default, whatever the system asks for. `html[data-theme]` is set before
paint by `public/index.html` from `localStorage.theme`, which the switch writes. The console
watches `data-theme` and re-reads its colors.

### Type

| Family | Role |
| --- | --- |
| **Tektur** (`--font-display`) | Names, titles, big numbers. Angular, drawn on a grid |
| **Sora** (`--font`) | Everything you read |
| **JetBrains Mono** (`--font-mono`) | Small measured data: the hero readout, dates, install tiers |

Scale: `--step--2` (12px) to `--step-0` (16px body) to `--step-5` (the largest section titles),
fluid with `clamp()`. The hero name uses its own clamp. Large titles may be uppercase, but
**never uppercase a title or menu that contains "iOS"**.

### Space, shape and layout

4px base (`--space-1` to `--space-9`). Sections use `--section-y` (72 to 160px). Container max
104rem with a fluid gutter (16 to 64px).

Don't put `clip-path` on a link or button: it cuts off the focus ring. Clip a child or a
pseudo-element instead.

Breakpoints (max-width): **1240** (desktop nav becomes the Menu sheet; keep `Header.js` and
`Header.css` the same), **1100** (hero, achievements and about restack), **1000** (showcase, iOS
rail, store and skills restack; the reel becomes a list), **900** (experience, contact, solo
project), **700 / 640** (phone layouts), **480**, **359**.

### Motion

`--ease-out` for entrances; `--dur-fast` 160ms (hover, press), `--dur` 260ms (UI), `--dur-slow`
700ms (reveals). `useReveal` looks for `data-reveal` once, on mount, so put it on containers that
stay on the page, not on items that are swapped or that sit off screen in a rail.

## The console (`src/gl/console.js`, `src/gl/mesh.js`)

Plain WebGL 1 with no Three.js (a 150 kB+ dependency for one buffer and one shader). `mesh.js`
builds the handheld from extruded outlines at start-up; there is no model file. Everything is drawn
with **one** `drawArrays` call; a material id per vertex picks the shading in the fragment shader.
The screen samples two textures and dissolves between them in blocks when the game changes.

- **Placement:** the canvas covers the hero, and the console is fitted to `.scene__anchor`, a plain
  element that CSS positions. Move the console by moving the anchor.
- **Dynamic resolution:** if the smoothed frame interval exceeds 22ms, the render scale drops by
  20% (floor 50%); after 6s of comfortable frames it climbs back. If the floor is barely faster,
  the browser is capping the frame rate, so the scene returns to full resolution (`nextScale`).
- **Budget:** device pixel ratio capped at 2; the loop stops when the hero is off screen.
- **Fallbacks:** no WebGL shows the screenshot flat and hides the readout. Context lost stops the
  loop and resumes on restore. Reduced motion draws one still frame per change and ignores the
  pointer and scroll.
- **Input:** the pointer tilts it, scrolling turns it, a click shows the next game. The canvas is
  `aria-hidden`; the list beside it has real buttons for the same thing.

## Components, in page order

| Component | Notes |
| --- | --- |
| `Header` | Pixel "SK" mark (`Mark`), nav with a lime marker under the active section, scroll-progress line, theme switch. Full-screen menu at 1240px and under |
| `Hero` | Name lockup across the console, roles, tagline, actions; on the right the game picker and two career numbers; along the bottom the location, local time and live frame readout |
| `Console` | Mounts the renderer and wires theme, pointer, scroll, visibility and the chosen game. `HERO_GAMES` in `App.js` lists the games it can show |
| `SectionHead` | Title and optional intro |
| `Achievements` | Dashboard: the downloads number with the install split, then the other numbers in panels of different sizes |
| `Meter` | Before/after bars on a shared scale, with a hidden sentence for screen readers |
| `Work` | Company games. The first ones form a staggered `.showcase` (positions in `STAGES`), the rest a `.reel` of slices that open on hover or focus. If the order in `data.js` changes, look at both again. Delisted games have no link |
| `IosConversion` | The conversion stages, then the ten Terafort games on a scroll-snap rail in device frames, driven by an icon dock and arrows. Frames hold real App Store screenshots only |
| `Projects` | The five featured SK_Tech apps on one rounded store slab |
| `MoreApps` | The other five as rows, then `SoloProject` (Commando Shooting Stars). It sits here because it is solo work, not a company game |
| `Platforms` / `TechList` | Tags for platforms and build tools |
| `Skills` | A board of modules; pointing at or focusing one lights it up |
| `Experience` | `Profiler` (years axis, bars from `lib/period.js`), then the timeline with the current role lit |
| `About` | Editorial spread: vertical title, large lede, the three kinds of work stepping down |
| `Contact` | Email on a lime slab with a copy button, details beside it, over a perspective floor |
| `Footer` | Legal bar |
| `Shot` | 16:9 screenshot (9:16 with `portrait`), reserved size, blur-to-sharp load, missing-texture fallback |

## Static pages

`public/privacy-policy/index.html` and `public/terms-of-service/index.html` (palette and
type only; the text is legal copy and stays untouched) and `public/404.html` (missing-asset page on a
scrolling magenta checkerboard) copy the palette by hand and honour the saved theme. Keep them in step
with `tokens.css`.

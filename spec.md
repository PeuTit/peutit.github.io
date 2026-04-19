# Portfolio website spec

## Overview

A minimal, neo-future portfolio for a software engineer. The entire UI *is* a faithful Emacs-like editor — not inspired by one, but rendered as one. Three files are open as buffers:

| Buffer | File | Content |
|---|---|---|
| 1 | `hero.rs` | Name, role, bio — Rust syntax |
| 2 | `work.lisp` | Projects as s-expressions — Common Lisp syntax |
| 3 | `contact.scala` | Contact details as an object — Scala 2 syntax |

Navigating between buffers happens in two ways: clicking a tab in the tab bar, or **scrolling** (scroll down advances to the next buffer; scroll up retreats to the previous one). There is no traditional page scroll within a buffer — each buffer fills the viewport. The sole accent colour is **parme** (light purple). Both a light and a dark theme are defined; the active theme is driven by the user's system preference via `prefers-color-scheme`.

**Stack:** Vue 3 (Composition API) + Vite + plain CSS custom properties (no Tailwind).

---

## Editor chrome

The full viewport is the editor. It is composed of four persistent regions:

```
┌─────────────────────────────────────────────────────────────┐
│  TAB BAR       hero.rs   work.lisp   contact.scala          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  BUFFER CONTENT                                             │
│  (active buffer fills this area, no inner scroll)          │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  MODE LINE     buffer name · major mode · line/col · branch │
├─────────────────────────────────────────────────────────────┤
│  MINIBUFFER    M-x prompt / contextual hints                │
└─────────────────────────────────────────────────────────────┘
```

### Tab bar

A horizontal strip at the very top of the viewport. Shows all three buffer names. The active tab is styled with `--color-accent`; inactive tabs use `--color-muted`. Clicking a tab switches the active buffer instantly. No underline, no button chrome — plain text tabs separated by thin borders.

**Component:** `AppTabBar.vue`

### Mode line

A full-width bar below the buffer content area. It is not the navigation element — it is a read-only status display. Content updates whenever the active buffer changes.

```
  hero.rs   rust-mode         [main]           Ln 1, Col 1  UTF-8
```

Left side: buffer filename, major mode name. Right side: git branch indicator, line/col, encoding badge.

On screens below **480 px**, hide the right-side elements (branch, Ln/Col, UTF-8).

**Component:** `AppModeline.vue`

### Minibuffer

A single-line strip pinned to the very bottom of the viewport. Displays contextual Emacs-style hints that update per buffer:

| Active buffer | Hint |
|---|---|
| `hero.rs` | `C-x b  switch buffer     scroll  next buffer` |
| `work.lisp` | `C-x b  switch buffer     scroll  next buffer` |
| `contact.scala` | `C-x b  switch buffer     scroll  prev buffer` |

Background: `--color-minibuf-bg`. Text: `--color-muted` at 12 px.

**Component:** `AppMinibuffer.vue`

---

## Scroll-based buffer switching

Scrolling is intercepted globally and triggers buffer transitions rather than content scroll. There is no scrollable content within a buffer.

**Behaviour:**

- **Scroll down / swipe up:** advance to the next buffer (`hero` → `work` → `contact`). No-op if already on the last buffer.
- **Scroll up / swipe down:** retreat to the previous buffer (`contact` → `work` → `hero`). No-op if already on the first buffer.

**Implementation:**

- Listen for `wheel` events on `window` (passive: false, so `preventDefault()` is available).
- Debounce: ignore subsequent scroll events for **600 ms** after a buffer switch fires. This prevents a single fast scroll from skipping multiple buffers.
- Touch support: detect `touchstart` / `touchend` delta on the Y axis; same 600 ms debounce.
- `prefers-reduced-motion`: when the user has reduced motion enabled, buffer switching still works but the entrance animation is skipped (buffer appears instantly).

**Composable:** `useScrollSwitch.js`

Exports: `onScrollNext(cb)`, `onScrollPrev(cb)`, and a `cleanup()` function. Consumed by `App.vue`.

---

## Buffer transitions

When the active buffer changes (via tab click, file tree click, or scroll), the outgoing buffer fades out and the incoming buffer fades in over **200 ms ease-out**. Simultaneously, the tab bar, mode line, and minibuffer update instantly (no transition).

Under `prefers-reduced-motion`, both buffers snap without any transition.

---

## Buffer content

### `hero.rs` — Rust

```
1   // hero
2
3   let name = "Your Name█";
4   let role = "software engineer";
5   let bio  = "A short line about what you build or care about.";
6
7   [ view work ]   [ contact ]
```

- Comments use `//`, styled in `--color-comment`.
- Variable keywords (`let`) are body-size in `--color-muted`. String values are in `--color-string`.
- Name string is the largest typographic element (`clamp(28px, 5vw, 52px)`, weight 500). The `let name =` prefix remains body size.
- A blinking block cursor (`█`) sits at the end of the name string, animated with CSS `@keyframes blink { 50% { opacity: 0 } }` at `step-end`, period `1.1 s`. Disabled under `prefers-reduced-motion`.
- CTAs are bracket-wrapped text links: `[ view work ]` and `[ contact ]`. Clicking `[ view work ]` switches to `work.lisp`; clicking `[ contact ]` switches to `contact.scala`.
- Background: a subtle grid of 1 px lines at 40 px intervals in `--color-grid`. No other decoration.

**Component:** `HeroBuffer.vue`

---

### `work.lisp` — Common Lisp

```
1   ;; selected work
2
3   (defproject "alpha" :tag "web"
4     "Short description of the project."
5     :link ("case-study" "https://..."))
6
7   (defproject "beta" :tag "api"
8     "Another short description."
9     :link ("github" "https://..."))
```

- Comments use `;;`, styled in `--color-comment`.
- `defproject` is styled as a function name in `--color-fg`. Keywords (`:tag`, `:link`) use `--color-accent`. String literals use `--color-string`. Parentheses use `--color-muted`.
- Projects are displayed in a **3-column grid** (collapses to 1 column below 600 px), `repeat(3, 1fr)` with `8 px` gap.

Each project card:

- Header: project name string + `:tag` pill on the right
- Description (1-2 lines, `--color-muted`)
- Arrow link styled as `:link ("label" "url")`
- Subtle filled background (`--color-card`), thin border, **2 px** corner radius, no shadow

**Components:** `WorkBuffer.vue`, `ProjectCard.vue`

---

### `contact.scala` — Scala 2

```
1   // let's build something.
2
3   object Contact {
4     val email    = "you@domain.com"
5     val github   = "@yourhandle"
6     val linkedin = "/in/yourname"
7   }
```

- Comments use `//`, styled in `--color-comment`.
- Keywords (`object`, `val`) are styled in `--color-accent`. String values use `--color-string`. Braces and `=` use `--color-muted`.
- `email` uses a `mailto:` link. `github` and `linkedin` use `target="_blank" rel="noopener noreferrer"`.

**Component:** `ContactBuffer.vue`

---

## Line numbers

Every buffer renders line numbers in a fixed **34 px** left column, separated from the content by a **24 px** gutter. Numbers are 11 px, `--color-ln`.

**Component:** `LineNumbers.vue`

Props:

| Prop | Type | Default | Description |
|---|---|---|---|
| `start` | `Number` | `1` | First line number |
| `count` | `Number` | required | How many lines to render |

---

## Colour tokens

All colours are CSS custom properties on `:root`, overridden inside `[data-theme="dark"]`. `useTheme.js` sets `document.documentElement.dataset.theme` by watching `window.matchMedia('(prefers-color-scheme: dark)')`.

### Parme ramp (shared)

| Token | Value | Usage |
|---|---|---|
| `--parme-50` | `#EDE9FD` | grid lines, card bg (light) |
| `--parme-200` | `#C4B5F4` | borders, accent text (dark) |
| `--parme-400` | `#A390E8` | string colour, tag borders |
| `--parme-600` | `#6B4FC8` | accent text (light), mode-line bg |
| `--parme-800` | `#3B2680` | mode-line bg (dark), deep text |

### Light theme

| Token | Value |
|---|---|
| `--color-bg` | `#F7F6F2` |
| `--color-bg-card` | `#EFECFB` |
| `--color-fg` | `#2C2B38` |
| `--color-muted` | `#888780` |
| `--color-comment` | `#9A96B8` |
| `--color-accent` | `#6B4FC8` |
| `--color-string` | `#A390E8` |
| `--color-border` | `#D8D4EE` |
| `--color-ln` | `#C0BBDB` |
| `--color-grid` | `#EDE9FD` |
| `--color-modeline-bg` | `#6B4FC8` |
| `--color-modeline-fg` | `#EDE9FD` |
| `--color-modeline-dim` | `#C4B5F4` |
| `--color-minibuf-bg` | `#ECEAF7` |

### Dark theme

| Token | Value |
|---|---|
| `--color-bg` | `#1C1B22` |
| `--color-bg-card` | `#252330` |
| `--color-fg` | `#E2DFFF` |
| `--color-muted` | `#6B6880` |
| `--color-comment` | `#7A7698` |
| `--color-accent` | `#C4B5F4` |
| `--color-string` | `#A390E8` |
| `--color-border` | `#312E45` |
| `--color-ln` | `#3E3B52` |
| `--color-grid` | `rgba(93, 79, 180, 0.08)` |
| `--color-modeline-bg` | `#3B2680` |
| `--color-modeline-fg` | `#EDE9FD` |
| `--color-modeline-dim` | `#A390E8` |
| `--color-minibuf-bg` | `#1C1B2E` |

---

## Typography

**Font:** Fira Code (Google Fonts, weights 400 and 500 only, `display=swap`). Every element uses this font — no fallback to a sans-serif.

Fallback stack: `'Fira Code', 'Courier New', monospace`.

| Role | Size | Weight | Colour token |
|---|---|---|---|
| Name (H1) | `clamp(28px, 5vw, 52px)` | 500 | `--color-fg` |
| Section label (`//`, `;;`) | 13 px | 400 | `--color-comment` |
| Body | 15 px | 400 | `--color-fg` |
| Muted / prefixes | 13 px | 400 | `--color-muted` |
| Line numbers | 11 px | 400 | `--color-ln` |
| Tag labels | 10 px | 400 | `--color-accent` |
| Accent links | 13 px | 400 | `--color-accent` |
| Minibuffer | 12 px | 400 | `--color-muted` |

Line height: `1.65` throughout. No font size below 11 px.

---

## Layout and spacing

- The editor fills **100vw × 100vh** with no outer scroll.
- Layout: CSS grid — line-number column (34 px) + 24 px gutter + fluid content column, all within the buffer area between the tab bar and mode line.
- Buffer content area: vertically centred within its available space (between tab bar and mode line), with **80 px** top/bottom padding (reduced to **48 px** below 600 px).
- Project grid: `repeat(3, 1fr)` with `8 px` gap, collapses to 1 column at `600 px`.
- Corner radius: **2 px** on cards and tags, **4 px** on the tab bar and mode line.
- All borders: `1px solid var(--color-border)`. On retina (`min-resolution: 2dppx`): `0.5px`.
- No box shadows. No gradients.

---

## Motion

- **Buffer transition:** outgoing buffer `opacity 1 → 0`, incoming buffer `opacity 0 → 1`, both over `200 ms ease-out`. Skipped under `prefers-reduced-motion`.
- **Cursor blink:** CSS `@keyframes blink` at `step-end`, period `1.1 s`. Disabled under `prefers-reduced-motion`.
- **Scroll debounce:** 600 ms lock after each buffer switch, preventing rapid skipping.
- No other animation.

---

## Vue project structure

```
src/
  assets/
    main.css              # CSS custom properties, reset, base styles
  components/
    AppTabBar.vue         # Horizontal buffer tab strip
    AppModeline.vue       # Status bar below buffer content
    AppMinibuffer.vue     # Bottom hint strip
    HeroBuffer.vue        # hero.rs content
    WorkBuffer.vue        # work.lisp content
    ContactBuffer.vue     # contact.scala content
    ProjectCard.vue       # Single project card for WorkBuffer
    LineNumbers.vue       # Reusable line number column
  composables/
    useTheme.js           # Watches prefers-color-scheme, sets data-theme on <html>
    useScrollSwitch.js    # Intercepts wheel/touch events, emits next/prev buffer
  App.vue                 # Owns activeBuffer ref, wires tab/tree/scroll together
  main.js
```

---

## Component API notes

### `ProjectCard.vue`

Props:

| Prop | Type | Description |
|---|---|---|
| `name` | `String` | Project slug, displayed as `"name"` |
| `tag` | `String` | Short tag: `web`, `api`, `cli`, etc. |
| `description` | `String` | One to two sentence description |
| `linkLabel` | `String` | Arrow link text: `case-study`, `github`, `demo` |
| `linkHref` | `String` | URL for the arrow link |

### `useTheme.js`

Watches `window.matchMedia('(prefers-color-scheme: dark)')` and sets `document.documentElement.dataset.theme` to `'light'` or `'dark'`. If `matchMedia` is unavailable, the light theme applies. No user-toggle in v1.

### `useScrollSwitch.js`

Attaches `wheel` (non-passive) and `touchstart`/`touchend` listeners to `window`. Exports:

| Export | Type | Description |
|---|---|---|
| `onScrollNext` | `(cb: () => void) => void` | Register callback for scroll-down / swipe-up |
| `onScrollPrev` | `(cb: () => void) => void` | Register callback for scroll-up / swipe-down |
| `cleanup` | `() => void` | Remove all listeners (call in `onUnmounted`) |

A 600 ms debounce lock prevents multiple firings from a single scroll gesture. Both callbacks are no-ops if the caller has not registered a handler.

---

## Accessibility

- All colour pairs meet WCAG AA contrast against their backgrounds.
- The blinking cursor respects `prefers-reduced-motion` (animation disabled).
- Buffer transitions respect `prefers-reduced-motion` (instant swap).
- Navigation elements (tabs, file tree links) are standard `<a>` or `<button>` elements with descriptive accessible labels.
- Heading hierarchy: `h1` for the name, `h2` for section labels (`// hero`, `;; selected work`, etc.).
- Scroll hijacking is the primary navigation mechanism; keyboard users can use Tab to focus tabs and Enter/Space to switch buffers.

---

## Out of scope (v1)

- Blog or writing section
- Case study detail pages
- Project filtering
- Contact form (links only)
- i18n
- Manual theme toggle

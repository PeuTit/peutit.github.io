# Portfolio website spec

## Overview

A minimal, neo-future portfolio for a software engineer. The design takes direct inspiration from Emacs and code editors: mode-line navigation bars, line numbers, and syntax-highlighted code notation. Each section is themed after a different programming language -- Hero (Rust), Work (Common Lisp), Contact (Scala 2) -- with language-appropriate comment styles, keywords, and syntax. The sole accent colour is **parme** (light purple). Both a light and a dark theme are defined; the active theme is driven by the user's system preference via `prefers-color-scheme`.

**Stack:** Vue 3 (Composition API) + Vite + plain CSS custom properties (no Tailwind).

---

## Pages and sections

The site is a single page with three sections and a persistent navigation bar.

| Section | Route anchor | Vue component |
|---|---|---|
| Hero | `#hero` | `HeroSection.vue` |
| Work | `#work` | `WorkSection.vue` |
| Contact | `#contact` | `ContactSection.vue` |

---

## Navigation

The nav is a **sticky mode-line bar** at the top of the viewport. It does not animate or transform on scroll — it stays constant at full width.

```
*portfolio*  |  hero.rs            [modified]          Ln 1, Col 1  UTF-8
```

Left side: buffer name (`*portfolio*`), separator, current section filename (updates on scroll via `IntersectionObserver`). Each section uses a different language extension: `hero.rs`, `work.lisp`, `contact.scala`.
Right side: scroll state label and encoding badge.

**Responsive:** Below 480px, hide the right-side elements (`[modified]`, `Ln/Col`, `UTF-8`) to prevent overflow. Only the buffer name and current filename remain visible.

Links are plain text, no underline, no button chrome. Active link uses `--color-accent` (parme-600 in light, parme-200 in dark).

**Component:** `AppModeline.vue`

---

## Hero section (Rust)

```
1   // hero
2
3   let name = "Your Name█";
4   let role = "software engineer";
5
6   [ view work ]   [ contact ]
```

- **Language:** Rust. Comments use `//`, variables use `let name =` syntax, string values in double quotes styled with `--color-string`.
- Line numbers run down the left edge of every section.
- `//` eyebrow acts as a section label, styled in `--color-comment`.
- Name is the largest typographic element on the page (H1). The `let name =` prefix is body size in `--color-muted`; only the string value is rendered large.
- Role line uses `let role =` prefix in `--color-muted`, string value in body size.
- CTAs are bracket-wrapped text links: `[ view work ]` and `[ contact ]`. No filled buttons.
- A blinking block cursor (`█`) sits inside the name string, animated with a CSS `step-end` keyframe at 1.1 s.
- Background: a subtle grid of 1px lines at 40px intervals in `--color-grid` (parme-50 in light, parme-900/20% in dark). No other decoration.

---

## Work section (Common Lisp)

```
1   ;; selected work
2
3   (defproject "alpha" :tag "web"
4     "Short description of the project."
5     :link ("case-study" "https://..."))
```

- **Language:** Common Lisp. Comments use `;;`, projects are expressed as `(defproject ...)` s-expressions. Keywords (`:tag`, `:link`) are styled in `--color-accent`, string literals in `--color-string`, parentheses in `--color-muted`.
- Projects are displayed in a 3-column grid (collapses to 1 column below 600 px).

Each project card contains:

- Header: project name string + `:tag` pill on the right
- Short description (1-2 lines, muted colour)
- Arrow link styled as `:link ("label" "url")`

Cards use a very subtle filled background (`--color-card`) with a thin border (see Layout for border spec). Corner radius is 2 px (square-ish, keeping with the terminal aesthetic). No shadow.

**Component:** `WorkSection.vue`, child `ProjectCard.vue`

---

## Contact section (Scala 2)

```
1   // let's build something.
2
3   object Contact {
4     val email    = "you@domain.com"
5     val github   = "@yourhandle"
6     val linkedin = "/in/yourname"
7   }
```

- **Language:** Scala 2. Comments use `//`, contact info is expressed as an `object Contact` block with `val` declarations. Keywords (`object`, `val`) are styled in `--color-accent`, string values in `--color-string`, braces and `=` in `--color-muted`.
- Email uses a `mailto:` link. External links (GitHub, LinkedIn) use `target="_blank" rel="noopener noreferrer"`.

A minibuffer strip sits at the bottom of the section:

```
scala>  navigate  [ hero  work  contact ]
```

**Component:** `ContactSection.vue`

---

## Colour tokens

All colours are defined as CSS custom properties on `:root` and overridden inside `[data-theme="dark"]`. Vue sets the attribute on `<html>` by watching `window.matchMedia('(prefers-color-scheme: dark)')`.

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

**Font:** Fira Code (Google Fonts, weights 400 and 500 only, loaded with `display=swap`). Every element on the site uses this font -- there is no fallback to a sans-serif. Fallback stack: `'Fira Code', 'Courier New', monospace`.

| Role | Size | Weight | Colour token |
|---|---|---|---|
| Name (H1) | `clamp(28px, 5vw, 52px)` | 500 | `--color-fg` |
| Section label (`;;`) | 13 px | 400 | `--color-comment` |
| Body | 15 px | 400 | `--color-fg` |
| Muted / role | 13 px | 400 | `--color-muted` |
| Line numbers | 11 px | 400 | `--color-ln` |
| Tag labels | 10 px | 400 | `--color-accent` |
| Accent links | 13 px | 400 | `--color-accent` |

Line height: `1.65` throughout. No font size below 11 px.

---

## Layout and spacing

- Max content width: **960 px**, centred.
- Outer layout: CSS grid with a **34 px** fixed line-number column and a fluid content column, **24 px** gutter between them.
- Section vertical padding: **120 px** top and bottom (reduced to **64 px** below 600 px).
- Project grid: `repeat(3, 1fr)` with `8 px` gap. Breakpoint to 1 column at `600 px`.
- Corner radius: **2 px** on cards and tags, **4 px** on the mode-line bar.
- All borders: `1px solid var(--color-border)`. On retina displays (`min-resolution: 2dppx`), use `0.5px` for a thinner hairline.
- No box shadows. No gradients.

---

## Motion

- **Scroll entrance:** Sections fade up on entering the viewport. Implementation: `IntersectionObserver` adds an `.is-visible` class; CSS handles `opacity 0 -> 1` and `translateY(12px) -> 0` over `280 ms ease-out`.
- **Cursor blink:** CSS `@keyframes blink` at `step-end`, period `1.1 s`, on the hero name cursor element.
- **Mode-line current section:** updates instantly on scroll (no transition) via `IntersectionObserver`.
- The mode-line observer (`useActiveSection.js`) and the scroll-entrance observer are separate instances with independent thresholds.
- No other animation.

---

## Vue project structure

```
src/
  assets/
    main.css          # CSS custom properties, reset, base styles
  components/
    AppModeline.vue   # Sticky nav / mode-line bar
    HeroSection.vue
    WorkSection.vue
    ProjectCard.vue
    ContactSection.vue
    LineNumbers.vue   # Reusable line number column
  composables/
    useTheme.js       # Watches prefers-color-scheme, sets data-theme on <html>
    useActiveSection.js  # IntersectionObserver, tracks current section for mode-line
  App.vue
  main.js
```

---

## Component API notes

### `LineNumbers.vue`

Props:

| Prop | Type | Default | Description |
|---|---|---|---|
| `start` | `Number` | `1` | First line number to display |
| `count` | `Number` | (required) | How many line numbers to render |

### `ProjectCard.vue`

Props:

| Prop | Type | Description |
|---|---|---|
| `name` | `String` | Project slug, displayed as `[ name ]` |
| `tag` | `String` | Short tag: `web`, `api`, `cli`, etc. |
| `description` | `String` | One to two sentence description |
| `linkLabel` | `String` | Arrow link text: `case-study`, `github`, `demo` |
| `linkHref` | `String` | URL for the arrow link |

### `useTheme.js`

Watches `window.matchMedia('(prefers-color-scheme: dark)')` and sets `document.documentElement.dataset.theme` to `'light'` or `'dark'`. CSS custom properties on `:root` define the light theme by default; dark overrides are scoped to `[data-theme="dark"]`. If `matchMedia` is unavailable, the light theme applies automatically. No user-toggle in v1.

### `useActiveSection.js`

Uses `IntersectionObserver` on `#hero`, `#work`, and `#contact`. Exports a `activeSection` ref consumed by `AppModeline.vue` to update the filename label.

---

## Accessibility

- All colour pairs meet WCAG AA contrast against their respective backgrounds.
- The blinking cursor respects `prefers-reduced-motion`: the animation is disabled via `@media (prefers-reduced-motion: reduce)`.
- Scroll entrance animations are also disabled under `prefers-reduced-motion`.
- Navigation links are standard `<a>` elements with descriptive text.
- Section headings use correct heading hierarchy (`h1` for name, `h2` for section labels).

---

## Out of scope (v1)

- Blog or writing section
- Case study detail pages
- Project filtering
- Contact form (links only)
- i18n

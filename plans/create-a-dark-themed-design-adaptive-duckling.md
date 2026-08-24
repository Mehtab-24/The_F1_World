# Plan: F1-Inspired Dark Design System + Navigation Bar

## Context
Building a persistent top navigation bar and design system foundation for a developer portfolio with a Formula 1-inspired aesthetic. The nav must sit unobtrusively over potentially busy/dark 3D backgrounds, using translucent blur, a gold accent for active/hover states, and the "MS" initials as a minimal logo mark. Two Google Fonts (Fraunces + IBM Plex Mono) define the typographic personality.

## Approach

### 1. Wire fonts in `src/index.css`
Add Google Fonts `@import` statements at the top of the file (before all other CSS). Both families are public Google Fonts — no `fonts-wiring` skill needed.

```css
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,600;1,9..144,400&display=swap');
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500&display=swap');
@import 'tailwindcss';
```

### 2. Define design tokens in `src/index.css`
Use Tailwind CSS v4 `@theme` block to register the palette as CSS custom properties and Tailwind tokens:

```css
@theme {
  --color-bg: #0A0B10;
  --color-primary: #131A2B;
  --color-accent: #E0A33C;
  --color-text: #F4F2EC;
  --color-muted: #6E7080;
  --font-serif: 'Fraunces', Georgia, serif;
  --font-mono: 'IBM Plex Mono', 'Courier New', monospace;
}
```

Set base defaults on `html`/`body`:
```css
body {
  background-color: #0A0B10;
  color: #F4F2EC;
  font-family: 'IBM Plex Mono', monospace;
}
```

### 3. Build `src/components/NavBar.tsx`
A fixed-position nav bar component with:

- **Position**: `fixed top-0 left-0 right-0 z-50`
- **Height**: compact — ~52px (`py-3`)
- **Background**: `rgba(10, 11, 16, 0.72)` with `backdrop-filter: blur(12px)` and a faint bottom border `1px solid rgba(224, 163, 60, 0.08)`
- **Layout**: flex row with logo on left, nav links centered/right
- **Logo mark "MS"**: small lettermark in Fraunces, ~14px, accent color `#E0A33C`, no background — just the letterform. Subtle `tracking-widest` for the mark feel.
- **Nav links**: 5 items — Home, Projects, Work, Contact, Play — in IBM Plex Mono at `text-xs` (11–12px), `tracking-widest`, uppercase. Default color `#6E7080`. On hover and active: color shifts to `#F4F2EC` with a 1px gold underline using `border-b border-accent` or a `::after` pseudo-element for the gold line at 2px. Transition `150ms ease`.
- **Active state**: tracked with React `useState` defaulting to `"Home"`.

No glassmorphism decoration beyond this one justified use (nav over 3D scene). No purple gradients. No rounded cards.

### 4. Update `src/App.tsx`
Mount `<NavBar />` and show a minimal demo backdrop (solid `#0A0B10` background with a faint grid or no-content area) so the nav is visually testable. Keep the rest of the component empty — the nav is the deliverable.

## Files to modify
- `src/index.css` — font imports + theme tokens + base styles
- `src/App.tsx` — import and render `<NavBar />`

## Files to create
- `src/components/NavBar.tsx` — the nav component

## Verification
1. Preview panel shows a thin dark nav bar at the top of the screen
2. Hovering each link shows gold underline + text brightens to off-white
3. Clicking a link updates the active state (gold treatment persists)
4. "MS" mark is visible in amber/gold on the left
5. Background is translucent — overlapping content below would show through the blur
6. No Inter/sans, no purple, no generic patterns

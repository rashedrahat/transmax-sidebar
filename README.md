# Transmax Sidebar — Practical Exercise

A situational awareness dashboard sidebar built with React and TypeScript.

## Getting started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Running tests

```bash
npm test
```

## Project structure

```
src/
├── api/                    # Mock API (getRampAlgorithms)
├── components/
│   ├── DelayedRoutes/      # Collapsible route list
│   ├── RampChart/          # Live donut chart + DonutChart SVG
│   ├── SectionCard/        # Shared collapsible card wrapper
│   ├── Sidebar/            # Root layout, composes the three sections
│   └── WeatherWidget/      # Static weather display
├── constants/              # algorithms, routes, weather — data separate from UI
├── types/                  # Shared TypeScript interfaces
└── utils/                  # Pure functions (computeSlices)
```

## The three sections

**Weather Widget** — current conditions for Melbourne with animated stats on load.

**Delayed Routes** — hardcoded list of delayed routes, collapsible. Each item shows route name, distance, sub-routes, and delay in minutes.

**Ramp Chart** — live donut chart that polls a mock API every 500ms and animates segment transitions smoothly via CSS.

## Key decisions

**No UI component library** — all styling is hand-written CSS Modules to keep the bundle lean and demonstrate CSS ability directly.

**Custom SVG donut chart** — built from scratch using `stroke-dasharray` / `stroke-dashoffset` with CSS transitions for smooth 500ms updates, rather than pulling in a charting library.

**Absolute imports** — `tsconfig.json` sets `baseUrl: "src"` so imports read as `components/Foo` rather than `../../components/Foo`.

**`SectionCard` component** — shared card/header/chevron/collapse wrapper used by both Delayed Routes and Ramp Chart to avoid duplicating structure.

## Accessibility

Collapse/expand is built on a `<button>` with `aria-expanded` and `aria-controls` pointing to the collapsible body, which carries `aria-hidden` when closed. The donut chart SVG has `role="img"` and a descriptive `aria-label` so screen readers announce it meaningfully rather than reading out raw SVG markup.

## Testing

Two test suites covering different layers. `DelayedRoutes.test.tsx` tests UI behaviour — that all routes render correctly, dot colours match the data, and the collapse/expand toggle works. `rampUtils.test.ts` tests the core business logic directly — that `computeSlices` counts algorithms accurately, always returns a slice for every algorithm even at zero, and silently ignores unknown algorithms. Separating these means UI tests stay fast and logic tests don't depend on the DOM.

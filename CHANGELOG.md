# Changelog

## 0.4.0 — 2026-12-31

- Account for Arabic and CJK fallback line heights. Measure printable ASCII without grapheme segmentation.
- Exercise the renderer against Mind Elixir 6.1.0 in browser tests.
- Render Mind Elixir 6.1.0 node groups as styled SVG frames with wrapped titles, visible subtrees and nested groups.

## 0.3.1 — 2026-12-31

- Node.js 22 or later is required: Node.js 20 is past its end of life and is no longer tested (#20).
- No changes in the code of the library. Development dependencies are updated.

## 0.3.0 — 2026-11-09

- The layout follows Mind Elixir 6.0.0 (`SUPPORTED_MIND_ELIXIR_VERSION`). In 6.0.0 the map
  elements are `<div>`s with classes, so `.me-main > .me-wrapper > .me-parent` ties with
  `.me-nodes.down .me-parent` and wins by order: in top-down maps main nodes keep their 10 px
  margin and lose the side padding. Top-down main nodes now sit 10 px lower and their children
  20 px lower than in 0.2.x, as Mind Elixir 6 draws them. Side layouts and themes are unchanged.
- CSS examples use class selectors (`.map-container .me-tpc > .text`), which Mind Elixir 6 needs.

## 0.2.1 — 2026-10-19

- `textDecoration: true` draws a topic's underline, overline and strike-through from
  `style.textDecoration`, for pages that make Mind Elixir show them. Off by default, because Mind
  Elixir 5.15.1 does not display them.
- The eXeLearning guide describes the current integration.

## 0.2.0 — 2026-10-19

- Layout lengths for Mind Elixir 5.15.1 live in `src/profile.ts`
  (`SUPPORTED_MIND_ELIXIR_VERSION`). `npm run test:compat` measures a chosen Mind Elixir version
  and writes `artifacts/compat/`. A weekly workflow checks the newest stable release; the `next`
  prerelease is advisory and does not fail the pipeline.
- Themes follow `changeTheme`: `type: "dark"` fills a partial theme from the dark theme, and
  `compact` applies the compact gaps. A transparent background stays transparent.
- The plugin copies allow-listed CSS variables from a live editor when they differ from the
  declared theme. `renderSvg` still needs no DOM.
- Main-node children stay in data order. The previous mapping searched the side order once per
  child.

## 0.1.1 — 2026-10-18

- `toDataUrl(svg)`: the SVG as a base64 `data:` URL, for an `<img src>`.
- The README shows example maps next to the editor and gives sizes in bytes and in kB/MB; the
  eXeLearning guide describes the integration as it is.

## 0.1.0 — 2026-10-18

- First version: `renderSvg`, `exportSvg` and `downloadSvg` render Mind Elixir data (or an
  instance) as standalone SVG with native text and vector shapes, laid out as Mind Elixir 5.15.1
  lays maps out, from the data and Arial's metrics alone: no browser or DOM. Topics, branches,
  tags, icons, links, images, the folded-branch icon, arrows and summaries with their labels,
  themes, and left, right, both-sides and top-down layouts. `createSvgExportPlugin()` adds
  `mind.exportVectorSvg()`.
- Options for padding, background, accessible title and description, ids, theme, direction,
  font family and measurer, `textLength`, links, images (with a resolver), strict mode,
  cancellation and resource limits; typed errors and warnings.

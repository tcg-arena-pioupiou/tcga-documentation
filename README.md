# gamefile.json docs (VitePress)

Documentation site for `gamefile.json`, built with [VitePress](https://vitepress.dev). Styled with the TCG Arena color palette.

## Adding or editing a field (the only thing you'll usually do)

Open **`docs/fields/fields.json`**. It's a plain array of field groups:

```json
{
  "id": "general",
  "title": "General information",
  "description": "...",
  "fields": [
    { "name": "name", "type": "string", "required": true, "description": "...", "example": "\"My Game\"" }
  ]
}
```

- To add a field, add an object to a group's `fields` array. `type` is one of `string`, `number`, `boolean`, `array`, `object`. `required` is `true`/`false`.
- To remove a field, delete its object.
- To add a whole new group (a new table), add a new object to the top-level array with a unique `id`, then reference it once in a `.md` file with `<FieldGroup id="your-id" />`. Pick the page that matches its category — `deck-building.md`, `gameplay.md`, or `sections.md` — or use `<FieldReference />` anywhere to render every group in one page automatically.

**No HTML or Vue knowledge needed for this.** The tables, type badges, and required/optional badges are all generated automatically from this one file.

## Local development

```bash
npm install
npm run dev
```

Opens a local preview with hot reload at `http://localhost:5173`.

## Build

```bash
npm run build
npm run preview   # preview the production build locally
```

Output goes to `docs/.vitepress/dist`.

## Deploying to GitHub Pages

This repo already includes `.github/workflows/deploy.yml`. To activate it:

1. Push this project to a GitHub repository.
2. In **Settings → Pages → Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` — the site builds and deploys automatically on every push.
4. If the repo is not deployed at the root of `<user>.github.io` (i.e. it's `<user>.github.io/<repo>/`), open `docs/.vitepress/config.mts` and set `base: '/<repo>/'`.

## Project structure

```
docs/
  .vitepress/
    config.mts          → site title, nav, sidebar, outline:false (see width note below)
    theme/
      index.ts           → registers <FieldGroup> and <FieldReference> globally
      custom.css          → TCG Arena color palette, panel banners, width fixes
      FieldGroup.vue       → renders one field group as a table
      FieldReference.vue    → renders every group in fields.json (unused by default, available if you want one long page instead of three panels)
  fields/
    fields.json          → THE config file — edit this to change field docs
  index.md              → home page: quick start + general info + resources
  deck-building.md        → 📘 panel — deckBuilding, formats, deckRulesets
  gameplay.md              → 🎮 panel — mulligan, turns, tokens, board setup
  sections.md               → 🧩 panel — sections/layout deep dive
```

Each panel page opens with a colored `<div class="panel-banner panel-*">` — that's the visual identity, defined once in `custom.css` under `.panel-deckbuilding` / `.panel-gameplay` / `.panel-sections`.

## Layout width

VitePress caps its content column at ~688px by default once a right-hand outline is present, which made the 5-column field tables overflow and force horizontal scrolling. Fixed in `custom.css` (`--vp-layout-max-width` and `.VPDoc .content-container` widened) plus `outline: false` in `config.mts` to reclaim the space the outline column used to take. Tables and diagrams also each scroll locally now (`.table-scroll`, `.diagram-scroll`) instead of ever pushing the whole page wider.

## Changing the colors later

Everything lives in `docs/.vitepress/theme/custom.css`, at the top under the `--tcg-*` variables. Change those six values and the whole site re-themes — nav, sidebar, buttons, code blocks, field-type badges, panel banners.

This site is **dark-only** by design (it's built around the TCG Arena dark palette): the light/dark switch is hidden in `custom.css`, and `appearance: 'dark'` in `config.mts` sets the single default look.

## Fields intentionally left out

A few fields that show up in older `gamefile.json` files are deprecated and were left out of `fields.json` on purpose:
- `sections.customSections` (array of section names) — no longer used.
- `sectionsDict.<name>.title` — superseded, has no effect.
- Hand-written `Hand` / `Stack` / `Discard` entries in `sectionsDict` — these are the engine's built-in sections; only add an entry for one of them if you're intentionally overriding its default display (see `isDefaultSection`), not as a matter of course.

If a real file you're referencing still has these, it's safe to ignore them when writing a new one.

## Wants to make your own tools?

Here is the official TCG Arena color palette:
  --tcg-main: #e94560;
  --tcg-app-bg: #1a1a22;
  --tcg-body-bg: #18293d;
  --tcg-body-bg-2: #191e2b;
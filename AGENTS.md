# AGENTS.md

This file provides guidance to coding agents when working with code in this repository.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

Build for production:

```
npx astro build
```

Format code (Prettier with Astro plugin):

```
npx prettier --write .
```

Typecheck (`astro check`, covering `.astro` and `.ts` files):

```
npm run check
```

Run the tests (Vitest):

```
npm test
```

Run one test file with `npx vitest run src/lib/posts.test.ts`.

Tests sit next to the code they test, as `*.test.ts`. Keep logic out of `.astro` files: put it in a small TypeScript module (like `src/lib/posts.ts` or `src/components/nav.ts`) and unit-test that. To test a component's markup, render it with Astro's Container API (`experimental_AstroContainer` from `astro/container`), as in `src/components/Footer.test.ts`. `vitest.config.ts` runs Vitest through `getViteConfig`, which is what lets tests import `.astro` files.

CI (`.github/workflows/ci.yml`) runs `npm run check`, `npm test` and `npm run build` on every push and pull request. Netlify's build command in `netlify.toml` runs the same three steps, so a failing check or test stops the deploy and the previous version stays live.

## Architecture

### How pages and layouts compose

Every page uses `BaseLayout.astro`, which provides the `<html>` shell, imports `global.css`, renders `Header` and `Footer`, and exposes a `<slot />` for page-specific content. The `pageTitle` prop drives the `<h1>` on every page.

### Content collections

Content lives in Astro content collections, defined with their schemas in `src/content.config.ts` (the vocabulary is in `GLOSSARY.md`):

- **projects**: `src/content/projects/<id>.md`. Outputs are a list inside each Project, not a collection.
- **posts**: `src/content/posts/<id>.md`. A Post with `draft: true` shows in `astro dev` but never in a production build.
- **series**: `src/content/series/<id>.yaml`.
- **topics**: the fixed list, in `src/content/topics.yaml`.

The file name is the entry's id, and references (`parent`, `related`, `topics`, `projects`, `series`) name entries by id.

Pages read content only through `loadContent()` in `src/lib/content.ts`. It loads every collection, checks the rules in `src/lib/content-rules.ts` (every reference exists, no parent loops, no pair linked as both parent and related, a related link declared on one Project only, a Post has a Series and a position or neither, no two Posts at the same position in a Series, a Project that isn't active has an end date) and throws if any is broken, so bad content fails the build. Then it drops drafts from production builds. The rules work on plain facts (`factsFrom` turns entries into them) and each has a unit test. A related link is declared once and shown on both Projects through `relatedProjects`.

Each Post is published at `/writing/<id>/` by `src/pages/writing/[slug].astro`. `blog.astro`, the tag pages and the RSS feed list Posts with the helpers in `src/lib/posts.ts`.

### Tag pages

Topics replace the free-form tags. Until the pages step removes them, the tag pages list Topics:

- `src/pages/tags/index.astro` lists the Topics that Posts are on
- `src/pages/tags/[tag].astro` uses `getStaticPaths()` to make one page per such Topic, listing its Posts

### Client-side scripts (no UI framework)

The site has no UI framework integration. The only browser code is plain `<script>` tags: the inline theme script in the `<head>` of `BaseLayout.astro`, the toggle's click handler in `ThemeIcon.astro`, and `src/scripts/menu.js`. If a future component needs framework-level interactivity, add an integration with `npx astro add` and hydrate the component with a `client:*` directive; without one, it renders as static HTML only.

### Styling: colour and type tokens

The site's look, and why it was chosen, is in `docs/adr/0002-data-sheet-look-in-a-wide-frame.md`. Colours are tokens defined once in `global.css`: `:root` holds the light theme and `html.dark` the dark one. Tailwind exposes them through `@theme inline` as `bg-page`, `bg-surface`, `text-ink`, `text-muted`, `text-accent`, `text-ok` and `border-rule`; scoped `<style>` blocks use `var(--ink)` and the like. Use the tokens, never raw colours, so both themes keep working without dark-mode overrides.

`src/styles/palette.test.ts` reads `global.css` (through `theme-colors.ts`) and checks that every text colour (`ink`, `muted`, `accent`, `ok`) reaches WCAG AA on both backgrounds (`page`, `surface`) in both themes. If you add a text or background token, add it to that test.

Fonts are IBM Plex Sans (`font-sans`, the default) and IBM Plex Mono (`font-mono`), configured in `astro.config.mjs` and loaded with `<Font>` in `BaseLayout.astro`. The type tokens `text-body` and `text-label` sit in `global.css` beside the colours, the `mono-label` utility is the small uppercase mono style for labels, and `.spec` is the key/value data-sheet list (used in the footer). Running text goes in a `measure` (44rem) element inside the 64rem frame; add `prose` to it so its links keep an underline. The nav's current-page match and the footer's short URLs live in `src/components/nav.ts`.

Design rules for applying the look:

- Token roles: `ok` is only for an Active status; `rule` draws hairlines and `ink` the footer rule.
- Type: Plex Sans for text (`text-body`, 17px) and headings (semibold, tight tracking); Plex Mono for the data-sheet parts: lowercase nav links, the menu button, uppercase keys in `.spec` lists, dates and labels (`mono-label`). No separate display face.
- Layout: the header, footer, cards, tables and figures use the full 64rem frame; running text stays at the 44rem measure. The header has a teal square and the name on the left, the nav links and a bordered theme toggle on the right, and a hairline below; the current page is marked with `> ` in teal. On narrow screens the links and toggle sit behind a bordered `menu` button. The footer has an ink rule above and the profile links as a `.spec` list.
- Links are teal without an underline, underlined on hover. Inside running text (`.prose`) they keep an underline, so they don't rely on colour alone.

### Dark mode

The theme is a `dark` class on `<html>`. An inline script in the `<head>` of `BaseLayout.astro` applies the saved theme from `localStorage` (or the system preference) before the first paint. `ThemeIcon.astro` toggles the class on click and saves the choice.

### Navigation (hamburger menu)

`Menu.astro` renders a `<button aria-expanded="false">` that is hidden on wide screens. `Navigation.astro` holds the links, marks the current one with `aria-current="page"`, and renders the theme toggle that `Header.astro` passes through its slot, so the toggle follows the links in both the visual and the keyboard order. `src/scripts/menu.js` toggles `aria-expanded` on click. The CSS in `global.css` uses `:has(.menu[aria-expanded="true"]) .nav-links` to show/hide the nav links — no JavaScript class toggling needed. The script is imported in `BaseLayout.astro` via `<script>` (bundled by Vite).

### Redirects and the domain

The site lives at `https://www.fabiofortkamp.com` (`site` in `astro.config.mjs`). The old WordPress.com blog stays at `fabiofortkamp.wordpress.com` (`docs/adr/0001-old-blog-stays-on-wordpress-com.md`), and the `[[redirects]]` rules in `netlify.toml` send its old links there: one rule per year for the posts, so no rule can catch one of the new site's paths. `src/lib/redirects.test.ts` reads `netlify.toml` and checks the rules through `src/lib/redirects.ts`, which resolves a path the way Netlify does. `docs/switch-over-guide.md` is the step-by-step guide for moving the domain.

### RSS feed

`src/pages/rss.xml.ts` exports a `GET` handler that uses `@astrojs/rss` to list the Posts from `loadContent()`, newest first. The feed `site` URL comes from `astro.config.mjs` → `site`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Agent skills

### Issue tracker

Issues are tracked in GitHub Issues on `fabiofortkamp/fabiofortkamps-website`, using the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: each of the five triage roles uses a label of the same name. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.

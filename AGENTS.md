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

Tests sit next to the code they test, as `*.test.ts`. Keep logic out of `.astro` files: put it in a small TypeScript module (like `src/lib/posts.ts` or `src/components/nav.ts`) and unit-test that. To test a component's markup, render it with Astro's Container API (`experimental_AstroContainer` from `astro/container`), as in `src/components/Footer.test.ts`. Pages are tested the same way, but from `src/test/pages/` (a test file in `src/pages/` would become a route): `src/test/render-page.ts` renders a route as a build would, and each test mocks `astro:content` with `src/test/astro-content-mock.ts`, which serves the fixture content in `src/test/content-fixture.ts`, and `src/lib/text.ts` with `src/test/text-mock.ts`. `vitest.config.ts` runs Vitest through `getViteConfig`, which is what lets tests import `.astro` files.

CI (`.github/workflows/ci.yml`) runs `npm run check`, `npm test` and `npm run build` on every push and pull request. Netlify's build command in `netlify.toml` runs the same three steps, so a failing check or test stops the deploy and the previous version stays live.

## Architecture

### How pages and layouts compose

Every page uses `BaseLayout.astro`, which provides the `<html>` shell, imports `global.css`, renders `Header` and `Footer`, and exposes a `<slot />` for page-specific content. The `pageTitle` prop drives the `<h1>` on every page.

### Search, sharing and accessibility

`BaseLayout.astro` requires a `description` on every page and passes it, with the title, to `PageMeta.astro`, which writes the `<title>`, description, canonical URL and Open Graph tags. A description is factual, third person, and taken from the entry it describes where there is one. The `<title>` is "<page title> · Fábio Pinto Fortkamp" unless a page passes `documentTitle`.

Every absolute address comes from `site` in `astro.config.mjs`: canonical and Open Graph URLs, the sitemap (`@astrojs/sitemap`), the sitemap link in `src/pages/robots.txt.ts` and the RSS feed. Changing the domain means changing `site` only. The 404 page passes `addressed={false}`, so it has no canonical URL.

The default share image is `src/assets/share.png` (1200×630, the name and "personal website and blog" in the light theme), imported so that it goes through `astro:assets`. Keep other images in `src/` the same way, and give every image alt text.

The layout's first link skips to the page's `<h1>` (`#main-content`).

### Content collections

Content lives in Astro content collections, defined with their schemas in `src/content.config.ts` (the vocabulary is in `GLOSSARY.md`):

- **projects**: `src/content/projects/<id>.md`. Outputs are a list inside each Project, not a collection.
- **posts**: `src/content/posts/<id>.md`. A Post with `draft: true` shows in `astro dev` but never in a production build.
- **series**: `src/content/series/<id>.yaml`.
- **topics**: the fixed list, in `src/content/topics.yaml`.

The file name is the entry's id, and references (`parent`, `related`, `topics`, `projects`, `series`) name entries by id.

Vitest can't load the collections: under Vitest, `getCollection()` reads only the data store that `astro dev` writes, so it returns nothing in CI. The build checks the content through `loadContent()`; a test that pins real content, like `src/content/launch-content.test.ts` for the launch Projects, reads the Markdown frontmatter with `yaml`.

Pages read content only through `loadContent()` in `src/lib/content.ts`. It loads every collection, checks the rules in `src/lib/content-rules.ts` (every reference exists, no parent loops, no pair linked as both parent and related, a related link declared on one Project only, a Post has a Series and a position or neither, no two Posts at the same position in a Series, a Project that isn't active has an end date) and throws if any is broken, so bad content fails the build. Then it drops drafts from production builds. The rules work on plain facts (`factsFrom` turns entries into them) and each has a unit test. A related link is declared once and shown on both Projects through `relatedProjects`.

### Pages

| Route             | File                          | Shows                                                                                          |
| ----------------- | ----------------------------- | ---------------------------------------------------------------------------------------------- |
| `/`               | `pages/index.astro`           | the pitch, Featured Projects as cards, the other Projects as a table, the latest Posts         |
| `/projects/`      | `pages/projects/index.astro`  | every Project, grouped Active, Finished, Archived                                              |
| `/projects/<id>/` | `pages/projects/[slug].astro` | a Project's spec, body, Outputs, child and Related Projects, Topics, and the Posts about it    |
| `/writing/`       | `pages/writing/index.astro`   | every Post, newest first                                                                       |
| `/writing/<id>/`  | `pages/writing/[slug].astro`  | a Post, its Projects and Topics, and its Series part with previous/next links                  |
| `/series/<id>/`   | `pages/series/[slug].astro`   | a Series' parts, in order                                                                      |
| `/topics/<id>/`   | `pages/topics/[slug].astro`   | the Projects and Posts on a Topic (built only for Topics something is on)                      |
| `/about/`         | `pages/about.astro`           | the story, the experience list, publications from paper and thesis Outputs, the CV link        |
| `/colophon/`      | `pages/[colophon].astro`      | the type, design and authorship, from `src/text/colophon.md` (built and linked once it exists) |

The URLs come from `postUrl`, `projectUrl`, `seriesUrl` and `topicUrl` in `src/lib/content.ts`. The relations and groupings pages show live in `src/lib/projects.ts`, `src/lib/posts.ts` and `src/lib/publications.ts`.

A page leaves out any section that would be empty, and its numbered section headings (`SectionHeading.astro`, numbers from `numberSections` in `src/lib/sections.ts`) count only the ones shown. The top menu leaves out Projects, Writing or About while their pages would be empty (`siteSections` in `src/lib/site.ts`), and the footer leaves out the RSS feed while there are no Posts.

Fábio's own words that aren't Posts live in `src/text/`: `pitch.md` (home), `about-story.md` and `experience.md` (About), and `colophon.md` (Colophon). The CV is `public/cv.pdf`. `src/lib/text.ts` finds them, and each section is hidden until its file exists, so nothing ships with placeholder words.

An Output's `url` is a full URL, or a path from the site root to a file in `public/`, like the thesis PDFs in `public/theses/`; `src/content/launch-content.test.ts` checks each such file exists. An Output without a `url` is listed as plain text.

### Client-side scripts (no UI framework)

The site has no UI framework integration. The only browser code is plain `<script>` tags: the inline theme script in the `<head>` of `BaseLayout.astro`, the toggle's click handler in `ThemeIcon.astro`, `src/scripts/menu.js`, and `src/scripts/email.ts`, which puts together the email address that `EmailLink.astro` renders in two data attributes, so the address never appears in the HTML. If a future component needs framework-level interactivity, add an integration with `npx astro add` and hydrate the component with a `client:*` directive; without one, it renders as static HTML only.

### Styling: colour and type tokens

The site's look, and why it was chosen, is in `docs/adr/0002-data-sheet-look-in-a-wide-frame.md`. Colours are tokens defined once in `global.css`: `:root` holds the light theme and `html.dark` the dark one. Tailwind exposes them through `@theme inline` as `bg-page`, `bg-surface`, `text-ink`, `text-muted`, `text-accent`, `text-ok` and `border-rule`; scoped `<style>` blocks use `var(--ink)` and the like. Use the tokens, never raw colours, so both themes keep working without dark-mode overrides.

Markdown code blocks are highlighted with GitHub's high-contrast themes, light and dark (`markdown.shikiConfig` in `astro.config.mjs`), because the default theme's comments fail AA; `global.css` switches to the dark colours under `html.dark`.

`src/styles/palette.test.ts` reads `global.css` (through `theme-colors.ts`) and checks that every text colour (`ink`, `muted`, `accent`, `ok`) reaches WCAG AA on both backgrounds (`page`, `surface`) in both themes. If you add a text or background token, add it to that test.

Fonts are IBM Plex Sans (`font-sans`, the default) and IBM Plex Mono (`font-mono`), configured in `astro.config.mjs` and loaded with `<Font>` in `BaseLayout.astro`. The type tokens `text-body` and `text-label` sit in `global.css` beside the colours, the `mono-label` utility is the small uppercase mono style for labels, and `.spec` is the key/value data-sheet list (used in the footer and on the Project, Post, Series and About pages). Running text goes in a `measure` (44rem) element inside the 64rem frame; add `prose` to it so its links keep an underline. The nav's current-page match and the footer's short URLs live in `src/components/nav.ts`.

Wrap rendered Post and Project Markdown in `prose article-body`. The home page pitch uses it too, to space its paragraphs. Its direct children use the text measure except for top-level figures and tables, which can span the frame. Use a top-level `<figure>` for a wide image.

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

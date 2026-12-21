---
title: This website
summary: A personal website and blog, built with Astro as a static site and developed with AI coding agents.
role: Author
status: active
startDate: 2026-06-23
stack: [Astro, TypeScript, Tailwind CSS, Vitest, Netlify]
links:
  repo: https://github.com/fabiofortkamp/fabiofortkamps-website
featured: true
topics: [ai-assisted-engineering, tooling]
---

This website started as an excuse to learn web development in more depth, and
[Astro](https://astro.build) in particular.

All content is written in Markdown. With the help of AI, I developed a data
model for the Projects, their Outputs and the Posts, so that everything is
linked and displayed consistently. Projects and Posts are Markdown files, and
Series and Topics are YAML, all in Astro content collections. The build checks
every link between them, so a broken reference never reaches the site.

The site is static. The only code that runs in the browser is the theme
toggle, the mobile menu and the email link, which is put together in the
browser so the address never appears in the page's HTML. How the site looks,
and who wrote what, is in the [colophon](/colophon/).

## Tooling

The site is written in [TypeScript](https://www.typescriptlang.org) and
styled with [Tailwind CSS](https://tailwindcss.com). The pages themselves only
lay things out; every decision about the content lives in small TypeScript
modules. They check the content rules, such as that every reference names a
real Project and that no Project is its own ancestor. They work out the
relations: which Projects are related, which Posts are about a Project, and
which Outputs make up the publications list on the About page. And they decide
what to show, such as grouping Projects by status and hiding any section that
would be empty.

Each module has unit tests in [Vitest](https://vitest.dev), and every page has
a render test, using Astro's Container API with fixture content. `astro check`
checks the types, [Prettier](https://prettier.io) formats the code, and a test
checks that every text colour meets
[WCAG AA contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
in both the light and the dark theme.

Most of the code is written with [Claude Code](https://claude.com/claude-code),
an AI coding agent. I plan the work as GitHub issues, and the agent works on a
short-lived branch per issue, test-first, with one tested commit per request.
I review each pull request before it's merged.

## Deployment

The site is hosted on [Netlify](https://www.netlify.com). On every
push and pull request, [GitHub Actions](https://github.com/features/actions)
runs the type check, the tests and the build. Netlify runs the same three
steps before each deploy, so a failing test leaves the previous version live.
Every pull request also gets its own preview deploy, which is where I review
new content, such as these Project pages, before it ships.

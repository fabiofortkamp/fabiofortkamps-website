# Colophon: notes for Fabio's text

An agent's draft of the Colophon, kept as raw material. It is not the page:
the Colophon shows `src/text/colophon.md`, written in Fabio's own words, and
stays hidden (with its footer link) until that file exists. Issue #5 asks it
to cover the stack, tests, CI, Netlify, the AI-assisted workflow, the
authorship policy, and a link to this repo. Check every fact against the repo
before using it.

## Stack

The site is static, built with [Astro](https://astro.build) and styled with
[Tailwind CSS](https://tailwindcss.com). Projects and Posts are Markdown files,
and Series and Topics are YAML, all in Astro content collections, and the
build fails if a reference between them is broken. Type is set in IBM Plex Sans
and IBM Plex Mono. The only browser code is the theme toggle, the mobile menu
and the email link.

## Tests

Logic lives in small TypeScript modules with Vitest unit tests. Every page type
has a render test, using Astro's Container API with fixture content.
`astro check` checks the types, and a test checks that every text colour meets
WCAG AA contrast in both themes.

## CI and hosting

GitHub Actions runs the type check, the tests and the build on every push and
pull request. The site is hosted on Netlify, which runs the same three steps
before each deploy, so a failing test leaves the previous version live. Every
pull request gets a deploy preview.

## An AI-assisted workflow

The work is planned as GitHub issues. Most of the code is written with Claude
Code, an AI coding agent, on short-lived branches that are reviewed and merged
through pull requests.

## Authorship

The Posts, the pitch on the home page, the story on the About page and this
colophon are Fabio's own words. Factual pages, such as the Project pages, are
drafted by an AI agent from checkable sources, and Fabio approves them before
they ship.

## Source

The source is on GitHub:
[github.com/fabiofortkamp/fabiofortkamps-website](https://github.com/fabiofortkamp/fabiofortkamps-website).

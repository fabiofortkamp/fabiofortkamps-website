# Fábio Pinto Fortkamp's website

Source for Fábio's personal website and blog, built with
[Astro](https://astro.build) and Tailwind CSS as a static site.

## Requirements

- Node.js 22.12 or newer (see `engines` in `package.json`)
- npm

## Install

```sh
npm install
```

## Run the dev server

```sh
npm run dev
```

The site is served at http://localhost:4321 and reloads as you edit.

## Build

```sh
npm run build
```

The static site is written to `dist/`.

## Preview the build

```sh
npm run build
npm run preview
```

This serves `dist/` at http://localhost:4321, as it will be deployed.

## Test

```sh
npm test
```

Runs the Vitest unit tests once.

## Format

```sh
npx prettier --write .
```

## More docs

- `AGENTS.md`: code structure, design rules and notes for coding agents
- `GLOSSARY.md`: the site's domain terms
- `docs/adr/`: architecture decision records
- `docs/switch-over-guide.md`: moving fabiofortkamp.com to Netlify
- The [v1 launch milestone](https://github.com/fabiofortkamp/fabiofortkamps-website/milestone/1): the launch plan and its issues

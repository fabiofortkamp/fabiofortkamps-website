// Fábio's own words that aren't Posts: Markdown files in `src/text/`, and
// the CV at `public/cv.pdf`. A page leaves out a section until its file
// exists, so nothing ships with placeholder words.
import { existsSync } from "node:fs";
import type { AstroComponentFactory } from "astro/runtime/server/index.js";

/** The text files a page can show. */
export type TextName = "pitch" | "about-story" | "experience" | "colophon";

const files = import.meta.glob<{ Content: AstroComponentFactory }>(
  "../text/*.md",
  { eager: true },
);

/** The rendered `src/text/<name>.md`, or undefined until it exists. */
export const siteText = (name: TextName) =>
  files[`../text/${name}.md`]?.Content;

/** Where the CV is served, or undefined until `public/cv.pdf` exists. */
export const cvUrl = () =>
  existsSync("public/cv.pdf") ? "/cv.pdf" : undefined;

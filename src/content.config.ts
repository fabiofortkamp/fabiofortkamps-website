// The content collections. Their shapes are checked here; the rules that
// span entries (references exist, no parent loops, …) are in
// `src/lib/content-rules.ts` and run when `src/lib/content.ts` loads content.
// The vocabulary is defined in GLOSSARY.md.
import { defineCollection, reference } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";
import { contentDate } from "./lib/content-date";

/** The fixed list of Topics, in `src/content/topics.yaml`. */
const topics = defineCollection({
  loader: file("src/content/topics.yaml"),
  schema: z.object({
    title: z.string(),
  }),
});

/** A finished artifact a Project produced. Outputs have no pages of their own. */
const output = z.object({
  type: z.enum(["thesis", "paper", "talk", "poster", "dataset"]),
  title: z.string(),
  date: contentDate,
  /**
   * Where to read it: a DOI or video as a full URL (a DOI as
   * `https://doi.org/…`), or a file in `public/` as a path from the site
   * root, like `/theses/phd-thesis.pdf`. Left out for a work with no public
   * copy, which is listed as plain text.
   */
  url: z.union([z.url(), z.string().regex(/^\/\S+$/)]).optional(),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "src/content/projects" }),
  schema: z.object({
    title: z.string(),
    /** One sentence. */
    summary: z.string(),
    role: z.string(),
    status: z.enum(["active", "finished", "archived"]),
    startDate: contentDate,
    /** Required unless the status is active. */
    endDate: contentDate.optional(),
    stack: z.array(z.string()).default([]),
    links: z
      .object({
        repo: z.url().optional(),
        site: z.url().optional(),
        docs: z.url().optional(),
      })
      .default({}),
    featured: z.boolean().default(false),
    parent: reference("projects").optional(),
    /** Declared on one of the two Projects; shown on both. */
    related: z.array(reference("projects")).default([]),
    topics: z.array(reference("topics")).default([]),
    outputs: z.array(output).default([]),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "src/content/posts" }),
  schema: z.object({
    title: z.string(),
    date: contentDate,
    description: z.string(),
    topics: z.array(reference("topics")),
    projects: z.array(reference("projects")).default([]),
    series: reference("series").optional(),
    /** The Post's place in its Series, from 1. */
    position: z.number().int().positive().optional(),
    /** Drafts show in `astro dev` but never in production builds. */
    draft: z.boolean().default(false),
  }),
});

const series = defineCollection({
  loader: glob({ pattern: "**/*.yaml", base: "src/content/series" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    projects: z.array(reference("projects")).default([]),
  }),
});

export const collections = { topics, projects, posts, series };

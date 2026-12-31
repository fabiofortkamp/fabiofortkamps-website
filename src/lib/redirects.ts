// Reads the redirect rules of netlify.toml and resolves a path against them
// the way Netlify does, so the tests can check the rules in the real file.
// Only what the rules use is supported: `:name` placeholders, each matching
// one path segment, with the trailing slash optional on both sides. It doesn't
// model shadowing: on Netlify, a rule without `force` never fires for a path
// the site has a page at.

import { parse } from "smol-toml";

export type Rule = {
  from: string;
  to: string;
  status: number;
  force: boolean;
};

/** The `[[redirects]]` rules of a netlify.toml, in file order. */
export const redirectRules = (toml: string): Rule[] => {
  const { redirects = [] } = parse(toml) as { redirects?: Partial<Rule>[] };
  return redirects.map(({ from, to, status = 301, force = false }) => {
    if (!from || !to) throw new Error("A redirect needs both from and to");
    if (from.includes("*") || from.includes("://"))
      throw new Error(`Unsupported redirect pattern: ${from}`);
    return { from, to, status, force };
  });
};

const segments = (path: string) => path.split("/").filter(Boolean);

/** The placeholder values if `path` matches `from`, else undefined. */
const placeholderValues = (from: string, path: string) => {
  const pattern = segments(from);
  const parts = segments(path);
  if (pattern.length !== parts.length) return undefined;
  const values: Record<string, string> = {};
  for (const [i, part] of pattern.entries()) {
    if (part.startsWith(":")) values[part.slice(1)] = parts[i];
    else if (part !== parts[i]) return undefined;
  }
  return values;
};

/** Where Netlify sends `path`: the first matching rule wins. */
export const redirectFor = (rules: Rule[], path: string) => {
  for (const { from, to, status } of rules) {
    const values = placeholderValues(from, path);
    if (!values) continue;
    const target = to.replace(/:(\w+)/g, (all, name) => values[name] ?? all);
    return { to: target, status };
  }
  return undefined;
};

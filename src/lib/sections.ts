// A page's section headings are numbered ("01 Featured projects"), counting
// only the sections that show.

/**
 * The number of each shown section, from 1, in the order given. A section
 * that would be empty is passed as `false` and gets no number.
 */
export const numberSections = <K extends string>(
  shown: Record<K, boolean>,
): Partial<Record<K, number>> => {
  const keys = (Object.keys(shown) as K[]).filter((key) => shown[key]);
  return Object.fromEntries(keys.map((key, i) => [key, i + 1])) as Partial<
    Record<K, number>
  >;
};

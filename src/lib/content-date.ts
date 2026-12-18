import { z } from "astro/zod";

/** A date in content: a date or date string, never a blank that becomes 1970. */
export const contentDate = z
  .union([z.date(), z.string()])
  .pipe(z.coerce.date());

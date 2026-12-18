import { z } from "astro/zod";

export const contentDate = z
  .union([z.date(), z.string()])
  .pipe(z.coerce.date());

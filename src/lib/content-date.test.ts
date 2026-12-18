import { expect, test } from "vitest";
import { contentDate } from "./content-date";

test("an optional date can be omitted but cannot be blank", () => {
  const endDate = contentDate.optional();
  expect(endDate.parse(undefined)).toBeUndefined();
  expect(endDate.safeParse(null).success).toBe(false);
  expect(endDate.safeParse("").success).toBe(false);
});

test("accepts dates and date strings", () => {
  const date = new Date("2025-01-01");
  expect(contentDate.parse(date)).toEqual(date);
  expect(contentDate.parse("2025-01-01")).toEqual(date);
});

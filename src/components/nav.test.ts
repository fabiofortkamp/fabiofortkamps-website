import { describe, expect, it } from "vitest";
import { isCurrentPage, shortUrl } from "./nav";

describe("isCurrentPage", () => {
  it("matches the same path", () => {
    expect(isCurrentPage("/about/", "/about/")).toBe(true);
  });

  it("ignores a trailing slash on either side", () => {
    expect(isCurrentPage("/about/", "/about")).toBe(true);
    expect(isCurrentPage("/about", "/about/")).toBe(true);
  });

  it("matches home only on the root path", () => {
    expect(isCurrentPage("/", "/")).toBe(true);
    expect(isCurrentPage("/", "/about/")).toBe(false);
  });

  it("does not match a different page", () => {
    expect(isCurrentPage("/blog/", "/tags/")).toBe(false);
  });
});

describe("shortUrl", () => {
  it("drops the scheme and www", () => {
    expect(shortUrl("https://www.linkedin.com/in/fpfortkamp")).toBe(
      "linkedin.com/in/fpfortkamp",
    );
  });

  it("drops the scheme when there is no www", () => {
    expect(shortUrl("https://github.com/fabiofortkamp")).toBe(
      "github.com/fabiofortkamp",
    );
  });
});

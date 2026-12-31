import { afterEach, describe, expect, it, vi } from "vitest";
import { existsSync } from "node:fs";
import { cvUrl } from "./text";

vi.mock("node:fs", () => ({ existsSync: vi.fn() }));

afterEach(() => vi.mocked(existsSync).mockReset());

describe("cvUrl", () => {
  it("serves the CV from /cv.pdf once public/cv.pdf exists", () => {
    vi.mocked(existsSync).mockReturnValue(true);

    expect(cvUrl()).toBe("/cv.pdf");
    expect(existsSync).toHaveBeenCalledWith("public/cv.pdf");
  });

  it("is undefined until public/cv.pdf exists", () => {
    vi.mocked(existsSync).mockReturnValue(false);

    expect(cvUrl()).toBeUndefined();
  });
});

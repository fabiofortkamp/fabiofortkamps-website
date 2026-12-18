import { expect, it } from "vitest";
import { revealEmail } from "./email";

it("turns a link carrying the address in parts into a mailto link", () => {
  const link = {
    dataset: { emailUser: "fabio", emailDomain: "fabiofortkamp.com" },
    href: "",
    textContent: "email",
  };

  revealEmail(link);

  expect(link.href).toBe("mailto:fabio@fabiofortkamp.com");
  expect(link.textContent).toBe("fabio@fabiofortkamp.com");
});

it("leaves a link without both parts alone", () => {
  const link = {
    dataset: { emailUser: "fabio" },
    href: "",
    textContent: "email",
  };

  revealEmail(link);

  expect(link).toEqual({
    dataset: { emailUser: "fabio" },
    href: "",
    textContent: "email",
  });
});

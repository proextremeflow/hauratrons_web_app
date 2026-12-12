import { describe, expect, it } from "vitest";
import { contactEmail } from "./contact";

describe("contactEmail", () => {
  it("is undefined when nothing is configured", () => {
    expect(contactEmail(undefined)).toBeUndefined();
    expect(contactEmail("")).toBeUndefined();
    expect(contactEmail("   ")).toBeUndefined();
  });

  it("accepts a plausible address and trims it", () => {
    expect(contactEmail(" hello@example.org ")).toBe("hello@example.org");
  });

  it("rejects values that are not an address or could break out of markup", () => {
    for (const bad of ["hello", "a@b", "a b@example.org", 'a"@example.org', "<a@example.org>"]) {
      expect(contactEmail(bad), bad).toBeUndefined();
    }
  });
});

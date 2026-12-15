import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { isVisualStyle, restoreStyleScript, STYLE_STORAGE_KEY, themeColors, visualStyles } from "./visual-style";

/** Runs the head script against a stand-in document and returns the style it set. */
function restore(getItem: (key: string) => string | null) {
  const root = { dataset: { style: "cinema" } };
  new Function("localStorage", "document", restoreStyleScript)({ getItem }, { documentElement: root });
  return root.dataset.style;
}

describe("visual styles", () => {
  it("accepts only the three known styles", () => {
    expect(visualStyles.every(isVisualStyle)).toBe(true);
    expect([null, "", "hell", 1].some(isVisualStyle)).toBe(false);
  });

  it("restores a stored style and ignores anything else", () => {
    expect(restore((key) => (key === STYLE_STORAGE_KEY ? "heaven" : null))).toBe("heaven");
    expect(restore(() => "javascript:alert(1)")).toBe("cinema");
    expect(restore(() => null)).toBe("cinema");
    expect(
      restore(() => {
        throw new Error("blocked");
      }),
    ).toBe("cinema");
  });

  it("keeps the browser bar colours equal to the page backgrounds", () => {
    const css = readFileSync("src/app/globals.css", "utf8");
    for (const color of Object.values(themeColors)) expect(css).toContain(`--color-obsidian: ${color};`);
  });
});

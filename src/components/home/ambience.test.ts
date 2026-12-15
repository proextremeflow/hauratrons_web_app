import { describe, expect, it } from "vitest";
import { createScene, formation } from "./ambience.mjs";

describe("ambience", () => {
  it("puts the birds in a V behind their leader", () => {
    expect(formation(5)).toEqual([
      { back: 0, side: 0 },
      { back: 1, side: -1 },
      { back: 1, side: 1 },
      { back: 2, side: -2 },
      { back: 2, side: 2 },
    ]);
  });

  it("knows only the three scenes", () => {
    for (const kind of ["sparks", "birds", "rain"]) expect(createScene(kind, 800, 600)).not.toBeNull();
    expect(createScene("", 800, 600)).toBeNull();
  });
});

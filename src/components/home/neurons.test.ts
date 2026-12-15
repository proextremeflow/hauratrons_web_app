import { describe, expect, it } from "vitest";
import { createAmbience, formation } from "./ambience.mjs";
import { cellCount, growNetwork } from "./neurons.mjs";

describe("neural network", () => {
  it("grows branching cells that are joined by axons, the same every time", () => {
    const net = growNetwork(1440, 750);
    expect(net.cells).toHaveLength(cellCount(1440, 750));
    for (const { from, to, axons } of net.cells) {
      expect(to - from).toBeGreaterThan(40);
      expect(axons).toHaveLength(3);
      for (const axon of axons) {
        const target = net.cells[axon.target];
        const end = (axon.to - 1) * 4;
        expect(net.lines[end + 2]).toBeCloseTo(target.x, 1);
        expect(net.lines[end + 3]).toBeCloseTo(target.y, 1);
      }
    }
    expect(growNetwork(1440, 750).lines).toEqual(net.lines);
  });

  it("stays small enough for a phone and for a very wide screen", () => {
    expect(growNetwork(390, 700).count).toBeLessThan(10000);
    expect(growNetwork(3840, 1100).count).toBeLessThan(50000);
  });
});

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

  it("knows only the three kinds", () => {
    for (const kind of ["sparks", "birds", "rain"]) expect(createAmbience(kind, 800, 600)).not.toBeNull();
    expect(createAmbience("", 800, 600)).toBeNull();
  });
});

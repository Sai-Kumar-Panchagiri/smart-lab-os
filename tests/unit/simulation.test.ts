import { describe, expect, it } from "vitest";
import { createSeededRng } from "@smart-lab-os/simulation";

describe("createSeededRng", () => {
  it("produces identical sequences for the same seed", () => {
    const rngA = createSeededRng(42);
    const rngB = createSeededRng(42);

    const seqA = Array.from({ length: 5 }, () => rngA());
    const seqB = Array.from({ length: 5 }, () => rngB());

    expect(seqA).toEqual(seqB);
    for (const value of seqA) {
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(1);
    }
  });

  it("produces different sequences for different seeds", () => {
    const rngA = createSeededRng(1);
    const rngB = createSeededRng(2);

    expect(rngA()).not.toEqual(rngB());
  });
});

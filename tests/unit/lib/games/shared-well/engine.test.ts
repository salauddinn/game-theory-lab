import { resolveSharedWellRound } from "@/lib/games/shared-well/engine";

describe("resolveSharedWellRound", () => {
  it("reduces the well when total extraction exceeds recovery", () => {
    const result = resolveSharedWellRound({
      wellLevel: 80,
      playerTake: 3,
      aiTakes: [3, 2, 3],
    });

    expect(result.nextWellLevel).toBeLessThan(80);
    expect(result.outcomeLabel).toBe("Overdrawn");
  });

  it("recovers the well when total extraction stays low", () => {
    const result = resolveSharedWellRound({
      wellLevel: 50,
      playerTake: 1,
      aiTakes: [1, 1, 1],
    });

    expect(result.nextWellLevel).toBeGreaterThan(50);
    expect(result.outcomeLabel).toBe("Recovering");
  });
});

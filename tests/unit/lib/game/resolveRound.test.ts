import { describe, expect, it } from "vitest";
import { resolveRound } from "@/lib/game/resolveRound";
import { createStrategyMap } from "@/lib/game/strategies";

describe("resolveRound", () => {
  it("rewards mutual cooperation more than mutual defection", () => {
    const result = resolveRound({
      playerMove: "C",
      opponentMove: "C",
      opponentKey: "always-cooperate",
      previousPlayerMove: null,
    });

    expect(result.playerPayoff).toBe(3);
    expect(result.aiPayoff).toBe(3);
    expect(result.outcomeLabel).toBe("Mutual cooperation");
  });

  it("returns the classic temptation payoff for defecting against cooperation", () => {
    const result = resolveRound({
      playerMove: "D",
      opponentMove: "C",
      opponentKey: "always-cooperate",
      previousPlayerMove: null,
    });

    expect(result.playerPayoff).toBe(5);
    expect(result.aiPayoff).toBe(0);
    expect(result.strategyTags).toContain("temptation");
  });
});

describe("createStrategyMap", () => {
  it("has tit-for-tat mirror the previous player move after round one", () => {
    const strategies = createStrategyMap();

    expect(strategies["tit-for-tat"].decide({ previousPlayerMove: null })).toBe("C");
    expect(strategies["tit-for-tat"].decide({ previousPlayerMove: "D" })).toBe("D");
  });
});

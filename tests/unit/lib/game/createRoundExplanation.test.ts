import { describe, expect, it } from "vitest";
import { createRoundExplanation } from "@/lib/game/createRoundExplanation";

describe("createRoundExplanation", () => {
  it("explains the short-term temptation of defecting against cooperation", () => {
    const explanation = createRoundExplanation({
      playerMove: "D",
      aiMove: "C",
      playerPayoff: 5,
      aiPayoff: 0,
      outcomeLabel: "You betrayed a trusting partner",
      resultSummary: "You gained the highest short-term reward this round.",
      strategyTags: ["temptation", "betrayal"],
      opponentKey: "always-cooperate",
    });

    expect(explanation.whyItHappened).toMatch(/highest short-term reward/i);
    expect(explanation.pattern).toMatch(/trust becomes fragile/i);
  });
});

import type { RoundResult } from "./types";

export function createRoundExplanation(result: RoundResult) {
  const whyItHappened =
    result.playerMove === "D" && result.aiMove === "C"
      ? "Defecting against cooperation gives you the highest short-term reward in the classic payoff table."
      : result.playerMove === "C" && result.aiMove === "D"
        ? "Cooperating was generous, but it was punished because the opponent chose self-protection."
        : result.playerMove === "C" && result.aiMove === "C"
          ? "Both sides trusted each other, so both earned a strong shared outcome."
          : "Both sides played defensively, which avoided the worst betrayal but still left value on the table.";

  const pattern =
    result.playerMove === "D" && result.aiMove === "C"
      ? "This shows why trust becomes fragile when betrayal pays more in a single round."
      : result.playerMove === "C" && result.aiMove === "D"
        ? "This shows the risk of cooperation when the other side does not match it."
        : result.playerMove === "C" && result.aiMove === "C"
          ? "This shows how cooperation can create a better shared result."
          : "This shows how fear of betrayal can trap both sides in a weaker equilibrium.";

  return {
    whatYouChose: `You chose ${result.playerMove === "C" ? "Cooperate" : "Defect"}.`,
    whatTheyChose: `The opponent chose ${result.aiMove === "C" ? "Cooperate" : "Defect"}.`,
    whyItHappened,
    pattern,
  };
}

import { resolveTrustFallRound } from "@/lib/games/prisoners-dilemma/engine";
import type { Move, RoundResult, StrategyKey } from "./types";

export function resolveRound({
  playerMove,
  opponentMove,
  opponentKey,
}: {
  playerMove: Move;
  opponentMove: Move;
  opponentKey: StrategyKey;
  previousPlayerMove: Move | null;
}): RoundResult {
  const engineResult = resolveTrustFallRound({
    playerMove,
    aiMove: opponentMove,
  });

  const baseResult = {
    playerMove,
    aiMove: opponentMove,
    playerPayoff: engineResult.playerPayoff,
    aiPayoff: engineResult.aiPayoff,
    opponentKey,
    outcomeLabel: engineResult.outcomeLabel,
  };

  if (playerMove === "C" && opponentMove === "C") {
    return {
      ...baseResult,
      resultSummary: "You both stayed quiet and earned a solid outcome.",
      strategyTags: ["trust", "stability"],
    };
  }

  if (playerMove === "D" && opponentMove === "C") {
    return {
      ...baseResult,
      resultSummary: "You gained the highest short-term reward this round.",
      strategyTags: ["temptation", "betrayal"],
    };
  }

  if (playerMove === "C" && opponentMove === "D") {
    return {
      ...baseResult,
      resultSummary: "Trust was punished because the opponent defected.",
      strategyTags: ["risk", "betrayal"],
    };
  }

  return {
    ...baseResult,
    resultSummary: "You both protected yourselves and both did poorly.",
    strategyTags: ["defense", "stalemate"],
  };
}

import { getPayoff } from "./payoffMatrix";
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
  const [playerPayoff, aiPayoff] = getPayoff(playerMove, opponentMove);

  if (playerMove === "C" && opponentMove === "C") {
    return {
      playerMove,
      aiMove: opponentMove,
      playerPayoff,
      aiPayoff,
      opponentKey,
      outcomeLabel: "Mutual cooperation",
      resultSummary: "You both stayed quiet and earned a solid outcome.",
      strategyTags: ["trust", "stability"],
    };
  }

  if (playerMove === "D" && opponentMove === "C") {
    return {
      playerMove,
      aiMove: opponentMove,
      playerPayoff,
      aiPayoff,
      opponentKey,
      outcomeLabel: "You betrayed a trusting partner",
      resultSummary: "You gained the highest short-term reward this round.",
      strategyTags: ["temptation", "betrayal"],
    };
  }

  if (playerMove === "C" && opponentMove === "D") {
    return {
      playerMove,
      aiMove: opponentMove,
      playerPayoff,
      aiPayoff,
      opponentKey,
      outcomeLabel: "You were betrayed",
      resultSummary: "Trust was punished because the opponent defected.",
      strategyTags: ["risk", "betrayal"],
    };
  }

  return {
    playerMove,
    aiMove: opponentMove,
    playerPayoff,
    aiPayoff,
    opponentKey,
    outcomeLabel: "Mutual defection",
    resultSummary: "You both protected yourselves and both did poorly.",
    strategyTags: ["defense", "stalemate"],
  };
}

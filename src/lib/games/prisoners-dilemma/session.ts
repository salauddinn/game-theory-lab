import { createRoundExplanation } from "@/lib/game/createRoundExplanation";
import { resolveRound } from "@/lib/game/resolveRound";
import type { Move, RoundResult } from "@/lib/game/types";

export type TrustFallRoundRecord = {
  roundNumber: number;
  predictedAiMove: Move | null;
  predictionMatched: boolean | null;
  aiMove: Move;
  result: RoundResult;
  explanation: ReturnType<typeof createRoundExplanation>;
};

export type TrustFallSession = {
  opponentKey: "tit-for-tat";
  maxRounds: number;
  currentRound: number;
  previousPlayerMove: Move | null;
  totalPlayerScore: number;
  totalAiScore: number;
  completed: boolean;
  rounds: TrustFallRoundRecord[];
};

export function createTrustFallSession(maxRounds = 5): TrustFallSession {
  return {
    opponentKey: "tit-for-tat",
    maxRounds,
    currentRound: 1,
    previousPlayerMove: null,
    totalPlayerScore: 0,
    totalAiScore: 0,
    completed: false,
    rounds: [],
  };
}

export function resetTrustFallSession(maxRounds = 5) {
  return createTrustFallSession(maxRounds);
}

export function playTrustFallRound(
  session: TrustFallSession,
  {
    playerMove,
    predictedAiMove,
  }: {
    playerMove: Move;
    predictedAiMove: Move | null;
  },
) {
  const aiMove: Move = session.previousPlayerMove ?? "C";
  const result = resolveRound({
    playerMove,
    opponentMove: aiMove,
    opponentKey: "tit-for-tat",
    previousPlayerMove: session.previousPlayerMove,
  });

  const round: TrustFallRoundRecord = {
    roundNumber: session.rounds.length + 1,
    predictedAiMove,
    predictionMatched: predictedAiMove === null ? null : predictedAiMove === aiMove,
    aiMove,
    result,
    explanation: createRoundExplanation(result),
  };

  const rounds = [...session.rounds, round];
  const completed = rounds.length >= session.maxRounds;

  return {
    round,
    session: {
      ...session,
      currentRound: completed ? session.maxRounds : rounds.length + 1,
      previousPlayerMove: playerMove,
      totalPlayerScore: session.totalPlayerScore + result.playerPayoff,
      totalAiScore: session.totalAiScore + result.aiPayoff,
      completed,
      rounds,
    },
  };
}

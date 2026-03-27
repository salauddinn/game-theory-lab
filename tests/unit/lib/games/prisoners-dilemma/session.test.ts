import { describe, expect, it } from "vitest";
import {
  createTrustFallSession,
  playTrustFallRound,
  resetTrustFallSession,
} from "@/lib/games/prisoners-dilemma/session";

describe("trust-fall session helpers", () => {
  it("starts a five-round tit-for-tat session with no history", () => {
    const session = createTrustFallSession();

    expect(session.opponentKey).toBe("tit-for-tat");
    expect(session.maxRounds).toBe(5);
    expect(session.currentRound).toBe(1);
    expect(session.totalPlayerScore).toBe(0);
    expect(session.totalAiScore).toBe(0);
    expect(session.completed).toBe(false);
    expect(session.rounds).toEqual([]);
  });

  it("has tit-for-tat cooperate first and then mirror the player's previous move", () => {
    const initial = createTrustFallSession();
    const firstTurn = playTrustFallRound(initial, {
      playerMove: "D",
      predictedAiMove: "C",
    });

    expect(firstTurn.round.aiMove).toBe("C");
    expect(firstTurn.round.predictionMatched).toBe(true);
    expect(firstTurn.session.previousPlayerMove).toBe("D");
    expect(firstTurn.session.currentRound).toBe(2);

    const secondTurn = playTrustFallRound(firstTurn.session, {
      playerMove: "C",
      predictedAiMove: "D",
    });

    expect(secondTurn.round.aiMove).toBe("D");
    expect(secondTurn.round.predictionMatched).toBe(true);
    expect(secondTurn.session.previousPlayerMove).toBe("C");
    expect(secondTurn.session.rounds).toHaveLength(2);
  });

  it("marks the session complete after round five and reset returns the initial state", () => {
    let session = createTrustFallSession();

    for (let index = 0; index < 5; index += 1) {
      session = playTrustFallRound(session, {
        playerMove: index % 2 === 0 ? "C" : "D",
        predictedAiMove: "C",
      }).session;
    }

    expect(session.completed).toBe(true);
    expect(session.currentRound).toBe(5);
    expect(session.rounds).toHaveLength(5);

    const reset = resetTrustFallSession();
    expect(reset).toEqual(createTrustFallSession());
  });
});

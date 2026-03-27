"use client";

import { ReactNode, useState } from "react";
import { MissionArenaShell } from "@/components/missions/MissionArenaShell";
import { ExplanationPanel } from "@/components/home/ExplanationPanel";
import { RoundControls } from "@/components/home/RoundControls";
import { RoundResultCard } from "@/components/home/RoundResultCard";
import { RoundHistory } from "@/components/missions/shared/RoundHistory";
import { SystemStateCard } from "@/components/missions/shared/SystemStateCard";
import {
  createTrustFallSession,
  playTrustFallRound,
  resetTrustFallSession,
} from "@/lib/games/prisoners-dilemma/session";
import type { Move } from "@/lib/game/types";

export function TrustFallArena({
  title,
  concept,
  story,
  objective,
  explain,
  futureUse,
  tryNext,
}: {
  title: string;
  concept: string;
  story: ReactNode;
  objective: ReactNode;
  explain: ReactNode;
  futureUse: ReactNode;
  tryNext: ReactNode;
}) {
  const [session, setSession] = useState(() => createTrustFallSession());
  const [prediction, setPrediction] = useState<Move | null>(null);
  const [lastRoundIndex, setLastRoundIndex] = useState<number | null>(null);

  const lastRound = lastRoundIndex === null ? null : session.rounds[lastRoundIndex];

  function handleMove(playerMove: Move) {
    const next = playTrustFallRound(session, {
      playerMove,
      predictedAiMove: prediction,
    });

    setSession(next.session);
    setPrediction(null);
    setLastRoundIndex(next.session.rounds.length - 1);
  }

  function handleRestart() {
    setSession(resetTrustFallSession());
    setPrediction(null);
    setLastRoundIndex(null);
  }

  return (
    <MissionArenaShell
      title={title}
      concept={concept}
      scenario={story}
      objective={objective}
      completed={session.completed}
      onRestart={handleRestart}
      systemState={
        <div className="grid gap-4 sm:grid-cols-3">
          <SystemStateCard label="Round" value={`${session.currentRound} / ${session.maxRounds}`} />
          <SystemStateCard label="Your Score" value={session.totalPlayerScore} />
          <SystemStateCard
            label="Opponent Rule"
            value="Tit-for-Tat"
            detail="Cooperates first, then mirrors your last move."
          />
        </div>
      }
      playArea={
        <section className="space-y-4 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-6">
          <div className="space-y-2">
            <h2 className="text-base font-bold">Predict the next move</h2>
            <div className="flex gap-3">
              <button
                type="button"
                disabled={session.completed}
                onClick={() => setPrediction("C")}
                className={`rounded-xl px-4 py-2 text-sm font-semibold disabled:opacity-40 ${prediction === "C" ? "bg-primary text-white" : "border border-[var(--glass-border)]"}`}
              >
                They will cooperate
              </button>
              <button
                type="button"
                disabled={session.completed}
                onClick={() => setPrediction("D")}
                className={`rounded-xl px-4 py-2 text-sm font-semibold disabled:opacity-40 ${prediction === "D" ? "bg-defect text-white" : "border border-[var(--glass-border)]"}`}
              >
                They will defect
              </button>
            </div>
          </div>

          <RoundControls onChoose={handleMove} disabled={session.completed} />

          {lastRound ? (
            <div className="space-y-4">
              <RoundResultCard result={lastRound.result} />
              <ExplanationPanel result={lastRound.result} />
            </div>
          ) : (
            <p className="text-sm text-[var(--text-muted)]">
              Tit-for-Tat starts by cooperating, then mirrors your previous move. Play the first round and see what trust feels like.
            </p>
          )}
        </section>
      }
      insightRail={
        <>
          <SystemStateCard
            label="Prediction"
            value={
              lastRound?.predictionMatched === null
                ? "No call yet"
                : lastRound?.predictionMatched
                  ? "Correct"
                  : "Missed"
            }
            detail={
              lastRound
                ? `You predicted ${lastRound.predictedAiMove ?? "—"}, AI played ${lastRound.aiMove}.`
                : "Make a prediction before choosing your move."
            }
          />
          <RoundHistory
            items={session.rounds.map((round) => ({
              roundNumber: round.roundNumber,
              playerMove: round.result.playerMove,
              aiMove: round.aiMove,
              predictionMatched: round.predictionMatched,
            }))}
          />
        </>
      }
      conceptReveal={explain}
      transfer={
        <div className="space-y-4">
          <div>{futureUse}</div>
          <div className="border-t border-[var(--glass-border)] pt-4 text-[var(--text-muted)]">{tryNext}</div>
        </div>
      }
    />
  );
}

"use client";

import { ReactNode, useState } from "react";
import { MissionArenaShell } from "@/components/missions/MissionArenaShell";
import { SystemStateCard } from "@/components/missions/shared/SystemStateCard";
import { RoundHistory } from "@/components/missions/shared/RoundHistory";
import type { RoundHistoryItem } from "@/components/missions/shared/RoundHistory";
import { resolveSharedWellRound } from "@/lib/games/shared-well/engine";

export function SharedWellArena({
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
  const [wellLevel, setWellLevel] = useState(100);
  const [currentRound, setCurrentRound] = useState(1);
  const maxRounds = 10;
  const [history, setHistory] = useState<RoundHistoryItem[]>([]);

  const completed = wellLevel === 0 || currentRound > maxRounds;

  const aiTakes = [
    { name: "Careful Carol", amount: 1 },
    { name: "Balanced Bob", amount: 2 },
    { name: "Greedy Gary", amount: 3 },
  ];

  function handleTake(playerTake: number) {
    const aiAmounts = aiTakes.map((ai) => ai.amount);
    const result = resolveSharedWellRound({
      wellLevel,
      playerTake,
      aiTakes: aiAmounts,
    });

    setWellLevel(result.nextWellLevel);
    setHistory([
      ...history,
      {
        roundNumber: currentRound,
        playerMove: `Took ${playerTake}`,
        aiMove: `Village took ${result.totalTake - playerTake}`,
        predictionMatched: result.nextWellLevel > wellLevel, // Just using this field visually for "Recovered vs Drained"
      },
    ]);
    setCurrentRound((c) => c + 1);
  }

  function handleRestart() {
    setWellLevel(100);
    setCurrentRound(1);
    setHistory([]);
  }

  return (
    <MissionArenaShell
      title={title}
      concept={concept}
      scenario={story}
      objective={objective}
      completed={completed}
      onRestart={handleRestart}
      systemState={
        <div className="grid gap-4 sm:grid-cols-2">
          <SystemStateCard label="Season" value={`${Math.min(currentRound, maxRounds)} / ${maxRounds}`} />
          <SystemStateCard label="Well Level" value={`${wellLevel}%`} />
        </div>
      }
      playArea={
        <section className="space-y-6 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-[var(--text-muted)]">Well Capacity</span>
              <span className="text-sm font-bold">{wellLevel}%</span>
            </div>
            <div className="h-4 w-full overflow-hidden rounded-full bg-[var(--glass-border)]">
              <div
                className="h-full bg-blue-500 transition-all duration-500 ease-in-out"
                style={{ width: `${wellLevel}%`, backgroundColor: wellLevel < 30 ? 'red' : 'var(--primary)' }}
              />
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              The well recovers slightly each season. If total extraction is too high, it drains.
            </p>
          </div>

          <div className="space-y-4 pt-4 border-t border-[var(--glass-border)]">
            <h2 className="text-base font-bold">Your turn: How much water will you take?</h2>
            <div className="flex gap-3">
              {[1, 2, 3, 4].map((amount) => (
                <button
                  key={amount}
                  type="button"
                  disabled={completed}
                  onClick={() => handleTake(amount)}
                  className="rounded-xl bg-secondary px-6 py-3 font-semibold text-white disabled:opacity-40"
                >
                  Take {amount}
                </button>
              ))}
            </div>
          </div>

          {completed && (
            <div className="mt-4 rounded-xl bg-[var(--glass-hover)] p-4 text-center font-bold">
              {wellLevel === 0 ? "The well ran dry. The village collapsed." : "You survived 10 seasons! The well is sustained."}
            </div>
          )}
        </section>
      }
      insightRail={
        <>
          <SystemStateCard
            label="Villager Habits"
            value="Predictable"
            detail={aiTakes.map(a => `${a.name} takes ${a.amount}`).join(", ")}
          />
          <RoundHistory
            items={history.map((h) => ({
              roundNumber: h.roundNumber,
              playerMove: h.playerMove,
              aiMove: h.aiMove,
              predictionMatched: h.predictionMatched,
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

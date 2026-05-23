"use client";

import { ReactNode, useState } from "react";
import { MissionArenaShell } from "@/components/missions/MissionArenaShell";
import { SystemStateCard } from "@/components/missions/shared/SystemStateCard";
import { RoundHistory } from "@/components/missions/shared/RoundHistory";
import type { RoundHistoryItem } from "@/components/missions/shared/RoundHistory";
import { resolveUltimatumOffer } from "@/lib/games/take-it-or-leave-it/engine";

export function UltimatumArena({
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
  const personas = [
    { name: "Pushover Pete", minAcceptable: 1, description: "Will accept almost anything." },
    { name: "Fair Fiona", minAcceptable: 4, description: "Expects a roughly even split." },
    { name: "Spiteful Sam", minAcceptable: 5, description: "Will reject if not given at least half." },
    { name: "Generous George", minAcceptable: 2, description: "Happy with a small share." },
  ];

  const pot = 10;
  const [currentRound, setCurrentRound] = useState(0);
  const [offer, setOffer] = useState(5);
  const [history, setHistory] = useState<RoundHistoryItem[]>([]);
  const [totalProfit, setTotalProfit] = useState(0);

  const completed = currentRound >= personas.length;
  const currentPersona = personas[currentRound];

  function handleOffer() {
    if (completed) return;

    const result = resolveUltimatumOffer({
      pot,
      playerOfferToOpponent: offer,
      minimumAcceptable: currentPersona.minAcceptable,
    });

    setTotalProfit((p) => p + result.playerPayoff);
    setHistory([
      ...history,
      {
        roundNumber: currentRound + 1,
        playerMove: `Offered ${offer}`,
        aiMove: result.accepted ? "Accepted" : "Rejected",
        predictionMatched: result.accepted,
      },
    ]);
    setCurrentRound((r) => r + 1);
    setOffer(5); // Reset slider
  }

  function handleRestart() {
    setCurrentRound(0);
    setTotalProfit(0);
    setHistory([]);
    setOffer(5);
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
        <div className="grid gap-4 sm:grid-cols-3">
          <SystemStateCard label="Pot" value={pot.toString()} />
          <SystemStateCard label="Round" value={`${Math.min(currentRound + 1, personas.length)} / ${personas.length}`} />
          <SystemStateCard label="Total Profit" value={totalProfit.toString()} />
        </div>
      }
      playArea={
        <section className="space-y-6 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-6">
          {!completed ? (
            <div className="space-y-6">
              <div className="rounded-xl border border-[var(--glass-border)] bg-[var(--glass-hover)] p-4">
                <h3 className="text-sm font-bold text-[var(--text-muted)]">Current Opponent</h3>
                <p className="mt-1 font-bold">{currentPersona.name}</p>
                <p className="text-xs text-[var(--text-muted)]">{currentPersona.description}</p>
              </div>

              <div className="space-y-4 pt-4">
                <div className="flex justify-between font-bold">
                  <span>You keep: {pot - offer}</span>
                  <span>They get: {offer}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max={pot}
                  value={offer}
                  onChange={(e) => setOffer(parseInt(e.target.value))}
                  className="w-full accent-primary"
                />
              </div>

              <button
                type="button"
                onClick={handleOffer}
                className="w-full rounded-xl bg-primary px-6 py-3 font-semibold text-white"
              >
                Make Offer
              </button>
            </div>
          ) : (
            <div className="space-y-4 text-center">
              <h3 className="text-xl font-bold">Game Over</h3>
              <p className="text-[var(--text-muted)]">You finished with a total profit of <span className="font-bold text-white">{totalProfit}</span>.</p>
              <div className="rounded-xl bg-[var(--glass-hover)] p-4 text-sm text-left">
                <span className="font-bold">Summary:</span> {totalProfit > 20 ? "Excellent negotiation! You maximized your returns without triggering rejections." : "You either offered too much or got rejected too often. Balancing fairness and profit is tricky."}
              </div>
            </div>
          )}
        </section>
      }
      insightRail={
        <div className="space-y-4">
          <SystemStateCard
            label="Game Rules"
            value="Ultimatum"
            detail="If they reject your offer, you both get 0."
          />
          <RoundHistory
            items={history.map((h) => ({
              roundNumber: h.roundNumber,
              playerMove: h.playerMove,
              aiMove: h.aiMove,
              predictionMatched: h.predictionMatched,
            }))}
          />
        </div>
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

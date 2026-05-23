"use client";

import { ReactNode, useState, useEffect } from "react";
import { MissionArenaShell } from "@/components/missions/MissionArenaShell";
import { SystemStateCard } from "@/components/missions/shared/SystemStateCard";
import { RoundHistory } from "@/components/missions/shared/RoundHistory";
import type { RoundHistoryItem } from "@/components/missions/shared/RoundHistory";
import { resolveBlindAuctionRound } from "@/lib/games/blind-auction/engine";

export function BlindAuctionArena({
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
  const maxRounds = 5;
  const [currentRound, setCurrentRound] = useState(1);
  const [playerValue, setPlayerValue] = useState(0);
  const [bid, setBid] = useState(0);
  const [history, setHistory] = useState<RoundHistoryItem[]>([]);
  const [totalProfit, setTotalProfit] = useState(0);
  const [wins, setWins] = useState(0);

  const completed = currentRound > maxRounds;

  // Generate a random private value between 50 and 100 for the round
  useEffect(() => {
    if (!completed) {
      setPlayerValue(Math.floor(Math.random() * 51) + 50);
    }
  }, [currentRound, completed]);

  // Sync initial bid slider when value changes
  useEffect(() => {
    setBid(Math.floor(playerValue * 0.8));
  }, [playerValue]);

  function handleBid() {
    if (completed) return;

    // AI bids between 40 and 90
    const aiBids = [
      Math.floor(Math.random() * 21) + 40, // 40-60
      Math.floor(Math.random() * 21) + 50, // 50-70
      Math.floor(Math.random() * 21) + 70, // 70-90
    ];

    const result = resolveBlindAuctionRound({
      playerValue,
      playerBid: bid,
      aiBids,
    });

    setTotalProfit((p) => p + result.profit);
    if (result.won) setWins((w) => w + 1);

    setHistory([
      ...history,
      {
        roundNumber: currentRound,
        playerMove: `Bid ${bid} (Val: ${playerValue})`,
        aiMove: result.won ? `Won! (Profit: ${result.profit})` : `Lost to ${result.highestBid}`,
        predictionMatched: result.won && result.profit > 0, // Green if won and profitable
      },
    ]);
    setCurrentRound((r) => r + 1);
  }

  function handleRestart() {
    setCurrentRound(1);
    setTotalProfit(0);
    setWins(0);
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
        <div className="grid gap-4 sm:grid-cols-3">
          <SystemStateCard label="Round" value={`${Math.min(currentRound, maxRounds)} / ${maxRounds}`} />
          <SystemStateCard label="Auctions Won" value={`${wins}`} />
          <SystemStateCard label="Total Profit" value={`${totalProfit}`} />
        </div>
      }
      playArea={
        <section className="space-y-6 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-6">
          {!completed ? (
            <div className="space-y-6">
              <div className="rounded-xl border border-[var(--glass-border)] bg-[var(--glass-hover)] p-4 text-center">
                <h3 className="text-sm font-bold text-[var(--text-muted)]">Your Private Value</h3>
                <p className="mt-1 text-3xl font-bold text-white">{playerValue}</p>
                <p className="text-xs text-[var(--text-muted)]">This item is worth {playerValue} coins to you.</p>
              </div>

              <div className="space-y-4 pt-4">
                <div className="flex justify-between font-bold">
                  <span>Bid Amount: {bid}</span>
                  <span className={playerValue - bid < 0 ? "text-red-500" : "text-green-500"}>
                    Potential Profit: {playerValue - bid}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={bid}
                  onChange={(e) => setBid(parseInt(e.target.value))}
                  className="w-full accent-primary"
                />
              </div>

              <button
                type="button"
                onClick={handleBid}
                className="w-full rounded-xl bg-primary px-6 py-3 font-semibold text-white"
              >
                Submit Bid
              </button>
            </div>
          ) : (
            <div className="space-y-4 text-center">
              <h3 className="text-xl font-bold">Auction Closed</h3>
              <p className="text-[var(--text-muted)]">
                You won <span className="font-bold text-white">{wins}</span> auctions with a total profit of <span className="font-bold text-white">{totalProfit}</span>.
              </p>
              <div className="rounded-xl bg-[var(--glass-hover)] p-4 text-sm text-left">
                <span className="font-bold">Summary:</span> {totalProfit < 0 ? "You suffered from the Winner's Curse! You overpaid for the items you won." : "Good bidding! You managed to win items for less than they were worth to you."}
              </div>
            </div>
          )}
        </section>
      }
      insightRail={
        <div className="space-y-4">
          <SystemStateCard
            label="Game Rules"
            value="First-Price Blind"
            detail="Highest bidder pays their bid. If you win and bid > value, your profit is negative."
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

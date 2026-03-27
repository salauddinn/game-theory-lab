"use client";

import { useState } from "react";
import { resolveBlindAuctionRound } from "@/lib/games/blind-auction/engine";

type Props = { onComplete?: (summary: string) => void };

export function BlindAuctionPlaySurface({ onComplete }: Props) {
  const [summary, setSummary] = useState("Your private value is 82. Place a bid.");
  const [played, setPlayed] = useState(false);

  function bid(amount: number) {
    const result = resolveBlindAuctionRound({
      playerValue: 82,
      playerBid: amount,
      aiBids: [58, 65, 71],
    });

    const msg = `${result.outcomeLabel}. Highest bid ${result.highestBid}. Profit ${result.profit}.`;
    setSummary(msg);
    if (!played) {
      setPlayed(true);
      onComplete?.(msg);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        {[60, 70, 80, 90].map((amount) => (
          <button
            key={amount}
            type="button"
            className="rounded-xl bg-secondary px-4 py-2 font-semibold text-white"
            onClick={() => bid(amount)}
          >
            Bid {amount}
          </button>
        ))}
      </div>
      <p className="text-[var(--text-muted)]">{summary}</p>
    </div>
  );
}

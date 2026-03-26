"use client";

import { useState } from "react";
import { resolveBlindAuctionRound } from "@/lib/games/blind-auction/engine";

export function BlindAuctionPlaySurface() {
  const [summary, setSummary] = useState("Your private value is 82. Place a bid.");

  function bid(amount: number) {
    const result = resolveBlindAuctionRound({
      playerValue: 82,
      playerBid: amount,
      aiBids: [58, 65, 71],
    });

    setSummary(
      `${result.outcomeLabel}. Highest bid ${result.highestBid}. Profit ${result.profit}.`,
    );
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

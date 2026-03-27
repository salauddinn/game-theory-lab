"use client";

import { useState } from "react";
import { resolveUltimatumOffer } from "@/lib/games/take-it-or-leave-it/engine";

type Props = { onComplete?: (summary: string) => void };

export function UltimatumPlaySurface({ onComplete }: Props) {
  const [summary, setSummary] = useState("Choose the split you want to offer.");
  const [played, setPlayed] = useState(false);

  function sendOffer(amount: number) {
    const result = resolveUltimatumOffer({
      pot: 10,
      playerOfferToOpponent: amount,
      minimumAcceptable: 3,
    });

    const msg = result.accepted
      ? `Accepted. You keep ${result.playerPayoff} and the opponent gets ${result.aiPayoff}.`
      : "Rejected. The offer felt unfair, so both sides got 0.";

    setSummary(msg);
    if (!played) {
      setPlayed(true);
      onComplete?.(msg);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        {[1, 3, 4, 5].map((offer) => (
          <button
            key={offer}
            type="button"
            className="rounded-xl bg-primary px-4 py-2 font-semibold text-white"
            onClick={() => sendOffer(offer)}
          >
            Offer {offer}
          </button>
        ))}
      </div>
      <p className="text-[var(--text-muted)]">{summary}</p>
    </div>
  );
}

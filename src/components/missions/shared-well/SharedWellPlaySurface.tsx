"use client";

import { useState } from "react";
import { resolveSharedWellRound } from "@/lib/games/shared-well/engine";

type Props = { onComplete?: (summary: string) => void };

export function SharedWellPlaySurface({ onComplete }: Props) {
  const [wellLevel, setWellLevel] = useState(80);
  const [lastOutcome, setLastOutcome] = useState("Choose how much water to take.");
  const [played, setPlayed] = useState(false);

  function playRound(playerTake: number) {
    const result = resolveSharedWellRound({
      wellLevel,
      playerTake,
      aiTakes: [1, 2, 3],
    });

    setWellLevel(result.nextWellLevel);
    const msg = `${result.outcomeLabel}: the well is now at ${result.nextWellLevel}%.`;
    setLastOutcome(msg);
    if (!played) {
      setPlayed(true);
      onComplete?.(msg);
    }
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-tertiary">Well health: {wellLevel}%</p>
      <div className="flex gap-3">
        {[1, 2, 3].map((amount) => (
          <button
            key={amount}
            type="button"
            className="rounded-xl bg-primary px-4 py-2 font-semibold text-white"
            onClick={() => playRound(amount)}
          >
            Take {amount}
          </button>
        ))}
      </div>
      <p className="text-[var(--text-muted)]">{lastOutcome}</p>
    </div>
  );
}

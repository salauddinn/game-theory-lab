"use client";

import { useState } from "react";
import { simulateSkyHunters } from "@/lib/games/sky-hunters/engine";

export function SkyHuntersPlaySurface() {
  const [summary, setSummary] = useState("Set a starting mix and run the flock.");

  function run() {
    const result = simulateSkyHunters({ hawks: 60, doves: 40, generations: 12 });
    const last = result.snapshots.at(-1);
    setSummary(`After ${result.snapshots.length} generations: Hawks ${last?.hawks}, Doves ${last?.doves}.`);
  }

  return (
    <div className="space-y-4">
      <button
        type="button"
        className="rounded-xl bg-secondary px-4 py-2 font-semibold text-white"
        onClick={run}
      >
        Run simulation
      </button>
      <p className="text-[var(--text-muted)]">{summary}</p>
    </div>
  );
}

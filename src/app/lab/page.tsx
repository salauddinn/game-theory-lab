"use client";

import { useState } from "react";

export default function LabPage() {
  const [gameType, setGameType] = useState("trust-fall");
  const [summary, setSummary] = useState("Choose a game and run a simulation.");

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-6">
      <section className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-8 backdrop-blur">
        <label className="block text-sm font-semibold" htmlFor="game-type">
          Game type
        </label>
        <select
          id="game-type"
          className="mt-2 rounded-xl border border-[var(--glass-border)] bg-transparent px-3 py-2"
          value={gameType}
          onChange={(event) => setGameType(event.target.value)}
        >
          <option value="trust-fall">Trust Fall</option>
          <option value="shared-well">Shared Well</option>
          <option value="sky-hunters">Sky Hunters</option>
          <option value="take-it-or-leave-it">Take It or Leave It</option>
          <option value="blind-auction">Blind Auction</option>
        </select>
        <button
          type="button"
          className="mt-4 rounded-xl bg-primary px-4 py-2 font-semibold text-white"
          onClick={() => setSummary(`Simulation ran for ${gameType}.`)}
        >
          Run simulation
        </button>
        <p className="mt-4 text-[var(--text-muted)]">{summary}</p>
      </section>
    </main>
  );
}

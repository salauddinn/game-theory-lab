"use client";

import { useState } from "react";
import { createTrustFallSession, playTrustFallRound } from "@/lib/games/prisoners-dilemma/session";
import { resolveSharedWellRound } from "@/lib/games/shared-well/engine";
import { simulateSkyHunters } from "@/lib/games/sky-hunters/engine";
import { resolveUltimatumOffer } from "@/lib/games/take-it-or-leave-it/engine";
import { resolveBlindAuctionRound } from "@/lib/games/blind-auction/engine";
import type { Move } from "@/lib/game/types";

export default function LabPage() {
  const [gameType, setGameType] = useState("trust-fall");
  const [summary, setSummary] = useState("Choose a game and run a simulation.");

  function handleRunSimulation() {
    switch (gameType) {
      case "trust-fall": {
        const session = createTrustFallSession();
        const move: Move = "C";
        const result = playTrustFallRound(session, { playerMove: move, predictedAiMove: null });
        setSummary(`Played one round of Trust Fall against Tit-for-Tat. You cooperated, opponent played ${result.session.rounds[0].aiMove}. Your score: ${result.session.totalPlayerScore}.`);
        break;
      }
      case "shared-well": {
        const result = resolveSharedWellRound({
          wellLevel: 100,
          playerTake: 2,
          aiTakes: [1, 2, 3],
        });
        setSummary(`Shared Well: ${result.outcomeLabel}. Total extraction was ${result.totalTake}. Well level is now ${result.nextWellLevel}%.`);
        break;
      }
      case "sky-hunters": {
        const result = simulateSkyHunters({ hawks: 60, doves: 40, generations: 12 });
        const last = result.snapshots.at(-1);
        setSummary(`Sky Hunters (12 gens): Final population is ${last?.hawks} Hawks and ${last?.doves} Doves.`);
        break;
      }
      case "take-it-or-leave-it": {
        const result = resolveUltimatumOffer({
          pot: 10,
          playerOfferToOpponent: 4,
          minimumAcceptable: 3,
        });
        setSummary(`Ultimatum: Offered 4. Accepted? ${result.accepted ? "Yes" : "No"}. Your payoff: ${result.playerPayoff}.`);
        break;
      }
      case "blind-auction": {
        const result = resolveBlindAuctionRound({
          playerValue: 82,
          playerBid: 70,
          aiBids: [58, 65, 71],
        });
        setSummary(`Blind Auction: ${result.outcomeLabel}. Highest bid was ${result.highestBid}. Your profit: ${result.profit}.`);
        break;
      }
      default:
        setSummary(`Simulation ran for ${gameType}.`);
    }
  }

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
          onClick={handleRunSimulation}
        >
          Run simulation
        </button>
        <p className="mt-4 text-[var(--text-muted)]">{summary}</p>
      </section>
    </main>
  );
}

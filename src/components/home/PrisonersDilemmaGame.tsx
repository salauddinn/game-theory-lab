"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { createStrategyMap } from "@/lib/game/strategies";
import { resolveRound } from "@/lib/game/resolveRound";
import type { Move, RoundResult, StrategyKey } from "@/lib/game/types";
import { ExplanationPanel } from "./ExplanationPanel";
import { ReplayPanel } from "./ReplayPanel";
import { RoundControls } from "./RoundControls";
import { RoundResultCard } from "./RoundResultCard";

export function PrisonersDilemmaGame({
  onRoundComplete,
}: {
  onRoundComplete?: (summary: string) => void;
} = {}) {
  const strategies = useMemo(() => createStrategyMap(), []);
  const [selectedStrategy, setSelectedStrategy] =
    useState<StrategyKey>("always-cooperate");
  const [previousPlayerMove, setPreviousPlayerMove] = useState<Move | null>(
    null,
  );
  const [result, setResult] = useState<RoundResult | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  function playRound(playerMove: Move) {
    const opponentMove = strategies[selectedStrategy].decide({
      previousPlayerMove,
    });
    const nextResult = resolveRound({
      playerMove,
      opponentMove,
      opponentKey: selectedStrategy,
      previousPlayerMove,
    });

    setPreviousPlayerMove(playerMove);
    setResult(nextResult);
    setShowExplanation(false);
    onRoundComplete?.(nextResult.resultSummary);
  }

  function resetRound() {
    setResult(null);
    setShowExplanation(false);
  }

  return (
    <section className="space-y-5 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-8 backdrop-blur">
      <RoundControls onChoose={playRound} />
      <ReplayPanel
        selectedStrategy={selectedStrategy}
        onChangeStrategy={(value) => {
          setSelectedStrategy(value);
          setResult(null);
          setShowExplanation(false);
        }}
        onReplay={resetRound}
      />
      {result ? (
        <div className="space-y-4">
          <RoundResultCard result={result} />
          {!showExplanation ? (
            <div className="flex items-center gap-4">
              <button
                type="button"
                className="text-sm font-semibold text-tertiary transition hover:text-primary"
                onClick={() => setShowExplanation(true)}
              >
                💡 Why did this happen?
              </button>
              <Link href="/missions/trust-fall" className="text-sm font-semibold text-primary">
                Open full mission
              </Link>
            </div>
          ) : null}
          {showExplanation ? <ExplanationPanel result={result} /> : null}
        </div>
      ) : null}
    </section>
  );
}

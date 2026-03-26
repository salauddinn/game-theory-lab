"use client";

import { useMemo, useState } from "react";
import { createStrategyMap } from "@/lib/game/strategies";
import { resolveRound } from "@/lib/game/resolveRound";
import type { Move, RoundResult, StrategyKey } from "@/lib/game/types";
import { ExplanationPanel } from "./ExplanationPanel";
import { ReplayPanel } from "./ReplayPanel";
import { RoundControls } from "./RoundControls";
import { RoundResultCard } from "./RoundResultCard";

export function PrisonersDilemmaGame() {
  const strategies = useMemo(() => createStrategyMap(), []);
  const [selectedStrategy, setSelectedStrategy] =
    useState<StrategyKey>("always-cooperate");
  const [previousPlayerMove, setPreviousPlayerMove] = useState<Move | null>(null);
  const [result, setResult] = useState<RoundResult | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  function playRound(playerMove: Move) {
    const opponentMove = strategies[selectedStrategy].decide({ previousPlayerMove });
    const nextResult = resolveRound({
      playerMove,
      opponentMove,
      opponentKey: selectedStrategy,
      previousPlayerMove,
    });

    setPreviousPlayerMove(playerMove);
    setResult(nextResult);
    setShowExplanation(false);
  }

  function resetRound() {
    setResult(null);
    setShowExplanation(false);
  }

  return (
    <section>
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
        <>
          <RoundResultCard result={result} />
          <button
            type="button"
            className="rounded-full bg-[var(--accent)] px-4 py-2 text-white transition hover:bg-[var(--accent-dark)]"
            onClick={() => setShowExplanation(true)}
          >
            Why did this happen?
          </button>
        </>
      ) : null}
      {result && showExplanation ? <ExplanationPanel result={result} /> : null}
    </section>
  );
}

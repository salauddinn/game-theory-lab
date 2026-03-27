"use client";
import React, { ReactNode, useState } from "react";
import { MissionPanel } from "./shared/MissionPanel";
import { ResultRevealCard } from "./ResultRevealCard";

type MissionShellProps = {
  title: string;
  concept: string;
  story: ReactNode;
  objective: ReactNode;
  playSurface: ReactNode;
  result: string;
  explain: ReactNode;
  futureUse: ReactNode;
  tryNext: ReactNode;
};

export function MissionShell({
  title, concept, story, objective, playSurface,
  result, explain, futureUse, tryNext,
}: MissionShellProps) {
  const [step, setStep] = useState(0);
  const [resultSummary, setResultSummary] = useState(result);

  const STEPS = 5;

  const progressPct = Math.round(((step) / (STEPS - 1)) * 100);

  const enrichedPlaySurface = React.isValidElement(playSurface)
    ? React.cloneElement(playSurface, {
        onComplete: (summary: string) => {
          setResultSummary(summary);
          setStep(2);
        },
      } as any)
    : playSurface;

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-8">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-tertiary">{concept}</p>
          <h1 className="mt-1 text-2xl font-extrabold">{title}</h1>
        </div>
        <span className="text-xs text-tertiary">Step {step + 1} / {STEPS}</span>
      </div>

      <div className="h-1.5 w-full rounded-full bg-[var(--glass-border)]">
        <div
          className="h-full rounded-full bg-primary transition-all duration-500"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {step === 0 && (
        <MissionPanel title="The Setup">
          <div className="space-y-4 text-[var(--text-muted)]">{story}</div>
          <div className="mt-4 border-t border-[var(--glass-border)] pt-4">{objective}</div>
          <button
            type="button"
            onClick={() => setStep(1)}
            className="mt-6 w-full rounded-xl bg-primary px-6 py-3 font-bold text-white shadow-lg shadow-primary/30 transition hover:bg-[var(--primary-end)]"
          >
            I&apos;m Ready →
          </button>
        </MissionPanel>
      )}

      {step === 1 && (
        <MissionPanel title="Your Move">
          {enrichedPlaySurface}
          <button
            type="button"
            onClick={() => setStep(2)}
            className="mt-6 w-full rounded-xl border border-[var(--glass-border)] px-6 py-3 font-semibold transition hover:bg-[var(--glass-hover)]"
          >
            See What Happened →
          </button>
        </MissionPanel>
      )}

      {step === 2 && (
        <MissionPanel title="What Happened">
          <ResultRevealCard>
            <p>{resultSummary}</p>
          </ResultRevealCard>
          <button
            type="button"
            onClick={() => setStep(3)}
            className="mt-6 w-full rounded-xl bg-primary px-6 py-3 font-bold text-white shadow-lg shadow-primary/30 transition hover:bg-[var(--primary-end)]"
          >
            Explain This →
          </button>
        </MissionPanel>
      )}

      {step === 3 && (
        <MissionPanel title="The Big Idea">
          {explain}
          <button
            type="button"
            onClick={() => setStep(4)}
            className="mt-6 w-full rounded-xl bg-primary px-6 py-3 font-bold text-white shadow-lg shadow-primary/30 transition hover:bg-[var(--primary-end)]"
          >
            Real World Examples →
          </button>
        </MissionPanel>
      )}

      {step === 4 && (
        <MissionPanel title="Where You See This">
          {futureUse}
          <div className="mt-6 border-t border-[var(--glass-border)] pt-4 text-[var(--text-muted)]">
            {tryNext}
          </div>
        </MissionPanel>
      )}
    </main>
  );
}

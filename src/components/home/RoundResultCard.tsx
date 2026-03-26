import type { RoundResult } from "@/lib/game/types";

export function RoundResultCard({ result }: { result: RoundResult }) {
  return (
    <div
      className="animate-fade-slide-up rounded-2xl border border-primary/15 bg-primary/5 p-5"
      aria-live="polite"
    >
      <h3 className="text-base font-bold text-primary">
        🎉 {result.outcomeLabel}
      </h3>
      <p className="mt-1 text-sm text-[var(--text-muted)]">
        {result.resultSummary}
      </p>
      <div className="mt-4 flex gap-3">
        <div className="flex-1 rounded-xl bg-primary/10 py-3 text-center">
          <div className="text-2xl font-extrabold text-primary">
            +{result.playerPayoff}
          </div>
          <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            You
          </div>
        </div>
        <div className="flex-1 rounded-xl bg-secondary/10 py-3 text-center">
          <div className="text-2xl font-extrabold text-secondary">
            +{result.aiPayoff}
          </div>
          <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            AI
          </div>
        </div>
      </div>
    </div>
  );
}

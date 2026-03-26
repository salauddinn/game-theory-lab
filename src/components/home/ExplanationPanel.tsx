import { createRoundExplanation } from "@/lib/game/createRoundExplanation";
import type { RoundResult } from "@/lib/game/types";

export function ExplanationPanel({ result }: { result: RoundResult }) {
  const explanation = createRoundExplanation(result);

  return (
    <div className="animate-slide-down rounded-2xl border border-tertiary/10 bg-[var(--glass)] p-5">
      <h3 className="mb-3 text-sm font-bold">💡 Why did this happen?</h3>
      <div className="space-y-2">
        <div className="flex items-start gap-2">
          <span className="mt-0.5 text-xs text-primary">▸</span>
          <p className="text-sm text-[var(--text-muted)]">
            {explanation.whatYouChose}
          </p>
        </div>
        <div className="flex items-start gap-2">
          <span className="mt-0.5 text-xs text-secondary">▸</span>
          <p className="text-sm text-[var(--text-muted)]">
            {explanation.whatTheyChose}
          </p>
        </div>
        <div className="flex items-start gap-2">
          <span className="mt-0.5 text-xs text-tertiary">▸</span>
          <p className="text-sm text-[var(--text-muted)]">
            {explanation.whyItHappened}
          </p>
        </div>
        <div className="flex items-start gap-2">
          <span className="mt-0.5 text-xs text-[var(--text-muted)]">▸</span>
          <p className="text-sm text-[var(--text-muted)]">
            {explanation.pattern}
          </p>
        </div>
      </div>
    </div>
  );
}

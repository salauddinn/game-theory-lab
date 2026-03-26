import type { RoundResult } from "@/lib/game/types";

export function RoundResultCard({ result }: { result: RoundResult }) {
  return (
    <section aria-live="polite">
      <h3>{result.outcomeLabel}</h3>
      <p>{result.resultSummary}</p>
      <p>
        You: {result.playerMove} ({result.playerPayoff}) | Opponent: {result.aiMove} (
        {result.aiPayoff})
      </p>
    </section>
  );
}

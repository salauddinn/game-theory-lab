import type { Move } from "@/lib/game/types";

export type RoundHistoryItem = {
  roundNumber: number;
  playerMove: Move;
  aiMove: Move;
  predictionMatched: boolean | null;
};

export function RoundHistory({ items }: { items: RoundHistoryItem[] }) {
  return (
    <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-4">
      <h2 className="text-sm font-bold text-primary">Round History</h2>
      <div className="mt-3 space-y-2 text-sm text-[var(--text-muted)]">
        {items.length === 0 ? <p>No rounds played yet.</p> : null}
        {items.map((item) => (
          <div key={item.roundNumber} className="flex items-center justify-between rounded-xl bg-[var(--glass)] px-3 py-2">
            <span>Round {item.roundNumber}</span>
            <span>You: {item.playerMove}</span>
            <span>AI: {item.aiMove}</span>
            <span>
              {item.predictionMatched === null
                ? "No prediction"
                : item.predictionMatched
                  ? "Predicted"
                  : "Missed"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

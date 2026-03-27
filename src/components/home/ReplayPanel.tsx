import { createStrategyMap } from "@/lib/game/strategies";
import type { StrategyKey } from "@/lib/game/types";

const strategyMap = createStrategyMap();

export function ReplayPanel({
  selectedStrategy,
  onChangeStrategy,
  onReplay,
}: {
  selectedStrategy: StrategyKey;
  onChangeStrategy: (value: StrategyKey) => void;
  onReplay: () => void;
}) {
  return (
    <div className="space-y-2 rounded-xl border border-[var(--glass-border)] bg-[var(--glass)] p-4">
      <div className="flex items-center gap-3">
        <span className="text-xs text-[var(--text-muted)]">Playing against:</span>
        <select
          id="strategy-select"
          value={selectedStrategy}
          onChange={(event) =>
            onChangeStrategy(event.target.value as StrategyKey)
          }
          className="rounded-lg border border-[var(--glass-border)] bg-[var(--glass)] px-3 py-1.5 text-xs font-semibold text-secondary outline-none"
        >
          {Object.entries(strategyMap).map(([key, strategy]) => (
            <option key={key} value={key}>
              {strategy.label}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={onReplay}
          className="ml-auto rounded-lg border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary transition hover:bg-primary/20"
        >
          ↻ Replay
        </button>
      </div>
      <p className="text-xs italic text-[var(--text-muted)]">
        &quot;{strategyMap[selectedStrategy].description}&quot;
      </p>
    </div>
  );
}

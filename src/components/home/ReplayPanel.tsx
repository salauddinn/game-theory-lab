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
    <section>
      <label htmlFor="strategy-select">Choose opponent</label>
      <select
        id="strategy-select"
        value={selectedStrategy}
        onChange={(event) => onChangeStrategy(event.target.value as StrategyKey)}
      >
        {Object.entries(strategyMap).map(([key, strategy]) => (
          <option key={key} value={key}>
            {strategy.label}
          </option>
        ))}
      </select>
      <button type="button" onClick={onReplay}>
        Play again
      </button>
    </section>
  );
}

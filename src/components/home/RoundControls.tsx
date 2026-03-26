import type { Move } from "@/lib/game/types";

export function RoundControls({
  disabled,
  onChoose,
}: {
  disabled?: boolean;
  onChoose: (move: Move) => void;
}) {
  return (
    <div className="flex gap-3">
      <button
        type="button"
        disabled={disabled}
        onClick={() => onChoose("C")}
        className="flex-1 rounded-xl bg-gradient-to-r from-cooperate to-[var(--cooperate-end)] px-5 py-4 text-sm font-bold text-white shadow-lg shadow-cooperate/30 transition active:scale-95 disabled:opacity-40"
      >
        🤝 Cooperate
      </button>
      <button
        type="button"
        disabled={disabled}
        onClick={() => onChoose("D")}
        className="flex-1 rounded-xl bg-gradient-to-r from-defect to-[var(--defect-end)] px-5 py-4 text-sm font-bold text-white shadow-lg shadow-defect/30 transition active:scale-95 disabled:opacity-40"
      >
        🗡️ Defect
      </button>
    </div>
  );
}

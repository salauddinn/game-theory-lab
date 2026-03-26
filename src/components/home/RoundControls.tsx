import type { Move } from "@/lib/game/types";

export function RoundControls({
  disabled,
  onChoose,
}: {
  disabled?: boolean;
  onChoose: (move: Move) => void;
}) {
  return (
    <div>
      <button type="button" disabled={disabled} onClick={() => onChoose("C")}>
        Cooperate
      </button>
      <button type="button" disabled={disabled} onClick={() => onChoose("D")}>
        Defect
      </button>
    </div>
  );
}

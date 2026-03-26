export function resolveSharedWellRound({
  wellLevel,
  playerTake,
  aiTakes,
}: {
  wellLevel: number;
  playerTake: number;
  aiTakes: number[];
}) {
  const totalTake = playerTake + aiTakes.reduce((sum, value) => sum + value, 0);
  const recovery = 6;
  const delta = recovery - totalTake;
  const nextWellLevel = Math.max(0, Math.min(100, wellLevel + delta * 3));

  return {
    totalTake,
    nextWellLevel,
    outcomeLabel: delta >= 0 ? "Recovering" : "Overdrawn",
  };
}

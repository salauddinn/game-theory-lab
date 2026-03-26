// Explanations for The Shared Well
export function explainSharedWellOutcome(wellLevel: number, totalTake: number) {
  if (totalTake > 6) return "The community took more than the well can regenerate.";
  return "The community act responsibly and the well is recovering.";
}

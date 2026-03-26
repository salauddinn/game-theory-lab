export type TrustFallMove = "C" | "D";

export function resolveTrustFallRound({
  playerMove,
  aiMove,
}: {
  playerMove: TrustFallMove;
  aiMove: TrustFallMove;
}) {
  if (playerMove === "C" && aiMove === "C") {
    return { playerPayoff: 3, aiPayoff: 3, outcomeLabel: "Mutual cooperation" };
  }
  if (playerMove === "D" && aiMove === "C") {
    return { playerPayoff: 5, aiPayoff: 0, outcomeLabel: "Temptation payoff" };
  }
  if (playerMove === "C" && aiMove === "D") {
    return { playerPayoff: 0, aiPayoff: 5, outcomeLabel: "You were exploited" };
  }
  return { playerPayoff: 1, aiPayoff: 1, outcomeLabel: "Mutual defection" };
}

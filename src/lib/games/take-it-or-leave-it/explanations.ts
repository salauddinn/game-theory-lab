export function explainUltimatumOutcome(accepted: boolean) {
  if (!accepted) return "The receiver chose 0 over an unfair amount to punish greed.";
  return "The receiver accepted the offer because it exceeded their fairness threshold.";
}

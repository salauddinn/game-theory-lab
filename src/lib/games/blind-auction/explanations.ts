export function explainBlindAuctionOutcome(won: boolean, profit: number) {
  if (won && profit < 0) return "You fell victim to the winner's curse and overpaid.";
  if (won) return "You won the item while staying below your private value.";
  return "You lost the auction, but avoided losing money.";
}

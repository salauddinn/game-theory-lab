export function resolveBlindAuctionRound({
  playerValue,
  playerBid,
  aiBids,
}: {
  playerValue: number;
  playerBid: number;
  aiBids: number[];
}) {
  const highestBid = Math.max(playerBid, ...aiBids);
  const won = highestBid === playerBid;
  const profit = won ? playerValue - playerBid : 0;

  return {
    won,
    profit,
    highestBid,
    outcomeLabel: won ? "You won the auction" : "You lost the auction",
  };
}

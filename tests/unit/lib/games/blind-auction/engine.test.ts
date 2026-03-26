import { resolveBlindAuctionRound } from "@/lib/games/blind-auction/engine";

describe("resolveBlindAuctionRound", () => {
  it("returns a winning profit when the player bids highest below value", () => {
    const result = resolveBlindAuctionRound({
      playerValue: 80,
      playerBid: 70,
      aiBids: [55, 61, 64],
    });

    expect(result.won).toBe(true);
    expect(result.profit).toBe(10);
  });

  it("returns a negative result when the player overpays", () => {
    const result = resolveBlindAuctionRound({
      playerValue: 80,
      playerBid: 90,
      aiBids: [70, 74, 76],
    });

    expect(result.won).toBe(true);
    expect(result.profit).toBe(-10);
  });
});

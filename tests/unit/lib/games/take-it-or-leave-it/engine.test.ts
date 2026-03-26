import { resolveUltimatumOffer } from "@/lib/games/take-it-or-leave-it/engine";

describe("resolveUltimatumOffer", () => {
  it("rejects very unfair offers for strict opponents", () => {
    const result = resolveUltimatumOffer({ pot: 10, playerOfferToOpponent: 1, minimumAcceptable: 3 });
    expect(result.accepted).toBe(false);
    expect(result.playerPayoff).toBe(0);
  });

  it("accepts fair offers", () => {
    const result = resolveUltimatumOffer({ pot: 10, playerOfferToOpponent: 4, minimumAcceptable: 3 });
    expect(result.accepted).toBe(true);
    expect(result.aiPayoff).toBe(4);
  });
});

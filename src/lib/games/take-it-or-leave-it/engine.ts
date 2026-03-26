export function resolveUltimatumOffer({
  pot,
  playerOfferToOpponent,
  minimumAcceptable,
}: {
  pot: number;
  playerOfferToOpponent: number;
  minimumAcceptable: number;
}) {
  const accepted = playerOfferToOpponent >= minimumAcceptable;
  return {
    accepted,
    playerPayoff: accepted ? pot - playerOfferToOpponent : 0,
    aiPayoff: accepted ? playerOfferToOpponent : 0,
  };
}

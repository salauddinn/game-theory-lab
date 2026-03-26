import type { Move } from "./types";

const payoffTable: Record<Move, Record<Move, [number, number]>> = {
  C: {
    C: [3, 3],
    D: [0, 5],
  },
  D: {
    C: [5, 0],
    D: [1, 1],
  },
};

export function getPayoff(playerMove: Move, opponentMove: Move) {
  return payoffTable[playerMove][opponentMove];
}

export type Move = "C" | "D";
export type StrategyKey =
  | "always-cooperate"
  | "always-defect"
  | "tit-for-tat"
  | "random";

export type RoundResult = {
  playerMove: Move;
  aiMove: Move;
  playerPayoff: number;
  aiPayoff: number;
  outcomeLabel: string;
  resultSummary: string;
  strategyTags: string[];
  opponentKey: StrategyKey;
};

export type StrategyContext = {
  previousPlayerMove: Move | null;
};

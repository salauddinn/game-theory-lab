import type { Move, StrategyContext, StrategyKey } from "./types";

type Strategy = {
  label: string;
  description: string;
  decide: (context: StrategyContext) => Move;
};

export function createStrategyMap(): Record<StrategyKey, Strategy> {
  return {
    "always-cooperate": {
      label: "Always Cooperate",
      description: "Trusts you every round.",
      decide: () => "C",
    },
    "always-defect": {
      label: "Always Defect",
      description: "Chooses self-protection every time.",
      decide: () => "D",
    },
    "tit-for-tat": {
      label: "Tit for Tat",
      description: "Starts kind, then mirrors you.",
      decide: ({ previousPlayerMove }) => previousPlayerMove ?? "C",
    },
    random: {
      label: "Random",
      description: "Keeps you guessing.",
      decide: () => (Math.random() >= 0.5 ? "C" : "D"),
    },
  };
}

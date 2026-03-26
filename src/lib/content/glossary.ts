export type GlossaryTerm = {
  term: string;
  definition: string;
  relatedMissions?: string[];
};

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: "Nash Equilibrium",
    definition:
      "A stable state where no player can benefit by unilaterally changing their strategy, given the other players' strategies.",
    relatedMissions: ["trust-fall"],
  },
  {
    term: "Dominant Strategy",
    definition:
      "A strategy that produces the best outcome for a player regardless of what the other players do.",
    relatedMissions: ["trust-fall"],
  },
  {
    term: "Prisoner's Dilemma",
    definition:
      "A game where two rational individuals might not cooperate, even if it appears it's in their best interest.",
    relatedMissions: ["trust-fall"],
  },
  {
    term: "Tragedy of the Commons",
    definition:
      "When individuals, acting in their own self-interest, deplete a shared resource through their uncoordinated actions.",
    relatedMissions: ["shared-well"],
  },
  {
    term: "Hawk-Dove Game",
    definition:
      "A model of conflict and resource competition between players who can act aggressively (Hawk) or peacefully (Dove).",
    relatedMissions: ["sky-hunters"],
  },
  {
    term: "Ultimatum Game",
    definition:
      "A game where one player proposes a split of a resource and the other can accept or reject the offer.",
    relatedMissions: ["take-it-or-leave-it"],
  },
  {
    term: "Winner's Curse",
    definition:
      "The tendency for the winner of an auction to overpay, because winning implies everyone else thought the item was worth less.",
    relatedMissions: ["blind-auction"],
  },
  {
    term: "Tit for Tat",
    definition:
      "A strategy that cooperates on the first move, then copies the opponent's previous move.",
    relatedMissions: ["trust-fall"],
  },
  {
    term: "Zero-Sum Game",
    definition:
      "A situation where one player's gain is exactly balanced by another player's loss.",
  },
  {
    term: "Payoff Matrix",
    definition:
      "A table showing the outcomes for each combination of strategies chosen by the players.",
  },
];

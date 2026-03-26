import type { MissionSummary } from "@/lib/mission-framework/types";

export const missions: MissionSummary[] = [
  {
    id: "trust-fall",
    order: 1,
    title: "The Trust Fall",
    concept: "Prisoner's Dilemma",
    path: "/missions/trust-fall",
    blurb: "Betrayal feels safe, but repeated trust changes the game.",
  },
  {
    id: "shared-well",
    order: 2,
    title: "The Shared Well",
    concept: "Tragedy of the Commons",
    path: "/missions/shared-well",
    blurb: "Short-term greed can collapse a shared resource.",
  },
  {
    id: "sky-hunters",
    order: 3,
    title: "Sky Hunters",
    concept: "Hawk-Dove",
    path: "/missions/sky-hunters",
    blurb: "Aggression wins sometimes, but pure aggression is unstable.",
  },
  {
    id: "take-it-or-leave-it",
    order: 4,
    title: "Take It or Leave It",
    concept: "Ultimatum Game",
    path: "/missions/take-it-or-leave-it",
    blurb: "Fairness changes what people will accept.",
  },
  {
    id: "blind-auction",
    order: 5,
    title: "Blind Auction",
    concept: "Auction Theory",
    path: "/missions/blind-auction",
    blurb: "Winning can still be a mistake if you pay too much.",
  },
];

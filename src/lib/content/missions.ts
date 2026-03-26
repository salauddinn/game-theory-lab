import type { MissionSummary } from "@/lib/mission-framework/types";

export const missions: MissionSummary[] = [
  {
    id: "trust-fall",
    order: 1,
    title: "The Trust Fall",
    concept: "Prisoner's Dilemma",
    path: "/missions/trust-fall",
    blurb: "Two suspects, one choice: stay silent or betray. Learn why trust is risky — and why it still wins.",
  },
  {
    id: "shared-well",
    order: 2,
    title: "The Shared Well",
    concept: "Tragedy of the Commons",
    path: "/missions/shared-well",
    blurb: "A village shares one well. Take too much and it runs dry. See why selfishness destroys shared resources.",
  },
  {
    id: "sky-hunters",
    order: 3,
    title: "Sky Hunters",
    concept: "Hawk-Dove",
    path: "/missions/sky-hunters",
    blurb: "Hawks fight, Doves share. Watch a population evolve and discover why pure aggression can't last.",
  },
  {
    id: "take-it-or-leave-it",
    order: 4,
    title: "Take It or Leave It",
    concept: "Ultimatum Game",
    path: "/missions/take-it-or-leave-it",
    blurb: "Split $10 with a stranger. If they reject your offer, you both get nothing. Would you accept $1?",
  },
  {
    id: "blind-auction",
    order: 5,
    title: "Blind Auction",
    concept: "Auction Theory",
    path: "/missions/blind-auction",
    blurb: "Bid on a painting you can't see. The highest bidder wins — but winning might be the worst outcome.",
  },
];

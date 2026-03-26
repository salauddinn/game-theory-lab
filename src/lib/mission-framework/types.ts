export type MissionId =
  | "trust-fall"
  | "shared-well"
  | "sky-hunters"
  | "take-it-or-leave-it"
  | "blind-auction";

export type MissionSummary = {
  id: MissionId;
  order: number;
  title: string;
  concept: string;
  path: `/missions/${MissionId}`;
  blurb: string;
};

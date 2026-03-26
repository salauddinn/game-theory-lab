import { missions } from "@/lib/content/missions";
import type { MissionId } from "./types";

export const missionRegistry = missions;

export function getMissionById(id: MissionId) {
  return missionRegistry.find((mission) => mission.id === id) ?? null;
}

import { missionRegistry } from "./registry";
import type { MissionId } from "./types";

export function completeMission(completed: MissionId[], missionId: MissionId) {
  return completed.includes(missionId) ? completed : [...completed, missionId];
}

export function getNextPlayableMissionIds(completed: MissionId[]) {
  const maxUnlocked = Math.min(completed.length + 1, missionRegistry.length);
  return missionRegistry.slice(0, maxUnlocked).map((mission) => mission.id);
}

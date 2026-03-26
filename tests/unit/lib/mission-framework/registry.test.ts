import { getMissionById, missionRegistry } from "@/lib/mission-framework/registry";

describe("missionRegistry", () => {
  it("contains the five supported mission ids in order", () => {
    expect(missionRegistry.map((mission) => mission.id)).toEqual([
      "trust-fall",
      "shared-well",
      "sky-hunters",
      "take-it-or-leave-it",
      "blind-auction",
    ]);
  });

  it("returns mission metadata by id", () => {
    expect(getMissionById("shared-well")?.title).toBe("The Shared Well");
  });
});

import { completeMission, getNextPlayableMissionIds } from "@/lib/mission-framework/progression";

describe("progression helpers", () => {
  it("unlocks the first mission by default", () => {
    expect(getNextPlayableMissionIds([])).toEqual(["trust-fall"]);
  });

  it("unlocks the next mission after completion", () => {
    const completed = completeMission([], "trust-fall");
    expect(getNextPlayableMissionIds(completed)).toEqual(["trust-fall", "shared-well"]);
  });
});

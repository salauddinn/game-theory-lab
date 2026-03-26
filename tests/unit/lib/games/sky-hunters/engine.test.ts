import { simulateSkyHunters } from "@/lib/games/sky-hunters/engine";

describe("simulateSkyHunters", () => {
  it("returns generation snapshots for the requested count", () => {
    const result = simulateSkyHunters({ hawks: 60, doves: 40, generations: 5 });
    expect(result.snapshots).toHaveLength(5);
  });

  it("keeps population values non-negative", () => {
    const result = simulateSkyHunters({ hawks: 80, doves: 20, generations: 8 });
    expect(result.snapshots.every((snapshot: any) => snapshot.hawks >= 0 && snapshot.doves >= 0)).toBe(true);
  });
});

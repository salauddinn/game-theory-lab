export function simulateSkyHunters({
  hawks,
  doves,
  generations,
}: {
  hawks: number;
  doves: number;
  generations: number;
}) {
  const snapshots = [];
  let currentHawks = hawks;
  let currentDoves = doves;

  for (let generation = 1; generation <= generations; generation += 1) {
    const hawkPenalty = Math.round(currentHawks * 0.08);
    const dovePenalty = Math.round(currentDoves * 0.02);

    currentHawks = Math.max(0, currentHawks - hawkPenalty + Math.round(currentDoves * 0.03));
    currentDoves = Math.max(0, currentDoves - dovePenalty + Math.round(currentHawks * 0.01));

    snapshots.push({ generation, hawks: currentHawks, doves: currentDoves });
  }

  return { snapshots };
}

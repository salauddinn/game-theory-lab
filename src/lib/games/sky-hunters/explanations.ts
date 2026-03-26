export function explainSkyHuntersOutcome(hawks: number, doves: number) {
  if (hawks > doves) return "The aggressive hawk strategy dominated the population.";
  return "The peaceful dove strategy managed to thrive over time.";
}

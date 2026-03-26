import { createRoundExplanation } from "@/lib/game/createRoundExplanation";
import type { RoundResult } from "@/lib/game/types";

export function ExplanationPanel({ result }: { result: RoundResult }) {
  const explanation = createRoundExplanation(result);

  return (
    <section>
      <h3>Why did this happen?</h3>
      <p>{explanation.whatYouChose}</p>
      <p>{explanation.whatTheyChose}</p>
      <p>{explanation.whyItHappened}</p>
      <p>{explanation.pattern}</p>
    </section>
  );
}

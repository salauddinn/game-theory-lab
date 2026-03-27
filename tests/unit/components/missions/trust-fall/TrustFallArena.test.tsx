import { fireEvent, render, screen } from "@testing-library/react";
import { TrustFallArena } from "@/components/missions/trust-fall/TrustFallArena";

describe("TrustFallArena", () => {
  it("plays a five-round tit-for-tat mission and reveals the concept after completion", () => {
    render(
      <TrustFallArena
        title="The Trust Fall"
        concept="Prisoner's Dilemma"
        story={<p>Two suspects are separated.</p>}
        objective={<p>Play five rounds against Tit-for-Tat.</p>}
        explain={<p data-testid="concept-copy">Dominant strategy versus long-term trust.</p>}
        futureUse={<p>Cold War example.</p>}
        tryNext={<p>Proceed to Mission 2.</p>}
      />,
    );

    expect(screen.getByText(/predict the next move/i)).toBeInTheDocument();
    expect(screen.queryByTestId("concept-copy")).not.toBeInTheDocument();

    for (let index = 0; index < 5; index += 1) {
      fireEvent.click(screen.getByRole("button", { name: /they will cooperate/i }));
      fireEvent.click(screen.getByRole("button", { name: /🤝 cooperate/i }));
    }

    expect(screen.getByTestId("concept-copy")).toBeInTheDocument();
    expect(screen.getByText(/round 5/i)).toBeInTheDocument();
    expect(screen.getAllByText(/round/i).length).toBeGreaterThan(4);
  });
});

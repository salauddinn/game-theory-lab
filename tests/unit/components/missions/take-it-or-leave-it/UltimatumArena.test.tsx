import { fireEvent, render, screen } from "@testing-library/react";
import { UltimatumArena } from "@/components/missions/take-it-or-leave-it/UltimatumArena";

describe("UltimatumArena", () => {
  it("plays against 4 personas and reveals the concept", () => {
    render(
      <UltimatumArena
        title="Take It or Leave It"
        concept="Ultimatum Game"
        story={<p>Divide a pot.</p>}
        objective={<p>Negotiate.</p>}
        explain={<p data-testid="concept-copy">Fairness vs pure rationality.</p>}
        futureUse={<p>Economics example.</p>}
        tryNext={<p>Proceed.</p>}
      />
    );

    expect(screen.queryByTestId("concept-copy")).not.toBeInTheDocument();

    for (let i = 0; i < 4; i++) {
      fireEvent.click(screen.getByRole("button", { name: /make offer/i }));
    }

    expect(screen.getByTestId("concept-copy")).toBeInTheDocument();
    expect(screen.getByText(/game over/i)).toBeInTheDocument();
  });
});

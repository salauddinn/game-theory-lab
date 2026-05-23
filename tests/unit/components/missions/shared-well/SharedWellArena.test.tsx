import { fireEvent, render, screen } from "@testing-library/react";
import { SharedWellArena } from "@/components/missions/shared-well/SharedWellArena";

describe("SharedWellArena", () => {
  it("plays 10 seasons and reveals the concept after completion", () => {
    render(
      <SharedWellArena
        title="Shared Well"
        concept="Tragedy of the Commons"
        story={<p>Village depends on a well.</p>}
        objective={<p>Survive 10 seasons.</p>}
        explain={<p data-testid="concept-copy">Self-interest vs collective good.</p>}
        futureUse={<p>Climate change example.</p>}
        tryNext={<p>Proceed.</p>}
      />
    );

    expect(screen.queryByTestId("concept-copy")).not.toBeInTheDocument();

    for (let i = 0; i < 10; i++) {
      fireEvent.click(screen.getByRole("button", { name: /take 1/i }));
    }

    expect(screen.getByTestId("concept-copy")).toBeInTheDocument();
    expect(screen.getByText(/you survived 10 seasons/i)).toBeInTheDocument();
  });
});

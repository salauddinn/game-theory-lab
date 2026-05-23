import { fireEvent, render, screen } from "@testing-library/react";
import { SkyHuntersArena } from "@/components/missions/sky-hunters/SkyHuntersArena";

describe("SkyHuntersArena", () => {
  it("runs the simulation and reveals the concept", () => {
    render(
      <SkyHuntersArena
        title="Sky Hunters"
        concept="Evolutionary Game Theory"
        story={<p>Hawks and Doves compete.</p>}
        objective={<p>Run simulation.</p>}
        explain={<p data-testid="concept-copy">Evolutionary Stable Strategy.</p>}
        futureUse={<p>Biology example.</p>}
        tryNext={<p>Proceed.</p>}
      />
    );

    expect(screen.queryByTestId("concept-copy")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /run evolution/i }));

    expect(screen.getByTestId("concept-copy")).toBeInTheDocument();
    expect(screen.getByText(/evolution results/i)).toBeInTheDocument();
  });
});

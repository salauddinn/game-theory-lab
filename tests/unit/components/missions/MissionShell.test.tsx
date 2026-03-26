import { render, screen } from "@testing-library/react";
import { MissionShell } from "@/components/missions/MissionShell";

describe("MissionShell", () => {
  it("renders the shared mission loop panels", () => {
    render(
      <MissionShell
        title="The Trust Fall"
        concept="Prisoner's Dilemma"
        story="Two suspects must decide whether to cooperate."
        objective={<div data-testid="objective">Objective Content</div>}
        playSurface={<div data-testid="play-surface">Play Surface</div>}
        result={<div data-testid="result">Result Content</div>}
        explain={<div data-testid="explain">Explain Content</div>}
        futureUse={<div data-testid="future-use">Future Use Content</div>}
        tryNext={<div data-testid="try-next">Try Next Content</div>}
      />,
    );

    expect(screen.getByTestId("objective")).toBeInTheDocument();
    expect(screen.getByTestId("play-surface")).toBeInTheDocument();
    expect(screen.getByTestId("result")).toBeInTheDocument();
    expect(screen.getByTestId("explain")).toBeInTheDocument();
    expect(screen.getByTestId("future-use")).toBeInTheDocument();
    expect(screen.getByTestId("try-next")).toBeInTheDocument();
  });
});

import { fireEvent, render, screen } from "@testing-library/react";
import { MissionArenaShell } from "@/components/missions/MissionArenaShell";

describe("MissionArenaShell", () => {
  it("renders the continuous mission layout and only reveals the concept section when complete", () => {
    const onRestart = vi.fn();

    const { rerender } = render(
      <MissionArenaShell
        title="The Trust Fall"
        concept="Prisoner's Dilemma"
        scenario={<p>Two suspects are separated.</p>}
        objective={<p>Play five rounds against Mirror.</p>}
        systemState={<div>Round 1 of 5</div>}
        playArea={<button type="button">Cooperate</button>}
        insightRail={<div>Prediction and history</div>}
        transfer={<div>Cold War example</div>}
        completed={false}
        conceptReveal={<div>The Big Idea</div>}
        onRestart={onRestart}
      />,
    );

    expect(screen.getByText(/two suspects are separated/i)).toBeInTheDocument();
    expect(screen.getByText(/prediction and history/i)).toBeInTheDocument();
    expect(screen.queryByText(/the big idea/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /restart mission/i }));
    expect(onRestart).toHaveBeenCalledTimes(1);

    rerender(
      <MissionArenaShell
        title="The Trust Fall"
        concept="Prisoner's Dilemma"
        scenario={<p>Two suspects are separated.</p>}
        objective={<p>Play five rounds against Mirror.</p>}
        systemState={<div>Round 5 of 5</div>}
        playArea={<button type="button">Cooperate</button>}
        insightRail={<div>Prediction and history</div>}
        transfer={<div>Cold War example</div>}
        completed
        conceptReveal={<div>The Big Idea</div>}
        onRestart={onRestart}
      />,
    );

    expect(screen.getByText(/the big idea/i)).toBeInTheDocument();
  });
});

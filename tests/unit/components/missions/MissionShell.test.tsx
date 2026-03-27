import { render, screen, fireEvent } from "@testing-library/react";
import { MissionShell } from "@/components/missions/MissionShell";

describe("MissionShell", () => {
  it("starts on step 0 (story) and advances to step 1 on button click", () => {
    render(
      <MissionShell
        title="The Trust Fall"
        concept="Prisoner's Dilemma"
        story={<p data-testid="story">Two suspects.</p>}
        objective={<p>Choose your move.</p>}
        playSurface={
          <button 
            data-testid="play-btn" 
            // The shell will inject onComplete via cloneElement, so we can mock/call it if present
            {...({ onClick: function(this: any) { this.onComplete?.("You cooperated"); } } as any)}
          >
            Play
          </button>
        }
        result="Default result text."
        explain={<p data-testid="explain">Explanation.</p>}
        futureUse={<p data-testid="future-use">Future use.</p>}
        tryNext={<p data-testid="try-next">Try next.</p>}
      />
    );
    // Step 0 visible
    expect(screen.getByTestId("story")).toBeInTheDocument();
    expect(screen.queryByTestId("play-btn")).not.toBeInTheDocument();

    // Advance to step 1
    fireEvent.click(screen.getByRole("button", { name: /i'm ready/i }));
    expect(screen.getByTestId("play-btn")).toBeInTheDocument();
    expect(screen.queryByTestId("story")).not.toBeInTheDocument();
  });
});

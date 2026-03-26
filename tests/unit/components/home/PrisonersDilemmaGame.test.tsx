import { render, screen, fireEvent } from "@testing-library/react";
import { PrisonersDilemmaGame } from "@/components/home/PrisonersDilemmaGame";
import { resolveRound } from "@/lib/game/resolveRound";

// Mock the dependencies
vi.mock("@/lib/game/resolveRound", () => ({
  resolveRound: vi.fn(),
}));

describe("PrisonersDilemmaGame", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("links players from the homepage tutorial into the full mission", async () => {
    // Setup the mock to return a result so the result area (and the link) renders
    vi.mocked(resolveRound).mockReturnValue({
      playerMove: "C",
      aiMove: "C",
      playerPayoff: 3,
      aiPayoff: 3,
      outcomeLabel: "Mutual cooperation",
      resultSummary: "You both cooperated.",
      strategyTags: [],
      opponentKey: "always-cooperate",
    });

    render(<PrisonersDilemmaGame />);

    // To simulate a round, we need to click a button
    const cooperateButton = screen.getByRole("button", { name: /cooperate/i });
    fireEvent.click(cooperateButton);

    // Now the link should be visible in the result area
    expect(
      screen.getByRole("link", { name: /open full mission/i }),
    ).toHaveAttribute("href", "/missions/trust-fall");
  });
});

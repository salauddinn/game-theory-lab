import { fireEvent, render, screen } from "@testing-library/react";
import { BlindAuctionArena } from "@/components/missions/blind-auction/BlindAuctionArena";

describe("BlindAuctionArena", () => {
  it("plays 5 rounds and reveals the concept", () => {
    render(
      <BlindAuctionArena
        title="Blind Auction"
        concept="Winner's Curse"
        story={<p>Bid on an item.</p>}
        objective={<p>Win without overpaying.</p>}
        explain={<p data-testid="concept-copy">Overbidding in auctions.</p>}
        futureUse={<p>Oil leases example.</p>}
        tryNext={<p>Proceed.</p>}
      />
    );

    expect(screen.queryByTestId("concept-copy")).not.toBeInTheDocument();

    for (let i = 0; i < 5; i++) {
      fireEvent.click(screen.getByRole("button", { name: /submit bid/i }));
    }

    expect(screen.getByTestId("concept-copy")).toBeInTheDocument();
    expect(screen.getByText(/auction closed/i)).toBeInTheDocument();
  });
});

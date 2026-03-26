import { render, screen } from "@testing-library/react";
import MissionPage from "@/app/missions/[id]/page";

describe("Mission route", () => {
  it("renders the trust-fall mission shell for the prisoner's dilemma route", async () => {
    const page = await MissionPage({
      params: Promise.resolve({ id: "trust-fall" }),
    });

    render(page);
    expect(screen.getAllByText(/the trust fall/i)[0]).toBeInTheDocument();
    expect(screen.getAllByText(/prisoner's dilemma/i)[0]).toBeInTheDocument();
  });
});

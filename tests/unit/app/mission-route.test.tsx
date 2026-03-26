import { render, screen } from "@testing-library/react";
import MissionPage from "@/app/missions/[id]/page";

describe("Mission route", () => {
  it("renders the trust-fall mission shell for the prisoner's dilemma route", async () => {
    const page = await MissionPage({
      params: Promise.resolve({ id: "trust-fall" }),
    });

    render(page);
    expect(screen.getByText(/the trust fall/i)).toBeInTheDocument();
    expect(screen.getByText(/prisoner's dilemma/i)).toBeInTheDocument();
  });
});

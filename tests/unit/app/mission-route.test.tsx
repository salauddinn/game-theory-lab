import { render, screen } from "@testing-library/react";
import MissionPage from "@/app/missions/[id]/page";

describe("Mission route", () => {
  it("renders the redesigned trust-fall mission arena for the prisoner's dilemma route", async () => {
    const page = await MissionPage({
      params: Promise.resolve({ id: "trust-fall" }),
    });

    render(page);
    expect(screen.getAllByText(/the trust fall/i)[0]).toBeInTheDocument();
    expect(screen.getByText(/predict the next move/i)).toBeInTheDocument();
  });
});

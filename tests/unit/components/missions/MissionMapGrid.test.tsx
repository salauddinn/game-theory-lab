import { render, screen } from "@testing-library/react";
import { MissionMapGrid } from "@/components/missions/MissionMapGrid";

describe("MissionMapGrid", () => {
  it("renders the grid of missions", () => {
    render(<MissionMapGrid />);
    expect(screen.getByText(/the trust fall/i)).toBeInTheDocument();
  });
});

import { render, screen } from "@testing-library/react";
import MissionsPage from "@/app/missions/page";

describe("MissionsPage", () => {
  it("renders all five mission cards", () => {
    render(<MissionsPage />);
    expect(screen.getByText(/the trust fall/i)).toBeInTheDocument();
    expect(screen.getByText(/the shared well/i)).toBeInTheDocument();
    expect(screen.getByText(/sky hunters/i)).toBeInTheDocument();
    expect(screen.getByText(/take it or leave it/i)).toBeInTheDocument();
    expect(screen.getByText(/blind auction/i)).toBeInTheDocument();
  });
});

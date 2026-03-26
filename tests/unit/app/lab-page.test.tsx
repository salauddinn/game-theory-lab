import { render, screen } from "@testing-library/react";
import LabPage from "@/app/lab/page";

describe("LabPage", () => {
  it("renders a game selector and run button", () => {
    render(<LabPage />);
    expect(screen.getByLabelText(/game type/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /run simulation/i })).toBeInTheDocument();
  });
});

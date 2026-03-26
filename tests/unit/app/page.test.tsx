import { render, screen } from "@testing-library/react";
import HomePage from "@/app/page";

describe("HomePage", () => {
  it("renders the hero heading, accordion copy, and mini-demo section label", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", { name: /play the prisoner's dilemma/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /what is this\?/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /coming next in the lab/i }),
    ).toBeInTheDocument();
  });

  it("renders the full MVP homepage structure", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", { name: /play the prisoner's dilemma/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /coming next in the lab/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/shared resource crunch/i)).toBeInTheDocument();
  });
});

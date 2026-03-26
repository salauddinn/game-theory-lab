import { render, screen } from "@testing-library/react";
import { MiniDemoStrip } from "@/components/home/MiniDemoStrip";

describe("MiniDemoStrip", () => {
  it("renders future concept previews without reusing tutorial controls", () => {
    render(<MiniDemoStrip />);

    expect(screen.getByText(/shared resource crunch/i)).toBeInTheDocument();
    expect(screen.getByText(/fair split test/i)).toBeInTheDocument();
    expect(screen.getByText(/hawk vs dove glimpse/i)).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /cooperate/i }),
    ).not.toBeInTheDocument();
  });
});

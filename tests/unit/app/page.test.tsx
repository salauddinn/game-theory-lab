import { render, screen } from "@testing-library/react";
import HomePage from "@/app/page";

describe("HomePage", () => {
  it("surfaces entry points to the campaign map and mission 1", () => {
    render(<HomePage />);

    expect(screen.getByRole("link", { name: /start mission 1/i })).toHaveAttribute(
      "href",
      "/missions/trust-fall",
    );
    expect(screen.getByRole("link", { name: /jump to mission map/i })).toHaveAttribute(
      "href",
      "/missions",
    );
  });
});

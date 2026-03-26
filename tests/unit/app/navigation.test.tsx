import { render, screen } from "@testing-library/react";
import RootLayout from "@/app/layout";

describe("RootLayout navigation", () => {
  it("renders real navigation links", () => {
    render(
      <RootLayout>
        <div>Child</div>
      </RootLayout>,
    );

    expect(screen.getByRole("link", { name: /^home$/i })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: /^missions$/i })).toHaveAttribute("href", "/missions");
    expect(screen.getByRole("link", { name: /^lab$/i })).toHaveAttribute("href", "/lab");
    expect(screen.getByRole("link", { name: /glossary/i })).toHaveAttribute("href", "/glossary");
  });
});

import { render, screen } from "@testing-library/react";
import GlossaryPage from "@/app/glossary/page";

describe("GlossaryPage", () => {
  it("renders the glossary page with terms", () => {
    render(<GlossaryPage />);
    expect(screen.getByRole("heading", { name: /glossary/i })).toBeInTheDocument();
  });
});

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PrisonersDilemmaGame } from "@/components/home/PrisonersDilemmaGame";

describe("PrisonersDilemmaGame", () => {
  it("plays a round and shows the result summary", async () => {
    const user = userEvent.setup();

    render(<PrisonersDilemmaGame />);

    await user.click(screen.getByRole("button", { name: /cooperate/i }));

    expect(
      screen.getByText(/you both stayed quiet and earned a solid outcome/i),
    ).toBeInTheDocument();
  });

  it("lets the user switch personalities, replay, and open explanations", async () => {
    const user = userEvent.setup();

    render(<PrisonersDilemmaGame />);

    await user.selectOptions(screen.getByLabelText(/choose opponent/i), "always-defect");
    await user.click(screen.getByRole("button", { name: /cooperate/i }));
    await user.click(screen.getByRole("button", { name: /why did this happen\?/i }));

    expect(screen.getByText(/the opponent chose self-protection/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /play again/i }));
    expect(screen.queryByText(/the opponent chose self-protection/i)).not.toBeInTheDocument();
  });

  it("hides the explanation entry point until a round has been played", () => {
    render(<PrisonersDilemmaGame />);

    expect(
      screen.queryByRole("button", { name: /why did this happen\?/i }),
    ).not.toBeInTheDocument();
  });
});

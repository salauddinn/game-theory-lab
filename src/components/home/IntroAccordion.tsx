"use client";

import { useState } from "react";

export function IntroAccordion() {
  const [open, setOpen] = useState(false);

  return (
    <section>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        What is this?
      </button>
      {open ? (
        <p>
          This is a play-first introduction to game theory. Make a choice,
          see the outcome, then unpack the strategy behind it.
        </p>
      ) : null}
    </section>
  );
}

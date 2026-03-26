"use client";

import { useState } from "react";

export function IntroAccordion() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="w-full rounded-lg px-3 py-2 text-left text-sm text-tertiary transition-colors hover:bg-[var(--glass)]"
      >
        {open ? "▾" : "▸"} What is this?
      </button>
      {open ? (
        <p className="animate-slide-down px-3 pb-2 text-sm leading-6 text-[var(--text-muted)]">
          This is a play-first introduction to game theory. Make a choice,
          see the outcome, then unpack the strategy behind it.
        </p>
      ) : null}
    </div>
  );
}

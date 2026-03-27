"use client";

import { ReactNode } from "react";

export function MissionArenaShell({
  title,
  concept,
  scenario,
  objective,
  systemState,
  playArea,
  insightRail,
  transfer,
  conceptReveal,
  completed,
  onRestart,
}: {
  title: string;
  concept: string;
  scenario: ReactNode;
  objective: ReactNode;
  systemState: ReactNode;
  playArea: ReactNode;
  insightRail: ReactNode;
  transfer: ReactNode;
  conceptReveal: ReactNode;
  completed: boolean;
  onRestart: () => void;
}) {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-tertiary">{concept}</p>
          <h1 className="mt-1 text-3xl font-extrabold">{title}</h1>
        </div>
        <button
          type="button"
          onClick={onRestart}
          className="rounded-xl border border-[var(--glass-border)] px-4 py-2 text-sm font-semibold transition hover:bg-[var(--glass)]"
        >
          Restart Mission
        </button>
      </div>

      <section className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-6">
        <div className="space-y-4 text-[var(--text-muted)]">{scenario}</div>
        <div className="mt-4 border-t border-[var(--glass-border)] pt-4">{objective}</div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
        <section className="space-y-4">
          {systemState}
          {playArea}
        </section>
        <aside className="space-y-4">{insightRail}</aside>
      </div>

      {completed ? (
        <section className="rounded-2xl border border-primary/20 bg-primary/5 p-6">
          {conceptReveal}
        </section>
      ) : null}

      <section className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-6">
        {transfer}
      </section>
    </main>
  );
}

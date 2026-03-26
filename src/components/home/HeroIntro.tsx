import { IntroAccordion } from "./IntroAccordion";

export function HeroIntro() {
  return (
    <section className="grid gap-6 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-8 backdrop-blur md:grid-cols-[1.4fr_0.8fr] md:items-start">
      <div className="space-y-4">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
          🔒 Interrogation room simulation
        </p>
        <h1 className="max-w-2xl text-4xl font-extrabold leading-tight">
          Play the Prisoner&apos;s Dilemma before anyone explains it to you. 🎮
        </h1>
        <p className="max-w-xl text-base leading-7 text-[var(--text-muted)]">
          Make one choice, see the consequence, then replay against different
          strategic personalities to feel why cooperation is fragile.
        </p>
      </div>
      <div className="space-y-4 rounded-xl bg-[var(--glass)] p-5 border border-[var(--glass-border)]">
        <button
          type="button"
          className="w-full rounded-xl bg-gradient-to-r from-primary-bold to-primary px-5 py-3 text-sm font-bold text-white shadow-lg shadow-primary-bold/25 transition hover:shadow-primary-bold/40"
        >
          Start interrogation
        </button>
        <IntroAccordion />
      </div>
    </section>
  );
}

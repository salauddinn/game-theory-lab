import { IntroAccordion } from "./IntroAccordion";

export function HeroIntro() {
  return (
    <section className="grid gap-4 p-8 md:grid-cols-[1.4fr_0.8fr] md:items-start">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.3em] text-[var(--accent-dark)]">
          Interrogation room simulation
        </p>
        <h1 className="max-w-2xl text-5xl font-semibold leading-tight">
          Play the Prisoner&apos;s Dilemma before anyone explains it to you.
        </h1>
        <p className="max-w-xl text-lg leading-8 text-black/75">
          Make one choice, see the consequence, then replay against different
          strategic personalities to feel why cooperation is fragile.
        </p>
      </div>
      <div className="space-y-4 rounded-3xl bg-black/5 p-5">
        <button
          type="button"
          className="w-full rounded-full bg-[var(--accent)] px-5 py-3 text-base font-medium text-white transition hover:bg-[var(--accent-dark)]"
        >
          Start interrogation
        </button>
        <IntroAccordion />
      </div>
    </section>
  );
}

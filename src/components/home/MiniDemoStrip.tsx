const demos = [
  {
    title: "Shared resource crunch",
    summary: "See how a common pool shrinks when everyone grabs too much.",
  },
  {
    title: "Fair split test",
    summary: "Preview how people react when an offer feels unfair.",
  },
  {
    title: "Hawk vs Dove glimpse",
    summary: "Watch aggression and restraint push against each other.",
  },
];

export function MiniDemoStrip() {
  return (
    <section className="space-y-5 p-8">
      <div className="space-y-2">
        <p className="text-sm uppercase tracking-[0.3em] text-[var(--accent-dark)]">
          Future previews
        </p>
        <h2 className="text-3xl font-semibold">Coming next in the lab</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {demos.map((demo) => (
          <article
            key={demo.title}
            className="rounded-3xl border border-black/10 bg-white/60 p-5"
          >
            <h3 className="text-xl font-semibold">{demo.title}</h3>
            <p className="mt-3 text-sm leading-6 text-black/70">{demo.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

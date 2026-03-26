const demos = [
  {
    emoji: "🌊",
    title: "Shared resource crunch",
    summary: "See how a common pool shrinks when everyone grabs too much.",
    accentClass: "text-primary",
    borderClass: "border-primary/10",
    bgClass: "bg-primary/5",
  },
  {
    emoji: "💰",
    title: "Fair split test",
    summary: "Preview how people react when an offer feels unfair.",
    accentClass: "text-secondary",
    borderClass: "border-secondary/10",
    bgClass: "bg-secondary/5",
  },
  {
    emoji: "🦅",
    title: "Hawk vs Dove glimpse",
    summary: "Watch aggression and restraint push against each other.",
    accentClass: "text-tertiary",
    borderClass: "border-tertiary/10",
    bgClass: "bg-tertiary/5",
  },
];

export function MiniDemoStrip() {
  return (
    <section className="space-y-5 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-8 backdrop-blur">
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
          🚀 Future previews
        </p>
        <h2 className="text-2xl font-extrabold">Coming next in the lab</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {demos.map((demo) => (
          <article
            key={demo.title}
            className={`rounded-xl border ${demo.borderClass} ${demo.bgClass} p-5`}
          >
            <div className="mb-2 text-2xl">{demo.emoji}</div>
            <h3 className={`text-base font-bold ${demo.accentClass}`}>
              {demo.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
              {demo.summary}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

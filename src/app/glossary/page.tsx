import { glossaryTerms } from "@/lib/content/glossary";

export default function GlossaryPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-6">
      <div className="space-y-4">
        <h1 className="text-4xl font-extrabold">Glossary</h1>
        {glossaryTerms.map((entry) => (
          <article key={entry.term} className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-5">
            <h2 className="text-lg font-bold text-primary">{entry.term}</h2>
            <p className="mt-2 text-[var(--text-muted)]">{entry.definition}</p>
          </article>
        ))}
      </div>
    </main>
  );
}

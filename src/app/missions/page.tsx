import { MissionMapGrid } from "@/components/missions/MissionMapGrid";

export default function MissionsPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-6">
      <section className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-8 backdrop-blur">
        <p className="text-xs uppercase tracking-[0.2em] text-tertiary">Campaign map</p>
        <h1 className="mt-2 text-4xl font-extrabold">Choose your next strategic dilemma</h1>
      </section>
      <MissionMapGrid />
    </main>
  );
}

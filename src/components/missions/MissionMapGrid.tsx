import Link from "next/link";
import { missionRegistry } from "@/lib/mission-framework/registry";

export function MissionMapGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {missionRegistry.map((mission) => (
        <Link
          key={mission.id}
          href={mission.path}
          className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-6 backdrop-blur"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-tertiary">Mission {mission.order}</p>
          <h2 className="mt-2 text-xl font-bold text-primary">{mission.title}</h2>
          <p className="mt-2 text-sm text-[var(--text-muted)]">{mission.blurb}</p>
        </Link>
      ))}
    </div>
  );
}

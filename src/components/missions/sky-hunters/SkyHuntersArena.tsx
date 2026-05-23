"use client";

import { ReactNode, useState } from "react";
import { MissionArenaShell } from "@/components/missions/MissionArenaShell";
import { SystemStateCard } from "@/components/missions/shared/SystemStateCard";
import { simulateSkyHunters } from "@/lib/games/sky-hunters/engine";
import type { SkyHuntersSnapshot } from "@/lib/games/sky-hunters/types";

export function SkyHuntersArena({
  title,
  concept,
  story,
  objective,
  explain,
  futureUse,
  tryNext,
}: {
  title: string;
  concept: string;
  story: ReactNode;
  objective: ReactNode;
  explain: ReactNode;
  futureUse: ReactNode;
  tryNext: ReactNode;
}) {
  const [hawks, setHawks] = useState(60);
  const [doves, setDoves] = useState(40);
  const [generations, setGenerations] = useState(12);
  const [snapshots, setSnapshots] = useState<SkyHuntersSnapshot[]>([]);

  const completed = snapshots.length > 0;

  function runSimulation() {
    const result = simulateSkyHunters({ hawks, doves, generations });
    setSnapshots(result.snapshots);
  }

  function handleRestart() {
    setSnapshots([]);
  }

  return (
    <MissionArenaShell
      title={title}
      concept={concept}
      scenario={story}
      objective={objective}
      completed={completed}
      onRestart={handleRestart}
      systemState={
        <div className="grid gap-4 sm:grid-cols-2">
          <SystemStateCard label="Starting Hawks" value={hawks.toString()} />
          <SystemStateCard label="Starting Doves" value={doves.toString()} />
        </div>
      }
      playArea={
        <section className="space-y-6 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-6">
          {!completed ? (
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="flex justify-between text-sm font-bold">
                  <span>Hawks (Aggressive)</span>
                  <span>{hawks}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={hawks}
                  onChange={(e) => {
                    const h = parseInt(e.target.value);
                    setHawks(h);
                    setDoves(100 - h);
                  }}
                  className="w-full accent-red-500"
                />
              </div>

              <div className="space-y-2">
                <label className="flex justify-between text-sm font-bold">
                  <span>Doves (Peaceful)</span>
                  <span>{doves}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={doves}
                  onChange={(e) => {
                    const d = parseInt(e.target.value);
                    setDoves(d);
                    setHawks(100 - d);
                  }}
                  className="w-full accent-blue-500"
                />
              </div>

              <div className="space-y-2">
                <label className="flex justify-between text-sm font-bold">
                  <span>Generations</span>
                  <span>{generations}</span>
                </label>
                <input
                  type="range"
                  min="5"
                  max="50"
                  value={generations}
                  onChange={(e) => setGenerations(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>

              <button
                type="button"
                onClick={runSimulation}
                className="w-full rounded-xl bg-primary px-6 py-3 font-semibold text-white"
              >
                Run Evolution
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <h3 className="text-lg font-bold">Evolution Results</h3>
              <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
                {snapshots.map((snap) => {
                  const total = snap.hawks + snap.doves || 1;
                  const hawkPct = (snap.hawks / total) * 100;
                  const dovePct = (snap.doves / total) * 100;
                  return (
                    <div key={snap.generation} className="space-y-1">
                      <div className="flex justify-between text-xs text-[var(--text-muted)]">
                        <span>Gen {snap.generation}</span>
                        <span>{snap.hawks}H / {snap.doves}D</span>
                      </div>
                      <div className="flex h-2 w-full overflow-hidden rounded-full bg-[var(--glass-border)]">
                        <div className="bg-red-500" style={{ width: `${hawkPct}%` }} />
                        <div className="bg-blue-500" style={{ width: `${dovePct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="mt-4 text-sm font-bold">
                Final Population: {snapshots[snapshots.length - 1].hawks} Hawks, {snapshots[snapshots.length - 1].doves} Doves
              </p>
            </div>
          )}
        </section>
      }
      insightRail={
        <div className="space-y-4">
          <SystemStateCard
            label="Behavior Rules"
            value="Conflict vs Sharing"
            detail="Hawks fight (high risk). Doves share (low risk, lower reward)."
          />
          {completed && (
            <div className="rounded-xl border border-[var(--glass-border)] bg-[var(--glass)] p-4 text-sm">
              <span className="font-bold">Observation:</span> Neither pure Hawks nor pure Doves completely took over. They reach an equilibrium where the cost of fighting balances the benefit of sharing.
            </div>
          )}
        </div>
      }
      conceptReveal={explain}
      transfer={
        <div className="space-y-4">
          <div>{futureUse}</div>
          <div className="border-t border-[var(--glass-border)] pt-4 text-[var(--text-muted)]">{tryNext}</div>
        </div>
      }
    />
  );
}

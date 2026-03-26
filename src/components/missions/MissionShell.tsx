import { ReactNode } from "react";
import { MissionPanel } from "./shared/MissionPanel";
import { ResultRevealCard } from "./ResultRevealCard";

type MissionShellProps = {
  title: string;
  concept: string;
  story: ReactNode;
  objective: ReactNode;
  playSurface: ReactNode;
  result: ReactNode;
  explain: ReactNode;
  futureUse: ReactNode;
  tryNext: ReactNode;
};

export function MissionShell({
  title,
  concept,
  story,
  objective,
  playSurface,
  result,
  explain,
  futureUse,
  tryNext,
}: MissionShellProps) {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-6">
      <MissionPanel title={title}>
        <p className="text-sm uppercase tracking-[0.2em] text-tertiary">{concept}</p>
        <div className="mt-3 text-[var(--text-muted)] space-y-4">{story}</div>
      </MissionPanel>
      <MissionPanel title="Objective">{objective}</MissionPanel>
      <MissionPanel title="Your Move">{playSurface}</MissionPanel>
      <MissionPanel title="What Happened"><ResultRevealCard>{result}</ResultRevealCard></MissionPanel>
      <MissionPanel title="The Big Idea">{explain}</MissionPanel>
      <MissionPanel title="Where You See This">{futureUse}</MissionPanel>
      <MissionPanel title="Go Deeper">{tryNext}</MissionPanel>
    </main>
  );
}

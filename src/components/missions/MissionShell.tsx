import { ReactNode } from "react";
import { MissionPanel } from "./shared/MissionPanel";
import { ResultRevealCard } from "./ResultRevealCard";

type MissionShellProps = {
  title: string;
  concept: string;
  story: string;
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
        <p className="mt-3 text-[var(--text-muted)]">{story}</p>
      </MissionPanel>
      <MissionPanel title="Play">{playSurface}</MissionPanel>
      <MissionPanel title="Result"><ResultRevealCard>{result}</ResultRevealCard></MissionPanel>
      <MissionPanel title="Explain">{explain}</MissionPanel>
      <MissionPanel title="Future Use">{futureUse}</MissionPanel>
      <MissionPanel title="Try This Next">{tryNext}</MissionPanel>
    </main>
  );
}

import { notFound } from "next/navigation";
import { MissionShell } from "@/components/missions/MissionShell";
import { TrustFallPlaySurface } from "@/components/missions/trust-fall/TrustFallPlaySurface";
import { SharedWellPlaySurface } from "@/components/missions/shared-well/SharedWellPlaySurface";
import { getMissionById } from "@/lib/mission-framework/registry";

export default async function MissionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const mission = getMissionById(id as never);

  if (!mission) {
    notFound();
  }

  if (mission.id === "trust-fall") {
    return (
      <MissionShell
        title={mission.title}
        concept={mission.concept}
        story="Two suspects are separated. Cooperate or defect before you know what the other person will do."
        playSurface={<TrustFallPlaySurface />}
        result={<p>Play a round to reveal the outcome.</p>}
        explain={<p>Compare your incentive with the shared outcome.</p>}
        futureUse={<p>This shows up in trust, competition, and team dynamics.</p>}
        tryNext={<p>Try defecting first, then replay against Tit for Tat.</p>}
      />
    );
  }

  if (mission.id === "shared-well") {
    return (
      <MissionShell
        title={mission.title}
        concept={mission.concept}
        story="A village shares a single water source that slowly regenerates."
        playSurface={<SharedWellPlaySurface />}
        result={<p>The well level has changed based on total extraction.</p>}
        explain={<p>Everyone taking the maximum depletes the shared resource.</p>}
        futureUse={<p>This pattern appears in climate change and shared budgets.</p>}
        tryNext={<p>Advance to see how hawks and doves compete.</p>}
      />
    );
  }

  notFound();
}

import { notFound } from "next/navigation";
import { MissionShell } from "@/components/missions/MissionShell";
import { TrustFallPlaySurface } from "@/components/missions/trust-fall/TrustFallPlaySurface";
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

  notFound();
}

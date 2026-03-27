import { notFound } from "next/navigation";
import { MissionShell } from "@/components/missions/MissionShell";
import { TrustFallPlaySurface } from "@/components/missions/trust-fall/TrustFallPlaySurface";
import { SharedWellPlaySurface } from "@/components/missions/shared-well/SharedWellPlaySurface";
import { SkyHuntersPlaySurface } from "@/components/missions/sky-hunters/SkyHuntersPlaySurface";
import { UltimatumPlaySurface } from "@/components/missions/take-it-or-leave-it/UltimatumPlaySurface";
import { BlindAuctionPlaySurface } from "@/components/missions/blind-auction/BlindAuctionPlaySurface";
import { getMissionById } from "@/lib/mission-framework/registry";
import { missionContentData } from "@/lib/content/missionContent";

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

  const content = missionContentData[mission.id];

  if (mission.id === "trust-fall") {
    return (
      <MissionShell
        title={mission.title}
        concept={mission.concept}
        story={content.story}
        objective={content.objective}
        playSurface={(onComplete) => <TrustFallPlaySurface onComplete={onComplete} />}
        result="Play a round to reveal the outcome."
        explain={content.explain}
        futureUse={content.futureUse}
        tryNext={content.tryNext}
      />
    );
  }

  if (mission.id === "shared-well") {
    return (
      <MissionShell
        title={mission.title}
        concept={mission.concept}
        story={content.story}
        objective={content.objective}
        playSurface={(onComplete) => <SharedWellPlaySurface onComplete={onComplete} />}
        result="The well level will change based on total extraction."
        explain={content.explain}
        futureUse={content.futureUse}
        tryNext={content.tryNext}
      />
    );
  }

  if (mission.id === "sky-hunters") {
    return (
      <MissionShell
        title={mission.title}
        concept={mission.concept}
        story={content.story}
        objective={content.objective}
        playSurface={(onComplete) => <SkyHuntersPlaySurface onComplete={onComplete} />}
        result="The simulation will run for the given generations."
        explain={content.explain}
        futureUse={content.futureUse}
        tryNext={content.tryNext}
      />
    );
  }

  if (mission.id === "take-it-or-leave-it") {
    return (
      <MissionShell
        title={mission.title}
        concept={mission.concept}
        story={content.story}
        objective={content.objective}
        playSurface={(onComplete) => <UltimatumPlaySurface onComplete={onComplete} />}
        result="The offer will be accepted or both players get nothing."
        explain={content.explain}
        futureUse={content.futureUse}
        tryNext={content.tryNext}
      />
    );
  }

  if (mission.id === "blind-auction") {
    return (
      <MissionShell
        title={mission.title}
        concept={mission.concept}
        story={content.story}
        objective={content.objective}
        playSurface={(onComplete) => <BlindAuctionPlaySurface onComplete={onComplete} />}
        result="The highest bid will resolve the auction and award profit."
        explain={content.explain}
        futureUse={content.futureUse}
        tryNext={content.tryNext}
      />
    );
  }

  notFound();
}

import { notFound } from "next/navigation";
import { TrustFallArena } from "@/components/missions/trust-fall/TrustFallArena";
import { SharedWellArena } from "@/components/missions/shared-well/SharedWellArena";
import { SkyHuntersArena } from "@/components/missions/sky-hunters/SkyHuntersArena";
import { UltimatumArena } from "@/components/missions/take-it-or-leave-it/UltimatumArena";
import { BlindAuctionArena } from "@/components/missions/blind-auction/BlindAuctionArena";
import { getMissionById, missionRegistry } from "@/lib/mission-framework/registry";
import { missionContentData } from "@/lib/content/missionContent";

export function generateStaticParams() {
  return missionRegistry.map((mission) => ({ id: mission.id }));
}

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
      <TrustFallArena
        title={mission.title}
        concept={mission.concept}
        story={content.story}
        objective={content.objective}
        explain={content.explain}
        futureUse={content.futureUse}
        tryNext={content.tryNext}
      />
    );
  }

  if (mission.id === "shared-well") {
    return (
      <SharedWellArena
        title={mission.title}
        concept={mission.concept}
        story={content.story}
        objective={content.objective}
        explain={content.explain}
        futureUse={content.futureUse}
        tryNext={content.tryNext}
      />
    );
  }

  if (mission.id === "sky-hunters") {
    return (
      <SkyHuntersArena
        title={mission.title}
        concept={mission.concept}
        story={content.story}
        objective={content.objective}
        explain={content.explain}
        futureUse={content.futureUse}
        tryNext={content.tryNext}
      />
    );
  }

  if (mission.id === "take-it-or-leave-it") {
    return (
      <UltimatumArena
        title={mission.title}
        concept={mission.concept}
        story={content.story}
        objective={content.objective}
        explain={content.explain}
        futureUse={content.futureUse}
        tryNext={content.tryNext}
      />
    );
  }

  if (mission.id === "blind-auction") {
    return (
      <BlindAuctionArena
        title={mission.title}
        concept={mission.concept}
        story={content.story}
        objective={content.objective}
        explain={content.explain}
        futureUse={content.futureUse}
        tryNext={content.tryNext}
      />
    );
  }

  notFound();
}

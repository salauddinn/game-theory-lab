import { notFound } from "next/navigation";
import { MissionShell } from "@/components/missions/MissionShell";
import { TrustFallPlaySurface } from "@/components/missions/trust-fall/TrustFallPlaySurface";
import { SharedWellPlaySurface } from "@/components/missions/shared-well/SharedWellPlaySurface";
import { SkyHuntersPlaySurface } from "@/components/missions/sky-hunters/SkyHuntersPlaySurface";
import { UltimatumPlaySurface } from "@/components/missions/take-it-or-leave-it/UltimatumPlaySurface";
import { BlindAuctionPlaySurface } from "@/components/missions/blind-auction/BlindAuctionPlaySurface";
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

  if (mission.id === "sky-hunters") {
    return (
      <MissionShell
        title={mission.title}
        concept={mission.concept}
        story="Watch a population of aggressive Hawks and peaceful Doves compete."
        playSurface={<SkyHuntersPlaySurface />}
        result={<p>The simulation runs for the given generations.</p>}
        explain={<p>Hawks incur high penalties from conflict; Doves slowly grow.</p>}
        futureUse={<p>Found in evolutionary biology and market entry strategies.</p>}
        tryNext={<p>Next, learn how to split a pot of gold in the Ultimatum game.</p>}
      />
    );
  }

  if (mission.id === "take-it-or-leave-it") {
    return (
      <MissionShell
        title={mission.title}
        concept={mission.concept}
        story="You must divide a pot of 10 coins. The receiver can accept or reject."
        playSurface={<UltimatumPlaySurface />}
        result={<p>The offer is either accepted or both players get nothing.</p>}
        explain={<p>Rejections are a costly punishment for unfairness.</p>}
        futureUse={<p>Applies to salary negotiations and trade agreements.</p>}
        tryNext={<p>Finally, uncover the winner's curse in the Blind Auction.</p>}
      />
    );
  }

  if (mission.id === "blind-auction") {
    return (
      <MissionShell
        title={mission.title}
        concept={mission.concept}
        story="Bid on an item with a private value. The highest bidder wins."
        playSurface={<BlindAuctionPlaySurface />}
        result={<p>The highest bid resolves the auction and awards profit.</p>}
        explain={<p>Winning an auction often means you overpaid (The Winner's Curse).</p>}
        futureUse={<p>Common in ad bidding, housing markets, and contract work.</p>}
        tryNext={<p>You have unlocked all missions. Head to the lab to experiment.</p>}
      />
    );
  }

  notFound();
}

import { ReactNode } from "react";
import { MissionId } from "@/lib/mission-framework/types";

export type MissionContentData = {
  story: ReactNode;
  objective: ReactNode;
  result: (outcomeLabel: string, extraDetails?: string) => ReactNode;
  explain: ReactNode;
  futureUse: ReactNode;
  tryNext: ReactNode;
};

export const missionContentData: Record<MissionId, MissionContentData> = {
  "trust-fall": {
    story: (
      <>
        <p>
          You and a partner have been caught trespassing. The security guards separate you into different rooms for questioning.
        </p>
        <p>
          They offer you a deal: if you betray your partner, you'll go free and they'll take the fall. But you know they're offering the exact same deal to your partner.
        </p>
        <p>
          If you both stay silent (cooperate), you both get a minor warning. If you both betray each other (defect), you both get a harsh penalty. What will you do?
        </p>
      </>
    ),
    objective: (
      <p>
        Play against the <strong>Tit for Tat</strong> strategy. See if you can establish a pattern of trust, or if betrayal is the only safe move.
      </p>
    ),
    result: () => (
      <p>
        Notice how your score changes based on whether you matched the other person's move. Betrayal feels safer individually, but cooperation yields better mutual rewards.
      </p>
    ),
    explain: (
      <div className="space-y-3">
        <p>
          This is the <strong>Prisoner's Dilemma</strong>. It shows why two completely rational individuals might not cooperate, even if it appears that it is in their best interests to do so.
        </p>
        <p>
          The "dominant strategy" (the choice that is best for you individually, regardless of what the other person does) is to defect. But when both players defect, the outcome is worse for both than if they had cooperated.
        </p>
      </div>
    ),
    futureUse: (
      <ul className="list-inside list-disc space-y-1">
        <li><strong>Nuclear Proliferation:</strong> Countries stockpiling weapons because they can't trust others to disarm.</li>
        <li><strong>Price Wars:</strong> Competing stores dropping prices to a point where neither makes a profit.</li>
        <li><strong>Sports Doping:</strong> Athletes using performance-enhancing drugs to keep up, ruining their health for a relative advantage.</li>
      </ul>
    ),
    tryNext: (
      <p>
        Explore what happens when many people share a single resource. Proceed to Mission 2: The Shared Well.
      </p>
    ),
  },
  "shared-well": {
    story: (
      <>
        <p>
          You live in a small village that relies on a single well for water. The well slowly regenerates over time.
        </p>
        <p>
          Everyone needs water, but taking more gives you a personal advantage (growing more crops, selling water). However, if everyone in the village takes the maximum amount, the well will run dry and the whole village will suffer.
        </p>
      </>
    ),
    objective: (
      <p>
        Choose how much water to extract per round. Try to balance your personal gain with the long-term health of the well.
      </p>
    ),
    result: (outcomeLabel, extraDetails) => (
      <p>
        {outcomeLabel}
        {extraDetails && <span className="block mt-2 font-semibold">{extraDetails}</span>}
      </p>
    ),
    explain: (
      <div className="space-y-3">
        <p>
          This is the <strong>Tragedy of the Commons</strong>. It describes a situation where individuals with access to a shared resource act in their own self-interest and, in doing so, ultimately deplete the resource.
        </p>
        <p>
          Because the cost of depletion is shared among everyone, but the benefit of taking more is individual, the rational short-term choice leads to long-term disaster. This is why societies invent regulations, taxes, and quotas.
        </p>
      </div>
    ),
    futureUse: (
      <ul className="list-inside list-disc space-y-1">
        <li><strong>Climate Change:</strong> Emitting carbon provides cheap local energy, but the ecological cost is spread globally.</li>
        <li><strong>Overfishing:</strong> Fleets catching too many fish, leaving too few to reproduce for the next season.</li>
        <li><strong>Traffic Jams:</strong> Everyone driving because it's convenient, making the road unusable for all.</li>
      </ul>
    ),
    tryNext: (
      <p>
        How do species evolve when aggression has a high cost? Proceed to Mission 3: Sky Hunters.
      </p>
    ),
  },
  "sky-hunters": {
    story: (
      <>
        <p>
          Imagine a population of birds consisting of "Hawks" (aggressive) and "Doves" (peaceful). They compete for food.
        </p>
        <p>
          When a Hawk meets a Dove, the Hawk takes all the food and the Dove flees. When two Doves meet, they share. But when two Hawks meet, they fight aggressively—and the injuries cost them more than the food is worth.
        </p>
      </>
    ),
    objective: (
      <p>
        Run a simulation over multiple generations. Watch how the population ratio changes over time.
      </p>
    ),
    result: (outcomeLabel) => (
      <p>{outcomeLabel}</p>
    ),
    explain: (
      <div className="space-y-3">
        <p>
          This is the <strong>Hawk-Dove game</strong>, a model of evolutionary game theory.
        </p>
        <p>
          Pure aggression (all Hawks) is unstable because the cost of constant fighting is too high. Pure peace (all Doves) is also unstable because a single Hawk would dominate and rapidly multiply. The population eventually reaches an <em>Evolutionarily Stable Strategy (ESS)</em>—a specific mix of Hawks and Doves that remains perfectly balanced.
        </p>
      </div>
    ),
    futureUse: (
      <ul className="list-inside list-disc space-y-1">
        <li><strong>Animal Behavior:</strong> Why predators don't always fight to the death over territory.</li>
        <li><strong>Market Entry:</strong> Startups deciding whether to aggressively disrupt incumbents or find a peaceful niche.</li>
        <li><strong>Diplomacy:</strong> Navigating when to project military strength versus when to negotiate.</li>
      </ul>
    ),
    tryNext: (
      <p>
        Let's test how human emotions affect rational choices. Proceed to Mission 4: Take It or Leave It.
      </p>
    ),
  },
  "take-it-or-leave-it": {
    story: (
      <>
        <p>
          You are given a pot of 10 gold coins. You must propose how to divide the coins between yourself and a stranger.
        </p>
        <p>
          The catch? The stranger must accept your offer for the deal to go through. If they reject your split, the pot vanishes, and <strong>neither of you gets anything</strong>.
        </p>
      </>
    ),
    objective: (
      <p>
        Propose a split. Try offering 9 coins for yourself and 1 for the stranger — will they accept $1 over $0?
      </p>
    ),
    result: (outcomeLabel, extraDetails) => (
      <p>
        {outcomeLabel}
        {extraDetails && <span className="block mt-2 font-semibold">{extraDetails}</span>}
      </p>
    ),
    explain: (
      <div className="space-y-3">
        <p>
          This is the <strong>Ultimatum Game</strong>. Pure economic rationality suggests the stranger should accept <em>any</em> amount greater than zero, because $1 is strictly better than $0.
        </p>
        <p>
          However, real human tests consistently show people will reject low offers (typically below 30%). We are willing to pay a personal cost to punish unfairness. Fairness, spite, and reputation are real strategic variables that purely mathematical models often miss.
        </p>
      </div>
    ),
    futureUse: (
      <ul className="list-inside list-disc space-y-1">
        <li><strong>Salary Negotiations:</strong> Rejecting a lowball job offer even if you are unemployed.</li>
        <li><strong>Strikes:</strong> Workers accepting lost wages to force better long-term treatment.</li>
        <li><strong>Trade Tariffs:</strong> Countries punishing "unfair" trade practices even if it hurts their own consumers.</li>
      </ul>
    ),
    tryNext: (
      <p>
        Finally, explore the hidden dangers of winning. Proceed to Mission 5: Blind Auction.
      </p>
    ),
  },
  "blind-auction": {
    story: (
      <>
        <p>
          An antique painting is up for auction. The auction is "sealed-bid," meaning everyone submits their bid secretly in an envelope. The highest bidder wins and pays exactly what they bid.
        </p>
        <p>
          No one knows exactly what the painting is worth, but everyone has their own private estimate. Your estimate is 82.
        </p>
      </>
    ),
    objective: (
      <p>
        Place your bid. Your goal is not just to win, but to <strong>make a profit</strong> (the difference between your true value of 82 and what you paid).
      </p>
    ),
    result: (outcomeLabel) => (
      <p>{outcomeLabel}</p>
    ),
    explain: (
      <div className="space-y-3">
        <p>
          This demonstrates the <strong>Winner's Curse</strong> in Auction Theory. In auctions where everyone is guessing the true value of an item, the winning bid—by definition—comes from the person who overestimated its value the most.
        </p>
        <p>
          Therefore, winning often means you overpaid. The optimal strategy in a sealed-bid auction is to "shade" your bid: bidding significantly lower than your true estimate to ensure that if you do win, you actually make a profit.
        </p>
      </div>
    ),
    futureUse: (
      <ul className="list-inside list-disc space-y-1">
        <li><strong>Corporate Acquisitions:</strong> Companies overpaying to buy startups during a bidding war.</li>
        <li><strong>Oil Drilling Rights:</strong> Energy companies bidding on offshore tracts with unproven reserves.</li>
        <li><strong>Freelance Contracting:</strong> The contractor who wins the job is often the one who most severely underestimated the time it would take.</li>
      </ul>
    ),
    tryNext: (
      <p>
        You have unlocked all missions! Head over to the Lab to freely experiment with different settings and agents.
      </p>
    ),
  },
};

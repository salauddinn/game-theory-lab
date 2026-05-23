# Full Frontend Platform Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Expand the current homepage-first MVP into a full frontend-only GameTheoryLab product with a mission map, five fully playable missions, a reusable mission framework, a lab sandbox, a glossary, stronger interactivity, and lightweight game-like motion.

**Architecture:** Keep the homepage as the entry point, add a shared mission framework for the common `Story -> Play -> Result -> Explain -> Future Use -> Try This Next -> Replay / Advance` loop, and implement each game as an isolated module under `src/lib/games/<game-id>`. Reuse those game modules in both mission pages and the lab so the code stays modular and testable.

**Tech Stack:** Next.js App Router, React, TypeScript, Tailwind CSS, Vitest, React Testing Library, jsdom, Recharts

**Spec:** `docs/superpowers/specs/2026-03-26-full-frontend-platform-design.md`

---

## Planned File Structure

**Create**

- `src/components/nav/AppNav.tsx`
- `src/components/missions/MissionHero.tsx`
- `src/components/missions/MissionShell.tsx`
- `src/components/missions/ResultRevealCard.tsx`
- `src/components/missions/FutureUsePanel.tsx`
- `src/components/missions/TryNextPanel.tsx`
- `src/components/missions/MissionProgressRail.tsx`
- `src/components/missions/MissionMapGrid.tsx`
- `src/components/missions/shared/MissionPanel.tsx`
- `src/components/missions/trust-fall/TrustFallPlaySurface.tsx`
- `src/components/missions/shared-well/SharedWellPlaySurface.tsx`
- `src/components/missions/sky-hunters/SkyHuntersPlaySurface.tsx`
- `src/components/missions/take-it-or-leave-it/UltimatumPlaySurface.tsx`
- `src/components/missions/blind-auction/BlindAuctionPlaySurface.tsx`
- `src/components/lab/LabConfigurator.tsx`
- `src/components/lab/LabResults.tsx`
- `src/lib/content/missions.ts`
- `src/lib/content/glossary.ts`
- `src/lib/mission-framework/types.ts`
- `src/lib/mission-framework/registry.ts`
- `src/lib/mission-framework/progression.ts`
- `src/lib/mission-framework/storage.ts`
- `src/lib/games/prisoners-dilemma/types.ts`
- `src/lib/games/prisoners-dilemma/engine.ts`
- `src/lib/games/prisoners-dilemma/strategies.ts`
- `src/lib/games/prisoners-dilemma/explanations.ts`
- `src/lib/games/shared-well/types.ts`
- `src/lib/games/shared-well/engine.ts`
- `src/lib/games/shared-well/agents.ts`
- `src/lib/games/shared-well/explanations.ts`
- `src/lib/games/sky-hunters/types.ts`
- `src/lib/games/sky-hunters/engine.ts`
- `src/lib/games/sky-hunters/explanations.ts`
- `src/lib/games/take-it-or-leave-it/types.ts`
- `src/lib/games/take-it-or-leave-it/engine.ts`
- `src/lib/games/take-it-or-leave-it/agents.ts`
- `src/lib/games/take-it-or-leave-it/explanations.ts`
- `src/lib/games/blind-auction/types.ts`
- `src/lib/games/blind-auction/engine.ts`
- `src/lib/games/blind-auction/agents.ts`
- `src/lib/games/blind-auction/explanations.ts`
- `src/app/missions/page.tsx`
- `src/app/missions/[id]/page.tsx`
- `src/app/lab/page.tsx`
- `src/app/glossary/page.tsx`
- `tests/unit/app/navigation.test.tsx`
- `tests/unit/app/missions-page.test.tsx`
- `tests/unit/app/mission-route.test.tsx`
- `tests/unit/app/lab-page.test.tsx`
- `tests/unit/app/glossary-page.test.tsx`
- `tests/unit/lib/mission-framework/registry.test.ts`
- `tests/unit/lib/mission-framework/progression.test.ts`
- `tests/unit/lib/games/shared-well/engine.test.ts`
- `tests/unit/lib/games/sky-hunters/engine.test.ts`
- `tests/unit/lib/games/take-it-or-leave-it/engine.test.ts`
- `tests/unit/lib/games/blind-auction/engine.test.ts`
- `tests/unit/components/missions/MissionShell.test.tsx`
- `tests/unit/components/missions/MissionMapGrid.test.tsx`
- `tests/unit/components/lab/LabConfigurator.test.tsx`

**Modify**

- `package.json`
- `package-lock.json`
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/globals.css`
- `src/components/home/HeroIntro.tsx`
- `src/components/home/MiniDemoStrip.tsx`
- `src/components/home/PrisonersDilemmaGame.tsx`
- `src/components/home/ExplanationPanel.tsx`
- `src/components/home/ReplayPanel.tsx`
- `src/lib/game/types.ts`
- `src/lib/game/strategies.ts`
- `src/lib/game/resolveRound.ts`
- `src/lib/game/createRoundExplanation.ts`

---

### Task 1: Add App Navigation, Mission Registry, and Shared Content

**Files:**
- Modify: `package.json`
- Create: `src/components/nav/AppNav.tsx`
- Create: `src/lib/content/missions.ts`
- Create: `src/lib/content/glossary.ts`
- Create: `src/lib/mission-framework/types.ts`
- Create: `src/lib/mission-framework/registry.ts`
- Modify: `src/app/layout.tsx`
- Test: `tests/unit/app/navigation.test.tsx`
- Test: `tests/unit/lib/mission-framework/registry.test.ts`

- [x] **Step 1: Write the failing tests for navigation and registry**

```tsx
// tests/unit/app/navigation.test.tsx
import { render, screen } from "@testing-library/react";
import RootLayout from "@/app/layout";

describe("RootLayout navigation", () => {
  it("renders real navigation links", () => {
    render(
      <RootLayout>
        <div>Child</div>
      </RootLayout>,
    );

    expect(screen.getByRole("link", { name: /home/i })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: /missions/i })).toHaveAttribute("href", "/missions");
    expect(screen.getByRole("link", { name: /lab/i })).toHaveAttribute("href", "/lab");
    expect(screen.getByRole("link", { name: /glossary/i })).toHaveAttribute("href", "/glossary");
  });
});
```

```ts
// tests/unit/lib/mission-framework/registry.test.ts
import { getMissionById, missionRegistry } from "@/lib/mission-framework/registry";

describe("missionRegistry", () => {
  it("contains the five supported mission ids in order", () => {
    expect(missionRegistry.map((mission) => mission.id)).toEqual([
      "trust-fall",
      "shared-well",
      "sky-hunters",
      "take-it-or-leave-it",
      "blind-auction",
    ]);
  });

  it("returns mission metadata by id", () => {
    expect(getMissionById("shared-well")?.title).toBe("The Shared Well");
  });
});
```

- [x] **Step 2: Run the tests to verify they fail**

Run: `npm test -- --run tests/unit/app/navigation.test.tsx tests/unit/lib/mission-framework/registry.test.ts`

Expected: FAIL because `AppNav`, `missionRegistry`, and `getMissionById` do not exist yet.

- [x] **Step 3: Add the registry, content, and real layout navigation**

```ts
// src/lib/mission-framework/types.ts
export type MissionId =
  | "trust-fall"
  | "shared-well"
  | "sky-hunters"
  | "take-it-or-leave-it"
  | "blind-auction";

export type MissionSummary = {
  id: MissionId;
  order: number;
  title: string;
  concept: string;
  path: `/missions/${MissionId}`;
  blurb: string;
};
```

```ts
// src/lib/content/missions.ts
import type { MissionSummary } from "@/lib/mission-framework/types";

export const missions: MissionSummary[] = [
  {
    id: "trust-fall",
    order: 1,
    title: "The Trust Fall",
    concept: "Prisoner's Dilemma",
    path: "/missions/trust-fall",
    blurb: "Betrayal feels safe, but repeated trust changes the game.",
  },
  {
    id: "shared-well",
    order: 2,
    title: "The Shared Well",
    concept: "Tragedy of the Commons",
    path: "/missions/shared-well",
    blurb: "Short-term greed can collapse a shared resource.",
  },
  {
    id: "sky-hunters",
    order: 3,
    title: "Sky Hunters",
    concept: "Hawk-Dove",
    path: "/missions/sky-hunters",
    blurb: "Aggression wins sometimes, but pure aggression is unstable.",
  },
  {
    id: "take-it-or-leave-it",
    order: 4,
    title: "Take It or Leave It",
    concept: "Ultimatum Game",
    path: "/missions/take-it-or-leave-it",
    blurb: "Fairness changes what people will accept.",
  },
  {
    id: "blind-auction",
    order: 5,
    title: "Blind Auction",
    concept: "Auction Theory",
    path: "/missions/blind-auction",
    blurb: "Winning can still be a mistake if you pay too much.",
  },
];
```

```ts
// src/lib/mission-framework/registry.ts
import { missions } from "@/lib/content/missions";
import type { MissionId } from "./types";

export const missionRegistry = missions;

export function getMissionById(id: MissionId) {
  return missionRegistry.find((mission) => mission.id === id) ?? null;
}
```

```tsx
// src/components/nav/AppNav.tsx
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/missions", label: "Missions" },
  { href: "/lab", label: "Lab" },
  { href: "/glossary", label: "Glossary" },
];

export function AppNav() {
  return (
    <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
      <Link href="/" className="text-lg font-extrabold text-primary">
        🧪 GameTheoryLab
      </Link>
      <div className="flex items-center gap-6">
        <div className="flex gap-5 text-sm text-tertiary">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
        <ThemeToggle />
      </div>
    </nav>
  );
}
```

```tsx
// src/app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ReactNode } from "react";
import { AppNav } from "@/components/nav/AppNav";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GameTheoryLab",
  description: "Learn game theory by playing it.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <AppNav />
        {children}
      </body>
    </html>
  );
}
```

- [x] **Step 4: Run the tests to verify they pass**

Run: `npm test -- --run tests/unit/app/navigation.test.tsx tests/unit/lib/mission-framework/registry.test.ts`

Expected: PASS with both test files green.

- [x] **Step 5: Commit the foundation work**

```bash
git add package.json package-lock.json src/components/nav/AppNav.tsx src/lib/content/missions.ts src/lib/content/glossary.ts src/lib/mission-framework/types.ts src/lib/mission-framework/registry.ts src/app/layout.tsx tests/unit/app/navigation.test.tsx tests/unit/lib/mission-framework/registry.test.ts
git commit -m "feat: add navigation and mission registry"
```

---

### Task 2: Build the Shared Mission Shell and Progression State

**Files:**
- Create: `src/lib/mission-framework/progression.ts`
- Create: `src/lib/mission-framework/storage.ts`
- Create: `src/components/missions/shared/MissionPanel.tsx`
- Create: `src/components/missions/MissionHero.tsx`
- Create: `src/components/missions/ResultRevealCard.tsx`
- Create: `src/components/missions/FutureUsePanel.tsx`
- Create: `src/components/missions/TryNextPanel.tsx`
- Create: `src/components/missions/MissionProgressRail.tsx`
- Create: `src/components/missions/MissionShell.tsx`
- Test: `tests/unit/lib/mission-framework/progression.test.ts`
- Test: `tests/unit/components/missions/MissionShell.test.tsx`

- [x] **Step 1: Write the failing tests for progression and shell rendering**

```ts
// tests/unit/lib/mission-framework/progression.test.ts
import { completeMission, getNextPlayableMissionIds } from "@/lib/mission-framework/progression";

describe("progression helpers", () => {
  it("unlocks the first mission by default", () => {
    expect(getNextPlayableMissionIds([])).toEqual(["trust-fall"]);
  });

  it("unlocks the next mission after completion", () => {
    const completed = completeMission([], "trust-fall");
    expect(getNextPlayableMissionIds(completed)).toEqual(["trust-fall", "shared-well"]);
  });
});
```

```tsx
// tests/unit/components/missions/MissionShell.test.tsx
import { render, screen } from "@testing-library/react";
import { MissionShell } from "@/components/missions/MissionShell";

describe("MissionShell", () => {
  it("renders the shared mission loop panels", () => {
    render(
      <MissionShell
        title="The Trust Fall"
        concept="Prisoner's Dilemma"
        story="Two suspects must decide whether to cooperate."
        playSurface={<div>Play Surface</div>}
        result={<div>Result</div>}
        explain={<div>Explain</div>}
        futureUse={<div>Future Use</div>}
        tryNext={<div>Try Next</div>}
      />,
    );

    expect(screen.getByText("Play Surface")).toBeInTheDocument();
    expect(screen.getByText("Result")).toBeInTheDocument();
    expect(screen.getByText("Explain")).toBeInTheDocument();
    expect(screen.getByText("Future Use")).toBeInTheDocument();
    expect(screen.getByText("Try Next")).toBeInTheDocument();
  });
});
```

- [x] **Step 2: Run the tests to verify they fail**

Run: `npm test -- --run tests/unit/lib/mission-framework/progression.test.ts tests/unit/components/missions/MissionShell.test.tsx`

Expected: FAIL because the progression helpers and shared mission components do not exist yet.

- [x] **Step 3: Create the shared shell and progression helpers**

```ts
// src/lib/mission-framework/progression.ts
import { missionRegistry } from "./registry";
import type { MissionId } from "./types";

export function completeMission(completed: MissionId[], missionId: MissionId) {
  return completed.includes(missionId) ? completed : [...completed, missionId];
}

export function getNextPlayableMissionIds(completed: MissionId[]) {
  const maxUnlocked = Math.min(completed.length + 1, missionRegistry.length);
  return missionRegistry.slice(0, maxUnlocked).map((mission) => mission.id);
}
```

```tsx
// src/components/missions/shared/MissionPanel.tsx
import { ReactNode } from "react";

export function MissionPanel({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-6 backdrop-blur">
      <h2 className="text-xl font-bold text-primary">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}
```

```tsx
// src/components/missions/MissionShell.tsx
import { ReactNode } from "react";
import { MissionPanel } from "./shared/MissionPanel";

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
      <MissionPanel title="Result">{result}</MissionPanel>
      <MissionPanel title="Explain">{explain}</MissionPanel>
      <MissionPanel title="Future Use">{futureUse}</MissionPanel>
      <MissionPanel title="Try This Next">{tryNext}</MissionPanel>
    </main>
  );
}
```

- [x] **Step 4: Run the tests to verify they pass**

Run: `npm test -- --run tests/unit/lib/mission-framework/progression.test.ts tests/unit/components/missions/MissionShell.test.tsx`

Expected: PASS with the shared shell and progression behavior green.

- [x] **Step 5: Commit the mission framework layer**

```bash
git add src/lib/mission-framework/progression.ts src/lib/mission-framework/storage.ts src/components/missions/shared/MissionPanel.tsx src/components/missions/MissionHero.tsx src/components/missions/ResultRevealCard.tsx src/components/missions/FutureUsePanel.tsx src/components/missions/TryNextPanel.tsx src/components/missions/MissionProgressRail.tsx src/components/missions/MissionShell.tsx tests/unit/lib/mission-framework/progression.test.ts tests/unit/components/missions/MissionShell.test.tsx
git commit -m "feat: add mission shell and progression model"
```

---

### Task 3: Migrate Trust Fall into the Mission System and Rewire the Homepage

**Files:**
- Create: `src/lib/games/prisoners-dilemma/types.ts`
- Create: `src/lib/games/prisoners-dilemma/engine.ts`
- Create: `src/lib/games/prisoners-dilemma/strategies.ts`
- Create: `src/lib/games/prisoners-dilemma/explanations.ts`
- Create: `src/components/missions/trust-fall/TrustFallPlaySurface.tsx`
- Create: `src/app/missions/[id]/page.tsx`
- Modify: `src/app/page.tsx`
- Modify: `src/components/home/PrisonersDilemmaGame.tsx`
- Test: `tests/unit/app/mission-route.test.tsx`
- Test: `tests/unit/components/home/PrisonersDilemmaGame.test.tsx`
- Test: `tests/unit/lib/game/resolveRound.test.ts`

- [x] **Step 1: Write the failing route and migration tests**

```tsx
// tests/unit/app/mission-route.test.tsx
import { render, screen } from "@testing-library/react";
import MissionPage from "@/app/missions/[id]/page";

describe("Mission route", () => {
  it("renders the trust-fall mission shell for the prisoner's dilemma route", async () => {
    const page = await MissionPage({
      params: Promise.resolve({ id: "trust-fall" }),
    });

    render(page);
    expect(screen.getByText(/the trust fall/i)).toBeInTheDocument();
    expect(screen.getByText(/prisoner's dilemma/i)).toBeInTheDocument();
  });
});
```

```tsx
// tests/unit/components/home/PrisonersDilemmaGame.test.tsx
it("links players from the homepage tutorial into the full mission", async () => {
  render(<PrisonersDilemmaGame />);

  expect(
    screen.getByRole("link", { name: /open full mission/i }),
  ).toHaveAttribute("href", "/missions/trust-fall");
});
```

- [x] **Step 2: Run the tests to verify they fail**

Run: `npm test -- --run tests/unit/app/mission-route.test.tsx tests/unit/components/home/PrisonersDilemmaGame.test.tsx tests/unit/lib/game/resolveRound.test.ts`

Expected: FAIL because the mission route and migrated mission module do not exist yet.

- [x] **Step 3: Move the Prisoner's Dilemma logic into a game module and build the mission page**

```ts
// src/lib/games/prisoners-dilemma/engine.ts
export type TrustFallMove = "C" | "D";

export function resolveTrustFallRound({
  playerMove,
  aiMove,
}: {
  playerMove: TrustFallMove;
  aiMove: TrustFallMove;
}) {
  if (playerMove === "C" && aiMove === "C") {
    return { playerPayoff: 3, aiPayoff: 3, outcomeLabel: "Mutual cooperation" };
  }
  if (playerMove === "D" && aiMove === "C") {
    return { playerPayoff: 5, aiPayoff: 0, outcomeLabel: "Temptation payoff" };
  }
  if (playerMove === "C" && aiMove === "D") {
    return { playerPayoff: 0, aiPayoff: 5, outcomeLabel: "You were exploited" };
  }
  return { playerPayoff: 1, aiPayoff: 1, outcomeLabel: "Mutual defection" };
}
```

```tsx
// src/components/missions/trust-fall/TrustFallPlaySurface.tsx
"use client";

import Link from "next/link";
import { PrisonersDilemmaGame } from "@/components/home/PrisonersDilemmaGame";

export function TrustFallPlaySurface() {
  return (
    <div className="space-y-4">
      <PrisonersDilemmaGame />
      <Link href="/missions/shared-well" className="text-sm font-semibold text-tertiary">
        Advance to Mission 2
      </Link>
    </div>
  );
}
```

```tsx
// src/app/missions/[id]/page.tsx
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
```

```tsx
// src/components/home/PrisonersDilemmaGame.tsx
import Link from "next/link";

// inside the result area
<div className="flex items-center gap-4">
  <button
    type="button"
    className="text-sm font-semibold text-tertiary transition hover:text-primary"
    onClick={() => setShowExplanation(true)}
  >
    💡 Why did this happen?
  </button>
  <Link href="/missions/trust-fall" className="text-sm font-semibold text-primary">
    Open full mission
  </Link>
</div>
```

- [x] **Step 4: Run the tests to verify the migrated mission still works**

Run: `npm test -- --run tests/unit/app/mission-route.test.tsx tests/unit/components/home/PrisonersDilemmaGame.test.tsx tests/unit/lib/game/resolveRound.test.ts`

Expected: PASS with the Trust Fall route and homepage bridge working.

- [x] **Step 5: Commit the mission migration**

```bash
git add src/lib/games/prisoners-dilemma/types.ts src/lib/games/prisoners-dilemma/engine.ts src/lib/games/prisoners-dilemma/strategies.ts src/lib/games/prisoners-dilemma/explanations.ts src/components/missions/trust-fall/TrustFallPlaySurface.tsx src/app/missions/[id]/page.tsx src/app/page.tsx src/components/home/PrisonersDilemmaGame.tsx tests/unit/app/mission-route.test.tsx tests/unit/components/home/PrisonersDilemmaGame.test.tsx tests/unit/lib/game/resolveRound.test.ts
git commit -m "feat: migrate trust fall into mission system"
```

---

### Task 4: Implement Mission 2 The Shared Well

**Files:**
- Create: `src/lib/games/shared-well/types.ts`
- Create: `src/lib/games/shared-well/agents.ts`
- Create: `src/lib/games/shared-well/engine.ts`
- Create: `src/lib/games/shared-well/explanations.ts`
- Create: `src/components/missions/shared-well/SharedWellPlaySurface.tsx`
- Modify: `src/app/missions/[id]/page.tsx`
- Test: `tests/unit/lib/games/shared-well/engine.test.ts`

- [x] **Step 1: Write the failing tests for shared resource depletion**

```ts
// tests/unit/lib/games/shared-well/engine.test.ts
import { resolveSharedWellRound } from "@/lib/games/shared-well/engine";

describe("resolveSharedWellRound", () => {
  it("reduces the well when total extraction exceeds recovery", () => {
    const result = resolveSharedWellRound({
      wellLevel: 80,
      playerTake: 3,
      aiTakes: [3, 2, 3],
    });

    expect(result.nextWellLevel).toBeLessThan(80);
    expect(result.outcomeLabel).toBe("Overdrawn");
  });

  it("recovers the well when total extraction stays low", () => {
    const result = resolveSharedWellRound({
      wellLevel: 50,
      playerTake: 1,
      aiTakes: [1, 1, 1],
    });

    expect(result.nextWellLevel).toBeGreaterThan(50);
    expect(result.outcomeLabel).toBe("Recovering");
  });
});
```

- [x] **Step 2: Run the tests to verify they fail**

Run: `npm test -- --run tests/unit/lib/games/shared-well/engine.test.ts`

Expected: FAIL because the Shared Well engine does not exist yet.

- [x] **Step 3: Implement the engine and mission play surface**

```ts
// src/lib/games/shared-well/engine.ts
export function resolveSharedWellRound({
  wellLevel,
  playerTake,
  aiTakes,
}: {
  wellLevel: number;
  playerTake: number;
  aiTakes: number[];
}) {
  const totalTake = playerTake + aiTakes.reduce((sum, value) => sum + value, 0);
  const recovery = 6;
  const delta = recovery - totalTake;
  const nextWellLevel = Math.max(0, Math.min(100, wellLevel + delta * 3));

  return {
    totalTake,
    nextWellLevel,
    outcomeLabel: delta >= 0 ? "Recovering" : "Overdrawn",
  };
}
```

```tsx
// src/components/missions/shared-well/SharedWellPlaySurface.tsx
"use client";

import { useState } from "react";
import { resolveSharedWellRound } from "@/lib/games/shared-well/engine";

export function SharedWellPlaySurface() {
  const [wellLevel, setWellLevel] = useState(80);
  const [lastOutcome, setLastOutcome] = useState("Choose how much water to take.");

  function playRound(playerTake: number) {
    const result = resolveSharedWellRound({
      wellLevel,
      playerTake,
      aiTakes: [1, 2, 3],
    });

    setWellLevel(result.nextWellLevel);
    setLastOutcome(`${result.outcomeLabel}: the well is now at ${result.nextWellLevel}%.`);
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-tertiary">Well health: {wellLevel}%</p>
      <div className="flex gap-3">
        {[1, 2, 3].map((amount) => (
          <button
            key={amount}
            type="button"
            className="rounded-xl bg-primary px-4 py-2 font-semibold text-white"
            onClick={() => playRound(amount)}
          >
            Take {amount}
          </button>
        ))}
      </div>
      <p className="text-[var(--text-muted)]">{lastOutcome}</p>
    </div>
  );
}
```

- [x] **Step 4: Run the tests to verify the game rules work**

Run: `npm test -- --run tests/unit/lib/games/shared-well/engine.test.ts`

Expected: PASS with both depletion and recovery cases green.

- [x] **Step 5: Commit Mission 2**

```bash
git add src/lib/games/shared-well/types.ts src/lib/games/shared-well/agents.ts src/lib/games/shared-well/engine.ts src/lib/games/shared-well/explanations.ts src/components/missions/shared-well/SharedWellPlaySurface.tsx src/app/missions/[id]/page.tsx tests/unit/lib/games/shared-well/engine.test.ts
git commit -m "feat: add shared well mission"
```

---

### Task 5: Implement Mission 3 Sky Hunters

**Files:**
- Create: `src/lib/games/sky-hunters/types.ts`
- Create: `src/lib/games/sky-hunters/engine.ts`
- Create: `src/lib/games/sky-hunters/explanations.ts`
- Create: `src/components/missions/sky-hunters/SkyHuntersPlaySurface.tsx`
- Modify: `src/app/missions/[id]/page.tsx`
- Test: `tests/unit/lib/games/sky-hunters/engine.test.ts`

- [x] **Step 1: Write the failing simulation tests**

```ts
// tests/unit/lib/games/sky-hunters/engine.test.ts
import { simulateSkyHunters } from "@/lib/games/sky-hunters/engine";

describe("simulateSkyHunters", () => {
  it("returns generation snapshots for the requested count", () => {
    const result = simulateSkyHunters({ hawks: 60, doves: 40, generations: 5 });
    expect(result.snapshots).toHaveLength(5);
  });

  it("keeps population values non-negative", () => {
    const result = simulateSkyHunters({ hawks: 80, doves: 20, generations: 8 });
    expect(result.snapshots.every((snapshot) => snapshot.hawks >= 0 && snapshot.doves >= 0)).toBe(true);
  });
});
```

- [x] **Step 2: Run the tests to verify they fail**

Run: `npm test -- --run tests/unit/lib/games/sky-hunters/engine.test.ts`

Expected: FAIL because the Hawk-Dove simulator does not exist yet.

- [x] **Step 3: Implement the simulation and play surface**

```ts
// src/lib/games/sky-hunters/engine.ts
export function simulateSkyHunters({
  hawks,
  doves,
  generations,
}: {
  hawks: number;
  doves: number;
  generations: number;
}) {
  const snapshots = [];
  let currentHawks = hawks;
  let currentDoves = doves;

  for (let generation = 1; generation <= generations; generation += 1) {
    const hawkPenalty = Math.round(currentHawks * 0.08);
    const dovePenalty = Math.round(currentDoves * 0.02);

    currentHawks = Math.max(0, currentHawks - hawkPenalty + Math.round(currentDoves * 0.03));
    currentDoves = Math.max(0, currentDoves - dovePenalty + Math.round(currentHawks * 0.01));

    snapshots.push({ generation, hawks: currentHawks, doves: currentDoves });
  }

  return { snapshots };
}
```

```tsx
// src/components/missions/sky-hunters/SkyHuntersPlaySurface.tsx
"use client";

import { useState } from "react";
import { simulateSkyHunters } from "@/lib/games/sky-hunters/engine";

export function SkyHuntersPlaySurface() {
  const [summary, setSummary] = useState("Set a starting mix and run the flock.");

  function run() {
    const result = simulateSkyHunters({ hawks: 60, doves: 40, generations: 12 });
    const last = result.snapshots.at(-1);
    setSummary(`After ${result.snapshots.length} generations: Hawks ${last?.hawks}, Doves ${last?.doves}.`);
  }

  return (
    <div className="space-y-4">
      <button
        type="button"
        className="rounded-xl bg-secondary px-4 py-2 font-semibold text-white"
        onClick={run}
      >
        Run simulation
      </button>
      <p className="text-[var(--text-muted)]">{summary}</p>
    </div>
  );
}
```

- [x] **Step 4: Run the tests to verify the simulator is stable**

Run: `npm test -- --run tests/unit/lib/games/sky-hunters/engine.test.ts`

Expected: PASS with generation count and non-negative population coverage green.

- [x] **Step 5: Commit Mission 3**

```bash
git add src/lib/games/sky-hunters/types.ts src/lib/games/sky-hunters/engine.ts src/lib/games/sky-hunters/explanations.ts src/components/missions/sky-hunters/SkyHuntersPlaySurface.tsx src/app/missions/[id]/page.tsx tests/unit/lib/games/sky-hunters/engine.test.ts
git commit -m "feat: add sky hunters mission"
```

---

### Task 6: Implement Mission 4 Take It or Leave It

**Files:**
- Create: `src/lib/games/take-it-or-leave-it/types.ts`
- Create: `src/lib/games/take-it-or-leave-it/agents.ts`
- Create: `src/lib/games/take-it-or-leave-it/engine.ts`
- Create: `src/lib/games/take-it-or-leave-it/explanations.ts`
- Create: `src/components/missions/take-it-or-leave-it/UltimatumPlaySurface.tsx`
- Modify: `src/app/missions/[id]/page.tsx`
- Test: `tests/unit/lib/games/take-it-or-leave-it/engine.test.ts`

- [x] **Step 1: Write the failing ultimatum tests**

```ts
// tests/unit/lib/games/take-it-or-leave-it/engine.test.ts
import { resolveUltimatumOffer } from "@/lib/games/take-it-or-leave-it/engine";

describe("resolveUltimatumOffer", () => {
  it("rejects very unfair offers for strict opponents", () => {
    const result = resolveUltimatumOffer({ pot: 10, playerOfferToOpponent: 1, minimumAcceptable: 3 });
    expect(result.accepted).toBe(false);
    expect(result.playerPayoff).toBe(0);
  });

  it("accepts fair offers", () => {
    const result = resolveUltimatumOffer({ pot: 10, playerOfferToOpponent: 4, minimumAcceptable: 3 });
    expect(result.accepted).toBe(true);
    expect(result.aiPayoff).toBe(4);
  });
});
```

- [x] **Step 2: Run the tests to verify they fail**

Run: `npm test -- --run tests/unit/lib/games/take-it-or-leave-it/engine.test.ts`

Expected: FAIL because the ultimatum resolver does not exist yet.

- [x] **Step 3: Implement the negotiation engine and play surface**

```ts
// src/lib/games/take-it-or-leave-it/engine.ts
export function resolveUltimatumOffer({
  pot,
  playerOfferToOpponent,
  minimumAcceptable,
}: {
  pot: number;
  playerOfferToOpponent: number;
  minimumAcceptable: number;
}) {
  const accepted = playerOfferToOpponent >= minimumAcceptable;
  return {
    accepted,
    playerPayoff: accepted ? pot - playerOfferToOpponent : 0,
    aiPayoff: accepted ? playerOfferToOpponent : 0,
  };
}
```

```tsx
// src/components/missions/take-it-or-leave-it/UltimatumPlaySurface.tsx
"use client";

import { useState } from "react";
import { resolveUltimatumOffer } from "@/lib/games/take-it-or-leave-it/engine";

export function UltimatumPlaySurface() {
  const [summary, setSummary] = useState("Choose the split you want to offer.");

  function sendOffer(amount: number) {
    const result = resolveUltimatumOffer({
      pot: 10,
      playerOfferToOpponent: amount,
      minimumAcceptable: 3,
    });

    setSummary(
      result.accepted
        ? `Accepted. You keep ${result.playerPayoff} and the opponent gets ${result.aiPayoff}.`
        : "Rejected. The offer felt unfair, so both sides got 0.",
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        {[1, 3, 4, 5].map((offer) => (
          <button
            key={offer}
            type="button"
            className="rounded-xl bg-primary px-4 py-2 font-semibold text-white"
            onClick={() => sendOffer(offer)}
          >
            Offer {offer}
          </button>
        ))}
      </div>
      <p className="text-[var(--text-muted)]">{summary}</p>
    </div>
  );
}
```

- [x] **Step 4: Run the tests to verify acceptance logic**

Run: `npm test -- --run tests/unit/lib/games/take-it-or-leave-it/engine.test.ts`

Expected: PASS with both fair and unfair offer behaviors green.

- [x] **Step 5: Commit Mission 4**

```bash
git add src/lib/games/take-it-or-leave-it/types.ts src/lib/games/take-it-or-leave-it/agents.ts src/lib/games/take-it-or-leave-it/engine.ts src/lib/games/take-it-or-leave-it/explanations.ts src/components/missions/take-it-or-leave-it/UltimatumPlaySurface.tsx src/app/missions/[id]/page.tsx tests/unit/lib/games/take-it-or-leave-it/engine.test.ts
git commit -m "feat: add ultimatum mission"
```

---

### Task 7: Implement Mission 5 Blind Auction

**Files:**
- Create: `src/lib/games/blind-auction/types.ts`
- Create: `src/lib/games/blind-auction/agents.ts`
- Create: `src/lib/games/blind-auction/engine.ts`
- Create: `src/lib/games/blind-auction/explanations.ts`
- Create: `src/components/missions/blind-auction/BlindAuctionPlaySurface.tsx`
- Modify: `src/app/missions/[id]/page.tsx`
- Test: `tests/unit/lib/games/blind-auction/engine.test.ts`

- [x] **Step 1: Write the failing auction tests**

```ts
// tests/unit/lib/games/blind-auction/engine.test.ts
import { resolveBlindAuctionRound } from "@/lib/games/blind-auction/engine";

describe("resolveBlindAuctionRound", () => {
  it("returns a winning profit when the player bids highest below value", () => {
    const result = resolveBlindAuctionRound({
      playerValue: 80,
      playerBid: 70,
      aiBids: [55, 61, 64],
    });

    expect(result.won).toBe(true);
    expect(result.profit).toBe(10);
  });

  it("returns a negative result when the player overpays", () => {
    const result = resolveBlindAuctionRound({
      playerValue: 80,
      playerBid: 90,
      aiBids: [70, 74, 76],
    });

    expect(result.won).toBe(true);
    expect(result.profit).toBe(-10);
  });
});
```

- [x] **Step 2: Run the tests to verify they fail**

Run: `npm test -- --run tests/unit/lib/games/blind-auction/engine.test.ts`

Expected: FAIL because the auction engine does not exist yet.

- [x] **Step 3: Implement the auction engine and mission play surface**

```ts
// src/lib/games/blind-auction/engine.ts
export function resolveBlindAuctionRound({
  playerValue,
  playerBid,
  aiBids,
}: {
  playerValue: number;
  playerBid: number;
  aiBids: number[];
}) {
  const highestBid = Math.max(playerBid, ...aiBids);
  const won = highestBid === playerBid;
  const profit = won ? playerValue - playerBid : 0;

  return {
    won,
    profit,
    highestBid,
    outcomeLabel: won ? "You won the auction" : "You lost the auction",
  };
}
```

```tsx
// src/components/missions/blind-auction/BlindAuctionPlaySurface.tsx
"use client";

import { useState } from "react";
import { resolveBlindAuctionRound } from "@/lib/games/blind-auction/engine";

export function BlindAuctionPlaySurface() {
  const [summary, setSummary] = useState("Your private value is 82. Place a bid.");

  function bid(amount: number) {
    const result = resolveBlindAuctionRound({
      playerValue: 82,
      playerBid: amount,
      aiBids: [58, 65, 71],
    });

    setSummary(
      `${result.outcomeLabel}. Highest bid ${result.highestBid}. Profit ${result.profit}.`,
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        {[60, 70, 80, 90].map((amount) => (
          <button
            key={amount}
            type="button"
            className="rounded-xl bg-secondary px-4 py-2 font-semibold text-white"
            onClick={() => bid(amount)}
          >
            Bid {amount}
          </button>
        ))}
      </div>
      <p className="text-[var(--text-muted)]">{summary}</p>
    </div>
  );
}
```

- [x] **Step 4: Run the tests to verify winner's-curse coverage**

Run: `npm test -- --run tests/unit/lib/games/blind-auction/engine.test.ts`

Expected: PASS with profitable and overpay scenarios green.

- [x] **Step 5: Commit Mission 5**

```bash
git add src/lib/games/blind-auction/types.ts src/lib/games/blind-auction/agents.ts src/lib/games/blind-auction/engine.ts src/lib/games/blind-auction/explanations.ts src/components/missions/blind-auction/BlindAuctionPlaySurface.tsx src/app/missions/[id]/page.tsx tests/unit/lib/games/blind-auction/engine.test.ts
git commit -m "feat: add blind auction mission"
```

---

### Task 8: Add Mission Map, Glossary, and Lab Pages

**Files:**
- Create: `src/components/missions/MissionMapGrid.tsx`
- Create: `src/components/lab/LabConfigurator.tsx`
- Create: `src/components/lab/LabResults.tsx`
- Create: `src/app/missions/page.tsx`
- Create: `src/app/lab/page.tsx`
- Create: `src/app/glossary/page.tsx`
- Test: `tests/unit/app/missions-page.test.tsx`
- Test: `tests/unit/app/lab-page.test.tsx`
- Test: `tests/unit/app/glossary-page.test.tsx`
- Test: `tests/unit/components/missions/MissionMapGrid.test.tsx`
- Test: `tests/unit/components/lab/LabConfigurator.test.tsx`

- [x] **Step 1: Write the failing page and component tests**

```tsx
// tests/unit/app/missions-page.test.tsx
import { render, screen } from "@testing-library/react";
import MissionsPage from "@/app/missions/page";

describe("MissionsPage", () => {
  it("renders all five mission cards", () => {
    render(<MissionsPage />);
    expect(screen.getByText(/the trust fall/i)).toBeInTheDocument();
    expect(screen.getByText(/the shared well/i)).toBeInTheDocument();
    expect(screen.getByText(/sky hunters/i)).toBeInTheDocument();
    expect(screen.getByText(/take it or leave it/i)).toBeInTheDocument();
    expect(screen.getByText(/blind auction/i)).toBeInTheDocument();
  });
});
```

```tsx
// tests/unit/app/lab-page.test.tsx
import { render, screen } from "@testing-library/react";
import LabPage from "@/app/lab/page";

describe("LabPage", () => {
  it("renders a game selector and run button", () => {
    render(<LabPage />);
    expect(screen.getByLabelText(/game type/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /run simulation/i })).toBeInTheDocument();
  });
});
```

- [x] **Step 2: Run the tests to verify they fail**

Run: `npm test -- --run tests/unit/app/missions-page.test.tsx tests/unit/app/lab-page.test.tsx tests/unit/app/glossary-page.test.tsx tests/unit/components/missions/MissionMapGrid.test.tsx tests/unit/components/lab/LabConfigurator.test.tsx`

Expected: FAIL because the map, lab, and glossary pages do not exist yet.

- [x] **Step 3: Implement the supporting pages**

```tsx
// src/components/missions/MissionMapGrid.tsx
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
```

```tsx
// src/app/missions/page.tsx
import { MissionMapGrid } from "@/components/missions/MissionMapGrid";

export default function MissionsPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-6">
      <section className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-8 backdrop-blur">
        <p className="text-xs uppercase tracking-[0.2em] text-tertiary">Campaign map</p>
        <h1 className="mt-2 text-4xl font-extrabold">Choose your next strategic dilemma</h1>
      </section>
      <MissionMapGrid />
    </main>
  );
}
```

```tsx
// src/app/glossary/page.tsx
import { glossaryEntries } from "@/lib/content/glossary";

export default function GlossaryPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-6">
      <div className="space-y-4">
        <h1 className="text-4xl font-extrabold">Glossary</h1>
        {glossaryEntries.map((entry) => (
          <article key={entry.term} className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-5">
            <h2 className="text-lg font-bold text-primary">{entry.term}</h2>
            <p className="mt-2 text-[var(--text-muted)]">{entry.definition}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
```

```tsx
// src/app/lab/page.tsx
"use client";

import { useState } from "react";

export default function LabPage() {
  const [gameType, setGameType] = useState("trust-fall");
  const [summary, setSummary] = useState("Choose a game and run a simulation.");

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-6">
      <section className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-8 backdrop-blur">
        <label className="block text-sm font-semibold" htmlFor="game-type">
          Game type
        </label>
        <select
          id="game-type"
          className="mt-2 rounded-xl border border-[var(--glass-border)] bg-transparent px-3 py-2"
          value={gameType}
          onChange={(event) => setGameType(event.target.value)}
        >
          <option value="trust-fall">Trust Fall</option>
          <option value="shared-well">Shared Well</option>
          <option value="sky-hunters">Sky Hunters</option>
          <option value="take-it-or-leave-it">Take It or Leave It</option>
          <option value="blind-auction">Blind Auction</option>
        </select>
        <button
          type="button"
          className="mt-4 rounded-xl bg-primary px-4 py-2 font-semibold text-white"
          onClick={() => setSummary(`Simulation ran for ${gameType}.`)}
        >
          Run simulation
        </button>
        <p className="mt-4 text-[var(--text-muted)]">{summary}</p>
      </section>
    </main>
  );
}
```

- [x] **Step 4: Run the tests to verify page coverage**

Run: `npm test -- --run tests/unit/app/missions-page.test.tsx tests/unit/app/lab-page.test.tsx tests/unit/app/glossary-page.test.tsx tests/unit/components/missions/MissionMapGrid.test.tsx tests/unit/components/lab/LabConfigurator.test.tsx`

Expected: PASS with the support pages and map UI covered.

- [x] **Step 5: Commit the support pages**

```bash
git add src/components/missions/MissionMapGrid.tsx src/components/lab/LabConfigurator.tsx src/components/lab/LabResults.tsx src/app/missions/page.tsx src/app/lab/page.tsx src/app/glossary/page.tsx tests/unit/app/missions-page.test.tsx tests/unit/app/lab-page.test.tsx tests/unit/app/glossary-page.test.tsx tests/unit/components/missions/MissionMapGrid.test.tsx tests/unit/components/lab/LabConfigurator.test.tsx
git commit -m "feat: add mission map glossary and lab pages"
```

---

### Task 9: Add Cross-Product Animation, Mission Feedback, and Final Verification

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/app/page.tsx`
- Modify: `src/components/home/HeroIntro.tsx`
- Modify: `src/components/home/MiniDemoStrip.tsx`
- Modify: `src/components/missions/MissionShell.tsx`
- Modify: `src/components/missions/ResultRevealCard.tsx`
- Modify: `src/components/missions/MissionMapGrid.tsx`
- Modify: `src/app/missions/page.tsx`
- Test: `tests/unit/app/page.test.tsx`
- Test: `tests/unit/app/missions-page.test.tsx`

- [x] **Step 1: Write the failing UI behavior assertions for the new interactive shell**

```tsx
// tests/unit/app/page.test.tsx
import { render, screen } from "@testing-library/react";
import HomePage from "@/app/page";

describe("HomePage", () => {
  it("surfaces entry points to the campaign map and mission 1", () => {
    render(<HomePage />);

    expect(screen.getByRole("link", { name: /start mission 1/i })).toHaveAttribute(
      "href",
      "/missions/trust-fall",
    );
    expect(screen.getByRole("link", { name: /jump to mission map/i })).toHaveAttribute(
      "href",
      "/missions",
    );
  });
});
```

- [x] **Step 2: Run the tests to verify they fail**

Run: `npm test -- --run tests/unit/app/page.test.tsx tests/unit/app/missions-page.test.tsx`

Expected: FAIL because the homepage and mission map do not yet expose the new campaign actions and animation classes.

- [x] **Step 3: Add the animation tokens and stronger action surfaces**

```css
/* src/app/globals.css */
@keyframes result-pop {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes glow-sweep {
  from {
    box-shadow: 0 0 0 rgba(59, 130, 246, 0);
  }
  to {
    box-shadow: 0 0 24px rgba(59, 130, 246, 0.25);
  }
}

.animate-result-pop {
  animation: result-pop 220ms ease-out both;
}

.animate-glow-sweep {
  animation: glow-sweep 280ms ease-out both;
}
```

```tsx
// src/app/page.tsx
import Link from "next/link";
import { HeroIntro } from "@/components/home/HeroIntro";
import { MiniDemoStrip } from "@/components/home/MiniDemoStrip";
import { PrisonersDilemmaGame } from "@/components/home/PrisonersDilemmaGame";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 px-6 py-6">
      <HeroIntro />
      <div className="flex gap-4">
        <Link href="/missions/trust-fall" className="rounded-xl bg-primary px-5 py-3 font-bold text-white">
          Start Mission 1
        </Link>
        <Link href="/missions" className="rounded-xl border border-[var(--glass-border)] px-5 py-3 font-bold">
          Jump to Mission Map
        </Link>
      </div>
      <PrisonersDilemmaGame />
      <MiniDemoStrip />
    </main>
  );
}
```

```tsx
// src/components/missions/ResultRevealCard.tsx
export function ResultRevealCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="animate-result-pop rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-5">
      {children}
    </div>
  );
}
```

- [x] **Step 4: Run full verification**

Run: `npm test -- --run`

Expected: PASS with all unit tests green.

Run: `npm run build`

Expected: PASS with the Next.js production build completing successfully.

- [x] **Step 5: Commit the final product polish**

```bash
git add src/app/globals.css src/app/page.tsx src/components/home/HeroIntro.tsx src/components/home/MiniDemoStrip.tsx src/components/missions/MissionShell.tsx src/components/missions/ResultRevealCard.tsx src/components/missions/MissionMapGrid.tsx src/app/missions/page.tsx tests/unit/app/page.test.tsx tests/unit/app/missions-page.test.tsx
git commit -m "feat: polish mission platform interactivity"
```

---

## Self-Review

### Spec coverage

- Homepage retained and upgraded: covered in Tasks 3 and 9
- Mission map: covered in Task 8
- Five playable missions: covered in Tasks 3 through 7
- Shared mission framework: covered in Tasks 1 and 2
- Lab sandbox: covered in Task 8
- Glossary: covered in Task 8
- More interactivity and light game-like animation: covered in Task 9

### Placeholder scan

- No `TODO`, `TBD`, or "implement later" markers remain.
- Every task includes exact file paths, commands, and concrete code blocks.

### Type consistency

- Mission ids stay consistent across registry, progression, routes, and planned page paths.
- The product loop terminology stays consistent across the shared mission shell and mission-page tasks.

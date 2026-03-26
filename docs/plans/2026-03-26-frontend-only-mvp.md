# Frontend-Only MVP Implementation Plan

> Historical note: this plan has already been executed. Treat it as implementation history for the shipped homepage MVP, not as an open task list.

> **For Antigravity:** REQUIRED WORKFLOW: Use `.agent/workflows/execute-plan.md` to execute this plan in single-flow mode.

**Goal:** Build a polished homepage-first GameTheoryLab MVP with an instant-play Prisoner's Dilemma tutorial, replayable AI personalities, round explanations, and isolated mini-demos for future concepts.

**Architecture:** Create a small Next.js App Router application in the repo root, keep the homepage split into focused UI sections, and isolate the game engine from React presentation code. Use a compact round-result shape that drives both results and explanations so the homepage stays readable and replay behavior stays predictable.

**Tech Stack:** Next.js App Router, React, TypeScript, Tailwind CSS, Vitest, React Testing Library, jsdom

**Skill notes:** Use `@test-driven-development` during implementation and `@verification-before-completion` before claiming the feature is done.

---

## Planned File Structure

**Create**

- `package.json`
- `tsconfig.json`
- `next.config.ts`
- `postcss.config.js`
- `tailwind.config.ts`
- `vitest.config.ts`
- `vitest.setup.ts`
- `next-env.d.ts`
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/globals.css`
- `src/components/home/HeroIntro.tsx`
- `src/components/home/IntroAccordion.tsx`
- `src/components/home/PrisonersDilemmaGame.tsx`
- `src/components/home/RoundControls.tsx`
- `src/components/home/RoundResultCard.tsx`
- `src/components/home/ReplayPanel.tsx`
- `src/components/home/ExplanationPanel.tsx`
- `src/components/home/MiniDemoStrip.tsx`
- `src/lib/game/types.ts`
- `src/lib/game/payoffMatrix.ts`
- `src/lib/game/strategies.ts`
- `src/lib/game/resolveRound.ts`
- `src/lib/game/createRoundExplanation.ts`
- `tests/unit/app/page.test.tsx`
- `tests/unit/lib/game/resolveRound.test.ts`
- `tests/unit/lib/game/createRoundExplanation.test.ts`
- `tests/unit/components/home/PrisonersDilemmaGame.test.tsx`
- `tests/unit/components/home/MiniDemoStrip.test.tsx`

**Modify**

- `docs/plans/task.md`

The docs in the repo remain untouched during implementation unless the finished feature requires a small README-style follow-up.

### Task 1: Bootstrap the Next.js app shell and test harness

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `postcss.config.js`
- Create: `tailwind.config.ts`
- Create: `vitest.config.ts`
- Create: `vitest.setup.ts`
- Create: `next-env.d.ts`
- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`
- Create: `src/app/globals.css`
- Test: `tests/unit/app/page.test.tsx`

**Step 1: Write the failing test**

```tsx
import { render, screen } from "@testing-library/react";
import HomePage from "@/app/page";

describe("HomePage", () => {
  it("renders the MVP headline and play CTA", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", { name: /play the prisoner's dilemma/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /start interrogation/i }),
    ).toBeInTheDocument();
  });
});
```

**Step 2: Run test to verify it fails**

Run: `npm test -- --run tests/unit/app/page.test.tsx`
Expected: FAIL because the project files and test tooling do not exist yet.

**Step 3: Create the app and test configuration**

```json
{
  "name": "game-theory-lab",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "vitest"
  },
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.1.0",
    "@testing-library/user-event": "^14.5.2",
    "@types/node": "^22.10.1",
    "@types/react": "^19.0.2",
    "@types/react-dom": "^19.0.2",
    "@vitejs/plugin-react": "^4.3.4",
    "autoprefixer": "^10.4.20",
    "jsdom": "^25.0.1",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.17",
    "typescript": "^5.7.2",
    "vitest": "^2.1.8"
  }
}
```

```ts
// vitest.config.ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

```ts
// vitest.setup.ts
import "@testing-library/jest-dom/vitest";
```

```tsx
// src/app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "GameTheoryLab",
  description: "Learn game theory by playing it.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

```tsx
// src/app/page.tsx
export default function HomePage() {
  return (
    <main>
      <h1>Play the Prisoner&apos;s Dilemma</h1>
      <button type="button">Start interrogation</button>
    </main>
  );
}
```

**Step 4: Install dependencies**

Run: `npm install`
Expected: packages install successfully and `package-lock.json` is created.

**Step 5: Run test to verify it passes**

Run: `npm test -- --run tests/unit/app/page.test.tsx`
Expected: PASS with `1 passed`.

**Step 6: Commit**

```bash
git add package.json package-lock.json tsconfig.json next.config.ts postcss.config.js tailwind.config.ts vitest.config.ts vitest.setup.ts next-env.d.ts src/app/layout.tsx src/app/page.tsx src/app/globals.css tests/unit/app/page.test.tsx
git commit -m "feat: bootstrap homepage app shell"
```

### Task 2: Implement the Prisoner's Dilemma engine and AI strategies

**Files:**
- Create: `src/lib/game/types.ts`
- Create: `src/lib/game/payoffMatrix.ts`
- Create: `src/lib/game/strategies.ts`
- Create: `src/lib/game/resolveRound.ts`
- Test: `tests/unit/lib/game/resolveRound.test.ts`

**Step 1: Write the failing tests**

```ts
import { describe, expect, it } from "vitest";
import { resolveRound } from "@/lib/game/resolveRound";
import { createStrategyMap } from "@/lib/game/strategies";

describe("resolveRound", () => {
  it("rewards mutual cooperation more than mutual defection", () => {
    const result = resolveRound({
      playerMove: "C",
      opponentMove: "C",
      opponentKey: "always-cooperate",
      previousPlayerMove: null,
    });

    expect(result.playerPayoff).toBe(3);
    expect(result.aiPayoff).toBe(3);
    expect(result.outcomeLabel).toBe("Mutual cooperation");
  });

  it("returns the classic temptation payoff for defecting against cooperation", () => {
    const result = resolveRound({
      playerMove: "D",
      opponentMove: "C",
      opponentKey: "always-cooperate",
      previousPlayerMove: null,
    });

    expect(result.playerPayoff).toBe(5);
    expect(result.aiPayoff).toBe(0);
    expect(result.strategyTags).toContain("temptation");
  });
});

describe("createStrategyMap", () => {
  it("has tit-for-tat mirror the previous player move after round one", () => {
    const strategies = createStrategyMap();

    expect(strategies["tit-for-tat"].decide({ previousPlayerMove: null })).toBe("C");
    expect(strategies["tit-for-tat"].decide({ previousPlayerMove: "D" })).toBe("D");
  });
});
```

**Step 2: Run test to verify it fails**

Run: `npm test -- --run tests/unit/lib/game/resolveRound.test.ts`
Expected: FAIL with module-not-found errors for the game engine files.

**Step 3: Write the minimal engine and strategy modules**

```ts
// src/lib/game/types.ts
export type Move = "C" | "D";
export type StrategyKey =
  | "always-cooperate"
  | "always-defect"
  | "tit-for-tat"
  | "random";

export type RoundResult = {
  playerMove: Move;
  aiMove: Move;
  playerPayoff: number;
  aiPayoff: number;
  outcomeLabel: string;
  resultSummary: string;
  strategyTags: string[];
  opponentKey: StrategyKey;
};

export type StrategyContext = {
  previousPlayerMove: Move | null;
};
```

```ts
// src/lib/game/payoffMatrix.ts
import type { Move } from "./types";

const payoffTable: Record<Move, Record<Move, [number, number]>> = {
  C: {
    C: [3, 3],
    D: [0, 5],
  },
  D: {
    C: [5, 0],
    D: [1, 1],
  },
};

export function getPayoff(playerMove: Move, opponentMove: Move) {
  return payoffTable[playerMove][opponentMove];
}
```

```ts
// src/lib/game/strategies.ts
import type { Move, StrategyContext, StrategyKey } from "./types";

type Strategy = {
  label: string;
  description: string;
  decide: (context: StrategyContext) => Move;
};

export function createStrategyMap(): Record<StrategyKey, Strategy> {
  return {
    "always-cooperate": {
      label: "Always Cooperate",
      description: "Trusts you every round.",
      decide: () => "C",
    },
    "always-defect": {
      label: "Always Defect",
      description: "Chooses self-protection every time.",
      decide: () => "D",
    },
    "tit-for-tat": {
      label: "Tit for Tat",
      description: "Starts kind, then mirrors you.",
      decide: ({ previousPlayerMove }) => previousPlayerMove ?? "C",
    },
    random: {
      label: "Random",
      description: "Keeps you guessing.",
      decide: () => (Math.random() >= 0.5 ? "C" : "D"),
    },
  };
}
```

```ts
// src/lib/game/resolveRound.ts
import { getPayoff } from "./payoffMatrix";
import type { Move, RoundResult, StrategyKey } from "./types";

export function resolveRound({
  playerMove,
  opponentMove,
  opponentKey,
}: {
  playerMove: Move;
  opponentMove: Move;
  opponentKey: StrategyKey;
  previousPlayerMove: Move | null;
}): RoundResult {
  const [playerPayoff, aiPayoff] = getPayoff(playerMove, opponentMove);

  if (playerMove === "C" && opponentMove === "C") {
    return {
      playerMove,
      aiMove: opponentMove,
      playerPayoff,
      aiPayoff,
      opponentKey,
      outcomeLabel: "Mutual cooperation",
      resultSummary: "You both stayed quiet and earned a solid outcome.",
      strategyTags: ["trust", "stability"],
    };
  }

  if (playerMove === "D" && opponentMove === "C") {
    return {
      playerMove,
      aiMove: opponentMove,
      playerPayoff,
      aiPayoff,
      opponentKey,
      outcomeLabel: "You betrayed a trusting partner",
      resultSummary: "You gained the highest short-term reward this round.",
      strategyTags: ["temptation", "betrayal"],
    };
  }

  if (playerMove === "C" && opponentMove === "D") {
    return {
      playerMove,
      aiMove: opponentMove,
      playerPayoff,
      aiPayoff,
      opponentKey,
      outcomeLabel: "You were betrayed",
      resultSummary: "Trust was punished because the opponent defected.",
      strategyTags: ["risk", "betrayal"],
    };
  }

  return {
    playerMove,
    aiMove: opponentMove,
    playerPayoff,
    aiPayoff,
    opponentKey,
    outcomeLabel: "Mutual defection",
    resultSummary: "You both protected yourselves and both did poorly.",
    strategyTags: ["defense", "stalemate"],
  };
}
```

**Step 4: Run test to verify it passes**

Run: `npm test -- --run tests/unit/lib/game/resolveRound.test.ts`
Expected: PASS with all engine and strategy tests green.

**Step 5: Commit**

```bash
git add src/lib/game/types.ts src/lib/game/payoffMatrix.ts src/lib/game/strategies.ts src/lib/game/resolveRound.ts tests/unit/lib/game/resolveRound.test.ts
git commit -m "feat: add prisoners dilemma game engine"
```

### Task 3: Build the homepage hero, accordion, and page composition shell

**Files:**
- Create: `src/components/home/HeroIntro.tsx`
- Create: `src/components/home/IntroAccordion.tsx`
- Modify: `src/app/page.tsx`
- Test: `tests/unit/app/page.test.tsx`

**Step 1: Expand the failing page test**

```tsx
import { render, screen } from "@testing-library/react";
import HomePage from "@/app/page";

describe("HomePage", () => {
  it("renders the hero heading, accordion copy, and mini-demo section label", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", { name: /play the prisoner's dilemma/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /what is this\?/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /coming next in the lab/i }),
    ).toBeInTheDocument();
  });
});
```

**Step 2: Run test to verify it fails**

Run: `npm test -- --run tests/unit/app/page.test.tsx`
Expected: FAIL because the hero shell only renders the initial placeholder.

**Step 3: Add the hero and accordion components**

```tsx
// src/components/home/IntroAccordion.tsx
"use client";

import { useState } from "react";

export function IntroAccordion() {
  const [open, setOpen] = useState(false);

  return (
    <section>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        What is this?
      </button>
      {open ? (
        <p>
          This is a play-first introduction to game theory. Make a choice,
          see the outcome, then unpack the strategy behind it.
        </p>
      ) : null}
    </section>
  );
}
```

```tsx
// src/components/home/HeroIntro.tsx
import { IntroAccordion } from "./IntroAccordion";

export function HeroIntro() {
  return (
    <section>
      <p>Interrogation room simulation</p>
      <h1>Play the Prisoner&apos;s Dilemma</h1>
      <p>
        You and another suspect are questioned separately. Do you cooperate or
        defect?
      </p>
      <button type="button">Start interrogation</button>
      <IntroAccordion />
    </section>
  );
}
```

```tsx
// src/app/page.tsx
import { HeroIntro } from "@/components/home/HeroIntro";

export default function HomePage() {
  return (
    <main>
      <HeroIntro />
      <section>
        <h2>Coming next in the lab</h2>
      </section>
    </main>
  );
}
```

**Step 4: Run test to verify it passes**

Run: `npm test -- --run tests/unit/app/page.test.tsx`
Expected: PASS with the expanded homepage shell test green.

**Step 5: Commit**

```bash
git add src/components/home/HeroIntro.tsx src/components/home/IntroAccordion.tsx src/app/page.tsx tests/unit/app/page.test.tsx
git commit -m "feat: add homepage hero shell"
```

### Task 4: Build the interactive round flow and result card

**Files:**
- Create: `src/components/home/RoundControls.tsx`
- Create: `src/components/home/RoundResultCard.tsx`
- Create: `src/components/home/PrisonersDilemmaGame.tsx`
- Modify: `src/app/page.tsx`
- Test: `tests/unit/components/home/PrisonersDilemmaGame.test.tsx`

**Step 1: Write the failing interaction test**

```tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PrisonersDilemmaGame } from "@/components/home/PrisonersDilemmaGame";

describe("PrisonersDilemmaGame", () => {
  it("plays a round and shows the result summary", async () => {
    const user = userEvent.setup();

    render(<PrisonersDilemmaGame />);

    await user.click(screen.getByRole("button", { name: /cooperate/i }));

    expect(
      screen.getByText(/you both stayed quiet and earned a solid outcome/i),
    ).toBeInTheDocument();
  });
});
```

**Step 2: Run test to verify it fails**

Run: `npm test -- --run tests/unit/components/home/PrisonersDilemmaGame.test.tsx`
Expected: FAIL because the game component and controls do not exist yet.

**Step 3: Add the round controls and result flow**

```tsx
// src/components/home/RoundControls.tsx
import type { Move } from "@/lib/game/types";

export function RoundControls({
  disabled,
  onChoose,
}: {
  disabled?: boolean;
  onChoose: (move: Move) => void;
}) {
  return (
    <div>
      <button type="button" disabled={disabled} onClick={() => onChoose("C")}>
        Cooperate
      </button>
      <button type="button" disabled={disabled} onClick={() => onChoose("D")}>
        Defect
      </button>
    </div>
  );
}
```

```tsx
// src/components/home/RoundResultCard.tsx
import type { RoundResult } from "@/lib/game/types";

export function RoundResultCard({ result }: { result: RoundResult }) {
  return (
    <section aria-live="polite">
      <h3>{result.outcomeLabel}</h3>
      <p>{result.resultSummary}</p>
      <p>
        You: {result.playerMove} ({result.playerPayoff}) | Opponent: {result.aiMove} (
        {result.aiPayoff})
      </p>
    </section>
  );
}
```

```tsx
// src/components/home/PrisonersDilemmaGame.tsx
"use client";

import { useMemo, useState } from "react";
import { resolveRound } from "@/lib/game/resolveRound";
import { createStrategyMap } from "@/lib/game/strategies";
import type { Move, RoundResult, StrategyKey } from "@/lib/game/types";
import { RoundControls } from "./RoundControls";
import { RoundResultCard } from "./RoundResultCard";

export function PrisonersDilemmaGame() {
  const strategies = useMemo(() => createStrategyMap(), []);
  const [selectedStrategy] = useState<StrategyKey>("always-cooperate");
  const [previousPlayerMove, setPreviousPlayerMove] = useState<Move | null>(null);
  const [result, setResult] = useState<RoundResult | null>(null);

  function handleChoose(playerMove: Move) {
    const opponentMove = strategies[selectedStrategy].decide({ previousPlayerMove });
    const nextResult = resolveRound({
      playerMove,
      opponentMove,
      opponentKey: selectedStrategy,
      previousPlayerMove,
    });

    setPreviousPlayerMove(playerMove);
    setResult(nextResult);
  }

  return (
    <section>
      <RoundControls onChoose={handleChoose} />
      {result ? <RoundResultCard result={result} /> : null}
    </section>
  );
}
```

```tsx
// src/app/page.tsx
import { HeroIntro } from "@/components/home/HeroIntro";
import { PrisonersDilemmaGame } from "@/components/home/PrisonersDilemmaGame";

export default function HomePage() {
  return (
    <main>
      <HeroIntro />
      <PrisonersDilemmaGame />
      <section>
        <h2>Coming next in the lab</h2>
      </section>
    </main>
  );
}
```

**Step 4: Run test to verify it passes**

Run: `npm test -- --run tests/unit/components/home/PrisonersDilemmaGame.test.tsx`
Expected: PASS with the first playable round test green.

**Step 5: Commit**

```bash
git add src/components/home/RoundControls.tsx src/components/home/RoundResultCard.tsx src/components/home/PrisonersDilemmaGame.tsx src/app/page.tsx tests/unit/components/home/PrisonersDilemmaGame.test.tsx
git commit -m "feat: add playable interrogation round"
```

### Task 5: Add replay behavior, AI personality switching, and explanations

**Files:**
- Create: `src/components/home/ReplayPanel.tsx`
- Create: `src/components/home/ExplanationPanel.tsx`
- Create: `src/lib/game/createRoundExplanation.ts`
- Modify: `src/components/home/PrisonersDilemmaGame.tsx`
- Modify: `tests/unit/components/home/PrisonersDilemmaGame.test.tsx`
- Test: `tests/unit/lib/game/createRoundExplanation.test.ts`

**Step 1: Write the failing tests**

```ts
import { describe, expect, it } from "vitest";
import { createRoundExplanation } from "@/lib/game/createRoundExplanation";

describe("createRoundExplanation", () => {
  it("explains the short-term temptation of defecting against cooperation", () => {
    const explanation = createRoundExplanation({
      playerMove: "D",
      aiMove: "C",
      playerPayoff: 5,
      aiPayoff: 0,
      outcomeLabel: "You betrayed a trusting partner",
      resultSummary: "You gained the highest short-term reward this round.",
      strategyTags: ["temptation", "betrayal"],
      opponentKey: "always-cooperate",
    });

    expect(explanation.whyItHappened).toMatch(/highest short-term reward/i);
    expect(explanation.pattern).toMatch(/trust becomes fragile/i);
  });
});
```

```tsx
it("lets the user switch personalities, replay, and open explanations", async () => {
  const user = userEvent.setup();

  render(<PrisonersDilemmaGame />);

  await user.selectOptions(screen.getByLabelText(/choose opponent/i), "always-defect");
  await user.click(screen.getByRole("button", { name: /cooperate/i }));
  await user.click(screen.getByRole("button", { name: /why did this happen\?/i }));

  expect(screen.getByText(/the opponent protected itself/i)).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: /play again/i }));
  expect(screen.queryByText(/the opponent protected itself/i)).not.toBeInTheDocument();
});
```

**Step 2: Run test to verify it fails**

Run: `npm test -- --run tests/unit/lib/game/createRoundExplanation.test.ts tests/unit/components/home/PrisonersDilemmaGame.test.tsx`
Expected: FAIL because explanation and replay features do not exist yet.

**Step 3: Add explanation generation and replay UI**

```ts
// src/lib/game/createRoundExplanation.ts
import type { RoundResult } from "./types";

export function createRoundExplanation(result: RoundResult) {
  const whyItHappened =
    result.playerMove === "D" && result.aiMove === "C"
      ? "Defecting against cooperation gives you the highest short-term reward in the classic payoff table."
      : result.playerMove === "C" && result.aiMove === "D"
        ? "Cooperating was generous, but it was punished because the opponent chose self-protection."
        : result.playerMove === "C" && result.aiMove === "C"
          ? "Both sides trusted each other, so both earned a strong shared outcome."
          : "Both sides played defensively, which avoided the worst betrayal but still left value on the table.";

  const pattern =
    result.playerMove === "D" && result.aiMove === "C"
      ? "This shows why trust becomes fragile when betrayal pays more in a single round."
      : result.playerMove === "C" && result.aiMove === "D"
        ? "This shows the risk of cooperation when the other side does not match it."
        : result.playerMove === "C" && result.aiMove === "C"
          ? "This shows how cooperation can create a better shared result."
          : "This shows how fear of betrayal can trap both sides in a weaker equilibrium.";

  return {
    whatYouChose: `You chose ${result.playerMove === "C" ? "Cooperate" : "Defect"}.`,
    whatTheyChose: `The opponent chose ${result.aiMove === "C" ? "Cooperate" : "Defect"}.`,
    whyItHappened,
    pattern,
  };
}
```

```tsx
// src/components/home/ReplayPanel.tsx
import { createStrategyMap } from "@/lib/game/strategies";
import type { StrategyKey } from "@/lib/game/types";

const strategyMap = createStrategyMap();

export function ReplayPanel({
  selectedStrategy,
  onChangeStrategy,
  onReplay,
}: {
  selectedStrategy: StrategyKey;
  onChangeStrategy: (value: StrategyKey) => void;
  onReplay: () => void;
}) {
  return (
    <section>
      <label htmlFor="strategy-select">Choose opponent</label>
      <select
        id="strategy-select"
        value={selectedStrategy}
        onChange={(event) => onChangeStrategy(event.target.value as StrategyKey)}
      >
        {Object.entries(strategyMap).map(([key, strategy]) => (
          <option key={key} value={key}>
            {strategy.label}
          </option>
        ))}
      </select>
      <button type="button" onClick={onReplay}>
        Play again
      </button>
    </section>
  );
}
```

```tsx
// src/components/home/ExplanationPanel.tsx
import { createRoundExplanation } from "@/lib/game/createRoundExplanation";
import type { RoundResult } from "@/lib/game/types";

export function ExplanationPanel({ result }: { result: RoundResult }) {
  const explanation = createRoundExplanation(result);

  return (
    <section>
      <h3>Why did this happen?</h3>
      <p>{explanation.whatYouChose}</p>
      <p>{explanation.whatTheyChose}</p>
      <p>{explanation.whyItHappened}</p>
      <p>{explanation.pattern}</p>
    </section>
  );
}
```

```tsx
// src/components/home/PrisonersDilemmaGame.tsx
"use client";

import { useMemo, useState } from "react";
import { createStrategyMap } from "@/lib/game/strategies";
import { resolveRound } from "@/lib/game/resolveRound";
import type { Move, RoundResult, StrategyKey } from "@/lib/game/types";
import { ExplanationPanel } from "./ExplanationPanel";
import { ReplayPanel } from "./ReplayPanel";
import { RoundControls } from "./RoundControls";
import { RoundResultCard } from "./RoundResultCard";

export function PrisonersDilemmaGame() {
  const strategies = useMemo(() => createStrategyMap(), []);
  const [selectedStrategy, setSelectedStrategy] =
    useState<StrategyKey>("always-cooperate");
  const [previousPlayerMove, setPreviousPlayerMove] = useState<Move | null>(null);
  const [result, setResult] = useState<RoundResult | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  function playRound(playerMove: Move) {
    const opponentMove = strategies[selectedStrategy].decide({ previousPlayerMove });
    const nextResult = resolveRound({
      playerMove,
      opponentMove,
      opponentKey: selectedStrategy,
      previousPlayerMove,
    });

    setPreviousPlayerMove(playerMove);
    setResult(nextResult);
    setShowExplanation(false);
  }

  function resetRound() {
    setResult(null);
    setShowExplanation(false);
  }

  return (
    <section>
      <RoundControls onChoose={playRound} />
      <ReplayPanel
        selectedStrategy={selectedStrategy}
        onChangeStrategy={(value) => {
          setSelectedStrategy(value);
          setShowExplanation(false);
        }}
        onReplay={resetRound}
      />
      {result ? (
        <>
          <RoundResultCard result={result} />
          <button type="button" onClick={() => setShowExplanation(true)}>
            Why did this happen?
          </button>
        </>
      ) : null}
      {result && showExplanation ? <ExplanationPanel result={result} /> : null}
    </section>
  );
}
```

**Step 4: Run test to verify it passes**

Run: `npm test -- --run tests/unit/lib/game/createRoundExplanation.test.ts tests/unit/components/home/PrisonersDilemmaGame.test.tsx`
Expected: PASS with replay, switching, and explanation behavior green.

**Step 5: Commit**

```bash
git add src/components/home/ReplayPanel.tsx src/components/home/ExplanationPanel.tsx src/components/home/PrisonersDilemmaGame.tsx src/lib/game/createRoundExplanation.ts tests/unit/lib/game/createRoundExplanation.test.ts tests/unit/components/home/PrisonersDilemmaGame.test.tsx
git commit -m "feat: add replay personalities and explanations"
```

### Task 6: Add isolated mini-demos and final homepage composition tests

**Files:**
- Create: `src/components/home/MiniDemoStrip.tsx`
- Modify: `src/app/page.tsx`
- Test: `tests/unit/components/home/MiniDemoStrip.test.tsx`
- Modify: `tests/unit/app/page.test.tsx`

**Step 1: Write the failing tests**

```tsx
import { render, screen } from "@testing-library/react";
import { MiniDemoStrip } from "@/components/home/MiniDemoStrip";

describe("MiniDemoStrip", () => {
  it("renders future concept previews without reusing tutorial controls", () => {
    render(<MiniDemoStrip />);

    expect(screen.getByText(/shared resource crunch/i)).toBeInTheDocument();
    expect(screen.getByText(/fair split test/i)).toBeInTheDocument();
    expect(screen.getByText(/hawk vs dove glimpse/i)).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /cooperate/i }),
    ).not.toBeInTheDocument();
  });
});
```

```tsx
it("renders the full MVP homepage structure", () => {
  render(<HomePage />);

  expect(
    screen.getByRole("heading", { name: /play the prisoner's dilemma/i }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /coming next in the lab/i }),
  ).toBeInTheDocument();
  expect(screen.getByText(/shared resource crunch/i)).toBeInTheDocument();
});
```

**Step 2: Run test to verify it fails**

Run: `npm test -- --run tests/unit/components/home/MiniDemoStrip.test.tsx tests/unit/app/page.test.tsx`
Expected: FAIL because the mini-demo strip has not been implemented.

**Step 3: Add the mini-demo strip and compose the full homepage**

```tsx
// src/components/home/MiniDemoStrip.tsx
const demos = [
  {
    title: "Shared resource crunch",
    summary: "See how a common pool shrinks when everyone grabs too much.",
  },
  {
    title: "Fair split test",
    summary: "Preview how people react when an offer feels unfair.",
  },
  {
    title: "Hawk vs Dove glimpse",
    summary: "Watch aggression and restraint push against each other.",
  },
];

export function MiniDemoStrip() {
  return (
    <section>
      <h2>Coming next in the lab</h2>
      <div>
        {demos.map((demo) => (
          <article key={demo.title}>
            <h3>{demo.title}</h3>
            <p>{demo.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
```

```tsx
// src/app/page.tsx
import { HeroIntro } from "@/components/home/HeroIntro";
import { MiniDemoStrip } from "@/components/home/MiniDemoStrip";
import { PrisonersDilemmaGame } from "@/components/home/PrisonersDilemmaGame";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-6 py-10">
      <HeroIntro />
      <PrisonersDilemmaGame />
      <MiniDemoStrip />
    </main>
  );
}
```

**Step 4: Run test to verify it passes**

Run: `npm test -- --run tests/unit/components/home/MiniDemoStrip.test.tsx tests/unit/app/page.test.tsx`
Expected: PASS with homepage composition and mini-demo isolation verified.

**Step 5: Commit**

```bash
git add src/components/home/MiniDemoStrip.tsx src/app/page.tsx tests/unit/components/home/MiniDemoStrip.test.tsx tests/unit/app/page.test.tsx
git commit -m "feat: add future game mini demos"
```

### Task 7: Polish styling, resilience, and final verification

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/components/home/HeroIntro.tsx`
- Modify: `src/components/home/PrisonersDilemmaGame.tsx`
- Modify: `src/components/home/MiniDemoStrip.tsx`
- Modify: `tests/unit/components/home/PrisonersDilemmaGame.test.tsx`

**Step 1: Extend the failing test for resilience**

```tsx
it("hides the explanation entry point until a round has been played", () => {
  render(<PrisonersDilemmaGame />);

  expect(
    screen.queryByRole("button", { name: /why did this happen\?/i }),
  ).not.toBeInTheDocument();
});
```

**Step 2: Run test to verify it fails**

Run: `npm test -- --run tests/unit/components/home/PrisonersDilemmaGame.test.tsx`
Expected: FAIL if the explanation control is rendered too early or replay state is stale.

**Step 3: Tighten the UI polish and guardrails**

```tsx
// src/components/home/PrisonersDilemmaGame.tsx
<ReplayPanel
  selectedStrategy={selectedStrategy}
  onChangeStrategy={(value) => {
    setSelectedStrategy(value);
    setResult(null);
    setShowExplanation(false);
  }}
  onReplay={() => {
    setResult(null);
    setShowExplanation(false);
  }}
/>
{result ? (
  <>
    <RoundResultCard result={result} />
    <button
      type="button"
      className="rounded-full bg-[var(--accent)] px-4 py-2 text-white transition hover:bg-[var(--accent-dark)]"
      onClick={() => setShowExplanation(true)}
    >
      Why did this happen?
    </button>
  </>
) : null}
```

```css
/* src/app/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color-scheme: light;
  --page-bg: #f7f1e6;
  --ink: #1b1b18;
  --panel: rgba(255, 250, 240, 0.82);
  --accent: #a33a2b;
  --accent-dark: #7f2519;
}

body {
  margin: 0;
  min-height: 100vh;
  background:
    radial-gradient(circle at top left, rgba(163, 58, 43, 0.16), transparent 32%),
    linear-gradient(180deg, #efe2ca 0%, var(--page-bg) 100%);
  color: var(--ink);
  font-family: Georgia, "Times New Roman", serif;
}

button,
select {
  font: inherit;
}

main {
  position: relative;
}

section {
  border: 1px solid rgba(27, 27, 24, 0.08);
  border-radius: 24px;
  background: var(--panel);
  box-shadow: 0 20px 45px rgba(58, 34, 20, 0.08);
}
```

```tsx
// src/components/home/HeroIntro.tsx
export function HeroIntro() {
  return (
    <section className="grid gap-4 p-8 md:grid-cols-[1.4fr_0.8fr] md:items-start">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.3em] text-[var(--accent-dark)]">
          Interrogation room simulation
        </p>
        <h1 className="max-w-2xl text-5xl font-semibold leading-tight">
          Play the Prisoner&apos;s Dilemma before anyone explains it to you.
        </h1>
        <p className="max-w-xl text-lg leading-8 text-black/75">
          Make one choice, see the consequence, then replay against different
          strategic personalities to feel why cooperation is fragile.
        </p>
      </div>
      <div className="space-y-4 rounded-3xl bg-black/5 p-5">
        <button
          type="button"
          className="w-full rounded-full bg-[var(--accent)] px-5 py-3 text-base font-medium text-white transition hover:bg-[var(--accent-dark)]"
        >
          Start interrogation
        </button>
        <IntroAccordion />
      </div>
    </section>
  );
}
```

```tsx
// src/components/home/MiniDemoStrip.tsx
export function MiniDemoStrip() {
  return (
    <section className="space-y-5 p-8">
      <div className="space-y-2">
        <p className="text-sm uppercase tracking-[0.3em] text-[var(--accent-dark)]">
          Future previews
        </p>
        <h2 className="text-3xl font-semibold">Coming next in the lab</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {demos.map((demo) => (
          <article
            key={demo.title}
            className="rounded-3xl border border-black/10 bg-white/60 p-5"
          >
            <h3 className="text-xl font-semibold">{demo.title}</h3>
            <p className="mt-3 text-sm leading-6 text-black/70">{demo.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
```

**Step 4: Run full verification**

Run: `npm test -- --run && npm run build`
Expected: all unit tests PASS and the Next.js production build completes successfully.

**Step 5: Commit**

```bash
git add src/app/globals.css src/components/home/HeroIntro.tsx src/components/home/PrisonersDilemmaGame.tsx src/components/home/MiniDemoStrip.tsx tests/unit/components/home/PrisonersDilemmaGame.test.tsx
git commit -m "feat: polish homepage mvp experience"
```

## Self-Review

### Spec coverage

- Homepage-first instant-play tutorial: covered by Tasks 3 and 4
- Replay against AI personalities: covered by Task 5
- `Why did this happen?` explanation flow: covered by Task 5
- Tiny future-game mini-demos: covered by Task 6
- Error handling and resilience guardrails: covered by Task 7
- Readability and separation of concerns: covered by Tasks 2 through 7

### Placeholder scan

- No `TBD`, `TODO`, or deferred implementation placeholders remain in task steps.
- Each task lists exact files, commands, and code snippets.

### Type consistency

- `Move`, `StrategyKey`, and `RoundResult` are introduced in Task 2 and reused consistently afterward.
- Explanation generation depends on the `RoundResult` shape already defined in Task 2.

Plan complete and saved to `docs/plans/2026-03-26-frontend-only-mvp.md`.
Next step: run `.agent/workflows/execute-plan.md` to execute this plan task-by-task in single-flow mode.

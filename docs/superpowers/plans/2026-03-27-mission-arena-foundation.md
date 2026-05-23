# Mission Arena Foundation + Trust Fall Rewrite Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Replace the rigid Trust Fall wizard with a continuous mission arena that teaches repeated Prisoner's Dilemma through a five-round Tit-for-Tat run and reusable shared UI pieces.

**Architecture:** Keep the existing `MissionShell` in place for unmigrated routes and add a new `MissionArenaShell` for the redesigned flow. Move Trust Fall round sequencing into a small deterministic session helper under `src/lib/games/prisoners-dilemma/` so the UI can render round history, prediction feedback, and completion state without hiding logic inside React state.

**Tech Stack:** Next.js 15, React 19, TypeScript, Vitest, Testing Library

**Spec:** `docs/superpowers/specs/2026-03-27-interactive-mission-redesign-design.md`

**Scope note:** This is plan 1 of 2. It intentionally covers the shared arena foundation and Mission 1 only. The Lab and remaining mission migrations should be planned separately after this vertical slice lands.

---

## File Structure

| File | Responsibility |
|------|---------------|
| `src/lib/games/prisoners-dilemma/session.ts` | Deterministic five-round Trust Fall session state, round progression, reset |
| `tests/unit/lib/games/prisoners-dilemma/session.test.ts` | Session progression and reset tests |
| `src/components/missions/MissionArenaShell.tsx` | Continuous mission layout with scenario, play area, insight rail, and concept reveal |
| `src/components/missions/shared/SystemStateCard.tsx` | Compact visual state block for round/score/opponent rule |
| `src/components/missions/shared/RoundHistory.tsx` | Reusable round timeline/table |
| `tests/unit/components/missions/MissionArenaShell.test.tsx` | Shell rendering and completion state coverage |
| `src/components/missions/trust-fall/TrustFallArena.tsx` | Mission 1 vertical slice using Tit-for-Tat, prediction prompts, round history, and concept unlock |
| `tests/unit/components/missions/trust-fall/TrustFallArena.test.tsx` | Trust Fall interaction tests |
| `src/app/missions/[id]/page.tsx` | Route Trust Fall to the new arena, keep other missions on existing shell |
| `tests/unit/app/mission-route.test.tsx` | Route-level regression for the new Trust Fall experience |

---

### Task 1: Add a Deterministic Trust Fall Session Helper

**Files:**
- Create: `src/lib/games/prisoners-dilemma/session.ts`
- Create: `tests/unit/lib/games/prisoners-dilemma/session.test.ts`

- [x] **Step 1: Write the failing session tests**

Create `tests/unit/lib/games/prisoners-dilemma/session.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import {
  createTrustFallSession,
  playTrustFallRound,
  resetTrustFallSession,
} from "@/lib/games/prisoners-dilemma/session";

describe("trust-fall session helpers", () => {
  it("starts a five-round tit-for-tat session with no history", () => {
    const session = createTrustFallSession();

    expect(session.opponentKey).toBe("tit-for-tat");
    expect(session.maxRounds).toBe(5);
    expect(session.currentRound).toBe(1);
    expect(session.totalPlayerScore).toBe(0);
    expect(session.totalAiScore).toBe(0);
    expect(session.completed).toBe(false);
    expect(session.rounds).toEqual([]);
  });

  it("has tit-for-tat cooperate first and then mirror the player's previous move", () => {
    const initial = createTrustFallSession();
    const firstTurn = playTrustFallRound(initial, {
      playerMove: "D",
      predictedAiMove: "C",
    });

    expect(firstTurn.round.aiMove).toBe("C");
    expect(firstTurn.round.predictionMatched).toBe(true);
    expect(firstTurn.session.previousPlayerMove).toBe("D");
    expect(firstTurn.session.currentRound).toBe(2);

    const secondTurn = playTrustFallRound(firstTurn.session, {
      playerMove: "C",
      predictedAiMove: "D",
    });

    expect(secondTurn.round.aiMove).toBe("D");
    expect(secondTurn.round.predictionMatched).toBe(true);
    expect(secondTurn.session.previousPlayerMove).toBe("C");
    expect(secondTurn.session.rounds).toHaveLength(2);
  });

  it("marks the session complete after round five and reset returns the initial state", () => {
    let session = createTrustFallSession();

    for (let index = 0; index < 5; index += 1) {
      session = playTrustFallRound(session, {
        playerMove: index % 2 === 0 ? "C" : "D",
        predictedAiMove: "C",
      }).session;
    }

    expect(session.completed).toBe(true);
    expect(session.currentRound).toBe(5);
    expect(session.rounds).toHaveLength(5);

    const reset = resetTrustFallSession();
    expect(reset).toEqual(createTrustFallSession());
  });
});
```

- [x] **Step 2: Run the session test to verify it fails**

Run: `npx vitest run tests/unit/lib/games/prisoners-dilemma/session.test.ts`
Expected: FAIL with a module resolution error for `@/lib/games/prisoners-dilemma/session`

- [x] **Step 3: Implement the session helper**

Create `src/lib/games/prisoners-dilemma/session.ts`:

```ts
import { createRoundExplanation } from "@/lib/game/createRoundExplanation";
import { resolveRound } from "@/lib/game/resolveRound";
import type { Move, RoundResult } from "@/lib/game/types";

export type TrustFallRoundRecord = {
  roundNumber: number;
  predictedAiMove: Move | null;
  predictionMatched: boolean | null;
  aiMove: Move;
  result: RoundResult;
  explanation: ReturnType<typeof createRoundExplanation>;
};

export type TrustFallSession = {
  opponentKey: "tit-for-tat";
  maxRounds: number;
  currentRound: number;
  previousPlayerMove: Move | null;
  totalPlayerScore: number;
  totalAiScore: number;
  completed: boolean;
  rounds: TrustFallRoundRecord[];
};

export function createTrustFallSession(maxRounds = 5): TrustFallSession {
  return {
    opponentKey: "tit-for-tat",
    maxRounds,
    currentRound: 1,
    previousPlayerMove: null,
    totalPlayerScore: 0,
    totalAiScore: 0,
    completed: false,
    rounds: [],
  };
}

export function resetTrustFallSession(maxRounds = 5) {
  return createTrustFallSession(maxRounds);
}

export function playTrustFallRound(
  session: TrustFallSession,
  {
    playerMove,
    predictedAiMove,
  }: {
    playerMove: Move;
    predictedAiMove: Move | null;
  },
) {
  const aiMove: Move = session.previousPlayerMove ?? "C";
  const result = resolveRound({
    playerMove,
    opponentMove: aiMove,
    opponentKey: "tit-for-tat",
    previousPlayerMove: session.previousPlayerMove,
  });

  const round: TrustFallRoundRecord = {
    roundNumber: session.rounds.length + 1,
    predictedAiMove,
    predictionMatched: predictedAiMove === null ? null : predictedAiMove === aiMove,
    aiMove,
    result,
    explanation: createRoundExplanation(result),
  };

  const rounds = [...session.rounds, round];
  const completed = rounds.length >= session.maxRounds;

  return {
    round,
    session: {
      ...session,
      currentRound: completed ? session.maxRounds : rounds.length + 1,
      previousPlayerMove: playerMove,
      totalPlayerScore: session.totalPlayerScore + result.playerPayoff,
      totalAiScore: session.totalAiScore + result.aiPayoff,
      completed,
      rounds,
    },
  };
}
```

- [x] **Step 4: Run the session test to verify it passes**

Run: `npx vitest run tests/unit/lib/games/prisoners-dilemma/session.test.ts`
Expected: PASS with 3 passing tests

- [x] **Step 5: Commit**

```bash
git add src/lib/games/prisoners-dilemma/session.ts tests/unit/lib/games/prisoners-dilemma/session.test.ts
git commit -m "feat: add trust fall session helpers"
```

---

### Task 2: Build the Continuous Mission Arena Shell

**Files:**
- Create: `src/components/missions/MissionArenaShell.tsx`
- Create: `src/components/missions/shared/SystemStateCard.tsx`
- Create: `src/components/missions/shared/RoundHistory.tsx`
- Create: `tests/unit/components/missions/MissionArenaShell.test.tsx`

- [x] **Step 1: Write the failing shell test**

Create `tests/unit/components/missions/MissionArenaShell.test.tsx`:

```tsx
import { fireEvent, render, screen } from "@testing-library/react";
import { MissionArenaShell } from "@/components/missions/MissionArenaShell";

describe("MissionArenaShell", () => {
  it("renders the continuous mission layout and only reveals the concept section when complete", () => {
    const onRestart = vi.fn();

    const { rerender } = render(
      <MissionArenaShell
        title="The Trust Fall"
        concept="Prisoner's Dilemma"
        scenario={<p>Two suspects are separated.</p>}
        objective={<p>Play five rounds against Mirror.</p>}
        systemState={<div>Round 1 of 5</div>}
        playArea={<button type="button">Cooperate</button>}
        insightRail={<div>Prediction and history</div>}
        transfer={<div>Cold War example</div>}
        completed={false}
        conceptReveal={<div>The Big Idea</div>}
        onRestart={onRestart}
      />,
    );

    expect(screen.getByText(/two suspects are separated/i)).toBeInTheDocument();
    expect(screen.getByText(/prediction and history/i)).toBeInTheDocument();
    expect(screen.queryByText(/the big idea/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /restart mission/i }));
    expect(onRestart).toHaveBeenCalledTimes(1);

    rerender(
      <MissionArenaShell
        title="The Trust Fall"
        concept="Prisoner's Dilemma"
        scenario={<p>Two suspects are separated.</p>}
        objective={<p>Play five rounds against Mirror.</p>}
        systemState={<div>Round 5 of 5</div>}
        playArea={<button type="button">Cooperate</button>}
        insightRail={<div>Prediction and history</div>}
        transfer={<div>Cold War example</div>}
        completed
        conceptReveal={<div>The Big Idea</div>}
        onRestart={onRestart}
      />,
    );

    expect(screen.getByText(/the big idea/i)).toBeInTheDocument();
  });
});
```

- [x] **Step 2: Run the shell test to verify it fails**

Run: `npx vitest run tests/unit/components/missions/MissionArenaShell.test.tsx`
Expected: FAIL with a module resolution error for `@/components/missions/MissionArenaShell`

- [x] **Step 3: Create the shared arena components**

Create `src/components/missions/shared/SystemStateCard.tsx`:

```tsx
import { ReactNode } from "react";

export function SystemStateCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: ReactNode;
  detail?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-4">
      <p className="text-xs uppercase tracking-[0.16em] text-tertiary">{label}</p>
      <div className="mt-2 text-2xl font-extrabold text-primary">{value}</div>
      {detail ? <div className="mt-2 text-sm text-[var(--text-muted)]">{detail}</div> : null}
    </div>
  );
}
```

Create `src/components/missions/shared/RoundHistory.tsx`:

```tsx
import type { Move } from "@/lib/game/types";

export type RoundHistoryItem = {
  roundNumber: number;
  playerMove: Move;
  aiMove: Move;
  predictionMatched: boolean | null;
};

export function RoundHistory({ items }: { items: RoundHistoryItem[] }) {
  return (
    <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-4">
      <h2 className="text-sm font-bold text-primary">Round History</h2>
      <div className="mt-3 space-y-2 text-sm text-[var(--text-muted)]">
        {items.length === 0 ? <p>No rounds played yet.</p> : null}
        {items.map((item) => (
          <div key={item.roundNumber} className="flex items-center justify-between rounded-xl bg-black/5 px-3 py-2">
            <span>Round {item.roundNumber}</span>
            <span>You: {item.playerMove}</span>
            <span>AI: {item.aiMove}</span>
            <span>
              {item.predictionMatched === null
                ? "No prediction"
                : item.predictionMatched
                  ? "Predicted"
                  : "Missed"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
```

Create `src/components/missions/MissionArenaShell.tsx`:

```tsx
"use client";

import { ReactNode } from "react";

export function MissionArenaShell({
  title,
  concept,
  scenario,
  objective,
  systemState,
  playArea,
  insightRail,
  transfer,
  conceptReveal,
  completed,
  onRestart,
}: {
  title: string;
  concept: string;
  scenario: ReactNode;
  objective: ReactNode;
  systemState: ReactNode;
  playArea: ReactNode;
  insightRail: ReactNode;
  transfer: ReactNode;
  conceptReveal: ReactNode;
  completed: boolean;
  onRestart: () => void;
}) {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-tertiary">{concept}</p>
          <h1 className="mt-1 text-3xl font-extrabold">{title}</h1>
        </div>
        <button
          type="button"
          onClick={onRestart}
          className="rounded-xl border border-[var(--glass-border)] px-4 py-2 text-sm font-semibold transition hover:bg-[var(--glass)]"
        >
          Restart Mission
        </button>
      </div>

      <section className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-6">
        <div className="space-y-4 text-[var(--text-muted)]">{scenario}</div>
        <div className="mt-4 border-t border-[var(--glass-border)] pt-4">{objective}</div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
        <section className="space-y-4">
          {systemState}
          {playArea}
        </section>
        <aside className="space-y-4">{insightRail}</aside>
      </div>

      {completed ? (
        <section className="rounded-2xl border border-primary/20 bg-primary/5 p-6">
          {conceptReveal}
        </section>
      ) : null}

      <section className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-6">
        {transfer}
      </section>
    </main>
  );
}
```

- [x] **Step 4: Run the shell test to verify it passes**

Run: `npx vitest run tests/unit/components/missions/MissionArenaShell.test.tsx`
Expected: PASS with 1 passing test

- [x] **Step 5: Commit**

```bash
git add src/components/missions/MissionArenaShell.tsx src/components/missions/shared/SystemStateCard.tsx src/components/missions/shared/RoundHistory.tsx tests/unit/components/missions/MissionArenaShell.test.tsx
git commit -m "feat: add mission arena shell"
```

---

### Task 3: Rewrite Trust Fall on Top of the New Arena

**Files:**
- Create: `src/components/missions/trust-fall/TrustFallArena.tsx`
- Modify: `src/app/missions/[id]/page.tsx`
- Create: `tests/unit/components/missions/trust-fall/TrustFallArena.test.tsx`
- Modify: `tests/unit/app/mission-route.test.tsx`

- [x] **Step 1: Write the failing Trust Fall interaction test**

Create `tests/unit/components/missions/trust-fall/TrustFallArena.test.tsx`:

```tsx
import { fireEvent, render, screen } from "@testing-library/react";
import { TrustFallArena } from "@/components/missions/trust-fall/TrustFallArena";

describe("TrustFallArena", () => {
  it("plays a five-round tit-for-tat mission and reveals the concept after completion", () => {
    render(
      <TrustFallArena
        title="The Trust Fall"
        concept="Prisoner's Dilemma"
        story={<p>Two suspects are separated.</p>}
        objective={<p>Play five rounds against Tit-for-Tat.</p>}
        explain={<p data-testid="concept-copy">Dominant strategy versus long-term trust.</p>}
        futureUse={<p>Cold War example.</p>}
        tryNext={<p>Proceed to Mission 2.</p>}
      />,
    );

    expect(screen.getByText(/predict the next move/i)).toBeInTheDocument();
    expect(screen.queryByTestId("concept-copy")).not.toBeInTheDocument();

    for (let index = 0; index < 5; index += 1) {
      fireEvent.click(screen.getByRole("button", { name: /they will cooperate/i }));
      fireEvent.click(screen.getByRole("button", { name: /cooperate/i }));
    }

    expect(screen.getByTestId("concept-copy")).toBeInTheDocument();
    expect(screen.getByText(/round 5/i)).toBeInTheDocument();
    expect(screen.getAllByText(/round/i).length).toBeGreaterThan(4);
  });
});
```

Modify `tests/unit/app/mission-route.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import MissionPage from "@/app/missions/[id]/page";

describe("Mission route", () => {
  it("renders the redesigned trust-fall mission arena for the prisoner's dilemma route", async () => {
    const page = await MissionPage({
      params: Promise.resolve({ id: "trust-fall" }),
    });

    render(page);
    expect(screen.getAllByText(/the trust fall/i)[0]).toBeInTheDocument();
    expect(screen.getByText(/predict the next move/i)).toBeInTheDocument();
  });
});
```

- [x] **Step 2: Run the Trust Fall tests to verify they fail**

Run: `npx vitest run tests/unit/components/missions/trust-fall/TrustFallArena.test.tsx tests/unit/app/mission-route.test.tsx`
Expected: FAIL with a module resolution error for `@/components/missions/trust-fall/TrustFallArena`

- [x] **Step 3: Implement the Trust Fall arena and wire the route**

Create `src/components/missions/trust-fall/TrustFallArena.tsx`:

```tsx
"use client";

import { ReactNode, useState } from "react";
import { MissionArenaShell } from "@/components/missions/MissionArenaShell";
import { ExplanationPanel } from "@/components/home/ExplanationPanel";
import { RoundControls } from "@/components/home/RoundControls";
import { RoundResultCard } from "@/components/home/RoundResultCard";
import { RoundHistory } from "@/components/missions/shared/RoundHistory";
import { SystemStateCard } from "@/components/missions/shared/SystemStateCard";
import {
  createTrustFallSession,
  playTrustFallRound,
  resetTrustFallSession,
} from "@/lib/games/prisoners-dilemma/session";
import type { Move } from "@/lib/game/types";

export function TrustFallArena({
  title,
  concept,
  story,
  objective,
  explain,
  futureUse,
  tryNext,
}: {
  title: string;
  concept: string;
  story: ReactNode;
  objective: ReactNode;
  explain: ReactNode;
  futureUse: ReactNode;
  tryNext: ReactNode;
}) {
  const [session, setSession] = useState(() => createTrustFallSession());
  const [prediction, setPrediction] = useState<Move | null>(null);
  const [lastRoundIndex, setLastRoundIndex] = useState<number | null>(null);

  const lastRound = lastRoundIndex === null ? null : session.rounds[lastRoundIndex];

  function handleMove(playerMove: Move) {
    const next = playTrustFallRound(session, {
      playerMove,
      predictedAiMove: prediction,
    });

    setSession(next.session);
    setPrediction(null);
    setLastRoundIndex(next.session.rounds.length - 1);
  }

  function handleRestart() {
    setSession(resetTrustFallSession());
    setPrediction(null);
    setLastRoundIndex(null);
  }

  return (
    <MissionArenaShell
      title={title}
      concept={concept}
      scenario={story}
      objective={objective}
      completed={session.completed}
      onRestart={handleRestart}
      systemState={
        <div className="grid gap-4 sm:grid-cols-3">
          <SystemStateCard label="Round" value={`${session.currentRound} / ${session.maxRounds}`} />
          <SystemStateCard label="Your Score" value={session.totalPlayerScore} />
          <SystemStateCard
            label="Opponent Rule"
            value="Tit-for-Tat"
            detail="Cooperates first, then mirrors your last move."
          />
        </div>
      }
      playArea={
        <section className="space-y-4 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-6">
          <div className="space-y-2">
            <h2 className="text-base font-bold">Predict the next move</h2>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setPrediction("C")}
                className={`rounded-xl px-4 py-2 text-sm font-semibold ${prediction === "C" ? "bg-primary text-white" : "border border-[var(--glass-border)]"}`}
              >
                They will cooperate
              </button>
              <button
                type="button"
                onClick={() => setPrediction("D")}
                className={`rounded-xl px-4 py-2 text-sm font-semibold ${prediction === "D" ? "bg-defect text-white" : "border border-[var(--glass-border)]"}`}
              >
                They will defect
              </button>
            </div>
          </div>

          <RoundControls onChoose={handleMove} disabled={session.completed} />

          {lastRound ? (
            <div className="space-y-4">
              <RoundResultCard result={lastRound.result} />
              <ExplanationPanel result={lastRound.result} />
            </div>
          ) : (
            <p className="text-sm text-[var(--text-muted)]">
              Tit-for-Tat starts by cooperating, then mirrors your previous move. Play the first round and see what trust feels like.
            </p>
          )}
        </section>
      }
      insightRail={
        <>
          <SystemStateCard
            label="Prediction"
            value={
              lastRound?.predictionMatched === null
                ? "No call yet"
                : lastRound?.predictionMatched
                  ? "Correct"
                  : "Missed"
            }
            detail={
              lastRound
                ? `You predicted ${lastRound.predictedAiMove ?? "nothing"}, AI played ${lastRound.aiMove}.`
                : "Make a prediction before choosing your move."
            }
          />
          <RoundHistory
            items={session.rounds.map((round) => ({
              roundNumber: round.roundNumber,
              playerMove: round.result.playerMove,
              aiMove: round.aiMove,
              predictionMatched: round.predictionMatched,
            }))}
          />
        </>
      }
      conceptReveal={explain}
      transfer={
        <div className="space-y-4">
          <div>{futureUse}</div>
          <div className="border-t border-[var(--glass-border)] pt-4 text-[var(--text-muted)]">{tryNext}</div>
        </div>
      }
    />
  );
}
```

Modify the Trust Fall branch inside `src/app/missions/[id]/page.tsx`:

```tsx
import { TrustFallArena } from "@/components/missions/trust-fall/TrustFallArena";

// ...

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
```

- [x] **Step 4: Run the Trust Fall tests to verify they pass**

Run: `npx vitest run tests/unit/components/missions/trust-fall/TrustFallArena.test.tsx tests/unit/app/mission-route.test.tsx`
Expected: PASS with 2 passing tests

- [x] **Step 5: Commit**

```bash
git add src/components/missions/trust-fall/TrustFallArena.tsx src/app/missions/[id]/page.tsx tests/unit/components/missions/trust-fall/TrustFallArena.test.tsx tests/unit/app/mission-route.test.tsx
git commit -m "feat: redesign trust fall mission flow"
```

---

### Task 4: Run the Vertical-Slice Regression Suite

**Files:**
- Test: `tests/unit/lib/games/prisoners-dilemma/session.test.ts`
- Test: `tests/unit/components/missions/MissionArenaShell.test.tsx`
- Test: `tests/unit/components/missions/trust-fall/TrustFallArena.test.tsx`
- Test: `tests/unit/app/mission-route.test.tsx`
- Test: `tests/unit/components/home/PrisonersDilemmaGame.test.tsx`
- Test: `tests/unit/app/page.test.tsx`

- [x] **Step 1: Run the targeted regression suite**

Run:

```bash
npx vitest run \
  tests/unit/lib/games/prisoners-dilemma/session.test.ts \
  tests/unit/components/missions/MissionArenaShell.test.tsx \
  tests/unit/components/missions/trust-fall/TrustFallArena.test.tsx \
  tests/unit/app/mission-route.test.tsx \
  tests/unit/components/home/PrisonersDilemmaGame.test.tsx \
  tests/unit/app/page.test.tsx
```

Expected: PASS with all targeted mission and homepage tests green

- [x] **Step 2: Run the full test suite**

Run: `npm test -- --run`
Expected: PASS with the existing suite still green

- [x] **Step 3: Commit the verified vertical slice**

```bash
git add src/app/missions/[id]/page.tsx src/components/missions src/lib/games/prisoners-dilemma/session.ts tests/unit
git commit -m "test: verify trust fall mission arena vertical slice"
```

---

## Self-Review

### Spec coverage

- Shared mission arena foundation: covered by Task 2
- Trust Fall continuous five-round loop: covered by Tasks 1 and 3
- Tit-for-Tat as the teaching opponent: covered by Tasks 1 and 3
- Prediction before reveal: covered by Task 3
- Round history and visible state: covered by Tasks 2 and 3
- Concept reveal after the loop: covered by Tasks 2 and 3

### Intentional exclusions for this plan

- Lab redesign
- Shared Well, Sky Hunters, Ultimatum, and Blind Auction migrations
- Broader glossary tooltip rollout

Those items need a second plan after the Trust Fall slice is implemented and reviewed.

### Placeholder scan

- No placeholder markers remain in the task body
- Every task includes exact files, code, commands, and commit messages
- No references to undefined new files outside the task list

### Type consistency

- `TrustFallSession` and `TrustFallRoundRecord` live in one file and are reused by the arena
- `RoundHistory` consumes normalized data from session records
- `MissionArenaShell` stays generic and does not depend on Trust Fall-specific types

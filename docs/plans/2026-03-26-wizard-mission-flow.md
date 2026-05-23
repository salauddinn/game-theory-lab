# Wizard Mission Flow Implementation Plan

> **For Antigravity:** REQUIRED WORKFLOW: Use `.agent/workflows/execute-plan.md` to execute this plan in single-flow mode.

**Goal:** Transform each mission page from a wall of stacked panels into a step-by-step wizard where the user sees one screen at a time, progressing through: Story → Play → Result → Learn → Real World.

**Architecture:** Add a `step` integer state to `MissionShell` (client component). Each play surface accepts an `onComplete(result: string)` callback it calls after the first interaction. Navigation buttons ("Continue →") advance the step. Only the current step's content is rendered.

**Tech Stack:** React `useState`, TypeScript, existing Tailwind/CSS design tokens.

---

## Steps

### Task 1: Add `onComplete` prop to all 5 play surfaces

**Files:**
- Modify: `src/components/missions/trust-fall/TrustFallPlaySurface.tsx`
- Modify: `src/components/missions/shared-well/SharedWellPlaySurface.tsx`
- Modify: `src/components/missions/sky-hunters/SkyHuntersPlaySurface.tsx`
- Modify: `src/components/missions/take-it-or-leave-it/UltimatumPlaySurface.tsx`
- Modify: `src/components/missions/blind-auction/BlindAuctionPlaySurface.tsx`

Each play surface must accept `onComplete: (resultSummary: string) => void` and call it after the first interaction (first button click / first game round). The `resultSummary` is a human-readable string like `"You cooperated. The opponent defected. You scored 0."` which the shell will display in the Result step.

**Step 1: Modify TrustFallPlaySurface**

```tsx
// src/components/missions/trust-fall/TrustFallPlaySurface.tsx
"use client";
import Link from "next/link";
import { PrisonersDilemmaGame } from "@/components/home/PrisonersDilemmaGame";

type Props = { onComplete?: (summary: string) => void };

export function TrustFallPlaySurface({ onComplete }: Props) {
  return (
    <div className="space-y-4">
      <PrisonersDilemmaGame onRoundComplete={onComplete} />
      <Link href="/missions/shared-well" className="text-sm font-semibold text-tertiary">
        Advance to Mission 2
      </Link>
    </div>
  );
}
```

> Note: `PrisonersDilemmaGame` already tracks round results internally. Check if it exposes a callback prop. If not, add `onRoundComplete?: (summary: string) => void` to its props and call it after the first round resolves. Look at `src/components/home/PrisonersDilemmaGame.tsx` – pass the callback down.

**Step 2: Modify SharedWellPlaySurface**

```tsx
"use client";
import { useState } from "react";
import { resolveSharedWellRound } from "@/lib/games/shared-well/engine";

type Props = { onComplete?: (summary: string) => void };

export function SharedWellPlaySurface({ onComplete }: Props) {
  const [wellLevel, setWellLevel] = useState(80);
  const [lastOutcome, setLastOutcome] = useState("Choose how much water to take.");
  const [played, setPlayed] = useState(false);

  function playRound(playerTake: number) {
    const result = resolveSharedWellRound({ wellLevel, playerTake, aiTakes: [1, 2, 3] });
    setWellLevel(result.nextWellLevel);
    const msg = `${result.outcomeLabel}: the well is now at ${result.nextWellLevel}%.`;
    setLastOutcome(msg);
    if (!played) {
      setPlayed(true);
      onComplete?.(msg);
    }
  }
  // ... rest of JSX unchanged
}
```

Apply the same pattern to `SkyHuntersPlaySurface` (after `run()`), `UltimatumPlaySurface` (after `sendOffer()`), and `BlindAuctionPlaySurface` (after `bid()`).

**Step 3: Run tests to verify nothing breaks**
```bash
npx vitest run
```
Expected: All 31 tests pass.

**Step 4: Commit**
```bash
git add src/components/missions/
git commit -m "feat(wizard): add onComplete callback to all play surfaces"
```

---

### Task 2: Rewrite MissionShell as a wizard (step-based client component)

**Files:**
- Modify: `src/components/missions/MissionShell.tsx`
- Test: `tests/unit/components/missions/MissionShell.test.tsx`

The wizard has these named steps:

| Step | Title | Content |
|------|-------|---------|
| 0 | "The Setup" | `story` + `objective` + "I'm Ready →" button |
| 1 | "Your Move" | `playSurface` — auto-advances to step 2 via `onComplete` |
| 2 | "What Happened" | live `resultSummary` (from `onComplete`) + "Continue →" |
| 3 | "The Big Idea" | `explain` + "Continue →" |
| 4 | "Where You See This" | `futureUse` + `tryNext` + done |

**Step 1: Write failing test first**

```tsx
// tests/unit/components/missions/MissionShell.test.tsx
import { render, screen, fireEvent } from "@testing-library/react";
import { MissionShell } from "@/components/missions/MissionShell";

it("starts on step 0 (story) and advances to step 1 on button click", () => {
  render(
    <MissionShell
      title="The Trust Fall"
      concept="Prisoner's Dilemma"
      story={<p>Two suspects...</p>}
      objective={<p>Choose cooperate or defect.</p>}
      playSurface={<div>Play surface</div>}
      result="Play a round to reveal the outcome."
      explain={<p>The explanation.</p>}
      futureUse={<p>Real world.</p>}
      tryNext={<p>Try next.</p>}
    />
  );
  // Step 0 visible
  expect(screen.getByText(/two suspects/i)).toBeInTheDocument();
  expect(screen.queryByText(/play surface/i)).not.toBeInTheDocument();

  // Advance to step 1
  fireEvent.click(screen.getByRole("button", { name: /i'm ready/i }));
  expect(screen.getByText(/play surface/i)).toBeInTheDocument();
  expect(screen.queryByText(/two suspects/i)).not.toBeInTheDocument();
});
```

**Step 2: Run test, confirm it fails**
```bash
npx vitest run tests/unit/components/missions/MissionShell.test.tsx
```
Expected: FAIL (MissionShell still renders all panels)

**Step 3: Rewrite MissionShell**

```tsx
// src/components/missions/MissionShell.tsx
"use client";
import { ReactNode, useState } from "react";
import { MissionPanel } from "./shared/MissionPanel";
import { ResultRevealCard } from "./ResultRevealCard";

type MissionShellProps = {
  title: string;
  concept: string;
  story: ReactNode;
  objective: ReactNode;
  playSurface: ReactNode;
  result: string;          // NOTE: changed from ReactNode → plain string (shell fills in the card)
  explain: ReactNode;
  futureUse: ReactNode;
  tryNext: ReactNode;
};

export function MissionShell({
  title, concept, story, objective, playSurface,
  result, explain, futureUse, tryNext,
}: MissionShellProps) {
  const [step, setStep] = useState(0);
  const [resultSummary, setResultSummary] = useState(result);

  const STEPS = 5;

  // Progress bar
  const progressPct = Math.round(((step) / (STEPS - 1)) * 100);

  // Inject onComplete into playSurface
  const enrichedPlaySurface = (
    <div>
      {/* We clone playSurface but it already is JSX so we need a wrapper approach.
          Instead, MissionPage will pass playSurface with onComplete bound already. */}
      {playSurface}
    </div>
  );

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-tertiary">{concept}</p>
          <h1 className="mt-1 text-2xl font-extrabold">{title}</h1>
        </div>
        <span className="text-xs text-tertiary">Step {step + 1} / {STEPS}</span>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 w-full rounded-full bg-[var(--glass-border)]">
        <div
          className="h-full rounded-full bg-primary transition-all duration-500"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Step 0: Story + Objective */}
      {step === 0 && (
        <MissionPanel title="The Setup">
          <div className="space-y-4 text-[var(--text-muted)]">{story}</div>
          <div className="mt-4 border-t border-[var(--glass-border)] pt-4">{objective}</div>
          <button
            type="button"
            onClick={() => setStep(1)}
            className="mt-6 w-full rounded-xl bg-primary px-6 py-3 font-bold text-white"
          >
            I&apos;m Ready →
          </button>
        </MissionPanel>
      )}

      {/* Step 1: Play */}
      {step === 1 && (
        <MissionPanel title="Your Move">
          {enrichedPlaySurface}
          <button
            type="button"
            onClick={() => setStep(2)}
            className="mt-6 w-full rounded-xl border border-[var(--glass-border)] px-6 py-3 font-semibold"
          >
            See What Happened →
          </button>
        </MissionPanel>
      )}

      {/* Step 2: Result */}
      {step === 2 && (
        <MissionPanel title="What Happened">
          <ResultRevealCard>
            <p>{resultSummary}</p>
          </ResultRevealCard>
          <button
            type="button"
            onClick={() => setStep(3)}
            className="mt-6 w-full rounded-xl bg-primary px-6 py-3 font-bold text-white"
          >
            Explain This →
          </button>
        </MissionPanel>
      )}

      {/* Step 3: Explain */}
      {step === 3 && (
        <MissionPanel title="The Big Idea">
          {explain}
          <button
            type="button"
            onClick={() => setStep(4)}
            className="mt-6 w-full rounded-xl bg-primary px-6 py-3 font-bold text-white"
          >
            Real World Examples →
          </button>
        </MissionPanel>
      )}

      {/* Step 4: Future Use + Try Next */}
      {step === 4 && (
        <MissionPanel title="Where You See This">
          {futureUse}
          <div className="mt-6 border-t border-[var(--glass-border)] pt-4 text-[var(--text-muted)]">
            {tryNext}
          </div>
        </MissionPanel>
      )}
    </main>
  );
}
```

> **Important:** Because we can't pass `onComplete` into `playSurface` after it's been created as JSX, we need to change the approach in `page.tsx`. Instead of passing `<TrustFallPlaySurface />` directly, `page.tsx` will pass `<TrustFallPlaySurface onComplete={(s) => { /* need to communicate up */ }} />`. The cleanest solution: accept `playSurfaceFactory: (onComplete: (s: string) => void) => ReactNode` instead of `playSurface: ReactNode`. Then `MissionShell` calls `playSurfaceFactory(setResultSummary)` to build the play surface with the callback wired.

**Revised prop type:**
```tsx
type MissionShellProps = {
  // ...
  playSurface: (onComplete: (summary: string) => void) => ReactNode;
  // ...
}
```

And usage in `enrichedPlaySurface` becomes:
```tsx
const enrichedPlaySurface = playSurface((summary) => {
  setResultSummary(summary);
  setStep(2); // auto-advance to Result step after playing
});
```

This means `page.tsx` passes:
```tsx
playSurface={(onComplete) => <TrustFallPlaySurface onComplete={onComplete} />}
```

**Step 4: Update page.tsx to use factory pattern**

```tsx
// src/app/missions/[id]/page.tsx — trust-fall block example
<MissionShell
  title={mission.title}
  concept={mission.concept}
  story={content.story}
  objective={content.objective}
  playSurface={(onComplete) => <TrustFallPlaySurface onComplete={onComplete} />}
  result="Play a round to see what happened."
  explain={content.explain}
  futureUse={content.futureUse}
  tryNext={content.tryNext}
/>
```

Apply the same factory pattern for all 5 missions.

**Step 5: Run tests**
```bash
npx vitest run
```
Expected: All tests pass (update the mission-route and MissionShell tests for the new prop shape first)

**Step 6: Commit**
```bash
git add src/components/missions/MissionShell.tsx src/app/missions/
git commit -m "feat(wizard): rewrite MissionShell as step-by-step wizard"
```

---

### Task 3: Update tests and verify

**Files:**
- Modify: `tests/unit/components/missions/MissionShell.test.tsx`
- Modify: `tests/unit/app/mission-route.test.tsx`

Update `MissionShell.test.tsx` to use the updated prop shape (`playSurface` as a factory function, `result` as a plain string).

Update `mission-route.test.tsx` similarly.

**Step 1: Update MissionShell test**
```tsx
render(
  <MissionShell
    title="The Trust Fall"
    concept="Prisoner's Dilemma"
    story={<p data-testid="story">Two suspects.</p>}
    objective={<p>Choose your move.</p>}
    playSurface={(onComplete) => (
      <button onClick={() => onComplete("You cooperated")} data-testid="play-btn">Play</button>
    )}
    result="Default result text."
    explain={<p data-testid="explain">Explanation.</p>}
    futureUse={<p data-testid="future-use">Future use.</p>}
    tryNext={<p data-testid="try-next">Try next.</p>}
  />
);
expect(screen.getByTestId("story")).toBeInTheDocument(); // step 0
expect(screen.queryByTestId("play-btn")).not.toBeInTheDocument(); // not on step 0 yet
```

**Step 2: Run full suite**
```bash
npx vitest run
```
Expected: All tests pass.

**Step 3: Commit**
```bash
git add tests/
git commit -m "test(wizard): update MissionShell and mission-route tests for wizard flow"
```

---

## Verification Checklist

After all tasks:
1. `npx vitest run` — all tests pass ✓
2. `npm run dev` — visit each of 5 missions manually
3. Verify: Step 0 shows story, no play surface visible
4. Verify: Clicking "I'm Ready →" shows play surface
5. Verify: After clicking a game button, auto-advances to Result step
6. Verify: Progress bar moves forward with each step
7. Verify: Step 5 shows "Where You See This" with real-world examples

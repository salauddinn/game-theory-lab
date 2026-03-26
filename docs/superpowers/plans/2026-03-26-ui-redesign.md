# UI Redesign — Blue-Led Trio Theme Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the GameTheoryLab homepage from unstyled parchment/serif to a modern dark playful UI with blue-violet-sky-blue color system, glassmorphism, dark/light mode, and gameplay animations.

**Architecture:** Pure CSS variable + Tailwind dark mode approach. All colors defined as CSS custom properties in globals.css, toggled via `dark`/`light` class on `<html>`. No new dependencies — uses `next/font/google` for Inter font. All component restyling is Tailwind classes only.

**Tech Stack:** Next.js 15, React 19, Tailwind CSS 3, TypeScript

**Spec:** `docs/superpowers/specs/2026-03-26-ui-redesign-design.md`

---

## File Structure

| File | Responsibility |
|------|---------------|
| `src/app/globals.css` | CSS variables for both themes, body styles, animation keyframes |
| `tailwind.config.ts` | Dark mode config, semantic color extensions |
| `src/app/layout.tsx` | Inter font, dark class, navbar shell with ThemeToggle |
| `src/app/page.tsx` | Page container spacing |
| `src/components/ThemeToggle.tsx` | **New** — dark/light toggle with localStorage |
| `src/components/home/HeroIntro.tsx` | Restyled hero section |
| `src/components/home/IntroAccordion.tsx` | Styled accordion with transition |
| `src/components/home/RoundControls.tsx` | Styled cooperate/defect buttons |
| `src/components/home/ReplayPanel.tsx` | Styled opponent selector + replay |
| `src/components/home/RoundResultCard.tsx` | Styled result card with animation |
| `src/components/home/ExplanationPanel.tsx` | Styled explanation with animation |
| `src/components/home/MiniDemoStrip.tsx` | Restyled preview cards |
| `src/components/home/PrisonersDilemmaGame.tsx` | Section padding/gap, inline "why" button |

---

### Task 1: Theme Foundation — CSS Variables & Tailwind Config

**Files:**
- Modify: `src/app/globals.css`
- Modify: `tailwind.config.ts`

- [ ] **Step 1: Replace globals.css with new theme variables and body styles**

Replace the entire contents of `src/app/globals.css` with:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --bg: #0f172a;
  --card: #1e293b;
  --primary: #60a5fa;
  --primary-bold: #3b82f6;
  --secondary: #a78bfa;
  --secondary-bold: #8b5cf6;
  --tertiary: #7dd3fc;
  --cooperate: #3b82f6;
  --cooperate-end: #2563eb;
  --defect: #f97316;
  --defect-end: #ea580c;
  --text: #f0f0ff;
  --text-muted: rgba(255, 255, 255, 0.45);
  --border: rgba(255, 255, 255, 0.08);
  --glass: rgba(255, 255, 255, 0.05);
  --glass-border: rgba(255, 255, 255, 0.1);
}

.light {
  --bg: #f0f4ff;
  --card: #ffffff;
  --primary: #3b82f6;
  --primary-bold: #2563eb;
  --secondary: #8b5cf6;
  --secondary-bold: #7c3aed;
  --tertiary: #0ea5e9;
  --cooperate: #2563eb;
  --cooperate-end: #1d4ed8;
  --defect: #ea580c;
  --defect-end: #c2410c;
  --text: #0f172a;
  --text-muted: #475569;
  --border: #e2e8f0;
  --glass: rgba(255, 255, 255, 0.7);
  --glass-border: rgba(0, 0, 0, 0.08);
}

body {
  margin: 0;
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
}

button,
select {
  font: inherit;
}

/* Gameplay animations */
@keyframes fade-slide-up {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slide-down {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-slide-up {
  animation: fade-slide-up 300ms ease-out both;
}

.animate-slide-down {
  animation: slide-down 250ms ease-out both;
}
```

- [ ] **Step 2: Update tailwind.config.ts**

Replace the entire contents of `tailwind.config.ts` with:

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "var(--primary)",
        "primary-bold": "var(--primary-bold)",
        secondary: "var(--secondary)",
        "secondary-bold": "var(--secondary-bold)",
        tertiary: "var(--tertiary)",
        cooperate: "var(--cooperate)",
        defect: "var(--defect)",
        card: "var(--card)",
        surface: "var(--bg)",
      },
    },
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 3: Verify the app still builds**

Run: `npx next build 2>&1 | tail -5`
Expected: Build succeeds (page will look broken — that's fine, we'll fix components next)

- [ ] **Step 4: Commit**

```bash
git add src/app/globals.css tailwind.config.ts
git commit -m "feat: add Blue-Led Trio theme variables and tailwind config"
```

---

### Task 2: Layout, Font & ThemeToggle

**Files:**
- Create: `src/components/ThemeToggle.tsx`
- Modify: `src/app/layout.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Create ThemeToggle component**

Create `src/components/ThemeToggle.tsx`:

```tsx
"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light") {
      document.documentElement.classList.add("light");
      setIsLight(true);
    }
  }, []);

  function toggle() {
    const next = !isLight;
    setIsLight(next);
    if (next) {
      document.documentElement.classList.add("light");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.remove("light");
      localStorage.setItem("theme", "dark");
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="rounded-lg p-2 text-lg transition-colors hover:bg-[var(--glass)]"
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
    >
      {isLight ? "☀️" : "🌙"}
    </button>
  );
}
```

- [ ] **Step 2: Update layout.tsx with Inter font and navbar**

Replace the entire contents of `src/app/layout.tsx` with:

```tsx
import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ReactNode } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";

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
        <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <span className="text-lg font-extrabold text-primary">
            🧪 GameTheoryLab
          </span>
          <div className="flex items-center gap-6">
            <div className="flex gap-5 text-sm text-tertiary">
              <span>Missions</span>
              <span>Lab</span>
              <span>Glossary</span>
            </div>
            <ThemeToggle />
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Update page.tsx spacing**

Replace the entire contents of `src/app/page.tsx` with:

```tsx
import { HeroIntro } from "@/components/home/HeroIntro";
import { MiniDemoStrip } from "@/components/home/MiniDemoStrip";
import { PrisonersDilemmaGame } from "@/components/home/PrisonersDilemmaGame";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-8 px-6 py-6">
      <HeroIntro />
      <PrisonersDilemmaGame />
      <MiniDemoStrip />
    </main>
  );
}
```

- [ ] **Step 4: Verify the app builds and navbar renders**

Run: `npx next build 2>&1 | tail -5`
Expected: Build succeeds

- [ ] **Step 5: Commit**

```bash
git add src/components/ThemeToggle.tsx src/app/layout.tsx src/app/page.tsx
git commit -m "feat: add Inter font, navbar with ThemeToggle, update page spacing"
```

---

### Task 3: HeroIntro & IntroAccordion Restyling

**Files:**
- Modify: `src/components/home/HeroIntro.tsx`
- Modify: `src/components/home/IntroAccordion.tsx`

- [ ] **Step 1: Restyle HeroIntro**

Replace the entire contents of `src/components/home/HeroIntro.tsx` with:

```tsx
import { IntroAccordion } from "./IntroAccordion";

export function HeroIntro() {
  return (
    <section className="grid gap-6 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-8 backdrop-blur md:grid-cols-[1.4fr_0.8fr] md:items-start">
      <div className="space-y-4">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
          🔒 Interrogation room simulation
        </p>
        <h1 className="max-w-2xl text-4xl font-extrabold leading-tight">
          Play the Prisoner&apos;s Dilemma before anyone explains it to you. 🎮
        </h1>
        <p className="max-w-xl text-base leading-7 text-[var(--text-muted)]">
          Make one choice, see the consequence, then replay against different
          strategic personalities to feel why cooperation is fragile.
        </p>
      </div>
      <div className="space-y-4 rounded-xl bg-[var(--glass)] p-5 border border-[var(--glass-border)]">
        <button
          type="button"
          className="w-full rounded-xl bg-gradient-to-r from-primary-bold to-primary px-5 py-3 text-sm font-bold text-white shadow-lg shadow-primary-bold/25 transition hover:shadow-primary-bold/40"
        >
          Start interrogation
        </button>
        <IntroAccordion />
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Restyle IntroAccordion**

Replace the entire contents of `src/components/home/IntroAccordion.tsx` with:

```tsx
"use client";

import { useState } from "react";

export function IntroAccordion() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="w-full rounded-lg px-3 py-2 text-left text-sm text-tertiary transition-colors hover:bg-[var(--glass)]"
      >
        {open ? "▾" : "▸"} What is this?
      </button>
      {open ? (
        <p className="animate-slide-down px-3 pb-2 text-sm leading-6 text-[var(--text-muted)]">
          This is a play-first introduction to game theory. Make a choice,
          see the outcome, then unpack the strategy behind it.
        </p>
      ) : null}
    </div>
  );
}
```

- [ ] **Step 3: Verify build**

Run: `npx next build 2>&1 | tail -5`
Expected: Build succeeds

- [ ] **Step 4: Commit**

```bash
git add src/components/home/HeroIntro.tsx src/components/home/IntroAccordion.tsx
git commit -m "feat: restyle HeroIntro and IntroAccordion with Blue-Led theme"
```

---

### Task 4: RoundControls Styling

**Files:**
- Modify: `src/components/home/RoundControls.tsx`

- [ ] **Step 1: Restyle RoundControls with gradient buttons**

Replace the entire contents of `src/components/home/RoundControls.tsx` with:

```tsx
import type { Move } from "@/lib/game/types";

export function RoundControls({
  disabled,
  onChoose,
}: {
  disabled?: boolean;
  onChoose: (move: Move) => void;
}) {
  return (
    <div className="flex gap-3">
      <button
        type="button"
        disabled={disabled}
        onClick={() => onChoose("C")}
        className="flex-1 rounded-xl bg-gradient-to-r from-cooperate to-[var(--cooperate-end)] px-5 py-4 text-sm font-bold text-white shadow-lg shadow-cooperate/30 transition active:scale-95 disabled:opacity-40"
      >
        🤝 Cooperate
      </button>
      <button
        type="button"
        disabled={disabled}
        onClick={() => onChoose("D")}
        className="flex-1 rounded-xl bg-gradient-to-r from-defect to-[var(--defect-end)] px-5 py-4 text-sm font-bold text-white shadow-lg shadow-defect/30 transition active:scale-95 disabled:opacity-40"
      >
        🗡️ Defect
      </button>
    </div>
  );
}
```

- [ ] **Step 2: Verify build**

Run: `npx next build 2>&1 | tail -5`
Expected: Build succeeds

- [ ] **Step 3: Commit**

```bash
git add src/components/home/RoundControls.tsx
git commit -m "feat: style RoundControls with gradient cooperate/defect buttons"
```

---

### Task 5: ReplayPanel Styling

**Files:**
- Modify: `src/components/home/ReplayPanel.tsx`

- [ ] **Step 1: Restyle ReplayPanel as inline bar**

Replace the entire contents of `src/components/home/ReplayPanel.tsx` with:

```tsx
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
    <div className="flex items-center gap-3 rounded-xl border border-[var(--glass-border)] bg-[var(--glass)] px-4 py-3">
      <span className="text-xs text-[var(--text-muted)]">Playing against:</span>
      <select
        id="strategy-select"
        value={selectedStrategy}
        onChange={(event) =>
          onChangeStrategy(event.target.value as StrategyKey)
        }
        className="rounded-lg border border-[var(--glass-border)] bg-[var(--glass)] px-3 py-1.5 text-xs font-semibold text-secondary outline-none"
      >
        {Object.entries(strategyMap).map(([key, strategy]) => (
          <option key={key} value={key}>
            {strategy.label}
          </option>
        ))}
      </select>
      <button
        type="button"
        onClick={onReplay}
        className="ml-auto rounded-lg border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary transition hover:bg-primary/20"
      >
        ↻ Replay
      </button>
    </div>
  );
}
```

- [ ] **Step 2: Verify build**

Run: `npx next build 2>&1 | tail -5`
Expected: Build succeeds

- [ ] **Step 3: Commit**

```bash
git add src/components/home/ReplayPanel.tsx
git commit -m "feat: style ReplayPanel as glassmorphism inline bar"
```

---

### Task 6: RoundResultCard Styling with Animation

**Files:**
- Modify: `src/components/home/RoundResultCard.tsx`

- [ ] **Step 1: Restyle RoundResultCard with glassmorphism and fade-in animation**

Replace the entire contents of `src/components/home/RoundResultCard.tsx` with:

```tsx
import type { RoundResult } from "@/lib/game/types";

export function RoundResultCard({ result }: { result: RoundResult }) {
  return (
    <div
      className="animate-fade-slide-up rounded-2xl border border-primary/15 bg-primary/5 p-5"
      aria-live="polite"
    >
      <h3 className="text-base font-bold text-primary">
        🎉 {result.outcomeLabel}
      </h3>
      <p className="mt-1 text-sm text-[var(--text-muted)]">
        {result.resultSummary}
      </p>
      <div className="mt-4 flex gap-3">
        <div className="flex-1 rounded-xl bg-primary/10 py-3 text-center">
          <div className="text-2xl font-extrabold text-primary">
            +{result.playerPayoff}
          </div>
          <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            You
          </div>
        </div>
        <div className="flex-1 rounded-xl bg-secondary/10 py-3 text-center">
          <div className="text-2xl font-extrabold text-secondary">
            +{result.aiPayoff}
          </div>
          <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            AI
          </div>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify build**

Run: `npx next build 2>&1 | tail -5`
Expected: Build succeeds

- [ ] **Step 3: Commit**

```bash
git add src/components/home/RoundResultCard.tsx
git commit -m "feat: style RoundResultCard with glassmorphism and fade-in animation"
```

---

### Task 7: ExplanationPanel Styling with Animation

**Files:**
- Modify: `src/components/home/ExplanationPanel.tsx`

- [ ] **Step 1: Restyle ExplanationPanel with bullet points and slide-down**

Replace the entire contents of `src/components/home/ExplanationPanel.tsx` with:

```tsx
import { createRoundExplanation } from "@/lib/game/createRoundExplanation";
import type { RoundResult } from "@/lib/game/types";

export function ExplanationPanel({ result }: { result: RoundResult }) {
  const explanation = createRoundExplanation(result);

  return (
    <div className="animate-slide-down rounded-2xl border border-tertiary/10 bg-[var(--glass)] p-5">
      <h3 className="mb-3 text-sm font-bold">💡 Why did this happen?</h3>
      <div className="space-y-2">
        <div className="flex items-start gap-2">
          <span className="mt-0.5 text-xs text-primary">▸</span>
          <p className="text-sm text-[var(--text-muted)]">
            {explanation.whatYouChose}
          </p>
        </div>
        <div className="flex items-start gap-2">
          <span className="mt-0.5 text-xs text-secondary">▸</span>
          <p className="text-sm text-[var(--text-muted)]">
            {explanation.whatTheyChose}
          </p>
        </div>
        <div className="flex items-start gap-2">
          <span className="mt-0.5 text-xs text-tertiary">▸</span>
          <p className="text-sm text-[var(--text-muted)]">
            {explanation.whyItHappened}
          </p>
        </div>
        <div className="flex items-start gap-2">
          <span className="mt-0.5 text-xs text-[var(--text-muted)]">▸</span>
          <p className="text-sm text-[var(--text-muted)]">
            {explanation.pattern}
          </p>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify build**

Run: `npx next build 2>&1 | tail -5`
Expected: Build succeeds

- [ ] **Step 3: Commit**

```bash
git add src/components/home/ExplanationPanel.tsx
git commit -m "feat: style ExplanationPanel with colored bullets and slide-down animation"
```

---

### Task 8: PrisonersDilemmaGame Section Spacing & Inline Button

**Files:**
- Modify: `src/components/home/PrisonersDilemmaGame.tsx`

- [ ] **Step 1: Add section padding, gap, and restyle the "why" button**

Replace the entire contents of `src/components/home/PrisonersDilemmaGame.tsx` with:

```tsx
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
  const [previousPlayerMove, setPreviousPlayerMove] = useState<Move | null>(
    null,
  );
  const [result, setResult] = useState<RoundResult | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  function playRound(playerMove: Move) {
    const opponentMove = strategies[selectedStrategy].decide({
      previousPlayerMove,
    });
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
    <section className="space-y-5 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-8 backdrop-blur">
      <RoundControls onChoose={playRound} />
      <ReplayPanel
        selectedStrategy={selectedStrategy}
        onChangeStrategy={(value) => {
          setSelectedStrategy(value);
          setResult(null);
          setShowExplanation(false);
        }}
        onReplay={resetRound}
      />
      {result ? (
        <div className="space-y-4">
          <RoundResultCard result={result} />
          {!showExplanation ? (
            <button
              type="button"
              className="text-sm font-semibold text-tertiary transition hover:text-primary"
              onClick={() => setShowExplanation(true)}
            >
              💡 Why did this happen?
            </button>
          ) : null}
          {showExplanation ? <ExplanationPanel result={result} /> : null}
        </div>
      ) : null}
    </section>
  );
}
```

- [ ] **Step 2: Verify build**

Run: `npx next build 2>&1 | tail -5`
Expected: Build succeeds

- [ ] **Step 3: Commit**

```bash
git add src/components/home/PrisonersDilemmaGame.tsx
git commit -m "feat: add section spacing and inline 'why' button to game component"
```

---

### Task 9: MiniDemoStrip Restyling

**Files:**
- Modify: `src/components/home/MiniDemoStrip.tsx`

- [ ] **Step 1: Restyle MiniDemoStrip with glassmorphism cards and emojis**

Replace the entire contents of `src/components/home/MiniDemoStrip.tsx` with:

```tsx
const demos = [
  {
    emoji: "🌊",
    title: "Shared resource crunch",
    summary: "See how a common pool shrinks when everyone grabs too much.",
    accentClass: "text-primary",
    borderClass: "border-primary/10",
    bgClass: "bg-primary/5",
  },
  {
    emoji: "💰",
    title: "Fair split test",
    summary: "Preview how people react when an offer feels unfair.",
    accentClass: "text-secondary",
    borderClass: "border-secondary/10",
    bgClass: "bg-secondary/5",
  },
  {
    emoji: "🦅",
    title: "Hawk vs Dove glimpse",
    summary: "Watch aggression and restraint push against each other.",
    accentClass: "text-tertiary",
    borderClass: "border-tertiary/10",
    bgClass: "bg-tertiary/5",
  },
];

export function MiniDemoStrip() {
  return (
    <section className="space-y-5 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-8 backdrop-blur">
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
          🚀 Future previews
        </p>
        <h2 className="text-2xl font-extrabold">Coming next in the lab</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {demos.map((demo) => (
          <article
            key={demo.title}
            className={`rounded-xl border ${demo.borderClass} ${demo.bgClass} p-5`}
          >
            <div className="mb-2 text-2xl">{demo.emoji}</div>
            <h3 className={`text-base font-bold ${demo.accentClass}`}>
              {demo.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
              {demo.summary}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify build**

Run: `npx next build 2>&1 | tail -5`
Expected: Build succeeds

- [ ] **Step 3: Commit**

```bash
git add src/components/home/MiniDemoStrip.tsx
git commit -m "feat: restyle MiniDemoStrip with glassmorphism and color-coded cards"
```

---

### Task 10: Final Verification & Visual Check

- [ ] **Step 1: Run full build**

Run: `npx next build 2>&1 | tail -10`
Expected: Build succeeds with no errors

- [ ] **Step 2: Run existing tests**

Run: `npx vitest run 2>&1 | tail -20`
Expected: All existing tests pass

- [ ] **Step 3: Start dev server and visually verify**

Run: `npx next dev &`
Check: Open http://localhost:3000 and verify:
- Dark theme loads by default
- Navbar shows logo, nav links, 🌙 toggle
- Hero section styled with blue accent
- Cooperate/Defect buttons show gradients with emoji
- Clicking a button shows result card with fade-in animation
- Score pills show blue (you) and violet (AI)
- "Why did this happen?" link expands explanation with slide-down
- ReplayPanel shows styled select + replay button
- Mini demo cards show 3 color-coded glassmorphism cards
- Clicking 🌙 switches to light mode, persists on reload

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "feat: complete Blue-Led Trio UI redesign"
```

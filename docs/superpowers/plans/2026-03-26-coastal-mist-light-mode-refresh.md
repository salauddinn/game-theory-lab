# Coastal Mist Light Mode Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refresh the existing light mode so it keeps soft, easy-on-the-eyes surfaces while replacing the purple accent system with calmer blue-and-teal accents.

**Architecture:** Keep the change scoped to semantic CSS custom properties in `src/app/globals.css`. Add one regression test that reads the stylesheet and locks in the intended `.light` token values while also asserting the dark `:root` block remains unchanged, then update only the light-mode token block to satisfy that test.

**Tech Stack:** Next.js 15, React 19, Tailwind CSS 3, TypeScript, Vitest

**Spec:** `docs/superpowers/specs/2026-03-26-coastal-mist-light-mode-design.md`

---

## File Structure

| File | Responsibility |
|------|---------------|
| `src/app/globals.css` | Source of truth for dark and light theme CSS variables |
| `tests/unit/app/globals-theme.test.ts` | Regression test that locks in the approved light-mode palette and protects dark-mode tokens |

---

### Task 1: Add a Theme Token Regression Test

**Files:**
- Create: `tests/unit/app/globals-theme.test.ts`
- Modify: none
- Test: `tests/unit/app/globals-theme.test.ts`

- [ ] **Step 1: Write the failing test**

Create `tests/unit/app/globals-theme.test.ts` with:

```ts
import { readFileSync } from "node:fs";
import path from "node:path";

function getBlock(css: string, selector: string) {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) {
    return "";
  }

  const end = css.indexOf("}", start);
  return css.slice(start, end + 1);
}

describe("theme tokens", () => {
  const css = readFileSync(
    path.resolve(process.cwd(), "src/app/globals.css"),
    "utf8",
  );

  it("keeps the approved dark theme tokens unchanged", () => {
    const rootBlock = getBlock(css, ":root");

    expect(rootBlock).toContain("--bg: #0f172a;");
    expect(rootBlock).toContain("--secondary: #a78bfa;");
    expect(rootBlock).toContain("--secondary-bold: #8b5cf6;");
    expect(rootBlock).toContain("--glass: rgba(255, 255, 255, 0.05);");
  });

  it("uses the Coastal Mist light-mode palette", () => {
    const lightBlock = getBlock(css, ".light");

    expect(lightBlock).toContain("--bg: #edf6f7;");
    expect(lightBlock).toContain("--card: #fbfeff;");
    expect(lightBlock).toContain("--primary: #1d7fd8;");
    expect(lightBlock).toContain("--primary-bold: #1666b0;");
    expect(lightBlock).toContain("--secondary: #1fa6a4;");
    expect(lightBlock).toContain("--secondary-bold: #178885;");
    expect(lightBlock).toContain("--tertiary: #4aa8bf;");
    expect(lightBlock).toContain("--cooperate: #1d7fd8;");
    expect(lightBlock).toContain("--cooperate-end: #1666b0;");
    expect(lightBlock).toContain("--defect: #ea580c;");
    expect(lightBlock).toContain("--defect-end: #c2410c;");
    expect(lightBlock).toContain("--text: #10253a;");
    expect(lightBlock).toContain("--text-muted: #4e677b;");
    expect(lightBlock).toContain("--border: #cfe0e6;");
    expect(lightBlock).toContain("--glass: rgba(255, 255, 255, 0.78);");
    expect(lightBlock).toContain("--glass-border: rgba(73, 115, 140, 0.16);");
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npx vitest run tests/unit/app/globals-theme.test.ts`

Expected: FAIL because the current `.light` block still contains the older blue/violet values instead of the approved blue/teal Coastal Mist values.

---

### Task 2: Refresh the Light-Mode Tokens in `globals.css`

**Files:**
- Modify: `src/app/globals.css`
- Test: `tests/unit/app/globals-theme.test.ts`

- [ ] **Step 1: Update only the `.light` CSS variable block**

Replace the current `.light` block in `src/app/globals.css` with:

```css
.light {
  --bg: #edf6f7;
  --card: #fbfeff;
  --primary: #1d7fd8;
  --primary-bold: #1666b0;
  --secondary: #1fa6a4;
  --secondary-bold: #178885;
  --tertiary: #4aa8bf;
  --cooperate: #1d7fd8;
  --cooperate-end: #1666b0;
  --defect: #ea580c;
  --defect-end: #c2410c;
  --text: #10253a;
  --text-muted: #4e677b;
  --border: #cfe0e6;
  --glass: rgba(255, 255, 255, 0.78);
  --glass-border: rgba(73, 115, 140, 0.16);
}
```

- [ ] **Step 2: Run the targeted regression test**

Run: `npx vitest run tests/unit/app/globals-theme.test.ts`

Expected: PASS with both tests green.

- [ ] **Step 3: Run the full automated test suite**

Run: `npm test -- --run`

Expected: PASS with the existing component and game-logic tests still green.

- [ ] **Step 4: Verify the theme manually in the browser**

Run: `npm run dev`

Manual checks:
- Toggle from dark mode to light mode using the existing theme switcher
- Confirm dark mode still matches the current production look
- Confirm the light page background stays soft and cool instead of bright white
- Confirm blue is used for primary actions and emphasis
- Confirm teal replaces purple in supporting accents
- Confirm orange defect actions remain clearly distinguishable against the softened light surfaces

- [ ] **Step 5: Commit**

```bash
git add src/app/globals.css tests/unit/app/globals-theme.test.ts
git commit -m "feat: refresh light mode with coastal mist palette"
```

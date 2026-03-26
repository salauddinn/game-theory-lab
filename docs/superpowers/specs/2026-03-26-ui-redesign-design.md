# UI Redesign — Ocean Night (Blue-Led Trio)

## Summary

Redesign the GameTheoryLab homepage UI from the current unstyled parchment/serif theme to a modern dark playful design with a blue-violet-sky blue color system, glassmorphism cards, dark/light mode toggle, and gameplay-only animations.

## Design Decisions

- **Style:** Playful dark — glassmorphism, emojis, rounded shapes, bold weights
- **Font:** Inter (sans-serif), replaces Georgia/serif
- **Dark/Light mode:** Toggle in navbar, preference saved in localStorage

## Color System

### Dark Mode (Default)

| Role | Color | Hex |
|------|-------|-----|
| Page background | Dark navy | `#0f172a` |
| Card/panel background | Slate | `#1e293b` |
| Primary (buttons, headings, your scores) | Electric Blue | `#60a5fa` / `#3b82f6` |
| Secondary (AI elements, opponent info) | Violet | `#a78bfa` / `#8b5cf6` |
| Tertiary (nav links, labels, hints) | Light Blue | `#7dd3fc` |
| Cooperate button gradient | Blue | `#3b82f6 → #2563eb` |
| Defect button gradient | Orange | `#f97316 → #ea580c` |
| Text primary | Near-white | `#f0f0ff` |
| Text secondary | White/45% | `rgba(255,255,255,0.45)` |
| Borders | White/8-12% | `rgba(255,255,255,0.08)` |

### Light Mode

| Role | Color | Hex |
|------|-------|-----|
| Page background | Light blue-white | `#f0f4ff` |
| Card/panel background | White | `#ffffff` |
| Primary | Blue (darker) | `#3b82f6` / `#2563eb` |
| Secondary | Violet (darker) | `#8b5cf6` / `#7c3aed` |
| Tertiary | Blue | `#0ea5e9` |
| Cooperate button gradient | Blue | `#2563eb → #1d4ed8` |
| Defect button gradient | Orange | `#ea580c → #c2410c` |
| Text primary | Dark navy | `#0f172a` |
| Text secondary | Slate | `#475569` |
| Borders | Gray | `#e2e8f0` |

## Component Changes

### 1. `globals.css`
- Replace parchment CSS variables with new color system using `--primary`, `--secondary`, `--tertiary`, `--bg`, `--card`, `--text`, `--text-muted`, `--border`, `--cooperate`, `--defect`
- Dark mode as default `:root`, light mode under `.light` or `:root:not(.dark)` 
- Remove serif font-family, parchment background gradients
- Keep the `section` border-radius pattern but update colors

### 2. `tailwind.config.ts`
- Enable `darkMode: 'class'`
- Extend colors with semantic names: `primary`, `secondary`, `tertiary`, `cooperate`, `defect`

### 3. `layout.tsx`
- Import Inter from `next/font/google`
- Add `dark` class to `<html>` by default
- Add `<ThemeToggle />` as a navbar in the body

### 4. `page.tsx`
- Change `max-w-6xl` → `max-w-4xl` (narrower, more focused)
- Update `gap-10` → `gap-8`
- Update background for dark theme

### 5. `HeroIntro.tsx`
- Restyle with new palette: blue badge, blue-tinted gradient accent
- Update text colors to light-on-dark
- Update "Start interrogation" button to blue gradient
- Style IntroAccordion container with glassmorphism

### 6. `RoundControls.tsx` (currently unstyled)
- Two gradient buttons side by side with `gap-3`
- Cooperate: blue gradient + 🤝 emoji + glow shadow
- Defect: orange gradient + 🗡️ emoji + glow shadow
- Rounded-xl, bold font, white text
- Active state: `scale-95` press effect (gameplay animation)

### 7. `ReplayPanel.tsx` (currently unstyled)
- Inline flex bar with glassmorphism background
- Styled `<select>` with dark bg, violet text, custom appearance
- "Replay" button with blue outline/tint
- Padding `p-4`, rounded-xl

### 8. `RoundResultCard.tsx` (currently unstyled)
- Glassmorphism card with blue-tinted border
- Outcome label in primary blue, bold
- Summary text in muted white
- Score pills: your score in blue bg, AI score in violet bg
- Gameplay animation: fade-in + slide-up on appear

### 9. `ExplanationPanel.tsx` (currently unstyled)
- Dark glassmorphism card with light-blue-tinted border
- "Why did this happen?" heading with 💡 emoji
- Bullet points with colored markers: blue for player, violet for AI
- Gameplay animation: slide-down reveal

### 10. `IntroAccordion.tsx` (currently unstyled)
- Styled toggle button with glassmorphism
- Smooth height transition on open/close
- Text in muted light blue

### 11. `MiniDemoStrip.tsx`
- Update colors to new palette
- Each card gets glassmorphism: `bg-white/5 border border-white/8 backdrop-blur`
- Emoji icons for each demo
- Alternating accent colors (blue, violet, light blue) for card titles

### 12. `PrisonersDilemmaGame.tsx`
- Add `p-8` padding and `space-y-6` gap to section
- Move "Why did this happen?" button inline below result card, styled as text link

### 13. New: `components/ThemeToggle.tsx`
- 🌙/☀️ toggle button
- Toggles `dark` class on `<html>`
- Reads/saves preference to `localStorage`
- Placed in a simple navbar at top of layout

## Animations (Gameplay Only)

| Element | Animation | Trigger |
|---------|-----------|---------|
| RoundResultCard | fade-in + slide-up (300ms ease-out) | On result appear |
| Score numbers | CSS count-up or instant pop | On result appear |
| ExplanationPanel | slide-down (250ms ease-out) | On "why" click |
| Cooperate/Defect buttons | scale(0.95) → scale(1) (150ms) | On click |

No animations on: page load, navigation, hero, mini demo cards, theme toggle, dropdown changes.

## Files Changed

| File | Action |
|------|--------|
| `src/app/globals.css` | Rewrite CSS variables + body styles |
| `tailwind.config.ts` | Add colors, enable dark mode |
| `src/app/layout.tsx` | Add Inter font, dark class, navbar with ThemeToggle |
| `src/app/page.tsx` | Update spacing |
| `src/components/home/HeroIntro.tsx` | Restyle |
| `src/components/home/RoundControls.tsx` | Add full styling |
| `src/components/home/ReplayPanel.tsx` | Add full styling |
| `src/components/home/RoundResultCard.tsx` | Add full styling + animation |
| `src/components/home/ExplanationPanel.tsx` | Add full styling + animation |
| `src/components/home/IntroAccordion.tsx` | Add full styling |
| `src/components/home/MiniDemoStrip.tsx` | Update colors/styling |
| `src/components/home/PrisonersDilemmaGame.tsx` | Add padding/gap, restyle button |
| `src/components/ThemeToggle.tsx` | **New** — dark/light toggle |

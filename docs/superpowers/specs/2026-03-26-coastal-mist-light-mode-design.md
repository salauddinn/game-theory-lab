# Coastal Mist Light Mode Refresh

## Summary

Adjust the existing light theme so it keeps the current calm, readable surfaces while replacing the purple accent system with a softer blue-and-teal palette. The goal is to make light mode feel more intentional and colorful without becoming bright, harsh, or fatiguing.

## Goals

- Keep light mode easy on the eyes
- Preserve the current dark-mode design unchanged
- Keep page background and card surfaces soft rather than stark white
- Move most of the extra color into buttons, badges, highlights, and small UI accents
- Replace light-mode violet accents with teal so the palette feels calmer and more cohesive

## Non-Goals

- Redesigning layouts or component structure
- Changing gameplay behavior or animations
- Reworking dark mode colors
- Introducing loud gradients or high-saturation backgrounds in light mode

## Design Direction

The light theme should feel like a softer extension of the current ocean-inspired brand:

- Background: pale blue-gray with low contrast
- Cards and glass panels: near-white with subtle cool tinting
- Primary accent: ocean blue for calls to action and key highlights
- Secondary accent: teal for supporting emphasis and informational accents
- Danger/defect accent: keep orange for gameplay clarity, but ensure it sits against calmer surfaces
- Text: dark navy for primary copy, muted slate-blue for supporting text

This preserves the current readability while making the accent system feel less generic and less purple-heavy.

## Color System

### Light Mode Tokens

| Role | Direction | Target Feel |
|------|-----------|-------------|
| `--bg` | Pale mist blue-gray | Calm page backdrop |
| `--card` | Soft near-white | Clean card surface without glare |
| `--primary` | Ocean blue | Main actions and strong emphasis |
| `--primary-bold` | Deeper ocean blue | Hover/pressed states and stronger highlights |
| `--secondary` | Soft teal | Supporting accents, labels, and panel emphasis |
| `--secondary-bold` | Deeper teal | Hover/active states for teal accents |
| `--tertiary` | Blue-teal bridge tone | Small decorative/highlight text |
| `--cooperate` / `--cooperate-end` | Blue gradient | Keep cooperate action clearly positive and prominent |
| `--defect` / `--defect-end` | Orange gradient | Preserve gameplay clarity and contrast |
| `--text` | Dark navy | Comfortable body and heading text |
| `--text-muted` | Slate-blue | Secondary descriptions and helper copy |
| `--border` | Cool light blue-gray | Low-contrast separators |
| `--glass` | Translucent cool white | Soft glassmorphism surface |
| `--glass-border` | Subtle cool outline | Glass panel definition |

### Token Intent

- Surfaces stay restrained. They should not become noticeably brighter than the current light mode.
- Accent saturation should increase relative to the current light palette, but only in interactive and highlight roles.
- Teal replaces violet anywhere light mode currently uses `--secondary` and `--secondary-bold`.
- Orange remains for defect states because it encodes a different gameplay meaning than blue/teal.

## Component Impact

### `src/app/globals.css`

- Update only the `.light` CSS custom properties
- Keep dark-mode `:root` tokens unchanged
- Shift the light-mode accent palette from blue/violet to blue/teal
- Keep body background and text bindings as they are today

### Existing components that inherit the new tokens

The current implementation already reads semantic tokens for most UI styling. Once the light-mode token values change, these components should automatically pick up the refreshed palette without structural edits:

- `HeroIntro`
- `MiniDemoStrip`
- `RoundControls`
- `ReplayPanel`
- `RoundResultCard`
- `ExplanationPanel`
- `IntroAccordion`
- `PrisonersDilemmaGame`
- `ThemeToggle`

## Visual Rules

- Backgrounds and cards should remain soft and low-glare
- Blue should carry primary CTAs, score emphasis, and main interactive focus
- Teal should appear in secondary chips, labels, supporting accents, and decorative emphasis
- Borders should stay subtle so the page does not feel outlined everywhere
- Glass panels should remain readable in light mode and not wash out text
- Accent use should be visible but controlled; the page should not read as “bright theme”

## Testing

- Verify the default dark mode still renders identically
- Toggle into light mode and confirm the new colors apply consistently
- Check readability of body text, muted text, and controls in light mode
- Confirm blue and teal accents appear in the intended roles without reducing gameplay clarity
- Confirm orange defect styling still contrasts cleanly against the softened light surfaces

## Implementation Notes

- This is a token refresh, not a component rewrite
- Prefer updating the existing `.light` variable block only unless a specific component exposes a token misuse during verification
- If any component still hard-codes a conflicting accent for light mode, fix that component narrowly rather than expanding scope

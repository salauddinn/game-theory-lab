# Design: Progressive Disclosure for Missions

## Overview
Currently, all mission panels (Story, Objective, Play, Result, Explain, Future Use) are visible immediately when the user lands on the page. This is overwhelming and hurts the learning experience, as users can read the "answers" (the explanation of the game) before actually playing the game. 

We will implement a Progressive Disclosure ("Scroll-Reveal") pattern where lower panels are visually locked (blurred, disabled) until the user completes the action in the panel above.

## Approach: State-Driven Unlock Reveal

We will introduce a `MissionProgress` state to the `MissionShell` component.

### States
1. `UNPLAYED`: Initial state. 
   - Visible: Story, Objective, Your Move (Play Surface). 
   - Locked: What Happened (Result), The Big Idea (Explain), Where You See This, Go Deeper.
2. `PLAYED`: User has interacted with the Play Surface and generated a result.
   - Visible: All previous panels + What Happened (Result).
   - Locked: The Big Idea, Where You See This, Go Deeper.
   - Mechanism: The Play Surface passes an `onComplete` callback back up to the `MissionShell` (or via a shared context/zustand store) to trigger this state.
3. `EXPLAINED`: User clicks "Show Explanation" or scrolls down after reading the Result.
   - Visible: All panels.

### Visual Design
Locked panels remain in the DOM so the scroll height is stable, but they receive a glassmorphism blur effect and a padlock icon.
```css
.locked-panel {
  filter: blur(8px);
  pointer-events: none;
  opacity: 0.6;
  user-select: none;
}
```

### Technical Implementation
We can use a React Context (`MissionStateContext`) wrapped around `MissionShell` to avoid prop drilling, or just simple state in `MissionShell` if we update the `playSurface` components to receive an `onComplete` prop that they call when the user interacts. 

#### Proposed API Update
Modify `MissionShellProps` to manage internal state or accept an external progress state. 

```tsx
// Example of how the Play surfaces will notify the shell:
<TrustFallPlaySurface onComplete={() => setProgress("PLAYED")} />
```

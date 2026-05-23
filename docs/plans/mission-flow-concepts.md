# Mission UI Concepts

Here are two structural approaches for making the missions step-by-step instead of showing everything at once.

## Option A: The Step-by-Step Wizard (Linear)

This approach isolates the user's focus completely. They only see the current step, with a progress bar at the top indicating where they are in the mission.

```text
 ╭──────────────────────────────────────────────────────────╮
 │  MISSION: THE TRUST FALL                                 │
 │  Step 2 of 4  [████████░░░░░░░░░░░░]                     │
 ├──────────────────────────────────────────────────────────┤
 │                                                          │
 │  [The Story Text is Here]                                │
 │                                                          │
 │  [The Play Surface is Here]                              │
 │                                                          │
 │             [ I've Made My Choice → ]                    │
 │                                                          │
 ╰──────────────────────────────────────────────────────────╯
```

**How it works:**
1. **Screen 1:** Only shows the "Story" and "Objective". The user clicks "Next: Play".
2. **Screen 2:** Shows the "Your Move" (Play Surface). The user interacts with the game. Once they finish a round, they click "Next: See Result".
3. **Screen 3:** Shows "What Happened" and "The Big Idea" (the explanation). The user clicks "Next: Wrap up".
4. **Screen 4:** Shows "Where You See This" and "Go Deeper".

**Pros:** Completely removes distractions. Feels very much like a structured lesson or a quiz app.
**Cons:** You lose context. You can't see the story while looking at the result unless you click the "Back" button.

---

## Option B: The Scroll-Reveal (Progressive Unlock)

This approach keeps everything on one long page, but the upcoming sections are visually locked (greyed out, blurred, or hidden altogether) until you act.

```text
 ╭──────────────────────────────────────────────────────────╮
 │  MISSION: THE TRUST FALL                                 │
 ├──────────────────────────────────────────────────────────┤
 │  📖 THE STORY                                            │
 │  [Full story is visible here]                            │
 │                                                          │
 │  🎯 OBJECTIVE                                            │
 │  [Objective is visible here]                             │
 │                                                          │
 │  ⬇️ Scroll Down ⬇️                                         │
 ├──────────────────────────────────────────────────────────┤
 │  🎮 YOUR MOVE                                            │
 │  [Play surface is active]                                │
 │                                                          │
 │  [User clicks "Defect"]                                  │
 ├──────────────────────────────────────────────────────────┤
 │                                                          │
 │  (Unlocks instantly after clicking Defect)               │
 │                                                          │
 │  📊 WHAT HAPPENED                                        │
 │  [Result is revealed]                                    │
 │                                                          │
 │  [ I Understand → ]                                      │
 ├──────────────────────────────────────────────────────────┤
 │                                                          │
 │  (Unlocks after clicking "I Understand")                 │
 │                                                          │
 │  💡 THE BIG IDEA                                         │
 │  [Explanation is revealed]                               │
 │                                                          │
 ╰──────────────────────────────────────────────────────────╯
```

**How it works:**
1. The user lands on the page and sees the story, objective, and the play surface.
2. The panels below the play surface literally do not exist yet (or are blurred out with a padlock icon).
3. The moment the user plays their first round, the "What Happened" panel slides in smoothly from below.
4. It includes a button saying "Show Explanation". Clicking it slides in the final panels.

**Pros:** You maintain the full context of the story above. It feels dynamic, modern, and highly interactive.
**Cons:** Requires slightly more complex state management in the React component.

---

Which approach feels more like the experience you want for the game theory lab?

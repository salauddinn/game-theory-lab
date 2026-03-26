# GameTheoryLab Frontend-Only MVP Design

Date: 2026-03-26
Topic: Frontend-only MVP
Status: Implemented

## Implementation Status

This design has already been implemented in the current codebase as the homepage-first MVP.

Implemented scope:
- Homepage at `/` as the primary product surface
- Hero intro with optional context accordion
- Playable Prisoner's Dilemma round flow
- Replay controls with switchable AI personalities
- Round result card plus explanation panel
- Future-concept mini-demo strip

Still not implemented from broader product docs:
- Missions flow and mission pages
- Laboratory sandbox page
- Glossary page
- Multiplayer, accounts, leaderboards, backend systems

## Summary

This MVP is a homepage-first experience for learning game theory through play. The product centers on one polished, fully playable Prisoner's Dilemma interrogation tutorial on the homepage, followed by replay options against simple AI personalities and a short explanation flow triggered by a `Why did this happen?` button after each round.

The MVP should feel easy to use, easy to understand, and polished enough to make a strong first impression. It should avoid the complexity of a multi-page product, multiplayer system, backend, accounts, or full mission structure. Future game ideas should appear only as tiny mini-demos that hint at expansion without pretending those experiences are fully built.

## Goals

- Let a new user understand the product within seconds.
- Make the homepage itself the core product experience.
- Teach the Prisoner's Dilemma through direct interaction before explanation.
- Support replay against different AI personalities to encourage experimentation.
- Keep the implementation clean, readable, and expandable for future missions.

## Non-Goals

- Multiplayer, authentication, leaderboards, or user accounts
- Backend APIs or persistent storage
- Full mission map, full lab, or dedicated game pages for multiple concepts
- Large educational essays or heavy academic framing
- Full simulations for the future game concepts shown in previews

## Product Direction

Three product directions were considered:

1. Homepage is the game
2. Marketing-first homepage with game second
3. Experiment-first homepage

The selected direction is `homepage is the game` because it best matches the desired product qualities: instant understanding, low friction, strong polish, and a play-first learning experience.

## User Experience Flow

The homepage at `/` is the primary experience. A new user lands on a polished hero section that frames the classic Prisoner's Dilemma interrogation in plain language and quickly invites them to play. A small accordion near the top answers a simple question like `What is this?` or `What am I learning?` for users who want context, but the accordion stays collapsed by default so the page remains lightweight.

The main tutorial is a short playable interrogation loop:

1. The user chooses `Cooperate` or `Defect`.
2. The AI opponent chooses its move.
3. The UI reveals the round result with plain-language outcome feedback.
4. The page offers replay options and a `Why did this happen?` explanation action.

After the first round, the experience opens into replay rather than ending. Users can replay against the same AI, switch to another AI personality, and inspect explanations after each completed round. The experience should feel like `play first, understand second, explore more if curious`.

Below the main tutorial, the homepage includes a strip of tiny mini-demos for future concepts. These previews should communicate that the product can grow beyond the Prisoner's Dilemma while keeping the actual MVP focused.

## Pages and Scope

### In MVP

- `/`
  - Homepage hero and instant-play tutorial
  - Optional introductory accordion
  - Replay options against AI personalities
  - `Why did this happen?` explanation flow
  - Mini-demo strip for future concepts

### Optional in MVP only if it simplifies the homepage

- `/glossary` or `/about-game-theory`
  - Plain-English definitions
  - No heavy textbook writing

### Explicitly deferred

- `/missions`
- `/lab`
- `/missions/[id]`
- Multiplayer pages
- Account pages
- Leaderboards
- Full pages for future games

The rule is: support pages may exist only if they make the homepage cleaner. They must not expand the MVP into a larger product prematurely.

## Main Content Blocks

The homepage should be composed from focused sections instead of one large component.

### HeroIntro

- Short framing of the interrogation scenario
- Primary call to action to start playing
- Small collapsed accordion for optional context

### PrisonersDilemmaGame

- The main play surface for the current round
- Clear action buttons for `Cooperate` and `Defect`
- Immediate result reveal after a round resolves

### ReplayPanel

- Replay current setup
- Switch between simple AI personalities
- Encourage lightweight experimentation after the first round

### ExplanationPanel

- Opened through `Why did this happen?`
- Shows a short layered breakdown of the most recent completed round

### MiniDemoStrip

- Tiny previews for future concepts
- Separate from the main tutorial state
- Not full gameplay

## Architecture

The UI layer and game logic layer must stay separate.

### UI responsibilities

- Render the tutorial and surrounding homepage content
- Capture user choices
- Show the latest result, replay controls, and explanations
- Manage presentational state such as accordion visibility and currently selected AI personality

### Game logic responsibilities

- Resolve moves through the Prisoner's Dilemma payoff table
- Compute round outcomes and payoff text
- Provide explanation inputs for the UI
- Encapsulate AI strategy behavior

This separation keeps the homepage readable and makes future expansion easier.

## Game Engine Shape

The core engine can stay intentionally small in MVP. It only needs to power the Prisoner's Dilemma round flow.

Suggested responsibilities:

- Accept the user move and selected AI personality
- Produce the AI move
- Resolve the payoff pair
- Return a compact result object

Suggested result object fields:

- `playerMove`
- `aiMove`
- `playerPayoff`
- `aiPayoff`
- `outcomeLabel`
- `resultSummary`
- `strategyTags`

The exact TypeScript shape can be refined during planning, but the output should stay compact and easy for the UI to consume.

## AI Personalities

The MVP should support a few simple personalities that create different replay experiences without adding too much complexity.

Recommended initial set:

- `Always Cooperate`
- `Always Defect`
- `Tit for Tat`
- `Random`

Each personality should expose one small decision interface so new strategies can be added later without rewriting the homepage flow.

## Data Flow

1. The user selects `Cooperate` or `Defect`.
2. The selected AI personality generates its move.
3. The engine resolves both moves through the Prisoner's Dilemma payoff table.
4. The engine returns a compact result object.
5. The homepage updates to show:
   - Round result
   - Payoff outcome
   - Replay actions
   - `Why did this happen?` entry point

The explanation panel should always be based on the latest completed round and should never show stale or empty content.

## Learning Flow

The educational experience should be layered and tied to the user's actual last round rather than showing generic theory paragraphs.

Each explanation should cover:

1. What the user chose
2. What the AI chose
3. Why that combination produced this outcome
4. What strategic pattern the round demonstrates

For example, if the user defects while the opponent cooperates, the explanation should connect the immediate reward to the broader tension between individual incentive and shared trust.

The explanation should stay short, plain-English, and grounded in the round the user just played.

## Mini-Demo Strip

The mini-demo strip is a teaser layer, not a second product.

Requirements:

- Each mini-demo is visually small and self-contained
- Each mini-demo communicates one concept quickly
- Each mini-demo has one short supporting sentence
- Mini-demos do not depend on the main tutorial state
- Mini-demos failing must not break the core homepage tutorial

Possible concepts include:

- Shared resource depletion
- Bargaining or fairness
- Aggression vs restraint

Implementation may use small bespoke UI snippets instead of a generalized engine for MVP.

## Error Handling and Resilience

The MVP should feel dependable even though it is small.

### Required guardrails

- Replaying a round must always reset the relevant result state cleanly.
- Switching AI personalities must not leave stale explanations on screen.
- The explanation panel must reflect only the latest completed round.
- If there is no completed round yet, explanation UI should be hidden or disabled.
- Optional content such as the accordion or glossary must never block gameplay.
- A mini-demo issue must not break the main tutorial surface.

### Failure handling philosophy

The core path is:

1. Load homepage
2. Play one round
3. Replay or change AI
4. Open explanation

That path must remain stable even if optional or secondary UI sections fail.

## Quality, Readability, and Guidelines

The implementation should optimize for readability and maintainability, not just speed of completion.

### Code guidelines

- Keep homepage sections split into focused components.
- Keep game logic outside presentation components.
- Prefer small, clearly named functions over clever abstractions.
- Keep explanation generation data-driven from round results.
- Avoid mixing mini-demo state with main tutorial state.
- Prefer plain-English copy in the UI and in explanation outputs.

### UX guidelines

- The first screen should invite action, not demand reading.
- Educational copy should stay short and contextual.
- Advanced concepts should appear only after the user has played.
- The page should feel polished but not overloaded.

### Quality bar

- Correct payoff resolution
- Consistent AI behavior
- Predictable replay/reset behavior
- Explanation content that matches the latest round
- Clear separation between required and optional UI

## Testing Focus

Testing should prioritize the most important behaviors:

- Prisoner's Dilemma payoff resolution
- AI personality move behavior
- Result object generation
- Explanation generation from round outcomes
- Replay and reset behavior
- Personality switching behavior
- Homepage rendering with optional sections collapsed
- Homepage stability when a mini-demo is unavailable

The MVP does not need heavyweight infrastructure, but it does need confidence around the main play and replay loop.

## Future Expansion Path

This design intentionally leaves room for growth after MVP:

- Expand mini-demos into fuller playable concepts
- Add a mission structure later
- Add a larger lab later
- Add backend-powered features only when the frontend-only experience is proven

The current MVP should be treated as the polished core, not as a partial version of the full long-term platform.

## Open Decisions Deferred to Planning

- Exact visual style and component-level layout details
- Final copywriting for hero, accordion, and explanation text
- Exact data structures and file layout
- Whether `/glossary` is needed in v1 or can stay inline
- Which future concepts appear in the first mini-demo strip

These decisions are implementation-level details and do not change the approved product direction.

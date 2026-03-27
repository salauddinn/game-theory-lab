# Interactive Mission Redesign — Play, Predict, Understand

## Summary

Redesign the current mission experience so GameTheoryLab feels like a playable learning product instead of a set of one-click outcome cards. The new experience should make game theory understandable through short interactive loops, visible system feedback, and explanations that appear inside play rather than only after it.

This redesign keeps the frontend-only scope. It does not require multiplayer, accounts, or backend services. The focus is a stronger mission template, a clearer Mission 1 experience, and a real Laboratory page built from the same simulation primitives.

## Why This Needs To Change

The current app already has a solid content foundation: relatable scenarios, clean mission framing, and plain-English explanations. The problem is that most missions do not create enough tension, experimentation, or visible cause-and-effect.

Current issues:

- Most missions resolve in a single click, so players do not get enough rounds to form a strategy or notice patterns.
- Core variables are often fixed and hidden, which makes outcomes feel arbitrary instead of teachable.
- Explanations are mostly detached prose shown after the action, not guidance embedded in the decision loop.
- The Laboratory promise is not yet fulfilled, so users cannot continue exploring after a mission teaches the basic concept.
- The overall product vision says "play first" and "see invisible incentives," but the implemented flow is still closer to "click first, read later."

## Goals

- Make each mission understandable within 2-5 minutes.
- Make the player feel the strategic tension before naming the theory.
- Show visible state changes while the player is acting.
- Let players retry with a clear reason to change strategy.
- Use one shared interaction pattern across missions so the experience feels cohesive.
- Turn the Lab into a genuine experimentation space instead of a placeholder.

## Non-Goals

- No backend features.
- No PvP or live multiplayer.
- No account system, progression persistence, or leaderboards.
- No attempt to ship every future mission idea in this redesign.
- No heavy academic math interface for the first pass.

## Experience Principles

- **Feel before label:** The player should encounter the tension first, then get the formal concept once they care.
- **Predict before reveal:** Ask the player what they expect to happen before showing the result whenever possible.
- **Make systems visible:** Wells should drain, populations should shift, bids should reveal, trust should build or collapse.
- **Short loops beat long lectures:** Each mission should teach with repeated micro-decisions, not one large explanation block.
- **One idea per mission:** Avoid teaching multiple big concepts at once.
- **Replay should be meaningful:** A second attempt should answer a concrete "what if I try this instead?" question.

## Recommended Product Direction

Use a story-first microgame model with embedded coaching moments.

This combines the strongest parts of the current product:

- Story framing from the mission content
- Interactive choice from the current play surfaces
- Plain-language explanations from the existing copy

It avoids the current weakness of separating action and understanding too aggressively.

## Core Learning Loop

Each mission should follow this loop:

1. **Setup**
   Introduce the scenario in one tight card with the immediate objective.
2. **Prediction**
   Ask the player what they think will happen or what the opponent/resource/system will do next.
3. **Action**
   The player makes a meaningful move with at least one visible variable they can influence.
4. **Reveal**
   Animate the outcome and show the direct consequence on the system state.
5. **Compare**
   Highlight the difference between what the player expected and what actually happened.
6. **Name the idea**
   Introduce the concept in plain English with the exact behavior they just observed.
7. **Retry or transfer**
   Offer one obvious replay path and one real-world application.

This loop should happen inside the mission surface, not across several disconnected wizard steps.

## Mission Shell Redesign

Replace the current five-step wizard feel with a more continuous mission arena.

### New shell structure

- **Header:** Mission title, concept badge, lightweight progress, restart action
- **Scenario card:** Short story and objective, visible without leaving the play area
- **Play arena:** The main interactive surface for choices, simulation, and live feedback
- **Insight rail:** Dynamic side or stacked panel showing predictions, round history, unlocked terms, and why the last outcome happened
- **Concept reveal:** A summary card unlocked after the player completes the core mission objective
- **Transfer section:** Real-world examples and "try next" navigation

### Why this is better

- The player can stay in one mental space instead of clicking through a rigid wizard.
- Explanations can appear immediately after the action.
- The play area can persist across retries, which makes experimentation feel faster and less formal.

## Shared Interaction Components

Create a small reusable component system that every mission can use:

- `MissionArenaShell`
  Wraps the scenario card, play arena, insight rail, and completion state.
- `PredictionPrompt`
  A tiny pre-action prompt such as "What do you think the opponent will do?"
- `SystemStateCard`
  Shows the current mission state, such as trust, well health, population mix, or profit.
- `RoundHistory`
  Records previous choices and outcomes in compact form.
- `WhyItHappenedPanel`
  Turns the latest engine result into 2-4 plain-English insights.
- `ConceptRevealCard`
  Names the theory only after the relevant pattern has appeared.
- `TryAgainCard`
  Suggests a concrete replay angle, not just a generic replay button.
- `TermTooltip`
  Inline glossary help for words like payoff, dominant strategy, fairness threshold, and ESS.

These shared components should reduce repeated mission-specific UI logic while still letting each mission feel distinct.

## Mission-Specific Design

### Mission 1 — The Trust Fall

Make Mission 1 the canonical template for the redesign.

#### Target experience

- The player faces a single opponent persona for a five-round interaction.
- The default opponent is Tit-for-Tat, matching the mission copy.
- The player sees a round log, running score, and a highlighted payoff matrix cell after each round.
- Before each round, the player is asked to predict whether the opponent will cooperate or defect.
- After the five-round run, the mission explains dominant strategy versus long-term cooperation.

#### What changes

- Use a fixed mission opponent for the first run instead of a selector upfront.
- Preserve and clearly show round-to-round memory so trust feels earned or broken.
- Add a visible payoff matrix with the current outcome highlighted after each reveal.
- Unlock alternate personas only after the first full run.

#### What the player should learn

- Why defecting is tempting in a single round
- Why repeated interaction changes good strategy
- Why Tit-for-Tat feels fair and understandable

### Mission 2 — The Shared Well

Turn the mission into a multi-round village survival toy instead of a one-click percentage update.

#### Target experience

- The player chooses how much water to take each season.
- Several village archetypes also take water each round.
- The well bar drains and recovers visibly.
- The player sees both personal gain and village sustainability.
- Optional rule modifiers unlock after the first run, such as quotas or rainy season recovery.

#### What changes

- Replace fixed AI takes with recognizable villager behaviors.
- Show total village extraction each round.
- Add a visible threshold where the well becomes unstable or collapses.
- Reward restraint with long-term survival, not just a text sentence.

#### What the player should learn

- Why individually rational greed creates collective harm
- Why shared systems need coordination or rules
- Why "take a little more" feels harmless until it is not

### Mission 3 — Sky Hunters

Make evolution visible instead of hiding it inside one summary sentence.

#### Target experience

- The player sets a starting Hawk/Dove mix and at least one environment variable such as injury cost.
- The simulation animates over multiple generations.
- A chart and population cards update live.
- The interface calls out when aggression dominates, crashes, or stabilizes into a mixed equilibrium.

#### What changes

- Add sliders for starting composition and conflict cost.
- Animate generation changes instead of only returning the final state.
- Summarize the equilibrium in plain language once the trend is clear.

#### What the player should learn

- Why pure aggression is unstable
- Why mixed populations can outperform pure strategies
- What an evolutionarily stable strategy feels like in practice

### Mission 4 — Take It or Leave It

Turn fairness into something the player probes, not a hidden constant.

#### Target experience

- The player makes several offers to different responder personalities.
- The responder reaction is animated and explained.
- The player compares "most money for me" against "highest acceptance rate."
- Hidden acceptance thresholds are revealed only after enough offers.

#### What changes

- Replace the single fixed fairness threshold with a small set of responder personas.
- Show emotional and strategic reactions, not just accepted or rejected.
- Let the player compare outcomes across multiple offers.

#### What the player should learn

- Why people reject unfair splits
- Why pure monetary rationality is incomplete
- Why fairness becomes a strategic variable

### Mission 5 — Blind Auction

Make uncertainty and overbidding feel risky round by round.

#### Target experience

- Each round provides a new private value and a set of rival bidder personalities.
- The player chooses a bid with a simple slider or preset buttons.
- After reveal, all bids are shown together with win/loss and profit.
- The player sees that winning often conflicts with making money.

#### What changes

- Randomize the private value each round.
- Give AI bidders conservative, balanced, and aggressive personalities.
- Track win rate and profit rate separately.
- Surface "bid shading" as a pattern the player discovers.

#### What the player should learn

- Why the highest bid is not the same as the best bid
- Why private valuation still requires caution
- Why winner's curse is about overconfidence, not just bad luck

## Laboratory Redesign

The Laboratory should become the continuation of the mission experience.

### Role of the Lab

- Let users freely experiment after learning the basics in a mission
- Reuse the same engines and result explanations as the missions
- Offer controls and comparisons that would be too complex for first-time mission flow

### First-pass Lab scope

- Game selector
- Per-game controls with sliders, toggles, and persona selection
- Batch run or multi-round simulation
- Results area with charts, summary metrics, and one-paragraph insights
- Presets like "Trust breaks fast," "Overfished village," or "Overbidding trap"

### Important constraint

The Lab must not feel like a separate product. It should feel like the same learning system with the training wheels removed.

## Content and Teaching Changes

The content should become more conversational and more tightly tied to observed behavior.

### Copy rules

- Keep scenario text short
- Avoid introducing formal terms before the player sees the pattern
- Use second-person language
- Explain the last outcome using the player’s exact action
- Prefer one sentence of explanation during play over three paragraphs later

### Glossary behavior

- Keep the glossary page
- Add inline tooltips for key terms inside missions and the lab
- Unlock some terms contextually after the player encounters the pattern

## Visual Design Direction

Keep the established playful polished style, but use visuals to explain systems rather than only decorate the page.

### Visual priorities

- Stronger state indicators: trust meter, well bar, generation chart, profit delta
- More motion on gameplay events: reveal, drain, shift, accept, reject
- Distinct opponent/persona cards so strategy feels humanized
- Clear contrast between short-term reward and long-term consequence

### Motion rules

- Animate state change, not everything
- Motion should clarify causality
- Respect reduced motion preferences

## Architecture

Use a normalized mission-engine contract so each mission returns results in a format the shared UI can understand.

### Proposed engine shape

Each mission engine should expose:

- initial state
- allowed player actions
- state transition function
- derived metrics for display
- explanation payload for "why this happened"
- completion signal for when the mission objective has been met

### Shared UI contract

The shell should be able to consume a mission result that includes:

- latest action
- latest outcome
- updated visible state
- comparison or prediction feedback
- insight bullets
- unlocked concept terms
- replay suggestions

This keeps mission-specific logic in the engines while allowing the UI to stay coherent.

## Data Flow

1. The mission page loads mission content and mission config.
2. `MissionArenaShell` initializes mission state from the selected game engine.
3. The player submits an action or simulation input.
4. The engine returns the next state plus structured explanation data.
5. The shell updates the play arena, insight rail, and round history together.
6. When the completion condition is reached, the concept reveal and transfer section unlock.
7. The Lab reuses the same engines but swaps the guided shell for a parameter-heavy control layout.

## Error Handling and Edge Cases

- Clamp impossible inputs in engines so bad UI state does not create broken results.
- Replay and restart must fully reset mission memory, not only visible result cards.
- If animation or chart rendering is unavailable, show the state changes as plain text and simple bars.
- For randomness, either use labeled seeded presets or clearly communicate when a run is stochastic.
- Support reduced motion and keyboard navigation from the start.

## Testing Strategy

### Unit tests

- Engine transitions for each mission
- Deterministic mission outcomes for fixed presets
- Reset and replay behavior
- Explanation payload generation

### Component tests

- Mission shell stage unlocks
- Prediction prompt and reveal flow
- Round history updates
- Lab configuration changing results

### Manual verification

- Can a new user explain the mission idea after one full run?
- Does each mission teach one primary concept without extra jargon?
- Does replay meaningfully change the player’s understanding?
- Does the Lab feel like an extension of the mission rather than a disconnected tool?

## Success Criteria

- A first-time user can explain Mission 1 in plain English after one run.
- Each mission contains at least one visible dynamic system state.
- Each mission supports at least one meaningful retry decision.
- The Lab can run real configurable simulations for the five existing games.
- The app better matches the existing product promise of "play first, understand second."

## Initial Scope Recommendation

Build the redesign in this order:

1. Refactor Mission 1 into the new mission template
2. Build the shared shell and reusable insight components
3. Turn the Lab into a real configurable simulation page
4. Migrate Shared Well and Blind Auction next
5. Migrate Sky Hunters and Ultimatum after the shared visualization patterns settle

This order gives the product one excellent example, one reusable system, and one flexible playground before expanding the rest.

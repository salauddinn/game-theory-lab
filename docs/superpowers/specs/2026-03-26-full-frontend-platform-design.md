# GameTheoryLab Full Frontend Platform Design

Date: 2026-03-26
Topic: Full frontend platform expansion
Status: Drafted from approved direction

## Summary

Expand the current homepage-first MVP into a fuller frontend-only GameTheoryLab product that includes the homepage tutorial, a mission map, five fully playable missions, a reusable mission framework, a lab sandbox, and a glossary. The product should feel game-like, polished, and interactive, while keeping the learning light, contextual, and secondary to play.

This design explicitly excludes items already marked future or out of scope in `future_or_out_of_scope.md`, including backend APIs, authentication, databases, multiplayer PvP, leaderboards, AI tutor features, mobile apps, and monetization systems.

## Product Goal

Build a complete frontend-only learning experience where users can:

- Start instantly from the homepage
- Progress through five distinct playable game theory missions
- Understand each concept through short post-play explanations
- See where each idea matters in the real world
- Experiment further in a reusable lab sandbox

The product should feel more like a strategy game interface than an educational document.

## Scope

### Included

- Homepage tutorial experience at `/`
- Mission map at `/missions`
- Five mission pages at `/missions/[id]`
- Lab sandbox at `/lab`
- Glossary at `/glossary`
- Shared mission UI framework
- Shared mission progression state on the client
- Game-like interaction design and lightweight animations

### Excluded

- Backend or API services
- Accounts, auth, or persistence beyond local browser storage
- Multiplayer
- Leaderboards
- LLM-based tutor or chat
- Paid tiers or business model work

## Product Structure

### Homepage

The homepage remains the first touchpoint and keeps the existing instant-play Prisoner's Dilemma tutorial. It should also act as an entry point into the broader product by linking clearly into the mission map and lab.

Responsibilities:

- Instant understanding of the product
- Immediate playable interaction
- Entry into the full mission journey
- Preview of broader concepts

### Mission Map

`/missions` becomes the central progression page. It presents the five missions in sequence and shows the user's current place, completed missions, and available next step. This page should feel like a campaign map rather than a plain list.

Responsibilities:

- Show mission order and status
- Provide mission previews
- Encourage progression
- Reinforce product identity

### Mission Pages

Each mission gets a dedicated route at `/missions/[id]`. Every mission is fully playable, but each uses mechanics suited to its game instead of forcing a single interaction pattern across all five.

Shared mission loop:

1. Story
2. Play
3. Result
4. Explain
5. Future Use
6. Try This Next
7. Replay or Advance

### Lab

`/lab` is an experimentation space that reuses the mission engines. It gives users flexible control over game setup and repeated runs without the story framing of missions.

Responsibilities:

- Offer configurable experimentation
- Reuse existing game engines
- Present charts or summaries where appropriate
- Support "what if" exploration after users understand the concepts

### Glossary

`/glossary` is a lightweight support page with plain-English definitions. It should be concise and should support the gameplay experience, not replace it.

## Mission Set

### Mission 1: The Trust Fall

Concept: Prisoner's Dilemma

Use the current tutorial loop as the foundation and expand it into a dedicated mission page with stronger story framing, mission progression, replay prompts, and post-result learning panels.

Gameplay:

- User chooses cooperate or defect
- AI opponent uses a selected personality
- Round resolves immediately
- User replays against multiple personalities

### Mission 2: The Shared Well

Concept: Tragedy of the Commons

Gameplay:

- Multi-round resource sharing game
- User chooses how much water to take per round
- AI villagers also extract resources
- Shared resource depletes or recovers based on collective behavior

Mission goal:

- Show how individually rational choices can damage a shared system

### Mission 3: Sky Hunters

Concept: Hawk-Dove

Gameplay:

- Population simulation over generations
- User sets an initial population balance or intervention input
- Simulation updates over time
- Results show shifting mix of hawks and doves

Mission goal:

- Show that pure aggression is not always stable

### Mission 4: Take It or Leave It

Concept: Ultimatum Game

Gameplay:

- Negotiation rounds against AI personalities
- User plays proposer and responder roles
- Offers can be accepted or rejected
- Results emphasize fairness as a strategic force

Mission goal:

- Show why human behavior differs from simple purely rational models

### Mission 5: Blind Auction

Concept: Auction Theory

Gameplay:

- User receives a private valuation
- User places bids against AI bidders
- Outcome compares win/loss, profit, and overpayment risk

Mission goal:

- Show strategic bidding and the winner's curse

## UX Direction

The product should lean game-like rather than classroom-like. The first impression should be a polished mission-driven strategy interface with lightweight learning layered in after play.

UX principles:

- Action first, explanation second
- Explanations tied to what the user just did
- Short copy blocks, not long essays
- Strong, obvious next actions
- Replay should feel encouraged, not optional

## Design Direction

Use a shared mission-control style built on the current premium UI direction.

Shared visual traits:

- Atmospheric backgrounds
- Strong card hierarchy
- Clear mission status indicators
- Glowing or high-feedback primary actions
- Focused content width
- Distinct mission mood through accent colors and visuals

Suggested mission moods:

- Trust Fall: interrogation-room tension
- Shared Well: water/resource management feel
- Sky Hunters: aerial simulation feel
- Take It or Leave It: negotiation-table tension
- Blind Auction: high-stakes market feel

## Animation Direction

Animations should increase feedback and delight without becoming distracting.

Use motion for:

- Action button press feedback
- Result reveal transitions
- Score and counter updates
- Resource bar and chart transitions
- Explanation panel expansion
- Mission completion and unlock moments

Avoid heavy decorative animation on passive content. Motion should be tied to user actions and state changes.

## Architecture

The codebase should grow through a shared mission framework plus game-specific modules.

### Shared framework

Suggested location: `src/lib/mission-framework/*`

Responsibilities:

- Mission metadata and registry
- Common route lookup
- Mission loop state contracts
- Reusable explanation and "future use" panel inputs
- Progression model

### Game modules

Suggested location: `src/lib/games/<game-id>/*`

Responsibilities:

- Game-specific types
- Rules and payoff logic
- AI behavior
- Round or simulation resolution
- Explanation input generation
- Test fixtures

### Reusable mission components

Suggested location: `src/components/missions/*`

Responsibilities:

- Mission hero and story card
- Mission play shell
- Result reveal card
- Explanation panel
- Future use panel
- Try next panel
- Mission completion banner
- Mission progress rail

### Content layer

Suggested location: `src/lib/content/*`

Responsibilities:

- Mission copy
- Glossary terms
- Real-world examples
- Suggested replay prompts

Keep content out of large UI components so copy can evolve without tangling game logic.

## Data and State

The product remains frontend-only. State should stay client-side.

Use client state for:

- Active mission play state
- Selected AI or scenario options
- Round or simulation results
- Explanation visibility
- Current progression status

Use browser persistence only for lightweight progression or user preference data if needed. The system must still work without requiring persistence.

## Testing Focus

Testing should prioritize correctness of game behavior and reliability of the user journey.

Core test categories:

- Mission registry and routing
- Progression behavior
- Game resolution logic per mission
- AI behavior or simulation behavior per mission
- Explanation content generation
- Future-use and try-next data mapping
- Mission shell rendering and state transitions
- Lab configuration and reset behavior
- Homepage and mission map stability

## Error Handling and Resilience

The main gameplay path must remain robust even if optional content has problems.

Guardrails:

- Mission play surfaces should not depend on glossary content loading
- Optional side panels must not block the main play loop
- Reset and replay should always clear stale result data
- Mission completion state should not corrupt earlier mission access
- A failure in one game module should not break unrelated pages

## Expansion Strategy

The recommended build order is mission-first, not sandbox-first.

Rationale:

- It matches the product promise
- It gives users a guided experience
- It creates reusable game engines before the lab depends on them
- It allows cleaner testing and polish mission by mission

Suggested delivery order inside the full frontend scope:

1. Shared mission framework and mission map
2. Upgrade Mission 1 into full mission architecture
3. Implement Missions 2 through 5
4. Build glossary and progression support
5. Build lab on top of reusable engines
6. Add cross-product motion and polish refinement

## Open Implementation Decisions

These should be resolved in the implementation plan:

- Exact file layout for mission framework and content modules
- Whether mission progression is stored only in memory or in localStorage
- Exact charting approach for simulation-heavy missions
- How much of the current homepage code is reused directly vs wrapped into the new mission system
- Which UI animations are CSS-only vs component-controlled

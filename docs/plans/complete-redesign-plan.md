# Complete Interactive Redesign Plan (Items 1-6)

This plan covers upgrading the remaining half-done features in the codebase so they fully match the "Interactive Mission Redesign" specifications. 

## Phase 1: Fix the Laboratory Stub
**Goal:** Make the `/lab` page actually run simulations instead of just showing fake text.

#### [MODIFY] `src/app/lab/page.tsx`
- Wire up the "Run simulation" button to call the 5 actual game engines (`playTrustFallRound`, `resolveSharedWellRound`, etc.).
- Feed the engines valid default parameters based on the dropdown selection.
- Update the UI to display the real mathematical result returned by the engine.

## Phase 2: Migrate Missions 2-5 to the Arena Shell
**Goal:** Standardize the UI. Right now, Mission 1 uses `MissionArenaShell` (a continuous single-page layout), while Missions 2-5 use the older `MissionShell` (a 5-step click-through wizard).

#### [MODIFY] `src/app/missions/[id]/page.tsx`
- Replace `MissionShell` with `MissionArenaShell` for Shared Well, Sky Hunters, Take It or Leave It, and Blind Auction.
- Pass the appropriate `systemState`, `playArea`, and `insightRail` components to the new shell for each mission.

## Phase 3: Enrich the Play Surfaces (The specific mission mechanics)
**Goal:** Upgrade the individual game components so they are fully interactive, multi-round experiences rather than single-click text boxes.

#### [MODIFY] `src/components/missions/shared-well/SharedWellPlaySurface.tsx`
- **Current:** 1 click, hardcoded AI.
- **New:** Add a multi-round state loop. Build a visual progress bar representing the "Well health". Introduce distinct AI villager behaviors.

#### [MODIFY] `src/components/missions/sky-hunters/SkyHuntersPlaySurface.tsx`
- **Current:** 1 click, hardcoded values.
- **New:** Add input sliders for initial Hawk/Dove mix and generations. Use a simple visual bar or text chart to show how the population shifts over time.

#### [MODIFY] `src/components/missions/take-it-or-leave-it/UltimatumPlaySurface.tsx`
- **Current:** 1 click, fixed threshold.
- **New:** Track offer history. Introduce multiple responder personas (e.g., Strict, Lenient) that the user plays against sequentially.

#### [MODIFY] `src/components/missions/blind-auction/BlindAuctionPlaySurface.tsx`
- **Current:** 1 click, fixed round.
- **New:** Randomize the player's private value each round. Track cumulative profit and win rate across multiple rounds to teach the "winner's curse".

## Verification
- Test all 5 missions at `/missions/[id]` to ensure they use the `MissionArenaShell` without crashing.
- Verify that clicking "Run simulation" on `/lab` correctly outputs engine results for all 5 games.

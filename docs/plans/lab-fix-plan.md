# Fix Laboratory Page Implementation Plan

The Laboratory page (`/lab`) is currently the only broken/stubbed feature in the present codebase. The "Run simulation" button does not execute any game code; it just updates the screen with a fake string. This plan outlines how to wire up the actual game engines.

## Proposed Changes

### 1. Update `src/app/lab/page.tsx`

We will modify this file to import and execute the real simulation engines for each game type when the "Run simulation" button is clicked.

#### [MODIFY] `src/app/lab/page.tsx`
- **Imports:** Add imports for the 5 game engines:
  - `createTrustFallSession` and `playTrustFallRound` for Prisoner's Dilemma
  - `resolveSharedWellRound` for Shared Well
  - `simulateSkyHunters` for Sky Hunters
  - `resolveUltimatumOffer` for Take It or Leave It
  - `resolveBlindAuctionRound` for Blind Auction
- **Logic:** In the `onClick` handler for the "Run simulation" button, use a `switch(gameType)` statement.
  - **`trust-fall`**: Create a session, run one round against Tit-for-Tat with a "Cooperate" move, and display the score.
  - **`shared-well`**: Run a round where the player takes 2 units and AI takes `[1, 2, 3]`. Display the new well level.
  - **`sky-hunters`**: Run a 12-generation simulation starting with 60 Hawks and 40 Doves. Display the final population.
  - **`take-it-or-leave-it`**: Run an offer of 4 coins against a minimum acceptable of 3. Display if it was accepted.
  - **`blind-auction`**: Run a bid of 70 (private value 82) against AI bids `[58, 65, 71]`. Display win/loss and profit.
- **State:** Update the `summary` state variable with the dynamically generated outcome string from the engine result.

## Verification Plan

### Manual Verification
- Navigate to the Lab page (`/lab`).
- Select each game type from the dropdown.
- Click "Run simulation" for each game.
- Verify that the summary text accurately reflects the mathematical outcome returned by the respective engine, rather than just saying "Simulation ran for [game]".

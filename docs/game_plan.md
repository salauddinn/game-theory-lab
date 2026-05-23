# 🗺️ GameTheoryLab — Product Experience Map

> A product-direction document describing the intended learning journey, future game concepts, and teaching approach.

> This is not an execution plan or implementation checklist. The currently implemented scope is the homepage-first frontend-only MVP.

---

## 🧭 The Learning Journey

```
Homepage (Tutorial)         "What is game theory? Play this right now."
    ↓
Mission 1: The Trust Fall   Prisoner's Dilemma — cooperate vs betray
    ↓
Mission 2: The Shared Well  Tragedy of the Commons — greed vs collective good
    ↓
Mission 3: Sky Hunters      Hawk-Dove — aggression vs peace over generations
    ↓
Mission 4: Take It or Leave It  Ultimatum — fairness vs rationality
    ↓
Mission 5: The Blind Auction    Auction Theory — bidding under uncertainty
    ↓
🧪 The Laboratory           Free sandbox — experiment with anything
```

---

## 📚 How Every Game Teaches

Every mission follows the same loop — **feel it first, understand it second:**

```
1. STORY HOOK     → Relatable scenario, zero jargon
2. PLAY           → User makes real choices, feels the outcome
3. SEE THE MATH   → Payoff matrix revealed, scores explained
4. THE CONCEPT    → Named theory + plain-English definition
5. REAL WORLD     → "This explains the Cold War / overfishing / your salary negotiation"
```

---

## 🎮 The Games

---

### 0️⃣ Tutorial — "The Group Project Dilemma"
**Where:** Homepage (no sign-up, plays immediately)

**Story:** You and a classmate have a group project. Work hard or slack off?

**Payoff Matrix:**
| | Partner Works | Partner Slacks |
|-|-|-|
| **You Work** | 🎉 Both get A | 😤 You carry them |
| **You Slack** | 😎 Free ride | 💀 Both fail |

**Teaches:** What is cooperate/defect? What is a payoff? Why is trust risky?

**AI Used:** Tit-for-Tat (revealed after the game ends)

**Length:** 5 rounds, ~60 seconds

---

### 1️⃣ Mission 1 — "The Trust Fall"
**Game Theory Concept: Prisoner's Dilemma**

**Story:** Two suspects arrested. Police interrogate them separately. Stay silent or betray your partner?

**Teaches:**
- Dominant strategy (betray is "safer" individually, but bad collectively)
- Why cooperation is hard even when it's better for everyone
- How Tit-for-Tat wins in repeated games

**AI Agents:**
| Agent | Strategy |
|-------|----------|
| 🤝 Nice Guy | Always Cooperate |
| 😈 The Traitor | Always Defect |
| 🔁 Mirror | Tit-for-Tat (copy last move) |
| 🎲 Wildcard | Random |
| 😤 The Grudge | Grim Trigger (cooperates until betrayed, defects forever) |

**Real World Reveal:** Cold War nuclear deterrence (MAD — Mutually Assured Destruction)

---

### 2️⃣ Mission 2 — "The Shared Well"
**Game Theory Concept: Tragedy of the Commons**

**Story:** A village shares one well. Each person picks how much water to take. If everyone is greedy, the well runs dry.

**Teaches:**
- Why shared resources get destroyed even when nobody wants that
- How individual incentives clash with collective outcomes
- Why rules, taxes, and regulations exist

**Controls:** Greed slider for each agent type. Watch the well deplete in real time.

**Visual:** Resource bar draining live as agents take their turns.

**Real World Reveal:** Overfishing, climate change, traffic congestion, internet bandwidth

---

### 3️⃣ Mission 3 — "Sky Hunters"
**Game Theory Concept: Hawk-Dove Game**

**Story:** Two birds compete for the same food. Be a Hawk (aggressive, fight) or a Dove (back down, share)?

| | Opponent is Hawk | Opponent is Dove |
|-|-|-|
| **You're a Hawk** | 🩸 Both get hurt | 🏆 You win everything |
| **You're a Dove** | 🏳️ You back down | 🤝 Share equally |

**Teaches:**
- Evolution of strategies over generations
- Why pure aggression isn't always optimal
- Evolutionarily Stable Strategy (ESS) — the mix of Hawks/Doves that stabilises

**Visual:** Live population chart — watch Hawks and Doves evolve over 100+ generations.

**Real World Reveal:** Arms races, corporate price wars, animal territory fights

---

### 4️⃣ Mission 4 — "Take It or Leave It"
**Game Theory Concept: Ultimatum Game**

**Story:** You and a stranger are given $10. You propose how to split it. They accept or reject. If they reject — **neither of you gets anything.**

**Teaches:**
- People reject unfair offers even at a personal cost (we're not purely rational)
- What "rationality" really means in economics
- Fairness as a real strategic force

**Twist:** Try offering $1 to the AI. It rejects. Why? Because $1 feels insulting — even though $1 > $0.

**Real World Reveal:** Salary negotiations, labour strikes, plea deals, peace treaties

---

### 5️⃣ Mission 5 — "The Blind Auction"
**Game Theory Concept: Auction Theory**

**Story:** You're bidding on a painting at a sealed auction. Highest bid wins. You pay exactly what you bid.

**Teaches:**
- Winner's Curse — winning often means you overpaid
- Optimal bidding (bid slightly below your true value)
- Information asymmetry — everyone knows their own value, not others'

**AI Bidders:** 3-5 AI agents with different bidding personalities (conservative, aggressive, random).

**Real World Reveal:** eBay, government spectrum auctions, IPO pricing, M&A deals

---

## 🧪 The Laboratory (Sandbox)

**Always unlocked. No missions. Just explore.**

```
Configure:
  Game Type:    [Prisoner's Dilemma ▾]
  Rounds:       [─────●──] 50
  Agents:       + 2× Tit-for-Tat
                + 1× Always Defect
                + 1× Random
  Noise:        [ON] ← adds occasional miscommunication

  [▶ Run Simulation]

Results:
  📊 Cooperation Rate: 67%
  📈 Score chart over time
  🏆 Winning strategy: Tit-for-Tat
```

Users can tweak any variable and instantly see what changes. Great for "what-if" thinking.

---

## 🏗️ Pages & Code Structure

| Page | Purpose |
|------|---------|
| `/` | Homepage + tutorial game |
| `/missions` | Mission select map with progress |
| `/missions/[id]` | Individual game page |
| `/lab` | Sandbox simulator |
| `/glossary` | Plain-English definitions for every term |

**Core JS modules (all client-side, no backend):**

| File | What it does |
|------|-------------|
| `gameEngine.js` | Runs rounds, calculates payoffs |
| `agents.js` | All AI strategies (Tit-for-Tat, Grim Trigger, etc.) |
| `payoffMatrix.js` | Configurable reward tables per game type |
| `simulator.js` | Batch runs for the sandbox |

---

## 📖 Glossary (In-App, Always Accessible)

| Term | Plain English |
|------|--------------|
| **Cooperate / Defect** | Work together vs betray |
| **Payoff** | The reward you get for your decision |
| **Nash Equilibrium** | The point where nobody gains by changing strategy alone |
| **Dominant Strategy** | Your best move regardless of what the other person does |
| **Tit-for-Tat** | Copy your opponent's last move |
| **Grim Trigger** | Cooperate until betrayed, then defect forever |
| **Zero-Sum Game** | One person's gain = another's loss |
| **Positive-Sum Game** | Everyone can win together |
| **ESS** | The strategy mix a population naturally evolves toward |
| **Winner's Curse** | Winning an auction often means you overpaid |

---

## ✅ What the User Knows After Completing Everything

| Concept | Learned Via |
|---------|------------|
| What game theory is | Tutorial |
| Cooperate vs Defect | Tutorial + Mission 1 |
| Prisoner's Dilemma | Mission 1 |
| Dominant Strategy | Mission 1 |
| Tragedy of the Commons | Mission 2 |
| Collective Action Problem | Mission 2 |
| Hawk-Dove Game | Mission 3 |
| Evolutionary Stability | Mission 3 |
| Ultimatum & Fairness | Mission 4 |
| Rational vs Emotional | Mission 4 |
| Auction Theory | Mission 5 |
| Information Asymmetry | Mission 5 |
| Nash Equilibrium | Lab experimentation |

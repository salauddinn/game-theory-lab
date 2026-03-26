# 🔮 Future / Out of Scope

> These features are **not part of the MVP**. They will be explored once the free frontend-only version has traction.

---

## 🚫 Out of Scope for MVP

| Feature | Why It's Deferred |
|---------|------------------|
| Backend / API | Not needed — game engine runs in browser |
| User accounts & auth | No multiplayer yet |
| Database | No persistent data needed |
| Multiplayer PvP | Requires WebSocket server |
| Leaderboards | Requires database |
| AI Tutor (LLM) | Requires API integration |
| Mobile app | Web-first approach |
| Business model / paid tiers | Free-first, monetize later |

---

## 🛤️ Future Backend Path (Solo-Dev Friendly)

When the time comes, the transition is simple — **no microservices, no devops headaches**.

```
MVP (now):   Next.js frontend only (Vercel free tier)
     │
     ▼
Step 1:      Add Supabase (free) for auth + database
Step 2:      Add API routes inside Next.js for leaderboards
Step 3:      Add Supabase Realtime for multiplayer
Step 4:      Add OpenAI API for AI Tutor (1 endpoint)
```

### Recommended Stack (When Ready)

| Need | Solo-Dev Solution | Cost | Complexity |
|------|------------------|------|------------|
| Auth | Supabase Auth | Free | Very Low |
| Database | Supabase Postgres | Free | Low |
| Real-time | Supabase Realtime | Free | Low |
| API | Next.js API Routes | Free | Zero (same repo) |
| AI Tutor | OpenAI API | Pay-per-use | Low |
| Hosting | Vercel | Free | Zero |

> **Key Principle:** Everything stays in **one Next.js monolith**. No separate backend repo, no Docker, no devops. Just add API routes and connect Supabase when needed.

---

## 💡 Future Feature Ideas

- **Multiplayer Arena** — Real-time PvP duels via WebSockets
- **User Profiles** — Save progress, track stats
- **Global Leaderboards** — Ranked strategy competitions
- **AI Tutor** — LLM-powered "why did this strategy win?" explanations
- **Mo1bile App** — React Native (shares logic with web)
- **Education Tools** — Classroom management, LMS integration
- **Business Model** — Explore freemium once user base exists



## Feature: Ethical Incentive Layer (Future)

### Goal
Extend the simulation engine to support optional ethical modifiers that adjust base payoffs.

This layer should NOT replace the original game logic. It should act as an optional overlay.

---

### Core Concept
Each action has:
- Base payoff (game theory)
- Ethical modifier (optional)

Final score:
finalPayoff = basePayoff + ethicalModifier

---

### Ethical Modifiers (v1)

1. Cooperation Bonus
- Reward agents when they cooperate
- Encourages long-term collaboration

2. Defection Penalty
- Penalize agents for unfair behavior
- Applies when agent defects

3. Reputation System
- Each agent has a reputation score
- Cooperation increases reputation
- Defection decreases reputation

Future decisions can depend on reputation

4. Long-Term Reward
- Add delayed reward for consistent cooperation
- Example: +X bonus after N cooperative rounds

---

### Config Options (UI)

Add toggle:

☑ Enable Ethical Incentives

If enabled, show sliders:

- Cooperation Bonus: [0 → 10]
- Defection Penalty: [0 → -10]
- Reputation Impact: [0 → 1]
- Long-Term Reward: [0 → 10]

---

### Implementation Notes

- Keep logic modular
- Do NOT hardcode values
- Ethical layer must be optional
- Default behavior = no modifiers

---

### Code Design

Create function:

calculateFinalPayoff(basePayoff, action, agentState, config)

Where:
- action = "C" or "D"
- agentState = { reputation, history }
- config = ethical settings

---

### Example Logic

if (action === "C"):
  bonus = config.cooperationBonus
else:
  penalty = config.defectionPenalty

final = basePayoff + bonus + penalty

---

### Reputation Update

if (action === "C"):
  reputation += 1
else:
  reputation -= 1

Clamp reputation between [-10, 10]

---

### Long-Term Reward

if last N moves are all "C":
  add bonus

---

### UI Behavior

- When OFF → standard game theory
- When ON → modified outcomes

---

### Output Changes

Show:

- Ethical score contribution
- Reputation graph
- Comparison: with vs without ethical layer

---

### Constraints

- Must not break base simulation
- Must work with all agent types
- Must be performant

---

### Future Extensions

- Reputation-based agent decisions
- Forgiveness strategies
- Community enforcement (punishment systems)
- Custom incentive profiles
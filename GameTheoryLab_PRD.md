# 🎮 GameTheoryLab

## 📌 Overview
GameTheoryLab is an interactive web platform that allows users to simulate strategic decision-making scenarios using game theory. Users can configure agents, modify incentive systems, and observe how behaviors evolve over time.

---

# 🧠 Vision
To make game theory as addictive and intuitive as a strategy game. We transform complex mathematical concepts into a **play-first** experience where users:
- **Play** through relatable human dilemmas.
- **See** invisible incentives via dynamic visualizations.
- **Connect** with a global community of strategic thinkers.

---

# 🎯 Goals
- **Accessibility First**: Make game theory understandable for anyone in <5 minutes.
- **Engaging Learning**: Use "Hero missions" to guide users from basics to mastery.
- **Community Connection**: Enable real-time PvP "Duels" to test strategies against humans.
- **Visual Excellence**: WOW users with a premium, game-like interface and smooth animations.

---

# 📄 Product Requirements Document (PRD)

## 1. Problem Statement
Existing game theory resources are:
- **Intimidating**: Heavy on math, light on fun.
- **Static**: Textbooks can't show emergent behavior in real-time.
- **Isolated**: No way to easily test your "gut feeling" against real people or adaptive AIs.
- **Invisible**: The "why" behind strategic failure is hard to see without visualization.

---

## 2. Target Users
- Developers
- Students (CS, Economics)
- Researchers
- Self-learners

---

## 3. Core Features (MVP)
### 🚀 Onboarding Lab (Zero-to-Hero)
- **60-Second Intro**: Relatable "Group Project" dilemma simulation.
- **Jargon Buster**: Interactive tooltips for all academic terms.

### 🏅 The Hero's Strategy Journey (Story Mode)
- **Missions**: Chapters like "The Trust Fall" and "The Shared Well".
- **Narrative Reveal**: Story-driven explanation of theory after playing.

### ⚔️ The Arena (Multiplayer)
- **PvP Duels**: Real-time 1v1 Prisoner's Dilemma vs humans.
- **Global Leaderboard**: ELO-based ranking for "Top Strategists".

### 🧪 The Laboratory (Sandbox)
- **Agent Builder**: Visual logic editor for custom strategies.
- **Evolution Pit**: Massive simulations with 100+ agents evolving.

### 🎨 Visual Gamification
- **Animated Scores**: Satisfying feedback for winning/losing points.
- **Strategy Personas**: Dynamic avatars for AI strategies (e.g., "The Grudge").
- **Heatmaps**: Live visualization of cooperation/defection clusters.

---

## 4. Non-Functional Requirements
- Fast execution
- Responsive UI
- Deterministic results

---

# 🧱 System Architecture

## MVP — Frontend Only (No Backend Needed)
Everything runs in the browser. The game engine, AI agents, and visualizations are all client-side JavaScript.

```
┌──────────────────────────────────┐
│       Next.js (React) App        │
│  ┌────────┐  ┌────────────────┐  │
│  │ UI     │  │ Game Engine    │  │
│  │ React  │◄►│ (Pure JS)      │  │
│  │ Comps  │  │ Agents, Payoff │  │
│  └────────┘  └────────────────┘  │
│  ┌────────────────────────────┐  │
│  │ Charts (Recharts)          │  │
│  └────────────────────────────┘  │
└──────────────────────────────────┘
        Hosted on Vercel (free)
```

## Future (When Backend is Needed)
| Feature | Requires |
|---------|----------|
| Multiplayer PvP | WebSocket server |
| User accounts | Auth + DB |
| Leaderboards | PostgreSQL |
| AI Tutor | LLM API |

---

# 💻 Tech Stack
Frontend: Next.js, Tailwind, Recharts  
Backend: None (MVP) → FastAPI (future)  
Hosting: Vercel (free tier)  

---

# 🗂️ Folder Structure
game-theory-lab/
├── app/
├── components/
├── lib/
└── styles/

---

# 🧪 Simulation Design
Core loop:
for each round:
  agents decide
  compute payoff
  update memory

---

# 🎨 UI Layout
Controls → Run → Charts → Insights

---

# 📅 Plan (10 Days)
Day 1–2: Engine  
Day 3–4: Agents  
Day 5–6: UI  
Day 7–8: Charts  
Day 9–10: Deploy  

---

# 💰 Pricing
**100% Free** — No paid tiers, no paywalls.  
Business model to be explored later once we have users and traction.

---

# 🔮 Future (Post-MVP)
- Multiplayer PvP (requires backend)  
- User accounts & leaderboards  
- AI Tutor (LLM-powered)  
- Mobile app  
- Business model exploration  

---

# 🚀 Outcome
A polished, free game theory learning platform + strong portfolio project

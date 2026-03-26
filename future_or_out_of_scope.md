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
- **Mobile App** — React Native (shares logic with web)
- **Education Tools** — Classroom management, LMS integration
- **Business Model** — Explore freemium once user base exists

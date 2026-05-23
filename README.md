# 🎮 Game Theory Lab

[![Deploy to GitHub Pages](https://github.com/salauddinn/game-theory-lab/actions/workflows/deploy.yml/badge.svg)](https://github.com/salauddinn/game-theory-lab/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)

An interactive web platform designed to make game theory as addictive and intuitive as a strategy game. By transforming complex mathematical concepts into a **play-first** experience, users can explore human dilemmas, discover invisible incentives, and learn through doing.

**🔗 Live Demo:** [salauddinn.github.io/game-theory-lab](https://salauddinn.github.io/game-theory-lab/)

![Game Theory Lab Preview](./public/screenshots/home.png)

## 🎯 Features

- **Interactive Simulations:** Play through relatable scenarios like the Prisoner's Dilemma ("Trust Fall").
- **Dynamic AI Personas:** Test your strategies against different adaptive agent personalities (e.g., "Tit-for-Tat", "The Grudge").
- **Visual Insights:** Live heatmaps and charts show the direct impact of your decisions and the evolution of cooperation over time.
- **Modern Gamified UI:** A rich, responsive interface with a beautiful dark/light mode ("Coastal Mist") and satisfying micro-animations.
- **Zero-to-Hero Learning:** Intuitive explanations and "Jargon Buster" tooltips strip away intimidating academic terminology.

## 🚀 Getting Started

The project is entirely frontend-driven (React 19 + Next.js App Router), requiring no backend setup for the core experience.

### Prerequisites
- Node.js 20.19+
- npm 10+

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/salauddinn/game-theory-lab.git
   cd game-theory-lab
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the lab in action.

## 🛠 Tech Stack

- **Framework:** [Next.js 15 (App Router)](https://nextjs.org/)
- **UI Library:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS 3](https://tailwindcss.com/) + CSS Modules/Variables for robust themes
- **Testing:** [Vitest](https://vitest.dev/) & React Testing Library

## 🚢 Deployment

The site is deployed automatically to **GitHub Pages** on every push to `main` via the workflow in [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml).

To enable Pages on a fork: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

To produce a local static build:

```bash
npm run build   # outputs to ./out
```

## 🧪 Running Tests

Game Theory Lab is backed by a robust suite of unit and component tests ensuring game engine determinism and UI stability.

```bash
# Run tests once
npm run test -- --run

# Run tests in watch mode
npm run test
```

## 📸 Screenshots

| Homepage | Missions Map |
| --- | --- |
| ![Homepage](./public/screenshots/home.png) | ![Missions Map](./public/screenshots/missions.png) |

| Mission Arena (Trust Fall) | Simulation Lab |
| --- | --- |
| ![Trust Fall](./public/screenshots/trust-fall.png) | ![Simulation Lab](./public/screenshots/lab.png) |

## 🗺 Roadmap

The current version represents a complete "Frontend-Only MVP". Planned future extensions include:
- **PvP Arena:** Real-time 1v1 multiplayer duels via WebSockets.
- **Accounts & Leaderboards:** Global ELO rankings and persistent progression.
- **Agent Sandbox Builder:** A visual logic editor allowing players to craft and test custom AI behaviors.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) and the [issues page](https://github.com/salauddinn/game-theory-lab/issues) if you'd like to help expand the lab.

## ☕ Support the Project

Game Theory Lab is an open-source project designed and built with ❤️ by **Salauddin**. If you found this tool helpful for learning, teaching, or just having fun, consider buying me a coffee to support future updates!

<a href="https://www.buymeacoffee.com/salauddin.n" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" style="height: 60px !important;width: 217px !important;" ></a>

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

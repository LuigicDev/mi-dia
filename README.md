# Mi Día ☕

![Next.js](https://img.shields.io/badge/Next.js-14.2.5-black?style=flat-square&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-variables,_no_Tailwind-264de4?style=flat-square&logo=css3&logoColor=white)
![Deploy](https://img.shields.io/badge/Deploy-Vercel-black?style=flat-square&logo=vercel&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-22c55e?style=flat-square)

A personal productivity app — onboarding-first, fully configurable, zero backend required.

Every user sets their own schedule (wake time, work hours, commute) and gets a personalized daily guide, real-time phase detection, and Eisenhower matrix — all adapted to their actual routine.

---

## Features

- **📋 Task list** — add tasks with category, priority, and time estimate
- **🌅 Phase banner** — detects current time and shows which block of your day you're in
- **🗺 Dynamic daily guide** — generated from your schedule (wake → work → commute → recovery → personal time → close)
- **🎯 Eisenhower matrix** — auto-classifies pending tasks into 4 quadrants
- **⚡ Rules** — 7-rule anti-"I did nothing" system
- **⚙ Settings** — edit name, work hours, commute, and sleep schedule anytime
- **Progress ring** — SVG ring in the topbar showing % of tasks completed

---

## Stack

| | |
|---|---|
| **Framework** | [Next.js 14](https://nextjs.org) — App Router |
| **Language** | [TypeScript 5](https://www.typescriptlang.org) |
| **Styling** | Plain CSS with CSS variables — no Tailwind |
| **State** | React Context + `localStorage` |
| **Deploy** | [Vercel](https://vercel.com) (free Hobby plan) |

---

## Quick start

```bash
npm install
npm run dev
# → http://localhost:3000
```

First run → onboarding wizard (3 steps) → you're in.

---

## Project structure

```
src/
├── app/
│   ├── layout.tsx              ← providers + AppShell
│   ├── page.tsx                ← redirect → /tareas
│   ├── onboarding/page.tsx     ← 3-step setup wizard (first run)
│   ├── tareas/page.tsx         ← task list + add bar
│   ├── guia/GuiaClient.tsx     ← dynamic guide from user settings
│   ├── matriz/page.tsx         ← Eisenhower matrix
│   ├── reglas/page.tsx         ← 7 static rules
│   └── ajustes/page.tsx        ← settings editor
│
├── components/
│   ├── AppShell.tsx            ← route guard + BottomNav
│   ├── TopBar.tsx              ← sticky header + progress ring
│   ├── BottomNav.tsx           ← fixed bottom nav (5 routes)
│   ├── PhaseBanner.tsx         ← current time phase
│   ├── TaskCard.tsx            ← task with 2-tap delete confirmation
│   └── GuideCard.tsx           ← collapsible accordion
│
├── context/
│   ├── TasksContext.tsx        ← tasks CRUD + progress
│   └── SettingsContext.tsx     ← user settings + persistence
│
├── lib/
│   ├── types.ts                ← Task, UserSettings, Phase, MatrixQuadrant
│   ├── tasks.ts                ← CRUD, getCurrentPhase(settings), groupByMatrix
│   ├── settings.ts             ← load/save, timeToMin, minToTime12
│   └── guide.ts                ← buildGuide(settings) → 6 dynamic blocks
│
└── styles/
    └── globals.css             ← CSS variables + all styles
```

---

## Roadmap

- [ ] Supabase — real persistence + multi-device sync
- [ ] Auth — Supabase Auth Helpers for Next.js
- [ ] PWA — `next-pwa` for installable app + push notifications
- [ ] i18n — English / Spanish toggle

---

## Commands

```bash
npm run dev     # dev server with hot reload
npm run build   # production build
npm run lint    # ESLint
```

---

## License

[MIT](./LICENSE)

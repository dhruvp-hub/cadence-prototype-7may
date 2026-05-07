# Cadence — Task Management Prototype

A clickable prototype for the Cadence task management MVP, based on the May 4 discovery meeting. Built for stakeholder alignment, UX exploration of parent-child task hierarchies, and as a leadership-facing pitch artifact.

## Screens

- **Dashboard** (`/`) — My Open Requests, My Open Tasks, Subscribed
- **New Request** (`/new`) — 4-step flow: Template → Details → Subtasks → Review
- **Request Detail** (`/request/[id]`) — Parent-child task hierarchy with auto-scheduled SLAs
- **Admin Templates** (`/admin`) — Configure SLAs, default subtasks, assignment rules

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

The fastest path:

1. Push this folder to a GitHub repo (`git init`, commit, push).
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Vercel auto-detects Next.js — no config needed. Click Deploy.

Or, with the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Lucide icons
- Fraunces (display) + IBM Plex Sans (body)

## Design notes

The aesthetic is intentionally non-SaaS. Editorial typography, oxblood/ink palette, generous use of monospace small caps — designed to feel like a serious legal-ops product rather than a generic Jira clone. Aligns with Mike's framing of "Jira/Zendesk for internal use" while signaling professional weight.

The parent-child task interaction is the core UX bet. Each request shows an SLA timeline ribbon, a numbered step sequence with dependency indicators, and per-task assignee/team/status. Auto-scheduling works backward from the parent due date.

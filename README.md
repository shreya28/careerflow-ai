# CareerFlow AI

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Status](https://img.shields.io/badge/status-UI%20prototype-lightgrey)

A front-end prototype of a career workspace for students: one place to track internship applications,
interviews, a skills roadmap and resume feedback.

**Live demo:** <https://careerflow-ai-alpha.vercel.app>

> **Status: UI prototype.** Everything on screen is hard-coded sample data, including the companies,
> which are fictional. There is no backend, database, authentication or AI model yet. The "AI" labels mark
> where AI features are planned; see the [roadmap](#roadmap).

[CONFIRM: add `docs/screenshot.png` and reference it here]

## What works today

- Responsive dashboard with a sidebar that switches between seven views: Dashboard, Applications,
  Resume AI, Career Roadmap, Interviews, Projects and Analytics
- Live search that filters the application list and the Kanban pipeline
- Kanban-style application pipeline grouped by status (Applied, Screening, Interview, Offer)
- Hand-drawn SVG icons and charts, with no chart or icon library
- "Add application" dialog (demo only; it does not save)

## Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19, TypeScript, Tailwind CSS 4, custom CSS in `app/globals.css` |
| Hosting | Vercel |

## Run locally

Requires Node.js 20 or later.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

No environment variables are needed.

## Project structure

```
app/
  page.tsx       the whole UI: sample data, views and components
  layout.tsx     root layout and fonts
  globals.css    design tokens and styles
public/          static assets
```

## Roadmap

These are plans, not features:

1. Split `page.tsx` into components and route-based pages
2. Persist applications and interviews in PostgreSQL, behind an API with authentication
3. Resume analysis against a job description using an LLM
4. Role-specific interview question generation
5. Tests and a CI workflow (lint, type-check, build)

## License

[CONFIRM: choose a licence, e.g. MIT]

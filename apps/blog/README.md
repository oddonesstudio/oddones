# Odd Ones - Blog

The editorial home of Odd Ones Studio, bringing together articles, case studies and experiments exploring design, development and technology.

## 🛠️ Tech stack

- Next.js - App Router
- React
- TypeScript
- Tailwind CSS
- Bun

## 🎨 Design foundations

The blog consumes @oddones/ui, the shared UI workspace, directly from the source.

Shared components, semantic design tokens and typography utilities are maintained centrally, while the blog defines it's own brand colours, fonts and theme configuration.

Tailwind CSS is processed using it's dedicated Turbopack integration.

## 🚀 Getting started

Install dependencies from the monorepo root:

`bun install`

Start the development server:

`bun --cwd apps/blog run dev`

Open [localhost:3000](http://localhost:3000).

## 📋 Scripts

| Command           | Description                  |
| ----------------- | ---------------------------- |
| bun run dev       | Start the development server |
| bun run build     | Create a production build    |
| bun run start     | Start the production server  |
| bun run typecheck | Check TypeScript types       |

Run these commands from the blog workspace.

Linting and formatting are managed centrally using Biome. See the [root README](../../README.md) for shared development tooling.

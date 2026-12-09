# Odd Ones - Blog

The editorial home of Odd Ones Studio, bringing together articles, case studies and experiments exploring design, development and technology.

## 🛠️ Tech stack

- Next.js - App Router
- React
- TypeScript
- Tailwind CSS
- Bun
- Motion
- Portable Text

## 🎨 Design foundations

The blog consumes @oddones/ui, the shared UI workspace, directly from the source.

Shared components, semantic design tokens and typography utilities are maintained centrally, while the blog defines its own brand colours, fonts and theme configuration.

Tailwind CSS is processed using its dedicated Turbopack integration.

### Motion

CSS transitions consume shared motion utilities from `@oddones/ui`, while Motion handles shared layout transitions and animated story grids.

Reduced motion preferences are respected through Tailwind's `motion-safe` variant and application-level Motion configuration.

## 🏛️ Architecture

### Site layout

The root layout provides a consistent Header, Footer and theme context across all routes.

Application-specific layouts componse shared components from `@oddones/ui`, defining branding, navigation content and interaction behaviour independently of the shared UI package.

The Header hides when scrolling down and reappears when scrolling up, keeping the reading experience focused whilst maintaining access to navigation.

### Navigation

Header and Footer navigation are defined centrally in `config/navigation.ts` using the shared `NavigationItem` type.

Smooth scrolling is enabled for anchor navigation whilst respecting reduced motion preferences.

### Editorial content

The blog supports three story kinds: articles, case studies and experiments.

Stories share a common content model, with topics for grouping related content and optional project links for accessing demos and supported resources.

Content is currently provided by typed development fixtures, keeping presentation components independent of the content source.

### Story discovery

The homepage combines a featured story with a filterable grid of the latest stories.

Story filtering is URL-driven using the `kind` search parameter, supporting shareable URLs and browser navigation.

Individual stories include topic-based recommendations and chronological navigation, with a fallback to exploring all stories.

### Rich text

Editorial content is rendered using Portable Text and a shared rich text renderer.

Supported content includes:

- Headings and paragraphs
- Inline formatting and links
- Ordered and unordered lists
- Blockquotes
- Images with optional captions
- Code blocks with optional filesnames and language labels
- Published Google Sheets embeds

A table of contents is generated from second-level headings, providing anchor navigation and active section tracking on desktop.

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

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

## 📝 Content management

The blog uses Sanity as its content management system, with Sanity Studio embedded directly within the Next.js application at `/studio`.

### Architecture

- Studio schemas and customisations are maintained in `studio/`.
- Studio and CLI configuration are maintained at the application root.
- Sanity client utilities, GROQ queries and generated types are maintained in `lib/sanity/`.
- Next.js route groups separate the application and Studio layouts, allowing each to maintain its own styling and providers.
- The website and Studio share a single deployment.

### Environment setup

Copy `.env.example` to `.env.local` and configure the Sanity project ID, dataset, API version and read-only API token.

Add the application origin to the project's CORS origins in Sanity Manage, with credentials enabled.

### Visual editing

The Presentation Tool integrates with Next.js Draft Mode and Sanity Live Content to support content previews, live updates and visual editing.

The Studio is available at `http://localhost:3000/studio` when runing the application locally.

### Type generation

Run `bun run typegen` after updating schemas or GROQ queries.

This extracts the Studio schema and generates TypeScript types in `lib/sanity/sanity.types.ts`, providing type safety between the content model and frontend application.

### Content model

The blog uses a structured editorial content model with fixed page layouts and reusable schema types.

- **Home** - hero content, featured story selection and SEO.
- **About** - hero content, portrait, biography and SEO.
- **Site settings** - global metadata, footer tagline and social links.
- **Story** - a shared document type for case studies, experiments and articles, with conditional project links.
- **Topic** - reusable taxonomy for grouping and discovering related stories.

Stories support Portable Text with headings, lists, annotations, images, code snippets and embedded Google Sheets.

### Studio organisation

A custom Structure configuration separates pages, editorial content and site settings.

- Singleton documents use fixed document IDs and restricted document actions.
- Stories are organised into filtered lists based on their kind.
- Initial value templates provide dedicated creation options for each story kind.
- Presentation resolvers map documents to their corresponding frontend routes.

### Known limitations & future improvements

- Filtered story lists currently display all story creation templates despite specifying a single template using `initialValueTemplates()`. Editors can still select the appropriate story tyoe when creating a document.
- Investigate Sanity's native singleton API as a potential replacement for the custom singleton restrictions.

## 🚀 Getting started

Install dependencies from the monorepo root:

`bun install`

Start the development server:

`bun --cwd apps/blog run dev`

Open [localhost:3000](http://localhost:3000).

## ⚙️ Scripts

| Command                  | Description                                         |
| ------------------------ | --------------------------------------------------- |
| `bun run dev`            | Start the development server                        |
| `bun run build`          | Create a production build                           |
| `bun run start`          | Start the production server                         |
| `bun run typecheck`      | Check TypeScript types                              |
| `bun run schema:extract` | Extract Studio schema                               |
| `bun run typegen`        | Extract Studio schema and generate TypeScript types |

Run these commands from the blog workspace.

Linting and formatting are managed centrally using Biome. See the [root README](../../README.md) for shared development tooling.

# Odd Ones - Blog

The editorial home of Odd Ones Studio, bringing together articles, case studies and experiments exploring design, development and technology.

## 🛠️ Tech stack

- Next.js - App Router
- React
- TypeScript
- Tailwind CSS
- Bun
- Motion
- Sanity
- GROQ
- Portable Text

## 🎨 Design foundations

The blog consumes `@oddones/ui`, the shared UI workspace, directly from the source.

Shared components, semantic design tokens and typography utilities are maintained centrally, while the blog defines its own brand colours, fonts and theme configuration.

Tailwind CSS is processed using its dedicated Turbopack integration.

### Motion

CSS transitions consume shared motion utilities from `@oddones/ui`, while Motion handles shared layout transitions and animated story grids.

Reduced motion preferences are respected through Tailwind's `motion-safe` variant and application-level Motion configuration.

## 🏛️ Architecture

### Site layout

The root layout provides a consistent Header, Footer and theme context across all routes.

Application-specific layouts compose shared components from `@oddones/ui`, defining branding, navigation content and interaction behaviour independently of the shared UI package.

The Header hides when scrolling down and reappears when scrolling up, keeping the reading experience focused whilst maintaining access to navigation.

### Navigation

Header and Footer navigation are defined centrally in `config/navigation.ts` using the shared `NavigationItem` type.

Smooth scrolling is enabled for anchor navigation whilst respecting reduced motion preferences.

### Editorial content

The blog supports three story kinds: articles, case studies and experiments.

Editorial content is managed in Sanity and fetched using typed GROQ queries.

Local fixtures are retained for future component development and testing, independently of the live content source.

### Story discovery

The homepage combines an optional featured story with a filterable grid of the latest stories.

Story filtering is URL-driven using the `kind` search parameter, supporting shareable URLs and browser navigation.

Editors can choose whether to exclude the featured story from the unfiltered story grid.

Individual stories include topic-based recommendations and chronological navigation, with a fallback to exploring all stories when the oldest story is reached.

### Rich text

Editorial content is rendered using Portable Text and a shared rich text renderer.

Supported content includes:

- Headings and paragraphs
- Inline formatting and links
- Ordered and unordered lists
- Blockquotes
- Images with optional captions
- Code blocks with optional filenames and language labels
- Published Google Sheets embeds

A table of contents is generated from second-level headings, providing anchor navigation and active section tracking on desktop.

### Metadata

Page metadata is generated dynamically from Sanity content using the Next.js Metadata API.

Site settings provide global metadata defaults, including a default social sharing image, while individual pages and stories support optional SEO overrides.

Stories fall back to their editorial title, description and cover image when SEO overrides are not provided.

A shared metadata helper maintains consistent title formatting, Open Graph and Twitter metadata across pages.

## 📝 Content management

The blog uses Sanity as its content management system, with Sanity Studio embedded directly within the Next.js application at `/studio`.

### Architecture

- Studio schemas and customisations are maintained in `studio/`.
- Studio and CLI configuration are maintained at the application root.
- Sanity client utilities, GROQ queries and generated types are maintained in `lib/sanity/`.
- Next.js route groups separate the application and Studio layouts, allowing each to maintain its own styling and providers.
- The website and Studio share a single deployment.

### Data fetching

GROQ queries are defined centrally in `lib/sanity/queries.ts`, with reusable projections maintaining consistency between story summaries and individual stories.

Server-only data fetching functions are maintained in `lib/sanity/data.ts` and use Sanity Live Content to support published content and draft previews.

React's `cache()` enables request-level reuse of fetched content across page rendering and metadata generation.

### Environment setup

Copy `.env.example` to `.env.local` and configure the following variables:

| Variable                         | Description                                                  |
| -------------------------------- | ------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`           | Application origin used for metadata                         |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`  | Sanity project ID                                            |
| `NEXT_PUBLIC_SANITY_DATASET`     | Sanity dataset, defaults to `production`                     |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Sanity API version                                           |
| `SANITY_API_READ_TOKEN`          | Read-only token used for live content and draft previews     |
| `ALLOWED_DEV_ORIGINS`            | Optional comma-separated hostnames for local device testing. |

Add the application origin to the project's CORS origins in Sanity Manage, with credentials enabled.

### Visual editing

The Presentation Tool integrates with Next.js Draft Mode and Sanity Live Content to support content previews, live updates and visual editing.

Stega encoding is preserved in editable content and removed where clean values are required, such as URLs, metadata, dates and content comparisons.

A preview exit control allows editors to disable Draft Mode when viewing the website outside the embedded Presentation preview, preserving the current route and search parameters.

The Studio is available at `http://localhost:3000/studio` when running the application locally.

### Type generation

Run `bun run typegen` after updating schemas or GROQ queries.

This extracts the Studio schema and generates TypeScript types in `lib/sanity/sanity.types.ts`, providing type safety between the content model and frontend application.

Application-specific types are derived from generated query results and maintained in `types/`.

Stega-branded types represent live Sanity content, while unbranded query result types are used for local fixtures and Portable Text rendering.

The generated TypeScript types are committed to version control, while the intermediate `studio/schema.json` file is ignored and regenerated as part of the TypeGen workflow.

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

- Filtered story lists currently display all story creation templates despite specifying a single template using `initialValueTemplates()`. Editors can still select the appropriate story type when creating a document.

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

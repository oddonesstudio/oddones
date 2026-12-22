# The Pizza Blues

A content-driven landing page and interactive booking enquiry demo inspired by an independent mobile pizza business.

The application demonstrates how a headless CMS and a multi-step booking form integrated with Google Sheets can simplify website content management and the collection and management of event enquiries.

## 🏛️ Architecture

Built with Next.js, React, TypeScript and TailwindCSS as part of the Odd Ones monorepo.

- **Shared UI:** Reusable components, primitives and design foundations from `@oddones/ui`.
- **Landing page:** Composable, application-specific sections and brand styling.
- **Content management:** Embedded Sanity Studio with structured content, visual editing and live preview.
- **Data layer:** Typed GROQ queries and reusable data transformations for page content, menu items and navigation.
- **Booking enquiry:** A multi-step form with client-side validations, a review step and submission feedback.
- **API:** Server-side validation and authenticated communication with Google Apps Script.
- **Google Sheets:** A lightweight enquiry management system with automatically generated enquiry IDs and booking statuses.

## 🚀 Getting started

### Environment variables

Create a `.env.local` file using `.env.example` as a reference.

| Variable                         | Description                                                  |
| -------------------------------- | ------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`           | Application base URL.                                        |
| `ALLOWED_DEV_ORIGINS`            | Optional additional development origins.                     |
| `GOOGLE_SHEETS_WEBHOOK_URL`      | Deployed Google Apps Script web app URL.                     |
| `INTEGRATION_SECRET`             | Shared secret used to authenticate webhook requests.         |
| `BOOKING_SHEET_URL`              | Google Sheet URL returned following a successful submission. |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`  | Sanity project ID.                                           |
| `NEXT_PUBLIC_SANITY_DATASET`     | Sanity dataset (defaults to `production`).                   |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Sanity API version.                                          |
| `SANITY_API_READ_TOKEN`          | Read-only token used for draft content and live preview.     |

### Local development

From the application directory:

`bun run dev`

The website is available at `/` and Sanity Studio at `/studio`.

Ensure the application origin is configured in the Sanity project's CORS settings with credentials allowed.

## 📝 Content management

Sanity Studio provides two singleton documents:

- **Home:** Manages the hero, composable page sections, actions, navigation and SEO metadata.
- **Menu:** Manages pizza images, descriptions and dietary tags independently of the page layout.

Menu content can be featured within the hero or displayed in a standalone carousel section. Navigation links are derived from the configured page sections.

The Presentation tool supports live preview and visual editing, allowing editors to preview draft content before publishing.

### Type generation

Sanity TypeGen generates TypeScript types from the content schemas and GROQ queries.

After modifying a schema or query, run:

`bun run typegen`

The generated schema and types are located at `studio/schema.json` and `lib/sanity/sanity.types.ts` respectively.

## 🔗 Booking integration

1. The user completes and reviews the booking enquiry form.
2. The API validates the submission and generates a unique enquiry ID.
3. An authenticated webhook request is sent to Google Apps Script.
4. Apps Script validates the request, maps the submitted fields to spreadsheet headings and inserts a new row with an initial booking status.
5. Following confirmation, the application displays the enquiry ID and a link to the spreadsheet.

The webhook URL and integration secret are kept server-side. Spreadsheet columns can be reordered without modifying the application, provided the required headings remain unchanged.

The demo is prefilled with fictional data and is not intended to collect real business enquiries or personal information.

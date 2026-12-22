## @oddones/ui

Shared UI components and design foundations for Odd Ones projects, built with React, Next.js, Tailwind CSS and shadcn/ui.

## 🏛️ Architecture 

The UI package is developed within the Odd Ones monorepo to centralise component implementations, design tokens and interaction patterns across personal applications.

It is designed to be independently distributable in the future, allowing standalone starter templates and client projects to consume the same design system without introducing package publishing and release management overhead during early development.

Shared components and layouts are designed to support composition without coupling presentation to application-specific content. For example, `Section` provides consistent spacing and an optional header slot, whilst `SectionHeader` provides a reusable introductory content pattern. `Hero` composes these together with an optional featured content slot.

### Module resolution

Internal dependencies are resolved using package-scoped import aliases defined in `package.json`. Category-level aliases provide access to shared barrel exports, whilst relative imports are used within the same category to avoid circular dependencies.

Consuming applications access components and types through `@oddones/ui` and shared styles through `@oddones/ui/styles.css`.

## 📦 Dependencies

React, React DOM and Next.js are declared as both development and peer dependencies to support isolated component development whilst ensuring compatibility with consuming applications.

This also prepares the package for future distribution outside the monorepo.

## 🎨 Design foundations

The design system extends Tailwind CSS v4 and the default shadcn/ui theme with shared semantic colour relationships, typography, layout and motion tokens.

These foundations establish a consistent visual language across applications whilst allowing each project to maintain its own brand identity.

### Stylesheets

| Stylesheet       | Purpose                                                       |
| ---------------- | ------------------------------------------------------------- |
| `index.css`      | Shared stylesheet entry point                                 |
| `shadcn.css`     | Default shadcn/ui theme and semantic token definitions        |
| `tokens.css`     | Shared colour overrides, typography, layout and motion tokens |
| `typography.css` | Composed typography utilities                                 |
| `motion.css`     | Reusable transition utilities                                 |

### Theming

The package adopts the default shadcn/ui theme as its foundation, extending it with shared semantic colour relationships across light and dark themes.

Consuming applications can establish their own visual identities by overriding the background and foreground colours, with related semantic colours derived automatically.

| Token                  | Value                                 |
| ---------------------- | ------------------------------------- |
| `background`           | Default theme or application override |
| `foreground`           | Default theme or application override |
| `primary`              | Foreground                            |
| `primary-foreground`   | Background                            |
| `secondary`            | Accent                                |
| `secondary-foreground` | Foreground                            |
| `card`                 | Background                            |
| `card-foreground`      | Foreground                            |
| `muted`                | Foreground at 5% opacity              |
| `muted-foreground`     | Foreground at 70% opacity             |
| `border`               | Foreground at 20% opacity             |
| `accent`               | Foreground at 10% opacity             |
| `accent-foreground`    | Foreground                            |
| `popover`              | Background mixed with 5% white        |
| `popover-foreground`   | Foreground                            |
| `input`                | Border                                |
| `ring`                 | Foreground                            |

Other semantic colours and the border radius scale retain their default shadcn/ui values unless explicitly overridden.

Font families are supplied by consuming applications through `--font-family-heading` and `--font-family-body`.

Application-specific component styling can be composed through class overrides or local component wrappers, whilst retaining shared behaviour and accessibility patterns.

### Typography

Typography utilities combine font family, size and line height into reusable styles that correspond to the Figma design system.

| Utility      | Mobile | Desktop | Line height |
| ------------ | ------ | ------- | ----------- |
| `display`    | 48px   | 96px    | 110%        |
| `heading-xl` | 32px   | 48px    | 120%        |
| `heading-lg` | 24px   | 32px    | 120%        |
| `body-lg`    | 18px   | 20px    | 150%        |
| `body-md`    | 16px   | 16px    | 150%        |
| `body-sm`    | 14px   | 14px    | 150%        |

Fluid typography scales between viewport widths of 360px and 1440px using CSS `clamp()`.

### Layout

Shared layout tokens establish consistent page widths, gutters, section spacing and header heights across applications.

| Token               | Mobile | Desktop |
| ------------------- | ------ | ------- |
| `--spacing-gutter`  | 24px   | 64px    |
| `--spacing-section` | 80px   | 160px   |
| `--spacing-header`  | 64px   | 80px    |

The maximum content width is 1200px, with the maximum page width calculated to include horizontal gutters.

| Token                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| `--container-content` | 75rem                                                      |
| `--container-page`    | calc(var(--container-content) + var(--spacing-gutter) * 2) |

### Motion

Shared motion tokens and utilities establish consistent interaction patterns across components.

| Token             | Value                         |
| ----------------- | ----------------------------- |
| `--ease-smooth`   | cubic-bezier(0.16, 1, 0.3, 1) |
| `--duration-zoom` | 2400ms                        |

The `transition-zoom` utility combines transition properties, duration and easing for smooth zoom interactions.

Motion utilities can be combined with Tailwind's `motion-safe` variant to respect reduced motion preferences.

### Usage

Import the shared stylesheets into the consuming application's global stylesheet.

```
@import "tailwindcss";
@import "@oddones/ui/styles.css";
```

The shared stylesheet includes the default theme, design tokens, typography and motion utilities, and global base styles for borders, outlines and body colours.

Each application is responsible for defining its theme values, compiling Tailwind CSS and including the shared UI package in Tailwind's source detection.

## 🧩 Components

The package exposes reusable components, layouts, sections, primitives and icons through a single public entry point.

Components are composed using shared design foundations and, where appropriate, shadcn/ui primitives backed by Radix UI.

### Components

| Component        | Purpose                                                                                                    |
| ---------------- | ---------------------------------------------------------------------------------------------------------- |
| `CTAButton`      | Text-based calls to action supporting button actions, anchor links, internal navigation and external links |
| `NavigationMenu` | Responsive navigation with desktop dropdowns and a mobile sheet                                            |
| `ThemeToggle`    | Light, dark and system theme selection                                                                     |

CTAButton provides an opinionated interface for prominent calls to action, with primary and secondary variants and optional decorative icons.

The underlying Button primitive remains available for functional controls, including form actions, icon buttons and dialog controls.

Consuming applications can extend shared components through local wrappers to introduce brand-specific styling and behaviour.

### Layouts

| Component       | Purpose                                                                    |
| --------------- | -------------------------------------------------------------------------- |
| `Container`     | Consistent content widths and horizontal gutters                           |
| `Section`       | Consistent vertical spacing and anchor offsets                             |
| `SectionHeader` | Introductory typography, alignment and optional actions                    |
| `Header`        | Sticky header with optional navigation and theme switching                 |
| `Footer`        | Responsive footer with optional branding, grouped navigation and copyright |

### Sections

Sections provide reusable compositions for building content-driven pages independently of their underlying content source.

| Component | Purpose                                                              |
| --------- | -------------------------------------------------------------------- |
| `Hero`    | Centred page introduction with optional actions and featured content |

Consuming applications are responsible for supplying content and composing sections into pages. Sections with application-specific visual treatments or behaviour are implemented within the consuming application.

### Primitives

Selected shadcn/ui primitives are exposed directly for use within consuming applications, allowing application-specific components to be composed using shared design foundations.

| Primitive    | Purpose                                         |
| ------------ | ----------------------------------------------- |
| `Badge`      | Compact labels and metadata                     |
| `Button`     | Functional actions and interactive controls     |
| `Calendar`   | Calendar and date selection                     |
| `Carousel`   | Scrollable content and slide navigation         |
| `Dialog`     | Modal interactions                              |
| `Input`      | Text and native input controls                  |
| `Label`      | Accessible form field labels                    |
| `Popover`    | Contextual floating content                     |
| `RadioGroup` | Single-option selection                         |
| `ScrollArea` | Scrollable content with custom scrollbars       |
| `Separator`  | Visual separation between elements              |
| `Textarea`   | Multiline text input                            |
| `Confetti`   | Decorative celebration animations from Magic UI |

Related primitive components are also exported to support composition.

Registry implementations are kept as close to their original APIs and styling as practical. Higher-level compositions and application-specific customisations are implemented outside the primitives layer.

### Icons

The package provides a shared icon system rather than a centralised collection of application-specific icons.

| Export                 | Purpose                                                                 |
| ---------------------- | ----------------------------------------------------------------------- |
| `IconBase`             | Consistent SVG defaults for custom icon implementations                 |
| `Icon`                 | Type-safe rendering of named icons from application-defined collections |
| `AnimatedArrowUpRight` | Animated diagonal arrow interaction                                     |
| `AnimatedArrowDown`    | Animated downward arrow interaction                                     |

Consuming applications define their own icon collections, combining custom SVG implementations with icons from Lucide.

Animated directional arrows provide reusable hover interactions within CTAButton and other interactive elements, respecting reduced motion preferences. For animated arrows, `className` is applied to the outer wrapper.

### Navigation

NavigationMenu, Header and Footer consume a shared `NavigationItem` type, supporting standalone links and grouped links with optional descriptions.

Consuming applications are responsible for defining navigation content and its data source.

## 📖 Storybook

Storybook provides an isolated environment for developing, documenting and reviewing shared components and layouts.

Stories demonstrate component variants, responsive behaviour and theme compatibility using reusable fixtures where appropriate.

Run Storybook from the UI workspace:

`bun run storybook`

Storybook consumes the same shared stylesheet entry point as applications, ensuring consistent design foundations across development environments.

## @oddones/ui

Shared UI components and design foundations for Odd Ones projects, built with React, Next.js, Tailwind CSS and shadcn/ui.

## 🏛️ Architecture 

The UI package is developed within the Odd Ones monorepo to centralise component implementations, design tokens and interaction patterns across personal applications.

It is designed to be independently distributable in the future, allowing standalone starter templates and client projects to consume the same design system without introducing package publishing and release management overhead during early development.

## 📦 Dependencies

React, React DOM and Next.js are declared as both development and peer dependencies to support isolated component development whilst ensuring compatibility with consuming applications.

This also prepares the package for future distrubution outside the monorepo.

## 🎨 Design foundations

The design system extends Tailwind CSS v4 with shared semantic colour tokens and typography utilities, whilst retaining it's default spacing and border radius scales.

### Stylesheets

| Stylesheet     | Purpose                               |
| -------------- | ------------------------------------- |
| index.css      | Shared stylesheet entry point         |
| tokens.css     | Semantic colour and typography tokens |
| typography.css | Composed typography utilites          |
| motion.css     | Reusable transition utilities         |

### Theming

Colour values and font families are defined by each consuming application. Components consume shared tokens rather than brand-specific values, allowing the same component implementation to support different visual identities and themes.

| Token              | Value                          |
| ------------------ | ------------------------------ |
| background         | Application-defined background |
| foreground         | Application-defined foreground |
| muted-foreground   | Foreground at 70% opacity      |
| border             | Foreground at 20% opacity      |
| accent             | Foreground at 10% opacity      |
| accent-foreground  | Foreground                     |
| popover            | Background mixed with 5% white |
| popover-foreground | Foreground                     |

### Typography

Typography utilites combine font family, size and line height into reusable styles that correspond to the Figma design system.

| Utility    | Mobile | Desktop | Line height |
| ---------- | ------ | ------- | ----------- |
| display    | 48px   | 96px    | 110%        |
| heading-xl | 32px   | 48px    | 120%        |
| heading-lg | 24px   | 32px    | 120%        |
| body-lg    | 18px   | 20px    | 150%        |
| body-md    | 16px   | 16px    | 150%        |
| body-sm    | 14px   | 14px    | 150%        |

Fluid typography scales between viewport widths of 360px and 1440px using CSS clamp().

### Layout

Shared layout tokens establish consistent page widths, gutters, section spacing and header heights across applications.

| Token             | Mobile | Desktop |
| ----------------- | ------ | ------- |
| --spacing-gutter  | 24px   | 64px    |
| --spacing-section | 80px   | 160px   |
| --spacing-header  | 64px   | 80px    |

The maximum content width is 1200px, with the maximum page width calculated to include horizontal gitters.

| Token               | Value                                                      |
| ------------------- | ---------------------------------------------------------- |
| --container-content | 75rem                                                      |
| --container-page    | calc(var(--container-content) + var(--spacing-gutter) * 2) |

### Motion

Shared motion tokens and utilities establish consistent interaction patterns across components.

| Token           | Value                         |
| --------------- | ----------------------------- |
| --ease-smooth   | cubic-bezier(0.16, 1, 0.3, 1) |
| --duration-zoom | 2400ms                        |

The `transition-zoom` utility compines transition properties, duration and easing for smooth zoom interactions.

Motion utilities can be combined with Tailwind's `motion-safe` variant to respect reduced motion preferences.

### Usage

Import the shared stylesheets into the consuming application's global stylesheet.

```
@import "tailwindcss";
@import "@oddones/ui/styles.css";
```

Each application is responsible for defining its theme values, compiling Tailwind CSS and including the shared UI package in Tailwind's source detection.

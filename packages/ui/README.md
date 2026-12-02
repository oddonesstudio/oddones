## @oddones/ui

Shared UI components and design foundations for Odd Ones projects, built with React, Next.js, Tailwind CSS and shadcn/ui.

## 🏛️ Architecture 

The UI package is developed within the Odd Ones monorepo to centralise component implementations, design tokens and interaction patterns across personal applications.

It is designed to be independently distributable in the future, allowing standalone starter templates and client projects to consume the same design system without introducing package publishing and release management overhead during early development.

## 📦 Dependencies

React, React DOM and Next.js are declared as both development and peer dependencies to support isolated component development whilst ensuring compatibility with consuming applications.

This also prepares the package for future distrubution outside the monorepo.
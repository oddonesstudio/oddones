# Odd Ones

A collection of personal applications and shared design infrastructure, managed within a monorepo using Bun workspaces.

## 🏛️ Architecture

- apps/ - independently deployable applications.
- packages/ - shared libraries and design foundations.

The monorepo centralises reusable functionality across personal projects whilst preserving the option to distribute shared packages to independent projects in the future.

## 💅 Styling

Tailwind CSS v4 is used throughout the monorepo, with shared design tokens, typography and layout utilities provided by `@oddones/ui`.

Component styling is composed using:

- `cn` — conditional class composition and Tailwind class merging.
- `tv` — component variants, including coordinated styling across multiple slots.
- `cva` — retained within the UI package for existing variant-based components and shadcn/ui primitives.

Where `tailwind-variants` is used, its built-in `cn` utility is preferred over a separate dependency.

Applications can extend the shared design foundations with their own themes, component compositions and visual treatments.

## 🚀 Getting started

Install dependencies:

`bun install`

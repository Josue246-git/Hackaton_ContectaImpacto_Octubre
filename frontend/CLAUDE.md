# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Development server**: `npm run dev` (starts Next.js dev server on port 3000)
- **Build**: `npm run build` (creates production build)
- **Production server**: `npm start` (runs production build)
- **Linting**: `npm run lint` (runs ESLint)
- **Type checking**: `npm run type-check` (TypeScript validation without emitting files)

## Architecture Overview

### Next.js App Router Structure

This project uses **Next.js 14 with App Router** (experimental `appDir: true` in next.config.js). The architecture follows a hybrid approach:

- **`/app`**: Next.js App Router pages and layouts
  - Root layout provides global providers (React Query, HeroUI, Notistack)
  - `(menu)` route group: Contains dashboard and other authenticated pages with shared sidebar layout
  - Pages outside route groups: Public pages (landing, about)

- **`/src`**: Feature modules and shared components
  - **Dashboard/**: Dashboard-specific components (TitleDashboard, CardDashboard)
  - **SideMenu/**: Collapsible navigation sidebar with links configuration
  - **shared/**: Cross-cutting concerns
    - `components/`: Reusable UI components (DataTable, TitleBar, form components)
    - `store/`: State management stores (referenced: useUserStore, useSideBarStore)
    - `styles/`: Custom styling configurations (notistack customization)

### Key Dependencies

- **@heroui/react**: Primary UI component library (not standard Next UI - custom or alias)
- **@tanstack/react-table**: Table state management and rendering
- **@tanstack/react-query**: Server state management
- **notistack**: Toast notifications with custom styling
- **@emotion/styled**: CSS-in-JS styling
- **lucide-react**: Icon library

### Layout System

1. **Root Layout** (`app/layout.tsx`):
   - Wraps entire app with Providers (QueryClient, HeroUI, Snackbar)
   - Sets up Inter font and base metadata

2. **Menu Layout** (`app/(menu)/layout.tsx`):
   - Sidebar + content area layout
   - Dark mode enabled (`dark` class)
   - SideMenu is collapsible (controlled by `useSideBarStore`)

### Component Patterns

- **Client Components**: Most feature components use `'use client'` directive
- **Form Components**: Standardized custom inputs (CustomInput, CustomSelect, CustomDate, CustomNumberInput, CustomTextArea) in `src/shared/components/form/`
- **DataTable**: Generic table component with server-side pagination, sorting, and filtering support
- **SideMenu**: Responsive collapsible sidebar with tooltip hints when collapsed

### TypeScript Configuration

- Path alias: `@/*` maps to project root
- Strict mode enabled
- Module resolution: "bundler" (Next.js optimized)

### Styling

- **Tailwind CSS** with custom theme:
  - Primary color scale (blue tones: 50-900)
  - Secondary color scale (slate tones: 50-900)
  - Custom font: Inter
- Content paths configured for `/pages`, `/components`, and `/app` directories

### State Management

References to Zustand-like stores (pattern observed but files not found in standard location):
- `useUserStore`: User authentication state with `clearUserInfo()`
- `useSideBarStore`: Sidebar open/closed state

## Important Notes

- **HeroUI**: This appears to be a custom or aliased UI library (imports from `@heroui/react` not `@nextui-org/react`)
- **Monorepo structure**: Layout imports use `apps/web/src/` prefix, suggesting this may be part of a monorepo
- **Missing store files**: Store implementations referenced but not found in standard paths - may be in unconventional location

## Byterover MCP Integration

This project uses Byterover MCP server tools:

### `byterover-store-knowledge`
Use when:
- Learning new patterns, APIs, or architectural decisions from the codebase
- Encountering error solutions or debugging techniques
- Finding reusable code patterns or utility functions
- Completing any significant task or plan implementation

### `byterover-retrieve-knowledge`
Use when:
- Starting any new task or implementation to gather relevant context
- Before making architectural decisions to understand existing patterns
- When debugging issues to check for previous solutions
- Working with unfamiliar parts of the codebase

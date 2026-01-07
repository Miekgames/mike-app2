# Mike App

## Overview

Mike App is a personal OS-style web dashboard designed as a "calm cyber desk" - a minimal, dark, neon-themed workspace for a single user. It features a fullscreen application layout with a left sidebar for navigation and a main canvas area for draggable/resizable widgets. The app prioritizes a futuristic, clean aesthetic with glassmorphism effects and neon accent colors.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom CSS variables for theming (neon colors, glassmorphism)
- **UI Components**: shadcn/ui component library (Radix primitives with custom styling)
- **State Management**: React Query for server state, custom `useAppState` hook with localStorage for client persistence
- **Build Tool**: Vite with React plugin

### Backend Architecture
- **Runtime**: Node.js with Express
- **API Pattern**: RESTful routes prefixed with `/api`
- **Storage**: In-memory storage interface (`IStorage`) with `MemStorage` implementation - designed to be easily swapped for database-backed storage
- **Database Ready**: Drizzle ORM configured with PostgreSQL dialect (schema in `shared/schema.ts`)

### Widget System
The core experience centers on a widget system where:
- Widgets are typed entities (notes, applab, calendar, minigames)
- Each widget has position (x, y), dimensions (width, height), pinned state, and optional content
- Widgets are draggable by header and resizable via corner handles
- Widget state persists to localStorage

### Theming System
- Four color themes: blue, purple, green, red
- CSS variables control neon accent colors (`--neon-hue`, `--neon-color`, `--neon-glow`)
- Theme applied via `data-theme` attribute on HTML element
- Dark mode only - no light mode support

### Project Structure
```
client/           # React frontend
  src/
    components/   # React components including widgets
    components/ui # shadcn/ui components
    hooks/        # Custom React hooks
    pages/        # Page components
    lib/          # Utilities
server/           # Express backend
shared/           # Shared types and schemas (Zod + Drizzle)
```

## External Dependencies

### UI Framework
- **Radix UI**: Headless component primitives for accessibility
- **shadcn/ui**: Pre-styled component library built on Radix
- **Lucide React**: Icon library

### Data Layer
- **Drizzle ORM**: Database toolkit configured for PostgreSQL
- **Zod**: Schema validation for runtime type safety
- **drizzle-zod**: Integration between Drizzle and Zod schemas

### State & Data Fetching
- **TanStack React Query**: Server state management and caching
- **react-hook-form**: Form handling with `@hookform/resolvers` for Zod integration

### Styling
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **tailwind-merge**: Intelligent class merging

### Build & Development
- **Vite**: Development server and build tool
- **esbuild**: Server-side bundling for production
- **tsx**: TypeScript execution for development

### Database (when provisioned)
- **PostgreSQL**: Primary database (via `DATABASE_URL` environment variable)
- **connect-pg-simple**: Session store for Express sessions
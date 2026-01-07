# Mike App V2

## Overview

Mike App V2 is a personal OS-style web dashboard designed as a "calm cyber desk" - a minimal, dark, neon-themed workspace for a single user. It features a fullscreen application layout with a thinner left sidebar for navigation and a main canvas area for draggable/resizable widgets. The app prioritizes a futuristic, clean aesthetic with enhanced glassmorphism effects, vignette backgrounds, and neon accent colors.

## V2 Updates

### Visual Identity
- Darker, moodier atmospheric background with diagonal gradients
- Vignette effect at screen edges
- Subtle noise texture for depth
- Improved glassmorphism panels with softer corners (16px radius)
- Floating shadows with inner glow effects
- Magnetic hover effects with subtle easing

### New Features
- **Setups System**: Save and load named layouts (widget positions/sizes)
- **Theme Engine V2**: Custom accent color picker with hue slider + 4 presets
- **Notes V2**: Editable titles, sticky mode, character count
- **App Lab V2**: Tabbed code editor (HTML/CSS/JS), console output
- **Mini-Games**: Tic-Tac-Toe widget

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom CSS variables for theming (neon colors, glassmorphism)
- **UI Components**: shadcn/ui component library (Radix primitives with custom styling)
- **State Management**: Custom `useAppState` hook with localStorage for client persistence
- **Build Tool**: Vite with React plugin

### Backend Architecture
- **Runtime**: Node.js with Express
- **API Pattern**: RESTful routes prefixed with `/api`
- **Storage**: In-memory storage interface (`IStorage`) with `MemStorage` implementation

### Widget System
The core experience centers on a widget system where:
- Widgets are typed entities (notes, applab, minigames, calendar)
- Each widget has position (x, y), dimensions (width, height), pinned state, and optional content
- Widgets are draggable by header with soft snap-to-grid (8px)
- Widgets are resizable via corner handles
- Z-index focus on click (clicked widget comes to front)
- Widget state persists to localStorage

### Setups System
- Save named layouts with widget configurations
- Switch between setups instantly
- Update existing setups with current layout
- Setups persist in localStorage

### Theming System
- Four color themes: Neon Blue (210), Violet (270), Emerald (160), Crimson (350)
- CSS variables control neon accent colors (`--neon-hue`, `--neon-color`, `--neon-glow`)
- Custom hue slider for fine-tuned accent colors
- Theme applied via `data-theme` attribute and CSS variable override
- Dark mode only - no light mode support

### Project Structure
```
client/           # React frontend
  src/
    components/   # React components including widgets
      Widget.tsx           # Base widget with drag/resize
      NotesWidget.tsx      # Notes with editable titles
      AppLabWidget.tsx     # Tabbed HTML/CSS/JS editor
      MiniGameWidget.tsx   # Tic-Tac-Toe game
      Sidebar.tsx          # Thin navigation sidebar
      WidgetPicker.tsx     # Categorized widget picker
      SetupsModal.tsx      # Layout management
      ThemePanel.tsx       # Theme & accent picker
    components/ui # shadcn/ui components
    hooks/        # Custom React hooks
      useAppState.ts  # State management with localStorage
    pages/        # Page components
      MikeApp.tsx     # Main app component
    lib/          # Utilities
server/           # Express backend
shared/           # Shared types and schemas (Zod)
  schema.ts       # Widget, Setup, Theme, AppState types
```

## External Dependencies

### UI Framework
- **Radix UI**: Headless component primitives for accessibility
- **shadcn/ui**: Pre-styled component library built on Radix
- **Lucide React**: Icon library

### Data Layer
- **Zod**: Schema validation for runtime type safety

### State & Data Fetching
- **TanStack React Query**: Server state management and caching

### Styling
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **tailwind-merge**: Intelligent class merging

### Build & Development
- **Vite**: Development server and build tool
- **esbuild**: Server-side bundling for production
- **tsx**: TypeScript execution for development

# Mike App V3

## Overview

Mike App V3 is a mobile-first personal OS-style web dashboard designed as a "calm cyber desk" - a minimal, dark, neon-themed workspace. It features a responsive layout with a sidebar on desktop that transforms into a bottom dock on mobile, and a main canvas area for draggable/resizable widgets. The app prioritizes a futuristic, clean aesthetic with glassmorphism effects, neon accents, and smooth 60fps animations.

## V3 Updates

### Mobile-First Design
- Responsive layout that adapts to all screen sizes
- Bottom dock navigation on mobile (replaces sidebar)
- Touch-friendly widget interactions
- PWA support with manifest and meta tags
- Safe area support for notched devices

### New Widgets (10 Core)
- **Notes**: Multiple notes with editable titles, sticky mode
- **Tasks**: Quick todo list with progress tracking
- **Clock**: Digital/analog toggle with neon glow
- **Weather**: Current conditions with hourly forecast
- **Motivation**: Daily quotes with streak counter
- **Music/Focus**: Ambient sounds, focus timer, visualizer
- **System**: OS-style status widget with uptime and stats
- **App Lab**: HTML/CSS/JS playground with live preview
- **Mini-Games**: Tic-Tac-Toe
- **Calendar**: Coming soon

### Enhanced Features
- **Widget Search**: Cmd+K to quickly find and add widgets
- **6 Theme Presets**: Neon Blue, Violet, Emerald, Crimson, Amber, Rose
- **Custom Accent Hue**: Full 0-360 color wheel
- **Streak Tracking**: Daily usage streaks for motivation

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with CSS variables for theming
- **UI Components**: shadcn/ui component library
- **State Management**: Custom `useAppState` hook with localStorage
- **Responsive**: `useMobile` hook for adaptive layouts
- **Build Tool**: Vite with React plugin

### Backend Architecture
- **Runtime**: Node.js with Express
- **API Pattern**: RESTful routes prefixed with `/api`
- **Storage**: In-memory storage (frontend uses localStorage)

### Widget System
- Widgets are typed entities with position, dimensions, and content
- Draggable by header with 8px snap grid
- Resizable via corner handles
- Z-index management (click to focus)
- State persists to localStorage

### Theming System
- Six color themes with preset hues
- CSS variables control neon accents (`--neon-hue`, `--neon-color`, `--neon-glow`)
- Custom hue slider for personalization
- Dark mode only - no light mode

### Project Structure
```
client/
  src/
    components/
      Widget.tsx           # Base widget with drag/resize
      NotesWidget.tsx      # Notes with editable titles
      TasksWidget.tsx      # Todo list
      ClockWidget.tsx      # Digital/analog clock
      WeatherWidget.tsx    # Weather display
      MotivationWidget.tsx # Quotes & streaks
      MusicWidget.tsx      # Focus sounds & timer
      SystemWidget.tsx     # OS status
      AppLabWidget.tsx     # Code playground
      MiniGameWidget.tsx   # Tic-Tac-Toe
      Sidebar.tsx          # Desktop navigation
      BottomDock.tsx       # Mobile navigation
      WidgetPicker.tsx     # Widget launcher
      WidgetSearch.tsx     # Cmd+K search
      SetupsModal.tsx      # Layout management
      ThemePanel.tsx       # Theme & accent picker
    hooks/
      useAppState.ts       # State with localStorage
      useMobile.ts         # Responsive detection
    pages/
      MikeApp.tsx          # Main app component
server/
shared/
  schema.ts               # Types and schemas
```

## External Dependencies

### UI Framework
- **Radix UI**: Headless component primitives
- **shadcn/ui**: Pre-styled component library
- **Lucide React**: Icon library

### Data Layer
- **Zod**: Schema validation

### State & Data Fetching
- **TanStack React Query**: Server state management

### Styling
- **Tailwind CSS**: Utility-first CSS
- **class-variance-authority**: Component variants
- **tailwind-merge**: Class merging

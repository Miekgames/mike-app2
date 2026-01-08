# Mike App V4

## Overview

Mike App V4 is a mobile-first personal OS-style web dashboard designed as a "calm cyber desk" - a minimal, dark, neon-themed workspace. It features a responsive layout with a collapsible emoji-based sidebar on desktop that transforms into a bottom dock on mobile, and a main canvas area for draggable/resizable widgets. The app prioritizes a futuristic, clean aesthetic with glassmorphism effects, neon accents, and smooth 60fps animations.

## V4 Updates (January 2026)

### Addon Shop
- Marketplace UI for browsing available addons
- 4 categories: widgets, themes, tools, games
- Install/uninstall system with state tracking
- Coming Soon locked items for future features

### Enhanced Settings Panel
- Profile name customization
- RGB accent color picker (0-360 hue slider)
- Animation toggle
- Glow intensity settings (low/medium/high)
- Data export (JSON download)
- Reset layout functionality

### New Productivity Widgets
- **News**: Latest headlines display with mock data
- **Daily Stats**: Focus time, notes written, tasks completed, streak counter
- **Workout**: Quick exercise routines with play/pause
- **Focus Timer**: Pomodoro-style timer with presets (25/50/15 min)

### Collapsible Sidebar Navigation
- Emoji-based icons for visual clarity
- Toggle between 56px collapsed and 192px expanded
- Persistent navigation across pages
- Quick access to all features

### App State Tracking
- Storage key: `mike-app-state-v4`
- Focus time total tracking
- Notes written counter
- Tasks completed counter
- Installed addons array
- Settings object with user preferences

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
- 14 widget types: notes, applab, calendar, minigames, clock, weather, motivation, tasks, music, system, news, dailystats, workout, focustimer
- Widgets are typed entities with position, dimensions, and content
- Draggable by header with 8px snap grid
- Resizable via corner handles
- Z-index management (click to focus)
- State persists to localStorage

### Theming System
- Six color themes with preset hues
- CSS variables control neon accents (`--neon-hue`, `--neon-color`, `--neon-glow`)
- Custom hue slider for personalization (0-360)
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
      NewsWidget.tsx       # Headlines display (V4)
      DailyStatsWidget.tsx # Productivity metrics (V4)
      WorkoutWidget.tsx    # Exercise routines (V4)
      FocusTimerWidget.tsx # Pomodoro timer (V4)
      ComingSoonWidget.tsx # Placeholder for locked features
      Sidebar.tsx          # Collapsible desktop navigation
      BottomDock.tsx       # Mobile navigation
      WidgetPicker.tsx     # Widget launcher modal
      WidgetSearch.tsx     # Cmd+K search
      SetupsModal.tsx      # Layout management
      ThemePanel.tsx       # Theme & accent picker
      AddonShop.tsx        # Marketplace UI (V4)
      SettingsPanel.tsx    # User settings (V4)
    hooks/
      useAppState.ts       # State with localStorage (V4 updated)
      useMobile.ts         # Responsive detection
    pages/
      MikeApp.tsx          # Main app component
server/
shared/
  schema.ts               # Types and schemas (V4 updated)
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

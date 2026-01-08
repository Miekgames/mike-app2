# Mike App V5

## Overview

Mike App V5 is a major evolution of the personal OS-style web dashboard, making MIKE "aware" with smart context features. It features a responsive layout with a collapsible emoji-based sidebar on desktop that transforms into a bottom dock on mobile, and a main canvas area for draggable/resizable widgets. The app prioritizes a futuristic, clean aesthetic with glassmorphism effects, neon accents, micro-animations, and smooth 60fps animations.

## V5 Updates (January 2026)

### Smart Context Engine
- Time-of-day detection (morning/afternoon/evening/night)
- Suggested widgets based on time and activity
- Dynamic accent hue shifts throughout the day
- Focus mode tracking and visual effects

### Widget Manager v2
- Lock/unlock widget positions (prevents move/resize)
- Duplicate widgets with offset positioning
- Temporary widget indicator (Clock icon)
- Widget folders system (create/delete/add/remove)
- Widget presets for quick layouts

### Addon Shop v2
- 5-star rating system with review counts
- Official (blue badge) vs Community (purple) badges
- Featured addon section with Crown badge
- Version display and update indicators

### Enhanced Settings Panel v5
- Dynamic Accent toggle (time-based color shifts)
- Micro-Animations toggle (hover physics, elastic, pulse)
- Focus Break toggle (suggest games after focus)
- Haptic Feedback toggle
- Experimental Widgets toggle (BETA badge)
- Backup/Restore data buttons

### Micro-Animations System
- neonPulse keyframe animation
- breathe animation for UI elements
- elasticScale for widget creation
- widget-micro-animate class with hover lift
- hover-physics for buttons
- focus-mode visual effects
- Time-based glow adjustments

### MiniGames v2 (Foundation)
- Game score tracking system
- High score retrieval per game
- Focus break game suggestions

### App State Tracking
- Storage key: `mike-app-state-v5`
- Automatic v4 to v5 migration system
- APP_VERSION constant for versioning
- Backup/restore failsafe
- Context state (time, mode, suggestions)
- Widget folders and presets
- Game scores tracking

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
- 15 widget types: notes, applab, calendar, minigames, clock, weather, motivation, tasks, music, system, news, dailystats, workout, focustimer, custom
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

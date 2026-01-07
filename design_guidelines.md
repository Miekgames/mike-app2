# Mike App Design Guidelines

## Design Philosophy
This is a **personal OS-style web application**, not a website. It should feel like a calm cyber desk - a futuristic, minimal workspace that prioritizes function and vibe over marketing.

## Visual Identity

### Color & Atmosphere
- **Dark Foundation**: Soft diagonal gradient background creating depth
- **Neon Accents**: Single accent color using CSS variables (themeable)
- **Glassmorphism**: Panels use blur + transparency for floating, layered effect
- **Available Themes**: Blue, Purple, Green, Red (user-switchable)

### Design Language
- Calm, futuristic, clean aesthetic
- No clutter or unnecessary elements
- Smooth hover animations with neon glow effects
- Minimal text - prioritize emoji-based iconography
- Professional polish - no lag, no jank

## Layout Structure

### App Shell
- **Fullscreen Application**: Fixed viewport, no scrolling
- **Left Sidebar**: Vertical navigation bar, fixed width
- **Main Canvas**: Dynamic workspace for widgets

### Sidebar Design
- Emoji-only icons (no text labels)
- Navigation items:
  - 📝 Notes
  - 🧪 App Lab
  - 📅 Calendar (visibly disabled)
  - 🎮 Mini-Games (visibly disabled)
  - ⚙️ Settings (theme switcher)
- Hover states with accent glow
- Clear active/inactive visual states

## Widget System (Core Experience)

### Widget Anatomy
Each widget consists of:
- **Header Bar**: Title + control buttons (pin, close)
- **Body**: Content area specific to widget type
- **Resize Handle**: Bottom-right corner (visible when unpinned)

### Widget Interactions
- Draggable by header
- Resizable via bottom-right handle
- Pinnable (locks position/size)
- Closeable
- Smooth transitions for all states

### Widget Types

**1. Notes Widget**
- Clean textarea interface
- Minimal chrome
- Focus on content

**2. App Lab Widget**
- Split-pane layout (50/50)
- Left: Code editor (textarea with monospace font)
- Right: Live preview (iframe)
- Clear visual separation between panes

**3. Disabled Widgets** (Calendar, Mini-Games)
- Visible but inactive in picker
- Grayed out/desaturated appearance

## Widget Picker Modal

### Layout
- Centered overlay with backdrop blur
- Grid layout showcasing widget types
- Each tile shows widget icon + name
- Disabled tiles clearly distinguishable

### Interaction
- Click tile to spawn widget
- Click outside to dismiss
- Smooth fade-in/fade-out transitions

## Theme System

### Implementation
- CSS variable-based (instant switching)
- Cycling through ⚙️ settings icon
- Affects accent color throughout app
- Theme persists across sessions

### Theme Palette
Each theme provides a neon accent color that influences:
- Widget borders/glows
- Hover states
- Active indicators
- Button highlights

## Interaction Patterns

### Animations
- All transitions: smooth, consistent timing
- Hover effects: subtle glow using accent color
- Widget spawn: gentle fade + scale
- No distracting motion - purposeful only

### Controls
- Clear visual feedback on all interactive elements
- Consistent icon sizes across app
- Sufficient touch targets for all controls

## Typography
- Clean, modern sans-serif
- Comfortable reading sizes
- Monospace for code editor
- Minimal text overall - let the interface speak

## No Images Required
This is a pure UI application - no hero images, photography, or decorative graphics needed. The visual impact comes from the glassmorphic panels, neon accents, and smooth interactions.

## Polish Requirements
- Zero errors on load
- Instant responsiveness
- Smooth 60fps animations
- Professional-grade visual refinement
- Feels like a real product, not a prototype
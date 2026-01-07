import { FileText, FlaskConical, Calendar, Gamepad2, Palette, LayoutGrid, Clock, Cloud, Zap, CheckSquare, Music, Monitor, Search } from "lucide-react";
import type { Theme, WidgetType } from "@shared/schema";

interface SidebarProps {
  onOpenPicker: () => void;
  onOpenTheme: () => void;
  onOpenSetups: () => void;
  onOpenSearch: () => void;
  theme: Theme;
}

const navItems: { id: WidgetType; icon: typeof FileText; label: string; enabled: boolean }[] = [
  { id: "notes", icon: FileText, label: "Notes", enabled: true },
  { id: "tasks", icon: CheckSquare, label: "Tasks", enabled: true },
  { id: "clock", icon: Clock, label: "Clock", enabled: true },
  { id: "weather", icon: Cloud, label: "Weather", enabled: true },
  { id: "motivation", icon: Zap, label: "Motivation", enabled: true },
  { id: "music", icon: Music, label: "Focus", enabled: true },
  { id: "applab", icon: FlaskConical, label: "App Lab", enabled: true },
  { id: "system", icon: Monitor, label: "System", enabled: true },
  { id: "minigames", icon: Gamepad2, label: "Games", enabled: true },
  { id: "calendar", icon: Calendar, label: "Calendar", enabled: false },
];

export function Sidebar({ onOpenPicker, onOpenTheme, onOpenSetups, onOpenSearch, theme }: SidebarProps) {
  return (
    <aside
      className="fixed left-0 top-0 h-full w-14 hidden md:flex flex-col items-center py-4 gap-1 z-50"
      style={{
        background: "rgba(8, 10, 18, 0.9)",
        backdropFilter: "blur(24px)",
        borderRight: "1px solid rgba(255, 255, 255, 0.05)",
      }}
      data-testid="sidebar"
    >
      <div
        className="w-8 h-8 rounded-md mb-4 flex items-center justify-center font-bold text-sm cursor-pointer"
        onClick={onOpenPicker}
        style={{
          background: `linear-gradient(135deg, hsl(var(--neon-hue) 70% 45%), hsl(var(--neon-hue) 80% 55%))`,
          boxShadow: "var(--neon-glow-subtle)",
        }}
        data-testid="logo"
      >
        M
      </div>

      <button
        onClick={onOpenSearch}
        className="w-10 h-10 rounded-md flex items-center justify-center transition-all duration-200 mb-2 group relative"
        style={{ color: "var(--neon-color)" }}
        data-testid="button-search"
        title="Search (Cmd+K)"
      >
        <Search className="w-4 h-4" />
        <span
          className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          style={{
            background: "var(--neon-color)",
            boxShadow: "var(--neon-glow-subtle)",
          }}
        />
      </button>

      <div className="flex-1 flex flex-col gap-0.5 overflow-y-auto scrollbar-hide">
        {navItems.slice(0, 6).map((item) => {
          const Icon = item.icon;
          const isEnabled = item.enabled;

          return (
            <button
              key={item.id}
              onClick={() => isEnabled && onOpenPicker()}
              disabled={!isEnabled}
              className={`
                w-10 h-10 rounded-md flex items-center justify-center
                transition-all duration-200 relative group
                ${isEnabled 
                  ? "cursor-pointer" 
                  : "cursor-not-allowed opacity-30"
                }
              `}
              data-testid={`sidebar-${item.id}`}
              title={item.label}
            >
              <Icon 
                className="w-4 h-4 transition-colors duration-200" 
                style={{ 
                  color: isEnabled ? "var(--neon-color)" : "rgba(255, 255, 255, 0.25)" 
                }}
              />
              {isEnabled && (
                <span
                  className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  style={{
                    background: "var(--neon-color)",
                    boxShadow: "var(--neon-glow-subtle)",
                  }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-0.5">
        <button
          onClick={onOpenSetups}
          className="w-10 h-10 rounded-md flex items-center justify-center transition-all duration-200 group relative"
          style={{ color: "var(--neon-color)" }}
          data-testid="button-setups"
          title="Setups"
        >
          <LayoutGrid className="w-4 h-4" />
          <span
            className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            style={{
              background: "var(--neon-color)",
              boxShadow: "var(--neon-glow-subtle)",
            }}
          />
        </button>

        <button
          onClick={onOpenTheme}
          className="w-10 h-10 rounded-md flex items-center justify-center transition-all duration-200 group relative"
          style={{ color: "var(--neon-color)" }}
          data-testid="button-theme"
          title={`Theme: ${theme}`}
        >
          <Palette className="w-4 h-4" />
          <span
            className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            style={{
              background: "var(--neon-color)",
              boxShadow: "var(--neon-glow-subtle)",
            }}
          />
        </button>
      </div>
    </aside>
  );
}

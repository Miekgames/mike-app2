import { Settings, FileText, FlaskConical, Calendar, Gamepad2 } from "lucide-react";
import type { Theme } from "@shared/schema";

interface SidebarProps {
  onOpenPicker: (type: "notes" | "applab") => void;
  onCycleTheme: () => void;
  theme: Theme;
}

const navItems = [
  { id: "notes", icon: FileText, label: "Notes", enabled: true },
  { id: "applab", icon: FlaskConical, label: "App Lab", enabled: true },
  { id: "calendar", icon: Calendar, label: "Calendar", enabled: false },
  { id: "minigames", icon: Gamepad2, label: "Mini-Games", enabled: false },
] as const;

export function Sidebar({ onOpenPicker, onCycleTheme, theme }: SidebarProps) {
  return (
    <aside
      className="fixed left-0 top-0 h-full w-16 flex flex-col items-center py-6 gap-2 z-50"
      style={{
        background: "rgba(15, 17, 25, 0.85)",
        backdropFilter: "blur(20px)",
        borderRight: "1px solid rgba(255, 255, 255, 0.08)",
      }}
      data-testid="sidebar"
    >
      <div
        className="w-10 h-10 rounded-lg mb-4 flex items-center justify-center font-bold text-lg"
        style={{
          background: "var(--neon-color)",
          boxShadow: "var(--neon-glow)",
        }}
        data-testid="logo"
      >
        M
      </div>

      <div className="flex-1 flex flex-col gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isEnabled = item.enabled;

          return (
            <button
              key={item.id}
              onClick={() => isEnabled && onOpenPicker(item.id as "notes" | "applab")}
              disabled={!isEnabled}
              className={`
                w-12 h-12 rounded-lg flex items-center justify-center
                transition-all duration-200 relative group
                ${isEnabled 
                  ? "cursor-pointer hover:bg-white/10" 
                  : "cursor-not-allowed opacity-40"
                }
              `}
              style={isEnabled ? {
                color: "var(--neon-color)",
              } : {
                color: "rgba(255, 255, 255, 0.3)",
              }}
              data-testid={`sidebar-${item.id}`}
              title={item.label}
            >
              <Icon className="w-5 h-5" />
              {isEnabled && (
                <span
                  className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
                  style={{
                    boxShadow: "var(--neon-glow)",
                  }}
                />
              )}
            </button>
          );
        })}
      </div>

      <button
        onClick={onCycleTheme}
        className="w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-200 hover:bg-white/10 group relative"
        style={{ color: "var(--neon-color)" }}
        data-testid="button-settings"
        title={`Theme: ${theme}`}
      >
        <Settings className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
        <span
          className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
          style={{ boxShadow: "var(--neon-glow)" }}
        />
      </button>
    </aside>
  );
}

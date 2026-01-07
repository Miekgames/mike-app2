import { FileText, FlaskConical, Clock, Cloud, Zap, CheckSquare, Music, Monitor, Gamepad2, Palette, LayoutGrid, Plus, Search } from "lucide-react";
import type { Theme, WidgetType } from "@shared/schema";

interface BottomDockProps {
  onOpenPicker: () => void;
  onOpenTheme: () => void;
  onOpenSetups: () => void;
  onOpenSearch: () => void;
  theme: Theme;
}

export function BottomDock({ onOpenPicker, onOpenTheme, onOpenSetups, onOpenSearch }: BottomDockProps) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 safe-area-bottom"
      style={{
        background: "rgba(8, 10, 18, 0.95)",
        backdropFilter: "blur(24px)",
        borderTop: "1px solid rgba(255, 255, 255, 0.06)",
      }}
      data-testid="bottom-dock"
    >
      <div className="flex items-center justify-around px-2 py-2 max-w-lg mx-auto">
        <button
          onClick={onOpenPicker}
          className="flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-200 active:scale-95"
          data-testid="dock-add"
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, hsl(var(--neon-hue) 60% 40%), hsl(var(--neon-hue) 70% 35%))`,
              boxShadow: "var(--neon-glow-subtle)",
            }}
          >
            <Plus className="w-5 h-5 text-white" />
          </div>
          <span className="text-[10px] text-white/50">Add</span>
        </button>

        <button
          onClick={onOpenSearch}
          className="flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-200 active:scale-95"
          data-testid="dock-search"
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(255, 255, 255, 0.05)" }}
          >
            <Search className="w-5 h-5" style={{ color: "var(--neon-color)" }} />
          </div>
          <span className="text-[10px] text-white/50">Search</span>
        </button>

        <button
          onClick={onOpenSetups}
          className="flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-200 active:scale-95"
          data-testid="dock-setups"
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(255, 255, 255, 0.05)" }}
          >
            <LayoutGrid className="w-5 h-5" style={{ color: "var(--neon-color)" }} />
          </div>
          <span className="text-[10px] text-white/50">Setups</span>
        </button>

        <button
          onClick={onOpenTheme}
          className="flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-200 active:scale-95"
          data-testid="dock-theme"
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(255, 255, 255, 0.05)" }}
          >
            <Palette className="w-5 h-5" style={{ color: "var(--neon-color)" }} />
          </div>
          <span className="text-[10px] text-white/50">Theme</span>
        </button>
      </div>
    </nav>
  );
}

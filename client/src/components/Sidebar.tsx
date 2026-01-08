import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Theme } from "@shared/schema";

interface SidebarProps {
  onOpenPicker: () => void;
  onOpenTheme: () => void;
  onOpenSetups: () => void;
  onOpenSearch: () => void;
  onOpenAddonShop: () => void;
  onOpenSettings: () => void;
  currentPage: string;
  onChangePage: (page: string) => void;
  theme: Theme;
}

const navItems = [
  { id: "dashboard", emoji: "\u{1F3E0}", label: "Dashboard" },
  { id: "widgets", emoji: "\u{1F9E9}", label: "Widgets" },
  { id: "applab", emoji: "\u{1F9EA}", label: "App Lab" },
  { id: "addonshop", emoji: "\u{1F6D2}", label: "Addon Shop" },
  { id: "notes", emoji: "\u{1F4DD}", label: "Notes" },
  { id: "calendar", emoji: "\u{1F4C5}", label: "Calendar" },
  { id: "minigames", emoji: "\u{1F3AE}", label: "MiniGames" },
  { id: "settings", emoji: "\u2699\uFE0F", label: "Settings" },
];

export function Sidebar({ 
  onOpenPicker, 
  onOpenTheme, 
  onOpenSetups, 
  onOpenSearch, 
  onOpenAddonShop,
  onOpenSettings,
  currentPage,
  onChangePage,
  theme 
}: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleNavClick = (id: string) => {
    if (id === "widgets") {
      onOpenPicker();
    } else if (id === "addonshop") {
      onOpenAddonShop();
    } else if (id === "settings") {
      onOpenSettings();
    } else {
      onChangePage(id);
    }
  };

  return (
    <aside
      className={`fixed left-0 top-0 h-full hidden md:flex flex-col items-center py-4 gap-1 z-50 transition-all duration-300 ${isCollapsed ? "w-14" : "w-48"}`}
      style={{
        background: "rgba(8, 10, 18, 0.9)",
        backdropFilter: "blur(24px)",
        borderRight: "1px solid rgba(255, 255, 255, 0.05)",
      }}
      data-testid="sidebar"
    >
      <div className="flex items-center justify-between w-full px-3 mb-4">
        <div
          className="w-8 h-8 rounded-md flex items-center justify-center font-bold text-sm cursor-pointer flex-shrink-0"
          onClick={onOpenSearch}
          style={{
            background: `linear-gradient(135deg, hsl(var(--neon-hue) 70% 45%), hsl(var(--neon-hue) 80% 55%))`,
            boxShadow: "var(--neon-glow-subtle)",
          }}
          data-testid="logo"
        >
          M
        </div>
        {!isCollapsed && (
          <span className="text-sm font-semibold text-white/80 ml-2 flex-1">MIKE</span>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-6 h-6 rounded flex items-center justify-center text-white/30 hover:text-white/60 transition-colors"
          data-testid="button-collapse"
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      <div className="flex-1 flex flex-col gap-0.5 w-full px-2 overflow-y-auto scrollbar-hide">
        {navItems.map((item) => {
          const isActive = currentPage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`
                flex items-center gap-3 px-2 py-2.5 rounded-lg
                transition-all duration-200 relative group w-full
                ${isActive ? "bg-white/5" : "hover:bg-white/3"}
              `}
              data-testid={`sidebar-${item.id}`}
              title={isCollapsed ? item.label : undefined}
            >
              <span className="text-lg flex-shrink-0 w-8 text-center">{item.emoji}</span>
              {!isCollapsed && (
                <span className={`text-sm ${isActive ? "text-white/90" : "text-white/60"}`}>
                  {item.label}
                </span>
              )}
              {isActive && (
                <span
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r"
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

      <div className="flex flex-col gap-0.5 w-full px-2 pt-2 border-t border-white/5">
        <button
          onClick={onOpenSetups}
          className="flex items-center gap-3 px-2 py-2 rounded-lg transition-all duration-200 hover:bg-white/3 w-full"
          data-testid="button-setups"
          title={isCollapsed ? "Setups" : undefined}
        >
          <span className="text-lg flex-shrink-0 w-8 text-center">{"\u{1F4BE}"}</span>
          {!isCollapsed && <span className="text-sm text-white/60">Setups</span>}
        </button>

        <button
          onClick={onOpenTheme}
          className="flex items-center gap-3 px-2 py-2 rounded-lg transition-all duration-200 hover:bg-white/3 w-full"
          data-testid="button-theme"
          title={isCollapsed ? `Theme: ${theme}` : undefined}
        >
          <span className="text-lg flex-shrink-0 w-8 text-center">{"\u{1F3A8}"}</span>
          {!isCollapsed && <span className="text-sm text-white/60">Theme</span>}
        </button>
      </div>
    </aside>
  );
}

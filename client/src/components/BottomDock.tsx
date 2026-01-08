import { Palette, Search } from "lucide-react";
import type { Theme } from "@shared/schema";

interface BottomDockProps {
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
  { id: "dashboard", emoji: "\u{1F3E0}", label: "Home" },
  { id: "widgets", emoji: "\u{1F9E9}", label: "Widgets" },
  { id: "search", emoji: null, icon: Search, label: "Search" },
  { id: "theme", emoji: null, icon: Palette, label: "Theme" },
  { id: "settings", emoji: "\u2699\uFE0F", label: "Settings" },
];

export function BottomDock({ 
  onOpenPicker, 
  onOpenTheme,
  onOpenSetups,
  onOpenSearch,
  onOpenAddonShop,
  onOpenSettings,
  currentPage,
  onChangePage,
}: BottomDockProps) {
  const handleNavClick = (id: string) => {
    if (id === "widgets") {
      onOpenPicker();
    } else if (id === "addonshop") {
      onOpenAddonShop();
    } else if (id === "settings") {
      onOpenSettings();
    } else if (id === "theme") {
      onOpenTheme();
    } else if (id === "search") {
      onOpenSearch();
    } else if (id === "setups") {
      onOpenSetups();
    } else {
      onChangePage(id);
    }
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 h-16 md:hidden flex items-center justify-around z-50 safe-area-bottom"
      style={{
        background: "rgba(8, 10, 18, 0.95)",
        backdropFilter: "blur(24px)",
        borderTop: "1px solid rgba(255, 255, 255, 0.05)",
      }}
      data-testid="bottom-dock"
    >
      {navItems.map((item) => {
        const isActive = currentPage === item.id;
        const IconComponent = item.icon;

        return (
          <button
            key={item.id}
            onClick={() => handleNavClick(item.id)}
            className="flex flex-col items-center justify-center gap-0.5 px-3 py-2 rounded-lg transition-all duration-200 relative"
            data-testid={`dock-${item.id}`}
          >
            {item.emoji ? (
              <span className={`text-lg ${isActive ? "" : "opacity-50"}`}>{item.emoji}</span>
            ) : IconComponent ? (
              <IconComponent className={`w-5 h-5 ${isActive ? "text-white" : "text-white/50"}`} />
            ) : null}
            <span className={`text-[9px] ${isActive ? "text-white/80" : "text-white/40"}`}>
              {item.label}
            </span>
            {isActive && (
              <span
                className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full"
                style={{
                  background: "var(--neon-color)",
                  boxShadow: "var(--neon-glow-subtle)",
                }}
              />
            )}
          </button>
        );
      })}
    </nav>
  );
}

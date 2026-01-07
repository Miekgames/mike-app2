import { useState, useCallback } from "react";
import { X, Check } from "lucide-react";
import type { Theme } from "@shared/schema";
import { themes, themeHues } from "@shared/schema";

interface ThemePanelProps {
  isOpen: boolean;
  onClose: () => void;
  currentTheme: Theme;
  currentHue: number;
  onSetTheme: (theme: Theme) => void;
  onSetHue: (hue: number) => void;
}

const themeLabels: Record<Theme, string> = {
  "neon-blue": "Neon Blue",
  "violet": "Violet",
  "emerald": "Emerald",
  "crimson": "Crimson",
  "amber": "Amber",
  "rose": "Rose",
};

export function ThemePanel({
  isOpen,
  onClose,
  currentTheme,
  currentHue,
  onSetTheme,
  onSetHue,
}: ThemePanelProps) {
  const [customHue, setCustomHue] = useState(currentHue);

  const handleHueChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const hue = parseInt(e.target.value, 10);
    setCustomHue(hue);
    onSetHue(hue);
  }, [onSetHue]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[1001] flex items-center justify-center"
      onClick={onClose}
      data-testid="theme-panel-overlay"
    >
      <div
        className="absolute inset-0"
        style={{ background: "rgba(0, 0, 0, 0.7)", backdropFilter: "blur(4px)" }}
      />

      <div
        className="relative w-[340px] overflow-hidden animate-fade-in"
        style={{
          background: "rgba(12, 14, 22, 0.95)",
          backdropFilter: "blur(24px)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          borderRadius: "20px",
          boxShadow: "0 24px 64px rgba(0, 0, 0, 0.6), inset 0 1px 1px rgba(255, 255, 255, 0.03)",
        }}
        onClick={(e) => e.stopPropagation()}
        data-testid="theme-panel"
      >
        <div
          className="flex items-center justify-between px-5 py-4 border-b"
          style={{ borderColor: "rgba(255, 255, 255, 0.06)" }}
        >
          <h2 className="text-base font-semibold text-white/90">Theme</h2>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-md flex items-center justify-center text-white/40 transition-all duration-200 hover:bg-white/5 hover:text-white/70"
            data-testid="button-close-theme"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4">
          <h3 className="text-xs font-medium text-white/40 uppercase tracking-wider mb-3">Presets</h3>
          <div className="grid grid-cols-3 gap-2 mb-6">
            {themes.map((theme) => {
              const isActive = currentTheme === theme;
              const hue = themeHues[theme];

              return (
                <button
                  key={theme}
                  onClick={() => onSetTheme(theme)}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl transition-all duration-200"
                  style={{
                    background: isActive ? `hsl(${hue} 40% 15% / 0.5)` : "rgba(255, 255, 255, 0.02)",
                    border: isActive ? `1px solid hsl(${hue} 60% 40% / 0.4)` : "1px solid transparent",
                  }}
                  data-testid={`theme-${theme}`}
                >
                  <div
                    className="w-5 h-5 rounded-md flex items-center justify-center"
                    style={{
                      background: `hsl(${hue} 70% 50%)`,
                      boxShadow: `0 0 8px hsl(${hue} 80% 50% / 0.4)`,
                    }}
                  >
                    {isActive && <Check className="w-3 h-3 text-white" />}
                  </div>
                  <span className="text-sm text-white/75">{themeLabels[theme]}</span>
                </button>
              );
            })}
          </div>

          <h3 className="text-xs font-medium text-white/40 uppercase tracking-wider mb-3">Custom Accent</h3>
          <div className="space-y-3">
            <div
              className="h-8 rounded-lg"
              style={{
                background: `linear-gradient(to right, 
                  hsl(0 70% 50%), 
                  hsl(60 70% 50%), 
                  hsl(120 70% 50%), 
                  hsl(180 70% 50%), 
                  hsl(240 70% 50%), 
                  hsl(300 70% 50%), 
                  hsl(360 70% 50%)
                )`,
                borderRadius: "8px",
              }}
            />
            <input
              type="range"
              min="0"
              max="360"
              value={customHue}
              onChange={handleHueChange}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, 
                  hsl(0 70% 50%), 
                  hsl(60 70% 50%), 
                  hsl(120 70% 50%), 
                  hsl(180 70% 50%), 
                  hsl(240 70% 50%), 
                  hsl(300 70% 50%), 
                  hsl(360 70% 50%)
                )`,
              }}
              data-testid="slider-hue"
            />
            <div className="flex items-center justify-between">
              <span className="text-xs text-white/40">Hue: {customHue}</span>
              <div
                className="w-8 h-8 rounded-lg"
                style={{
                  background: `hsl(${customHue} 70% 50%)`,
                  boxShadow: `0 0 12px hsl(${customHue} 80% 50% / 0.5)`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

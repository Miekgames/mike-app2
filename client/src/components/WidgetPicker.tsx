import { useCallback } from "react";
import { X, FileText, FlaskConical, Calendar, Gamepad2, Clock, Cloud, Zap, CheckSquare, Music, Monitor, Newspaper, BarChart3, Dumbbell, Timer } from "lucide-react";
import type { WidgetType } from "@shared/schema";
import { widgetCategories, enabledWidgets } from "@shared/schema";

interface WidgetPickerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectWidget: (type: WidgetType) => void;
  preselectedType: WidgetType | null;
}

const widgetInfo: Record<WidgetType, { icon: typeof FileText; label: string; description: string }> = {
  notes: { icon: FileText, label: "Notes", description: "Quick notes with markdown support" },
  applab: { icon: FlaskConical, label: "App Lab", description: "HTML/CSS/JS playground" },
  calendar: { icon: Calendar, label: "Calendar", description: "Coming soon" },
  minigames: { icon: Gamepad2, label: "Tic-Tac-Toe", description: "Classic mini-game" },
  clock: { icon: Clock, label: "Clock", description: "Digital or analog time" },
  weather: { icon: Cloud, label: "Weather", description: "Current conditions" },
  motivation: { icon: Zap, label: "Motivation", description: "Daily quotes & streaks" },
  tasks: { icon: CheckSquare, label: "Tasks", description: "Quick todo list" },
  music: { icon: Music, label: "Focus Sounds", description: "Ambient sounds & timer" },
  system: { icon: Monitor, label: "System", description: "OS status vibes" },
  news: { icon: Newspaper, label: "News", description: "Latest headlines" },
  dailystats: { icon: BarChart3, label: "Daily Stats", description: "Your productivity metrics" },
  workout: { icon: Dumbbell, label: "Workout", description: "Quick exercise routines" },
  focustimer: { icon: Timer, label: "Focus Timer", description: "Pomodoro-style timer" },
};

const categoryLabels = {
  productivity: "Productivity",
  utilities: "Utilities",
  dev: "Development",
  fun: "Fun & Focus",
  lifestyle: "Lifestyle",
};

export function WidgetPicker({ isOpen, onClose, onSelectWidget, preselectedType }: WidgetPickerProps) {
  const handleSelect = useCallback((type: WidgetType) => {
    if (enabledWidgets[type]) {
      onSelectWidget(type);
    }
  }, [onSelectWidget]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[1001] flex items-center justify-center p-4"
      onClick={onClose}
      data-testid="widget-picker-overlay"
    >
      <div
        className="absolute inset-0"
        style={{ background: "rgba(0, 0, 0, 0.7)", backdropFilter: "blur(4px)" }}
      />

      <div
        className="relative w-full max-w-md max-h-[80vh] overflow-hidden animate-fade-in"
        style={{
          background: "rgba(12, 14, 22, 0.95)",
          backdropFilter: "blur(24px)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          borderRadius: "20px",
          boxShadow: "0 24px 64px rgba(0, 0, 0, 0.6), inset 0 1px 1px rgba(255, 255, 255, 0.03)",
        }}
        onClick={(e) => e.stopPropagation()}
        data-testid="widget-picker-modal"
      >
        <div
          className="flex items-center justify-between px-5 py-4 border-b"
          style={{ borderColor: "rgba(255, 255, 255, 0.06)" }}
        >
          <h2 className="text-base font-semibold text-white/90">Add Widget</h2>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-md flex items-center justify-center text-white/40 transition-all duration-200 hover:bg-white/5 hover:text-white/70"
            data-testid="button-close-picker"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto max-h-[60vh] scrollbar-hide">
          {Object.entries(widgetCategories).map(([category, types]) => (
            <div key={category} className="mb-5 last:mb-0">
              <h3 className="text-xs font-medium text-white/40 uppercase tracking-wider mb-2 px-1">
                {categoryLabels[category as keyof typeof categoryLabels]}
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {types.map((type) => {
                  const info = widgetInfo[type as WidgetType];
                  if (!info) return null;
                  const Icon = info.icon;
                  const isEnabled = enabledWidgets[type as WidgetType];
                  const isPreselected = preselectedType === type;

                  return (
                    <button
                      key={type}
                      onClick={() => handleSelect(type as WidgetType)}
                      disabled={!isEnabled}
                      className={`
                        flex flex-col items-center gap-2 px-3 py-4 rounded-xl text-center
                        transition-all duration-200
                        ${isEnabled ? "cursor-pointer active:scale-95" : "cursor-not-allowed opacity-30"}
                        ${isPreselected ? "" : isEnabled ? "hover:bg-white/5" : ""}
                      `}
                      style={{
                        background: isPreselected ? "hsl(var(--neon-hue) 40% 15% / 0.5)" : "rgba(255, 255, 255, 0.02)",
                        border: isPreselected ? "1px solid hsl(var(--neon-hue) 60% 40% / 0.4)" : "1px solid rgba(255, 255, 255, 0.04)",
                      }}
                      data-testid={`picker-${type}`}
                    >
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{
                          background: isEnabled ? "hsl(var(--neon-hue) 30% 15% / 0.5)" : "rgba(255, 255, 255, 0.03)",
                        }}
                      >
                        <Icon
                          className="w-6 h-6"
                          style={{ color: isEnabled ? "var(--neon-color)" : "rgba(255, 255, 255, 0.2)" }}
                        />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-white/85">{info.label}</div>
                        <div className="text-[10px] text-white/35 mt-0.5">{info.description}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

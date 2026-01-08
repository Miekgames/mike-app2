import { useState, useCallback, useEffect, useRef } from "react";
import { Search, FileText, FlaskConical, Clock, Cloud, Zap, CheckSquare, Music, Monitor, Gamepad2, Calendar, Newspaper, BarChart3, Dumbbell, Timer } from "lucide-react";
import type { WidgetType } from "@shared/schema";
import { enabledWidgets } from "@shared/schema";

interface WidgetSearchProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectWidget: (type: WidgetType) => void;
}

const widgetInfo: Record<WidgetType, { icon: typeof FileText; label: string; keywords: string[] }> = {
  notes: { icon: FileText, label: "Notes", keywords: ["note", "text", "write", "memo"] },
  applab: { icon: FlaskConical, label: "App Lab", keywords: ["code", "html", "css", "javascript", "dev"] },
  calendar: { icon: Calendar, label: "Calendar", keywords: ["date", "event", "schedule"] },
  minigames: { icon: Gamepad2, label: "Tic-Tac-Toe", keywords: ["game", "play", "fun", "tictactoe"] },
  clock: { icon: Clock, label: "Clock", keywords: ["time", "watch", "digital", "analog"] },
  weather: { icon: Cloud, label: "Weather", keywords: ["temperature", "rain", "sun", "forecast"] },
  motivation: { icon: Zap, label: "Motivation", keywords: ["quote", "inspire", "streak"] },
  tasks: { icon: CheckSquare, label: "Tasks", keywords: ["todo", "task", "checklist", "list"] },
  music: { icon: Music, label: "Focus Sounds", keywords: ["music", "lofi", "ambient", "focus", "timer"] },
  system: { icon: Monitor, label: "System", keywords: ["status", "cpu", "memory", "os"] },
  news: { icon: Newspaper, label: "News", keywords: ["headlines", "articles", "feed"] },
  dailystats: { icon: BarChart3, label: "Daily Stats", keywords: ["statistics", "progress", "metrics"] },
  workout: { icon: Dumbbell, label: "Workout", keywords: ["exercise", "fitness", "gym"] },
  focustimer: { icon: Timer, label: "Focus Timer", keywords: ["pomodoro", "productivity", "break"] },
};

export function WidgetSearch({ isOpen, onClose, onSelectWidget }: WidgetSearchProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery("");
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (!isOpen) {
          onClose();
        }
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const filteredWidgets = Object.entries(widgetInfo).filter(([type, info]) => {
    if (!enabledWidgets[type as WidgetType]) return false;
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      info.label.toLowerCase().includes(q) ||
      info.keywords.some((k) => k.includes(q))
    );
  });

  const handleSelect = useCallback((type: WidgetType) => {
    onSelectWidget(type);
    onClose();
  }, [onSelectWidget, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[1002] flex items-start justify-center pt-[15vh]"
      onClick={onClose}
      data-testid="widget-search-overlay"
    >
      <div
        className="absolute inset-0"
        style={{ background: "rgba(0, 0, 0, 0.8)", backdropFilter: "blur(8px)" }}
      />

      <div
        className="relative w-full max-w-md mx-4 animate-fade-in"
        style={{
          background: "rgba(12, 14, 22, 0.98)",
          backdropFilter: "blur(24px)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          borderRadius: "20px",
          boxShadow: "0 24px 64px rgba(0, 0, 0, 0.6), var(--neon-glow-subtle)",
        }}
        onClick={(e) => e.stopPropagation()}
        data-testid="widget-search-modal"
      >
        <div className="flex items-center gap-3 px-4 py-4 border-b" style={{ borderColor: "rgba(255, 255, 255, 0.06)" }}>
          <Search className="w-5 h-5" style={{ color: "var(--neon-color)" }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search widgets..."
            className="flex-1 bg-transparent border-none outline-none text-base text-white/90 placeholder:text-white/30"
            data-testid="input-search"
          />
          <kbd className="hidden sm:flex items-center gap-1 px-2 py-1 rounded text-[10px] text-white/30 bg-white/5">
            ESC
          </kbd>
        </div>

        <div className="max-h-[50vh] overflow-y-auto p-2 scrollbar-hide">
          {filteredWidgets.length === 0 ? (
            <div className="px-4 py-8 text-center text-white/30 text-sm">
              No widgets found
            </div>
          ) : (
            <div className="space-y-1">
              {filteredWidgets.map(([type, info]) => {
                const Icon = info.icon;
                return (
                  <button
                    key={type}
                    onClick={() => handleSelect(type as WidgetType)}
                    className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-all duration-200 hover:bg-white/5"
                    data-testid={`search-result-${type}`}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{
                        background: "hsl(var(--neon-hue) 30% 15% / 0.5)",
                      }}
                    >
                      <Icon className="w-5 h-5" style={{ color: "var(--neon-color)" }} />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white/85">{info.label}</div>
                      <div className="text-xs text-white/35">{info.keywords.slice(0, 3).join(", ")}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div
          className="px-4 py-3 border-t flex items-center justify-between"
          style={{ borderColor: "rgba(255, 255, 255, 0.06)" }}
        >
          <span className="text-xs text-white/30">
            {filteredWidgets.length} widget{filteredWidgets.length !== 1 ? "s" : ""}
          </span>
          <div className="hidden sm:flex items-center gap-2 text-[10px] text-white/30">
            <kbd className="px-1.5 py-0.5 rounded bg-white/5">Cmd</kbd>
            <span>+</span>
            <kbd className="px-1.5 py-0.5 rounded bg-white/5">K</kbd>
            <span>to search</span>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useCallback } from "react";
import { X, FileText, FlaskConical, Calendar, Gamepad2 } from "lucide-react";
import type { WidgetType } from "@shared/schema";
import { widgetCategories } from "@shared/schema";

interface WidgetPickerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectWidget: (type: WidgetType) => void;
  preselectedType: WidgetType | null;
}

const widgetInfo: Record<WidgetType, { icon: typeof FileText; label: string; description: string; enabled: boolean }> = {
  notes: { icon: FileText, label: "Notes", description: "Quick notes with editable titles", enabled: true },
  applab: { icon: FlaskConical, label: "App Lab", description: "HTML/CSS/JS playground with live preview", enabled: true },
  calendar: { icon: Calendar, label: "Calendar", description: "Coming soon", enabled: false },
  minigames: { icon: Gamepad2, label: "Tic-Tac-Toe", description: "A classic mini-game to relax", enabled: true },
};

const categoryLabels = {
  productivity: "Productivity",
  dev: "Development",
  fun: "Fun",
};

export function WidgetPicker({ isOpen, onClose, onSelectWidget, preselectedType }: WidgetPickerProps) {
  const handleSelect = useCallback((type: WidgetType) => {
    if (widgetInfo[type].enabled) {
      onSelectWidget(type);
    }
  }, [onSelectWidget]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[1001] flex items-center justify-center"
      onClick={onClose}
      data-testid="widget-picker-overlay"
    >
      <div
        className="absolute inset-0"
        style={{ background: "rgba(0, 0, 0, 0.7)", backdropFilter: "blur(4px)" }}
      />

      <div
        className="relative w-[440px] max-h-[80vh] overflow-hidden animate-fade-in"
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

        <div className="p-4 overflow-y-auto max-h-[60vh]">
          {Object.entries(widgetCategories).map(([category, types]) => (
            <div key={category} className="mb-5 last:mb-0">
              <h3 className="text-xs font-medium text-white/40 uppercase tracking-wider mb-2 px-1">
                {categoryLabels[category as keyof typeof categoryLabels]}
              </h3>
              <div className="space-y-1.5">
                {types.map((type) => {
                  const info = widgetInfo[type as WidgetType];
                  const Icon = info.icon;
                  const isPreselected = preselectedType === type;

                  return (
                    <button
                      key={type}
                      onClick={() => handleSelect(type as WidgetType)}
                      disabled={!info.enabled}
                      className={`
                        w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left
                        transition-all duration-200
                        ${info.enabled ? "cursor-pointer" : "cursor-not-allowed opacity-40"}
                        ${isPreselected ? "" : info.enabled ? "hover:bg-white/5" : ""}
                      `}
                      style={{
                        background: isPreselected ? "hsl(var(--neon-hue) 40% 15% / 0.5)" : "transparent",
                        border: isPreselected ? "1px solid hsl(var(--neon-hue) 60% 40% / 0.4)" : "1px solid transparent",
                      }}
                      data-testid={`picker-${type}`}
                    >
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{
                          background: info.enabled ? "hsl(var(--neon-hue) 30% 15% / 0.5)" : "rgba(255, 255, 255, 0.03)",
                        }}
                      >
                        <Icon
                          className="w-5 h-5"
                          style={{ color: info.enabled ? "var(--neon-color)" : "rgba(255, 255, 255, 0.25)" }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-white/85">{info.label}</div>
                        <div className="text-xs text-white/40 truncate">{info.description}</div>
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

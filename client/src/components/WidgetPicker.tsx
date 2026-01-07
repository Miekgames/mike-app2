import { FileText, FlaskConical, Calendar, Gamepad2, X } from "lucide-react";
import type { WidgetType } from "@shared/schema";

interface WidgetPickerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectWidget: (type: WidgetType) => void;
  preselectedType?: "notes" | "applab" | null;
}

const widgetOptions = [
  { 
    type: "notes" as const, 
    icon: FileText, 
    label: "Notes", 
    description: "Quick notes and thoughts",
    enabled: true 
  },
  { 
    type: "applab" as const, 
    icon: FlaskConical, 
    label: "App Lab", 
    description: "HTML/CSS/JS experiments",
    enabled: true 
  },
  { 
    type: "calendar" as const, 
    icon: Calendar, 
    label: "Calendar", 
    description: "Coming soon",
    enabled: false 
  },
  { 
    type: "minigames" as const, 
    icon: Gamepad2, 
    label: "Mini-Games", 
    description: "Coming soon",
    enabled: false 
  },
];

export function WidgetPicker({ isOpen, onClose, onSelectWidget, preselectedType }: WidgetPickerProps) {
  if (!isOpen) return null;

  const handleSelect = (type: WidgetType, enabled: boolean) => {
    if (enabled) {
      onSelectWidget(type);
      onClose();
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[2000] flex items-center justify-center"
      style={{
        background: "rgba(0, 0, 0, 0.6)",
        backdropFilter: "blur(8px)",
      }}
      onClick={handleBackdropClick}
      data-testid="widget-picker-overlay"
    >
      <div
        className="relative w-full max-w-lg mx-4 p-6 rounded-2xl"
        style={{
          background: "rgba(25, 28, 42, 0.95)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5), var(--neon-glow)",
        }}
        data-testid="widget-picker-modal"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center text-white/40 transition-all duration-200 hover:bg-white/10 hover:text-white/70"
          data-testid="button-close-picker"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-xl font-semibold text-white mb-2">Add Widget</h2>
        <p className="text-white/50 text-sm mb-6">Choose a widget to add to your workspace</p>

        <div className="grid grid-cols-2 gap-3">
          {widgetOptions.map((option) => {
            const Icon = option.icon;
            const isHighlighted = preselectedType === option.type;

            return (
              <button
                key={option.type}
                onClick={() => handleSelect(option.type, option.enabled)}
                disabled={!option.enabled}
                className={`
                  p-4 rounded-xl text-left transition-all duration-200 group
                  ${option.enabled 
                    ? "cursor-pointer hover:bg-white/10" 
                    : "cursor-not-allowed opacity-40"
                  }
                  ${isHighlighted ? "ring-2" : ""}
                `}
                style={{
                  background: isHighlighted ? "rgba(var(--neon-hue), 100%, 60%, 0.1)" : "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  ringColor: option.enabled ? "var(--neon-color)" : "transparent",
                }}
                data-testid={`picker-${option.type}`}
              >
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-3 transition-all duration-200"
                  style={{
                    background: option.enabled ? "rgba(255, 255, 255, 0.05)" : "transparent",
                    color: option.enabled ? "var(--neon-color)" : "rgba(255, 255, 255, 0.3)",
                    boxShadow: option.enabled && isHighlighted ? "var(--neon-glow)" : "none",
                  }}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-medium text-white/90 mb-1">{option.label}</h3>
                <p className="text-xs text-white/40">{option.description}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

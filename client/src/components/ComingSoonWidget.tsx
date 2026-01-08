import { Widget } from "./Widget";
import { Sparkles } from "lucide-react";
import type { Widget as WidgetType } from "@shared/schema";

interface ComingSoonWidgetProps {
  widget: WidgetType;
  onUpdate: (id: string, updates: Partial<WidgetType>) => void;
  onRemove: (id: string) => void;
  onFocus: (id: string) => void;
  zIndex: number;
  featureName: string;
}

export function ComingSoonWidget({ widget, onUpdate, onRemove, onFocus, zIndex, featureName }: ComingSoonWidgetProps) {
  return (
    <Widget
      widget={widget}
      onUpdate={onUpdate}
      onRemove={onRemove}
      onFocus={onFocus}
      zIndex={zIndex}
      title={featureName}
    >
      <div className="flex flex-col items-center justify-center h-full text-center px-4">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
          style={{
            background: `linear-gradient(135deg, hsl(var(--neon-hue) 30% 15%), hsl(var(--neon-hue) 25% 10%))`,
            border: "1px solid rgba(255, 255, 255, 0.06)",
            boxShadow: "var(--neon-glow-subtle)",
          }}
        >
          <Sparkles className="w-7 h-7" style={{ color: "var(--neon-color)" }} />
        </div>
        <h3 className="text-lg font-medium text-white/80 mb-2">{featureName}</h3>
        <p className="text-sm text-white/40">Coming Soon</p>
        <div 
          className="mt-4 px-4 py-2 rounded-lg text-xs"
          style={{
            background: `hsl(var(--neon-hue) 30% 12% / 0.5)`,
            color: "var(--neon-color)",
            border: `1px solid hsl(var(--neon-hue) 40% 30% / 0.3)`,
          }}
        >
          In Development
        </div>
      </div>
    </Widget>
  );
}

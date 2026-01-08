import { Widget } from "./Widget";
import { BarChart3, Clock, FileText, CheckCircle, Zap } from "lucide-react";
import type { Widget as WidgetType } from "@shared/schema";

interface DailyStatsWidgetProps {
  widget: WidgetType;
  onUpdate: (id: string, updates: Partial<WidgetType>) => void;
  onRemove: (id: string) => void;
  onFocus: (id: string) => void;
  zIndex: number;
  focusTimeTotal: number;
  notesWritten: number;
  tasksCompleted: number;
  streak: number;
}

export function DailyStatsWidget({ 
  widget, 
  onUpdate, 
  onRemove, 
  onFocus, 
  zIndex,
  focusTimeTotal,
  notesWritten,
  tasksCompleted,
  streak,
}: DailyStatsWidgetProps) {
  const stats = [
    { label: "Focus Time", value: `${Math.floor(focusTimeTotal / 60)}h ${focusTimeTotal % 60}m`, icon: Clock, color: "210" },
    { label: "Notes Written", value: notesWritten.toString(), icon: FileText, color: "45" },
    { label: "Tasks Done", value: tasksCompleted.toString(), icon: CheckCircle, color: "160" },
    { label: "Streak", value: `${streak} days`, icon: Zap, color: "350" },
  ];

  return (
    <Widget
      widget={widget}
      onUpdate={onUpdate}
      onRemove={onRemove}
      onFocus={onFocus}
      zIndex={zIndex}
      title={widget.title || "Daily Stats"}
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="w-4 h-4" style={{ color: "var(--neon-color)" }} />
          <span className="text-xs text-white/50">Today's Progress</span>
        </div>
        
        <div className="grid grid-cols-2 gap-3 flex-1">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="p-3 rounded-xl flex flex-col"
                style={{
                  background: `linear-gradient(135deg, hsl(${stat.color} 30% 12%), hsl(${stat.color} 25% 8%))`,
                  border: `1px solid hsl(${stat.color} 40% 20% / 0.3)`,
                }}
                data-testid={`stat-${i}`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="w-3.5 h-3.5" style={{ color: `hsl(${stat.color} 60% 55%)` }} />
                  <span className="text-[10px] text-white/40">{stat.label}</span>
                </div>
                <span 
                  className="text-xl font-semibold"
                  style={{ 
                    color: `hsl(${stat.color} 50% 70%)`,
                    textShadow: `0 0 8px hsl(${stat.color} 60% 50% / 0.3)`,
                  }}
                >
                  {stat.value}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </Widget>
  );
}

import { useState, useEffect, useCallback } from "react";
import { Widget } from "./Widget";
import { Cpu, HardDrive, Wifi, Battery, Clock, Activity, Zap } from "lucide-react";
import type { Widget as WidgetType } from "@shared/schema";

interface SystemWidgetProps {
  widget: WidgetType;
  onUpdate: (id: string, updates: Partial<WidgetType>) => void;
  onRemove: (id: string) => void;
  onFocus: (id: string) => void;
  zIndex: number;
  widgetCount: number;
}

export function SystemWidget({ widget, onUpdate, onRemove, onFocus, zIndex, widgetCount }: SystemWidgetProps) {
  const [uptime, setUptime] = useState(0);
  const [stats, setStats] = useState({
    cpu: 23,
    memory: 45,
    network: "Online",
    battery: 87,
  });

  useEffect(() => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      setUptime(Math.floor((Date.now() - startTime) / 1000));
      setStats(prev => ({
        ...prev,
        cpu: Math.min(100, Math.max(5, prev.cpu + (Math.random() - 0.5) * 10)),
        memory: Math.min(100, Math.max(20, prev.memory + (Math.random() - 0.5) * 5)),
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleTitleChange = useCallback((title: string) => {
    onUpdate(widget.id, { title });
  }, [widget.id, onUpdate]);

  const formatUptime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hrs > 0) return `${hrs}h ${mins}m`;
    if (mins > 0) return `${mins}m ${secs}s`;
    return `${secs}s`;
  };

  const statItems = [
    { icon: Cpu, label: "CPU", value: `${Math.round(stats.cpu)}%`, color: stats.cpu > 80 ? 350 : "var(--neon-hue)" },
    { icon: HardDrive, label: "Memory", value: `${Math.round(stats.memory)}%`, color: stats.memory > 80 ? 350 : "var(--neon-hue)" },
    { icon: Wifi, label: "Network", value: stats.network, color: "var(--neon-hue)" },
    { icon: Battery, label: "Battery", value: `${stats.battery}%`, color: stats.battery < 20 ? 350 : "var(--neon-hue)" },
  ];

  return (
    <Widget
      widget={widget}
      onUpdate={onUpdate}
      onRemove={onRemove}
      onFocus={onFocus}
      zIndex={zIndex}
      title={widget.title || "System"}
      onTitleChange={handleTitleChange}
    >
      <div className="flex flex-col h-full p-4">
        <div
          className="flex items-center gap-3 mb-4 px-3 py-2.5 rounded-xl"
          style={{
            background: "linear-gradient(135deg, hsl(var(--neon-hue) 40% 12%), hsl(var(--neon-hue) 30% 8%))",
            border: "1px solid hsl(var(--neon-hue) 50% 30% / 0.3)",
          }}
        >
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, hsl(var(--neon-hue) 60% 40%), hsl(var(--neon-hue) 70% 35%))",
              boxShadow: "var(--neon-glow-subtle)",
            }}
          >
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-lg font-bold" style={{ color: "var(--neon-color)" }}>
              Mike OS v3.0
            </div>
            <div className="text-xs text-white/40">Personal Operating System</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-4">
          {statItems.map((item) => {
            const Icon = item.icon;
            const hue = typeof item.color === "number" ? item.color : undefined;
            return (
              <div
                key={item.label}
                className="px-3 py-2.5 rounded-lg"
                style={{ background: "rgba(255, 255, 255, 0.02)" }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Icon
                    className="w-3.5 h-3.5"
                    style={{
                      color: hue ? `hsl(${hue} 60% 55%)` : "var(--neon-color)",
                    }}
                  />
                  <span className="text-[10px] text-white/40 uppercase tracking-wider">{item.label}</span>
                </div>
                <div
                  className="text-sm font-medium"
                  style={{
                    color: hue ? `hsl(${hue} 60% 65%)` : "var(--neon-color)",
                  }}
                  data-testid={`stat-${item.label.toLowerCase()}`}
                >
                  {item.value}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex-1 flex flex-col justify-end gap-2">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-white/30" />
              <span className="text-xs text-white/40">Uptime</span>
            </div>
            <span className="text-xs" style={{ color: "var(--neon-color)" }} data-testid="uptime">
              {formatUptime(uptime)}
            </span>
          </div>
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <Activity className="w-3.5 h-3.5 text-white/30" />
              <span className="text-xs text-white/40">Active Widgets</span>
            </div>
            <span className="text-xs" style={{ color: "var(--neon-color)" }} data-testid="widget-count">
              {widgetCount}
            </span>
          </div>
        </div>
      </div>
    </Widget>
  );
}

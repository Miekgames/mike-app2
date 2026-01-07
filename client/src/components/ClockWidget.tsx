import { useState, useEffect, useCallback } from "react";
import { Widget } from "./Widget";
import { Globe } from "lucide-react";
import type { Widget as WidgetType } from "@shared/schema";

interface ClockWidgetProps {
  widget: WidgetType;
  onUpdate: (id: string, updates: Partial<WidgetType>) => void;
  onRemove: (id: string) => void;
  onFocus: (id: string) => void;
  zIndex: number;
}

const timezones = [
  { id: "local", label: "Local", offset: 0 },
  { id: "UTC", label: "UTC", offset: 0 },
  { id: "EST", label: "New York", offset: -5 },
  { id: "PST", label: "Los Angeles", offset: -8 },
  { id: "GMT", label: "London", offset: 0 },
  { id: "CET", label: "Paris", offset: 1 },
  { id: "JST", label: "Tokyo", offset: 9 },
];

export function ClockWidget({ widget, onUpdate, onRemove, onFocus, zIndex }: ClockWidgetProps) {
  const [time, setTime] = useState(new Date());
  const mode = widget.clockMode || "digital";
  const timezone = widget.timezone || "local";

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const toggleMode = useCallback(() => {
    onUpdate(widget.id, { clockMode: mode === "digital" ? "analog" : "digital" });
  }, [widget.id, mode, onUpdate]);

  const cycleTimezone = useCallback(() => {
    const currentIndex = timezones.findIndex(tz => tz.id === timezone);
    const nextIndex = (currentIndex + 1) % timezones.length;
    onUpdate(widget.id, { timezone: timezones[nextIndex].id });
  }, [widget.id, timezone, onUpdate]);

  const handleTitleChange = useCallback((title: string) => {
    onUpdate(widget.id, { title });
  }, [widget.id, onUpdate]);

  const getAdjustedTime = () => {
    if (timezone === "local") return time;
    const tz = timezones.find(t => t.id === timezone);
    if (!tz) return time;
    const utc = time.getTime() + time.getTimezoneOffset() * 60000;
    return new Date(utc + tz.offset * 3600000);
  };

  const adjustedTime = getAdjustedTime();
  const hours = adjustedTime.getHours();
  const minutes = adjustedTime.getMinutes();
  const seconds = adjustedTime.getSeconds();
  const currentTz = timezones.find(tz => tz.id === timezone);

  const hourDeg = (hours % 12) * 30 + minutes * 0.5;
  const minuteDeg = minutes * 6;
  const secondDeg = seconds * 6;

  return (
    <Widget
      widget={widget}
      onUpdate={onUpdate}
      onRemove={onRemove}
      onFocus={onFocus}
      zIndex={zIndex}
      title={widget.title || "Clock"}
      onTitleChange={handleTitleChange}
    >
      <div 
        className="flex flex-col items-center justify-center h-full p-4 cursor-pointer"
        onClick={toggleMode}
      >
        {mode === "digital" ? (
          <div className="text-center">
            <div
              className="text-5xl font-mono font-bold tracking-wider"
              style={{
                color: "var(--neon-color)",
                textShadow: "var(--neon-glow)",
              }}
              data-testid="digital-time"
            >
              {String(hours).padStart(2, "0")}
              <span className="animate-pulse">:</span>
              {String(minutes).padStart(2, "0")}
            </div>
            <div className="text-lg text-white/40 font-mono mt-1">
              {String(seconds).padStart(2, "0")}
            </div>
            <div className="text-xs text-white/30 mt-3">
              {adjustedTime.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}
            </div>
          </div>
        ) : (
          <div className="relative w-40 h-40">
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: "rgba(255, 255, 255, 0.02)",
                border: "2px solid rgba(255, 255, 255, 0.08)",
                boxShadow: "inset 0 0 30px rgba(0, 0, 0, 0.3)",
              }}
            />
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-2 rounded-full"
                style={{
                  background: i % 3 === 0 ? "var(--neon-color)" : "rgba(255, 255, 255, 0.2)",
                  left: "50%",
                  top: "8px",
                  transform: `translateX(-50%) rotate(${i * 30}deg)`,
                  transformOrigin: "50% 72px",
                  boxShadow: i % 3 === 0 ? "var(--neon-glow-subtle)" : "none",
                }}
              />
            ))}
            <div
              className="absolute w-1 rounded-full"
              style={{
                background: "var(--neon-color)",
                height: "28%",
                left: "50%",
                top: "22%",
                transform: `translateX(-50%) rotate(${hourDeg}deg)`,
                transformOrigin: "50% 100%",
                boxShadow: "var(--neon-glow-subtle)",
              }}
            />
            <div
              className="absolute w-0.5 rounded-full"
              style={{
                background: "rgba(255, 255, 255, 0.8)",
                height: "36%",
                left: "50%",
                top: "14%",
                transform: `translateX(-50%) rotate(${minuteDeg}deg)`,
                transformOrigin: "50% 100%",
              }}
            />
            <div
              className="absolute w-px rounded-full"
              style={{
                background: "hsl(0 70% 50%)",
                height: "40%",
                left: "50%",
                top: "10%",
                transform: `translateX(-50%) rotate(${secondDeg}deg)`,
                transformOrigin: "50% 100%",
              }}
            />
            <div
              className="absolute w-2 h-2 rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{
                background: "var(--neon-color)",
                boxShadow: "var(--neon-glow-subtle)",
              }}
            />
          </div>
        )}
        <div className="flex items-center gap-3 mt-3">
          <button
            onClick={(e) => { e.stopPropagation(); cycleTimezone(); }}
            className="flex items-center gap-1.5 px-2 py-1 rounded-md text-[10px] text-white/40 hover:bg-white/5 transition-all"
            data-testid="button-timezone"
          >
            <Globe className="w-3 h-3" />
            {currentTz?.label}
          </button>
          <span className="text-[10px] text-white/20">Tap clock to switch mode</span>
        </div>
      </div>
    </Widget>
  );
}

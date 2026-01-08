import { useState, useEffect, useCallback } from "react";
import { Widget } from "./Widget";
import { Timer, Play, Pause, RotateCcw, Coffee } from "lucide-react";
import type { Widget as WidgetType } from "@shared/schema";

interface FocusTimerWidgetProps {
  widget: WidgetType;
  onUpdate: (id: string, updates: Partial<WidgetType>) => void;
  onRemove: (id: string) => void;
  onFocus: (id: string) => void;
  zIndex: number;
  onFocusComplete: (minutes: number) => void;
}

const presets = [
  { label: "Pomodoro", work: 25, break: 5 },
  { label: "Deep Work", work: 50, break: 10 },
  { label: "Quick", work: 15, break: 3 },
];

export function FocusTimerWidget({ widget, onUpdate, onRemove, onFocus, zIndex, onFocusComplete }: FocusTimerWidgetProps) {
  const [selectedPreset, setSelectedPreset] = useState(0);
  const [timeLeft, setTimeLeft] = useState(presets[0].work * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);

  const preset = presets[selectedPreset];
  const totalSeconds = isBreak ? preset.break * 60 : preset.work * 60;
  const progress = ((totalSeconds - timeLeft) / totalSeconds) * 100;

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      if (!isBreak) {
        onFocusComplete(preset.work);
        setSessionsCompleted(prev => prev + 1);
        setIsBreak(true);
        setTimeLeft(preset.break * 60);
      } else {
        setIsBreak(false);
        setTimeLeft(preset.work * 60);
      }
      setIsRunning(false);
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft, isBreak, preset, onFocusComplete]);

  const handleReset = useCallback(() => {
    setIsRunning(false);
    setIsBreak(false);
    setTimeLeft(presets[selectedPreset].work * 60);
  }, [selectedPreset]);

  const handlePresetChange = useCallback((index: number) => {
    setSelectedPreset(index);
    setIsRunning(false);
    setIsBreak(false);
    setTimeLeft(presets[index].work * 60);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <Widget
      widget={widget}
      onUpdate={onUpdate}
      onRemove={onRemove}
      onFocus={onFocus}
      zIndex={zIndex}
      title={widget.title || "Focus Timer"}
    >
      <div className="flex flex-col h-full items-center justify-center">
        <div className="flex items-center gap-2 mb-4">
          {isBreak ? (
            <Coffee className="w-4 h-4" style={{ color: "hsl(160 60% 50%)" }} />
          ) : (
            <Timer className="w-4 h-4" style={{ color: "var(--neon-color)" }} />
          )}
          <span className="text-xs text-white/50">
            {isBreak ? "Break Time" : "Focus Mode"}
          </span>
        </div>

        <div className="flex gap-2 mb-6">
          {presets.map((p, i) => (
            <button
              key={p.label}
              onClick={() => handlePresetChange(i)}
              className={`px-3 py-1.5 rounded-lg text-xs transition-all duration-200 ${
                selectedPreset === i ? "text-white" : "text-white/40 hover:text-white/60"
              }`}
              style={{
                background: selectedPreset === i 
                  ? `hsl(var(--neon-hue) 40% 20% / 0.5)` 
                  : "transparent",
                border: selectedPreset === i 
                  ? `1px solid hsl(var(--neon-hue) 50% 40% / 0.3)` 
                  : "1px solid transparent",
              }}
              data-testid={`preset-${i}`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="relative w-36 h-36 mb-6">
          <svg className="w-full h-full -rotate-90">
            <circle
              cx="72"
              cy="72"
              r="64"
              fill="none"
              stroke="rgba(255, 255, 255, 0.05)"
              strokeWidth="8"
            />
            <circle
              cx="72"
              cy="72"
              r="64"
              fill="none"
              stroke={isBreak ? "hsl(160 60% 50%)" : "var(--neon-color)"}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 64}`}
              strokeDashoffset={`${2 * Math.PI * 64 * (1 - progress / 100)}`}
              style={{
                transition: "stroke-dashoffset 0.5s ease",
                filter: `drop-shadow(0 0 6px ${isBreak ? "hsl(160 60% 50% / 0.5)" : "hsl(var(--neon-hue) 70% 50% / 0.5)"})`,
              }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span 
              className="text-3xl font-mono font-semibold"
              style={{ 
                color: isBreak ? "hsl(160 60% 70%)" : "var(--neon-color)",
                textShadow: `0 0 12px ${isBreak ? "hsl(160 60% 50% / 0.4)" : "hsl(var(--neon-hue) 70% 50% / 0.4)"}`,
              }}
            >
              {formatTime(timeLeft)}
            </span>
            <span className="text-[10px] text-white/30 mt-1">
              {sessionsCompleted} sessions
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="w-14 h-14 rounded-full flex items-center justify-center transition-all duration-200"
            style={{
              background: isRunning 
                ? "rgba(255, 255, 255, 0.1)" 
                : `linear-gradient(135deg, hsl(var(--neon-hue) 60% 45%), hsl(var(--neon-hue) 70% 40%))`,
              boxShadow: !isRunning ? "var(--neon-glow-subtle)" : "none",
            }}
            data-testid="button-timer-toggle"
          >
            {isRunning ? (
              <Pause className="w-6 h-6 text-white" />
            ) : (
              <Play className="w-6 h-6 text-white ml-0.5" />
            )}
          </button>
          
          <button
            onClick={handleReset}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 transition-colors"
            data-testid="button-timer-reset"
          >
            <RotateCcw className="w-4 h-4 text-white/50" />
          </button>
        </div>
      </div>
    </Widget>
  );
}

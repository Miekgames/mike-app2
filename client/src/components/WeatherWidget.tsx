import { useState, useEffect, useCallback } from "react";
import { Widget } from "./Widget";
import { Sun, Cloud, CloudRain, CloudSnow, Wind, Droplets, ThermometerSun } from "lucide-react";
import type { Widget as WidgetType } from "@shared/schema";

interface WeatherWidgetProps {
  widget: WidgetType;
  onUpdate: (id: string, updates: Partial<WidgetType>) => void;
  onRemove: (id: string) => void;
  onFocus: (id: string) => void;
  zIndex: number;
}

type WeatherCondition = "sunny" | "cloudy" | "rainy" | "snowy" | "windy";

const weatherIcons: Record<WeatherCondition, typeof Sun> = {
  sunny: Sun,
  cloudy: Cloud,
  rainy: CloudRain,
  snowy: CloudSnow,
  windy: Wind,
};

const mockWeather = {
  temp: 72,
  condition: "sunny" as WeatherCondition,
  humidity: 45,
  wind: 8,
  location: "Your City",
  hourly: [
    { time: "Now", temp: 72, condition: "sunny" as WeatherCondition },
    { time: "2PM", temp: 75, condition: "sunny" as WeatherCondition },
    { time: "4PM", temp: 73, condition: "cloudy" as WeatherCondition },
    { time: "6PM", temp: 68, condition: "cloudy" as WeatherCondition },
    { time: "8PM", temp: 64, condition: "cloudy" as WeatherCondition },
  ],
};

export function WeatherWidget({ widget, onUpdate, onRemove, onFocus, zIndex }: WeatherWidgetProps) {
  const [weather] = useState(mockWeather);

  const handleTitleChange = useCallback((title: string) => {
    onUpdate(widget.id, { title });
  }, [widget.id, onUpdate]);

  const MainIcon = weatherIcons[weather.condition];

  return (
    <Widget
      widget={widget}
      onUpdate={onUpdate}
      onRemove={onRemove}
      onFocus={onFocus}
      zIndex={zIndex}
      title={widget.title || "Weather"}
      onTitleChange={handleTitleChange}
    >
      <div className="flex flex-col h-full p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div
              className="text-4xl font-bold"
              style={{ color: "var(--neon-color)", textShadow: "var(--neon-glow-subtle)" }}
              data-testid="weather-temp"
            >
              {weather.temp}°
            </div>
            <div className="text-sm text-white/50 mt-1">{weather.location}</div>
          </div>
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center animate-pulse-slow"
            style={{
              background: `linear-gradient(135deg, hsl(var(--neon-hue) 40% 20% / 0.5), hsl(var(--neon-hue) 50% 15% / 0.3))`,
            }}
          >
            <MainIcon
              className="w-8 h-8"
              style={{ color: "var(--neon-color)", filter: "drop-shadow(0 0 8px var(--neon-color))" }}
            />
          </div>
        </div>

        <div className="flex gap-4 mb-4 text-xs text-white/40">
          <div className="flex items-center gap-1.5">
            <Droplets className="w-3.5 h-3.5" style={{ color: "var(--neon-color)" }} />
            {weather.humidity}%
          </div>
          <div className="flex items-center gap-1.5">
            <Wind className="w-3.5 h-3.5" style={{ color: "var(--neon-color)" }} />
            {weather.wind} mph
          </div>
        </div>

        <div className="flex-1 flex items-end">
          <div className="flex gap-2 overflow-x-auto pb-1 w-full">
            {weather.hourly.map((hour, i) => {
              const HourIcon = weatherIcons[hour.condition];
              return (
                <div
                  key={i}
                  className="flex flex-col items-center gap-1 px-2 py-2 rounded-lg flex-shrink-0"
                  style={{
                    background: i === 0 ? "hsl(var(--neon-hue) 40% 15% / 0.4)" : "rgba(255, 255, 255, 0.02)",
                    border: i === 0 ? "1px solid hsl(var(--neon-hue) 50% 30% / 0.3)" : "1px solid transparent",
                  }}
                >
                  <span className="text-[10px] text-white/40">{hour.time}</span>
                  <HourIcon
                    className="w-4 h-4"
                    style={{ color: i === 0 ? "var(--neon-color)" : "rgba(255, 255, 255, 0.5)" }}
                  />
                  <span className="text-xs text-white/70">{hour.temp}°</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Widget>
  );
}

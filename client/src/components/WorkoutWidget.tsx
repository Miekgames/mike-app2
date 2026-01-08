import { useState } from "react";
import { Widget } from "./Widget";
import { Dumbbell, Play, Pause, RotateCcw } from "lucide-react";
import type { Widget as WidgetType } from "@shared/schema";

interface WorkoutWidgetProps {
  widget: WidgetType;
  onUpdate: (id: string, updates: Partial<WidgetType>) => void;
  onRemove: (id: string) => void;
  onFocus: (id: string) => void;
  zIndex: number;
}

const quickWorkouts = [
  { id: 1, name: "Morning Stretch", duration: "5 min", exercises: 6 },
  { id: 2, name: "Quick HIIT", duration: "15 min", exercises: 8 },
  { id: 3, name: "Core Blast", duration: "10 min", exercises: 5 },
  { id: 4, name: "Desk Break", duration: "3 min", exercises: 4 },
];

export function WorkoutWidget({ widget, onUpdate, onRemove, onFocus, zIndex }: WorkoutWidgetProps) {
  const [selectedWorkout, setSelectedWorkout] = useState<number | null>(null);
  const [isActive, setIsActive] = useState(false);

  return (
    <Widget
      widget={widget}
      onUpdate={onUpdate}
      onRemove={onRemove}
      onFocus={onFocus}
      zIndex={zIndex}
      title={widget.title || "Workout"}
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center gap-2 mb-3">
          <Dumbbell className="w-4 h-4" style={{ color: "var(--neon-color)" }} />
          <span className="text-xs text-white/50">Quick Workouts</span>
        </div>
        
        {selectedWorkout === null ? (
          <div className="flex-1 space-y-2 overflow-y-auto scrollbar-hide">
            {quickWorkouts.map((workout) => (
              <button
                key={workout.id}
                onClick={() => setSelectedWorkout(workout.id)}
                className="w-full p-3 rounded-lg text-left transition-all duration-200 group"
                style={{
                  background: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid rgba(255, 255, 255, 0.04)",
                }}
                data-testid={`workout-${workout.id}`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm text-white/80 font-medium group-hover:text-white transition-colors">
                      {workout.name}
                    </h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] text-white/40">{workout.duration}</span>
                      <span className="text-[10px] text-white/20">{workout.exercises} exercises</span>
                    </div>
                  </div>
                  <Play className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "var(--neon-color)" }} />
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center mb-4"
              style={{
                background: `linear-gradient(135deg, hsl(var(--neon-hue) 40% 25%), hsl(var(--neon-hue) 35% 18%))`,
                boxShadow: isActive ? "var(--neon-glow)" : "var(--neon-glow-subtle)",
              }}
            >
              <Dumbbell className="w-8 h-8" style={{ color: "var(--neon-color)" }} />
            </div>
            
            <h4 className="text-sm text-white/80 font-medium mb-1">
              {quickWorkouts.find(w => w.id === selectedWorkout)?.name}
            </h4>
            <p className="text-xs text-white/40 mb-4">
              {quickWorkouts.find(w => w.id === selectedWorkout)?.duration}
            </p>
            
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsActive(!isActive)}
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200"
                style={{
                  background: isActive 
                    ? "rgba(255, 255, 255, 0.1)" 
                    : `linear-gradient(135deg, hsl(var(--neon-hue) 60% 45%), hsl(var(--neon-hue) 70% 40%))`,
                  boxShadow: !isActive ? "var(--neon-glow-subtle)" : "none",
                }}
                data-testid="button-play-pause"
              >
                {isActive ? (
                  <Pause className="w-5 h-5 text-white" />
                ) : (
                  <Play className="w-5 h-5 text-white ml-0.5" />
                )}
              </button>
              
              <button
                onClick={() => {
                  setSelectedWorkout(null);
                  setIsActive(false);
                }}
                className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 transition-colors"
                data-testid="button-back"
              >
                <RotateCcw className="w-4 h-4 text-white/50" />
              </button>
            </div>
          </div>
        )}
      </div>
    </Widget>
  );
}

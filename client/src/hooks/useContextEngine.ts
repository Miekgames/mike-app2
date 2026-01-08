import { useEffect, useCallback, useRef, useMemo } from "react";
import type { ContextState, WidgetType } from "@shared/schema";

type TimeOfDay = "morning" | "afternoon" | "evening" | "night";

function getTimeOfDay(): TimeOfDay {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "morning";
  if (hour >= 12 && hour < 17) return "afternoon";
  if (hour >= 17 && hour < 21) return "evening";
  return "night";
}

function getTimeBasedHueShift(baseHue: number, timeOfDay: TimeOfDay): number {
  const shifts: Record<TimeOfDay, number> = {
    morning: 10,
    afternoon: 0,
    evening: -15,
    night: -25,
  };
  return (baseHue + shifts[timeOfDay] + 360) % 360;
}

function getSuggestedWidgets(timeOfDay: TimeOfDay, focusModeActive: boolean): WidgetType[] {
  if (focusModeActive) {
    return ["focustimer", "tasks", "notes"];
  }

  const suggestions: Record<TimeOfDay, WidgetType[]> = {
    morning: ["motivation", "calendar", "news", "dailystats"],
    afternoon: ["tasks", "notes", "focustimer"],
    evening: ["music", "notes", "dailystats"],
    night: ["notes", "music", "clock"],
  };

  return suggestions[timeOfDay];
}

interface UseContextEngineProps {
  context: ContextState;
  updateContext: (context: Partial<ContextState>) => void;
  dynamicAccent: boolean;
  baseHue: number;
}

export function useContextEngine({
  context,
  updateContext,
  dynamicAccent,
  baseHue,
}: UseContextEngineProps) {
  const hasInitializedRef = useRef(false);
  
  const currentTimeOfDay = useMemo(() => getTimeOfDay(), []);

  useEffect(() => {
    if (hasInitializedRef.current) return;
    hasInitializedRef.current = true;
    
    if (context.timeOfDay !== currentTimeOfDay) {
      const suggestedWidgets = getSuggestedWidgets(currentTimeOfDay, context.focusModeActive || false);
      updateContext({
        timeOfDay: currentTimeOfDay,
        suggestedWidgets,
        lastActivity: new Date().toISOString(),
      });
    }
  }, [context.timeOfDay, context.focusModeActive, currentTimeOfDay, updateContext]);

  useEffect(() => {
    const interval = setInterval(() => {
      const timeOfDay = getTimeOfDay();
      if (context.timeOfDay !== timeOfDay) {
        const suggestedWidgets = getSuggestedWidgets(timeOfDay, context.focusModeActive || false);
        updateContext({
          timeOfDay,
          suggestedWidgets,
          lastActivity: new Date().toISOString(),
        });
      }
    }, 60000);

    return () => clearInterval(interval);
  }, [context.timeOfDay, context.focusModeActive, updateContext]);

  const getContextGreeting = useCallback(() => {
    const timeOfDay = context.timeOfDay || currentTimeOfDay;
    const greetings: Record<TimeOfDay, string> = {
      morning: "Good morning",
      afternoon: "Good afternoon", 
      evening: "Good evening",
      night: "Good night",
    };
    return greetings[timeOfDay];
  }, [context.timeOfDay, currentTimeOfDay]);

  const getContextEmoji = useCallback(() => {
    const timeOfDay = context.timeOfDay || currentTimeOfDay;
    const emojis: Record<TimeOfDay, string> = {
      morning: "sunrise",
      afternoon: "sun",
      evening: "sunset",
      night: "moon",
    };
    return emojis[timeOfDay];
  }, [context.timeOfDay, currentTimeOfDay]);

  const adjustedHue = useMemo(() => {
    const timeOfDay = context.timeOfDay || currentTimeOfDay;
    if (dynamicAccent) {
      return getTimeBasedHueShift(baseHue, timeOfDay);
    }
    return baseHue;
  }, [dynamicAccent, baseHue, context.timeOfDay, currentTimeOfDay]);

  return {
    timeOfDay: context.timeOfDay || currentTimeOfDay,
    suggestedWidgets: context.suggestedWidgets || [],
    focusModeActive: context.focusModeActive || false,
    getContextGreeting,
    getContextEmoji,
    adjustedHue,
  };
}

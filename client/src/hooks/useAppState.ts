import { useState, useEffect, useCallback } from "react";
import type { Widget, Theme, AppState } from "@shared/schema";
import { defaultAppState, themes, appStateSchema } from "@shared/schema";

const STORAGE_KEY = "mike-app-state";

function loadState(): AppState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      const result = appStateSchema.safeParse(parsed);
      if (result.success) {
        return result.data;
      }
      console.warn("Invalid stored state, using defaults:", result.error);
    }
  } catch (e) {
    console.error("Failed to load state:", e);
  }
  return defaultAppState;
}

function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error("Failed to save state:", e);
  }
}

export function useAppState() {
  const [state, setState] = useState<AppState>(loadState);

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", state.theme);
  }, [state.theme]);

  const addWidget = useCallback((widget: Widget) => {
    setState((prev) => ({
      ...prev,
      widgets: [...prev.widgets, widget],
    }));
  }, []);

  const updateWidget = useCallback((id: string, updates: Partial<Widget>) => {
    setState((prev) => ({
      ...prev,
      widgets: prev.widgets.map((w) =>
        w.id === id ? { ...w, ...updates } : w
      ),
    }));
  }, []);

  const removeWidget = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      widgets: prev.widgets.filter((w) => w.id !== id),
    }));
  }, []);

  const bringToFront = useCallback((id: string) => {
    setState((prev) => {
      const widget = prev.widgets.find((w) => w.id === id);
      if (!widget) return prev;
      const others = prev.widgets.filter((w) => w.id !== id);
      return {
        ...prev,
        widgets: [...others, widget],
      };
    });
  }, []);

  const cycleTheme = useCallback(() => {
    setState((prev) => {
      const currentIndex = themes.indexOf(prev.theme);
      const nextIndex = (currentIndex + 1) % themes.length;
      return { ...prev, theme: themes[nextIndex] };
    });
  }, []);

  const setTheme = useCallback((theme: Theme) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  return {
    widgets: state.widgets,
    theme: state.theme,
    addWidget,
    updateWidget,
    removeWidget,
    bringToFront,
    cycleTheme,
    setTheme,
  };
}

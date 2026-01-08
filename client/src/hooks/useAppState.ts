import { useState, useEffect, useCallback } from "react";
import type { Widget, Theme, AppState, Setup, Settings } from "@shared/schema";
import { defaultAppState, themes, appStateSchema, themeHues } from "@shared/schema";

const STORAGE_KEY = "mike-app-state-v4";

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
    const hue = state.accentHue ?? themeHues[state.theme];
    document.documentElement.style.setProperty("--neon-hue", String(hue));
  }, [state.theme, state.accentHue]);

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
      const newTheme = themes[nextIndex];
      return { 
        ...prev, 
        theme: newTheme,
        accentHue: themeHues[newTheme],
      };
    });
  }, []);

  const setTheme = useCallback((theme: Theme) => {
    setState((prev) => ({ 
      ...prev, 
      theme,
      accentHue: themeHues[theme],
    }));
  }, []);

  const setAccentHue = useCallback((hue: number) => {
    setState((prev) => ({ ...prev, accentHue: hue }));
  }, []);

  const saveSetup = useCallback((name: string) => {
    const id = Math.random().toString(36).substring(2, 15);
    setState((prev) => {
      const newSetup: Setup = {
        id,
        name,
        widgets: prev.widgets.map(w => ({ ...w })),
      };
      return {
        ...prev,
        setups: [...(prev.setups || []), newSetup],
        activeSetupId: id,
      };
    });
    return id;
  }, []);

  const loadSetup = useCallback((id: string) => {
    setState((prev) => {
      const setup = prev.setups?.find(s => s.id === id);
      if (!setup) return prev;
      return {
        ...prev,
        widgets: setup.widgets.map(w => ({ ...w })),
        activeSetupId: id,
      };
    });
  }, []);

  const deleteSetup = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      setups: prev.setups?.filter(s => s.id !== id) || [],
      activeSetupId: prev.activeSetupId === id ? undefined : prev.activeSetupId,
    }));
  }, []);

  const updateSetup = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      setups: prev.setups?.map(s => 
        s.id === id ? { ...s, widgets: prev.widgets.map(w => ({ ...w })) } : s
      ) || [],
    }));
  }, []);

  const updateStreak = useCallback(() => {
    const today = new Date().toDateString();
    setState((prev) => {
      if (prev.lastActiveDate === today) {
        return prev;
      }
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const isConsecutive = prev.lastActiveDate === yesterday.toDateString();
      return {
        ...prev,
        streak: isConsecutive ? (prev.streak || 0) + 1 : 1,
        lastActiveDate: today,
      };
    });
  }, []);

  const updateSettings = useCallback((updates: Partial<Settings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...updates },
    }));
  }, []);

  const installAddon = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      installedAddons: [...(prev.installedAddons || []), id],
    }));
  }, []);

  const uninstallAddon = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      installedAddons: (prev.installedAddons || []).filter(a => a !== id),
    }));
  }, []);

  const resetLayout = useCallback(() => {
    setState((prev) => ({
      ...prev,
      widgets: [],
    }));
  }, []);

  const exportData = useCallback(() => {
    const dataStr = JSON.stringify(state, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mike-app-data.json";
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const importData = useCallback((dataStr: string) => {
    try {
      const parsed = JSON.parse(dataStr);
      const result = appStateSchema.safeParse(parsed);
      if (result.success) {
        setState(result.data);
      }
    } catch (e) {
      console.error("Failed to import data:", e);
    }
  }, []);

  const addFocusTime = useCallback((minutes: number) => {
    setState((prev) => ({
      ...prev,
      focusTimeTotal: (prev.focusTimeTotal || 0) + minutes,
    }));
  }, []);

  const incrementNotesWritten = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notesWritten: (prev.notesWritten || 0) + 1,
    }));
  }, []);

  const incrementTasksCompleted = useCallback(() => {
    setState((prev) => ({
      ...prev,
      tasksCompleted: (prev.tasksCompleted || 0) + 1,
    }));
  }, []);

  return {
    widgets: state.widgets,
    theme: state.theme,
    accentHue: state.accentHue ?? themeHues[state.theme],
    setups: state.setups || [],
    activeSetupId: state.activeSetupId,
    streak: state.streak || 0,
    settings: state.settings || defaultAppState.settings!,
    installedAddons: state.installedAddons || [],
    focusTimeTotal: state.focusTimeTotal || 0,
    notesWritten: state.notesWritten || 0,
    tasksCompleted: state.tasksCompleted || 0,
    addWidget,
    updateWidget,
    removeWidget,
    bringToFront,
    cycleTheme,
    setTheme,
    setAccentHue,
    saveSetup,
    loadSetup,
    deleteSetup,
    updateSetup,
    updateStreak,
    updateSettings,
    installAddon,
    uninstallAddon,
    resetLayout,
    exportData,
    importData,
    addFocusTime,
    incrementNotesWritten,
    incrementTasksCompleted,
  };
}

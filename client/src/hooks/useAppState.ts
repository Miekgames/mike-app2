import { useState, useEffect, useCallback } from "react";
import type { Widget, Theme, AppState, Setup, Settings, ContextState, WidgetFolder, GameScore } from "@shared/schema";
import { defaultAppState, themes, appStateSchema, themeHues, APP_VERSION } from "@shared/schema";

const STORAGE_KEY = "mike-app-state-v5";
const V4_STORAGE_KEY = "mike-app-state-v4";

function migrateV4toV5(v4State: AppState): AppState {
  return {
    ...defaultAppState,
    ...v4State,
    version: APP_VERSION,
    settings: {
      ...defaultAppState.settings,
      ...v4State.settings,
      dynamicAccent: true,
      microAnimations: true,
      focusBreakEnabled: true,
      focusBreakInterval: 25,
      hapticFeedback: true,
      experimentalWidgets: false,
    },
    widgetFolders: [],
    widgetPresets: [],
    gameScores: [],
    context: {
      currentMode: undefined,
      timeOfDay: undefined,
      focusModeActive: false,
    },
    appLabProjects: [],
  };
}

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
    
    const v4Stored = localStorage.getItem(V4_STORAGE_KEY);
    if (v4Stored) {
      console.log("Migrating from V4 to V5...");
      const parsed = JSON.parse(v4Stored);
      const migrated = migrateV4toV5(parsed);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
      return migrated;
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

  const lockWidget = useCallback((id: string, locked: boolean) => {
    setState((prev) => ({
      ...prev,
      widgets: prev.widgets.map((w) =>
        w.id === id ? { ...w, locked } : w
      ),
    }));
  }, []);

  const duplicateWidget = useCallback((id: string) => {
    setState((prev) => {
      const widget = prev.widgets.find((w) => w.id === id);
      if (!widget) return prev;
      const newWidget: Widget = {
        ...widget,
        id: Math.random().toString(36).substring(2, 15),
        x: widget.x + 24,
        y: widget.y + 24,
        locked: false,
      };
      return {
        ...prev,
        widgets: [...prev.widgets, newWidget],
      };
    });
  }, []);

  const setWidgetTemporary = useCallback((id: string, isTemporary: boolean) => {
    setState((prev) => ({
      ...prev,
      widgets: prev.widgets.map((w) =>
        w.id === id ? { ...w, isTemporary } : w
      ),
    }));
  }, []);

  const clearTemporaryWidgets = useCallback(() => {
    setState((prev) => ({
      ...prev,
      widgets: prev.widgets.filter((w) => !w.isTemporary),
    }));
  }, []);

  const saveWidgetPreset = useCallback((widget: Widget) => {
    const preset: Widget = { ...widget, id: Math.random().toString(36).substring(2, 15) };
    setState((prev) => ({
      ...prev,
      widgetPresets: [...(prev.widgetPresets || []), preset],
    }));
  }, []);

  const deleteWidgetPreset = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      widgetPresets: (prev.widgetPresets || []).filter((p) => p.id !== id),
    }));
  }, []);

  const createFolder = useCallback((name: string, widgetIds: string[] = []) => {
    const folder: WidgetFolder = {
      id: Math.random().toString(36).substring(2, 15),
      name,
      widgetIds,
      collapsed: false,
    };
    setState((prev) => ({
      ...prev,
      widgetFolders: [...(prev.widgetFolders || []), folder],
    }));
  }, []);

  const deleteFolder = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      widgetFolders: (prev.widgetFolders || []).filter((f) => f.id !== id),
      widgets: prev.widgets.map((w) =>
        w.folderId === id ? { ...w, folderId: undefined } : w
      ),
    }));
  }, []);

  const addWidgetToFolder = useCallback((widgetId: string, folderId: string) => {
    setState((prev) => ({
      ...prev,
      widgets: prev.widgets.map((w) =>
        w.id === widgetId ? { ...w, folderId } : w
      ),
      widgetFolders: (prev.widgetFolders || []).map((f) =>
        f.id === folderId ? { ...f, widgetIds: [...f.widgetIds, widgetId] } : f
      ),
    }));
  }, []);

  const removeWidgetFromFolder = useCallback((widgetId: string) => {
    setState((prev) => ({
      ...prev,
      widgets: prev.widgets.map((w) =>
        w.id === widgetId ? { ...w, folderId: undefined } : w
      ),
      widgetFolders: (prev.widgetFolders || []).map((f) => ({
        ...f,
        widgetIds: f.widgetIds.filter((id) => id !== widgetId),
      })),
    }));
  }, []);

  const updateContext = useCallback((context: Partial<ContextState>) => {
    setState((prev) => ({
      ...prev,
      context: { ...prev.context, ...context },
    }));
  }, []);

  const setFocusMode = useCallback((active: boolean) => {
    setState((prev) => ({
      ...prev,
      context: { ...prev.context, focusModeActive: active },
    }));
  }, []);

  const addGameScore = useCallback((gameId: string, score: number) => {
    const newScore: GameScore = {
      gameId,
      score,
      date: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      gameScores: [...(prev.gameScores || []), newScore],
    }));
  }, []);

  const getHighScore = useCallback((gameId: string) => {
    const scores = state.gameScores?.filter((s) => s.gameId === gameId) || [];
    return scores.length > 0 ? Math.max(...scores.map((s) => s.score)) : 0;
  }, [state.gameScores]);

  const backupData = useCallback(() => {
    const backup = JSON.stringify(state, null, 2);
    localStorage.setItem(`${STORAGE_KEY}-backup`, backup);
    return backup;
  }, [state]);

  const restoreBackup = useCallback(() => {
    try {
      const backup = localStorage.getItem(`${STORAGE_KEY}-backup`);
      if (backup) {
        const parsed = JSON.parse(backup);
        const result = appStateSchema.safeParse(parsed);
        if (result.success) {
          setState(result.data);
          return true;
        }
      }
    } catch (e) {
      console.error("Failed to restore backup:", e);
    }
    return false;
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
    widgetFolders: state.widgetFolders || [],
    widgetPresets: state.widgetPresets || [],
    gameScores: state.gameScores || [],
    context: state.context || defaultAppState.context!,
    appLabProjects: state.appLabProjects || [],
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
    lockWidget,
    duplicateWidget,
    setWidgetTemporary,
    clearTemporaryWidgets,
    saveWidgetPreset,
    deleteWidgetPreset,
    createFolder,
    deleteFolder,
    addWidgetToFolder,
    removeWidgetFromFolder,
    updateContext,
    setFocusMode,
    addGameScore,
    getHighScore,
    backupData,
    restoreBackup,
  };
}

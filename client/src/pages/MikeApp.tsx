import { useState, useCallback, useEffect } from "react";
import { Sidebar } from "@/components/Sidebar";
import { BottomDock } from "@/components/BottomDock";
import { NotesWidget } from "@/components/NotesWidget";
import { AppLabWidget } from "@/components/AppLabWidget";
import { MiniGameWidget } from "@/components/MiniGameWidget";
import { ClockWidget } from "@/components/ClockWidget";
import { WeatherWidget } from "@/components/WeatherWidget";
import { MotivationWidget } from "@/components/MotivationWidget";
import { TasksWidget } from "@/components/TasksWidget";
import { MusicWidget } from "@/components/MusicWidget";
import { SystemWidget } from "@/components/SystemWidget";
import { WidgetPicker } from "@/components/WidgetPicker";
import { WidgetSearch } from "@/components/WidgetSearch";
import { SetupsModal } from "@/components/SetupsModal";
import { ThemePanel } from "@/components/ThemePanel";
import { useAppState } from "@/hooks/useAppState";
import { useMobile } from "@/hooks/useMobile";
import type { WidgetType, Widget } from "@shared/schema";

function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}

export default function MikeApp() {
  const { 
    widgets, 
    theme, 
    accentHue,
    setups,
    activeSetupId,
    streak,
    addWidget, 
    updateWidget, 
    removeWidget, 
    bringToFront, 
    setTheme,
    setAccentHue,
    saveSetup,
    loadSetup,
    deleteSetup,
    updateSetup,
    updateStreak,
  } = useAppState();
  
  const isMobile = useMobile();
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [isSetupsOpen, setIsSetupsOpen] = useState(false);
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [preselectedType, setPreselectedType] = useState<WidgetType | null>(null);

  useEffect(() => {
    updateStreak();
  }, [updateStreak]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleOpenPicker = useCallback(() => {
    setPreselectedType(null);
    setIsPickerOpen(true);
  }, []);

  const handleClosePicker = useCallback(() => {
    setIsPickerOpen(false);
    setPreselectedType(null);
  }, []);

  const handleAddWidget = useCallback((type: WidgetType) => {
    const existingCount = widgets.filter(w => w.type === type).length;
    const offset = existingCount * 24;
    
    const widgetSizes: Record<WidgetType, { width: number; height: number }> = {
      notes: { width: 340, height: 300 },
      applab: { width: 680, height: 460 },
      calendar: { width: 340, height: 380 },
      minigames: { width: 260, height: 340 },
      clock: { width: 240, height: 260 },
      weather: { width: 280, height: 300 },
      motivation: { width: 320, height: 280 },
      tasks: { width: 300, height: 340 },
      music: { width: 300, height: 360 },
      system: { width: 280, height: 320 },
    };
    
    const widgetTitles: Record<WidgetType, string> = {
      notes: `Note ${existingCount + 1}`,
      applab: `App Lab ${existingCount + 1}`,
      calendar: `Calendar`,
      minigames: `Tic-Tac-Toe`,
      clock: `Clock`,
      weather: `Weather`,
      motivation: `Motivation`,
      tasks: `Tasks`,
      music: `Focus Sounds`,
      system: `System`,
    };

    const baseX = isMobile ? 16 : 80;
    const baseY = isMobile ? 16 : 40;
    
    const newWidget: Widget = {
      id: generateId(),
      type,
      x: baseX + offset,
      y: baseY + offset,
      width: isMobile ? Math.min(widgetSizes[type].width, window.innerWidth - 32) : widgetSizes[type].width,
      height: widgetSizes[type].height,
      pinned: false,
      content: "",
      title: widgetTitles[type],
      sticky: false,
    };
    
    addWidget(newWidget);
    handleClosePicker();
    setIsSearchOpen(false);
  }, [widgets, addWidget, handleClosePicker, isMobile]);

  const renderWidget = useCallback((widget: Widget, index: number) => {
    const zIndex = index + 1;
    const commonProps = {
      widget,
      onUpdate: updateWidget,
      onRemove: removeWidget,
      onFocus: bringToFront,
      zIndex,
    };

    switch (widget.type) {
      case "notes":
        return <NotesWidget key={widget.id} {...commonProps} />;
      case "applab":
        return <AppLabWidget key={widget.id} {...commonProps} />;
      case "minigames":
        return <MiniGameWidget key={widget.id} {...commonProps} />;
      case "clock":
        return <ClockWidget key={widget.id} {...commonProps} />;
      case "weather":
        return <WeatherWidget key={widget.id} {...commonProps} />;
      case "motivation":
        return <MotivationWidget key={widget.id} {...commonProps} streak={streak} />;
      case "tasks":
        return <TasksWidget key={widget.id} {...commonProps} />;
      case "music":
        return <MusicWidget key={widget.id} {...commonProps} />;
      case "system":
        return <SystemWidget key={widget.id} {...commonProps} widgetCount={widgets.length} />;
      default:
        return null;
    }
  }, [updateWidget, removeWidget, bringToFront, streak, widgets.length]);

  return (
    <div
      className="fixed inset-0 overflow-hidden noise-bg vignette"
      style={{
        background: `
          linear-gradient(165deg, 
            hsl(230 22% 5%) 0%, 
            hsl(235 20% 8%) 40%, 
            hsl(240 18% 6%) 100%
          )
        `,
      }}
      data-testid="mike-app-container"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            linear-gradient(135deg, 
              hsl(var(--neon-hue) 40% 15% / 0.08) 0%, 
              transparent 40%
            ),
            linear-gradient(225deg, 
              hsl(var(--neon-hue) 50% 20% / 0.05) 0%, 
              transparent 50%
            )
          `,
        }}
      />

      <Sidebar
        onOpenPicker={handleOpenPicker}
        onOpenTheme={() => setIsThemeOpen(true)}
        onOpenSetups={() => setIsSetupsOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        theme={theme}
      />

      {isMobile && (
        <BottomDock
          onOpenPicker={handleOpenPicker}
          onOpenTheme={() => setIsThemeOpen(true)}
          onOpenSetups={() => setIsSetupsOpen(true)}
          onOpenSearch={() => setIsSearchOpen(true)}
          theme={theme}
        />
      )}

      <main 
        className={`h-full relative ${isMobile ? "pb-20" : "md:ml-14"}`}
        data-testid="canvas"
      >
        {widgets.length === 0 && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 animate-fade-in">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
              style={{
                background: `linear-gradient(135deg, hsl(var(--neon-hue) 40% 12%), hsl(var(--neon-hue) 30% 8%))`,
                border: "1px solid rgba(255, 255, 255, 0.06)",
                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 1px rgba(255, 255, 255, 0.03), var(--neon-glow-subtle)",
              }}
            >
              <span 
                className="text-3xl font-bold" 
                style={{ color: "var(--neon-color)", textShadow: "var(--neon-glow)" }}
              >
                M
              </span>
            </div>
            <h1 className="text-2xl font-semibold text-white/80 mb-2">Mike App V3</h1>
            <p className="text-white/40 max-w-xs text-sm mb-8">
              Your personal operating system. Calm, powerful, and addictive.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  setPreselectedType("notes");
                  setIsPickerOpen(true);
                }}
                className="px-6 py-3 rounded-xl text-sm font-medium transition-all duration-200 active:scale-95"
                style={{
                  background: `linear-gradient(135deg, hsl(var(--neon-hue) 60% 45%), hsl(var(--neon-hue) 70% 40%))`,
                  color: "white",
                  boxShadow: "var(--neon-glow-subtle), 0 4px 12px rgba(0, 0, 0, 0.3)",
                }}
                data-testid="button-get-started"
              >
                Get Started
              </button>
              <button
                onClick={() => setIsSearchOpen(true)}
                className="px-6 py-3 rounded-xl text-sm font-medium transition-all duration-200 active:scale-95"
                style={{
                  background: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  color: "rgba(255, 255, 255, 0.7)",
                }}
                data-testid="button-search-widgets"
              >
                Browse Widgets
              </button>
            </div>
            <div className="mt-8 text-xs text-white/20 flex items-center gap-2">
              <kbd className="px-2 py-1 rounded bg-white/5">Cmd</kbd>
              <span>+</span>
              <kbd className="px-2 py-1 rounded bg-white/5">K</kbd>
              <span>to search</span>
            </div>
          </div>
        )}

        {widgets.map((widget, index) => renderWidget(widget, index))}
      </main>

      <WidgetPicker
        isOpen={isPickerOpen}
        onClose={handleClosePicker}
        onSelectWidget={handleAddWidget}
        preselectedType={preselectedType}
      />

      <WidgetSearch
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectWidget={handleAddWidget}
      />

      <SetupsModal
        isOpen={isSetupsOpen}
        onClose={() => setIsSetupsOpen(false)}
        setups={setups}
        activeSetupId={activeSetupId}
        onSaveSetup={saveSetup}
        onLoadSetup={loadSetup}
        onDeleteSetup={deleteSetup}
        onUpdateSetup={updateSetup}
      />

      <ThemePanel
        isOpen={isThemeOpen}
        onClose={() => setIsThemeOpen(false)}
        currentTheme={theme}
        currentHue={accentHue}
        onSetTheme={setTheme}
        onSetHue={setAccentHue}
      />
    </div>
  );
}

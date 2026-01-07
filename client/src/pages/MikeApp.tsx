import { useState, useCallback } from "react";
import { Sidebar } from "@/components/Sidebar";
import { NotesWidget } from "@/components/NotesWidget";
import { AppLabWidget } from "@/components/AppLabWidget";
import { MiniGameWidget } from "@/components/MiniGameWidget";
import { WidgetPicker } from "@/components/WidgetPicker";
import { SetupsModal } from "@/components/SetupsModal";
import { ThemePanel } from "@/components/ThemePanel";
import { useAppState } from "@/hooks/useAppState";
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
  } = useAppState();
  
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [isSetupsOpen, setIsSetupsOpen] = useState(false);
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const [preselectedType, setPreselectedType] = useState<WidgetType | null>(null);

  const handleOpenPicker = useCallback((type: "notes" | "applab" | "minigames") => {
    setPreselectedType(type);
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
      notes: { width: 360, height: 320 },
      applab: { width: 720, height: 480 },
      calendar: { width: 360, height: 400 },
      minigames: { width: 280, height: 360 },
    };
    
    const widgetTitles: Record<WidgetType, string> = {
      notes: `Note ${existingCount + 1}`,
      applab: `App Lab ${existingCount + 1}`,
      calendar: `Calendar`,
      minigames: `Tic-Tac-Toe`,
    };
    
    const newWidget: Widget = {
      id: generateId(),
      type,
      x: 40 + offset,
      y: 40 + offset,
      width: widgetSizes[type].width,
      height: widgetSizes[type].height,
      pinned: false,
      content: "",
      title: widgetTitles[type],
      sticky: false,
    };
    
    addWidget(newWidget);
    handleClosePicker();
  }, [widgets, addWidget, handleClosePicker]);

  const renderWidget = useCallback((widget: Widget, index: number) => {
    const zIndex = index + 1;
    switch (widget.type) {
      case "notes":
        return (
          <NotesWidget
            key={widget.id}
            widget={widget}
            onUpdate={updateWidget}
            onRemove={removeWidget}
            onFocus={bringToFront}
            zIndex={zIndex}
          />
        );
      case "applab":
        return (
          <AppLabWidget
            key={widget.id}
            widget={widget}
            onUpdate={updateWidget}
            onRemove={removeWidget}
            onFocus={bringToFront}
            zIndex={zIndex}
          />
        );
      case "minigames":
        return (
          <MiniGameWidget
            key={widget.id}
            widget={widget}
            onUpdate={updateWidget}
            onRemove={removeWidget}
            onFocus={bringToFront}
            zIndex={zIndex}
          />
        );
      default:
        return null;
    }
  }, [updateWidget, removeWidget, bringToFront]);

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
        onCycleTheme={() => setIsThemeOpen(true)}
        onOpenSetups={() => setIsSetupsOpen(true)}
        theme={theme}
      />

      <main className="ml-14 h-full relative" data-testid="canvas">
        {widgets.length === 0 && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center animate-fade-in">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
              style={{
                background: `linear-gradient(135deg, hsl(var(--neon-hue) 40% 12%), hsl(var(--neon-hue) 30% 8%))`,
                border: "1px solid rgba(255, 255, 255, 0.06)",
                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 1px rgba(255, 255, 255, 0.03)",
              }}
            >
              <span 
                className="text-2xl font-bold" 
                style={{ color: "var(--neon-color)", textShadow: "var(--neon-glow-subtle)" }}
              >
                M
              </span>
            </div>
            <h1 className="text-xl font-semibold text-white/75 mb-2">Mike App V2</h1>
            <p className="text-white/35 max-w-sm text-sm mb-8">
              Your personal command center. A calm space for focus.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => handleOpenPicker("notes")}
                className="px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 magnetic-hover"
                style={{
                  background: `linear-gradient(135deg, hsl(var(--neon-hue) 60% 45%), hsl(var(--neon-hue) 70% 40%))`,
                  color: "white",
                  boxShadow: "var(--neon-glow-subtle), 0 4px 12px rgba(0, 0, 0, 0.3)",
                }}
                data-testid="button-add-notes"
              >
                Add Notes
              </button>
              <button
                onClick={() => handleOpenPicker("applab")}
                className="px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 magnetic-hover"
                style={{
                  background: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  color: "white/80",
                }}
                data-testid="button-add-applab"
              >
                Add App Lab
              </button>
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

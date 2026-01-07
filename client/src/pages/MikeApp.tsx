import { useState, useCallback } from "react";
import { Sidebar } from "@/components/Sidebar";
import { NotesWidget } from "@/components/NotesWidget";
import { AppLabWidget } from "@/components/AppLabWidget";
import { WidgetPicker } from "@/components/WidgetPicker";
import { useAppState } from "@/hooks/useAppState";
import type { WidgetType, Widget } from "@shared/schema";

function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}

export default function MikeApp() {
  const { widgets, theme, addWidget, updateWidget, removeWidget, bringToFront, cycleTheme } = useAppState();
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [preselectedType, setPreselectedType] = useState<"notes" | "applab" | null>(null);

  const handleOpenPicker = useCallback((type: "notes" | "applab") => {
    setPreselectedType(type);
    setIsPickerOpen(true);
  }, []);

  const handleClosePicker = useCallback(() => {
    setIsPickerOpen(false);
    setPreselectedType(null);
  }, []);

  const handleAddWidget = useCallback((type: WidgetType) => {
    const existingCount = widgets.filter(w => w.type === type).length;
    const offset = existingCount * 30;
    
    const newWidget: Widget = {
      id: generateId(),
      type,
      x: 50 + offset,
      y: 50 + offset,
      width: type === "applab" ? 800 : 400,
      height: type === "applab" ? 500 : 350,
      pinned: false,
      content: "",
      title: type === "notes" ? `Note ${existingCount + 1}` : `App Lab ${existingCount + 1}`,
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
      default:
        return null;
    }
  }, [updateWidget, removeWidget, bringToFront]);

  return (
    <div
      className="fixed inset-0 overflow-hidden"
      style={{
        background: `
          linear-gradient(135deg, 
            hsl(230 20% 8%) 0%, 
            hsl(240 15% 12%) 50%, 
            hsl(250 20% 10%) 100%
          )
        `,
      }}
      data-testid="mike-app-container"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 20% 40%, 
              hsl(var(--neon-hue) 60% 20% / 0.15) 0%, 
              transparent 50%
            ),
            radial-gradient(ellipse 60% 40% at 80% 60%, 
              hsl(var(--neon-hue) 80% 30% / 0.1) 0%, 
              transparent 50%
            )
          `,
        }}
      />

      <Sidebar
        onOpenPicker={handleOpenPicker}
        onCycleTheme={cycleTheme}
        theme={theme}
      />

      <main className="ml-16 h-full relative" data-testid="canvas">
        {widgets.length === 0 && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
              style={{
                background: "rgba(255, 255, 255, 0.03)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
              }}
            >
              <span className="text-4xl" style={{ color: "var(--neon-color)", textShadow: "var(--neon-glow)" }}>
                M
              </span>
            </div>
            <h1 className="text-2xl font-semibold text-white/80 mb-2">Welcome to Mike App</h1>
            <p className="text-white/40 max-w-md mb-8">
              Your personal OS-style dashboard. Click on the sidebar icons to add widgets to your workspace.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => handleOpenPicker("notes")}
                className="px-5 py-2.5 rounded-lg font-medium transition-all duration-200"
                style={{
                  background: "var(--neon-color)",
                  color: "white",
                  boxShadow: "var(--neon-glow)",
                }}
                data-testid="button-add-notes"
              >
                Add Notes
              </button>
              <button
                onClick={() => handleOpenPicker("applab")}
                className="px-5 py-2.5 rounded-lg font-medium transition-all duration-200 hover:bg-white/10"
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  color: "white",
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
    </div>
  );
}

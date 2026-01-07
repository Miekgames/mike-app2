import { useState, useCallback } from "react";
import { X, Plus, Trash2, Check, Save, Layout } from "lucide-react";
import type { Setup } from "@shared/schema";

interface SetupsModalProps {
  isOpen: boolean;
  onClose: () => void;
  setups: Setup[];
  activeSetupId: string | undefined;
  onSaveSetup: (name: string) => string;
  onLoadSetup: (id: string) => void;
  onDeleteSetup: (id: string) => void;
  onUpdateSetup: (id: string) => void;
}

export function SetupsModal({
  isOpen,
  onClose,
  setups,
  activeSetupId,
  onSaveSetup,
  onLoadSetup,
  onDeleteSetup,
  onUpdateSetup,
}: SetupsModalProps) {
  const [newSetupName, setNewSetupName] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const handleCreate = useCallback(() => {
    if (newSetupName.trim()) {
      onSaveSetup(newSetupName.trim());
      setNewSetupName("");
      setIsCreating(false);
    }
  }, [newSetupName, onSaveSetup]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleCreate();
    } else if (e.key === "Escape") {
      setIsCreating(false);
      setNewSetupName("");
    }
  }, [handleCreate]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[1001] flex items-center justify-center"
      onClick={onClose}
      data-testid="setups-modal-overlay"
    >
      <div
        className="absolute inset-0"
        style={{ background: "rgba(0, 0, 0, 0.7)", backdropFilter: "blur(4px)" }}
      />

      <div
        className="relative w-[380px] max-h-[70vh] overflow-hidden animate-fade-in"
        style={{
          background: "rgba(12, 14, 22, 0.95)",
          backdropFilter: "blur(24px)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          borderRadius: "20px",
          boxShadow: "0 24px 64px rgba(0, 0, 0, 0.6), inset 0 1px 1px rgba(255, 255, 255, 0.03)",
        }}
        onClick={(e) => e.stopPropagation()}
        data-testid="setups-modal"
      >
        <div
          className="flex items-center justify-between px-5 py-4 border-b"
          style={{ borderColor: "rgba(255, 255, 255, 0.06)" }}
        >
          <h2 className="text-base font-semibold text-white/90">Setups</h2>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-md flex items-center justify-center text-white/40 transition-all duration-200 hover:bg-white/5 hover:text-white/70"
            data-testid="button-close-setups"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto max-h-[50vh]">
          {setups.length === 0 && !isCreating && (
            <div className="text-center py-8">
              <Layout className="w-10 h-10 mx-auto mb-3 text-white/20" />
              <p className="text-sm text-white/40 mb-1">No setups yet</p>
              <p className="text-xs text-white/25">Save your current layout as a setup</p>
            </div>
          )}

          <div className="space-y-1.5">
            {setups.map((setup) => {
              const isActive = setup.id === activeSetupId;

              return (
                <div
                  key={setup.id}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl transition-all duration-200"
                  style={{
                    background: isActive ? "hsl(var(--neon-hue) 40% 15% / 0.4)" : "rgba(255, 255, 255, 0.02)",
                    border: isActive ? "1px solid hsl(var(--neon-hue) 60% 40% / 0.3)" : "1px solid transparent",
                  }}
                  data-testid={`setup-${setup.id}`}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-white/85 truncate">{setup.name}</span>
                      {isActive && (
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ background: "var(--neon-color)", boxShadow: "var(--neon-glow-subtle)" }}
                        />
                      )}
                    </div>
                    <span className="text-xs text-white/35">{setup.widgets.length} widgets</span>
                  </div>

                  <div className="flex items-center gap-1">
                    {isActive && (
                      <button
                        onClick={() => onUpdateSetup(setup.id)}
                        className="w-7 h-7 rounded-md flex items-center justify-center text-white/40 transition-all duration-200 hover:bg-white/5 hover:text-white/70"
                        title="Update with current layout"
                        data-testid={`button-update-${setup.id}`}
                      >
                        <Save className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {!isActive && (
                      <button
                        onClick={() => onLoadSetup(setup.id)}
                        className="w-7 h-7 rounded-md flex items-center justify-center transition-all duration-200 hover:bg-white/5"
                        style={{ color: "var(--neon-color)" }}
                        title="Load setup"
                        data-testid={`button-load-${setup.id}`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      onClick={() => onDeleteSetup(setup.id)}
                      className="w-7 h-7 rounded-md flex items-center justify-center text-white/30 transition-all duration-200 hover:bg-red-500/10 hover:text-red-400"
                      title="Delete setup"
                      data-testid={`button-delete-${setup.id}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {isCreating && (
            <div className="mt-3 flex items-center gap-2 px-3 py-2.5 rounded-xl" style={{ background: "rgba(255, 255, 255, 0.03)" }}>
              <input
                type="text"
                value={newSetupName}
                onChange={(e) => setNewSetupName(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Setup name..."
                autoFocus
                className="flex-1 bg-transparent border-none outline-none text-sm text-white/85 placeholder:text-white/30"
                data-testid="input-setup-name"
              />
              <button
                onClick={handleCreate}
                disabled={!newSetupName.trim()}
                className="w-7 h-7 rounded-md flex items-center justify-center transition-all duration-200 hover:bg-white/5 disabled:opacity-30"
                style={{ color: "var(--neon-color)" }}
                data-testid="button-confirm-create"
              >
                <Check className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => {
                  setIsCreating(false);
                  setNewSetupName("");
                }}
                className="w-7 h-7 rounded-md flex items-center justify-center text-white/40 transition-all duration-200 hover:bg-white/5"
                data-testid="button-cancel-create"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        <div
          className="px-4 py-3 border-t"
          style={{ borderColor: "rgba(255, 255, 255, 0.06)" }}
        >
          <button
            onClick={() => setIsCreating(true)}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
            style={{
              background: "hsl(var(--neon-hue) 50% 25% / 0.3)",
              color: "var(--neon-color)",
              border: "1px solid hsl(var(--neon-hue) 60% 40% / 0.3)",
            }}
            data-testid="button-new-setup"
          >
            <Plus className="w-4 h-4" />
            Save Current Layout
          </button>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { X, Download, Upload, RotateCcw, User } from "lucide-react";
import type { Settings } from "@shared/schema";

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  settings: Settings;
  onUpdateSettings: (settings: Partial<Settings>) => void;
  onExportData: () => void;
  onImportData: (data: string) => void;
  onResetLayout: () => void;
  accentHue: number;
  onSetHue: (hue: number) => void;
}

export function SettingsPanel({ 
  isOpen, 
  onClose, 
  settings, 
  onUpdateSettings,
  onExportData,
  onImportData,
  onResetLayout,
  accentHue,
  onSetHue,
}: SettingsPanelProps) {
  const safeSettings = settings || { profileName: "Mike", animationsEnabled: true, glowIntensity: "medium" as const };
  const [profileName, setProfileName] = useState(safeSettings.profileName || "Mike");
  const [importText, setImportText] = useState("");

  if (!isOpen) return null;

  const handleImport = () => {
    if (importText.trim()) {
      onImportData(importText);
      setImportText("");
    }
  };

  return (
    <div
      className="fixed inset-0 z-[1001] flex items-center justify-center"
      onClick={onClose}
      data-testid="settings-overlay"
    >
      <div
        className="absolute inset-0"
        style={{ background: "rgba(0, 0, 0, 0.7)", backdropFilter: "blur(4px)" }}
      />

      <div
        className="relative w-full max-w-md max-h-[85vh] overflow-hidden animate-fade-in mx-4"
        style={{
          background: "rgba(12, 14, 22, 0.95)",
          backdropFilter: "blur(24px)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          borderRadius: "20px",
          boxShadow: "0 24px 64px rgba(0, 0, 0, 0.6), inset 0 1px 1px rgba(255, 255, 255, 0.03)",
        }}
        onClick={(e) => e.stopPropagation()}
        data-testid="settings-panel"
      >
        <div
          className="flex items-center justify-between px-5 py-4 border-b"
          style={{ borderColor: "rgba(255, 255, 255, 0.06)" }}
        >
          <div className="flex items-center gap-3">
            <span className="text-xl">{"\u2699\uFE0F"}</span>
            <h2 className="text-base font-semibold text-white/90">Settings</h2>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-md flex items-center justify-center text-white/40 transition-all duration-200 hover:bg-white/5 hover:text-white/70"
            data-testid="button-close-settings"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-6 overflow-y-auto max-h-[calc(85vh-80px)] scrollbar-hide">
          <div>
            <h3 className="text-xs font-medium text-white/40 uppercase tracking-wider mb-3">Profile</h3>
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, hsl(var(--neon-hue) 50% 35%), hsl(var(--neon-hue) 60% 30%))`,
                  boxShadow: "var(--neon-glow-subtle)",
                }}
              >
                <User className="w-5 h-5 text-white" />
              </div>
              <input
                type="text"
                value={profileName}
                onChange={(e) => {
                  setProfileName(e.target.value);
                  onUpdateSettings({ profileName: e.target.value });
                }}
                className="flex-1 px-3 py-2 rounded-lg text-sm text-white/90 bg-white/5 border border-white/10 focus:border-white/20 focus:outline-none transition-colors"
                placeholder="Your name"
                data-testid="input-profile-name"
              />
            </div>
          </div>

          <div>
            <h3 className="text-xs font-medium text-white/40 uppercase tracking-wider mb-3">Accent Color</h3>
            <div className="space-y-3">
              <div
                className="h-6 rounded-lg"
                style={{
                  background: `linear-gradient(to right, 
                    hsl(0 70% 50%), hsl(60 70% 50%), hsl(120 70% 50%), 
                    hsl(180 70% 50%), hsl(240 70% 50%), hsl(300 70% 50%), hsl(360 70% 50%)
                  )`,
                }}
              />
              <input
                type="range"
                min="0"
                max="360"
                value={accentHue}
                onChange={(e) => onSetHue(parseInt(e.target.value, 10))}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, 
                    hsl(0 70% 50%), hsl(60 70% 50%), hsl(120 70% 50%), 
                    hsl(180 70% 50%), hsl(240 70% 50%), hsl(300 70% 50%), hsl(360 70% 50%)
                  )`,
                }}
                data-testid="slider-accent-hue"
              />
              <div className="flex items-center justify-between">
                <span className="text-xs text-white/40">Hue: {accentHue}</span>
                <div
                  className="w-6 h-6 rounded-md"
                  style={{
                    background: `hsl(${accentHue} 70% 50%)`,
                    boxShadow: `0 0 8px hsl(${accentHue} 80% 50% / 0.4)`,
                  }}
                />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-medium text-white/40 uppercase tracking-wider mb-3">Appearance</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between">
                <span className="text-sm text-white/70">Animations</span>
                <button
                  onClick={() => onUpdateSettings({ animationsEnabled: !safeSettings.animationsEnabled })}
                  className={`w-10 h-6 rounded-full transition-colors duration-200 ${
                    safeSettings.animationsEnabled !== false ? "bg-green-500/60" : "bg-white/10"
                  }`}
                  data-testid="toggle-animations"
                >
                  <span
                    className={`block w-4 h-4 rounded-full bg-white transition-transform duration-200 ${
                      safeSettings.animationsEnabled !== false ? "translate-x-5" : "translate-x-1"
                    }`}
                  />
                </button>
              </label>

              <div className="flex items-center justify-between">
                <span className="text-sm text-white/70">Glow Intensity</span>
                <div className="flex gap-1">
                  {(["low", "medium", "high"] as const).map((level) => (
                    <button
                      key={level}
                      onClick={() => onUpdateSettings({ glowIntensity: level })}
                      className={`px-2 py-1 rounded text-xs capitalize transition-colors ${
                        (safeSettings.glowIntensity || "medium") === level
                          ? "text-white bg-white/10"
                          : "text-white/40 hover:text-white/60"
                      }`}
                      data-testid={`glow-${level}`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-medium text-white/40 uppercase tracking-wider mb-3">Data</h3>
            <div className="space-y-2">
              <button
                onClick={onExportData}
                className="w-full flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm text-white/70 bg-white/5 hover:bg-white/8 transition-colors"
                data-testid="button-export"
              >
                <Download className="w-4 h-4" />
                Export Data (JSON)
              </button>
              
              <div className="space-y-2">
                <textarea
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                  placeholder="Paste JSON data here to import..."
                  className="w-full h-20 px-3 py-2 rounded-lg text-xs text-white/70 bg-white/5 border border-white/10 focus:border-white/20 focus:outline-none transition-colors resize-none"
                  data-testid="textarea-import"
                />
                <button
                  onClick={handleImport}
                  disabled={!importText.trim()}
                  className={`w-full flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm transition-colors ${
                    importText.trim() 
                      ? "text-white/70 bg-white/5 hover:bg-white/8" 
                      : "text-white/30 bg-white/2 cursor-not-allowed"
                  }`}
                  data-testid="button-import"
                >
                  <Upload className="w-4 h-4" />
                  Import Data
                </button>
              </div>
              
              <button
                onClick={onResetLayout}
                className="w-full flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm text-red-400/70 bg-red-500/5 hover:bg-red-500/10 transition-colors"
                data-testid="button-reset"
              >
                <RotateCcw className="w-4 h-4" />
                Reset Layout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

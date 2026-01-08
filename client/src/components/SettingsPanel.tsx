import { useState } from "react";
import { X, Download, Upload, RotateCcw, User, Sparkles, Zap, Moon, Brain, Vibrate, FlaskConical, Save } from "lucide-react";
import type { Settings } from "@shared/schema";

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  settings: Settings;
  onUpdateSettings: (settings: Partial<Settings>) => void;
  onExportData: () => void;
  onImportData: (data: string) => void;
  onResetLayout: () => void;
  onBackupData?: () => void;
  onRestoreBackup?: () => boolean;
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
  onBackupData,
  onRestoreBackup,
  accentHue,
  onSetHue,
}: SettingsPanelProps) {
  const safeSettings = settings || { 
    profileName: "Mike", 
    animationsEnabled: true, 
    glowIntensity: "medium" as const,
    dynamicAccent: true,
    microAnimations: true,
    focusBreakEnabled: true,
    focusBreakInterval: 25,
    hapticFeedback: true,
    experimentalWidgets: false,
  };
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
            <div>
              <h2 className="text-base font-semibold text-white/90">Settings</h2>
              <span className="text-[10px] text-white/40">v5.0</span>
            </div>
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
            <h3 className="text-xs font-medium text-white/40 uppercase tracking-wider mb-3">Smart Features</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-white/40" />
                  <span className="text-sm text-white/70">Dynamic Accent</span>
                </div>
                <button
                  onClick={() => onUpdateSettings({ dynamicAccent: !safeSettings.dynamicAccent })}
                  className={`w-10 h-6 rounded-full transition-colors duration-200 ${
                    safeSettings.dynamicAccent !== false ? "bg-green-500/60" : "bg-white/10"
                  }`}
                  data-testid="toggle-dynamic-accent"
                >
                  <span
                    className={`block w-4 h-4 rounded-full bg-white transition-transform duration-200 ${
                      safeSettings.dynamicAccent !== false ? "translate-x-5" : "translate-x-1"
                    }`}
                  />
                </button>
              </label>
              <p className="text-[10px] text-white/30 -mt-1 ml-6">Color shifts based on time of day</p>

              <label className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Moon className="w-4 h-4 text-white/40" />
                  <span className="text-sm text-white/70">Focus Break</span>
                </div>
                <button
                  onClick={() => onUpdateSettings({ focusBreakEnabled: !safeSettings.focusBreakEnabled })}
                  className={`w-10 h-6 rounded-full transition-colors duration-200 ${
                    safeSettings.focusBreakEnabled !== false ? "bg-green-500/60" : "bg-white/10"
                  }`}
                  data-testid="toggle-focus-break"
                >
                  <span
                    className={`block w-4 h-4 rounded-full bg-white transition-transform duration-200 ${
                      safeSettings.focusBreakEnabled !== false ? "translate-x-5" : "translate-x-1"
                    }`}
                  />
                </button>
              </label>
              <p className="text-[10px] text-white/30 -mt-1 ml-6">Suggest mini games after focus sessions</p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-medium text-white/40 uppercase tracking-wider mb-3">Appearance</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-white/40" />
                  <span className="text-sm text-white/70">Animations</span>
                </div>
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

              <label className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-white/40" />
                  <span className="text-sm text-white/70">Micro-Animations</span>
                </div>
                <button
                  onClick={() => onUpdateSettings({ microAnimations: !safeSettings.microAnimations })}
                  className={`w-10 h-6 rounded-full transition-colors duration-200 ${
                    safeSettings.microAnimations !== false ? "bg-green-500/60" : "bg-white/10"
                  }`}
                  data-testid="toggle-micro-animations"
                >
                  <span
                    className={`block w-4 h-4 rounded-full bg-white transition-transform duration-200 ${
                      safeSettings.microAnimations !== false ? "translate-x-5" : "translate-x-1"
                    }`}
                  />
                </button>
              </label>
              <p className="text-[10px] text-white/30 -mt-1 ml-6">Hover physics, elastic resize, neon pulse</p>

              <label className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Vibrate className="w-4 h-4 text-white/40" />
                  <span className="text-sm text-white/70">Haptic Feedback</span>
                </div>
                <button
                  onClick={() => onUpdateSettings({ hapticFeedback: !safeSettings.hapticFeedback })}
                  className={`w-10 h-6 rounded-full transition-colors duration-200 ${
                    safeSettings.hapticFeedback !== false ? "bg-green-500/60" : "bg-white/10"
                  }`}
                  data-testid="toggle-haptic"
                >
                  <span
                    className={`block w-4 h-4 rounded-full bg-white transition-transform duration-200 ${
                      safeSettings.hapticFeedback !== false ? "translate-x-5" : "translate-x-1"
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
            <h3 className="text-xs font-medium text-white/40 uppercase tracking-wider mb-3">Experimental</h3>
            <label className="flex items-center justify-between p-3 rounded-lg" style={{ background: "rgba(139, 92, 246, 0.1)", border: "1px solid rgba(139, 92, 246, 0.2)" }}>
              <div className="flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-violet-400" />
                <div>
                  <span className="text-sm text-white/70">Custom Widgets</span>
                  <span className="ml-2 px-1.5 py-0.5 rounded text-[9px] font-medium bg-violet-500/30 text-violet-300">BETA</span>
                </div>
              </div>
              <button
                onClick={() => onUpdateSettings({ experimentalWidgets: !safeSettings.experimentalWidgets })}
                className={`w-10 h-6 rounded-full transition-colors duration-200 ${
                  safeSettings.experimentalWidgets ? "bg-violet-500/60" : "bg-white/10"
                }`}
                data-testid="toggle-experimental"
              >
                <span
                  className={`block w-4 h-4 rounded-full bg-white transition-transform duration-200 ${
                    safeSettings.experimentalWidgets ? "translate-x-5" : "translate-x-1"
                  }`}
                />
              </button>
            </label>
            <p className="text-[10px] text-white/30 mt-1">Enable JSON-based custom widget creation</p>
          </div>

          <div>
            <h3 className="text-xs font-medium text-white/40 uppercase tracking-wider mb-3">Data</h3>
            <div className="space-y-2">
              <div className="flex gap-2">
                <button
                  onClick={onExportData}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm text-white/70 bg-white/5 hover:bg-white/8 transition-colors"
                  data-testid="button-export"
                >
                  <Download className="w-4 h-4" />
                  Export
                </button>
                {onBackupData && (
                  <button
                    onClick={onBackupData}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm text-white/70 bg-white/5 hover:bg-white/8 transition-colors"
                    data-testid="button-backup"
                  >
                    <Save className="w-4 h-4" />
                    Backup
                  </button>
                )}
              </div>
              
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

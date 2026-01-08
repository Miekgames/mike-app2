import { useState } from "react";
import { X, Download, Trash2, Lock, Sparkles } from "lucide-react";
import type { Addon } from "@shared/schema";
import { defaultAddons } from "@shared/schema";

interface AddonShopProps {
  isOpen: boolean;
  onClose: () => void;
  installedAddons: string[];
  onInstall: (id: string) => void;
  onUninstall: (id: string) => void;
}

const categories = ["all", "widgets", "themes", "tools", "games"] as const;

export function AddonShop({ isOpen, onClose, installedAddons, onInstall, onUninstall }: AddonShopProps) {
  const [selectedCategory, setSelectedCategory] = useState<typeof categories[number]>("all");

  if (!isOpen) return null;

  const filteredAddons = selectedCategory === "all" 
    ? defaultAddons 
    : defaultAddons.filter(a => a.category === selectedCategory);

  return (
    <div
      className="fixed inset-0 z-[1001] flex items-center justify-center"
      onClick={onClose}
      data-testid="addon-shop-overlay"
    >
      <div
        className="absolute inset-0"
        style={{ background: "rgba(0, 0, 0, 0.7)", backdropFilter: "blur(4px)" }}
      />

      <div
        className="relative w-full max-w-2xl max-h-[80vh] overflow-hidden animate-fade-in mx-4"
        style={{
          background: "rgba(12, 14, 22, 0.95)",
          backdropFilter: "blur(24px)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          borderRadius: "20px",
          boxShadow: "0 24px 64px rgba(0, 0, 0, 0.6), inset 0 1px 1px rgba(255, 255, 255, 0.03)",
        }}
        onClick={(e) => e.stopPropagation()}
        data-testid="addon-shop"
      >
        <div
          className="flex items-center justify-between px-6 py-4 border-b"
          style={{ borderColor: "rgba(255, 255, 255, 0.06)" }}
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">{"\u{1F6D2}"}</span>
            <h2 className="text-lg font-semibold text-white/90">Addon Shop</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-md flex items-center justify-center text-white/40 transition-all duration-200 hover:bg-white/5 hover:text-white/70"
            data-testid="button-close-shop"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex gap-2 px-6 py-3 border-b" style={{ borderColor: "rgba(255, 255, 255, 0.06)" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-sm capitalize transition-all duration-200 ${
                selectedCategory === cat
                  ? "text-white"
                  : "text-white/50 hover:text-white/70"
              }`}
              style={{
                background: selectedCategory === cat 
                  ? `hsl(var(--neon-hue) 40% 20% / 0.5)` 
                  : "transparent",
                border: selectedCategory === cat 
                  ? `1px solid hsl(var(--neon-hue) 50% 40% / 0.3)` 
                  : "1px solid transparent",
              }}
              data-testid={`category-${cat}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(80vh-140px)] scrollbar-hide">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredAddons.map((addon) => {
              const isInstalled = installedAddons.includes(addon.id);
              
              return (
                <div
                  key={addon.id}
                  className="relative rounded-xl p-4 transition-all duration-300 group"
                  style={{
                    background: "rgba(255, 255, 255, 0.02)",
                    border: "1px solid rgba(255, 255, 255, 0.06)",
                  }}
                  data-testid={`addon-${addon.id}`}
                >
                  <div
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at center, hsl(var(--neon-hue) 50% 30% / 0.1), transparent 70%)`,
                      border: `1px solid hsl(var(--neon-hue) 50% 40% / 0.2)`,
                    }}
                  />
                  
                  <div className="relative flex items-start gap-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: `linear-gradient(135deg, hsl(var(--neon-hue) 40% 20%), hsl(var(--neon-hue) 30% 15%))`,
                        boxShadow: "var(--neon-glow-subtle)",
                      }}
                    >
                      <Sparkles className="w-5 h-5" style={{ color: "var(--neon-color)" }} />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-medium text-white/90 truncate">{addon.name}</h3>
                        {addon.locked && <Lock className="w-3 h-3 text-white/30" />}
                      </div>
                      <p className="text-xs text-white/40 mt-0.5 line-clamp-2">{addon.description}</p>
                      
                      <div className="flex items-center gap-2 mt-3">
                        <span
                          className="text-[10px] px-2 py-0.5 rounded-full capitalize"
                          style={{
                            background: "rgba(255, 255, 255, 0.05)",
                            color: "rgba(255, 255, 255, 0.5)",
                          }}
                        >
                          {addon.category}
                        </span>
                        
                        {addon.locked ? (
                          <span className="text-[10px] text-white/30 ml-auto">Coming Soon</span>
                        ) : isInstalled ? (
                          <button
                            onClick={() => onUninstall(addon.id)}
                            className="ml-auto flex items-center gap-1 px-2 py-1 rounded-md text-xs text-red-400/70 hover:bg-red-500/10 transition-colors"
                            data-testid={`uninstall-${addon.id}`}
                          >
                            <Trash2 className="w-3 h-3" />
                            Remove
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              if (!addon.locked) {
                                onInstall(addon.id);
                              }
                            }}
                            className="ml-auto flex items-center gap-1 px-2 py-1 rounded-md text-xs transition-colors"
                            style={{ color: "var(--neon-color)" }}
                            data-testid={`install-${addon.id}`}
                          >
                            <Download className="w-3 h-3" />
                            Install
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

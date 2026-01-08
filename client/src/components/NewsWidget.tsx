import { Widget } from "./Widget";
import { Newspaper, ExternalLink } from "lucide-react";
import type { Widget as WidgetType } from "@shared/schema";

interface NewsWidgetProps {
  widget: WidgetType;
  onUpdate: (id: string, updates: Partial<WidgetType>) => void;
  onRemove: (id: string) => void;
  onFocus: (id: string) => void;
  zIndex: number;
}

const mockNews = [
  { id: 1, title: "Tech Giants Report Record Earnings", source: "TechCrunch", time: "2h ago", category: "tech" },
  { id: 2, title: "Global Markets Rally on Economic Data", source: "Bloomberg", time: "3h ago", category: "finance" },
  { id: 3, title: "New AI Breakthrough Announced", source: "Wired", time: "4h ago", category: "tech" },
  { id: 4, title: "Climate Summit Reaches Agreement", source: "Reuters", time: "5h ago", category: "world" },
];

export function NewsWidget({ widget, onUpdate, onRemove, onFocus, zIndex }: NewsWidgetProps) {
  return (
    <Widget
      widget={widget}
      onUpdate={onUpdate}
      onRemove={onRemove}
      onFocus={onFocus}
      zIndex={zIndex}
      title={widget.title || "News"}
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center gap-2 mb-3">
          <Newspaper className="w-4 h-4" style={{ color: "var(--neon-color)" }} />
          <span className="text-xs text-white/50">Latest Headlines</span>
        </div>
        
        <div className="flex-1 space-y-2 overflow-y-auto scrollbar-hide">
          {mockNews.map((item) => (
            <div
              key={item.id}
              className="p-3 rounded-lg transition-all duration-200 cursor-pointer group"
              style={{
                background: "rgba(255, 255, 255, 0.02)",
                border: "1px solid rgba(255, 255, 255, 0.04)",
              }}
              data-testid={`news-${item.id}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm text-white/80 font-medium line-clamp-2 group-hover:text-white transition-colors">
                    {item.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-white/40">{item.source}</span>
                    <span className="text-[10px] text-white/20">{item.time}</span>
                  </div>
                </div>
                <ExternalLink className="w-3 h-3 text-white/20 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-1" />
              </div>
            </div>
          ))}
        </div>
        
        <div className="pt-2 mt-2 border-t border-white/5 text-center">
          <span className="text-[10px] text-white/30">Demo data - API integration available</span>
        </div>
      </div>
    </Widget>
  );
}

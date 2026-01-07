import { useCallback } from "react";
import { Widget } from "./Widget";
import { Star } from "lucide-react";
import type { Widget as WidgetType } from "@shared/schema";

interface NotesWidgetProps {
  widget: WidgetType;
  onUpdate: (id: string, updates: Partial<WidgetType>) => void;
  onRemove: (id: string) => void;
  onFocus: (id: string) => void;
  zIndex: number;
}

export function NotesWidget({ widget, onUpdate, onRemove, onFocus, zIndex }: NotesWidgetProps) {
  const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onUpdate(widget.id, { content: e.target.value });
  }, [widget.id, onUpdate]);

  const handleTitleChange = useCallback((title: string) => {
    onUpdate(widget.id, { title });
  }, [widget.id, onUpdate]);

  const toggleSticky = useCallback(() => {
    onUpdate(widget.id, { sticky: !widget.sticky });
  }, [widget.id, widget.sticky, onUpdate]);

  return (
    <Widget
      widget={widget}
      onUpdate={onUpdate}
      onRemove={onRemove}
      onFocus={onFocus}
      zIndex={zIndex}
      title={widget.title || "Note"}
      onTitleChange={handleTitleChange}
      sticky={widget.sticky}
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center gap-1 px-3 py-1.5 border-b" style={{ borderColor: "rgba(255, 255, 255, 0.05)" }}>
          <button
            onClick={toggleSticky}
            className="w-6 h-6 rounded flex items-center justify-center transition-all duration-200 hover:bg-white/5"
            style={{ color: widget.sticky ? "var(--neon-color)" : "rgba(255, 255, 255, 0.3)" }}
            data-testid={`button-sticky-${widget.id}`}
            title={widget.sticky ? "Remove sticky" : "Make sticky"}
          >
            <Star className="w-3.5 h-3.5" />
          </button>
          <span className="text-xs text-white/30">
            {widget.content?.length || 0} chars
          </span>
        </div>
        <textarea
          value={widget.content || ""}
          onChange={handleChange}
          placeholder="Start typing..."
          className="flex-1 w-full resize-none border-none outline-none text-sm leading-relaxed"
          style={{
            background: "transparent",
            color: "rgba(255, 255, 255, 0.85)",
            padding: "12px 16px",
          }}
          data-testid={`textarea-${widget.id}`}
        />
      </div>
    </Widget>
  );
}

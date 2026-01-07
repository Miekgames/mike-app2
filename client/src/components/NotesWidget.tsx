import { useCallback } from "react";
import { Widget } from "./Widget";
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

  return (
    <Widget
      widget={widget}
      onUpdate={onUpdate}
      onRemove={onRemove}
      onFocus={onFocus}
      zIndex={zIndex}
      title={widget.title || "Notes"}
    >
      <textarea
        value={widget.content || ""}
        onChange={handleChange}
        placeholder="Start typing your notes..."
        className="w-full h-full p-4 resize-none bg-transparent text-white/90 placeholder-white/30 focus:outline-none font-sans text-sm leading-relaxed"
        style={{
          caretColor: "var(--neon-color)",
        }}
        data-testid={`textarea-notes-${widget.id}`}
      />
    </Widget>
  );
}

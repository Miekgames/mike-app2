import { useRef, useState, useCallback, useEffect } from "react";
import { X, Pin, PinOff, GripVertical } from "lucide-react";
import type { Widget as WidgetType } from "@shared/schema";

interface WidgetProps {
  widget: WidgetType;
  onUpdate: (id: string, updates: Partial<WidgetType>) => void;
  onRemove: (id: string) => void;
  onFocus: (id: string) => void;
  children: React.ReactNode;
  title: string;
  zIndex: number;
}

export function Widget({ widget, onUpdate, onRemove, onFocus, children, title, zIndex }: WidgetProps) {
  const widgetRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const dragOffset = useRef({ x: 0, y: 0 });
  const resizeStart = useRef({ x: 0, y: 0, width: 0, height: 0 });

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    onFocus(widget.id);
    if (widget.pinned) return;
    e.preventDefault();
    setIsDragging(true);
    const rect = widgetRef.current?.getBoundingClientRect();
    if (rect) {
      dragOffset.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    }
  }, [widget.pinned, widget.id, onFocus]);

  const handleResizeStart = useCallback((e: React.MouseEvent) => {
    if (widget.pinned) return;
    e.preventDefault();
    e.stopPropagation();
    setIsResizing(true);
    resizeStart.current = {
      x: e.clientX,
      y: e.clientY,
      width: widget.width,
      height: widget.height,
    };
  }, [widget.pinned, widget.width, widget.height]);

  useEffect(() => {
    if (!isDragging && !isResizing) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const newX = Math.max(0, e.clientX - dragOffset.current.x - 64);
        const newY = Math.max(0, e.clientY - dragOffset.current.y);
        onUpdate(widget.id, { x: newX, y: newY });
      } else if (isResizing) {
        const deltaX = e.clientX - resizeStart.current.x;
        const deltaY = e.clientY - resizeStart.current.y;
        const newWidth = Math.max(300, resizeStart.current.width + deltaX);
        const newHeight = Math.max(200, resizeStart.current.height + deltaY);
        onUpdate(widget.id, { width: newWidth, height: newHeight });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, isResizing, widget.id, onUpdate]);

  const togglePin = useCallback(() => {
    onUpdate(widget.id, { pinned: !widget.pinned });
  }, [widget.id, widget.pinned, onUpdate]);

  return (
    <div
      ref={widgetRef}
      className="absolute flex flex-col overflow-hidden"
      style={{
        left: widget.x + 64,
        top: widget.y,
        width: widget.width,
        height: widget.height,
        background: "rgba(20, 22, 35, 0.75)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        borderRadius: "12px",
        boxShadow: isDragging || isResizing ? "var(--neon-glow-strong)" : "0 8px 32px rgba(0, 0, 0, 0.4)",
        transition: isDragging || isResizing ? "none" : "box-shadow 0.2s ease",
        zIndex: isDragging || isResizing ? 1000 : zIndex,
      }}
      data-testid={`widget-${widget.id}`}
    >
      <div
        className={`
          flex items-center gap-2 px-3 py-2 border-b border-white/10
          ${widget.pinned ? "" : "cursor-move"}
        `}
        onMouseDown={handleMouseDown}
        style={{
          background: "rgba(255, 255, 255, 0.03)",
        }}
        data-testid={`widget-header-${widget.id}`}
      >
        {!widget.pinned && (
          <GripVertical className="w-4 h-4 text-white/30" />
        )}
        <span className="flex-1 text-sm font-medium text-white/80 truncate">
          {title}
        </span>
        <button
          onClick={togglePin}
          className="w-7 h-7 rounded-md flex items-center justify-center transition-all duration-200 hover:bg-white/10"
          style={{ color: widget.pinned ? "var(--neon-color)" : "rgba(255, 255, 255, 0.4)" }}
          data-testid={`button-pin-${widget.id}`}
          title={widget.pinned ? "Unpin" : "Pin"}
        >
          {widget.pinned ? <Pin className="w-4 h-4" /> : <PinOff className="w-4 h-4" />}
        </button>
        <button
          onClick={() => onRemove(widget.id)}
          className="w-7 h-7 rounded-md flex items-center justify-center text-white/40 transition-all duration-200 hover:bg-red-500/20 hover:text-red-400"
          data-testid={`button-close-${widget.id}`}
          title="Close"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-hidden">
        {children}
      </div>

      {!widget.pinned && (
        <div
          className="absolute bottom-0 right-0 w-5 h-5 cursor-se-resize flex items-center justify-center"
          onMouseDown={handleResizeStart}
          style={{ color: "rgba(255, 255, 255, 0.3)" }}
          data-testid={`resize-handle-${widget.id}`}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
            <path d="M9 1v8H1" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      )}
    </div>
  );
}

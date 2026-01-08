import { useRef, useState, useCallback, useEffect } from "react";
import { X, Pin, PinOff, GripVertical, Lock, Unlock, Copy, Clock } from "lucide-react";
import type { Widget as WidgetType } from "@shared/schema";

interface WidgetProps {
  widget: WidgetType;
  onUpdate: (id: string, updates: Partial<WidgetType>) => void;
  onRemove: (id: string) => void;
  onFocus: (id: string) => void;
  onLock?: (id: string, locked: boolean) => void;
  onDuplicate?: (id: string) => void;
  children: React.ReactNode;
  title: string;
  zIndex: number;
  onTitleChange?: (title: string) => void;
  sticky?: boolean;
  microAnimations?: boolean;
}

export function Widget({ widget, onUpdate, onRemove, onFocus, onLock, onDuplicate, children, title, zIndex, onTitleChange, sticky, microAnimations = true }: WidgetProps) {
  const widgetRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editedTitle, setEditedTitle] = useState(title);
  const dragOffset = useRef({ x: 0, y: 0 });
  const resizeStart = useRef({ x: 0, y: 0, width: 0, height: 0 });

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    onFocus(widget.id);
    if (widget.pinned || widget.locked) return;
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
    if (widget.pinned || widget.locked) return;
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
        const newX = Math.max(0, e.clientX - dragOffset.current.x - 56);
        const newY = Math.max(0, e.clientY - dragOffset.current.y);
        const gridSize = 8;
        const snappedX = Math.round(newX / gridSize) * gridSize;
        const snappedY = Math.round(newY / gridSize) * gridSize;
        onUpdate(widget.id, { x: snappedX, y: snappedY });
      } else if (isResizing) {
        const deltaX = e.clientX - resizeStart.current.x;
        const deltaY = e.clientY - resizeStart.current.y;
        const newWidth = Math.max(280, resizeStart.current.width + deltaX);
        const newHeight = Math.max(180, resizeStart.current.height + deltaY);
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

  const handleTitleDoubleClick = useCallback(() => {
    if (onTitleChange) {
      setIsEditingTitle(true);
      setEditedTitle(title);
    }
  }, [onTitleChange, title]);

  const handleTitleSubmit = useCallback(() => {
    if (onTitleChange && editedTitle.trim()) {
      onTitleChange(editedTitle.trim());
    }
    setIsEditingTitle(false);
  }, [onTitleChange, editedTitle]);

  const handleTitleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleTitleSubmit();
    } else if (e.key === "Escape") {
      setIsEditingTitle(false);
      setEditedTitle(title);
    }
  }, [handleTitleSubmit, title]);

  return (
    <div
      ref={widgetRef}
      className={`absolute flex flex-col overflow-hidden animate-fade-in ${microAnimations ? "widget-micro-animate" : ""}`}
      style={{
        left: widget.x + 56,
        top: widget.y,
        width: widget.width,
        height: widget.height,
        background: "rgba(10, 12, 20, 0.85)",
        backdropFilter: "blur(24px)",
        border: `1px solid ${sticky ? 'hsl(var(--neon-hue) 60% 30% / 0.4)' : 'rgba(255, 255, 255, 0.06)'}`,
        borderRadius: "16px",
        boxShadow: isDragging || isResizing 
          ? "var(--neon-glow-strong), 0 16px 48px rgba(0, 0, 0, 0.5)" 
          : `0 8px 32px rgba(0, 0, 0, 0.4), 0 2px 8px rgba(0, 0, 0, 0.3), inset 0 1px 1px rgba(255, 255, 255, 0.03)${sticky ? ', 0 0 20px hsl(var(--neon-hue) 50% 30% / 0.15)' : ''}`,
        transition: isDragging || isResizing ? "none" : "box-shadow 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
        zIndex: isDragging || isResizing ? 1000 : zIndex,
      }}
      data-testid={`widget-${widget.id}`}
    >
      <div
        className={`
          flex items-center gap-2 px-3 py-2 border-b
          ${widget.pinned || widget.locked ? "" : "cursor-move"}
        `}
        onMouseDown={handleMouseDown}
        style={{
          background: "rgba(255, 255, 255, 0.02)",
          borderColor: "rgba(255, 255, 255, 0.05)",
        }}
        data-testid={`widget-header-${widget.id}`}
      >
        {!widget.pinned && !widget.locked && (
          <GripVertical className="w-3.5 h-3.5 text-white/20" />
        )}
        {isEditingTitle ? (
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            onBlur={handleTitleSubmit}
            onKeyDown={handleTitleKeyDown}
            autoFocus
            className="flex-1 text-sm font-medium bg-transparent border-none outline-none text-white/90 px-0"
            data-testid={`input-title-${widget.id}`}
          />
        ) : (
          <span 
            className="flex-1 text-sm font-medium text-white/70 truncate"
            onDoubleClick={handleTitleDoubleClick}
            title={onTitleChange ? "Double-click to edit" : undefined}
          >
            {title}
          </span>
        )}
        {onDuplicate && (
          <button
            onClick={() => onDuplicate(widget.id)}
            className="w-6 h-6 rounded-md flex items-center justify-center text-white/30 transition-all duration-200 hover:bg-white/5 hover:text-white/50"
            data-testid={`button-duplicate-${widget.id}`}
            title="Duplicate"
          >
            <Copy className="w-3 h-3" />
          </button>
        )}
        {onLock && (
          <button
            onClick={() => onLock(widget.id, !widget.locked)}
            className="w-6 h-6 rounded-md flex items-center justify-center transition-all duration-200 hover:bg-white/5"
            style={{ color: widget.locked ? "var(--neon-color)" : "rgba(255, 255, 255, 0.3)" }}
            data-testid={`button-lock-${widget.id}`}
            title={widget.locked ? "Unlock position" : "Lock position"}
          >
            {widget.locked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
          </button>
        )}
        {widget.isTemporary && (
          <span className="w-6 h-6 rounded-md flex items-center justify-center text-amber-400/50" title="Temporary widget">
            <Clock className="w-3 h-3" />
          </span>
        )}
        <button
          onClick={togglePin}
          className="w-6 h-6 rounded-md flex items-center justify-center transition-all duration-200 hover:bg-white/5"
          style={{ color: widget.pinned ? "var(--neon-color)" : "rgba(255, 255, 255, 0.3)" }}
          data-testid={`button-pin-${widget.id}`}
          title={widget.pinned ? "Unpin" : "Pin"}
        >
          {widget.pinned ? <Pin className="w-3.5 h-3.5" /> : <PinOff className="w-3.5 h-3.5" />}
        </button>
        <button
          onClick={() => onRemove(widget.id)}
          className="w-6 h-6 rounded-md flex items-center justify-center text-white/30 transition-all duration-200 hover:bg-red-500/10 hover:text-red-400"
          data-testid={`button-close-${widget.id}`}
          title="Close"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex-1 overflow-hidden">
        {children}
      </div>

      {!widget.pinned && !widget.locked && (
        <div
          className="absolute bottom-1 right-1 w-4 h-4 cursor-se-resize flex items-center justify-center opacity-30 hover:opacity-60 transition-opacity"
          onMouseDown={handleResizeStart}
          data-testid={`resize-handle-${widget.id}`}
        >
          <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor" className="text-white">
            <path d="M7 1v6H1" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </div>
      )}
    </div>
  );
}

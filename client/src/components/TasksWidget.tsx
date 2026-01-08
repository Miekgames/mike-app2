import { useState, useCallback, useRef } from "react";
import { Widget } from "./Widget";
import { Plus, Check, X } from "lucide-react";
import type { Widget as WidgetType, TaskItem } from "@shared/schema";

interface TasksWidgetProps {
  widget: WidgetType;
  onUpdate: (id: string, updates: Partial<WidgetType>) => void;
  onRemove: (id: string) => void;
  onFocus: (id: string) => void;
  zIndex: number;
  onTaskComplete?: () => void;
}

function generateTaskId(): string {
  return Math.random().toString(36).substring(2, 10);
}

interface TaskRowProps {
  task: TaskItem;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

function TaskRow({ task, onToggle, onDelete }: TaskRowProps) {
  const [swipeX, setSwipeX] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);
  const startX = useRef(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
    setIsSwiping(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isSwiping) return;
    const diff = e.touches[0].clientX - startX.current;
    if (diff > 0) {
      setSwipeX(Math.min(diff, 100));
    }
  };

  const handleTouchEnd = () => {
    if (swipeX > 60) {
      onToggle(task.id);
    }
    setSwipeX(0);
    setIsSwiping(false);
  };

  return (
    <div
      className="group flex items-center gap-2 px-2 py-2 rounded-lg transition-all duration-200 hover:bg-white/3 relative overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      style={{ transform: `translateX(${swipeX}px)` }}
      data-testid={`task-${task.id}`}
    >
      {swipeX > 20 && (
        <div
          className="absolute left-0 top-0 bottom-0 flex items-center px-3"
          style={{
            transform: `translateX(-${100 - swipeX}px)`,
            color: "var(--neon-color)",
          }}
        >
          <Check className="w-4 h-4" />
        </div>
      )}
      <button
        onClick={() => onToggle(task.id)}
        className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 transition-all duration-200"
        style={{
          background: task.completed
            ? `linear-gradient(135deg, hsl(var(--neon-hue) 60% 45%), hsl(var(--neon-hue) 70% 40%))`
            : "rgba(255, 255, 255, 0.05)",
          border: task.completed ? "none" : "1px solid rgba(255, 255, 255, 0.15)",
          boxShadow: task.completed ? "var(--neon-glow-subtle)" : "none",
        }}
        data-testid={`checkbox-${task.id}`}
      >
        {task.completed && <Check className="w-3 h-3 text-white" />}
      </button>
      <span
        className={`flex-1 text-sm transition-all duration-200 ${
          task.completed ? "line-through text-white/30" : "text-white/80"
        }`}
      >
        {task.text}
      </span>
      <button
        onClick={() => onDelete(task.id)}
        className="w-6 h-6 rounded-md flex items-center justify-center text-white/20 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-red-500/10 hover:text-red-400"
        data-testid={`delete-${task.id}`}
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

export function TasksWidget({ widget, onUpdate, onRemove, onFocus, zIndex, onTaskComplete }: TasksWidgetProps) {
  const [newTask, setNewTask] = useState("");
  const tasks: TaskItem[] = widget.tasks || [];

  const handleTitleChange = useCallback((title: string) => {
    onUpdate(widget.id, { title });
  }, [widget.id, onUpdate]);

  const handleAddTask = useCallback(() => {
    if (!newTask.trim()) return;
    const task: TaskItem = {
      id: generateTaskId(),
      text: newTask.trim(),
      completed: false,
    };
    onUpdate(widget.id, { tasks: [...tasks, task] });
    setNewTask("");
  }, [widget.id, tasks, newTask, onUpdate]);

  const handleToggleTask = useCallback((taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    const willBeCompleted = task && !task.completed;
    
    onUpdate(widget.id, {
      tasks: tasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      ),
    });
    
    if (willBeCompleted && onTaskComplete) {
      onTaskComplete();
    }
  }, [widget.id, tasks, onUpdate, onTaskComplete]);

  const handleDeleteTask = useCallback((taskId: string) => {
    onUpdate(widget.id, {
      tasks: tasks.filter((t) => t.id !== taskId),
    });
  }, [widget.id, tasks, onUpdate]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddTask();
    }
  }, [handleAddTask]);

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;

  return (
    <Widget
      widget={widget}
      onUpdate={onUpdate}
      onRemove={onRemove}
      onFocus={onFocus}
      zIndex={zIndex}
      title={widget.title || "Tasks"}
      onTitleChange={handleTitleChange}
    >
      <div className="flex flex-col h-full">
        <div className="px-4 py-3 border-b" style={{ borderColor: "rgba(255, 255, 255, 0.06)" }}>
          <div className="flex gap-2">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Add a task..."
              className="flex-1 bg-transparent border-none outline-none text-sm text-white/85 placeholder:text-white/30"
              data-testid="input-new-task"
            />
            <button
              onClick={handleAddTask}
              disabled={!newTask.trim()}
              className="w-7 h-7 rounded-md flex items-center justify-center transition-all duration-200 disabled:opacity-30"
              style={{ color: "var(--neon-color)" }}
              data-testid="button-add-task"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2">
          {tasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center px-4">
              <div className="text-white/20 text-sm">No tasks yet</div>
              <div className="text-white/10 text-xs mt-1">Add your first task above</div>
            </div>
          ) : (
            <div className="space-y-1">
              {tasks.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  onToggle={handleToggleTask}
                  onDelete={handleDeleteTask}
                />
              ))}
            </div>
          )}
        </div>

        {totalCount > 0 && (
          <div
            className="px-4 py-2 border-t flex items-center justify-between"
            style={{ borderColor: "rgba(255, 255, 255, 0.06)" }}
          >
            <span className="text-xs text-white/30">
              {completedCount}/{totalCount} completed
            </span>
            <div
              className="h-1.5 w-24 rounded-full overflow-hidden"
              style={{ background: "rgba(255, 255, 255, 0.05)" }}
            >
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%`,
                  background: `linear-gradient(90deg, hsl(var(--neon-hue) 60% 45%), hsl(var(--neon-hue) 70% 50%))`,
                  boxShadow: "var(--neon-glow-subtle)",
                }}
              />
            </div>
          </div>
        )}
      </div>
    </Widget>
  );
}

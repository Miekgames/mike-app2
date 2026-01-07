import { useState, useCallback } from "react";
import { Widget } from "./Widget";
import { RotateCcw } from "lucide-react";
import type { Widget as WidgetType } from "@shared/schema";

interface MiniGameWidgetProps {
  widget: WidgetType;
  onUpdate: (id: string, updates: Partial<WidgetType>) => void;
  onRemove: (id: string) => void;
  onFocus: (id: string) => void;
  zIndex: number;
}

type Player = "X" | "O" | null;
type Board = Player[];

const winPatterns = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function checkWinner(board: Board): Player {
  for (const pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

export function MiniGameWidget({ widget, onUpdate, onRemove, onFocus, zIndex }: MiniGameWidgetProps) {
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const winner = checkWinner(board);
  const isDraw = !winner && board.every(cell => cell !== null);

  const handleClick = useCallback((index: number) => {
    if (board[index] || winner) return;
    const newBoard = [...board];
    newBoard[index] = isXNext ? "X" : "O";
    setBoard(newBoard);
    setIsXNext(!isXNext);
  }, [board, isXNext, winner]);

  const handleReset = useCallback(() => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  }, []);

  const handleTitleChange = useCallback((title: string) => {
    onUpdate(widget.id, { title });
  }, [widget.id, onUpdate]);

  return (
    <Widget
      widget={widget}
      onUpdate={onUpdate}
      onRemove={onRemove}
      onFocus={onFocus}
      zIndex={zIndex}
      title={widget.title || "Tic-Tac-Toe"}
      onTitleChange={handleTitleChange}
    >
      <div className="flex flex-col items-center justify-center h-full p-4">
        <div className="mb-4 text-sm text-white/60">
          {winner ? (
            <span style={{ color: "var(--neon-color)" }}>
              {winner} wins!
            </span>
          ) : isDraw ? (
            <span>It's a draw!</span>
          ) : (
            <span>
              Next: <span style={{ color: "var(--neon-color)" }}>{isXNext ? "X" : "O"}</span>
            </span>
          )}
        </div>

        <div
          className="grid grid-cols-3 gap-1.5"
          style={{
            background: "rgba(255, 255, 255, 0.03)",
            padding: "8px",
            borderRadius: "12px",
          }}
        >
          {board.map((cell, index) => (
            <button
              key={index}
              onClick={() => handleClick(index)}
              className="w-14 h-14 rounded-lg flex items-center justify-center text-xl font-bold transition-all duration-200"
              style={{
                background: cell ? "hsl(var(--neon-hue) 30% 12% / 0.5)" : "rgba(255, 255, 255, 0.02)",
                border: "1px solid rgba(255, 255, 255, 0.06)",
                color: cell === "X" ? "var(--neon-color)" : cell === "O" ? "rgba(255, 255, 255, 0.7)" : "transparent",
              }}
              disabled={!!cell || !!winner}
              data-testid={`cell-${index}`}
            >
              {cell}
            </button>
          ))}
        </div>

        <button
          onClick={handleReset}
          className="mt-4 flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all duration-200 hover:bg-white/5"
          style={{ color: "var(--neon-color)" }}
          data-testid="button-reset"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>
    </Widget>
  );
}

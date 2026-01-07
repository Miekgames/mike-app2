import { useState, useEffect, useCallback } from "react";
import { Widget } from "./Widget";
import { Flame, RefreshCw, Sparkles } from "lucide-react";
import type { Widget as WidgetType } from "@shared/schema";

interface MotivationWidgetProps {
  widget: WidgetType;
  onUpdate: (id: string, updates: Partial<WidgetType>) => void;
  onRemove: (id: string) => void;
  onFocus: (id: string) => void;
  zIndex: number;
  streak: number;
}

const quotes = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Stay hungry, stay foolish.", author: "Steve Jobs" },
  { text: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
  { text: "Your time is limited, don't waste it living someone else's life.", author: "Steve Jobs" },
  { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
];

export function MotivationWidget({ widget, onUpdate, onRemove, onFocus, zIndex, streak }: MotivationWidgetProps) {
  const [quoteIndex, setQuoteIndex] = useState(() => {
    const today = new Date().toDateString();
    let hash = 0;
    for (let i = 0; i < today.length; i++) {
      hash = ((hash << 5) - hash) + today.charCodeAt(i);
      hash = hash & hash;
    }
    return Math.abs(hash) % quotes.length;
  });

  const quote = quotes[quoteIndex];

  const handleTitleChange = useCallback((title: string) => {
    onUpdate(widget.id, { title });
  }, [widget.id, onUpdate]);

  const handleNewQuote = useCallback(() => {
    setQuoteIndex((prev) => (prev + 1) % quotes.length);
  }, []);

  return (
    <Widget
      widget={widget}
      onUpdate={onUpdate}
      onRemove={onRemove}
      onFocus={onFocus}
      zIndex={zIndex}
      title={widget.title || "Motivation"}
      onTitleChange={handleTitleChange}
    >
      <div className="flex flex-col h-full p-4">
        <div className="flex items-center justify-between mb-4">
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
            style={{
              background: streak > 0 ? "hsl(var(--neon-hue) 50% 15% / 0.4)" : "rgba(255, 255, 255, 0.03)",
              border: streak > 0 ? "1px solid hsl(var(--neon-hue) 60% 40% / 0.3)" : "1px solid transparent",
            }}
          >
            <Flame
              className="w-4 h-4"
              style={{
                color: streak > 0 ? "var(--neon-color)" : "rgba(255, 255, 255, 0.3)",
                filter: streak > 0 ? "drop-shadow(0 0 4px var(--neon-color))" : "none",
              }}
            />
            <span
              className="text-sm font-medium"
              style={{ color: streak > 0 ? "var(--neon-color)" : "rgba(255, 255, 255, 0.4)" }}
              data-testid="streak-count"
            >
              {streak} day streak
            </span>
          </div>
          <button
            onClick={handleNewQuote}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white/30 transition-all duration-200 hover:bg-white/5 hover:text-white/60"
            data-testid="button-new-quote"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center text-center px-2">
          <Sparkles
            className="w-6 h-6 mb-4"
            style={{ color: "var(--neon-color)", opacity: 0.5 }}
          />
          <blockquote
            className="text-lg font-medium text-white/80 leading-relaxed mb-3"
            data-testid="quote-text"
          >
            "{quote.text}"
          </blockquote>
          <cite className="text-sm text-white/40 not-italic">— {quote.author}</cite>
        </div>
      </div>
    </Widget>
  );
}

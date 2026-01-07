import { useCallback, useMemo, useRef, useEffect } from "react";
import { Widget } from "./Widget";
import type { Widget as WidgetType } from "@shared/schema";

interface AppLabWidgetProps {
  widget: WidgetType;
  onUpdate: (id: string, updates: Partial<WidgetType>) => void;
  onRemove: (id: string) => void;
  onFocus: (id: string) => void;
  zIndex: number;
}

const defaultCode = `<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: system-ui, sans-serif;
      background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100vh;
      margin: 0;
    }
    h1 {
      font-size: 2rem;
      text-shadow: 0 0 20px rgba(100, 200, 255, 0.5);
    }
  </style>
</head>
<body>
  <h1>Hello, App Lab!</h1>
</body>
</html>`;

export function AppLabWidget({ widget, onUpdate, onRemove, onFocus, zIndex }: AppLabWidgetProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const code = widget.content || defaultCode;

  const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onUpdate(widget.id, { content: e.target.value });
  }, [widget.id, onUpdate]);

  const srcDoc = useMemo(() => {
    return code;
  }, [code]);

  useEffect(() => {
    if (iframeRef.current) {
      iframeRef.current.srcdoc = srcDoc;
    }
  }, [srcDoc]);

  return (
    <Widget
      widget={widget}
      onUpdate={onUpdate}
      onRemove={onRemove}
      onFocus={onFocus}
      zIndex={zIndex}
      title={widget.title || "App Lab"}
    >
      <div className="flex h-full">
        <div
          className="w-1/2 h-full flex flex-col border-r border-white/10"
          style={{ background: "rgba(0, 0, 0, 0.2)" }}
        >
          <div className="px-3 py-1.5 border-b border-white/10 text-xs text-white/40 font-mono">
            Code Editor
          </div>
          <textarea
            value={code}
            onChange={handleChange}
            className="flex-1 w-full p-3 resize-none bg-transparent text-white/90 placeholder-white/30 focus:outline-none font-mono text-xs leading-relaxed"
            style={{
              caretColor: "var(--neon-color)",
              tabSize: 2,
            }}
            spellCheck={false}
            data-testid={`textarea-applab-${widget.id}`}
          />
        </div>

        <div className="w-1/2 h-full flex flex-col">
          <div className="px-3 py-1.5 border-b border-white/10 text-xs text-white/40 font-mono">
            Live Preview
          </div>
          <div className="flex-1 bg-white">
            <iframe
              ref={iframeRef}
              srcDoc={srcDoc}
              className="w-full h-full border-0"
              sandbox="allow-scripts"
              title="Live Preview"
              data-testid={`iframe-preview-${widget.id}`}
            />
          </div>
        </div>
      </div>
    </Widget>
  );
}

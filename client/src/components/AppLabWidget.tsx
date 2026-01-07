import { useCallback, useMemo, useRef, useEffect, useState } from "react";
import { Widget } from "./Widget";
import { Play, Terminal } from "lucide-react";
import type { Widget as WidgetType, AppLabContent } from "@shared/schema";

interface AppLabWidgetProps {
  widget: WidgetType;
  onUpdate: (id: string, updates: Partial<WidgetType>) => void;
  onRemove: (id: string) => void;
  onFocus: (id: string) => void;
  zIndex: number;
}

const defaultHTML = `<h1>Hello, App Lab!</h1>
<p>Edit the code to see changes.</p>
<button id="btn">Click me</button>`;

const defaultCSS = `body {
  font-family: system-ui, sans-serif;
  padding: 20px;
  background: #1a1a2e;
  color: #eee;
}

button {
  padding: 8px 16px;
  border-radius: 6px;
  border: none;
  background: #4a9eff;
  color: white;
  cursor: pointer;
}`;

const defaultJS = `document.getElementById('btn').addEventListener('click', () => {
  console.log('Button clicked!');
  alert('Hello from App Lab!');
});`;

type TabType = "html" | "css" | "js";

export function AppLabWidget({ widget, onUpdate, onRemove, onFocus, zIndex }: AppLabWidgetProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [activeTab, setActiveTab] = useState<TabType>("html");
  const [consoleOutput, setConsoleOutput] = useState<string[]>([]);
  const [showConsole, setShowConsole] = useState(false);

  const content: AppLabContent = widget.appLabContent || {
    html: defaultHTML,
    css: defaultCSS,
    js: defaultJS,
  };

  const handleChange = useCallback((type: TabType, value: string) => {
    onUpdate(widget.id, {
      appLabContent: {
        ...content,
        [type]: value,
      },
    });
  }, [widget.id, content, onUpdate]);

  const handleTitleChange = useCallback((title: string) => {
    onUpdate(widget.id, { title });
  }, [widget.id, onUpdate]);

  const srcDoc = useMemo(() => {
    return `<!DOCTYPE html>
<html>
<head>
<style>${content.css || ""}</style>
</head>
<body>
${content.html || ""}
<script>
(function() {
  const originalLog = console.log;
  console.log = function(...args) {
    originalLog.apply(console, args);
    window.parent.postMessage({ type: 'console', data: args.map(a => String(a)).join(' ') }, '*');
  };
})();
try {
${content.js || ""}
} catch(e) {
  window.parent.postMessage({ type: 'console', data: 'Error: ' + e.message }, '*');
}
</script>
</body>
</html>`;
  }, [content]);

  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (e.data?.type === "console") {
        setConsoleOutput(prev => [...prev.slice(-19), e.data.data]);
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const runCode = useCallback(() => {
    setConsoleOutput([]);
    if (iframeRef.current) {
      iframeRef.current.srcdoc = srcDoc;
    }
  }, [srcDoc]);

  useEffect(() => {
    if (iframeRef.current) {
      iframeRef.current.srcdoc = srcDoc;
    }
  }, [srcDoc]);

  const currentCode = activeTab === "html" ? content.html : activeTab === "css" ? content.css : content.js;

  return (
    <Widget
      widget={widget}
      onUpdate={onUpdate}
      onRemove={onRemove}
      onFocus={onFocus}
      zIndex={zIndex}
      title={widget.title || "App Lab"}
      onTitleChange={handleTitleChange}
    >
      <div className="flex h-full">
        <div
          className="w-1/2 h-full flex flex-col border-r"
          style={{ background: "rgba(0, 0, 0, 0.15)", borderColor: "rgba(255, 255, 255, 0.05)" }}
        >
          <div className="flex items-center gap-1 px-2 py-1.5 border-b" style={{ borderColor: "rgba(255, 255, 255, 0.05)" }}>
            {(["html", "css", "js"] as TabType[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1 rounded text-xs font-medium transition-all duration-200 ${
                  activeTab === tab ? "" : "hover:bg-white/5"
                }`}
                style={{
                  background: activeTab === tab ? "hsl(var(--neon-hue) 50% 20% / 0.5)" : "transparent",
                  color: activeTab === tab ? "var(--neon-color)" : "rgba(255, 255, 255, 0.5)",
                }}
                data-testid={`tab-${tab}-${widget.id}`}
              >
                {tab.toUpperCase()}
              </button>
            ))}
            <div className="flex-1" />
            <button
              onClick={runCode}
              className="w-6 h-6 rounded flex items-center justify-center transition-all duration-200 hover:bg-white/5"
              style={{ color: "var(--neon-color)" }}
              data-testid={`button-run-${widget.id}`}
              title="Run"
            >
              <Play className="w-3.5 h-3.5" />
            </button>
          </div>

          <textarea
            value={currentCode || ""}
            onChange={(e) => handleChange(activeTab, e.target.value)}
            spellCheck={false}
            className="flex-1 w-full resize-none border-none outline-none text-xs leading-relaxed font-mono"
            style={{
              background: "transparent",
              color: "rgba(255, 255, 255, 0.85)",
              padding: "12px",
              tabSize: 2,
            }}
            data-testid={`editor-${activeTab}-${widget.id}`}
          />
        </div>

        <div className="w-1/2 h-full flex flex-col">
          <div className="flex items-center gap-1 px-2 py-1.5 border-b" style={{ borderColor: "rgba(255, 255, 255, 0.05)" }}>
            <span className="text-xs text-white/40">Preview</span>
            <div className="flex-1" />
            <button
              onClick={() => setShowConsole(!showConsole)}
              className={`w-6 h-6 rounded flex items-center justify-center transition-all duration-200 hover:bg-white/5 ${
                consoleOutput.length > 0 ? "animate-pulse" : ""
              }`}
              style={{ color: showConsole ? "var(--neon-color)" : "rgba(255, 255, 255, 0.4)" }}
              data-testid={`button-console-${widget.id}`}
              title="Toggle Console"
            >
              <Terminal className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className={`flex-1 ${showConsole ? "h-[60%]" : "h-full"}`}>
            <iframe
              ref={iframeRef}
              title="App Lab Preview"
              sandbox="allow-scripts"
              className="w-full h-full border-none"
              style={{ background: "#1a1a2e" }}
              data-testid={`preview-${widget.id}`}
            />
          </div>

          {showConsole && (
            <div
              className="h-[40%] border-t overflow-auto font-mono text-xs"
              style={{
                background: "rgba(0, 0, 0, 0.3)",
                borderColor: "rgba(255, 255, 255, 0.05)",
                padding: "8px 12px",
              }}
              data-testid={`console-${widget.id}`}
            >
              {consoleOutput.length === 0 ? (
                <span className="text-white/30">Console output will appear here...</span>
              ) : (
                consoleOutput.map((line, i) => (
                  <div key={i} className="text-white/70 py-0.5">{line}</div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </Widget>
  );
}

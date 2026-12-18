"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Play, RotateCcw, Trash2, Terminal, CheckCircle2, Loader2,
  Download, Copy, Check, Clock,
} from "lucide-react";
import { Editor, type OnMount } from "@monaco-editor/react";
import { usePyodide } from "@/hooks/use-pyodide";

type RunResult = {
  stdout: string;
  stderr: string;
  error: string | null;
  timedOut?: boolean;
};

const STORAGE_KEY = "playground:code";
const DEFAULT_CODE = `print("Hello, World!")\n\nname = "Pythonista"\nprint(f"Welcome to the {name} Playground!")`;

const TEMPLATES = [
  { name: "Hello World", code: DEFAULT_CODE },
  {
    name: "List Comprehension",
    code: `numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\neven_squares = [x**2 for x in numbers if x % 2 == 0]\n\nprint(f"Original: {numbers}")\nprint(f"Even squares: {even_squares}")`,
  },
  {
    name: "Async/Await",
    code: `import asyncio\n\nasync def fetch_data(delay):\n    print(f"Fetching data, will take {delay} seconds...")\n    await asyncio.sleep(delay)\n    return "Data received!"\n\nasync def main():\n    print("Starting async task...")\n    result = await fetch_data(2)\n    print(result)\n\nasyncio.run(main())`,
  },
  {
    name: "OOP Example",
    code: `class Dog:\n    def __init__(self, name, breed):\n        self.name = name\n        self.breed = breed\n    \n    def bark(self):\n        return f"{self.name} says woof!"\n\nmy_dog = Dog("Rex", "German Shepherd")\nprint(my_dog.bark())`,
  },
  {
    name: "Data Structures",
    code: `user = {"name": "Alice", "role": "admin", "level": 5}\n\nprint(f"User {user['name']} is a {user['role']}")\nprint("Email:", user.get("email", "Not provided"))`,
  },
] as const;

type ConsoleState =
  | { status: "idle" }
  | { status: "running" }
  | { status: "done"; result: RunResult };

export default function PlaygroundPage() {
  const [code, setCode] = useState<string>(() => {
    if (typeof window === "undefined") return DEFAULT_CODE;
    return localStorage.getItem(STORAGE_KEY) ?? DEFAULT_CODE;
  });
  const [consoleState, setConsoleState] = useState<ConsoleState>({ status: "idle" });
  const [copied, setCopied] = useState(false);
  const editorRef = useRef<Parameters<OnMount>[0] | null>(null);

  const { runCodeOne, isLoading: isPyodideLoading } = usePyodide();

  const isBusy = isPyodideLoading || consoleState.status === "running";

  // Auto-save code (debounced)
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, code);
      } catch {
        /* quota exceeded — ignore */
      }
    }, 400);
    return () => clearTimeout(t);
  }, [code]);

  const handleRun = useCallback(async () => {
    if (isBusy) return;

    if (isPyodideLoading) {
      setConsoleState({
        status: "done",
        result: {
          stdout: "",
          stderr: "",
          error: "Python engine is still loading. Please wait a moment...",
          timedOut: false,
        },
      });
      return;
    }

    setConsoleState({ status: "running" });
    try {
      const result = await runCodeOne(code);
      setConsoleState({ status: "done", result });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      setConsoleState({
        status: "done",
        result: { stdout: "", stderr: "", error: message, timedOut: false },
      });
    }
  }, [code, isBusy, isPyodideLoading, runCodeOne]);

  // Global Ctrl/Cmd + Enter shortcut
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        handleRun();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleRun]);

  const handleReset = useCallback(() => {
    if (window.confirm("Reset code to the default template?")) {
      setCode(DEFAULT_CODE);
      setConsoleState({ status: "idle" });
    }
  }, []);

  const loadTemplate = useCallback((templateCode: string) => {
    setCode(templateCode);
    setConsoleState({ status: "idle" });
  }, []);

  const copyCode = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard denied — silently ignore */
    }
  }, [code]);

  const downloadCode = useCallback(() => {
    const blob = new Blob([code], { type: "text/x-python" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "playground.py";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, [code]);

  const handleClear = useCallback(() => setConsoleState({ status: "idle" }), []);

  const handleEditorMount: OnMount = (editor) => {
    editorRef.current = editor;
  };

  return (
    <section>
    <div className="mx-auto overflow-hidden rounded-3xl min-h-screen py-6 bg-slate-100 flex flex-col max-w-6xl border border-violet-100 shadow-sm">
      {/* HEADER */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Terminal className="text-emerald-600" size={24} />
              Python Playground
            </h1>
            <p className="text-sm text-slate-500">
              Experiment freely with Python code. No constraints, just pure learning.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <IconButton onClick={copyCode} title="Copy code">
              {copied ? <Check size={16} className="text-emerald-600" /> : <Copy size={16} />}
              <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
            </IconButton>
            <IconButton onClick={downloadCode} title="Download code">
              <Download size={16} />
              <span className="hidden sm:inline">Download</span>
            </IconButton>
            <IconButton onClick={handleReset} title="Reset code">
              <RotateCcw size={16} />
              <span className="hidden sm:inline">Reset</span>
            </IconButton>
            <button
              onClick={handleRun}
              disabled={isBusy}
              className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm shadow-emerald-200"
            >
              {isBusy ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Play size={16} fill="currentColor" />
              )}
              Run Code
            </button>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="flex-1 mx-auto max-w-6xl py-4 sm:px-4 lg:px-4 flex flex-col lg:flex-row gap-6">
        {/* LEFT */}
        <div className="mx-auto flex-1 flex flex-col gap-3 min-w-0">
          {/* Templates */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap mr-2">
              Templates:
            </span>
            {TEMPLATES.map((t) => (
              <button
                key={t.name}
                onClick={() => loadTemplate(t.code)}
                className="whitespace-nowrap rounded-full border border-slate-200 bg-white px-2 py-1.5 text-xs font-medium text-slate-700 hover:border-emerald-300 hover:text-emerald-700 hover:bg-emerald-50 transition-colors"
              >
                {t.name}
              </button>
            ))}
          </div>

          {/* Editor */}
          <div className="rounded-2xl border border-slate-200 bg-white">
            <div className="rounded-xl overflow-hidden bg-[#0d1117]">
              <div className="flex items-center justify-between px-1 py-2 border-b border-slate-700/50">
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-rose-500" />
                  <span className="h-3 w-3 rounded-full bg-amber-500" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500" />
                  <span className="ml-2 text-xs text-slate-300">main.py</span>
                </div>
                <div className="text-xs text-slate-400 flex items-center gap-1">
                  {isPyodideLoading ? (
                    <>
                      <Loader2 size={12} className="animate-spin" /> Loading Engine...
                    </>
                  ) : (
                    <>
                      Python 3.11 <CheckCircle2 size={12} className="text-emerald-500" />
                    </>
                  )}
                </div>
              </div>
              <Editor
                height="420px"
                defaultLanguage="python"
                path="main.py"
                theme="vs-dark"
                value={code}
                onChange={(val) => setCode(val ?? "")}
                onMount={handleEditorMount}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  lineNumbers: "on",
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  padding: { top: 16, bottom: 16 },
                  tabSize: 4,
                  wordWrap: "on",
                  formatOnPaste: true,
                }}
              />
            </div>
          </div>

          {/* Console */}
          <div className="rounded-2xl border border-slate-200 bg-[#1e1e2e] overflow-hidden shadow-sm flex flex-col h-72">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#181825] px-4 py-2.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                <Terminal size={14} />
                Console
              </div>
              {consoleState.status === "done" && (
                <button
                  onClick={handleClear}
                  className="flex items-center gap-1 rounded px-2 py-1 text-[10px] font-semibold text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <Trash2 size={12} /> Clear
                </button>
              )}
            </div>

            <div className="flex-1 p-4 overflow-y-auto font-mono text-sm leading-relaxed">
              {consoleState.status === "idle" && (
                <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-2">
                  <Terminal size={32} className="opacity-20" />
                  <p className="text-xs">Output will appear here</p>
                </div>
              )}

              {consoleState.status === "running" && (
                <div className="flex items-center gap-2 text-slate-400">
                  <Loader2 size={16} className="animate-spin" />
                  Executing code...
                </div>
              )}

              {consoleState.status === "done" && (
                <ConsoleOutput result={consoleState.result} />
              )}
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <aside className="lg:w-80 flex flex-col gap-4 shrink-0">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-sm text-emerald-900">
                <p className="font-semibold mb-1">Pro Tip</p>
                <p className="text-xs leading-relaxed">
                  Your code auto-saves to this browser. Use{" "}
                  <code className="rounded bg-emerald-100 px-1 py-0.5 font-mono text-emerald-800">
                    print()
                  </code>{" "}
                  to inspect variables, and <strong>Download</strong> to keep a copy.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Shortcuts
            </h3>
            <div className="space-y-2 text-xs text-slate-600">
              <ShortcutRow label="Run Code" keys="Ctrl + Enter" />
              <ShortcutRow label="Find" keys="Ctrl + F" />
            </div>
          </div>
        </aside>
      </main>
    </div>
    </section>
  );
}

/* ---------- Sub-components ---------- */

function IconButton({
  onClick,
  title,
  children,
}: {
  onClick: () => void;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
    >
      {children}
    </button>
  );
}

function ShortcutRow({ label, keys }: { label: string; keys: string }) {
  return (
    <div className="flex justify-between items-center">
      <span>{label}</span>
      <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-700">
        {keys}
      </kbd>
    </div>
  );
}

function ConsoleOutput({ result }: { result: RunResult }) {
  const hasStdout = result.stdout.trim().length > 0;
  const hasStderr = result.stderr.trim().length > 0;
  const hasError = Boolean(result.error);

  if (result.timedOut) {
    return (
      <div className="flex items-start gap-2 text-amber-300">
        <Clock size={16} className="shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold">Execution timed out</p>
          <p className="text-xs text-amber-200/80">
            Code ran longer than 5 seconds and was interrupted.
          </p>
          {hasStdout && (
            <pre className="mt-2 whitespace-pre-wrap wrap-break-word text-emerald-300">
              {result.stdout}
            </pre>
          )}
        </div>
      </div>
    );
  }

  if (!hasStdout && !hasStderr && !hasError) {
    return (
      <p className="text-slate-400 text-xs">
        Code executed successfully with no output.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {hasStdout && (
        <pre className="whitespace-pre-wrap wrap-break-word text-emerald-300">
          {result.stdout}
        </pre>
      )}
      {hasStderr && (
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400 mb-1">
            stderr
          </div>
          <pre className="whitespace-pre-wrap wrap-break-word text-amber-300">
            {result.stderr}
          </pre>
        </div>
      )}
      {hasError && (
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-rose-400 mb-1">
            error
          </div>
          <pre className="whitespace-pre-wrap wrap-break-word text-rose-300">
            {result.error}
          </pre>
        </div>
      )}
    </div>
  );
}
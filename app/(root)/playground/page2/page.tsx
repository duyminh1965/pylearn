"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { 
  ArrowLeft, Play, RotateCcw, Trash2, Terminal, 
  Code2, CheckCircle2, Loader2, Download, Copy, Check
} from "lucide-react";
import { Editor } from "@monaco-editor/react";
import { usePyodide } from "@/hooks/use-pyodide";

const TEMPLATES = [
  {
    name: "Hello World",
    code: `print("Hello, World!")\n\nname = "Pythonista"\nprint(f"Welcome to the {name} Playground!")`
  },
  {
    name: "List Comprehension",
    code: `# Generate squares of even numbers\nnumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\neven_squares = [x**2 for x in numbers if x % 2 == 0]\n\nprint(f"Original: {numbers}")\nprint(f"Even squares: {even_squares}")`
  },
  {
    name: "Async/Await",
    code: `import asyncio\n\nasync def fetch_data(delay):\n    print(f"Fetching data, will take {delay} seconds...")\n    await asyncio.sleep(delay)\n    return "Data received!"\n\nasync def main():\n    print("Starting async task...")\n    result = await fetch_data(2)\n    print(result)\n\nawait main()`
  },
  {
    name: "OOP Example",
    code: `class Dog:\n    def __init__(self, name, breed):\n        self.name = name\n        self.breed = breed\n    \n    def bark(self):\n        return f"{self.name} says woof!"\n\nmy_dog = Dog("Rex", "German Shepherd")\nprint(my_dog.bark())`
  }
];

export default function PlaygroundPage() {
  const [code, setCode] = useState(TEMPLATES[0].code);
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  
  const { runCodeOne, isLoading: isPyodideLoading } = usePyodide();

  // Keep a ref to the latest handleRun function to avoid stale closures in the event listener
  const handleRunRef = useRef(() => {});

  const handleRun = async () => {
    if (isPyodideLoading) {
      setOutput("Python engine is still loading. Please wait a moment...");
      return;
    }

    setIsRunning(true);
    setOutput("Running...\n");
    
    try {
      const result = await runCodeOne(code);
      let out = "";
      
      if (result.stdout) out += result.stdout;
      if (result.stderr) out += `\n[Error]\n${result.stderr}`;
      if (result.error && !result.stderr) out += `\n[Error]\n${result.error}`;
      
      if (!out.trim()) {
        out = "Code executed successfully with no output.";
      }
      
      setOutput(out);
    } catch (err: any) {
      setOutput(`[Execution Error]\n${err.message || String(err)}`);
    } finally {
      setIsRunning(false);
    }
  };

  // Update the ref whenever handleRun changes
  useEffect(() => {
    handleRunRef.current = handleRun;
  }, [handleRun]);

  // --- ACTUAL KEYBOARD SHORTCUT IMPLEMENTATION ---
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+Enter or Cmd+Enter (Mac) to run code
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault(); // Prevent default browser behavior
        handleRunRef.current();
      }
      
      // Ctrl+S or Cmd+S to prevent browser save dialog and optionally trigger a custom save
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault();
        downloadCode();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []); // Empty dependency array is safe because we use the ref

  function handleClear() {
    setOutput("");
  }

  function handleReset() {
    if (window.confirm("Are you sure you want to reset the code to the default template?")) {
      setCode(TEMPLATES[0].code);
      setOutput("");
    }
  }

  function loadTemplate(templateCode: string) {
    setCode(templateCode);
    setOutput("");
  }

  function copyCode() {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function downloadCode() {
    const blob = new Blob([code], { type: "text/x-python" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "playground.py";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      
      {/* ================= HEADER ================= */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Link 
                href="/" 
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                title="Back to Home"
              >
                <ArrowLeft size={20} />
              </Link>
              <div>
                <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Terminal className="text-emerald-600" size={24} />
                  Python Playground
                </h1>
                <p className="text-sm text-slate-500">
                  Experiment freely with Python code. No constraints, just pure learning.
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={copyCode}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                title="Copy code (Ctrl+C)"
              >
                {copied ? <Check size={16} className="text-emerald-600" /> : <Copy size={16} />}
                <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
              </button>
              <button
                onClick={downloadCode}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                title="Download code (Ctrl+S)"
              >
                <Download size={16} />
                <span className="hidden sm:inline">Download</span>
              </button>
              <button
                onClick={handleReset}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                title="Reset code"
              >
                <RotateCcw size={16} />
                <span className="hidden sm:inline">Reset</span>
              </button>
              <button
                onClick={handleRun}
                disabled={isRunning || isPyodideLoading}
                className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm shadow-emerald-200"
                title="Run code (Ctrl+Enter)"
              >
                {isRunning || isPyodideLoading ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Play size={16} fill="currentColor" />
                )}
                <span className="hidden sm:inline">Run Code</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div className="flex-1 mx-auto max-w-7xl w-full py-6 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-6">
        
        {/* Left Column: Editor & Templates */}
        <div className="flex-1 flex flex-col gap-4 min-w-0">
          
          {/* Templates Row */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-auto flex-wrap">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap mr-2">
              Quick Templates:
            </span>
            {TEMPLATES.map((t, i) => (
              <button
                key={i}
                onClick={() => loadTemplate(t.code)}
                className="whitespace-nowrap rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-emerald-300 hover:text-emerald-700 hover:bg-emerald-50 transition-colors"
              >
                {t.name}
              </button>
            ))}
          </div>

          {/* Monaco Editor */}
          <div className="flex-1 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm flex flex-col min-h-0">            
            <div className="rounded-xl overflow-hidden bg-[#0d1117]">
              <div className="flex items-center justify-between py-2 border-b border-slate-700/50">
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
                theme="vs-dark"
                value={code}
                onChange={(val) => val !== undefined && setCode(val)}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  lineNumbers: "on",
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  padding: { top: 16, bottom: 16 },
                  tabSize: 4,
                  wordWrap: "on",
                }}
              />
            </div>
          </div>
        </div>

        {/* Right Column: Console & Tips */}
        <div className="lg:w-96 flex flex-col gap-4 min-h-0">
          
          {/* Console Output */}
          <div className="flex-1 rounded-2xl border border-slate-200 bg-[#1e1e2e] overflow-hidden shadow-sm flex flex-col min-h-75 lg:min-h-0">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#181825] px-4 py-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                <Terminal size={14} />
                Console
              </div>
              {output && !isRunning && (
                <button
                  onClick={handleClear}
                  className="flex items-center gap-1 rounded px-2 py-1 text-[10px] font-semibold text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <Trash2 size={12} /> Clear
                </button>
              )}
            </div>
            <div className="flex-1 p-4 overflow-y-auto font-mono text-sm leading-relaxed">
              {isRunning ? (
                <div className="flex items-center gap-2 text-slate-400">
                  <Loader2 size={16} className="animate-spin" />
                  Executing code...
                </div>
              ) : output ? (
                <pre className={`whitespace-pre-wrap wrap-break-word ${
                  output.includes("[Error]") ? "text-rose-300" : "text-emerald-300"
                }`}>
                  {output}
                </pre>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-2">
                  <Terminal size={32} className="opacity-20" />
                  <p className="text-xs">Output will appear here</p>
                  <p className="text-[10px] text-slate-600">Press <kbd className="bg-slate-700 px-1 rounded">Ctrl</kbd> + <kbd className="bg-slate-700 px-1 rounded">Enter</kbd> to run</p>
                </div>
              )}
            </div>
          </div>

          {/* Tips Card */}
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-sm text-emerald-900">
                <p className="font-semibold mb-1">Pro Tip</p>
                <p className="text-xs leading-relaxed">
                  Use <code className="rounded bg-emerald-100 px-1 py-0.5 font-mono text-emerald-800">print()</code> to see your variables. The playground resets on page reload, so use the <strong>Download</strong> button (or <kbd className="bg-emerald-200 px-1 rounded font-mono text-emerald-900">Ctrl+S</kbd>) to save your work!
                </p>
              </div>
            </div>
          </div>

          {/* Keyboard Shortcuts */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Shortcuts</h3>
            <div className="space-y-2 text-xs text-slate-600">
              <div className="flex justify-between items-center">
                <span>Run Code</span>
                <div className="flex gap-1">
                  <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-700 border border-slate-200">Ctrl</kbd>
                  <span>+</span>
                  <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-700 border border-slate-200">Enter</kbd>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span>Download File</span>
                <div className="flex gap-1">
                  <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-700 border border-slate-200">Ctrl</kbd>
                  <span>+</span>
                  <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-700 border border-slate-200">S</kbd>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span>Find in Code</span>
                <div className="flex gap-1">
                  <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-700 border border-slate-200">Ctrl</kbd>
                  <span>+</span>
                  <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-700 border border-slate-200">F</kbd>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
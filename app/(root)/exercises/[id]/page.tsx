"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Editor from "@monaco-editor/react";
import { Play, Loader2 } from "lucide-react";
import { usePyodide } from "@/hooks/use-pyodide";

interface Exercise {
  id: string;
  title: string;
  difficulty: string;
  description: string;
  starterCode: string;
}

interface RunResult {
  status: "success" | "error" | "timeout";
  stdout: string;
  stderr: string;
  output: string;
  exit_code: number | null;
  duration_ms: number;
  message: string;
}

export default function ExerciseWorkspace() {
  const { isLoading, runCodeOne } = usePyodide();

  const { id } = useParams();
  const [exercise, setExercise] = useState<Exercise | null>(null);
  const [code, setCode] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<RunResult | null>(null);

  useEffect(() => {
    fetch(`/api/exercises/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setExercise(data);
        setCode(data.starterCode);
      });
  }, [id]);

  const handleRun = async () => {
    setIsRunning(true);
    setResult(null);
    try {
      const res = await fetch(`/api/exercises/${id}/run`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const res1 = await runCodeOne(code)
      console.log(1, res1) 
      
      const data = await res.json();
      console.log(2, data)
      setResult(data);
    } catch (err) {
      setResult({ status: "error", stdout: "", stderr: "Network error", output: "Failed to reach server.", exit_code: -1, duration_ms: 0, message: "" });
    } finally {
      setIsRunning(false);
    }
  };

  if (!exercise) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col md:flex-row">
      {/* Left Pane: Description */}
      <div className="w-full md:w-1/2 p-6 overflow-y-auto border-r bg-white">
        <h1 className="text-2xl font-bold mb-2">{exercise.title}</h1>
        <span className={`inline-block px-2 py-1 rounded text-xs font-semibold mb-4 
          ${exercise.difficulty === "Easy" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
          {exercise.difficulty}
        </span>
        <div className="prose prose-sm max-w-none whitespace-pre-wrap text-gray-700">
          <pre className="prose prose-sm max-w-none whitespace-pre-wrap text-gray-700">
          {exercise.description}
          </pre>
        </div>
      </div>

      {/* Right Pane: Editor & Console */}
      <div className="w-full md:w-1/2 flex flex-col bg-gray-900 text-gray-100">
        {/* Toolbar */}
        <div className="flex items-center justify-between p-3 border-b border-gray-700 bg-gray-800">
          <span className="text-sm font-medium text-gray-300">main.py</span>
          <button
            onClick={handleRun}
            disabled={isRunning}
            className="flex items-center gap-2 px-4 py-1.5 bg-green-600 hover:bg-green-700 disabled:bg-green-800 disabled:cursor-not-allowed text-white rounded-md text-sm font-semibold transition"
          >
            {isRunning ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
            {isRunning ? "Running..." : "Run Code"}
          </button>
        </div>

        {/* Monaco Editor */}
        <div className="flex-1 min-h-0">
          <Editor
            height="100%"
            defaultLanguage="python"
            theme="vs-dark"
            value={code}
            onChange={(val) => val && setCode(val)}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              lineNumbers: "on",
              scrollBeyondLastLine: false,
            }}
          />
        </div>

        {/* Console Output */}
        <div className="h-1/3 border-t border-gray-700 bg-gray-950 p-4 overflow-y-auto font-mono text-sm">
          <div className="text-gray-400 text-xs uppercase tracking-wider mb-2">Console Output</div>
          {result ? (
            <div className="space-y-2">
              {result.status === "timeout" && (
                <div className="text-red-400 font-semibold">⏱️ {result.message}</div>
              )}
              {result.status === "success" && result.output.includes("✅ All hidden test cases passed!") ? (
                <div className="text-green-400 font-semibold">🎉 {result.output}</div>
              ) : (
                <>
                  {result.stdout && <pre className="text-gray-300 whitespace-pre-wrap">{result.stdout}</pre>}
                  {result.stderr && <pre className="text-red-400 whitespace-pre-wrap">{result.stderr}</pre>}
                  {!result.stdout && !result.stderr && <pre className="text-gray-500">{result.output}</pre>}
                </>
              )}
              <div className="text-gray-500 text-xs mt-2 border-t border-gray-800 pt-2">
                Execution time: {result.duration_ms}ms | Exit code: {result.exit_code}
              </div>
            </div>
          ) : (
            <div className="text-gray-600 italic">Click "Run Code" to see output...</div>
          )}
        </div>
      </div>
    </div>
  );
}
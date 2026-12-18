// lib/runner.ts
import { spawn, exec } from "child_process";
import * as fs from "fs/promises";
import * as os from "os";
import * as path from "path";

const TIMEOUT_SECONDS = Math.max(1, Math.min(parseInt(process.env.RUNNER_TIMEOUT_SECONDS || "3", 10), 10));
const MAX_OUTPUT_BYTES = Math.max(1024, Math.min(parseInt(process.env.RUNNER_MAX_OUTPUT_BYTES || "12000", 10), 50000));
const RUNNER_PYTHON = process.env.RUNNER_PYTHON || "python";

function limited(data: Buffer): string {
  if (!data || data.length === 0) return "";
  const slice = data.slice(0, MAX_OUTPUT_BYTES);
  const decoder = new TextDecoder("utf-8", { fatal: false });
  const text = decoder.decode(slice);
  return text + (data.length > MAX_OUTPUT_BYTES ? "\n… output truncated …" : "");
}

function buildEnv(): NodeJS.ProcessEnv {
  const sysTmp = os.tmpdir();
  return {
    PATH: process.env.PATH || "",
    PYTHONUTF8: "1",             // <-- ADD THIS: Forces UTF-8 mode globally in Python
    PYTHONIOENCODING: "utf-8",
    PYTHONUNBUFFERED: "1",
    PYTHONDONTWRITEBYTECODE: "1",
    PYTHONNOUSERSITE: "1",
    HOME: sysTmp,
    TMPDIR: sysTmp,
    TEMP: sysTmp,
    TMP: sysTmp,
  };
}

  
function killTree(pid: number): void {
  if (process.platform === "win32") {
    exec(`taskkill /F /T /PID ${pid}`, { windowsHide: true }, () => {});
  } else {
    try { process.kill(-pid, "SIGKILL"); } 
    catch { try { process.kill(pid, "SIGKILL"); } catch {} }
  }
}

export type RunResult = {
  status: "success" | "error" | "timeout";
  stdout: string;
  stderr: string;
  output: string;
  exit_code: number | null;
  duration_ms: number;
};

export async function executePythonCode(code: string): Promise<RunResult> {
  const started = performance.now();
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "pyacademy-"));
  const source = path.join(tmpDir, "main.py");
  const scratch = path.join(tmpDir, "scratch");

  try {
    await fs.mkdir(scratch, { recursive: true });
    await fs.writeFile(source, code, "utf8");

    const proc = spawn(RUNNER_PYTHON, ["-I", "-B", source], {
      cwd: scratch,
      env: buildEnv(),
      stdio: ["ignore", "pipe", "pipe"],
      detached: true,
      windowsHide: true,
    });

    let timedOut = false;
    let exitCode: number | null = null;
    const stdoutChunks: Buffer[] = [];
    const stderrChunks: Buffer[] = [];

    proc.stdout?.on("data", (chunk) => stdoutChunks.push(chunk));
    proc.stderr?.on("data", (chunk) => stderrChunks.push(chunk));

    const timer = setTimeout(() => {
      timedOut = true;
      if (proc.pid) killTree(proc.pid);
    }, TIMEOUT_SECONDS * 1000);

    try {
      exitCode = await new Promise<number>((resolve) => {
        proc.on("exit", (code) => resolve(code ?? -1));
        proc.on("error", () => resolve(-1));
      });
    } finally {
      clearTimeout(timer);
    }

    if (timedOut) await new Promise((r) => setTimeout(r, 500));

    const stdout = limited(Buffer.concat(stdoutChunks.length ? stdoutChunks : [Buffer.alloc(0)]));
    const stderr = limited(Buffer.concat(stderrChunks.length ? stderrChunks : [Buffer.alloc(0)]));
    const duration = Math.floor(performance.now() - started);

    if (timedOut) {
      const combined = (stdout + (stdout && stderr ? "\n" : "") + stderr).trim();
      return { status: "timeout", stdout, stderr, output: combined || "Execution timed out.", exit_code: exitCode, duration_ms: duration };
    }

    const status = exitCode === 0 ? "success" : "error";
    const combined = (stdout + (stdout && stderr ? "\n" : "") + stderr).trim();
    console.log(20+"status", status )
    let output = combined;
    if (!output) 
      output = status === "success" ? "Program finished with no output." : "Program failed.";
    console.log(20, output )

    return { status, stdout, stderr, output, exit_code: exitCode, duration_ms: duration };
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
  }
}
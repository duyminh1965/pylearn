//import { getCurrentUser } from '@/lib/auth';
import { useState, useEffect, useCallback } from 'react';
//import { challenges } from '@/lib/assessments';
//import { prisma } from '@/lib/prisma';
//import { assessmentSave } from '@/data/assessment';

declare global {
  interface Window {
    loadPyodide: (options: { indexURL: string }) => Promise<any>;
  }
}

interface RunResult {
  status: string;
  stdout: string;
  stderr: string;
  error?: string;
  duration: number;
}

interface RunResult1 {
  stdout: string;
  stderr: string;
  error?: string;
}


export function usePyodide() {
  const [pyodide, setPyodide] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;

    const loadPyodideScript = async () => {
      // Kiểm tra xem đã tải chưa để tránh chèn script lặp lại
      if (window.loadPyodide) {
        const instance = await window.loadPyodide({
          indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.25.0/full/',
        });
        if (isMounted) {
          setPyodide(instance);
          setIsLoading(false);
        }
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/pyodide/v0.25.0/full/pyodide.js';
      script.async = true;
      
      script.onload = async () => {
        if (window.loadPyodide && isMounted) {
          const instance = await window.loadPyodide({
            indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.25.0/full/',
          });
          setPyodide(instance);
          setIsLoading(false);
        }
      };

      document.body.appendChild(script);
    };

    loadPyodideScript();

    return () => {
      isMounted = false;
    };
  }, []);

  const runCode = useCallback(async (code: string): Promise<RunResult1> => {
    if (!pyodide) {
      return { stdout: '', stderr: '', error: 'Python runtime not loaded yet.' };
    }

    try {
      // 1. Thiết lập môi trường: Chuyển hướng stdout và stderr vào bộ nhớ (StringIO)
      await pyodide.runPythonAsync(`
import sys
import io

# Ghi đè stdout và stderr để bắt output
sys.stdout = io.StringIO()
sys.stderr = io.StringIO()
      `);

      // 2. Chạy code của người dùng
      await pyodide.runPythonAsync(code);

      // 3. Lấy kết quả từ StringIO (nếu code chạy thành công)
      const stdout = pyodide.runPython('sys.stdout.getvalue()') || '';
      const stderr = pyodide.runPython('sys.stderr.getvalue()') || '';

      return { stdout, stderr };

    } catch (err: any) {
      // 4. XỬ LÝ LỖI: Nếu code Python bị lỗi, pyodide sẽ ném JS Error.
      // Chúng ta bắt nó và chuyển thành stderr để hiển thị đẹp mắt.
      const errorMessage = err.message || 'Unknown Python error';
      
      let fallbackStdout = '';
      let fallbackStderr = errorMessage;

      // Cố gắng lấy bất kỳ output nào đã được ghi trước khi chương trình crash
      try {
        fallbackStdout = pyodide.runPython('sys.stdout.getvalue()') || '';
        const pyStderr = pyodide.runPython('sys.stderr.getvalue()');
        if (pyStderr) {
          // Kết hợp traceback gốc của Python với thông báo lỗi JS
          fallbackStderr = pyStderr + '\n' + errorMessage;
        }
      } catch (e) {
        // Bỏ qua nếu không thể lấy được (ví dụ: môi trường sys bị hỏng hoàn toàn)
      }

      return { 
        stdout: fallbackStdout, 
        stderr: fallbackStderr, 
        error: errorMessage 
      };
    }
  }, [pyodide]);

  const runCodeOne = useCallback(async (code: string): Promise<RunResult> => {
    if (!pyodide) {
      return { status: "Error", stdout: '', stderr: '', error: 'Python runtime not loaded yet.' , duration: 0};
    }
    
    const started: number = performance.now();

    try {
      // 1. Thiết lập môi trường: Chuyển hướng stdout và stderr vào bộ nhớ (StringIO)
      await pyodide.runPythonAsync(`
import sys
import io

# Ghi đè stdout và stderr để bắt output
sys.stdout = io.StringIO()
sys.stderr = io.StringIO()
      `);

      // 2. Chạy code của người dùng
      await pyodide.runPythonAsync(code);
        
      // 3. Lấy kết quả từ StringIO (nếu code chạy thành công)
      const stdout = pyodide.runPython('sys.stdout.getvalue()') || '';
      const stderr = pyodide.runPython('sys.stderr.getvalue()') || '';
      const duration = (performance.now() - started)
      //, result: { stdout: "", stderr: "", error: "", timedOut: false }
      return { status: "success", stdout, stderr, error: "", duration };

    } catch (err: any) {
      // 4. XỬ LÝ LỖI: Nếu code Python bị lỗi, pyodide sẽ ném JS Error.
      // Chúng ta bắt nó và chuyển thành stderr để hiển thị đẹp mắt.
      const errorMessage = err.message || 'Unknown Python error';
      
      let fallbackStdout = '';
      let fallbackStderr = errorMessage;

      // Cố gắng lấy bất kỳ output nào đã được ghi trước khi chương trình crash
      try {
        fallbackStdout = pyodide.runPython('sys.stdout.getvalue()') || '';
        const pyStderr = pyodide.runPython('sys.stderr.getvalue()');
        if (pyStderr) {
          // Kết hợp traceback gốc của Python với thông báo lỗi JS
          fallbackStderr = pyStderr + '\n' + errorMessage;
        }
      } catch (e) {
        // Bỏ qua nếu không thể lấy được (ví dụ: môi trường sys bị hỏng hoàn toàn)
      }
      
      return { 
        status: errorMessage,
        stdout: fallbackStdout, 
        stderr: fallbackStderr, 
        error: errorMessage,
        duration: (performance.now() - started)
      };
    }
  }, [pyodide]);

  return { pyodide, isLoading, runCode, runCodeOne };
}



/* export function usePyodide1() {
  const [pyodide, setPyodide] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  
  useEffect(() => {
    let isMounted = true;
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/pyodide/v0.25.0/full/pyodide.js';
    script.async = true;
    script.onload = async () => {
      if (window.loadPyodide && isMounted) {
        const instance = await window.loadPyodide({
          indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.25.0/full/',
        });
        setPyodide(instance);
        setIsLoading(false);
      }
    };
    document.body.appendChild(script);
    return () => {
      isMounted = false;
    };
  }, []);

  const runCode = async (code: string): Promise<{ stdout: string; error?: string }> => {

    if (!pyodide) 
      return { stdout: '', error: 'Python runtime not loaded yet.' };
    try {
      pyodide.runPython(`
import sys
import io
sys.stdout = io.StringIO()
sys.stderr = io.StringIO()
`);

      await pyodide.runPythonAsync(code);
      const stdout = pyodide.runPython('sys.stdout.getvalue()');
      return { stdout };

    } catch (err: any) {

      return { stdout: '', error: err.message };

    }
  };

  const runCodeOne = async (code: string): Promise<{ stdout: string; error?: string }> => {

    if (!pyodide) 
      return { stdout: '', error: 'Python runtime not loaded yet.' };
    try {
      pyodide.runPython(`
import sys
import io
sys.stdout = io.StringIO()
sys.stderr = io.StringIO()
`);

      await pyodide.runPythonAsync(code);
      const stdout = pyodide.runPython('sys.stdout.getvalue()');
      return { stdout };

    } catch (err: any) {

      return { stdout: '', error: err.message };

    }
  };

  const runCodeTwo = async (code: string, tests: string[], challengeId: string, userId: string): Promise<any> => {
    
    if (!pyodide) 
      return { stdout: '', error: 'Python runtime not loaded yet.' };
    try {
      pyodide.runPython(`
import sys
import io
sys.stdout = io.StringIO()
sys.stderr = io.StringIO()
`);

console.log(1212,userId)
        const challenge=challenges.find(x=>x.id===challengeId);

      const harness=`\n\n# --- Academy hidden assessment checks ---\nimport contextlib as _ctx, io as _io\n_academy_ns = {"__name__": "__main__"}\nwith _ctx.redirect_stdout(_io.StringIO()), _ctx.redirect_stderr(_io.StringIO()):\n    exec(compile(${JSON.stringify(code)}, "<learner-submission>", "exec"), _academy_ns, _academy_ns)\n${tests.map((t,i)=>`try:\n    exec(${JSON.stringify(t)}, _academy_ns, _academy_ns)\n    print("__ACADEMY_TEST_${i}:PASS__")\nexcept Exception as exc:\n    print("__ACADEMY_TEST_${i}:FAIL__", type(exc).__name__, str(exc))`).join("\n")}`;

      await pyodide.runPythonAsync(code+harness);
      const stdout = pyodide.runPython('sys.stdout.getvalue()');

      const output=String(stdout||"");
      const checks=tests.map((_,i)=>({name:`Test ${i+1}`,passed:output.includes(`__ACADEMY_TEST_${i}:PASS__`)}));
      const passed=checks.filter(x=>x.passed).length;
      const status="timeout"
      const score=Math.round(passed/checks.length*100);
      const success=true;//passed===checks.length;

      const feedback=success?"All hidden tests passed. Great work!":status==="timeout"?"Your program exceeded the execution time limit.":status==="error"?"Your code raised an error. Review the traceback and try again.":`${passed} of ${checks.length} tests passed. Use a hint and revise your solution.`;
      const topic=challenge?.topic
      const passed1=success
      const passedTests=passed
      const totalTests=checks.length
         
      const attempt = await assessmentSave(userId,challengeId,topic,score,passed1,passedTests,totalTests,code=code.slice(0,12000),feedback);
      console.log(1212, attempt)
      
      const result = {
        ok:true,
        attemptId:attempt,
        passed:success,
        score,
        checks,
        output: output,
        error: "",
        status:status,
        durationMs: 104,
        feedback:""};
      return result;

    } catch (err: any) {

      return { stdout: '', error: err.message };

    }
  };

  return { pyodide, isLoading, runCode, runCodeOne, runCodeTwo };
} */
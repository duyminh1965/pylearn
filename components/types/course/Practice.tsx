import { Editor } from '@monaco-editor/react';
import { Play, Terminal } from 'lucide-react'
import React from 'react'

const Practice = ({ code, setCode, runCode , runMessage}: { code: string; setCode: 
    (code: string ) => void; runCode: () => void; runMessage: string}) => {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-0 md:p-0">
        <div className="mb-3 flex items-center gap-2 text-emerald-700">
            <Terminal size={20}/>
            <span className="text-xs font-bold tracking-widest">HANDS-ON PRACTICE</span>
        </div>
        <h2 className="text-2xl font-bold">Python playground</h2>
        <p className="mt-2 text-slate-500">Edit the code, then run it</p>        
               
        {/* Monaco Editor */}
        <div className="flex-1 min-h-0 rounded-xl p-0 border border-slate-700/60 bg-[#0d1117]">
          <div className="flex items-center gap-1.5 border-b border-slate-700/50 px-0 py-2">
            <span className="h-3 w-3 rounded-full bg-rose-500" />
            <span className="h-3 w-3 rounded-full bg-amber-500" />
            <span className="h-3 w-3 rounded-full bg-emerald-500" />
            <span className="ml-2 text-xs text-slate-300">main.py</span>
          </div>
          
          <Editor
            height="100%"
            defaultLanguage="python"
            theme="vs-dark"
            value={code}
            onChange={(val) => val && setCode(val)}            
            className="min-h-72 w-full rounded-xl font-mono text-sm leading-7 text-emerald-100 outline-none ring-emerald-400 focus:ring-2"
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              lineNumbers: "on",
              scrollBeyondLastLine: false,
            }}
          />
        </div>
        <button onClick={runCode} className="mt-3 flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2 font-bold text-slate-950 hover:bg-emerald-400">
            <Play size={17}/>Run code
        </button>
        <div className="mt-4 rounded-xl bg-slate-950 p-4 text-sm text-slate-100">
            <div className="mb-2 text-xs font-bold uppercase tracking-widest text-emerald-300">Console</div>
            <pre className="whitespace-pre-wrap wrap-break-word">{runMessage}</pre>
        </div>
    </article>
  )
}

export default Practice
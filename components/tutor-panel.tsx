"use client";
import { FormEvent, useEffect, useRef, useState } from "react";
import { Bot, Lightbulb, Send, Sparkles } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };

export default function TutorPanel({ lessonTitle, lessonDescription, code, signedIn }: { lessonTitle: string; lessonDescription: string; code: string; signedIn: boolean }) {
  const [messages, setMessages] = useState<Message[]>([{ role: "assistant", content: "Hi! I'm your Python tutor. Ask me to explain a concept, give you a hint, or help debug your code. I'll guide you step by step." }]);
  const [input, setInput] = useState(""); 
  const [busy, setBusy] = useState(false); 
  const [error, setError] = useState(""); 
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => { 
    endRef.current?.scrollIntoView({ behavior: "smooth" }); 
  }, [messages, busy]);
  async function send(text: string) {
    const content = text.trim(); 
    if (!content || busy || !signedIn) 
      return;
    const next = [...messages, { role: "user" as const, content }]; 
    setMessages(next); setInput(""); setError(""); 
    setBusy(true);
    try { 
      const response = await fetch("/api/tutor", {
         method: "POST", 
         headers: { "Content-Type": "application/json" }, 
         body: JSON.stringify({ messages: next.slice(-12), lessonTitle, lessonDescription, code }) 
      }); 
      const data = await response.json(); 
      if (!response.ok) 
        throw new Error(data.error || "Tutor request failed."); 
      setMessages(current => [...current, { role: "assistant", content: data.reply }]); 
    }
    catch (e) { 
      setError(e instanceof Error ? e.message : "Unable to contact the tutor."); 
    } 
    finally { 
      setBusy(false); 
    }
  }
  function submit(e: FormEvent) { 
    e.preventDefault(); 
    void send(input); 
  }
  return( 
    <section className="mt-6 overflow-hidden rounded-2xl border border-emerald-200 bg-white shadow-sm">
      <div className="flex items-center gap-3 bg-slate-950 px-5 py-4 text-white">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-300 text-slate-950">
          <Bot size={22}/>
        </div>
        <div className="flex-1">
          <h2 className="font-bold">AI Python Tutor</h2>
          <p className="text-xs text-slate-300">Ask questions · Get hints · Debug with guidance</p>
        </div><Sparkles className="text-emerald-300"/>
      </div>
    <div className="p-4 md:p-5">{
      !signedIn && 
        <div className="mb-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">
          Sign in to use the AI tutor. Conversations are not saved to your account.
        </div>
      }
      <div className="mb-4 flex flex-wrap gap-2">
        {["Explain this lesson simply", "Give me a hint", "What should I improve in my code?"].map(prompt=>
          <button 
            key={prompt} 
            disabled={!signedIn || busy} 
            onClick={()=>void send(prompt)} 
            className="rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:border-emerald-400 hover:bg-emerald-50 disabled:opacity-40"
          >
            <Lightbulb className="mr-1 inline" size={13}/>{prompt}
          </button>)}
      </div>
      <div aria-live="polite" className="mb-3 max-h-105 min-h-36 space-y-3 overflow-y-auto rounded-xl bg-slate-50 p-3">
        {messages.map((m,i)=>
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[90%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 ${m.role === "user" ? "bg-slate-900 text-white" : "border border-slate-200 bg-white text-slate-700"}`}
            >
              {m.content}
            </div>
          </div>
        )}
        {busy && <p className="text-sm text-slate-500">Tutor is thinking…</p>}
        <div ref={endRef}/>
      </div>
      {error && 
        <p role="alert" className="mb-3 text-sm text-rose-600">{error}</p>}
        <form onSubmit={submit} className="flex gap-2">
          <input 
            value={input} 
            onChange={e=>setInput(e.target.value)} 
            disabled={!signedIn || busy} 
            maxLength={2000} 
            placeholder={signedIn ? "Ask your Python question…" : "Sign in to ask a question"} 
            className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500 disabled:bg-slate-100"
          />
            <button 
              disabled={!signedIn || busy || !input.trim()} 
              className="flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-bold text-slate-950 disabled:opacity-40"
            >
              <Send size={16}/>
              <span className="hidden sm:inline">Send</span>
            </button>
        </form>
        <p className="mt-2 text-xs text-slate-400">AI can make mistakes. Verify explanations by running code in the playground.</p>
    </div>
  </section>
  )
}

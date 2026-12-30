"use client";

import { useEffect, useMemo, useState } from "react";
import { BookOpen, BrainCircuit, CheckCircle2, ChevronRight, Clock3, Play, Terminal, Trophy, Menu, X } from "lucide-react";
import { usePyodide } from "@/hooks/use-pyodide";
import { Beginner, Intermediate, Advanced, DsaLessons } from "@/lib/learning";
import { COURSE_CONFIG } from "./types";
import Lesson from "./types/course/Lesson";
import Practice from "./types/course/Practice";

type CourseLevel = keyof typeof COURSE_CONFIG;

// 2. Reusable Component
export default function CoursePage({ level }: { level: CourseLevel }) {
  const config = COURSE_CONFIG[level];
  
  // Dynamically select the lesson data based on the level
  const lessons = level === "beginner" ? Beginner : level === "intermediate" ? Intermediate : level === "advanced" ? Advanced : DsaLessons;

  const [active, setActive] = useState(0);
  const [user, setUser] = useState<{id:string;email:string;name:string|null}|null>(null);
  const [syncMessage, setSyncMessage] = useState("");
  const [tab, setTab] = useState<"lesson" | "practice" | "quiz">("lesson");
  const [done, setDone] = useState<number[]>([]);
  const [answer, setAnswer] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [showOutput, setShowOutput] = useState(false);
  const [code, setCode] = useState(config.defaultCode as string);
  const [runMessage, setRunMessage] = useState("This editor is a scratchpad. Connect an isolated Python runner to execute submitted code.");
  const [isCurriculumOpen, setIsCurriculumOpen] = useState(false);

  const lesson = lessons[active];
  const progress = useMemo(() => Math.round((done.length / lessons.length) * 100), [done, lessons.length]);
  const { isLoading, runCodeOne } = usePyodide();

  // Fetch user and sync progress
  useEffect(() => {
    fetch("/api/auth/me").then(r => r.json()).then(async data => {
      if (data.user) {
        setUser(data.user);
        const response = await fetch(config.apiRoute);
        if (response.ok) {
          const saved = await response.json();
          setDone((saved.completed as string[]).map(slug => Number(slug.replace("lesson-", "")) - 1).filter(n => n >= 0 && n < lessons.length));
          setSyncMessage("Progress synced to your account.");
        }
      }
    }).catch(() => {});
  }, [lessons.length, config.apiRoute]);

  // Save progress
  async function saveProgress(index: number, completed: boolean, quizScore?: number) {
    if (!user) { 
      setSyncMessage("Progress is only saved to the server when you sign in."); 
      return; 
    }
    try {
      const response = await fetch(config.apiRoute, { 
        method: "PUT", 
        headers: { "Content-Type": "application/json" }, 
        body: JSON.stringify({ lessonIndex: index, completed, quizScore }) 
      });
      setSyncMessage(response.ok ? "Progress saved to your account." : "Could not sync progress. Please sign in again.");
    } catch { 
      setSyncMessage("Progress sync unavailable. Your current session still works."); 
    }
  }

  const chooseLesson = (index: number) => { 
    setActive(index); 
    setTab("lesson"); 
    setAnswer(null); 
    setChecked(false); 
    setShowOutput(false);
    setIsCurriculumOpen(false);
  };

  async function runCode() {
    setRunMessage("Connecting to the Python runner…");
    try {      
      const data = await runCodeOne(code);          
      setRunMessage(data.stdout ?? data.error ?? "Runner response received.");
    } catch {
      setRunMessage("Runner unavailable. Start the FastAPI service and configure a secure sandbox provider; arbitrary code is not executed by this website.");
    }
  }

  const CurriculumList = () => (
    <div className="space-y-1">
      {lessons.map((item, i) => (
        <button 
          key={item.title} 
          onClick={() => chooseLesson(i)} 
          className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${
            active === i ? config.bgColor+" ring-1 ring-emerald-100" : "hover:bg-slate-50"
          }`}
        >
          <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${
            done.includes(i) ?  config.bgColor+" "+config.textColor : "bg-slate-100 text-slate-500"
          }`}>
            {done.includes(i) ? <CheckCircle2 size={18} /> : <span className="text-sm font-semibold">{i + 1}</span>}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold">{item.title}</span>
            <span className="block truncate text-xs text-slate-500">{item.subtitle}</span>
          </span>
          <span className="text-xs text-slate-400">{item.minutes}m</span>
        </button>
      ))}
    </div>
  );

  return (
    <section>      
      <div className="overflow-hidden rounded-3xl border border-violet-100 bg-white shadow-sm">
      {/* --- CONSISTENT HERO SECTION --- */}
      <div className={`mx-auto max-w-6xl px-5 py-6 ${config.bgColor +" "+config.textColor} `}>          
        <div className="grid gap-8 md:grid-cols-[1.4fr_.8fr] md:items-center">
          <div>            
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-slate-900">{config.tagline}</p>
            <h1 className="max-w-2xl text-3xl font-bold leading-tight md:text-4xl">{config.title}</h1>
            <p className="mt-4 max-w-xl leading-7 text-slate-700">{config.description}</p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: <BookOpen/>, value: ""+lessons.length, label: "Lessons" },
              { icon: <Clock3/>, value: "2.5h", label: "Learning" },
              { icon: <Trophy/>, value: `${done.length}/${lessons.length}`, label: "Completed" }
            ].map(item => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="mb-4 text-emerald-600">{item.icon}</div>
                <div className="text-xl font-bold">{item.value}</div>
                <div className="mt-1 text-xs text-slate-400">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>      

      {/* --- MAIN LAYOUT --- */}
      <div className="mx-auto max-w-6xl px-1 py-8">
        <div className="mb-4 flex flex-col gap-2">
          {syncMessage && <p aria-live="polite" className="text-sm text-slate-500">{syncMessage}</p>}
          {!user && <p className="text-sm text-slate-500">Guest mode: progress is temporary. Sign in to sync it.</p>}
          
          <button 
            onClick={() => setIsCurriculumOpen(true)}
            className="lg:hidden flex items-center justify-center gap-2 w-full rounded-xl border border-slate-200 bg-white p-3 font-semibold text-slate-700 shadow-sm active:scale-[0.98] transition-transform"
          >
            <Menu size={18} />
            View Course Curriculum
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block h-fit rounded-2xl border border-slate-200 bg-white p-4 sticky top-4">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="font-bold">Course curriculum</h2>
              <span className="text-sm text-slate-500">{progress}%</span>
            </div>
            <div className="mb-5 h-2 overflow-hidden rounded-full bg-slate-100">
              <div className={`h-full rounded-full ${"bg-"+config._Color+"-600"}  transition-all`} style={{width:`${progress}%`}} />
            </div>          
            <CurriculumList />
          </aside>

          {/* Main Content Area */}
          <section className="min-w-0">
            <div className="mb-4 flex gap-2 rounded-xl border border-slate-200 bg-white p-2">
              {([
                { id: "lesson" as const, label: "Lesson", icon: <BookOpen size={17}/> },
                { id: "practice" as const, label: "Playground", icon: <Terminal size={17}/> },
                { id: "quiz" as const, label: "Quiz", icon: <BrainCircuit size={17}/> }
              ]).map(item => (
                <button 
                  key={item.id} 
                  onClick={() => setTab(item.id)} 
                  className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-2 py-3 text-sm font-semibold ${
                    tab === item.id ? config.bgColor +" " + config.textColor : "text-slate-500 hover:bg-slate-50"
                  }`}
                >
                  {item.icon}<span className="hidden sm:inline">{item.label}</span>
                </button>
              ))}
            </div>

            {/* --- LESSON TAB --- */}
            {tab === "lesson" && ( <>
                <Lesson lesson={lesson} active={active} lessonsLength={lessons.length}
                levelLabel={config.levelLabel} showOutput={showOutput} setShowOutput={setShowOutput}
                chooseLesson={chooseLesson} setTab={setTab} setAnswer={setAnswer} setChecked={setChecked}
                bgColor={config.bgColor} textColor={config.textColor}
              />
            </>)}

            {/* --- PRACTICE TAB --- */}
            {tab === "practice" && (                              
              <Practice code={code } setCode={setCode} runCode={runCode}  runMessage={runMessage} />              
            )}

            {/* --- QUIZ TAB --- */}
            {tab === "quiz" && (
              <article className="rounded-2xl border border-slate-200 bg-white p-5 md:p-8">
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">KNOWLEDGE CHECK</span>
                <h2 className="mt-5 text-2xl font-bold">{lesson.title}</h2>
                <p className="mt-4 text-lg font-semibold">{lesson.question}</p>
                <div className="mt-5 space-y-3">
                  {lesson.options.map((option, i) => (
                    <button 
                      key={option} 
                      onClick={() => { setAnswer(i); setChecked(false); }} 
                      className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left ${
                        answer === i ? "border-emerald-500 bg-emerald-50" : "border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-slate-100 text-sm font-bold">{String.fromCharCode(65 + i)}</span>
                      {option}
                    </button>
                  ))}
                </div>
                {checked && (
                  <div className={`mt-5 rounded-xl p-4 ${answer === lesson.correct ? "bg-emerald-50 text-emerald-900" : "bg-amber-50 text-amber-900"}`}>
                    <div className="font-bold">{answer === lesson.correct ? "Correct — well done!" : "Not quite. Review the explanation and try again."}</div>
                    <p className="mt-1 text-sm">{lesson.explanation}</p>
                    {answer === lesson.correct && (
                      <button 
                        onClick={() => {
                          setDone(prev => prev.includes(active) ? prev : [...prev, active]);
                          void saveProgress(active, true, 100);
                          if (active < lessons.length - 1) chooseLesson(active + 1);
                          else setTab("lesson");
                        }} 
                        className="mt-3 flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 font-bold text-white"
                      >
                        {active === lessons.length - 1 ? "Review course" : "Continue to next lesson"}
                        <ChevronRight size={16}/>
                      </button>
                    )}
                  </div>
                )}
                {!checked && (
                  <button disabled={answer === null} onClick={() => setChecked(true)} className="mt-6 rounded-xl bg-slate-900 px-5 py-3 font-bold text-white disabled:opacity-40">Check answer</button>
                )}
              </article>
            )}
          </section>
        </div>      
      </div>

      {/* --- MOBILE CURRICULUM DRAWER --- */}
      {isCurriculumOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity" onClick={() => setIsCurriculumOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-full max-w-75 bg-white shadow-2xl transition-transform duration-300 ease-in-out flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-100 p-4">
              <h2 className="font-bold text-lg">Curriculum</h2>
              <button onClick={() => setIsCurriculumOpen(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="p-4 border-b border-slate-100">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-slate-500">Progress</span>
                <span className="text-sm font-bold text-emerald-600">{progress}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-emerald-500 transition-all" style={{width:`${progress}%`}} />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <CurriculumList />
            </div>
          </div>
        </div>
      )}
      </div>
    </section>
  );
}

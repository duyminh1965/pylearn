import { ChevronRight, Play } from 'lucide-react';

// --- Types ---
interface LessonData {
  title: string;
  subtitle: string;
  minutes: number;
  description: string;
  code: string;
  output: string;
  concept: string;
  question?: string;
  options?: string[];
  correct?: number;
  explanation?: string;
}

const Lesson = ({
  lesson,
  active,
  lessonsLength,
  levelLabel,
  showOutput,
  setShowOutput,
  chooseLesson,
  setTab,
  setAnswer,
  setChecked,
  bgColor,
  textColor
}: {
  lesson: LessonData;
  active: number;
  lessonsLength: number;
  levelLabel: string;
  showOutput: boolean;
  setShowOutput: (show: boolean) => void;
  chooseLesson: (index: number) => void;
  setTab: (tab: "lesson" | "practice" | "quiz") => void;
  setAnswer: (answer: number | null) => void;
  setChecked: (checked: boolean) => void;
  bgColor: string;
  textColor: string;
}) => {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 md:p-8">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className={`rounded-full ${bgColor} px-3 py-1 text-xs font-bold ${textColor} `}>
          LESSON {active + 1} OF {lessonsLength}
        </span>
        <span className="text-sm text-slate-500">{lesson.minutes} min · {levelLabel}</span>
      </div>
      <h2 className="text-3xl font-bold">{lesson.title}</h2>
      <p className="mt-2 text-slate-500">{lesson.subtitle}</p>
      <pre className="whitespace-pre-wrap wrap-break-word text-sm text-slate-500 mt-4">{lesson.description}</pre>
      
      <div className="mt-6 overflow-hidden rounded-xl bg-[#101827] text-slate-100">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <span className="text-sm text-slate-300">example.py</span>
          <span className="text-xs text-emerald-300">Python 3</span>
        </div>
        <pre className="overflow-x-auto p-5 text-sm leading-7">
          <code>{lesson.code.replaceAll("\\n", "\n")}</code>
        </pre>
        <div className="px-4 pb-4">
          <button 
            onClick={() => setShowOutput(!showOutput)} 
            className="flex items-center gap-2 rounded-lg bg-emerald-300 px-4 py-2 text-sm font-bold text-slate-900 hover:bg-emerald-400 transition-colors"
          >
            <Play size={16}/>
            {showOutput ? "Hide sample output" : "Show sample output"}
          </button>
        </div>
        {showOutput && (
          <div className="border-t border-white/10 bg-black/20 p-4">
            <div className="mb-2 text-xs font-bold uppercase tracking-wider text-emerald-300">Illustrative output</div>
            <pre className="whitespace-pre-wrap text-sm">{lesson.output.replaceAll("\\n", "\n")}</pre>
          </div>
        )}
      </div>
      
      <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-4">
        <div className="mb-1 font-bold text-blue-900">💡 Key concept</div>
        <p className="text-sm leading-6 text-blue-900">{lesson.concept}</p>
      </div>
      
      <div className="mt-6 flex flex-wrap gap-3">
        <button 
          disabled={active === 0} 
          onClick={() => chooseLesson(active - 1)} 
          className="rounded-xl border border-slate-200 px-4 py-3 font-semibold disabled:cursor-not-allowed disabled:opacity-40 hover:bg-slate-50 transition-colors"
        >
          Previous
        </button>
        <button 
          onClick={() => { setTab("quiz"); setAnswer(null); setChecked(false); }} 
          className="flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-700 transition-colors"
        >
          Take lesson quiz <ChevronRight size={17}/>
        </button>
        {active < lessonsLength - 1 && (
          <button 
            onClick={() => chooseLesson(active + 1)} 
            className="rounded-xl px-4 py-3 font-semibold text-slate-500 hover:bg-slate-100 transition-colors"
          >
            Skip
          </button>
        )}
      </div>
    </article>
  );
}
export default Lesson
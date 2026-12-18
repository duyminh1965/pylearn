"use client";
import { useEffect, useState } from "react";
import { Brain, Target, TrendingUp, RefreshCw } from "lucide-react";
type Plan = { 
  profile: { 
    weeklyGoalMinutes: number; 
    preferredPace: string 
  }; 
  completedLessons: number; 
  totalLessons: number; 
  mastery: { 
    key: string; 
    title: string; 
    description: string; 
    attempts: number; 
    score: number; 
    level: string 
  }[]; 
  recommendation: { 
    topic: string; 
    title: string; 
    reason: string; 
    description: string 
  } | null 
};
const levelLabel: Record<string,string> = { 
  "not-started": "Not started", 
  "needs-practice": "Needs practice", 
  developing: "Developing", 
  strong: "Strong" 
};
export default function AdaptiveDashboard() {
  const [plan,setPlan] = useState<Plan|null>(null); 
  const [goal,setGoal] = useState(120); 
  const [pace,setPace] = useState("steady"); 
  const [topic,setTopic] = useState("variables"); 
  const [score,setScore] = useState(80); 
  const [busy,setBusy] = useState(false); 
  const [message,setMessage] = useState("");

  const signedIn = true;
  
  async function load() { 
    if (!signedIn) 
      return; 
    setBusy(true); 
    try { 
      const r=await fetch("/api/adaptive",{cache:"no-store"}); 
      const d=await r.json(); 
      if(!r.ok) 
        throw new Error(d.error||"Could not load plan."); 
      setPlan(d); 
      setGoal(d.profile.weeklyGoalMinutes); 
      setPace(d.profile.preferredPace); 
      if(d.recommendation) 
        setTopic(d.recommendation.topic); 
    } 
    catch(e) { 
      setMessage(e instanceof Error?e.message:"Could not load your plan."); 
    } 
    finally {
      setBusy(false);
    } 
  }

  useEffect(()=>{ 
    void load(); 
  },[signedIn]);

  async function savePreferences(){ 
    setBusy(true); 
    setMessage("");

    try { 
      const r=await fetch("/api/adaptive",{
        method:"PUT",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({weeklyGoalMinutes:goal,preferredPace:pace})
      }); 
      const d=await r.json(); 
      if(!r.ok) 
        throw new Error(d.error||"Save failed."); 
      setMessage("Learning preferences saved."); 
      await load(); 
    } catch(e){
      setMessage(e instanceof Error?e.message:"Save failed.");
    } 
    finally{
      setBusy(false);
    } 
  }
  async function recordPractice(){ 
    setBusy(true); 
    setMessage(""); 
    try { 
      const r=await fetch("/api/adaptive/attempt",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({topic,score})
      }); 
      const d=await r.json(); 
      if(!r.ok) 
        throw new Error(d.error||"Could not save result."); 
      setMessage(`Practice result saved: ${score}%. ${score>=70?"Great work!":"This topic will be prioritized for review."}`); 
      await load(); 
    } 
    catch(e){
      setMessage(e instanceof Error?e.message:"Could not save result.");
    } 
    finally{
      setBusy(false);
    } 
  }

  if(!signedIn) 
    return (
      <section className="mx-auto max-w-6xl px-5 pb-8">
        <div className="rounded-2xl border bg-white p-5 text-sm text-slate-600">
          Sign in to unlock your adaptive learning plan and skill analytics.
        </div>
      </section>
    )
  return (
    <section className="mx-auto max-w-6xl px-5 pb-8">
      <div className="rounded-3xl border border-indigo-100 bg-linear-to-br from-indigo-50 to-white p-5 shadow-sm md:p-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-indigo-700"><Brain size={17}/> Adaptive learning</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">Your personal learning plan</h2>
            <p className="mt-1 text-sm text-slate-600">Practice data helps prioritize the skills that need attention.</p>
          </div>
          <button onClick={()=>void load()} disabled={busy} className="flex items-center gap-2 rounded-xl border bg-white px-3 py-2 text-sm font-semibold text-slate-700 disabled:opacity-50">
            <RefreshCw size={15}/> Refresh
          </button>
      </div>
      {busy&&!plan?<p className="py-8 text-sm text-slate-500">Building your learning plan…</p>:<><div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-white p-4">
          <Target className="mb-2 text-indigo-600"/>
          <p className="text-2xl font-bold">{plan?.completedLessons??0}/{plan?.totalLessons??8}</p>
          <p className="text-xs text-slate-500">Lessons completed</p>
        </div>
        <div className="rounded-2xl bg-white p-4">
          <TrendingUp className="mb-2 text-indigo-600"/>
          <p className="text-2xl font-bold">{plan?.mastery.filter(x=>x.level==="strong").length??0}/{plan?.mastery.length??6}</p>
          <p className="text-xs text-slate-500">Strong skills</p>
        </div>
        <div className="rounded-2xl bg-white p-4">
          <Target className="mb-2 text-indigo-600"/>
          <p className="text-2xl font-bold">{goal} min</p>
          <p className="text-xs text-slate-500">Weekly learning goal</p>
        </div>
      </div>
      {plan?.recommendation&&
        <div className="my-5 rounded-2xl border border-indigo-200 bg-white p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-indigo-700">Recommended next</p>
          <h3 className="mt-1 text-lg font-bold">{plan.recommendation.title}</h3>
          <p className="mt-1 text-sm text-slate-600">{plan.recommendation.reason} {plan.recommendation.description}</p>
        </div>
        }
      <h3 className="mb-3 font-bold text-slate-900">Skill mastery</h3>
      <div className="grid gap-2 sm:grid-cols-2">
        {plan?.mastery.map(item=>
          <div key={item.key} className="rounded-xl bg-white p-3">
            <div className="flex justify-between gap-2">
              <span className="text-sm font-semibold">{item.title}</span>
              <span className="text-xs text-slate-500">{levelLabel[item.level]}</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-indigo-500" style={{width:`${item.score}%`}}/>
            </div>
            <p className="mt-1 text-xs text-slate-500">{item.attempts?`${item.score}% average · ${item.attempts} recent attempts`:"No practice attempts recorded yet"}</p>
          </div>
        )}
      </div>
      <div className="mt-5 grid gap-4 rounded-2xl bg-slate-900 p-4 text-white md:grid-cols-2">
        <div>
          <h3 className="font-bold">Learning preferences</h3>
          <label className="mt-3 block text-xs text-slate-300">Weekly goal (minutes)</label>
          <input 
          type="number" min={30} max={1200} step={30} value={goal} onChange={e=>setGoal(Number(e.target.value))} className="mt-1 w-full rounded-lg bg-white px-3 py-2 text-slate-900"/>
          <label className="mt-3 block text-xs text-slate-300">Learning pace</label>
          <select value={pace} onChange={e=>setPace(e.target.value)} className="mt-1 w-full rounded-lg bg-white px-3 py-2 text-slate-900">
            <option value="gentle">Gentle</option>
            <option value="steady">Steady</option>
            <option value="intensive">Intensive</option>
          </select>
          <button 
            onClick={()=>void savePreferences()} 
            disabled={busy} 
            className="mt-3 rounded-lg bg-indigo-300 px-4 py-2 text-sm font-bold text-slate-950 disabled:opacity-50"
          >
            Save preferences
          </button>
        </div>
        <div>
          <h3 className="font-bold">Record a practice result</h3>
          <p className="mt-1 text-xs text-slate-300">Use this after completing an exercise. This is a learner-reported score, not automatic code grading.</p>
          <label className="mt-3 block text-xs text-slate-300">Topic</label>
          <select value={topic} onChange={e=>setTopic(e.target.value)} className="mt-1 w-full rounded-lg bg-white px-3 py-2 text-slate-900">
            {plan?.mastery.map(x=>
              <option key={x.key} value={x.key}>{x.title}</option>
            )}
          </select>
          <label className="mt-3 block text-xs text-slate-300">Your score: {score}%</label>
          <input type="range" min="0" max="100" step="5" value={score} onChange={e=>setScore(Number(e.target.value))} className="mt-2 w-full"/>
          <button onClick={()=>void recordPractice()} disabled={busy} className="mt-3 rounded-lg bg-emerald-300 px-4 py-2 text-sm font-bold text-slate-950 disabled:opacity-50">
            Save practice result
          </button>
        </div>
      </div>
    </>}{message&&<p aria-live="polite" className="mt-3 text-sm text-slate-600">{message}</p>}
  </div>
  </section>
)}

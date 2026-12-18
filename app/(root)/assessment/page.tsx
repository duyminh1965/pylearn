"use client";
import { useEffect, useState, useMemo } from "react";
import { Code2, Lightbulb, Play, Trophy, FolderKanban, CheckCircle2, Clock3, Search, ChevronDown } from "lucide-react";
import { Editor } from "@monaco-editor/react";
import { usePyodide } from "@/hooks/use-pyodide";

type Challenge = {
    id: string;
    title: string;
    topic: string;
    difficulty: string;
    prompt: string;
    starter: string;
    hints: string[];
    tests: string[];
};

type Project = {
    id: string;
    title: string;
    level: string;
    brief: string;
    requirements: string[];
    starter: string;
    tests: string[];
};

type Result = {
    passed: boolean;
    score: number;
    passedTests: number;
    totalTests: number;
    feedback: string;
    output?: string;
    error?: string | null;
    durationMs?: number;
};

export default function AssessmentWorkshop() {
    const [user, setUser] = useState<{ id: string; email: string; name: string | null } | null>(null);
    const [challenges, setChallenges] = useState<Challenge[]>([]);
    const [tests, setTests] = useState<string[]>([]);
    const [projects, setProjects] = useState<Project[]>([]);
    const [challengeId, setChallengeId] = useState("");
    const [projectId, setProjectId] = useState("");
    const [testsProj, setTestsProj] = useState<string[]>([]);
    const [code, setCode] = useState("");
    const [projectCode, setProjectCode] = useState("");
    const [hint, setHint] = useState(0);
    const [projectHint, setProjectHint] = useState(0);
    const [busy, setBusy] = useState(false);
    const [mode, setMode] = useState<"challenge" | "project">("challenge");
    const [result, setResult] = useState<Result | null>(null);
    const [history, setHistory] = useState<any[]>([]);
    const [message, setMessage] = useState("");
    const [histSubmissions, setHistSubmissions] = useState<any[]>([]);

    // --- Filter States for Challenges ---
    const [searchQuery, setSearchQuery] = useState("");
    const [filterDifficulty, setFilterDifficulty] = useState<string>("All");
    const [filterTopic, setFilterTopic] = useState<string>("All");
    const [challengeVisibleCount, setChallengeVisibleCount] = useState(20);

    // --- Filter States for Projects ---
    const [projectSearchQuery, setProjectSearchQuery] = useState("");
    const [projectFilterLevel, setProjectFilterLevel] = useState<string>("All");
    const [projectVisibleCount, setProjectVisibleCount] = useState(20);

    const { isLoading, runCodeOne } = usePyodide();

    useEffect(() => {
        fetch("/api/auth/me").then(r => r.json()).then(async data => {
            if (data.user) {
                setUser(data.user);
            }
        }).catch(() => { });
    }, []);

    const signedIn = Boolean(user);

    async function load() {
        try {
            const r = await fetch("/api/assessment", { cache: "no-store" });
            const d = await r.json();
            if (!r.ok) throw new Error(d.error || "Could not load workshop");
            setChallenges(d.challenges);
            setProjects(d.projects);
            setHistory(d.attempts || []);
            setHistSubmissions(d.submissions || [])

            if (d.challenges?.length) {
                setChallengeId(d.challenges[0].id);
                setCode(d.challenges[0].starter);
                setTests(d.challenges[0].tests);
            }
            if (d.projects?.length) {
                setProjectId(d.projects[0].id);
                setProjectCode(d.projects[0].starter);
                setTestsProj(d.projects[0].tests);
            }
        } catch (e) {
            setMessage(e instanceof Error ? e.message : "Could not load assessments");
        }
    }

    useEffect(() => {
        if (signedIn) void load();
    }, [signedIn]);

    useEffect(() => {
        setChallengeVisibleCount(20);
    }, [searchQuery, filterDifficulty, filterTopic]);

    useEffect(() => {
        setProjectVisibleCount(20);
    }, [projectSearchQuery, projectFilterLevel]);

    const challenge = challenges.find(x => x.id === challengeId);
    const project = projects.find(x => x.id === projectId);

    const topics = useMemo(() => ["All", ...Array.from(new Set(challenges.map(c => c.topic)))], [challenges]);
    const difficulties = ["All", "Easy", "Medium", "Hard"];
    const projectLevels = useMemo(() => ["All", ...Array.from(new Set(projects.map(p => p.level)))], [projects]);

    const filteredChallenges = useMemo(() => {
        return challenges.filter(c => {
            const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.topic.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesDifficulty = filterDifficulty === "All" || c.difficulty === filterDifficulty;
            const matchesTopic = filterTopic === "All" || c.topic === filterTopic;
            return matchesSearch && matchesDifficulty && matchesTopic;
        });
    }, [challenges, searchQuery, filterDifficulty, filterTopic]);

    const filteredProjects = useMemo(() => {
        return projects.filter(p => {
            const matchesSearch = p.title.toLowerCase().includes(projectSearchQuery.toLowerCase()) || p.brief.toLowerCase().includes(projectSearchQuery.toLowerCase());
            const matchesLevel = projectFilterLevel === "All" || p.level === projectFilterLevel;
            return matchesSearch && matchesLevel;
        });
    }, [projects, projectSearchQuery, projectFilterLevel]);

    const visibleChallenges = filteredChallenges.slice(0, challengeVisibleCount);
    const visibleProjects = filteredProjects.slice(0, projectVisibleCount);

    function chooseChallenge(id: string) {
        setChallengeId(id);
        const item = challenges.find(x => x.id === id);
        setCode(item?.starter || "");
        setHint(0);
        setResult(null);
    }

    function chooseProject(id: string) {
        setProjectId(id);
        const item = projects.find(x => x.id === id);
        setProjectCode(item?.starter || "");
        setTestsProj(item?.tests || []);
        setProjectHint(0);
        setResult(null);
    }

    function addAttemptToHistory(id: string, type: "challenge" | "project", score: number, passed: boolean) {
        setHistory(prev => [{
            challengeId: type === "challenge" ? id : undefined,
            projectId: type === "project" ? id : undefined,
            score,
            passed,
            createdAt: new Date().toISOString()
        }, ...prev].slice(0, 20));
    }

    async function submit() {
        setBusy(true);
        setResult(null);
        setMessage("");
        try {
            const harness = `\n\n# --- Academy hidden assessment checks ---\nimport contextlib as _ctx, io as _io\n_academy_ns = {"__name__": "__main__"}\nwith _ctx.redirect_stdout(_io.StringIO()), _ctx.redirect_stderr(_io.StringIO()):\n    exec(compile(${JSON.stringify(code)}, "<learner-submission>", "exec"), _academy_ns, _academy_ns)\n${tests.map((t, i) => `try:\n    exec(${JSON.stringify(t)}, _academy_ns, _academy_ns)\n    print("__ACADEMY_TEST_${i}:PASS__")\nexcept Exception as exc:\n    print("__ACADEMY_TEST_${i}:FAIL__", type(exc).__name__, str(exc))`).join("\n")}`;
            
            const data = await runCodeOne(code + harness);
            const output = String(data.stdout || "");
            
            const checks = tests.map((_, i) => ({
                name: `Test ${i + 1}`,
                passed: output.includes(`__ACADEMY_TEST_${i}:PASS__`)
            }));
            
            const passed = checks.filter(x => x.passed).length;
            const score = Math.round((passed / checks.length) * 100);
            const success = passed === checks.length;
            const status = data.status;
            
            let feedback = success 
                ? "All hidden tests passed. Great work!" 
                : data.status === "timeout" 
                    ? "Your program exceeded the execution time limit." 
                    : data.status === "error" 
                        ? "Your code raised an error. Review the traceback and try again." 
                        : `${passed} of ${checks.length} tests passed. Use a hint and revise your solution.`;
            
            const kq = {
                attemptId: "attempt.id",
                checks,
                duration_ms: data.duration,
                error: data.error,
                feedback: feedback,
                ok: true,
                output,
                passed: success,
                score,
                status,
                challengeId,
                code
            };

            const r = await fetch("/api/assessment/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(kq)
            });

            const d = await r.json();
            setResult(d);
            addAttemptToHistory(challengeId, "challenge", d.score, d.passed);
        } catch (e) {
            setMessage(e instanceof Error ? e.message : "Submission failed");
        } finally {
            setBusy(false);
        }
    }

    async function submitProj() {
        setBusy(true);
        setResult(null);
        setMessage("");
        try {
            const harness=`\n\n# --- Academy project acceptance checks ---\nimport contextlib as _ctx, io as _io\n_academy_ns = {"__name__": "__main__"}\nwith _ctx.redirect_stdout(_io.StringIO()), _ctx.redirect_stderr(_io.StringIO()):\n    exec(compile(${JSON.stringify(projectCode)}, "<learner-submission>", "exec"), _academy_ns, _academy_ns)\n${testsProj.map((t,i)=>`try:\n    exec(${JSON.stringify(t)}, _academy_ns, _academy_ns)\n    print("__ACADEMY_PROJECT_${i}:PASS__")\nexcept Exception as exc:\n    print("__ACADEMY_PROJECT_${i}:FAIL__", type(exc).__name__, str(exc))`).join("\n")}`;
            
            const data = await runCodeOne(projectCode + harness);
            const output = String(data.stdout || "");
            
            const checks = testsProj.map((_, i) => ({
                name: `Test ${i + 1}`,
                passed: output.includes(`__ACADEMY_PROJECT_${i}:PASS__`)
            }));
            
            const passed = checks.filter(x => x.passed).length;
            const score = Math.round((passed / checks.length) * 100);
            const success = passed === checks.length;
            const status = data.status;
                      
            let feedback = success 
                ? "Project acceptance checks passed!" 
                : data.status === "timeout" 
                    ? "Your program exceeded the execution time limit." 
                    : data.status === "error" 
                        ? "Your code raised an error. Review the traceback and try again." 
                        : `${passed} of ${testsProj.length} checks passed. Keep iterating.`;
            
            const kq = {
                ok:true,
                submissionId:"submission.id",
                passed: success,
                score,
                passedTests:passed,
                totalTests:testsProj.length,
                checks,
                duration_ms: data.duration,
                error: data.error,
                feedback: feedback,                
                output,
                status, 
                projectId,               
                code: projectCode
            };

            const r = await fetch("/api/projects/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(kq)
            });

            const d = await r.json();
            setResult(d);            
            setHistSubmissions(prev => [{            
            projectId: projectId ,
            score: d.score,
            passed: d.passed,
            createdAt: new Date().toISOString()
        }, ...prev].slice(0, 20));
            
        } catch (e) {
            setMessage(e instanceof Error ? e.message : "Submission failed");
        } finally {
            setBusy(false);
        }
    }

    return (
        <section  className="mx-auto max-w-5xl px-1 pb-10">
            <div className="overflow-hidden rounded-3xl border border-violet-100 bg-white shadow-sm">
                <div className="bg-linear-to-r from-violet-950 to-indigo-900 p-6 text-white md:p-8">
                    <div className="flex items-center gap-2 text-violet-200">
                        <Trophy size={18} />
                        <span className="text-xs font-bold uppercase tracking-widest">Assessment & project studio</span>
                    </div>
                    <h2 className="mt-2 text-2xl font-bold md:text-3xl">Prove what you can build</h2>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-violet-100">Submit real Python code. Hidden acceptance tests run in the isolated Python runner, and your results are saved to your learning history.</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                        <button onClick={() => { setMode("challenge"); setResult(null); }}
                            className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${mode === "challenge" ? "bg-white text-violet-950" : "bg-white/10 text-white hover:bg-white/20"}`}>
                            <Code2 className="mr-2 inline" size={16} />Coding challenges
                        </button>
                        <button onClick={() => { setMode("project"); setResult(null); }}
                            className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${mode === "project" ? "bg-white text-violet-950" : "bg-white/10 text-white hover:bg-white/20"}`}>
                            <FolderKanban className="mr-2 inline" size={16} />Projects
                        </button>
                    </div>
                </div>

                <div className="grid gap-6 p-5 md:grid-cols-[0.8fr_1.2fr] md:p-7">
                    {mode === "challenge" ? (
                        <>
                            {/* --- LEFT PANEL: FILTERS & LIST --- */}
                            <div className="flex flex-col gap-4 h-full">
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-wide text-slate-500">Find a challenge</label>
                                    
                                    <div className="mt-2 relative">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                        <input
                                            type="text"
                                            placeholder="Search by title or topic..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-sm outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400 transition-all"
                                        />
                                    </div>

                                    <div className="mt-3 flex flex-wrap gap-2">
                                        <select
                                            value={filterDifficulty}
                                            onChange={(e) => setFilterDifficulty(e.target.value)}
                                            className="flex-1 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-violet-400 cursor-pointer"
                                        >
                                            {difficulties.map(d => <option key={d} value={d}>{d === "All" ? "All Difficulties" : d}</option>)}
                                        </select>
                                        <select
                                            value={filterTopic}
                                            onChange={(e) => setFilterTopic(e.target.value)}
                                            className="flex-1 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-violet-400 cursor-pointer"
                                        >
                                            {topics.map(t => <option key={t} value={t}>{t === "All" ? "All Topics" : t}</option>)}
                                        </select>
                                    </div>
                                </div>

                                <div className="flex flex-col flex-1 min-h-0">
                                    <div className="flex-1 overflow-y-auto space-y-2 pr-1 max-h-[50vh]">
                                        {visibleChallenges.length === 0 ? (
                                            <div className="text-center py-8">
                                                <p className="text-sm text-slate-500">No challenges match your filters.</p>
                                                <button
                                                    onClick={() => { setSearchQuery(""); setFilterDifficulty("All"); setFilterTopic("All"); }}
                                                    className="mt-2 text-xs font-semibold text-violet-600 hover:underline"
                                                >
                                                    Clear all filters
                                                </button>
                                            </div>
                                        ) : (
                                            visibleChallenges.map((x) => {
                                                const displayIndex = filteredChallenges.indexOf(x) + 1;
                                                const isCompleted = history.some(h => h.challengeId === x.id && h.passed);
                                                const isActive = challengeId === x.id;

                                                return (
                                                    <button
                                                        key={x.id}
                                                        onClick={() => {
                                                            setTests(x.tests);
                                                            chooseChallenge(x.id);
                                                        }}
                                                        className={`w-full rounded-xl border p-3 text-left transition-all ${
                                                            isCompleted 
                                                                ? "border-emerald-300 bg-emerald-50" 
                                                                : isActive 
                                                                    ? "border-violet-300 bg-violet-50 ring-1 ring-violet-200" 
                                                                    : "border-slate-200 hover:bg-slate-50 hover:border-slate-300"
                                                        }`}
                                                    >       
                                                        <span className={`block font-semibold text-sm leading-tight mb-1 ${isCompleted ? "text-emerald-700" : "text-slate-900"}`}>
                                                            {isCompleted && <CheckCircle2 size={14} className="inline mr-1.5 -mt-0.5" />}
                                                            {displayIndex}
                                                        </span>
                                                        <div className="flex items-start justify-between gap-2">
                                                            <span className={`block font-semibold text-sm leading-tight ${isCompleted ? "text-emerald-900" : "text-slate-900"}`}>
                                                                {x.title}
                                                            </span>
                                                            <span className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                                                                x.difficulty === "Easy" ? "bg-emerald-100 text-emerald-700" :
                                                                x.difficulty === "Medium" ? "bg-amber-100 text-amber-700" :
                                                                "bg-rose-100 text-rose-700"
                                                            }`}>
                                                                {x.difficulty}
                                                            </span>
                                                        </div>
                                                        <div className="mt-2 flex items-center gap-2">
                                                            <span className={`rounded px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide ${
                                                                isCompleted ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"
                                                            }`}>
                                                                {x.topic}
                                                            </span>
                                                        </div>
                                                    </button>
                                                );
                                            })
                                        )}
                                    </div>
                                    
                                    {visibleChallenges.length < filteredChallenges.length && (
                                        <button
                                            onClick={() => setChallengeVisibleCount(prev => prev + 10)}
                                            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-violet-700 transition-colors"
                                        >
                                            Load More <ChevronDown size={14} />
                                        </button>
                                    )}
                                </div>

                                {challenge && (
                                    <div className="mt-auto rounded-xl bg-amber-50 p-4 border border-amber-100">
                                        <div className="flex items-center gap-2 font-bold text-amber-900">
                                            <Lightbulb size={16} /> Hint ladder
                                        </div>
                                        <p className="mt-2 text-sm text-amber-900 min-h-12">
                                            {hint === 0 ? "Try it yourself first, or reveal a hint when you need one." : challenge.hints[hint - 1]}
                                        </p>
                                        <button
                                            disabled={hint >= challenge.hints.length}
                                            onClick={() => setHint(x => Math.min(x + 1, challenge.hints.length))}
                                            className="mt-3 w-full rounded-lg border border-amber-300 bg-amber-100 px-3 py-2 text-xs font-bold text-amber-900 hover:bg-amber-200 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                                        >
                                            {hint === challenge.hints.length ? "All hints revealed" : "Reveal next hint"}
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* --- RIGHT PANEL: EDITOR & TASK --- */}
                            <div className="flex flex-col h-full">
                                {challenge && (
                                    <article className="rounded-2xl border border-slate-200 bg-white p-5 md:p-8">
                                        <span className="text-xs font-bold uppercase tracking-wide text-violet-700">Your task</span>
                                        <h3 className="mt-1 text-xl font-bold text-slate-900">{challenge.title}</h3>
                                        <p className="mt-2 text-sm leading-6 text-slate-600">{challenge.prompt}</p>
                                        <div className="flex-1 min-h-0 border border-slate-200 rounded-xl overflow-hidden bg-[#0d1117] mt-4">
                                            <div className="flex items-center gap-1.5 border-b border-slate-700/50 px-4 py-2">
                                                <span className="h-3 w-3 rounded-full bg-rose-500" />
                                                <span className="h-3 w-3 rounded-full bg-amber-500" />
                                                <span className="h-3 w-3 rounded-full bg-emerald-500" />
                                                <span className="ml-2 text-xs text-slate-300">solution.py</span>
                                            </div>
                                            <Editor
                                                height="100%"
                                                defaultLanguage="python"
                                                theme="vs-dark"
                                                value={code}
                                                onChange={(val) => val && setCode(val)}
                                                className="min-h-72 w-full rounded-xl bg-[#101827] font-mono text-sm leading-7 text-emerald-100 outline-none ring-emerald-400 focus:ring-2"
                                                options={{
                                                    minimap: { enabled: false },
                                                    fontSize: 14,
                                                    lineNumbers: "on",
                                                    scrollBeyondLastLine: false,
                                                    automaticLayout: true,
                                                }}
                                            />
                                        </div>

                                        <button
                                            disabled={busy || !code.trim()}
                                            onClick={() => void submit()}
                                            className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 py-3 text-sm font-bold text-white hover:bg-violet-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                        >
                                            <Play size={16} />{busy ? "Running hidden tests…" : "Submit for grading"}
                                        </button>
                                    </article>
                                )}
                            </div>
                        </>
                    ) : (
                        <>
                            {/* --- LEFT PANEL: PROJECT FILTERS & LIST --- */}
                            <div className="flex flex-col gap-4 h-full">
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-wide text-slate-500">Find a project</label>
                                    
                                    <div className="mt-2 relative">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                        <input
                                            type="text"
                                            placeholder="Search by title or brief..."
                                            value={projectSearchQuery}
                                            onChange={(e) => setProjectSearchQuery(e.target.value)}
                                            className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-sm outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400 transition-all"
                                        />
                                    </div>

                                    <div className="mt-3 flex flex-wrap gap-2">
                                        <select
                                            value={projectFilterLevel}
                                            onChange={(e) => setProjectFilterLevel(e.target.value)}
                                            className="flex-1 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-violet-400 cursor-pointer"
                                        >
                                            {projectLevels.map(l => <option key={l} value={l}>{l === "All" ? "All Levels" : l}</option>)}
                                        </select>
                                    </div>
                                </div>

                                <div className="flex flex-col flex-1 min-h-0">
                                    <div className="flex-1 overflow-y-auto space-y-2 pr-1 max-h-[50vh]">
                                        {visibleProjects.length === 0 ? (
                                            <div className="text-center py-8">
                                                <p className="text-sm text-slate-500">No projects match your filters.</p>
                                                <button
                                                    onClick={() => { setProjectSearchQuery(""); setProjectFilterLevel("All"); }}
                                                    className="mt-2 text-xs font-semibold text-violet-600 hover:underline"
                                                >
                                                    Clear all filters
                                                </button>
                                            </div>
                                        ) : (
                                            visibleProjects.map((x) => {
                                                const displayIndex = filteredProjects.indexOf(x) + 1;
                                                const isCompleted = histSubmissions.some(h => h.projectId === x.id && h.passed);
                                                const isActive = projectId === x.id;

                                                return (
                                                    <button
                                                        key={x.id}
                                                        onClick={() => {
                                                            chooseProject(x.id);
                                                        }}
                                                        className={`w-full rounded-xl border p-3 text-left transition-all ${
                                                            isCompleted 
                                                                ? "border-emerald-300 bg-emerald-50" 
                                                                : isActive 
                                                                    ? "border-violet-300 bg-violet-50 ring-1 ring-violet-200" 
                                                                    : "border-slate-200 hover:bg-slate-50 hover:border-slate-300"
                                                        }`}
                                                    >       
                                                        
                                                        <div className="flex items-start justify-between gap-2">
                                                            <span className={`block font-semibold text-sm leading-tight ${isCompleted ? "text-emerald-700" : "text-slate-900"}`}>
                                                                {isCompleted && <CheckCircle2 size={14} className="inline mr-1.5 -mt-0.5" />}
                                                            {displayIndex}.{" "+x.title}
                                                            </span>
                                                            <span className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                                                                x.level.toLowerCase().includes("beginner") ? "bg-emerald-100 text-emerald-700" :
                                                                x.level.toLowerCase().includes("intermediate") ? "bg-amber-100 text-amber-700" :
                                                                "bg-rose-100 text-rose-700"
                                                            }`}>
                                                                {x.level.replace(" project", "")}
                                                            </span>
                                                        </div>
                                                        <div className="mt-2 flex items-center gap-2">
                                                            <span className={`rounded px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide ${
                                                                isCompleted ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"
                                                            }`}>
                                                                {x.requirements.length} requirements
                                                            </span>
                                                        </div>
                                                    </button>
                                                );
                                            })
                                        )}
                                    </div>

                                    {visibleProjects.length < filteredProjects.length && (
                                        <button
                                            onClick={() => setProjectVisibleCount(prev => prev + 10)}
                                            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-violet-700 transition-colors"
                                        >
                                            Load More <ChevronDown size={14} />
                                        </button>
                                    )}
                                </div>

                                {/* Project Hint Ladder (uses requirements as progressive hints) */}
                                {project && (
                                    <div className="mt-auto rounded-xl bg-amber-50 p-4 border border-amber-100">
                                        <div className="flex items-center gap-2 font-bold text-amber-900">
                                            <Lightbulb size={16} /> Requirement hints
                                        </div>
                                        <p className="mt-2 text-sm text-amber-900 min-h-12">
                                            {projectHint === 0 
                                                ? "Start with the brief, then reveal requirements one at a time as hints." 
                                                : project.requirements[projectHint - 1]}
                                        </p>
                                        <button
                                            disabled={projectHint >= project.requirements.length}
                                            onClick={() => setProjectHint(x => Math.min(x + 1, project.requirements.length))}
                                            className="mt-3 w-full rounded-lg border border-amber-300 bg-amber-100 px-3 py-2 text-xs font-bold text-amber-900 hover:bg-amber-200 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                                        >
                                            {projectHint === project.requirements.length ? "All requirements revealed" : "Reveal next requirement"}
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* --- RIGHT PANEL: PROJECT EDITOR & TASK --- */}
                            <div className="flex flex-col h-full">
                                {project && (
                                    <article className="rounded-2xl border border-slate-200 bg-white p-5 md:p-8">
                                        <span className="text-xs font-bold uppercase tracking-wide text-violet-700">Project brief</span>
                                        <h3 className="mt-1 text-xl font-bold">{project.title}</h3>
                                        <p className="mt-2 text-sm text-slate-600">{project.brief}</p>
                                        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">
                                            {project.requirements.map((x, i) => <li key={i}>{x}</li>)}
                                        </ul>
                                        <div className="flex-1 min-h-0 border border-slate-200 rounded-xl overflow-hidden bg-[#0d1117] mt-4">
                                            <div className="flex items-center gap-1.5 border-b border-slate-700/50 px-4 py-2">
                                                <span className="h-3 w-3 rounded-full bg-rose-500" />
                                                <span className="h-3 w-3 rounded-full bg-amber-500" />
                                                <span className="h-3 w-3 rounded-full bg-emerald-500" />
                                                <span className="ml-2 text-xs text-slate-300">project.py</span>
                                            </div>
                                            <Editor
                                                height="100%"
                                                defaultLanguage="python"
                                                theme="vs-dark"
                                                value={projectCode}
                                                onChange={(val) => val && setProjectCode(val)}
                                                className="min-h-72 w-full rounded-xl bg-[#101827] font-mono text-sm leading-7 text-emerald-100 outline-none ring-emerald-400 focus:ring-2"
                                                options={{
                                                    minimap: { enabled: false },
                                                    fontSize: 14,
                                                    lineNumbers: "on",
                                                    scrollBeyondLastLine: false,
                                                    automaticLayout: true,
                                                }}
                                            />
                                        </div>
                                        
                                        <button
                                            disabled={busy || !projectCode.trim()}
                                            onClick={() => void submitProj()}
                                            className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 py-3 text-sm font-bold text-white hover:bg-violet-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                        >
                                            <Play size={16} />{busy ? "Checking project…" : "Run acceptance tests"}
                                        </button>
                                    </article>
                                )}
                            </div>
                        </>
                    )}
                </div>

                {/* --- RESULTS & HISTORY --- */}
                {result && (
                    <div className={`mx-5 mb-5 rounded-2xl border p-4 md:mx-7 ${result.passed ? "border-emerald-200 bg-emerald-50" : "border-amber-200 bg-amber-50"}`}>
                        <div className="flex items-center gap-2 font-bold">
                            {result.passed ? <CheckCircle2 className="text-emerald-700" /> : <Clock3 className="text-amber-700" />}{result.feedback}
                        </div>
                        <div className="mt-2 text-2xl font-bold">
                            {result.score}% <span className="text-sm font-medium text-slate-500">· {result.passedTests}/{result.totalTests} tests passed</span>
                        </div>
                        {result.output && (
                            <pre className="mt-3 max-h-40 overflow-auto whitespace-pre-wrap rounded-lg bg-slate-950 p-3 text-xs text-emerald-100">
                                {result.output}
                            </pre>
                        )}
                        {result.error && (
                            <pre className="mt-2 max-h-40 overflow-auto whitespace-pre-wrap rounded-lg bg-slate-950 p-3 text-xs text-rose-200">
                                {result.error}
                            </pre>
                        )}
                    </div>
                )}
                
                {message && <p role="status" className="px-6 pb-5 text-sm text-rose-700">{message}</p>}
                
                <div className="border-t bg-slate-50 px-5 py-4 md:px-7">
                    {mode === "challenge" ? (
                        <>
                            <h3 className="font-bold text-slate-900">Recent assessment attempts</h3>
                            {history.length ? (
                        <div className="mt-2 flex flex-wrap gap-2">
                            {history.slice(0, 8).map((x, i) => {
                                const title = challenges.find(c => c.id === x.challengeId)?.title || 
                                              projects.find(p => p.id === x.projectId)?.title || 
                                              x.challengeId || x.projectId || "Unknown";
                                return (
                                    <span key={x.id || i} className={`rounded-lg border px-3 py-2 text-xs ${x.passed ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-slate-200 bg-white text-slate-600"}`}>
                                        {title}: <b>{x.score}%</b> {x.passed ? "✓" : "· retry"}
                                    </span>
                                );
                            })}
                        </div>
                            ) : (
                                <p className="mt-1 text-sm text-slate-500">Your graded attempts will appear here.</p>
                            )}
                        </>
                    ):(
                        <>
                            <h3 className="font-bold text-slate-900">Recent assessment attempts projects</h3>
                            {history.length ? (
                        <div className="mt-2 flex flex-wrap gap-2">
                            {histSubmissions.slice(0, 8).map((x, i) => {
                                const title = projects.find(p => p.id === x.projectId)?.title || 
                                              x.projectId || "Unknown";
                                return (
                                    <span key={x.id || i} className={`rounded-lg border px-3 py-2 text-xs ${x.passed ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-slate-200 bg-white text-slate-600"}`}>
                                        {title}: <b>{x.score}%</b> {x.passed ? "✓" : "· retry"}
                                    </span>
                                );
                            })}
                        </div>
                            ) : (
                                <p className="mt-1 text-sm text-slate-500">Your graded attempts will appear here.</p>
                            )}
                        </>
                    )}
                </div>
            </div>
            <p className="mt-3 text-xs text-slate-500 text-center">Assessment tests are hidden from the browser UI but are included in server code. This is educational grading, not a tamper-proof examination environment.</p>
        </section>
    );
}
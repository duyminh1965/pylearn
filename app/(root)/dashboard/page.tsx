"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen, Trophy, Code2, Flame, Target, TrendingUp, Clock, ChevronRight,
  Play, Star, Zap, Award, CheckCircle2, Lock, ArrowUpRight, Layers,
  GraduationCap, Sparkles, FolderKanban, BarChart3, RefreshCw,
} from "lucide-react";
import type { DashboardData, DashboardAchievement } from "@/lib/dashboard-types";

const BADGE_ICONS: Record<DashboardAchievement["icon"], React.ReactNode> = {
  star: <Star size={20} />, flame: <Flame size={20} />, trophy: <Trophy size={20} />,
  award: <Award size={20} />, graduation: <GraduationCap size={20} />,
  sparkles: <Sparkles size={20} />, folder: <FolderKanban size={20} />, target: <Target size={20} />,
};

const TRACK_ICON: Record<string, React.ReactNode> = {
  emerald: <BookOpen size={20} />, blue: <Layers size={20} />,
  violet: <Zap size={20} />, slate: <Code2 size={20} />,
};

function relativeTime(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  return new Date(iso).toLocaleDateString();
}

function formatDuration(minutes: number) {
  if (minutes < 60) return `${minutes}m`;
  return `${(minutes / 60).toFixed(1)}h`;
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/dashboard", { cache: "no-store" });
      if (res.status === 401) {
        setError("Please sign in to view your dashboard.");
        return;
      }
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not load dashboard");
      setData(json);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load dashboard");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void load(); }, []);

  if (loading) return <DashboardSkeleton />;

  if (error || !data) {
    return (
      <div className="mx-auto max-w-md px-5 py-24 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
          <BarChart3 size={26} />
        </div>
        <h1 className="text-xl font-bold text-slate-900">Dashboard unavailable</h1>
        <p className="mt-2 text-sm text-slate-500">{error}</p>
        <div className="mt-6 flex justify-center gap-3">
          <button onClick={() => void load()} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            <RefreshCw size={15} /> Try again
          </button>
          <Link href="/login" className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700">
            Sign in
          </Link>
        </div>
      </div>
    );
  }

  const { user, stats, weekly, tracks, recentAttempts, achievements, continueLearning, recommendation, topicMastery } = data;
  const displayName = user.name?.split(" ")[0] ?? user.email.split("@")[0];
  const weeklyPct = Math.min(100, Math.round((weekly.completedMinutes / Math.max(weekly.targetMinutes, 1)) * 100));
  const xpPct = Math.round((stats.xpIntoLevel / stats.xpForNextLevel) * 100);
  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* ---------- WELCOME HEADER ---------- */}
        <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-500 to-emerald-700 text-2xl font-bold uppercase text-white shadow-lg shadow-emerald-200">
              {displayName.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
                Welcome back, {displayName} 👋
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Member since {new Date(user.joinedAt).toLocaleDateString(undefined, { month: "long", year: "numeric" })}
                {stats.streak > 0 ? " · Keep the momentum going!" : " · Start a lesson to begin your streak."}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-4 py-2.5">
              <Flame size={20} className="text-orange-500" />
              <div>
                <div className="text-lg font-bold leading-none text-orange-700">{stats.streak}</div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-orange-600">Day Streak</div>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-violet-200 bg-violet-50 px-4 py-2.5">
              <Zap size={20} className="text-violet-600" />
              <div>
                <div className="text-lg font-bold leading-none text-violet-700">Lvl {stats.level}</div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-violet-600">{stats.xp} XP</div>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- STATS GRID ---------- */}
        <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { icon: <BookOpen size={18} />, value: `${stats.lessonsCompleted}`, label: `of ${stats.lessonsTotal} lessons`, color: "emerald" },
            { icon: <Trophy size={18} />, value: `${stats.challengesSolved}`, label: "Challenges solved", color: "violet" },
            { icon: <Clock size={18} />, value: formatDuration(stats.trackedMinutes), label: "Tracked learning", color: "blue" },
            { icon: <TrendingUp size={18} />, value: `${stats.overallProgress}%`, label: "Overall progress", color: "amber" },
          ].map((s, i) => (
            <div key={i} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className={`mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg ${
                s.color === "emerald" ? "bg-emerald-100 text-emerald-700" :
                s.color === "violet" ? "bg-violet-100 text-violet-700" :
                s.color === "blue" ? "bg-blue-100 text-blue-700" :
                "bg-amber-100 text-amber-700"}`}>
                {s.icon}
              </div>
              <div className="text-2xl font-bold text-slate-900">{s.value}</div>
              <div className="text-xs font-medium text-slate-500">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* ---------- LEFT COLUMN ---------- */}
          <div className="space-y-6 lg:col-span-2">

            {/* Continue learning */}
            {continueLearning ? (
              <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-emerald-600 to-emerald-800 p-6 text-white shadow-lg">
                <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
                <div className="relative">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-200">
                    <Play size={14} /> Continue where you left off
                  </div>
                  <h2 className="mt-3 text-2xl font-bold">{continueLearning.lessonTitle}</h2>
                  <p className="mt-1 text-sm text-emerald-100">
                    {continueLearning.courseTitle} · Lesson {continueLearning.lessonIndex} of {continueLearning.lessonTotal} · {continueLearning.minutes} min
                  </p>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/20">
                    <div className="h-full rounded-full bg-white transition-all" style={{ width: `${continueLearning.courseProgress}%` }} />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Link href={`/courses/${continueLearning.courseSlug}`} className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-emerald-700 transition-colors hover:bg-emerald-50">
                      Resume Lesson <ChevronRight size={16} />
                    </Link>
                    <Link href="/assessment" className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20">
                      <Code2 size={14} /> Try a Challenge
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-700">
                  <CheckCircle2 size={14} /> All lessons complete
                </div>
                <h2 className="mt-3 text-2xl font-bold text-emerald-900">Every lesson finished 🎉</h2>
                <p className="mt-1 text-sm text-emerald-800">Put your knowledge to work in the assessment workshop.</p>
                <Link href="/assessment" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700">
                  Open Assessment Workshop <ChevronRight size={16} />
                </Link>
              </div>
            )}

            {/* Learning paths */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Your Learning Paths</h2>
                  <p className="text-sm text-slate-500">Progress synced from your lesson records</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-slate-900">{stats.overallProgress}%</div>
                  <div className="text-xs text-slate-500">Overall</div>
                </div>
              </div>

              {tracks.length === 0 ? (
                <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                  No courses have been published yet.
                </p>
              ) : (
                <div className="space-y-4">
                  {tracks.map(track => (
                    <Link key={track.id} href={track.href} className="group block rounded-xl border border-slate-200 p-4 transition-all hover:border-slate-300 hover:shadow-sm">
                      <div className="flex items-start gap-4">
                        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${
                          track.color === "emerald" ? "bg-emerald-100 text-emerald-700" :
                          track.color === "blue" ? "bg-blue-100 text-blue-700" :
                          track.color === "violet" ? "bg-violet-100 text-violet-700" :
                          "bg-slate-100 text-slate-700"}`}>
                          {TRACK_ICON[track.color]}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="truncate font-bold text-slate-900">{track.name}</h3>
                            <span className="shrink-0 text-sm font-semibold text-slate-600">{track.completed}/{track.total}</span>
                          </div>
                          <p className="mt-0.5 truncate text-xs text-slate-500">
                            {track.completed === 0 ? "Not started" : track.currentLesson ? `Next: ${track.currentLesson}` : "Track complete ✓"}
                          </p>
                          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                            <div className={`h-full rounded-full transition-all ${
                              track.color === "emerald" ? "bg-emerald-500" :
                              track.color === "blue" ? "bg-blue-500" :
                              track.color === "violet" ? "bg-violet-500" : "bg-slate-500"}`}
                              style={{ width: `${track.progress}%` }} />
                          </div>
                        </div>
                        <ChevronRight size={18} className="shrink-0 text-slate-400 transition-all group-hover:translate-x-0.5 group-hover:text-slate-600" />
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Recent assessment attempts */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Recent Assessment Attempts</h2>
                  <p className="text-sm text-slate-500">Your latest graded submissions</p>
                </div>
                <Link href="/assessment" className="flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800">
                  View all <ArrowUpRight size={14} />
                </Link>
              </div>

              {recentAttempts.length === 0 ? (
                <div className="rounded-xl bg-slate-50 p-6 text-center">
                  <Trophy size={24} className="mx-auto mb-2 text-slate-300" />
                  <p className="text-sm text-slate-500">No attempts yet. Submit a challenge to see results here.</p>
                  <Link href="/assessment" className="mt-3 inline-block text-sm font-semibold text-emerald-700 hover:underline">
                    Browse challenges →
                  </Link>
                </div>
              ) : (
                <div className="space-y-2">
                  {recentAttempts.map(a => (
                    <div key={a.id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-3 transition-colors hover:bg-slate-50">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${a.passed ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                          {a.passed ? <CheckCircle2 size={18} /> : <Target size={18} />}
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-slate-900">{a.title}</div>
                          <div className="truncate text-xs text-slate-500">
                            {relativeTime(a.createdAt)} · {a.topic} · {a.passedTests}/{a.totalTests} tests
                          </div>
                        </div>
                      </div>
                      <div className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-bold ${
                        a.score === 100 ? "bg-emerald-100 text-emerald-700" :
                        a.score >= 50 ? "bg-amber-100 text-amber-700" :
                        "bg-rose-100 text-rose-700"}`}>
                        {a.score}%
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Topic mastery */}
            {topicMastery.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">Topic Mastery</h2>
                <p className="mb-5 text-sm text-slate-500">Average score across your challenges and exercises</p>
                <div className="space-y-3">
                  {topicMastery.map(t => (
                    <div key={t.topic}>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span className="font-medium capitalize text-slate-700">{t.topic.replace(/[-_]/g, " ")}</span>
                        <span className="text-slate-500">{t.averageScore}% <span className="text-xs text-slate-400">· {t.attempts} attempt{t.attempts > 1 ? "s" : ""}</span></span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                        <div className={`h-full rounded-full ${t.averageScore >= 80 ? "bg-emerald-500" : t.averageScore >= 50 ? "bg-amber-500" : "bg-rose-500"}`}
                          style={{ width: `${t.averageScore}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ---------- RIGHT COLUMN ---------- */}
          <div className="space-y-6">

            {/* Weekly goal — minutes, from LearningProfile */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-700"><Target size={18} /></div>
                  <h3 className="font-bold text-slate-900">Weekly Goal</h3>
                </div>
                <span className="text-xs font-semibold text-slate-500">{weekly.daysLeft}d left</span>
              </div>
              <div className="mb-2 flex items-end justify-between">
                <div>
                  <span className="text-3xl font-bold text-slate-900">{weekly.completedMinutes}</span>
                  <span className="text-lg text-slate-400">/{weekly.targetMinutes}</span>
                </div>
                <span className="rounded-md bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-700">minutes</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-linear-to-r from-blue-500 to-blue-600 transition-all" style={{ width: `${weeklyPct}%` }} />
              </div>
              <p className="mt-3 text-xs text-slate-500">
                {weekly.completedMinutes >= weekly.targetMinutes
                  ? "🎉 Weekly goal achieved. Great work!"
                  : `${weekly.targetMinutes - weekly.completedMinutes} more minutes to hit your goal.`}
              </p>
              <Link href="/settings" className="mt-3 inline-block text-xs font-semibold text-blue-700 hover:underline">
                Adjust goal ({data.profile.preferredPace} pace) →
              </Link>
            </div>

            {/* XP */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-100 text-violet-700"><Zap size={18} /></div>
                <h3 className="font-bold text-slate-900">Level Progress</h3>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-linear-to-br from-violet-500 to-violet-700 text-xl font-bold text-white shadow-md">
                  {stats.level}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-700">Level {stats.level}</span>
                    <span className="text-slate-500">{stats.xpForNextLevel - stats.xpIntoLevel} XP to Lvl {stats.level + 1}</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-linear-to-r from-violet-500 to-violet-600 transition-all" style={{ width: `${xpPct}%` }} />
                  </div>
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Longest streak: <b className="text-slate-700">{stats.longestStreak} days</b> · Projects passed: <b className="text-slate-700">{stats.projectsPassed}</b>
              </p>
            </div>

            {/* Achievements */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-100 text-amber-700"><Award size={18} /></div>
                  <h3 className="font-bold text-slate-900">Achievements</h3>
                </div>
                <span className="text-xs font-semibold text-slate-500">{unlockedCount}/{achievements.length}</span>
              </div>
              <div className="grid grid-cols-4 gap-2.5">
                {achievements.map(badge => (
                  <div key={badge.id} title={`${badge.name} — ${badge.desc}`}
                    className={`flex flex-col items-center rounded-xl border p-2.5 text-center transition-all ${
                      badge.unlocked ? "border-amber-200 bg-amber-50 hover:shadow-md" : "border-slate-200 bg-slate-50 opacity-60"}`}>
                    <div className={`mb-1.5 ${badge.unlocked ? "text-amber-600" : "text-slate-400"}`}>
                      {badge.unlocked ? BADGE_ICONS[badge.icon] : <Lock size={18} />}
                    </div>
                    <div className="text-[9px] font-bold leading-tight text-slate-700">{badge.name}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendation */}
            {recommendation && (
              <div className="rounded-2xl border border-slate-200 bg-linear-to-br from-slate-900 to-slate-800 p-6 text-white shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-300">
                  <Sparkles size={14} /> Recommended for you
                </div>
                <h3 className="mt-3 text-lg font-bold">{recommendation.title}</h3>
                <p className="mt-1 text-sm text-slate-300">{recommendation.reason}</p>
                <Link href={recommendation.href} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-bold text-slate-950 transition-colors hover:bg-emerald-400">
                  Start now <ChevronRight size={14} />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Loading skeleton ---------- */
function DashboardSkeleton() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl animate-pulse px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center gap-4">
          <div className="h-16 w-16 rounded-2xl bg-slate-200" />
          <div className="space-y-2">
            <div className="h-7 w-64 rounded bg-slate-200" />
            <div className="h-4 w-44 rounded bg-slate-200" />
          </div>
        </div>
        <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-28 rounded-2xl bg-slate-200" />)}
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="h-52 rounded-2xl bg-slate-200" />
            <div className="h-72 rounded-2xl bg-slate-200" />
          </div>
          <div className="space-y-6">
            <div className="h-44 rounded-2xl bg-slate-200" />
            <div className="h-40 rounded-2xl bg-slate-200" />
            <div className="h-56 rounded-2xl bg-slate-200" />
          </div>
        </div>
      </div>
    </div>
  );
}
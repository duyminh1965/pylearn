"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft, Save, User as UserIcon, Mail, Lock, Target, Zap,
  CheckCircle2, AlertTriangle, Trash2, Loader2, Sparkles, X,
  BookOpen, Code2, Database, BrainCircuit, Cpu, Globe,
} from "lucide-react";

interface SettingsData {
  user: { id: string; email: string; name: string | null };
  profile: {
    weeklyGoalMinutes: number;
    preferredPace: "steady" | "intense" | "casual";
    focusTopics: string[];
  };
}

const AVAILABLE_TOPICS = [
  { id: "fundamentals", label: "Fundamentals", icon: <BookOpen size={14} /> },
  { id: "data-structures", label: "Data Structures", icon: <Database size={14} /> },
  { id: "algorithms", label: "Algorithms", icon: <BrainCircuit size={14} /> },
  { id: "oop", label: "OOP", icon: <Code2 size={14} /> },
  { id: "async", label: "Async / Concurrency", icon: <Zap size={14} /> },
  { id: "web", label: "Web Development", icon: <Globe size={14} /> },
  { id: "data-science", label: "Data Science", icon: <Database size={14} /> },
  { id: "performance", label: "Performance", icon: <Cpu size={14} /> },
];

const PACE_OPTIONS = [
  { id: "casual" as const, label: "Casual", desc: "A few minutes a day", minutes: 60 },
  { id: "steady" as const, label: "Steady", desc: "Consistent daily practice", minutes: 120 },
  { id: "intense" as const, label: "Intense", desc: "Deep daily immersion", minutes: 240 },
];

export default function SettingsPage() {
  const router = useRouter();
  const [data, setData] = useState<SettingsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Form state
  const [name, setName] = useState("");
  const [weeklyGoal, setWeeklyGoal] = useState(120);
  const [pace, setPace] = useState<"steady" | "intense" | "casual">("steady");
  const [focusTopics, setFocusTopics] = useState<string[]>([]);

  // Password form
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordMsg, setPasswordMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Delete account
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [deleteText, setDeleteText] = useState("");
  const [deleting, setDeleting] = useState(false);

  // Save state
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/settings");
        if (res.status === 401) {
          router.push("/login");
          return;
        }
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Could not load settings");
        setData(json);
        setName(json.user.name ?? "");
        setWeeklyGoal(json.profile.weeklyGoalMinutes);
        setPace(json.profile.preferredPace as SettingsData["profile"]["preferredPace"]);
        setFocusTopics(json.profile.focusTopics);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to load settings");
      } finally {
        setLoading(false);
      }
    })();
  }, [router]);

  function toggleTopic(id: string) {
    setFocusTopics(prev => prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]);
  }

  async function saveProfile() {
    setSaving(true);
    setSaveMsg(null);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim() || null,
          weeklyGoalMinutes: weeklyGoal,
          preferredPace: pace,
          focusTopics,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not save settings");
      setSaveMsg({ type: "success", text: "Settings saved successfully." });
      setTimeout(() => setSaveMsg(null), 3000);
    } catch (e) {
      setSaveMsg({ type: "error", text: e instanceof Error ? e.message : "Save failed" });
    } finally {
      setSaving(false);
    }
  }

  async function changePassword(e: React.FormEvent) {
    e.preventDefault();
    setPasswordMsg(null);
    if (newPassword.length < 8) {
      setPasswordMsg({ type: "error", text: "New password must be at least 8 characters." });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordMsg({ type: "error", text: "Passwords do not match." });
      return;
    }
    setPasswordSaving(true);
    try {
      const res = await fetch("/api/settings/password", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not change password");
      setPasswordMsg({ type: "success", text: "Password updated successfully." });
      setCurrentPassword(""); setNewPassword(""); setConfirmPassword("");
      setTimeout(() => setPasswordMsg(null), 3000);
    } catch (e) {
      setPasswordMsg({ type: "error", text: e instanceof Error ? e.message : "Update failed" });
    } finally {
      setPasswordSaving(false);
    }
  }

  async function deleteAccount() {
    if (deleteText !== "DELETE") return;
    setDeleting(true);
    try {
      const res = await fetch("/api/settings/account", { method: "DELETE" });
      if (!res.ok) {
        const json = await res.json();
        throw new Error(json.error || "Could not delete account");
      }
      router.push("/?deleted=1");
    } catch (e) {
      setSaveMsg({ type: "error", text: e instanceof Error ? e.message : "Delete failed" });
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-3xl animate-pulse px-4 py-8 sm:px-6 lg:px-8">
          <div className="h-8 w-48 rounded bg-slate-200 mb-8" />
          <div className="space-y-6">
            <div className="h-64 rounded-2xl bg-slate-200" />
            <div className="h-80 rounded-2xl bg-slate-200" />
            <div className="h-48 rounded-2xl bg-slate-200" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="mx-auto max-w-md px-5 py-24 text-center">
        <AlertTriangle size={32} className="mx-auto text-rose-500" />
        <h1 className="mt-4 text-xl font-bold text-slate-900">Could not load settings</h1>
        <p className="mt-2 text-sm text-slate-500">{error}</p>
        <Link href="/dashboard" className="mt-6 inline-block rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700">
          Back to dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Link href="/dashboard" className="mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
              <ArrowLeft size={14} /> Back to dashboard
            </Link>
            <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">Settings</h1>
            <p className="mt-1 text-sm text-slate-500">Manage your account and learning preferences.</p>
          </div>
        </div>

        {/* Success / error toast */}
        {saveMsg && (
          <div className={`mb-6 flex items-center gap-2 rounded-xl border p-3 text-sm font-medium ${
            saveMsg.type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-rose-200 bg-rose-50 text-rose-800"
          }`}>
            {saveMsg.type === "success" ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
            {saveMsg.text}
          </div>
        )}

        <div className="space-y-6">

          {/* ===== PROFILE ===== */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                <UserIcon size={18} />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">Profile</h2>
                <p className="text-xs text-slate-500">Your public information</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">Display name</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="How should we call you?"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">Email address</label>
                <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-600">
                  <Mail size={14} className="text-slate-400" />
                  {data.user.email}
                  <span className="ml-auto rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-bold uppercase text-slate-600">Read only</span>
                </div>
              </div>
            </div>
          </section>

          {/* ===== LEARNING PREFERENCES ===== */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                <Target size={18} />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">Learning preferences</h2>
                <p className="text-xs text-slate-500">Customize your weekly goals and focus areas</p>
              </div>
            </div>

            {/* Weekly goal */}
            <div className="mb-6">
              <label className="mb-1.5 block text-sm font-semibold text-slate-700">Weekly goal</label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min={30}
                  max={420}
                  step={30}
                  value={weeklyGoal}
                  onChange={e => setWeeklyGoal(Number(e.target.value))}
                  className="flex-1 accent-emerald-600"
                />
                <div className="w-24 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-center text-sm font-bold text-slate-900">
                  {weeklyGoal} min
                </div>
              </div>
              <p className="mt-2 text-xs text-slate-500">
                That's about {Math.round(weeklyGoal / 7)} minutes per day, or {Math.round(weeklyGoal / 60 * 10) / 10} hours per week.
              </p>
            </div>

            {/* Pace */}
            <div className="mb-6">
              <label className="mb-2 block text-sm font-semibold text-slate-700">Preferred pace</label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {PACE_OPTIONS.map(opt => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPace(opt.id)}
                    className={`rounded-xl border p-3 text-left transition-all ${
                      pace === opt.id
                        ? "border-emerald-500 bg-emerald-50 ring-1 ring-emerald-200"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`h-4 w-4 rounded-full border-2 ${
                        pace === opt.id ? "border-emerald-600 bg-emerald-600" : "border-slate-300"
                      }`}>
                        {pace === opt.id && <div className="h-full w-full rounded-full bg-white scale-50" />}
                      </div>
                      <span className="text-sm font-bold text-slate-900">{opt.label}</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Focus topics */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Focus topics</label>
              <p className="mb-3 text-xs text-slate-500">Select the areas you want to prioritize. We'll tailor recommendations for you.</p>
              <div className="flex flex-wrap gap-2">
                {AVAILABLE_TOPICS.map(topic => {
                  const selected = focusTopics.includes(topic.id);
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => toggleTopic(topic.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                        selected
                          ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      {topic.icon}
                      {topic.label}
                      {selected && <X size={12} className="ml-0.5" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Save button */}
            <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
              <button
                onClick={saveProfile}
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-50 transition-colors"
              >
                {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
                {saving ? "Saving..." : "Save changes"}
              </button>
            </div>
          </section>

          {/* ===== CHANGE PASSWORD ===== */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-100 text-violet-700">
                <Lock size={18} />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">Change password</h2>
                <p className="text-xs text-slate-500">Update your account password</p>
              </div>
            </div>

            {passwordMsg && (
              <div className={`mb-4 flex items-center gap-2 rounded-lg border p-3 text-sm font-medium ${
                passwordMsg.type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-rose-200 bg-rose-50 text-rose-800"
              }`}>
                {passwordMsg.type === "success" ? <CheckCircle2 size={14} /> : <AlertTriangle size={14} />}
                {passwordMsg.text}
              </div>
            )}

            <form onSubmit={changePassword} className="space-y-3">
              <input
                type="password"
                required
                placeholder="Current password"
                value={currentPassword}
                onChange={e => setCurrentPassword(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
              />
              <input
                type="password"
                required
                minLength={8}
                placeholder="New password (min 8 characters)"
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
              />
              <input
                type="password"
                required
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
              />
              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={passwordSaving}
                  className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-violet-700 disabled:opacity-50 transition-colors"
                >
                  {passwordSaving ? <Loader2 size={15} className="animate-spin" /> : <Lock size={15} />}
                  {passwordSaving ? "Updating..." : "Update password"}
                </button>
              </div>
            </form>
          </section>

          {/* ===== DANGER ZONE ===== */}
          <section className="rounded-2xl border border-rose-200 bg-rose-50/50 p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-100 text-rose-700">
                <AlertTriangle size={18} />
              </div>
              <div>
                <h2 className="font-bold text-rose-900">Danger zone</h2>
                <p className="text-xs text-rose-700">Irreversible account actions</p>
              </div>
            </div>

            {!deleteConfirm ? (
              <button
                onClick={() => setDeleteConfirm(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-rose-300 bg-white px-4 py-2.5 text-sm font-bold text-rose-700 hover:bg-rose-50 transition-colors"
              >
                <Trash2 size={15} /> Delete my account
              </button>
            ) : (
              <div className="rounded-xl border border-rose-300 bg-white p-4">
                <p className="text-sm font-semibold text-rose-900">
                  This will permanently delete your account, all progress, and submission history.
                </p>
                <p className="mt-1 text-xs text-rose-700">
                  Type <code className="rounded bg-rose-100 px-1.5 py-0.5 font-mono font-bold">DELETE</code> to confirm.
                </p>
                <input
                  type="text"
                  value={deleteText}
                  onChange={e => setDeleteText(e.target.value)}
                  placeholder="Type DELETE to confirm"
                  className="mt-3 w-full rounded-lg border border-rose-200 bg-white px-3 py-2 text-sm outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
                />
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={deleteAccount}
                    disabled={deleteText !== "DELETE" || deleting}
                    className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-sm font-bold text-white hover:bg-rose-700 disabled:opacity-40 transition-colors"
                  >
                    {deleting ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                    {deleting ? "Deleting..." : "Permanently delete"}
                  </button>
                  <button
                    onClick={() => { setDeleteConfirm(false); setDeleteText(""); }}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </section>

        </div>
      </div>
    </div>
  );
}
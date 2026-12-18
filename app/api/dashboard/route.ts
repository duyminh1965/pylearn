import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth"; // <-- your existing session helper
import type { DashboardData, TrackColor } from "@/lib/dashboard-types";

export const dynamic = "force-dynamic";

const XP_PER_LEVEL = 250;
const DEFAULT_LESSON_MINUTES = 10;

const COURSE_COLORS: Record<string, TrackColor> = {
  beginner: "emerald",
  intermediate: "blue",
  advanced: "violet",
};

/** Humanise a slug: "two-sum" -> "Two Sum" */
function titleize(slug: string) {
  return slug
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function dayKey(d: Date) {
  return d.toISOString().slice(0, 10); // YYYY-MM-DD (UTC)
}

/** Consecutive-day streak from a set of ISO day keys. */
function computeStreak(days: Set<string>) {
  if (days.size === 0) return { current: 0, longest: 0 };
  const sorted = [...days].sort();

  let longest = 1;
  let run = 1;
  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1] + "T00:00:00Z");
    const cur = new Date(sorted[i] + "T00:00:00Z");
    const diff = (cur.getTime() - prev.getTime()) / 86_400_000;
    run = diff === 1 ? run + 1 : 1;
    longest = Math.max(longest, run);
  }

  // Current streak must include today or yesterday (grace for timezone).
  const today = new Date();
  const todayKey = dayKey(today);
  const yesterdayKey = dayKey(new Date(today.getTime() - 86_400_000));
  let current = 0;
  let cursor = days.has(todayKey) ? todayKey : days.has(yesterdayKey) ? yesterdayKey : null;
  while (cursor && days.has(cursor)) {
    current++;
    cursor = dayKey(new Date(new Date(cursor + "T00:00:00Z").getTime() - 86_400_000));
  }
  return { current, longest };
}

function lessonMinutes(content: unknown) {
  if (content && typeof content === "object" && "minutes" in content) {
    const m = Number((content as { minutes: unknown }).minutes);
    if (Number.isFinite(m) && m > 0) return m;
  }
  return DEFAULT_LESSON_MINUTES;
}

export async function GET() {
  const userId = (await getCurrentUser())?.id;
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const now = new Date();
  // Week starts Monday 00:00
  const weekStart = new Date(now);
  const dow = (weekStart.getDay() + 6) % 7;
  weekStart.setDate(weekStart.getDate() - dow);
  weekStart.setHours(0, 0, 0, 0);

  const [user, courses, progress, assessments, exercises, projects] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true, email: true, name: true, createdAt: true,
        learningProfile: true,
      },
    }),
    prisma.course.findMany({
      orderBy: { createdAt: "asc" },
      include: {
        lessons: {
          orderBy: { sortOrder: "asc" },
          select: { id: true, slug: true, title: true, sortOrder: true, content: true },
        },
      },
    }),
    prisma.lessonProgress.findMany({
      where: { userId },
      select: {
        lessonId: true, completed: true, quizScore: true,
        completedAt: true, updatedAt: true,
      },
    }),
    prisma.assessmentAttempt.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 100,
      select: {
        id: true, challengeId: true, topic: true, score: true, passed: true,
        passedTests: true, totalTests: true, createdAt: true,
      },
    }),
    prisma.exerciseAttempt.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 500,
      select: { topic: true, exerciseId: true, score: true, passed: true, timeSeconds: true, createdAt: true },
    }),
    prisma.projectSubmission.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      select: { id: true, projectId: true, passed: true, score: true, createdAt: true },
    }),
  ]);

  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  // Auto-create a profile so weekly goal / focus topics always exist.
  const profile = user.learningProfile ?? await prisma.learningProfile.create({
    data: { userId },
  });

  const completedByLesson = new Map(progress.filter(p => p.completed).map(p => [p.lessonId, p]));

  // ---------- Tracks ----------
  const tracks = courses.map(course => {
    const completed = course.lessons.filter(l => completedByLesson.has(l.id)).length;
    const total = course.lessons.length;
    const next = course.lessons.find(l => !completedByLesson.has(l.id));
    return {
      id: course.slug,
      name: course.title,
      color: COURSE_COLORS[course.slug] ?? "slate",
      progress: total ? Math.round((completed / total) * 100) : 0,
      completed,
      total,
      currentLesson: next?.title ?? null,
      href: `/courses/${course.slug}`,
    };
  });

  // ---------- Continue learning: first course with unfinished lessons ----------
  let continueLearning: DashboardData["continueLearning"] = null;
  for (const course of courses) {
    const idx = course.lessons.findIndex(l => !completedByLesson.has(l.id));
    if (idx === -1 || course.lessons.length === 0) continue;
    const lesson = course.lessons[idx];
    continueLearning = {
      courseSlug: course.slug,
      courseTitle: course.title,
      lessonSlug: lesson.slug,
      lessonTitle: lesson.title,
      lessonIndex: idx + 1,
      lessonTotal: course.lessons.length,
      minutes: lessonMinutes(lesson.content),
      courseProgress: Math.round((idx / course.lessons.length) * 100),
    };
    break;
  }

  // ---------- Streak (any learning activity counts) ----------
  const activityDays = new Set<string>();
  progress.forEach(p => activityDays.add(dayKey(p.completedAt ?? p.updatedAt)));
  assessments.forEach(a => activityDays.add(dayKey(a.createdAt)));
  exercises.forEach(e => activityDays.add(dayKey(e.createdAt)));
  projects.forEach(p => activityDays.add(dayKey(p.createdAt)));
  const { current: streak, longest: longestStreak } = computeStreak(activityDays);

  // ---------- Time & weekly goal (minutes) ----------
  const lessonById = new Map(courses.flatMap(c => c.lessons.map(l => [l.id, l] as const)));
  const lessonMinuteTotal = [...completedByLesson.keys()]
    .reduce((sum, id) => sum + lessonMinutes(lessonById.get(id)?.content), 0);
  const exerciseMinutes = Math.round(exercises.reduce((s, e) => s + e.timeSeconds, 0) / 60);
  const trackedMinutes = lessonMinuteTotal + exerciseMinutes;

  const weeklyExerciseMinutes = Math.round(
    exercises.filter(e => e.createdAt >= weekStart).reduce((s, e) => s + e.timeSeconds, 0) / 60
  );
  const weeklyLessonMinutes = progress
    .filter(p => p.completed && (p.completedAt ?? p.updatedAt) >= weekStart)
    .reduce((s, p) => s + lessonMinutes(lessonById.get(p.lessonId)?.content), 0);

  const daysLeft = 7 - ((now.getDay() + 6) % 7) - 1;

  // ---------- XP / Level ----------
  const lessonsCompleted = completedByLesson.size;
  const lessonsTotal = courses.reduce((s, c) => s + c.lessons.length, 0);
  const solvedChallengeIds = new Set(assessments.filter(a => a.passed).map(a => a.challengeId));
  const solvedExerciseIds = new Set(exercises.filter(e => e.passed).map(e => e.exerciseId));
  const passedProjectIds = new Set(projects.filter(p => p.passed).map(p => p.projectId));
  const perfectScores = assessments.filter(a => a.score === 100).length;

  const xp =
    lessonsCompleted * 50 +
    solvedChallengeIds.size * 30 +
    solvedExerciseIds.size * 10 +
    passedProjectIds.size * 100 +
    perfectScores * 5;

  const level = Math.floor(xp / XP_PER_LEVEL) + 1;

  // ---------- Topic mastery (for recommendation) ----------
  const topicMap = new Map<string, { attempts: number; total: number }>();
  [...assessments, ...exercises].forEach(a => {
    const t = topicMap.get(a.topic) ?? { attempts: 0, total: 0 };
    t.attempts++;
    t.total += a.score;
    topicMap.set(a.topic, t);
  });
  const topicMastery = [...topicMap.entries()]
    .map(([topic, v]) => ({
      topic,
      attempts: v.attempts,
      averageScore: Math.round(v.total / v.attempts),
    }))
    .sort((a, b) => b.averageScore - a.averageScore);

  const weakest = [...topicMastery].filter(t => t.averageScore < 70).sort((a, b) => a.averageScore - b.averageScore)[0];
  const focus = profile.focusTopics[0];

  const recommendation = weakest
    ? {
        title: `Sharpen your ${titleize(weakest.topic)} skills`,
        reason: `Your average score on ${titleize(weakest.topic)} is ${weakest.averageScore}% across ${weakest.attempts} attempt${weakest.attempts > 1 ? "s" : ""}.`,
        href: "/assessment",
      }
    : focus
      ? {
          title: `Continue with ${titleize(focus)}`,
          reason: "This is one of the focus topics in your learning profile.",
          href: "/assessment",
        }
      : continueLearning
        ? {
            title: continueLearning.lessonTitle,
            reason: `Next up in your ${continueLearning.courseTitle} track.`,
            href: `/courses/${continueLearning.courseSlug}`,
          }
        : null;

  // ---------- Achievements (derived, no extra tables) ----------
  const beginner = tracks.find(t => t.id === "beginner");
  const advanced = tracks.find(t => t.id === "advanced");
  const achievements: DashboardData["achievements"] = [
    { id: "first-lesson", name: "First Steps", desc: "Complete your first lesson", icon: "star", unlocked: lessonsCompleted >= 1 },
    { id: "week-warrior", name: "Week Warrior", desc: "Reach a 7-day streak", icon: "flame", unlocked: longestStreak >= 7 },
    { id: "bug-hunter", name: "Bug Hunter", desc: "Pass 10 coding challenges", icon: "trophy", unlocked: solvedChallengeIds.size >= 10 },
    { id: "pythonista", name: "Pythonista", desc: "Finish the Beginner track", icon: "award", unlocked: !!beginner && beginner.total > 0 && beginner.completed === beginner.total },
    { id: "architect", name: "Architect", desc: "Finish the Advanced track", icon: "graduation", unlocked: !!advanced && advanced.total > 0 && advanced.completed === advanced.total },
    { id: "perfectionist", name: "Perfectionist", desc: "Score 100% on 5 submissions", icon: "sparkles", unlocked: perfectScores >= 5 },
    { id: "shipper", name: "Ship It", desc: "Pass a full project", icon: "folder", unlocked: passedProjectIds.size >= 1 },
    { id: "half-century", name: "Half Century", desc: "Solve 50 exercises", icon: "target", unlocked: solvedExerciseIds.size >= 50 },
  ];

  const payload: DashboardData = {
    user: { id: user.id, email: user.email, name: user.name, joinedAt: user.createdAt.toISOString() },
    profile: {
      weeklyGoalMinutes: profile.weeklyGoalMinutes,
      preferredPace: profile.preferredPace,
      focusTopics: profile.focusTopics,
    },
    stats: {
      lessonsCompleted,
      lessonsTotal,
      challengesSolved: solvedChallengeIds.size,
      projectsPassed: passedProjectIds.size,
      trackedMinutes,
      overallProgress: lessonsTotal ? Math.round((lessonsCompleted / lessonsTotal) * 100) : 0,
      streak,
      longestStreak,
      xp,
      level,
      xpIntoLevel: xp % XP_PER_LEVEL,
      xpForNextLevel: XP_PER_LEVEL,
    },
    weekly: {
      targetMinutes: profile.weeklyGoalMinutes,
      completedMinutes: weeklyExerciseMinutes + weeklyLessonMinutes,
      daysLeft: Math.max(daysLeft, 0),
    },
    continueLearning,
    tracks,
    recentAttempts: assessments.slice(0, 6).map(a => ({
      id: a.id,
      challengeId: a.challengeId,
      title: titleize(a.challengeId),
      topic: a.topic,
      score: a.score,
      passed: a.passed,
      passedTests: a.passedTests,
      totalTests: a.totalTests,
      createdAt: a.createdAt.toISOString(),
    })),
    achievements,
    recommendation,
    topicMastery: topicMastery.slice(0, 6),
  };

  return NextResponse.json(payload);
}
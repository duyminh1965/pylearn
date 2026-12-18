import { prisma } from "@/lib/prisma";
import { getCurrentUser, jsonError } from "@/lib/auth";


const topics = [
  { key: "variables", title: "Variables & types", lesson: 1, description: "Store values and work with strings, numbers, and booleans." },
  { key: "operators", title: "Operators", lesson: 2, description: "Use arithmetic, comparison, and logical operators." },
  { key: "conditions", title: "Conditions", lesson: 3, description: "Make decisions with if, elif, and else." },
  { key: "loops", title: "Loops", lesson: 4, description: "Repeat work with for and while loops." },
  { key: "functions", title: "Functions", lesson: 5, description: "Create reusable code with parameters and return values." },
  { key: "collections", title: "Lists & dictionaries", lesson: 6, description: "Organize and manipulate collections of data." },
];

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return jsonError("Sign in to view your adaptive learning plan.", 401);
  try {
    const [profile, attempts, course] = await Promise.all([
      prisma.learningProfile.upsert({ where: { userId: user.id }, update: {}, create: { userId: user.id } }),
      prisma.exerciseAttempt.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 100 }),
      prisma.course.findUnique({ where: { slug: "python-foundations" }, include: { lessons: { orderBy: { sortOrder: "asc" }, include: { progress: { where: { userId: user.id } } } } } }),
    ]);
    const completed = course?.lessons.filter(l => l.progress.some(p => p.completed)).length ?? 0;
    const mastery = topics.map(topic => {
      const recent = attempts.filter(a => a.topic === topic.key).slice(0, 5);
      const score = recent.length ? Math.round(recent.reduce((sum, a) => sum + a.score, 0) / recent.length) : 0;
      return { ...topic, attempts: recent.length, score, level: recent.length === 0 ? "not-started" : score >= 80 ? "strong" : score >= 60 ? "developing" : "needs-practice" };
    });
    const recommended = [...mastery].sort((a, b) => (a.attempts === 0 ? -1 : a.score) - (b.attempts === 0 ? -1 : b.score))[0];
    return Response.json({ profile: { weeklyGoalMinutes: profile.weeklyGoalMinutes, preferredPace: profile.preferredPace, focusTopics: profile.focusTopics }, completedLessons: completed, totalLessons: course?.lessons.length ?? 8, mastery, recommendation: recommended ? { topic: recommended.key, title: recommended.title, reason: recommended.attempts === 0 ? "Start here to establish your baseline." : `Your recent average is ${recommended.score}%. A short practice session can strengthen this skill.`, description: recommended.description } : null, recentAttempts: attempts.slice(0, 8).map(a => ({ topic: a.topic, score: a.score, passed: a.passed, createdAt: a.createdAt })) });
  } catch (error) {
    console.error("Adaptive plan read failed", error);
    return jsonError("Unable to build your learning plan.", 500);
  }
}

export async function PUT(request: Request) {
  const user = await getCurrentUser();
  if (!user) return jsonError("Sign in to update your learning preferences.", 401);
  try {
    const body = await request.json();
    const weeklyGoalMinutes = Number(body.weeklyGoalMinutes);
    const preferredPace = body.preferredPace;
    if (!Number.isInteger(weeklyGoalMinutes) || weeklyGoalMinutes < 30 || weeklyGoalMinutes > 1200) return jsonError("Weekly goal must be between 30 and 1,200 minutes.");
    if (!["gentle", "steady", "intensive"].includes(preferredPace)) return jsonError("Choose a valid learning pace.");
    const profile = await prisma.learningProfile.upsert({ where: { userId: user.id }, update: { weeklyGoalMinutes, preferredPace }, create: { userId: user.id, weeklyGoalMinutes, preferredPace } });
    return Response.json({ ok: true, weeklyGoalMinutes: profile.weeklyGoalMinutes, preferredPace: profile.preferredPace });
  } catch { return jsonError("Unable to save learning preferences.", 500); }
}

import { getCurrentUser, jsonError } from "@/lib/auth";
import { lessonIntermediate } from "@/lib/learning";
import { prisma } from "@/lib/prisma";

const courseSlug = "intermediate";
const lessonTitles = lessonIntermediate;
async function getCourse() {
  const course = await prisma.course.upsert({ 
    where: { slug: courseSlug }, 
    update: {}, 
    create: { slug: courseSlug, 
      title: "Python Intermediate", 
      description:  "Bridge the gap between basics and mastery with decorators, generators, type hinting, OOP patterns, and real-world data handling." 
    } 
  });

  await Promise.all(lessonTitles.map((title, index) => prisma.lesson.upsert({
    where: { courseId_slug: { courseId: course.id, slug: `lesson-${index + 1}` } },
    update: { title, sortOrder: index + 1 },
    create: { courseId: course.id, slug: `lesson-${index + 1}`, title, sortOrder: index + 1, content: { version: 1 } }
  })));
  return course;
}
export async function GET() {
  const user = await getCurrentUser();
  if (!user) 
    return jsonError("Sign in to sync your learning progress.", 401);
  try {
    const course = await getCourse();
    const records = await prisma.lessonProgress.findMany({ where: { userId: user.id, lesson: { courseId: course.id } }, include: { lesson: { select: { slug: true } } } });
    return Response.json({ completed: records.filter((r) => r.completed).map((r) => r.lesson.slug), quizScores: records.filter((r) => r.quizScore !== null).map((r) => ({ slug: r.lesson.slug, score: r.quizScore })) });
  } catch (error) {
    console.error("Progress read failed", error);
    return jsonError("Unable to load progress.", 500);
  }
}
export async function PUT(request: Request) {
  const user = await getCurrentUser();
  if (!user) 
    return jsonError("Sign in to sync your learning progress.", 401);
  try {
    const body = await request.json();
    const index = Number(body.lessonIndex);
    const completed = body.completed === true;
    const quizScore = body.quizScore === undefined ? undefined : Number(body.quizScore);

    if (!Number.isInteger(index) || index < 0 || index >= lessonTitles.length) 
      return jsonError("Invalid lesson index.");

    if (quizScore !== undefined && (!Number.isInteger(quizScore) || quizScore < 0 || quizScore > 100)) 
      return jsonError("Quiz score must be between 0 and 100.");

    const course = await getCourse();

    const lesson = await prisma.lesson.findUnique({ where: { courseId_slug: { courseId: course.id, slug: `lesson-${index + 1}` } } });

    if (!lesson) 
      return jsonError("Lesson not found.", 404);

    const progress = await prisma.lessonProgress.upsert({
      where: { userId_lessonId: { userId: user.id, lessonId: lesson.id } },
      create: { userId: user.id, lessonId: lesson.id, completed, completedAt: completed ? new Date() : null, ...(quizScore === undefined ? {} : { quizScore }) },
      update: { completed, completedAt: completed ? new Date() : null, ...(quizScore === undefined ? {} : { quizScore }) }
    });
    
    return Response.json({ ok: true, completed: progress.completed, quizScore: progress.quizScore });
  } catch (error) {
    console.error("Progress write failed", error);
    return jsonError("Unable to save progress.", 500);
  }
}

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  try {    
    const user1 = await getCurrentUser() as any;
    const user = await prisma.user.findUnique({
      where: { email: user1.email },
      include: {
        learningProfile: true,
        progress: {
          include: {
            lesson: {
              include: { course: true },
            },
          },
          orderBy: { updatedAt: "desc" },
        },
        assessmentAttempts: {
          orderBy: { createdAt: "desc" },
          take: 10,
        },
        exerciseAttempts: {
          orderBy: { createdAt: "desc" },
          take: 20,
        },
        projectSubmissions: {
          orderBy: { createdAt: "desc" },
          take: 5,
        },
      },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Fetch all courses with their lessons
    const courses = await prisma.course.findMany({
      include: {
        lessons: {
          orderBy: { sortOrder: "asc" },
        },
      },
    });

    // Calculate per-course progress
    const courseProgress = courses.map((course) => {
      const completedLessons = user.progress.filter(
        (p) => p.lesson.courseId === course.id && p.completed
      );
      const totalLessons = course.lessons.length;
      const completedCount = completedLessons.length;
      const progress = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

      // Find next uncompleted lesson
      const nextLesson = course.lessons.find(
        (lesson) => !completedLessons.some((p) => p.lessonId === lesson.id)
      );

      return {
        id: course.id,
        slug: course.slug,
        title: course.title,
        description: course.description,
        totalLessons,
        completedLessons: completedCount,
        progress,
        nextLesson: nextLesson
          ? {
              id: nextLesson.id,
              slug: nextLesson.slug,
              title: nextLesson.title,
              sortOrder: nextLesson.sortOrder,
            }
          : null,
      };
    });

    // Find overall "continue learning" (most recently updated incomplete lesson)
    const continueLesson = user.progress.find((p) => !p.completed);
    const continueData = continueLesson
      ? {
          lessonId: continueLesson.lessonId,
          title: continueLesson.lesson.title,
          courseTitle: continueLesson.lesson.course.title,
          courseSlug: continueLesson.lesson.course.slug,
          sortOrder: continueLesson.lesson.sortOrder,
          totalLessons: courses.find((c) => c.id === continueLesson.lesson.courseId)?.lessons.length || 0,
        }
      : null;

    // Calculate XP and level
    const lessonsCompleted = user.progress.filter((p) => p.completed).length;
    const challengesPassed = user.assessmentAttempts.filter((a) => a.passed).length;
    const perfectScores = user.assessmentAttempts.filter((a) => a.score === 100).length;
    const exercisesCompleted = user.exerciseAttempts.filter((e) => e.passed).length;

    const xp =
      lessonsCompleted * 100 +
      challengesPassed * 50 +
      perfectScores * 25 +
      exercisesCompleted * 20;

    const level = Math.floor(xp / 200) + 1;
    const xpToNextLevel = level * 200;

    // Calculate streak (consecutive days with activity)
    const activityDates = new Set<string>();
    user.progress.forEach((p) => {
      if (p.completedAt) activityDates.add(p.completedAt.toISOString().split("T")[0]);
    });
    user.assessmentAttempts.forEach((a) => {
      activityDates.add(a.createdAt.toISOString().split("T")[0]);
    });
    user.exerciseAttempts.forEach((e) => {
      activityDates.add(e.createdAt.toISOString().split("T")[0]);
    });

    const sortedDates = Array.from(activityDates).sort().reverse();
    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < sortedDates.length; i++) {
      const expectedDate = new Date(today);
      expectedDate.setDate(today.getDate() - i);
      const expectedStr = expectedDate.toISOString().split("T")[0];

      if (sortedDates[i] === expectedStr) {
        streak++;
      } else {
        break;
      }
    }

    // Calculate total time spent (from exercise attempts)
    const totalTimeSeconds = user.exerciseAttempts.reduce((sum, e) => sum + e.timeSeconds, 0);

    // Derive achievements
    const achievements = [
      {
        id: "first-steps",
        name: "First Steps",
        desc: "Complete your first lesson",
        unlocked: lessonsCompleted >= 1,
      },
      {
        id: "week-warrior",
        name: "Week Warrior",
        desc: "7-day streak",
        unlocked: streak >= 7,
      },
      {
        id: "bug-hunter",
        name: "Bug Hunter",
        desc: "Pass 10 challenges",
        unlocked: challengesPassed >= 10,
      },
      {
        id: "pythonista",
        name: "Pythonista",
        desc: "Complete Beginner track",
        unlocked: courseProgress.find((c) => c.slug === "beginner")?.progress === 100 || false,
      },
      {
        id: "architect",
        name: "Architect",
        desc: "Complete Advanced track",
        unlocked: courseProgress.find((c) => c.slug === "advanced")?.progress === 100 || false,
      },
      {
        id: "perfectionist",
        name: "Perfectionist",
        desc: "Score 100% on 5 challenges",
        unlocked: perfectScores >= 5,
      },
    ];

    // Weekly goal progress (lessons completed this week)
    const weekStart = new Date();
    weekStart.setDate(today.getDate() - today.getDay());
    weekStart.setHours(0, 0, 0, 0);

    const weeklyLessonsCompleted = user.progress.filter(
      (p) => p.completed && p.completedAt && p.completedAt >= weekStart
    ).length;

    const weeklyGoalLessons = Math.ceil((user.learningProfile?.weeklyGoalMinutes || 120) / 20);

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        joinedDate: user.createdAt.toISOString(),
      },
      stats: {
        lessonsCompleted,
        challengesPassed,
        exercisesCompleted,
        totalTimeSeconds,
        overallProgress: Math.round(
          (courseProgress.reduce((sum, c) => sum + c.completedLessons, 0) /
            courseProgress.reduce((sum, c) => sum + c.totalLessons, 0)) *
            100
        ) || 0,
      },
      xp: {
        total: xp,
        level,
        xpToNextLevel,
        progress: Math.round((xp / xpToNextLevel) * 100),
      },
      streak: {
        current: streak,
        longest: streak, // TODO: track longest streak separately
      },
      weeklyGoal: {
        target: weeklyGoalLessons,
        completed: weeklyLessonsCompleted,
        daysLeft: 7 - today.getDay(),
      },
      courseProgress,
      continueData,
      recentAttempts: user.assessmentAttempts.map((a) => ({
        id: a.id,
        challengeId: a.challengeId,
        topic: a.topic,
        score: a.score,
        passed: a.passed,
        passedTests: a.passedTests,
        totalTests: a.totalTests,
        createdAt: a.createdAt.toISOString(),
      })),
      achievements,
      learningProfile: user.learningProfile,
    });
  } catch (error) {
    console.error("Dashboard API error:", error);
    return NextResponse.json({ error: "Failed to load dashboard" }, { status: 500 });
  }
}
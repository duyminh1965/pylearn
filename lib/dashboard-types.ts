export type TrackColor = "emerald" | "blue" | "violet" | "slate";

export interface DashboardTrack {
  id: string;            // Course.slug
  name: string;          // Course.title
  color: TrackColor;
  progress: number;      // 0-100
  completed: number;
  total: number;
  currentLesson: string | null;
  href: string;
}

export interface DashboardAttempt {
  id: string;
  challengeId: string;
  title: string;
  topic: string;
  score: number;
  passed: boolean;
  passedTests: number;
  totalTests: number;
  createdAt: string;
}

export interface DashboardAchievement {
  id: string;
  name: string;
  desc: string;
  icon: "star" | "flame" | "trophy" | "award" | "graduation" | "sparkles" | "folder" | "target";
  unlocked: boolean;
}

export interface DashboardData {
  user: { id: string; email: string; name: string | null; joinedAt: string };
  profile: { weeklyGoalMinutes: number; preferredPace: string; focusTopics: string[] };
  stats: {
    lessonsCompleted: number;
    lessonsTotal: number;
    challengesSolved: number;
    projectsPassed: number;
    trackedMinutes: number;   // exercise time + estimated lesson time
    overallProgress: number;
    streak: number;
    longestStreak: number;
    xp: number;
    level: number;
    xpIntoLevel: number;
    xpForNextLevel: number;
  };
  weekly: {
    targetMinutes: number;
    completedMinutes: number;
    daysLeft: number;
  };
  continueLearning: {
    courseSlug: string;
    courseTitle: string;
    lessonSlug: string;
    lessonTitle: string;
    lessonIndex: number;
    lessonTotal: number;
    minutes: number;
    courseProgress: number;
  } | null;
  tracks: DashboardTrack[];
  recentAttempts: DashboardAttempt[];
  achievements: DashboardAchievement[];
  recommendation: { title: string; reason: string; href: string } | null;
  topicMastery: { topic: string; attempts: number; averageScore: number }[];
}
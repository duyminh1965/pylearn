import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, getCurrentUserId, jsonError } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const userId = (await getCurrentUser())?.id;
  if (!userId) return jsonError("Unauthorized", 401);

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true, name: true },
  });
  if (!user) return jsonError("User not found", 404);

  const profile = await prisma.learningProfile.findUnique({
    where: { userId },
  });

  return NextResponse.json({
    user,
    profile: profile ?? {
      weeklyGoalMinutes: 120,
      preferredPace: "steady",
      focusTopics: [],
    },
  });
}

export async function PUT(req: Request) {
  const userId = await getCurrentUserId();
  if (!userId) return jsonError("Unauthorized", 401);

  let body: any;
  try {
    body = await req.json();
  } catch {
    return jsonError("Invalid JSON", 400);
  }

  const { name, weeklyGoalMinutes, preferredPace, focusTopics } = body;

  // Validate
  if (name !== undefined && name !== null && typeof name !== "string") {
    return jsonError("name must be a string or null");
  }
  if (weeklyGoalMinutes !== undefined) {
    const n = Number(weeklyGoalMinutes);
    if (!Number.isInteger(n) || n < 0 || n > 10080) {
      return jsonError("weeklyGoalMinutes must be an integer between 0 and 10080");
    }
  }
  if (preferredPace !== undefined && !["casual", "steady", "intense"].includes(preferredPace)) {
    return jsonError("preferredPace must be casual, steady, or intense");
  }
  if (focusTopics !== undefined) {
    if (!Array.isArray(focusTopics) || !focusTopics.every(t => typeof t === "string")) {
      return jsonError("focusTopics must be an array of strings");
    }
  }

  // Update user name
  if (name !== undefined) {
    await prisma.user.update({
      where: { id: userId },
      data: { name: name === "" ? null : name },
    });
  }

  // Upsert profile
  await prisma.learningProfile.upsert({
    where: { userId },
    update: {
      ...(weeklyGoalMinutes !== undefined && { weeklyGoalMinutes: Number(weeklyGoalMinutes) }),
      ...(preferredPace !== undefined && { preferredPace }),
      ...(focusTopics !== undefined && { focusTopics }),
    },
    create: {
      userId,
      weeklyGoalMinutes: weeklyGoalMinutes ?? 120,
      preferredPace: preferredPace ?? "steady",
      focusTopics: focusTopics ?? [],
    },
  });

  return NextResponse.json({ ok: true });
}
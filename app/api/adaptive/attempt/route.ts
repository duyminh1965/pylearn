import { getCurrentUser, jsonError } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
const allowedTopics = new Set(["variables", "operators", "conditions", "loops", "functions", "collections"]);
export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return jsonError("Sign in to save exercise results.", 401);
  try {
    const body = await request.json();
    const topic = typeof body.topic === "string" ? body.topic : "";
    const score = Number(body.score);
    const timeSeconds = Number(body.timeSeconds ?? 0);
    if (!allowedTopics.has(topic)) return jsonError("Unknown practice topic.");
    if (!Number.isInteger(score) || score < 0 || score > 100) return jsonError("Score must be between 0 and 100.");
    if (!Number.isInteger(timeSeconds) || timeSeconds < 0 || timeSeconds > 7200) return jsonError("Invalid exercise duration.");
    const attempt = await prisma.exerciseAttempt.create({ data: { userId: user.id, topic, exerciseId: `self-check-${Date.now()}`, score, passed: score >= 70, timeSeconds } });
    return Response.json({ ok: true, attempt: { id: attempt.id, score: attempt.score, passed: attempt.passed } }, { status: 201 });
  } catch { return jsonError("Unable to save exercise result.", 500); }
}

import { NextResponse } from "next/server";
import { hash, compare } from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { getCurrentUserId, jsonError, clearSession } from "@/lib/auth";

export async function PUT(req: Request) {
  const userId = await getCurrentUserId();
  
  if (!userId) return jsonError("Unauthorized", 401);

  let body: any;
  try {
    body = await req.json();
  } catch {
    return jsonError("Invalid JSON", 400);
  }

  const { currentPassword, newPassword } = body;
  if (typeof currentPassword !== "string" || typeof newPassword !== "string") {
    return jsonError("currentPassword and newPassword are required");
  }
  if (newPassword.length < 8) {
    return jsonError("New password must be at least 8 characters");
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, passwordHash: true },
  });
  if (!user) return jsonError("User not found", 404);

  // If user signed up via OAuth (no password), require setting one
  if (user.passwordHash) {
    const valid = await compare(currentPassword, user.passwordHash);
    if (!valid) return jsonError("Current password is incorrect", 401);
  } else if (currentPassword) {
    return jsonError("No existing password to verify against");
  }

  const newHash = await hash(newPassword, 10);
  await prisma.user.update({
    where: { id: userId },
    data: { passwordHash: newHash },
  });

  // Optional: invalidate all other sessions by rotating the secret per-user
  // For simplicity, we just clear the current session so they must re-login
  await clearSession();

  return NextResponse.json({ ok: true, message: "Password updated. Please sign in again." });
}
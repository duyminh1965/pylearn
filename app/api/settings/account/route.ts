import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUserId, jsonError, clearSession } from "@/lib/auth";

export async function DELETE() {
  const userId = await getCurrentUserId();
  if (!userId) return jsonError("Unauthorized", 401);

  // Cascade delete via Prisma relations (all child records removed automatically)
  await prisma.user.delete({ where: { id: userId } });
  await clearSession();

  return NextResponse.json({ ok: true });
}
import { compare } from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createSession, jsonError } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";
    const user = await prisma.user.findUnique({ where: { email }, select: { id: true, email: true, name: true, passwordHash: true } });
    if (!user || !user.passwordHash || !(await compare(password, user.passwordHash))) return jsonError("Email or password is incorrect.", 401);
    await createSession(user.id);
    return Response.json({ user: { id: user.id, email: user.email, name: user.name } });
  } catch (error) {
    console.error("Login failed", error);
    return jsonError("Unable to sign in right now.", 500);
  }
}

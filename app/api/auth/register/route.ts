import { hash } from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createSession, jsonError } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";
    const name = typeof body.name === "string" ? body.name.trim().slice(0, 80) : null;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) 
      return jsonError("Enter a valid email address.");
    if (password.length < 10 || password.length > 128) 
      return jsonError("Password must be between 10 and 128 characters.");
    if (await prisma.user.findUnique({ where: { email }, select: { id: true } })) 
      return jsonError("An account with this email already exists.", 409);
    console.log("register", 1, email)
    const user = await prisma.user.create({ data: { email, 
      name: name || null, 
      passwordHash: await hash(password, 12) }, 
      select: { id: true, email: true, name: true } });
    console.log("register", 2, name)
    await createSession(user.id);
    return Response.json({ user }, { status: 201 });
  } catch (error) {
    console.error("Registration failed", error);
    return jsonError("Unable to create account. Check database configuration and try again.", 500);
  }
}

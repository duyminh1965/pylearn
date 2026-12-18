import { getCurrentUser } from "@/lib/auth";
export async function GET() {
  const user = await getCurrentUser() as any;   
  const longestStreak= Math["floor"]((Date.now() - user.createdAt) / 86_400_000)
  return Response.json({ user: user , longestStreak });
}

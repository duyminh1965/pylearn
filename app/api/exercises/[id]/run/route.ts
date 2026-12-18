import { NextRequest, NextResponse } from "next/server";
import { getExercise } from "../../../../../lib/exercises";
import { executePythonCode } from "../../../../../lib/runner";
//import { getExercise } from "@/lib/exercises";
//import { executePythonCode } from "@/lib/runner";

export const runtime = "nodejs"; // CRITICAL: Requires Node.js runtime

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {

     // Await the params object before using it
  const { id } = await params;
  console.log("1 id", id)

  const exercise = getExercise(id);
  if (!exercise) {
    return NextResponse.json({ error: "Exercise not found" }, { status: 404 });
  }

  const body = await request.json();
  const userCode = body.code || "";

  // Combine user code with hidden tests. 
  // If an assertion fails, Python throws an AssertionError, which is caught in stderr.
  const combinedCode = `${userCode}\n\n${exercise.hiddenTests}`;

  console.log(2, combinedCode)

  const result = await executePythonCode(combinedCode);
  console.log(3, result)

  return NextResponse.json(result);
}
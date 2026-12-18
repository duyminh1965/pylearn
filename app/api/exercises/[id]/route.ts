import { NextRequest, NextResponse } from "next/server";
import { getExercise } from "../../../../lib/exercises";
//import { getExercise } from "@/lib/exercises";

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const exercise = getExercise(params.id);
  if (!exercise) {
    return NextResponse.json({ error: "Exercise not found" }, { status: 404 });
  }
  return NextResponse.json(exercise);
}
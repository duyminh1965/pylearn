import { NextResponse } from "next/server";
import { getAllExercises } from "../../../lib/exercises";
//import { getAllExercises } from "@/lib/exercises";

export async function GET() {
  return NextResponse.json(getAllExercises());
}
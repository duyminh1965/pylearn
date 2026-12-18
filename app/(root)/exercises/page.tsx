import Link from "next/link";
import { getAllExercises } from "../../../lib/exercises";
//import { getAllExercises } from "@/lib/exercises";

export default function ExercisesPage() {
  const exercises = getAllExercises();

  const difficultyColor = (d: string) => {
    if (d === "Easy") return "text-green-600 bg-green-100";
    if (d === "Medium") return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Python Practice Exercises</h1>
      <div className="border rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold">Title</th>
              <th className="p-4 font-semibold">Difficulty</th>
            </tr>
          </thead>
          <tbody>
            {exercises.map((ex) => (
              <tr key={ex.id} className="border-b hover:bg-gray-50 transition">
                <td className="p-4">🟩</td>
                <td className="p-4">
                  <Link href={`/exercises/${ex.id}`} className="text-blue-600 hover:underline font-medium">
                    {ex.title}
                  </Link>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${difficultyColor(ex.difficulty)}`}>
                    {ex.difficulty}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
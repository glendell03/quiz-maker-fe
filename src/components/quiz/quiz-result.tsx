import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AttemptResult } from "@/features/attempt/api/attempt.types";

interface QuizResultProps {
  result: AttemptResult;
}

export function QuizResult({ result }: QuizResultProps) {
  const router = useRouter();

  return (
    <div className="container mx-auto py-8 max-w-4xl">
      <div className="mb-6">
        <Link href="/">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Quizzes
          </Button>
        </Link>
      </div>

      <div className="text-center py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Quiz Completed!
          </h1>
          <div className="text-6xl font-bold text-blue-600 mb-2">
            {Math.round((result.score / result.details.length) * 100)}%
          </div>
          <p className="text-lg text-gray-600">
            You got {result.score} out of {result.details.length} questions
            correct
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <h2 className="text-xl font-semibold mb-4">Quiz Results</h2>
          <div className="space-y-4">
            {result.details.map((detail, index: number) => (
              <div
                key={detail.questionId}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <span className="font-medium">Question {index + 1}</span>
                  <span
                    className={`px-2 py-1 rounded text-sm font-medium ${
                      detail.correct
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {detail.correct ? "Correct" : "Incorrect"}
                  </span>
                </div>
                {!detail.correct && (
                  <div className="text-sm text-gray-500">
                    Expected: {detail.expected}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <Button onClick={() => router.push("/")}>Back to Quiz List</Button>
        </div>
      </div>
    </div>
  );
}


import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { QuizTimer } from "./quiz-timer";

interface QuizHeaderProps {
  title?: string;
  description?: string;
  timeLeft?: number | null;
}

export function QuizHeader({ title, description, timeLeft }: QuizHeaderProps) {
  return (
    <div className="mb-6">
      <Link href="/">
        <Button variant="ghost" className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Quizzes
        </Button>
      </Link>

      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
          <p className="text-lg text-gray-600">{description}</p>
        </div>
        {typeof timeLeft === "number" && <QuizTimer timeLeft={timeLeft} />}
      </div>
    </div>
  );
}

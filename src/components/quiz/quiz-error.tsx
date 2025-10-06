import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";

interface QuizErrorProps {
  error: string;
  onRetry: () => void;
}

export function QuizError({ error, onRetry }: QuizErrorProps) {
  const router = useRouter();

  return (
    <div className="container mx-auto py-8 max-w-4xl">
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <AlertCircle className="h-12 w-12 text-red-500 mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Failed to Start Quiz
        </h2>
        <p className="text-gray-600 text-center mb-6">{error}</p>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => router.back()}>
            Go Back
          </Button>
          <Button onClick={onRetry}>Try Again</Button>
        </div>
      </div>
    </div>
  );
}


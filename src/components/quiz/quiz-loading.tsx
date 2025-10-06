import { Spinner } from "@/components/ui/spinner";

export function QuizLoading() {
  return (
    <div className="container mx-auto py-8 max-w-4xl">
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Spinner className="h-8 w-8 mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Starting Quiz...
        </h2>
        <p className="text-gray-600 text-center">
          Please wait while we prepare your quiz attempt.
        </p>
      </div>
    </div>
  );
}


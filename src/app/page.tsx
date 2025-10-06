import { Suspense } from "react";
import { QuizEmpty } from "@/components/quiz/quiz-empty";
import { QuizList } from "@/components/quiz/quiz-list";
import { quizKeys } from "@/features/quiz/api/quiz.keys";
import { Quiz } from "@/features/quiz/api/quiz.types";
import { listQuizOptions } from "@/features/quiz/hooks/use-list-quiz";
import { getQueryClient } from "@/lib/query-client";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { Spinner } from "@/components/ui/spinner";

export default function Home() {
  const queryClient = getQueryClient();

  void queryClient.prefetchQuery(listQuizOptions());

  const quizzes = queryClient.getQueryData<Quiz[]>(quizKeys.list);

  return (
    <div className="container mx-auto flex justify-center items-center h-dvh">
      <HydrationBoundary state={dehydrate(queryClient)}>
        {quizzes && quizzes.length === 0 ? (
          <QuizEmpty />
        ) : (
          <Suspense fallback={<Spinner />}>
            <QuizList />
          </Suspense>
        )}
      </HydrationBoundary>
    </div>
  );
}

"use client";

import { useQuizAttempt } from "@/features/attempt/hooks/use-quiz-attempt";
import { QuizResult } from "@/components/quiz/quiz-result";
import { QuizLoading } from "@/components/quiz/quiz-loading";
import { QuizError } from "@/components/quiz/quiz-error";
import { QuizHeader } from "@/components/quiz/quiz-header";
import { QuizQuestion } from "@/components/quiz/quiz-question";
import { QuizSubmitButton } from "@/components/quiz/quiz-submit-button";

interface QuizAttemptPageProps {
  quizId: number;
}

export function QuizAttemptPage({ quizId }: QuizAttemptPageProps) {
  const {
    isStarting,
    error,
    currentAttempt,
    timeLeft,
    attemptResult,
    isSubmitting,
    submittedAnswers,
    handleStartAttempt,
    handleSubmitAnswer,
    handleSubmitAttempt,
  } = useQuizAttempt(quizId);

  if (attemptResult) {
    return <QuizResult result={attemptResult} />;
  }

  if (isStarting || !currentAttempt) {
    return <QuizLoading />;
  }

  if (error) {
    return <QuizError error={error} onRetry={handleStartAttempt} />;
  }

  return (
    <div className="container mx-auto py-8 max-w-4xl">
      <QuizHeader
        title={currentAttempt.quiz.title}
        description={currentAttempt.quiz.description}
        timeLeft={timeLeft}
      />

      <div>
        <h2 className="text-2xl font-semibold mb-6">Questions</h2>
        <div className="space-y-6">
          {currentAttempt.quiz.questions.map((question, index: number) => (
            <QuizQuestion
              key={question.id}
              question={question}
              index={index}
              isAnswered={submittedAnswers.has(question.id)}
              onSubmitAnswer={handleSubmitAnswer}
            />
          ))}
        </div>

        <QuizSubmitButton
          isSubmitting={isSubmitting}
          onSubmit={handleSubmitAttempt}
        />
      </div>
    </div>
  );
}

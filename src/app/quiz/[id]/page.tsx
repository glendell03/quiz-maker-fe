import { QuizAttemptPage } from "@/app/quiz/[id]/quiz-attempt-page";

interface QuizDetailPageProps {
  params: {
    id: string;
  };
}

export default async function QuizDetailPage({ params }: QuizDetailPageProps) {
  const resolvedParams = await params;
  const quizId = parseInt(resolvedParams?.id);

  return <QuizAttemptPage quizId={quizId} />;
}

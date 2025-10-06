import { useMutation, useQueryClient } from "@tanstack/react-query";
import { questionApi } from "../api/question.api";
import { Question } from "../api/question.types";
import { questionKeys } from "../api/quiz.keys";
import { quizKeys } from "@/features/quiz/api/quiz.keys";
import { QuizWithQuestions } from "@/features/quiz/api/quiz.types";

type Context = {
    previousQuestions?: Question[];
    previousQuiz?: QuizWithQuestions;
};

export const useDeleteQuestion = () => {
    const queryClient = useQueryClient();

    return useMutation<void, Error, number, Context>({
        mutationFn: (id) => questionApi.delete(id),
        onMutate: async (id) => {
            await queryClient.cancelQueries({ queryKey: questionKeys.list() });

            const quizQueries = queryClient.getQueriesData({
                queryKey: quizKeys.list,
            });
            let targetQuizId: number | null = null;

            for (const [, quizData] of quizQueries) {
                if (Array.isArray(quizData)) {
                    for (const quiz of quizData) {
                        if (
                            quiz.questions?.some((q: Question) => q.id === id)
                        ) {
                            targetQuizId = quiz.id;
                            break;
                        }
                    }
                    if (targetQuizId) break;
                }
            }

            if (targetQuizId) {
                await queryClient.cancelQueries({
                    queryKey: quizKeys.get(targetQuizId),
                });
            }

            const previousQuestions = queryClient.getQueryData<Question[]>(
                questionKeys.list(),
            );

            const previousQuiz = targetQuizId
                ? queryClient.getQueryData<QuizWithQuestions>(
                    quizKeys.get(targetQuizId),
                )
                : undefined;

            queryClient.setQueryData<Question[]>(
                questionKeys.list(),
                (old) => old?.filter((q) => q.id !== id),
            );

            if (targetQuizId && previousQuiz) {
                queryClient.setQueryData<QuizWithQuestions>(
                    quizKeys.get(targetQuizId),
                    (old) =>
                        old
                            ? {
                                ...old,
                                questions: old.questions?.filter((q) =>
                                    q.id !== id
                                ) || [],
                            }
                            : old,
                );
            }

            return { previousQuestions, previousQuiz };
        },
        onError: (error, id, context) => {
            if (context?.previousQuestions) {
                queryClient.setQueryData(
                    questionKeys.list(),
                    context.previousQuestions,
                );
            }
            if (context?.previousQuiz) {
                const quizQueries = queryClient.getQueriesData({
                    queryKey: quizKeys.list,
                });
                let targetQuizId: number | null = null;

                for (const [, quizData] of quizQueries) {
                    if (Array.isArray(quizData)) {
                        for (const quiz of quizData) {
                            if (
                                quiz.questions?.some((q: Question) =>
                                    q.id === id
                                )
                            ) {
                                targetQuizId = quiz.id;
                                break;
                            }
                        }
                        if (targetQuizId) break;
                    }
                }

                if (targetQuizId) {
                    queryClient.setQueryData(
                        quizKeys.get(targetQuizId),
                        context.previousQuiz,
                    );
                }
            }
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: questionKeys.list() });

            queryClient.invalidateQueries({ queryKey: quizKeys.list });

            const quizQueries = queryClient.getQueriesData({
                queryKey: quizKeys.list,
            });
            for (const [, quizData] of quizQueries) {
                if (Array.isArray(quizData)) {
                    for (const quiz of quizData) {
                        queryClient.invalidateQueries({
                            queryKey: quizKeys.get(quiz.id),
                        });
                    }
                }
            }
        },
    });
};

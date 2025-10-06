import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CreateQuestion, Question } from "../api/question.types";
import { questionApi } from "../api/question.api";
import { questionKeys } from "../api/quiz.keys";
import { quizKeys } from "@/features/quiz/api/quiz.keys";
import { QuizWithQuestions } from "@/features/quiz/api/quiz.types";

type Context = {
    previousQuestions?: Question[];
    previousQuiz?: QuizWithQuestions;
};

export const useCreateQuestion = () => {
    const queryClient = useQueryClient();
    return useMutation<Question, Error, CreateQuestion, Context>({
        mutationFn: questionApi.create,
        onMutate: async (data) => {
            await queryClient.cancelQueries({ queryKey: questionKeys.list() });
            await queryClient.cancelQueries({
                queryKey: quizKeys.get(data.quizId),
            });

            const previousQuestions = queryClient.getQueryData<Question[]>(
                questionKeys.list(),
            );
            const previousQuiz = queryClient.getQueryData<QuizWithQuestions>(
                quizKeys.get(data.quizId),
            );

            const newQuestion = {
                ...data,
                id: -1,
                correctAnswer: typeof data.correctAnswer === "string"
                    ? parseInt(data.correctAnswer) || 0
                    : data.correctAnswer || 0,
            };

            queryClient.setQueryData<Question[]>(
                questionKeys.list(),
                (old) => [...(old || []), newQuestion],
            );

            queryClient.setQueryData<QuizWithQuestions>(
                quizKeys.get(data.quizId),
                (old) =>
                    old
                        ? {
                            ...old,
                            questions: [...(old.questions || []), newQuestion],
                        }
                        : old,
            );

            return { previousQuestions, previousQuiz };
        },
        onError: (error, variables, context) => {
            if (context?.previousQuestions) {
                queryClient.setQueryData(
                    questionKeys.list(),
                    context.previousQuestions,
                );
            }
            if (context?.previousQuiz) {
                queryClient.setQueryData(
                    quizKeys.get(variables.quizId),
                    context.previousQuiz,
                );
            }
        },
        onSettled: (data, error, variables) => {
            queryClient.invalidateQueries({ queryKey: questionKeys.list() });
            queryClient.invalidateQueries({
                queryKey: quizKeys.get(variables.quizId),
            });
        },
    });
};

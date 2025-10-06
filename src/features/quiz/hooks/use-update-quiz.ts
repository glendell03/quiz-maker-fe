import { useMutation, useQueryClient } from "@tanstack/react-query";
import { quizApi } from "../api/quiz.api";
import { Quiz, QuizWithQuestions, UpdateQuiz } from "../api/quiz.types";
import { quizKeys } from "../api/quiz.keys";

type Context = {
    previousQuizzes?: Quiz[];
    previousQuiz?: QuizWithQuestions;
};

export const useUpdateQuiz = () => {
    const queryClient = useQueryClient();

    return useMutation<Quiz, Error, { id: number; data: UpdateQuiz }, Context>({
        mutationFn: ({ id, data }) => quizApi.update(id, data),
        onMutate: async ({ id, data }) => {
            await queryClient.cancelQueries({ queryKey: quizKeys.list });
            await queryClient.cancelQueries({ queryKey: quizKeys.get(id) });

            const previousQuizzes = queryClient.getQueryData<Quiz[]>(
                quizKeys.list,
            );
            const previousQuiz = queryClient.getQueryData<QuizWithQuestions>(
                quizKeys.get(id),
            );

            queryClient.setQueryData<Quiz[]>(
                quizKeys.list,
                (old) =>
                    old?.map((
                        quiz,
                    ) => (quiz.id === id ? { ...quiz, ...data } : quiz)),
            );

            queryClient.setQueryData<QuizWithQuestions>(
                quizKeys.get(id),
                (old) => (old ? { ...old, ...data } : old),
            );

            return { previousQuizzes, previousQuiz };
        },
        onError: (error, variables, context) => {
            if (context?.previousQuizzes) {
                queryClient.setQueryData(
                    quizKeys.list,
                    context.previousQuizzes,
                );
            }
            if (context?.previousQuiz) {
                queryClient.setQueryData(
                    quizKeys.get(variables.id),
                    context.previousQuiz,
                );
            }
        },
        onSettled: (data, error, variables) => {
            queryClient.invalidateQueries({ queryKey: quizKeys.list });
            queryClient.invalidateQueries({
                queryKey: quizKeys.get(variables.id),
            });
        },
    });
};

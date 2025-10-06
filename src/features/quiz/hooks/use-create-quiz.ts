import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CreateQuiz, Quiz } from "../api/quiz.types";
import { quizApi } from "../api/quiz.api";
import { quizKeys } from "../api/quiz.keys";

type Context = {
    previousQuizzes?: Quiz[];
};

export const useCreateQuiz = () => {
    const queryClient = useQueryClient();
    return useMutation<Quiz, Error, CreateQuiz, Context>({
        mutationFn: quizApi.create,
        onMutate: async (data) => {
            await queryClient.cancelQueries({ queryKey: quizKeys.list });

            const previousQuizzes = queryClient.getQueryData<Quiz[]>(
                quizKeys.list,
            );

            const newQuiz = {
                ...data,
                id: -1,
                createdAt: new Date().toISOString(),
                isPublished: data.isPublished ?? false,
                timeLimitSeconds: data.timeLimitSeconds ?? 0,
            };

            queryClient.setQueryData<Quiz[]>(
                quizKeys.list,
                (old) => old ? [...old, newQuiz] : [newQuiz],
            );

            return { previousQuizzes };
        },
        onError: (error, data, context) => {
            if (context?.previousQuizzes) {
                queryClient.setQueryData(
                    quizKeys.list,
                    context.previousQuizzes,
                );
            }
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: quizKeys.list });
        },
    });
};

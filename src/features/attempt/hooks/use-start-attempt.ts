import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Attempt, StartAttempt } from "../api/attempt.types";
import { attemptApi } from "../api/attempt.api";
import { attemptKeys } from "../api/attempt.keys";
import { quizKeys } from "@/features/quiz/api/quiz.keys";

type Context = {
    previousAttempts?: Attempt[];
};

export const useStartAttempt = () => {
    const queryClient = useQueryClient();

    return useMutation<Attempt, Error, StartAttempt, Context>({
        mutationFn: attemptApi.start,
        onMutate: async (data) => {
            await queryClient.cancelQueries({ queryKey: attemptKeys.all });

            const previousAttempts = queryClient.getQueryData<Attempt[]>(
                attemptKeys.all,
            );

            return { previousAttempts };
        },
        onError: (error, data, context) => {
            if (context?.previousAttempts) {
                queryClient.setQueryData(
                    attemptKeys.all,
                    context.previousAttempts,
                );
            }
        },
        onSuccess: (data) => {
            queryClient.setQueryData(attemptKeys.get(data.id), data);
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: attemptKeys.all });
            queryClient.invalidateQueries({ queryKey: quizKeys.list });
        },
    });
};

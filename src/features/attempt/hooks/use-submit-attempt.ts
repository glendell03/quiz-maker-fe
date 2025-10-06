import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Attempt, AttemptResult } from "../api/attempt.types";
import { attemptApi } from "../api/attempt.api";
import { attemptKeys } from "../api/attempt.keys";

type Context = {
    previousAttempt?: Attempt;
};

export const useSubmitAttempt = () => {
    const queryClient = useQueryClient();

    return useMutation<AttemptResult, Error, number, Context>({
        mutationFn: (attemptId) => attemptApi.submit(attemptId),
        onMutate: async (attemptId) => {
            await queryClient.cancelQueries({
                queryKey: attemptKeys.get(attemptId),
            });

            const previousAttempt = queryClient.getQueryData<Attempt>(
                attemptKeys.get(attemptId),
            );

            return { previousAttempt };
        },
        onError: (error, attemptId, context) => {
            if (context?.previousAttempt) {
                queryClient.setQueryData(
                    attemptKeys.get(attemptId),
                    context.previousAttempt,
                );
            }
        },
        onSettled: (data, error, attemptId) => {
            queryClient.invalidateQueries({
                queryKey: attemptKeys.get(attemptId),
            });
            queryClient.invalidateQueries({ queryKey: attemptKeys.all });
        },
    });
};

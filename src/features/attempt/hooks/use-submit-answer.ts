import { useMutation } from "@tanstack/react-query";
import { SubmitAnswer } from "../api/attempt.types";
import { attemptApi } from "../api/attempt.api";

export const useSubmitAnswer = () => {
    return useMutation<void, Error, { attemptId: number; data: SubmitAnswer }>({
        mutationFn: ({ attemptId, data }) =>
            attemptApi.submitAnswer(attemptId, data),
    });
};

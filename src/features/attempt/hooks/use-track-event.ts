import { useMutation } from "@tanstack/react-query";
import { AntiCheatEvent } from "../api/attempt.types";
import { attemptApi } from "../api/attempt.api";

export const useTrackEvent = () => {
    return useMutation<
        void,
        Error,
        { attemptId: number; data: AntiCheatEvent }
    >({
        mutationFn: ({ attemptId, data }) =>
            attemptApi.trackEvent(attemptId, data),
    });
};

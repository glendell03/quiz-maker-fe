import { apiClient } from "@/lib/api/client";
import { BASE_ENDPOINTS } from "@/lib/api/endpoints";
import {
    AntiCheatEvent,
    Attempt,
    AttemptResult,
    StartAttempt,
    SubmitAnswer,
} from "./attempt.types";

export const attemptApi = {
    start: async (data: StartAttempt) =>
        apiClient.post<Attempt>(`${BASE_ENDPOINTS.ATTEMPT}`, data),

    submitAnswer: async (attemptId: number, data: SubmitAnswer) =>
        apiClient.post<void>(
            `${BASE_ENDPOINTS.ATTEMPT}/${attemptId}/answer`,
            data,
        ),

    submit: async (attemptId: number) =>
        apiClient.post<AttemptResult>(
            `${BASE_ENDPOINTS.ATTEMPT}/${attemptId}/submit`,
        ),

    trackEvent: async (attemptId: number, data: AntiCheatEvent) =>
        apiClient.post<void>(
            `${BASE_ENDPOINTS.ATTEMPT}/${attemptId}/events`,
            data,
        ),
};

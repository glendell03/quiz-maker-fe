import { apiClient } from "@/lib/api/client";
import { BASE_ENDPOINTS } from "@/lib/api/endpoints";
import { CreateQuestion, Question, UpdateQuestion } from "./question.types";

export const questionApi = {
    create: async (data: CreateQuestion) =>
        apiClient.post<Question>(
            `${BASE_ENDPOINTS.QUIZ}/${data.quizId}/questions`,
            data,
        ),
    update: async (id: number, data: UpdateQuestion) =>
        apiClient.patch<Question>(`${BASE_ENDPOINTS.QUESTION}/${id}`, data),
    delete: async (id: number) =>
        apiClient.delete<void>(`${BASE_ENDPOINTS.QUESTION}/${id}`),
};

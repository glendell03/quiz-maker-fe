import { apiClient } from "@/lib/api/client";
import { BASE_ENDPOINTS } from "@/lib/api/endpoints";
import { CreateQuiz, Quiz, QuizWithQuestions, UpdateQuiz } from "./quiz.types";

export const quizApi = {
    list: async () => apiClient.get<Quiz[]>(BASE_ENDPOINTS.QUIZ),
    create: async (data: CreateQuiz) =>
        apiClient.post<Quiz>(BASE_ENDPOINTS.QUIZ, data),
    get: async (id: number) =>
        apiClient.get<QuizWithQuestions>(`${BASE_ENDPOINTS.QUIZ}/${id}`),
    update: async (id: number, data: UpdateQuiz) =>
        apiClient.patch<Quiz>(`${BASE_ENDPOINTS.QUIZ}/${id}`, data),
};

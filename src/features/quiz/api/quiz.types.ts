import { Question } from "@/features/question/api/question.types";
import { WithRelations } from "@/lib/type-helpers";
import { z } from "zod";

export const quizSchema = z.object({
    id: z.number(),
    title: z.string(),
    description: z.string(),
    timeLimitSeconds: z.number(),
    isPublished: z.boolean(),
    createdAt: z.string(),
});

export type Quiz = z.infer<typeof quizSchema>;

export const createQuizSchema = quizSchema.omit({
    id: true,
    createdAt: true,
}).extend({
    title: z.string()
        .min(1, "Title is required")
        .min(3, "Title must be at least 3 characters")
        .max(100, "Title must be less than 100 characters")
        .trim(),
    description: z.string()
        .min(1, "Description is required")
        .min(10, "Description must be at least 10 characters")
        .max(500, "Description must be less than 500 characters")
        .trim(),
    timeLimitSeconds: z.number()
        .min(1, "Time limit must be at least 1 minute")
        .max(60, "Time limit must be less than 60 minutes")
        .optional(),
    isPublished: z.boolean().optional(),
});

export type CreateQuiz = z.infer<typeof createQuizSchema>;
export type UpdateQuiz = Partial<CreateQuiz>;

export type QuizWithQuestions = WithRelations<Quiz, { questions: Question[] }>;

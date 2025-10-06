import { z } from "zod";

export const attemptSchema = z.object({
    id: z.number(),
    quizId: z.number(),
    startedAt: z.string(),
    submittedAt: z.string().nullable(),
    score: z.number().nullable(),
    answers: z.array(z.any()).optional(),
    quiz: z.object({
        id: z.number(),
        title: z.string(),
        description: z.string(),
        timeLimitSeconds: z.number(),
        isPublished: z.boolean().optional(),
        questions: z.array(z.object({
            id: z.number(),
            quizId: z.number(),
            type: z.enum(["mcq", "code", "short"]),
            prompt: z.string(),
            options: z.array(z.string()),
            position: z.number(),
        })),
    }),
});

export type Attempt = z.infer<typeof attemptSchema>;

export const startAttemptSchema = z.object({
    quizId: z.number().positive("Quiz ID must be a positive number"),
});

export type StartAttempt = z.infer<typeof startAttemptSchema>;

export const submitAnswerSchema = z.object({
    questionId: z.number().positive("Question ID must be a positive number"),
    value: z.union([z.string(), z.number()]).refine(
        (val) => {
            if (typeof val === "string") {
                return val.trim().length > 0;
            }
            return typeof val === "number" && val >= 0;
        },
        "Answer value must be a non-empty string or non-negative number",
    ),
});

export type SubmitAnswer = z.infer<typeof submitAnswerSchema>;

export const antiCheatEventSchema = z.object({
    event: z.string().min(1, "Event type is required"),
});

export type AntiCheatEvent = z.infer<typeof antiCheatEventSchema>;

export const attemptResultSchema = z.object({
    score: z.number(),
    details: z.array(
        z.object({
            questionId: z.number(),
            correct: z.boolean(),
            expected: z.string(),
        }),
    ),
});

export type AttemptResult = z.infer<typeof attemptResultSchema>;

export const attemptWithQuizSchema = attemptSchema.extend({
    quiz: z.object({
        id: z.number(),
        title: z.string(),
        description: z.string(),
        timeLimitSeconds: z.number(),
        isPublished: z.boolean(),
        createdAt: z.string(),
    }),
});

export type AttemptWithQuiz = z.infer<typeof attemptWithQuizSchema>;

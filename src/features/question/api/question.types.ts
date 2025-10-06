import { z } from "zod";

export const questionSchema = z.object({
    id: z.number(),
    quizId: z.number(),
    type: z.enum(["mcq", "code", "short"]),
    prompt: z.string(),
    options: z.array(z.string()),
    correctAnswer: z.number(),
    position: z.number(),
});

export type Question = z.infer<typeof questionSchema>;

export const createQuestionSchema = questionSchema.omit({
    id: true,
    createdAt: true,
}).extend({
    quizId: z.number().positive("Quiz ID must be a positive number"),
    type: z.enum(["mcq", "code", "short"], {
        message: "Question type must be MCQ, Code, or Short Answer",
    }),
    prompt: z.string()
        .min(1, "Question prompt is required")
        .min(10, "Question prompt must be at least 10 characters")
        .max(1000, "Question prompt must be less than 1000 characters")
        .trim(),
    options: z.array(z.string().trim().min(1, "Option cannot be empty"))
        .min(2, "MCQ questions must have at least 2 options")
        .max(6, "MCQ questions cannot have more than 6 options"),
    correctAnswer: z.union([z.number(), z.string()]).optional()
        .refine((val) => {
            if (val === undefined) return true;
            if (typeof val === "number") {
                return Number.isInteger(val) && val >= 0;
            }
            return typeof val === "string" && val.trim().length > 0;
        }, "Correct answer must be a valid number or non-empty string"),
    position: z.number()
        .int("Position must be an integer")
        .min(1, "Position must be at least 1")
        .max(100, "Position cannot exceed 100"),
}).refine((data) => {
    if (data.type === "mcq") {
        return typeof data.correctAnswer === "number" &&
            data.correctAnswer < data.options.length;
    }
    if (data.type === "short") {
        return typeof data.correctAnswer === "string" &&
            data.correctAnswer.trim().length > 0;
    }
    // if (data.type === "code") {
    //     return true;
    // }
    return true;
}, {
    message: "Correct answer must match question type requirements",
    path: ["correctAnswer"],
}).refine((data) => {
    if (data.type === "mcq") {
        return data.options.every((option) => option.trim().length > 0);
    }
    return true;
}, {
    message: "All options must be filled",
    path: ["options"],
});

export type CreateQuestion = z.infer<typeof createQuestionSchema>;
export type UpdateQuestion = Partial<CreateQuestion>;

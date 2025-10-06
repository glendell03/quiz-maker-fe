export const quizKeys = {
    list: ["quizzes"] as const,
    get: (id: number) => [...quizKeys.list, id] as const,
};

export const attemptKeys = {
    all: ["attempts"] as const,
    get: (id: number) => [...attemptKeys.all, id] as const,
};

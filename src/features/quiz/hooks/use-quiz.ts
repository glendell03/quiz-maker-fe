import {
    queryOptions,
    useQuery,
    useSuspenseQuery,
} from "@tanstack/react-query";
import { quizKeys } from "../api/quiz.keys";
import { quizApi } from "../api/quiz.api";

export const quizOptions = (id: number) =>
    queryOptions({
        queryKey: quizKeys.get(id),
        queryFn: () => quizApi.get(id),
    });

export const useQuiz = (id: number) => {
    return useQuery({
        ...quizOptions(id),
    });
};

export const useQuizSuspense = (id: number) => {
    return useSuspenseQuery({
        ...quizOptions(id),
    });
};

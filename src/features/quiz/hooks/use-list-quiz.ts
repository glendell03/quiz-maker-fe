import {
    queryOptions,
    useQuery,
    useSuspenseQuery,
} from "@tanstack/react-query";
import { quizKeys } from "../api/quiz.keys";
import { quizApi } from "../api/quiz.api";

export const listQuizOptions = () =>
    queryOptions({
        queryKey: quizKeys.list,
        queryFn: () => quizApi.list(),
    });

export const useListQuiz = () => {
    return useQuery({
        ...listQuizOptions(),
    });
};

export const useListQuizSuspense = () => {
    return useSuspenseQuery({
        ...listQuizOptions(),
    });
};

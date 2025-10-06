import { useCallback, useEffect, useState } from "react";
import { useStartAttempt } from "./use-start-attempt";
import { useSubmitAttempt } from "./use-submit-attempt";
import { useSubmitAnswer } from "./use-submit-answer";
import { Attempt, AttemptResult } from "../api/attempt.types";

export function useQuizAttempt(quizId: number) {
    const startAttemptMutation = useStartAttempt();
    const submitAttemptMutation = useSubmitAttempt();
    const submitAnswerMutation = useSubmitAnswer();

    const [isStarting, setIsStarting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [currentAttempt, setCurrentAttempt] = useState<Attempt | null>(null);
    const [timeLeft, setTimeLeft] = useState<number | null>(null);
    const [attemptResult, setAttemptResult] = useState<AttemptResult | null>(
        null,
    );
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submittedAnswers, setSubmittedAnswers] = useState<Set<number>>(
        new Set(),
    );

    const handleStartAttempt = useCallback(async () => {
        setIsStarting(true);
        setError(null);

        try {
            const newAttempt = await startAttemptMutation.mutateAsync({
                quizId,
            });
            setCurrentAttempt(newAttempt);
            setIsStarting(false);

            if (newAttempt.quiz.timeLimitSeconds > 0) {
                setTimeLeft(newAttempt.quiz.timeLimitSeconds);
            }
        } catch {
            setError("Failed to start quiz attempt. Please try again.");
            setIsStarting(false);
        }
    }, [quizId, startAttemptMutation]);

    const handleSubmitAnswer = useCallback(
        async (questionId: number, value: string | number) => {
            if (!currentAttempt) return;

            try {
                await submitAnswerMutation.mutateAsync({
                    attemptId: currentAttempt.id,
                    data: { questionId, value },
                });
                setSubmittedAnswers((prev) => new Set([...prev, questionId]));
            } catch (error) {
                console.error("Failed to submit answer:", error);
            }
        },
        [currentAttempt, submitAnswerMutation],
    );

    const handleSubmitAttempt = useCallback(async () => {
        if (!currentAttempt) return;

        setIsSubmitting(true);
        setError(null);

        try {
            const result = await submitAttemptMutation.mutateAsync(
                currentAttempt.id,
            );
            setAttemptResult(result);
            setIsSubmitting(false);
        } catch {
            setError("Failed to submit quiz attempt. Please try again.");
            setIsSubmitting(false);
        }
    }, [currentAttempt, submitAttemptMutation]);

    useEffect(() => {
        if (!currentAttempt && !isStarting) {
            handleStartAttempt();
        }
    }, [handleStartAttempt, currentAttempt, isStarting]);

    useEffect(() => {
        if (timeLeft && timeLeft > 0) {
            const timer = setTimeout(() => {
                setTimeLeft(timeLeft - 1);
            }, 1000);
            return () => clearTimeout(timer);
        } else if (timeLeft === 0 && currentAttempt && !attemptResult) {
            handleSubmitAttempt();
        }
    }, [timeLeft, currentAttempt, attemptResult, handleSubmitAttempt]);

    return {
        isStarting,
        error,
        currentAttempt,
        timeLeft,
        attemptResult,
        isSubmitting,
        submittedAnswers,
        handleStartAttempt,
        handleSubmitAnswer,
        handleSubmitAttempt,
    };
}


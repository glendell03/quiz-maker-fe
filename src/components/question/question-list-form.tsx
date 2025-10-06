"use client";

import { useState, useCallback, useMemo, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { QuestionTypeSelector } from "./question-type-selector";
import { QuestionMCQForm } from "./question-mcq-form";
import { QuestionCodeForm } from "./question-code-form";
import { QuestionShortForm } from "./question-short-form";

type QuestionMCQFormProps = React.ComponentProps<typeof QuestionMCQForm>;
type QuestionCodeFormProps = React.ComponentProps<typeof QuestionCodeForm>;
type QuestionShortFormProps = React.ComponentProps<typeof QuestionShortForm>;
import { useCreateQuestion } from "@/features/question/hooks/use-create-question";
import { useUpdateQuestion } from "@/features/question/hooks/use-update-question";
import { useDeleteQuestion } from "@/features/question/hooks/use-delete-question";
import { useQuiz } from "@/features/quiz/hooks/use-quiz";

interface Question {
  id: string;
  type: "mcq" | "code" | "short";
  prompt: string;
  options?: string[];
  correctAnswer?: number | string;
  position: number;
}

interface QuestionListFormProps {
  quizId: number;
  onSuccess?: () => void;
  showExisting?: boolean;
}

export const QuestionListForm = ({
  quizId,
  onSuccess,
  showExisting = false,
}: QuestionListFormProps) => {
  const { mutateAsync: createQuestion, isPending: isCreating } =
    useCreateQuestion();
  const { mutateAsync: updateQuestionMutation, isPending: isUpdating } =
    useUpdateQuestion();
  const { mutateAsync: deleteQuestionMutation, isPending: isDeleting } =
    useDeleteQuestion();
  const [questions, setQuestions] = useState<Question[]>([]);
  const { data: quizWithQuestions, isLoading } = useQuiz(quizId);

  const isPending = isCreating || isUpdating || isDeleting;

  useEffect(() => {
    if (showExisting && quizWithQuestions?.questions) {
      const existingQuestions: Question[] = quizWithQuestions.questions.map(
        (q) => ({
          id: `existing-${q.id}`,
          type: q.type,
          prompt: q.prompt,
          position: q.position,
          options: q.options || [],
          correctAnswer: q.correctAnswer,
        })
      );
      setQuestions(existingQuestions);
    }
  }, [showExisting, quizWithQuestions]);

  const generateId = useCallback(
    () => Math.random().toString(36).substr(2, 9),
    []
  );

  const addQuestion = useCallback(
    (type: "mcq" | "code" | "short") => {
      const newQuestion: Question = {
        id: generateId(),
        type,
        prompt: "",
        position: questions.length + 1,
        ...(type === "mcq" && { options: ["", ""], correctAnswer: 0 }),
        ...(type === "short" && { correctAnswer: "" }),
      };
      setQuestions([...questions, newQuestion]);
    },
    [questions, generateId]
  );

  const updateQuestion = useCallback(
    (id: string, updatedQuestion: Partial<Question>) => {
      setQuestions(
        questions.map((q) => (q.id === id ? { ...q, ...updatedQuestion } : q))
      );
    },
    [questions]
  );

  const removeQuestion = useCallback(
    async (id: string) => {
      const isExistingQuestion = id.startsWith("existing-");

      if (isExistingQuestion) {
        const originalId = parseInt(id.replace("existing-", ""));
        try {
          await deleteQuestionMutation(originalId);
          const newQuestions = questions.filter((q) => q.id !== id);
          const reorderedQuestions = newQuestions.map((q, index) => ({
            ...q,
            position: index + 1,
          }));
          setQuestions(reorderedQuestions);
        } catch (error) {
          console.error("Failed to delete question:", error);
          alert("Failed to delete question. Please try again.");
        }
      } else {
        const newQuestions = questions.filter((q) => q.id !== id);
        const reorderedQuestions = newQuestions.map((q, index) => ({
          ...q,
          position: index + 1,
        }));
        setQuestions(reorderedQuestions);
      }
    },
    [questions, deleteQuestionMutation]
  );

  const submitAllQuestions = useCallback(async () => {
    if (questions.length === 0) {
      return;
    }

    const validQuestions = questions.filter((q) => {
      if (!q.prompt.trim()) return false;
      if (q.type === "mcq" && (!q.options || q.options.length < 2))
        return false;
      if (
        q.type === "short" &&
        (!q.correctAnswer || (q.correctAnswer as string).trim() === "")
      )
        return false;
      return true;
    });

    if (validQuestions.length !== questions.length) {
      alert("Please fill in all required fields for each question.");
      return;
    }

    try {
      const questionPromises = validQuestions.map((question) => {
        const isExistingQuestion = question.id.startsWith("existing-");

        if (isExistingQuestion) {
          const originalId = parseInt(question.id.replace("existing-", ""));
          const updateData = {
            type: question.type,
            prompt: question.prompt,
            position: question.position,
            options: question.type === "mcq" ? question.options || [] : [],
            correctAnswer:
              question.type === "mcq"
                ? (question.correctAnswer as number)
                : question.type === "short"
                ? (question.correctAnswer as string)
                : undefined,
          };
          return updateQuestionMutation({ id: originalId, data: updateData });
        } else {
          const questionData: {
            quizId: number;
            type: "mcq" | "code" | "short";
            prompt: string;
            position: number;
            options: string[];
            correctAnswer?: number | string;
          } = {
            quizId,
            type: question.type,
            prompt: question.prompt,
            position: question.position,
            options: question.type === "mcq" ? question.options || [] : [],
          };

          if (question.type === "mcq") {
            questionData.correctAnswer = question.correctAnswer as number;
          } else if (question.type === "short") {
            questionData.correctAnswer = question.correctAnswer as string;
          }

          return createQuestion(questionData);
        }
      });

      await Promise.all(questionPromises);

      setQuestions([]);
      onSuccess?.();
    } catch (error) {
      console.error("Error creating questions:", error);
      alert("Failed to create questions. Please try again.");
    }
  }, [questions, quizId, createQuestion, updateQuestionMutation, onSuccess]);

  const questionComponents = useMemo(
    () =>
      questions.map((question) => {
        switch (question.type) {
          case "mcq":
            return (
              <QuestionMCQForm
                key={question.id}
                question={question as QuestionMCQFormProps["question"]}
                onUpdate={(updated) => updateQuestion(question.id, updated)}
                onRemove={() => removeQuestion(question.id)}
              />
            );
          case "code":
            return (
              <QuestionCodeForm
                key={question.id}
                question={question as QuestionCodeFormProps["question"]}
                onUpdate={(updated) => updateQuestion(question.id, updated)}
                onRemove={() => removeQuestion(question.id)}
              />
            );
          case "short":
            return (
              <QuestionShortForm
                key={question.id}
                question={question as QuestionShortFormProps["question"]}
                onUpdate={(updated) => updateQuestion(question.id, updated)}
                onRemove={() => removeQuestion(question.id)}
              />
            );
          default:
            return null;
        }
      }),
    [questions, updateQuestion, removeQuestion]
  );

  const submitButtonText = useMemo(() => {
    const isEditMode = showExisting;
    const actionText = isEditMode ? "Save" : "Create";

    if (isPending) {
      return (
        <>
          <Spinner />
          {actionText}ing {questions.length} Question
          {questions.length > 1 ? "s" : ""}
        </>
      );
    }
    return `${actionText} ${questions.length} Question${
      questions.length > 1 ? "s" : ""
    }`;
  }, [isPending, questions.length, showExisting]);

  if (showExisting && isLoading) {
    return (
      <div className="flex justify-center py-8">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">{questionComponents}</div>

      <QuestionTypeSelector onSelectType={addQuestion} />

      {questions.length > 0 && (
        <div className="flex gap-3 pt-4 border-t">
          <Button
            onClick={submitAllQuestions}
            disabled={isPending}
            className="flex-1"
          >
            {submitButtonText}
          </Button>
        </div>
      )}
    </div>
  );
};

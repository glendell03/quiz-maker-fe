"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";

dayjs.extend(duration);
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Spinner } from "@/components/ui/spinner";
import {
  createQuizSchema,
  type CreateQuiz,
  type Quiz,
} from "@/features/quiz/api/quiz.types";
import { useCreateQuiz } from "@/features/quiz/hooks/use-create-quiz";
import { useUpdateQuiz } from "@/features/quiz/hooks/use-update-quiz";
import { useCallback } from "react";

interface QuizCreateFormProps {
  onSuccess?: (quizId?: number) => void;
  quiz?: Quiz;
  mode?: "create" | "edit";
}

export const QuizCreateForm = ({
  onSuccess,
  quiz,
  mode = "create",
}: QuizCreateFormProps) => {
  const { mutate: createQuiz, isPending: isCreating } = useCreateQuiz();
  const { mutate: updateQuiz, isPending: isUpdating } = useUpdateQuiz();

  const isPending = isCreating || isUpdating;
  const isEditMode = mode === "edit" && quiz;

  const form = useForm<CreateQuiz>({
    resolver: zodResolver(createQuizSchema),
    defaultValues: {
      title: isEditMode ? quiz.title : "",
      description: isEditMode ? quiz.description : "",
      timeLimitSeconds:
        isEditMode && quiz.timeLimitSeconds
          ? Math.floor(quiz.timeLimitSeconds / 60)
          : undefined,
      isPublished: isEditMode ? quiz.isPublished : false,
    },
  });

  const onSubmit = useCallback(
    (values: CreateQuiz) => {
      const processedValues = {
        ...values,
        timeLimitSeconds: values.timeLimitSeconds
          ? dayjs.duration(values.timeLimitSeconds, "minutes").asSeconds()
          : undefined,
      };

      if (isEditMode) {
        updateQuiz(
          { id: quiz.id, data: processedValues },
          {
            onSuccess: () => {
              onSuccess?.(quiz.id);
            },
          }
        );
      } else {
        createQuiz(processedValues, {
          onSuccess: (data) => {
            form.reset();
            onSuccess?.(data.id);
          },
        });
      }
    },
    [isEditMode, quiz, createQuiz, updateQuiz, form, onSuccess]
  );

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="JavaScript Basics" {...field} />
              </FormControl>
              <FormDescription>The name of your quiz</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Test your knowledge of JavaScript fundamentals"
                  className="resize-none"
                  rows={4}
                  {...field}
                />
              </FormControl>
              <FormDescription>
                A brief description of what this quiz covers
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="timeLimitSeconds"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Time Limit (minutes)</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="30"
                  {...field}
                  onChange={(e) => {
                    const value = e.target.value;
                    field.onChange(value ? Number(value) : undefined);
                  }}
                  value={field.value ?? ""}
                />
              </FormControl>
              <FormDescription>
                Optional time limit in minutes (e.g., 30 minutes)
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="isPublished"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between">
              <div className="space-y-0.5">
                <FormLabel className="text-base">
                  Make this quiz available for attempts
                </FormLabel>
              </div>
              <FormControl>
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
            </FormItem>
          )}
        />

        <div className="flex gap-3">
          <Button type="submit" disabled={isPending} className="flex-1">
            {isPending ? (
              <>
                <Spinner />
                {isEditMode ? "Updating" : "Creating"}
              </>
            ) : isEditMode ? (
              "Update Quiz"
            ) : (
              "Create Quiz"
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
};

"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState, useCallback, useMemo } from "react";
import { Plus, Trash2 } from "lucide-react";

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
import { Spinner } from "@/components/ui/spinner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  createQuestionSchema,
  type CreateQuestion,
} from "@/features/question/api/question.types";
import { useCreateQuestion } from "@/features/question/hooks/use-create-question";

interface QuestionCreateFormProps {
  quizId: number;
  onSuccess?: () => void;
}

export const QuestionCreateForm = ({
  quizId,
  onSuccess,
}: QuestionCreateFormProps) => {
  const { mutate, isPending } = useCreateQuestion();
  const [questionType, setQuestionType] = useState<"mcq" | "code" | "short">(
    "mcq"
  );

  const form = useForm<CreateQuestion>({
    resolver: zodResolver(createQuestionSchema),
    defaultValues: {
      quizId,
      type: "mcq",
      prompt: "",
      options: ["", ""],
      correctAnswer: 0,
      position: 1,
    },
  });

  const [options, setOptions] = useState<string[]>(["", ""]);

  const onSubmit = useCallback(
    (values: CreateQuestion) => {
      const processedValues: CreateQuestion = {
        ...values,
        options:
          values.type === "mcq"
            ? options.filter((option) => option.trim() !== "")
            : [],
      };

      mutate(processedValues, {
        onSuccess: () => {
          form.reset({
            quizId,
            type: "mcq",
            prompt: "",
            options: ["", ""],
            correctAnswer: 0,
            position: 1,
          });
          setOptions(["", ""]);
          setQuestionType("mcq");
          onSuccess?.();
        },
      });
    },
    [options, mutate, form, quizId, onSuccess]
  );

  const handleTypeChange = useCallback(
    (type: "mcq" | "code" | "short") => {
      setQuestionType(type);
      form.setValue("type", type);

      if (type === "mcq") {
        setOptions(["", ""]);
        form.setValue("correctAnswer", 0);
      } else {
        setOptions([]);
        form.setValue("correctAnswer", 0);
      }
    },
    [form]
  );

  const addOption = useCallback(() => {
    setOptions([...options, ""]);
  }, [options]);

  const removeOption = useCallback(
    (index: number) => {
      if (options.length > 2) {
        const newOptions = options.filter((_, i) => i !== index);
        setOptions(newOptions);
        const currentCorrectAnswer = form.getValues("correctAnswer");
        if (
          typeof currentCorrectAnswer === "number" &&
          currentCorrectAnswer >= index
        ) {
          form.setValue("correctAnswer", Math.max(0, currentCorrectAnswer - 1));
        }
      }
    },
    [options, form]
  );

  const updateOption = useCallback(
    (index: number, value: string) => {
      const newOptions = [...options];
      newOptions[index] = value;
      setOptions(newOptions);
    },
    [options]
  );

  const optionComponents = useMemo(
    () =>
      options.map((option, index) => (
        <div key={index} className="flex items-center gap-2">
          <FormItem className="flex-1">
            <FormControl>
              <Input
                placeholder={`Option ${index + 1}`}
                value={option}
                onChange={(e) => updateOption(index, e.target.value)}
              />
            </FormControl>
          </FormItem>
          {options.length > 2 && (
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => removeOption(index)}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="size-4" />
            </Button>
          )}
        </div>
      )),
    [options, updateOption, removeOption]
  );

  const selectOptions = useMemo(
    () =>
      options.map((_, index) => (
        <SelectItem key={index} value={index.toString()}>
          Option {index + 1}
        </SelectItem>
      )),
    [options]
  );

  const submitButtonContent = useMemo(() => {
    if (isPending) {
      return (
        <>
          <Spinner />
          Creating Question
        </>
      );
    }
    return "Create Question";
  }, [isPending]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Question Type</FormLabel>
              <Select
                onValueChange={handleTypeChange}
                defaultValue={field.value}
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select question type" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="mcq">Multiple Choice</SelectItem>
                  <SelectItem value="code">Code Question</SelectItem>
                  <SelectItem value="short">Short Answer</SelectItem>
                </SelectContent>
              </Select>
              <FormDescription>
                Choose the type of question you want to create
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="prompt"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Question Prompt</FormLabel>
              <FormControl>
                <Textarea
                  placeholder={
                    questionType === "mcq"
                      ? "What is the capital of France?"
                      : questionType === "code"
                      ? "Write a function that returns the sum of two numbers"
                      : "Explain the concept of closures in JavaScript"
                  }
                  className="resize-none"
                  rows={4}
                  {...field}
                />
              </FormControl>
              <FormDescription>
                {questionType === "mcq"
                  ? "Enter your multiple choice question"
                  : questionType === "code"
                  ? "Describe the coding challenge or problem"
                  : "Enter your short answer question"}
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {questionType === "mcq" && (
          <>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <FormLabel>Answer Options</FormLabel>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addOption}
                  className="gap-2"
                >
                  <Plus className="size-4" />
                  Add Option
                </Button>
              </div>

              {optionComponents}
            </div>

            <FormField
              control={form.control}
              name="correctAnswer"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Correct Answer</FormLabel>
                  <Select
                    onValueChange={(value) => field.onChange(Number(value))}
                    value={field.value?.toString()}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select correct answer" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>{selectOptions}</SelectContent>
                  </Select>
                  <FormDescription>
                    Select which option is the correct answer
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </>
        )}

        {questionType === "short" && (
          <FormField
            control={form.control}
            name="correctAnswer"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Correct Answer</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter the expected answer"
                    value={typeof field.value === "string" ? field.value : ""}
                    onChange={(e) => field.onChange(e.target.value)}
                  />
                </FormControl>
                <FormDescription>
                  Enter the expected answer for this short answer question
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <FormField
          control={form.control}
          name="position"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Position</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  min="1"
                  placeholder="1"
                  {...field}
                  onChange={(e) => {
                    const value = e.target.value;
                    field.onChange(value ? Number(value) : 1);
                  }}
                />
              </FormControl>
              <FormDescription>
                The order this question should appear in the quiz
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex gap-3">
          <Button type="submit" disabled={isPending} className="flex-1">
            {submitButtonContent}
          </Button>
        </div>
      </form>
    </Form>
  );
};

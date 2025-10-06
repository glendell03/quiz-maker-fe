"use client";

import { useState, useCallback, useMemo } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

interface QuestionMCQFormProps {
  question: {
    id: string;
    type: "mcq";
    prompt: string;
    options: string[];
    correctAnswer: number;
    position: number;
  };
  onUpdate: (question: Partial<QuestionMCQFormProps["question"]>) => void;
  onRemove: () => void;
}

export const QuestionMCQForm = ({
  question,
  onUpdate,
  onRemove,
}: QuestionMCQFormProps) => {
  const [options, setOptions] = useState<string[]>(
    question.options.length > 0 ? question.options : ["", ""]
  );

  const addOption = useCallback(() => {
    const newOptions = [...options, ""];
    setOptions(newOptions);
    onUpdate({ ...question, options: newOptions });
  }, [options, question, onUpdate]);

  const removeOption = useCallback(
    (index: number) => {
      if (options.length > 2) {
        const newOptions = options.filter((_, i) => i !== index);
        setOptions(newOptions);
        const newCorrectAnswer =
          question.correctAnswer >= index
            ? Math.max(0, question.correctAnswer - 1)
            : question.correctAnswer;
        onUpdate({
          ...question,
          options: newOptions,
          correctAnswer: newCorrectAnswer,
        });
      }
    },
    [options, question, onUpdate]
  );

  const updateOption = useCallback(
    (index: number, value: string) => {
      const newOptions = [...options];
      newOptions[index] = value;
      setOptions(newOptions);
      onUpdate({ ...question, options: newOptions });
    },
    [options, question, onUpdate]
  );

  const updatePrompt = useCallback(
    (value: string) => {
      onUpdate({ ...question, prompt: value });
    },
    [question, onUpdate]
  );

  const updateCorrectAnswer = useCallback(
    (value: number) => {
      onUpdate({ ...question, correctAnswer: value });
    },
    [question, onUpdate]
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

  return (
    <div className="border rounded-lg p-4 space-y-4 bg-card">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">
          MCQ Question
        </span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onRemove}
          className="text-destructive hover:text-destructive"
        >
          <Trash2 className="size-4" />
        </Button>
      </div>

      <div className="space-y-2">
        <Label>Question Prompt</Label>
        <Textarea
          placeholder="What is the capital of France?"
          value={question.prompt}
          onChange={(e) => updatePrompt(e.target.value)}
          className="resize-none"
          rows={3}
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Answer Options</Label>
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

        {options.map((option, index) => (
          <div key={index} className="flex items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground w-8">
              {index + 1}.
            </span>
            <Input
              placeholder={`Option ${index + 1}`}
              value={option}
              onChange={(e) => updateOption(index, e.target.value)}
              className="flex-1"
            />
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
        ))}
      </div>

      <div className="space-y-2">
        <Label>Correct Answer</Label>
        <Select
          value={question.correctAnswer.toString()}
          onValueChange={(value) => updateCorrectAnswer(Number(value))}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select correct answer" />
          </SelectTrigger>
          <SelectContent>{selectOptions}</SelectContent>
        </Select>
      </div>
    </div>
  );
};

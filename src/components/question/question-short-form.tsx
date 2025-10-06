"use client";

import { useCallback } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface QuestionShortFormProps {
  question: {
    id: string;
    type: "short";
    prompt: string;
    correctAnswer: string;
    position: number;
  };
  onUpdate: (question: Partial<QuestionShortFormProps["question"]>) => void;
  onRemove: () => void;
}

export const QuestionShortForm = ({
  question,
  onUpdate,
  onRemove,
}: QuestionShortFormProps) => {
  const updatePrompt = useCallback(
    (value: string) => {
      onUpdate({ ...question, prompt: value });
    },
    [question, onUpdate]
  );

  const updateCorrectAnswer = useCallback(
    (value: string) => {
      onUpdate({ ...question, correctAnswer: value });
    },
    [question, onUpdate]
  );

  return (
    <div className="border rounded-lg p-4 space-y-4 bg-card">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">
          Short Answer Question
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
          placeholder="Explain the concept of closures in JavaScript"
          value={question.prompt}
          onChange={(e) => updatePrompt(e.target.value)}
          className="resize-none"
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label>Correct Answer</Label>
        <Input
          placeholder="Enter the expected answer"
          value={question.correctAnswer}
          onChange={(e) => updateCorrectAnswer(e.target.value)}
        />
      </div>
    </div>
  );
};

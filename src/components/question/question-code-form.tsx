"use client";

import { useCallback } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface QuestionCodeFormProps {
  question: {
    id: string;
    type: "code";
    prompt: string;
    position: number;
  };
  onUpdate: (question: Partial<QuestionCodeFormProps["question"]>) => void;
  onRemove: () => void;
}

export const QuestionCodeForm = ({
  question,
  onUpdate,
  onRemove,
}: QuestionCodeFormProps) => {
  const updatePrompt = useCallback(
    (value: string) => {
      onUpdate({ ...question, prompt: value });
    },
    [question, onUpdate]
  );

  return (
    <div className="border rounded-lg p-4 space-y-4 bg-card">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">
          Code Question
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
          placeholder="Write a function that returns the sum of two numbers"
          value={question.prompt}
          onChange={(e) => updatePrompt(e.target.value)}
          className="resize-none"
          rows={4}
        />
      </div>
    </div>
  );
};

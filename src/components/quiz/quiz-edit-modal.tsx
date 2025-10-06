"use client";

import { useState } from "react";
import { Quiz } from "@/features/quiz/api/quiz.types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { QuizCreateForm } from "./quiz-create-form";

interface QuizEditModalProps {
  quiz: Quiz;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const QuizEditModal = ({
  quiz,
  open,
  onOpenChange,
}: QuizEditModalProps) => {
  const handleSuccess = () => {
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Quiz</DialogTitle>
          <DialogDescription>
            Update the details below to modify your quiz.
          </DialogDescription>
        </DialogHeader>
        <QuizCreateForm quiz={quiz} mode="edit" onSuccess={handleSuccess} />
      </DialogContent>
    </Dialog>
  );
};

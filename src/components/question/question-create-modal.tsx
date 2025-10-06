"use client";

import { useState, useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { QuestionListForm } from "./question-list-form";

interface QuestionCreateModalProps {
  quizId: number;
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const QuestionCreateModal = ({
  quizId,
  trigger,
  open,
  onOpenChange,
}: QuestionCreateModalProps) => {
  const [internalOpen, setInternalOpen] = useState(false);

  const isOpen = open !== undefined ? open : internalOpen;
  const setIsOpen = onOpenChange || setInternalOpen;

  const handleSuccess = useCallback(() => {
    if (onOpenChange) {
      onOpenChange(false);
    } else {
      setIsOpen(false);
    }
  }, [onOpenChange, setIsOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <div className="">
          <DialogHeader>
            <DialogTitle>Add New Question</DialogTitle>
            <DialogDescription>
              Add questions to your quiz. Click the &quot;+&quot; button to
              select question types and build your quiz.
            </DialogDescription>
          </DialogHeader>
          <QuestionListForm quizId={quizId} onSuccess={handleSuccess} />
        </div>
      </DialogContent>
    </Dialog>
  );
};

"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { QuizCreateForm } from "./quiz-create-form";
import { QuestionCreateModal } from "@/components/question/question-create-modal";

export const QuizCreate = () => {
  const [open, setOpen] = useState(false);
  const [questionModalOpen, setQuestionModalOpen] = useState(false);
  const [createdQuizId, setCreatedQuizId] = useState<number | null>(null);

  const handleQuizSuccess = (quizId?: number) => {
    if (quizId) {
      setCreatedQuizId(quizId);
      setOpen(false);
      setQuestionModalOpen(true);
    } else {
      setOpen(false);
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button>
            <Plus className="h-4 w-4" />
            Create Quiz
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Quiz</DialogTitle>
            <DialogDescription>
              Fill in the details below to create a new quiz. You can add
              questions after creation.
            </DialogDescription>
          </DialogHeader>
          <QuizCreateForm onSuccess={handleQuizSuccess} />
        </DialogContent>
      </Dialog>

      {createdQuizId && (
        <QuestionCreateModal
          quizId={createdQuizId}
          open={questionModalOpen}
          onOpenChange={setQuestionModalOpen}
        />
      )}
    </>
  );
};

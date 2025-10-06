"use client";

import { Quiz } from "@/features/quiz/api/quiz.types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { QuestionListForm } from "@/components/question/question-list-form";

interface EditQuestionsModalProps {
  quiz: Quiz;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const EditQuestionsModal = ({
  quiz,
  open,
  onOpenChange,
}: EditQuestionsModalProps) => {
  const handleSuccess = () => {
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Questions for &quot;{quiz.title}&quot;</DialogTitle>
          <DialogDescription>
            Manage and edit the questions in this quiz. You can add new
            questions, edit existing ones, or remove questions.
          </DialogDescription>
        </DialogHeader>
        <QuestionListForm
          quizId={quiz.id}
          onSuccess={handleSuccess}
          showExisting={true}
        />
      </DialogContent>
    </Dialog>
  );
};

"use client";

import { useRouter } from "next/navigation";
import { Quiz } from "@/features/quiz/api/quiz.types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Play, Clock, FileText } from "lucide-react";

interface StartAttemptModalProps {
  quiz: Quiz;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function StartAttemptModal({
  quiz,
  open,
  onOpenChange,
}: StartAttemptModalProps) {
  const router = useRouter();

  const handleStartAttempt = () => {
    onOpenChange(false);
    router.push(`/quiz/${quiz.id}?start=true`);
  };

  const formatTimeLimit = (timeLimitSeconds: number | null) => {
    if (!timeLimitSeconds) return "No time limit";

    const minutes = Math.floor(timeLimitSeconds / 60);
    const seconds = timeLimitSeconds % 60;

    let result = "";
    if (minutes > 0) result += `${minutes}m `;
    if (seconds > 0) result += `${seconds}s`;

    return result.trim();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Play className="h-5 w-5" />
            Start Quiz Attempt
          </DialogTitle>
          <DialogDescription>
            Are you ready to start this quiz? Once you begin, the timer will
            start.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-2">{quiz.title}</h3>
            <p className="text-sm text-gray-600 mb-3">{quiz.description}</p>

            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">
                  {formatTimeLimit(quiz.timeLimitSeconds)}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <FileText className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">Quiz Questions</span>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="flex gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleStartAttempt}>
            <Play className="mr-2 h-4 w-4" />
            Start Attempt
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

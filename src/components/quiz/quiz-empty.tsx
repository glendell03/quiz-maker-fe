"use client";

import { ClipboardList } from "lucide-react";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../ui/empty";
import { QuizCreate } from "./quiz-create-modal";

export const QuizEmpty = () => (
  <Empty>
    <EmptyHeader>
      <EmptyMedia variant="icon">
        <ClipboardList />
      </EmptyMedia>
    </EmptyHeader>
    <EmptyTitle>No Quizzes Yet</EmptyTitle>
    <EmptyDescription>
      Get started by creating your first quiz to test knowledge and engage
      learners
    </EmptyDescription>
    <EmptyContent>
      <QuizCreate />
    </EmptyContent>
  </Empty>
);

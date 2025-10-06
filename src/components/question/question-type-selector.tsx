"use client";

import { useMemo } from "react";
import { Plus, FileText, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface QuestionTypeSelectorProps {
  onSelectType: (type: "mcq" | "code" | "short") => void;
}

export const QuestionTypeSelector = ({
  onSelectType,
}: QuestionTypeSelectorProps) => {
  const questionTypes = useMemo(
    () => [
      {
        type: "mcq" as const,
        title: "Multiple Choice",
        description: "Questions with multiple answer options",
        icon: FileText,
        color: "text-blue-600",
      },
      // {
      //   type: "code" as const,
      //   title: "Code Question",
      //   description: "Programming challenges and coding problems",
      //   icon: Code,
      //   color: "text-green-600",
      // },
      {
        type: "short" as const,
        title: "Short Answer",
        description: "Open-ended questions requiring text responses",
        icon: MessageSquare,
        color: "text-purple-600",
      },
    ],
    []
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          className="w-full h-20 border-2 border-dashed border-muted-foreground/25 hover:border-muted-foreground/50 transition-colors"
          variant="ghost"
        >
          <div className="flex flex-col items-center gap-1">
            <Plus className="size-5 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Add Question</span>
          </div>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80" align="center">
        {questionTypes.map((questionType) => {
          const Icon = questionType.icon;
          return (
            <DropdownMenuItem
              key={questionType.type}
              onClick={() => onSelectType(questionType.type)}
              className="p-3 cursor-pointer"
            >
              <div className="flex items-center gap-3 w-full">
                <Icon
                  className={`size-5 ${questionType.color} flex-shrink-0`}
                />
                <div className="flex flex-col">
                  <div className="font-medium">{questionType.title}</div>
                  <div className="text-sm text-muted-foreground">
                    {questionType.description}
                  </div>
                </div>
              </div>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

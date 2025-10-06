"use client";

import { useState } from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table";
import { ArrowUpDown, MoreHorizontal, Edit, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Quiz } from "@/features/quiz/api/quiz.types";
import { useListQuizSuspense } from "@/features/quiz/hooks/use-list-quiz";
import { QuizCreate } from "@/components/quiz/quiz-create-modal";
import { QuizEditModal } from "@/components/quiz/quiz-edit-modal";
import { EditQuestionsModal } from "@/components/quiz/edit-questions-modal";
import { StartAttemptModal } from "@/components/quiz/start-attempt-modal";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface ActionsCellProps {
  quiz: Quiz;
}

const ActionsCell = ({ quiz }: ActionsCellProps) => {
  const [editQuizOpen, setEditQuizOpen] = useState(false);
  const [editQuestionsOpen, setEditQuestionsOpen] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuItem onClick={() => setEditQuizOpen(true)}>
            <Edit className="mr-2 h-4 w-4" />
            Edit quiz
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setEditQuestionsOpen(true)}>
            <FileText className="mr-2 h-4 w-4" />
            Edit questions
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <QuizEditModal
        quiz={quiz}
        open={editQuizOpen}
        onOpenChange={setEditQuizOpen}
      />

      <EditQuestionsModal
        quiz={quiz}
        open={editQuestionsOpen}
        onOpenChange={setEditQuestionsOpen}
      />
    </>
  );
};

export const columns: ColumnDef<Quiz>[] = [
  {
    accessorKey: "id",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          ID
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => <div className="font-medium">{row.getValue("id")}</div>,
  },
  {
    accessorKey: "title",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Title
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => (
      <div className="font-medium">{row.getValue("title")}</div>
    ),
  },
  {
    accessorKey: "description",
    header: "Description",
    cell: ({ row }) => (
      <div className="max-w-[300px] truncate text-muted-foreground">
        {row.getValue("description")}
      </div>
    ),
  },
  {
    accessorKey: "timeLimitSeconds",
    header: "Time Limit",
    cell: ({ row }) => {
      const timeLimit = row.getValue("timeLimitSeconds") as number;
      if (!timeLimit)
        return <span className="text-muted-foreground">No limit</span>;

      const minutes = Math.floor(timeLimit / 60);
      const seconds = timeLimit % 60;

      return (
        <div className="text-sm">
          {minutes > 0 ? `${minutes}m` : ""}
          {seconds > 0 ? `${seconds}s` : ""}
        </div>
      );
    },
  },
  {
    accessorKey: "isPublished",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Status
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const isPublished = row.getValue("isPublished") as boolean;
      return (
        <div
          className={`text-sm font-medium ${
            isPublished ? "text-green-600" : "text-gray-500"
          }`}
        >
          {isPublished ? "Published" : "Draft"}
        </div>
      );
    },
  },
  {
    accessorKey: "createdAt",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Created
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const date = new Date(row.getValue("createdAt"));
      return <div className="text-sm">{date.toLocaleDateString()}</div>;
    },
  },
  {
    id: "actions",
    enableHiding: true,
    cell: ({ row }) => {
      const quiz = row.original;

      return <ActionsCell quiz={quiz} />;
    },
  },
];

export function QuizList() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState({});
  const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null);
  const [startAttemptModalOpen, setStartAttemptModalOpen] = useState(false);
  const [unpublishedQuizAlertOpen, setUnpublishedQuizAlertOpen] =
    useState(false);
  const [editQuizModalOpen, setEditQuizModalOpen] = useState(false);

  const { data } = useListQuizSuspense();

  const handleRowClick = (quiz: Quiz) => {
    setSelectedQuiz(quiz);
    if (quiz.isPublished) {
      setStartAttemptModalOpen(true);
    } else {
      setUnpublishedQuizAlertOpen(true);
    }
  };

  const handleEditQuiz = () => {
    setUnpublishedQuizAlertOpen(false);
    setEditQuizModalOpen(true);
  };

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });

  return (
    <div className="w-full">
      <div className="flex items-center justify-end py-4">
        <QuizCreate />
      </div>
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => {
                const quiz = row.original;
                return (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && "selected"}
                    className="cursor-pointer hover:bg-gray-50"
                    onClick={() => handleRowClick(quiz)}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell
                        key={cell.id}
                        onClick={(e) => {
                          if (cell.column.id === "actions") {
                            e.stopPropagation();
                          }
                        }}
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {selectedQuiz && (
        <>
          <StartAttemptModal
            quiz={selectedQuiz}
            open={startAttemptModalOpen}
            onOpenChange={setStartAttemptModalOpen}
          />

          <QuizEditModal
            quiz={selectedQuiz}
            open={editQuizModalOpen}
            onOpenChange={setEditQuizModalOpen}
          />
        </>
      )}

      <AlertDialog
        open={unpublishedQuizAlertOpen}
        onOpenChange={setUnpublishedQuizAlertOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Quiz Not Published</AlertDialogTitle>
            <AlertDialogDescription>
              This quiz is not yet published and cannot be attempted. Would you
              like to edit the quiz to make it available for attempts?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleEditQuiz}>
              Edit Quiz
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

interface QuizSubmitButtonProps {
  isSubmitting: boolean;
  onSubmit: () => void;
}

export function QuizSubmitButton({
  isSubmitting,
  onSubmit,
}: QuizSubmitButtonProps) {
  return (
    <div className="mt-8 flex justify-center">
      <Button
        size="lg"
        className="px-8"
        onClick={onSubmit}
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Spinner className="mr-2 h-4 w-4" />
            Submitting...
          </>
        ) : (
          "Submit Quiz"
        )}
      </Button>
    </div>
  );
}


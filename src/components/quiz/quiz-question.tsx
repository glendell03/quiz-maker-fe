interface QuizQuestionProps {
  question: {
    id: number;
    quizId: number;
    type: "mcq" | "code" | "short";
    prompt: string;
    options: string[];
    position: number;
  };
  index: number;
  isAnswered: boolean;
  onSubmitAnswer: (questionId: number, value: string | number) => void;
}

export function QuizQuestion({
  question,
  index,
  isAnswered,
  onSubmitAnswer,
}: QuizQuestionProps) {
  return (
    <div className="p-6 border rounded-lg bg-white shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-medium text-gray-900">
          Question {index + 1}
        </h3>
        {isAnswered && (
          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">
            ✓ Answered
          </span>
        )}
      </div>
      <p className="text-gray-700 mb-6 text-lg">{question.prompt}</p>

      {question.type === "mcq" &&
        question.options &&
        question.options.length > 0 && (
          <div className="space-y-3">
            <div className="space-y-2">
              {question.options.map((option: string, optionIndex: number) => (
                <label
                  key={optionIndex}
                  className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    value={optionIndex}
                    className="h-4 w-4"
                    onChange={() => onSubmitAnswer(question.id, optionIndex)}
                  />
                  <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-sm font-medium">
                    {String.fromCharCode(65 + optionIndex)}
                  </span>
                  <span className="text-gray-700">{option}</span>
                </label>
              ))}
            </div>
          </div>
        )}

      {question.type === "short" && (
        <div className="space-y-3">
          <textarea
            placeholder="Enter your answer here..."
            className="w-full p-3 border rounded-lg resize-none focus:ring-2 focus:border-transparent"
            rows={3}
            onBlur={(e) => {
              if (e.target.value.trim()) {
                onSubmitAnswer(question.id, e.target.value.trim());
              }
            }}
          />
        </div>
      )}

      {question.type === "code" && (
        <div className="space-y-3">
          <textarea
            placeholder="Write your code here..."
            className="w-full p-3 border rounded-lg font-mono text-sm focus:ring-2 focus:border-transparent"
            rows={8}
            onBlur={(e) => {
              if (e.target.value.trim()) {
                onSubmitAnswer(question.id, e.target.value.trim());
              }
            }}
          />
        </div>
      )}
    </div>
  );
}


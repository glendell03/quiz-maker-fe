interface QuizTimerProps {
  timeLeft: number;
}

export function QuizTimer({ timeLeft }: QuizTimerProps) {
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="text-right">
      <div className="text-2xl font-bold">{formatTime(timeLeft)}</div>
      <div className="text-sm text-gray-500">Time Remaining</div>
    </div>
  );
}


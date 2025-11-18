import { useState, useEffect } from 'react';
import { api } from '@/api/api';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

export default function QuizModal({ skill, onClose, onComplete }) {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [attemptId, setAttemptId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);



  const startQuiz = async () => {
    try {
      const response = await api.startQuiz(skill.id);

      const formattedQuestions = response.questions.map((q) => ({
        id: q.id,
        question: q.question,
        options: [
          { id: "A", text: q.optionA },
          { id: "B", text: q.optionB },
          { id: "C", text: q.optionC },
          { id: "D", text: q.optionD },
        ],
      }));

      setQuestions(formattedQuestions);
      setAttemptId(response.attemptId);
      setLoading(false);
    } catch (err) {
      console.error("Failed to start quiz:", err);
    }
  };

  const handleAnswer = (optionId) => {
    setAnswers({
      ...answers,
      [questions[currentQuestion].id]: optionId,
    });
  };

  const handleNext = async () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      await submitQuiz();
    }
  };

  const submitQuiz = async () => {
    setSubmitting(true);

    try {
      for (const [questionId, optionId] of Object.entries(answers)) {
        await api.submitAnswer(attemptId, {
          questionId: Number(questionId),
          selectedOption: optionId,
        });
      }

      const response = await api.completeQuiz(attemptId);
      setResult(response);
      onComplete();
    } catch (err) {
      console.error("Failed to submit quiz:", err);
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    console.log("hello")
    startQuiz();
  }, []);


  if (loading) {
    return (
      <Dialog open onOpenChange={onClose}>
        <DialogContent>
          <div className="flex items-center justify-center py-8">Loading quiz...</div>
        </DialogContent>
      </Dialog>
    );
  }
  
  if (result) {
    return (
      <Dialog open onOpenChange={onClose}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Quiz Completed!</DialogTitle>
          </DialogHeader>
          <div className="text-center py-6">
            <div className={`text-6xl font-bold mb-4 ${
              (result.totalScore / result.totalQuestions * 100) >= 70 ? "text-green-600" : "text-red-600"
            }`}>
              {Math.round(result.totalScore / result.totalQuestions * 100)}%
            </div>
            <p className="text-lg mb-2">
              {result.correctAnswers} out of {result.totalQuestions} correct
            </p>
          </div>
          <DialogFooter>
            <Button onClick={onClose} className="w-full">Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  const question = questions[currentQuestion];
  const isAnswered = answers[question.id] !== undefined;

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{skill.name} Quiz</DialogTitle>
          <p>Question {currentQuestion + 1} of {questions.length}</p>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <p className="text-lg font-medium">{question.question}</p>

          <div className="space-y-2">
            {question.options.map((option) => (
              <button
                key={option.id}
                onClick={() => handleAnswer(option.id)}
                className={`w-full p-4 text-left border rounded-lg ${
                  answers[question.id] === option.id
                    ? "border-blue-600 bg-blue-50"
                    : "hover:bg-gray-50"
                }`}
              >
                {option.id}. {option.text}
              </button>
            ))}
          </div>
        </div>

        <DialogFooter>
          <Button
            onClick={handleNext}
            disabled={!isAnswered || submitting}
            className="w-full"
          >
            {currentQuestion < questions.length - 1 ? "Next Question" : "Submit Quiz"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

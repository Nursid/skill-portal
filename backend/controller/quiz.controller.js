const db = require("../models");
const QuizAttemptModel = db.QuizAttemptModel;
const QuiztionAnsawerModel = db.QuiztionAnsawerModel;
const QuestionModel = db.QuestionModel

const submitQuiz = async (req, res) => {
    const { userId, answers } = req.body;

    const attempt = await QuizAttemptModel.create({ userId, totalScore: 0 });

    let score = 0;

    for (const ans of answers) {
        const isCorrect = ans.correctOption === ans.selectedOption;
        if (isCorrect) score++;

        await QuiztionAnsawerModel.create({
          attemptId: attempt.id,
          questionId: ans.questionId,
          selectedOption: ans.selectedOption,
          isCorrect
      });
    }

    attempt.totalScore = score;
    await attempt.save();

    res.status(200).json({ message: "Quiz submitted successfully", attempt });
};

  // ==============================
  // SUBMIT ANSWER
  // ==============================
const submitAnswer = async (req, res) => {
    try {
      const { attemptId } = req.params;
      const { questionId, selectedOption } = req.body;

      const question = await QuestionModel.findOne({
        where: {
          id: questionId
        }
      });

      if (!question) return res.status(404).json({ message: "Invalid question" });

      const isCorrect = question.correctAnswer === selectedOption;

      await QuiztionAnsawerModel.create({
        attemptId,
        questionId,
        selectedOption,
        isCorrect
    });

      res.json({ message: "Answer recorded", isCorrect });
    } catch (err) {
      console.log(err);
      res.status(500).json({ message: "Server Error" });
    }
};

  // ==============================
  // COMPLETE QUIZ
  // ==============================
const completeQuiz = async (req, res) => {
    try {
      const { attemptId } = req.params;

      const answers = await QuiztionAnsawerModel.findAll({
        where: { attemptId }
      });
      

      const score = answers.filter(a => a.isCorrect).length;

      await QuizAttemptModel.update(
        { totalScore: score },
        { where: { id: attemptId } }
      );

      res.json({
        message: "Quiz Completed",
        totalScore: score,
        totalQuestions: answers.length,
        correctAnswers: score
      });
    } catch (err) {
      console.log(err);
      res.status(500).json({ message: "Server Error" });
    }
}

const startQuiz = async (req, res) => {
    try {
      const { skillId } = req.body;
      const userId = req.user.id;

      const questions = await QuestionModel.findAll({
        where: { skillId },
        limit: 10 // optional
      });

      if (questions.length === 0) {
        return res.status(404).json({ message: "No questions found" });
      }

      const attempt = await QuizAttemptModel.create({
        userId,
        totalScore: 0
      });

      res.json({
        attemptId: attempt.id,
        questions
      });
    } catch (err) {
      console.log(err);
      res.status(500).json({ message: "Server Error" });
    }
};




module.exports = { submitQuiz, completeQuiz, submitAnswer, startQuiz };

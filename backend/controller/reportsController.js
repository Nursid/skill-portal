const db = require("../models");
const { Sequelize } = require("sequelize");
const QuizAttempt = db.QuizAttemptModel;
const Skill = db.Skills;
const Question = db.QuestionModel;
const QuiztionAnsawerModel = db.QuiztionAnsawerModel;
const QuestionModel = db.QuestionModel


  // Logged-in user's performance
  const userPerformance = async (req, res) => {
    try {
      const attempts = await QuizAttempt.findAll({
        where: { userId: req.user.id },
        include: [
          {
            model: QuiztionAnsawerModel,
            include: [
              {
                model: QuestionModel,
                include: [
                  {
                    model: db.Skills,
                    attributes: ['name']
                  }
                ]
              }
            ]
          }
        ],
        order: [["createdAt", "DESC"]],
      });
      
  
      res.json(attempts);
    } catch (err) {
      console.log(err)
      res.status(500).json({ message: "Server error"+err });
    }
  };
  

  // Skill gap analysis
  const skillGaps = async (req, res) => {
    try {
      const results = await db.Skills.findAll({
        attributes: [
          "name",
          [
            db.Sequelize.fn(
              "AVG",
              db.Sequelize.col("Questions.QuizAnswers.isCorrect")
            ),
            "avgScore"
          ]
        ],
        include: [
          {
            model: db.QuestionModel,
            as: "Questions",
            attributes: [],
            include: [
              {
                model: db.QuiztionAnsawerModel,
                as: "QuizAnswers",
                attributes: []
              }
            ]
          }
        ],
        group: ["Skills.id"],
        raw: true
      });
  
      const formatted = results.map((r) => ({
        skill: r.name,
        avgScore: Number(r.avgScore) * 100
      }));
  
      res.json(formatted);
    } catch (err) {
      res.status(500).json({ message: "Server error" });
    }
  };
  
  


  

  // All users performance (Admin use)
  const allUsers = async (req, res) => {
    try {
      const attempts = await QuizAttempt.findAll({
        include: [
          {
            model: QuiztionAnsawerModel,
            as: "QuizAnswers", // ⚡ MATCHING your output
            include: [
              {
                model: QuestionModel,
                include: [
                  {
                    model: db.Skills,
                    attributes: ["name"],
                    as: "skill" // ⚡ MATCHING your output
                  }
                ]
              }
            ]
          },
          {
            model: db.UserModel,
            as: "user",
            attributes: ["id", "name", "email"],
          }
        ],
      });
  
      const formatted = attempts.map((a) => {
        const firstAnswer = a.QuizAnswers?.[0];
        const question = firstAnswer?.Question;
  
        return {
          attemptId: a.id,
          userId: a.user?.id || null,
          userName: a.user?.name || null,
          email: a.user?.email || null,
          score: a.totalScore || 0,
  
          skillName: question?.skill?.name || "Unknown",
  
          completedAt: a.createdAt
        };
      });
  
      res.json(formatted);
    } catch (err) {
      console.log(err);
      res.status(500).json({ message: "Server error: " + err });
    }
  };
  
  
  
  module.exports = { allUsers, userPerformance, skillGaps };

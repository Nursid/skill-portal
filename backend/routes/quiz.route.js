const router = require("express").Router();
const { submitQuiz, startQuiz, submitAnswer, completeQuiz } = require("../controller/quiz.controller");


const auth = require("../Middleware/auth");

router.post("/submit", auth, submitQuiz);



router.post("/start", auth, startQuiz);
router.post("/attempts/:attemptId/answer", auth, submitAnswer);
router.post("/attempts/:attemptId/complete", auth, completeQuiz);

module.exports = router;


module.exports = router;

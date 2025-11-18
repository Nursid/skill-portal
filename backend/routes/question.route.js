const router = require("express").Router();
const { createQuestion, getQuestions, updateQuestion } = require("../controller/question.controller");
const auth = require("../Middleware/auth");
const role = require("../Middleware/role");

router.post("/", createQuestion);
router.get("/", getQuestions);
router.put('/:id',updateQuestion)

module.exports = router;

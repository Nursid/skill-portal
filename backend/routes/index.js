const express = require('express');
const router = express.Router();

router.use("/auth", require("./auth.route"));
router.use("/skills", require("./skills.route"));
router.use("/questions", require("./question.route"));
router.use("/quiz", require("./quiz.route"));
router.use("/users", require("./user.route"));
router.use("/reports", require("./reports.route"));





module.exports = router;

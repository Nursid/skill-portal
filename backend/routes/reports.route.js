const router = require("express").Router();
const ReportsController = require("../controller/reportsController");
const auth = require("../Middleware/auth");

router.get("/user-performance", auth, ReportsController.userPerformance);
router.get("/skill-gaps", auth, ReportsController.skillGaps);
router.get("/all-users", auth, ReportsController.allUsers);

module.exports = router;

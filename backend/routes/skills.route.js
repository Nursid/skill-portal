const router = require("express").Router();
const { createSkill, getSkills } = require("../controller/skillsController");
const auth = require("../Middleware/auth");
const role = require("../Middleware/role");

router.post("/", auth, role(["admin"]), createSkill);
router.get("/", auth, getSkills);

module.exports = router;

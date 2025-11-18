const router = require("express").Router();
const {getAllUser} = require("../controller/users.controller")

router.get("/", getAllUser);


module.exports = router;

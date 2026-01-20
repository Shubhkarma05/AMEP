const router = require("express").Router();
const controller = require("./admin.teacher.controller");

router.post("/register-teacher", controller.registerTeacher);

module.exports = router;

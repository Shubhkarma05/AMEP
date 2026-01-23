const router = require("express").Router();
const controller = require("./homeworkSubmission.controller");
const { protect } = require("../../auth/auth.middleware");

router.post(
  "/seed",
  protect(["student"]),
  controller.createSubmission
);

module.exports = router;

const router = require("express").Router();
const ctrl = require("./quizSubmission.controller");
const { protect } = require("../../auth/auth.middleware");

router.post(
  "/",
  protect(["student"]),
  ctrl.submitQuiz
);

module.exports = router;

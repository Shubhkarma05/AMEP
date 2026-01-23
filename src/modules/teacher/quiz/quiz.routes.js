const router = require("express").Router();
const ctrl = require("./quiz.controller");
const { protect } = require("../../auth/auth.middleware");

router.post(
  "/",
  protect(["teacher"]),
  ctrl.createQuiz
);

router.get(
  "/class/:classId",
  protect(["teacher"]),
  ctrl.getQuizByClass
);

router.get(
  "/analytics/:quizId",
  protect(["teacher"]),
  ctrl.getQuizAnalytics
);

module.exports = router;

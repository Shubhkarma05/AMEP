const router = require("express").Router();
const controller = require("./homework.controller");
const { protect } = require("../../auth/auth.middleware");
const upload = require("../../../config/upload");

router.post(
  "/",
  protect(["teacher"]),
  upload.single("question_file"),
  controller.createHomework
);

router.get(
  "/class/:classId",
  protect(["teacher"]),
  controller.getHomeworkByClass
);

router.get(
  "/:homeworkId/analytics",
  protect(["teacher"]),
  controller.getHomeworkAnalytics
);

module.exports = router;

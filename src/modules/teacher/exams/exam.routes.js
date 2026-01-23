const router = require("express").Router();
const controller = require("./exam.controller");
const { protect } = require("../../auth/auth.middleware");
const upload = require("../../../config/upload");

router.post(
  "/",
  protect(["teacher"]),
  upload.single("marks_file"),
  controller.createExam
);

router.get("/", protect(["teacher"]), controller.getExams);
router.get("/:id", protect(["teacher"]), controller.getExamById);
router.put("/:id", protect(["teacher"]), controller.updateExam);
router.delete("/:id", protect(["teacher"]), controller.deleteExam);

router.get("/:id/analytics", protect(["teacher"]), controller.getExamAnalytics);

module.exports = router;

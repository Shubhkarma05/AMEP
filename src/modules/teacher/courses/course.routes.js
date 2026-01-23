const router = require("express").Router();
const controller = require("./course.controller");
const { protect } = require("../../auth/auth.middleware");

router.post("/", protect(["teacher"]), controller.createCourse);
router.get("/", protect(["teacher"]), controller.getMyCourses);
router.get("/:courseId", protect(["teacher"]), controller.getCourseDetails);
router.put("/:courseId", protect(["teacher"]), controller.updateCourse);
router.delete("/:courseId", protect(["teacher"]), controller.deleteCourse);

module.exports = router;

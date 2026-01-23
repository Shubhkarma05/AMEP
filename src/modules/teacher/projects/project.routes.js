const router = require("express").Router();
const controller = require("./project.controller");
const { protect } = require("../../auth/auth.middleware");

router.post("/", protect(["teacher"]), controller.createProject);
router.get("/", protect(["teacher"]), controller.getProjects);
router.get("/:id", protect(["teacher"]), controller.getProjectById);
router.put("/:id", protect(["teacher"]), controller.updateProject);
router.delete("/:id", protect(["teacher"]), controller.deleteProject);

router.post("/:id/task", protect(["teacher"]), controller.addTask);
router.post("/:id/review", protect(["teacher"]), controller.addReview);

module.exports = router;

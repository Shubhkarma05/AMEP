const router = require("express").Router();
const controller = require("./analytics.controller");
const { protect } = require("../../auth/auth.middleware");

router.get("/overview", protect(["teacher"]), controller.overview);
router.get("/performance", protect(["teacher"]), controller.performance);
router.get("/students", protect(["teacher"]), controller.students);
router.get("/assessments", protect(["teacher"]), controller.assessments);
router.get("/courses", protect(["teacher"]), controller.courses);

module.exports = router;

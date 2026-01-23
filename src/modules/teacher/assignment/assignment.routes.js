const router = require("express").Router();
const ctrl = require("./assignment.controller");
const { protect } = require("../../auth/auth.middleware");

router.post(
  "/",
  protect(["teacher"]),
  ctrl.createAssignment
);

router.get(
  "/class/:classId",
  protect(["teacher"]),
  ctrl.getAssignmentByClass
);

router.get(
  "/analytics/:assignmentId",
  protect(["teacher"]),
  ctrl.getAssignmentAnalytics
);

module.exports = router;

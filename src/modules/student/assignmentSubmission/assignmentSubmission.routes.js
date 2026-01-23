const router = require("express").Router();
const ctrl = require("./assignmentSubmission.controller");
const { protect } = require("../../auth/auth.middleware");

router.post(
  "/",
  protect(["student"]),
  ctrl.submitAssignment
);

module.exports = router;

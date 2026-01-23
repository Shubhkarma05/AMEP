const router = require("express").Router();
const controller = require("./admin.student.controller");
const { protect } = require("../../auth/auth.middleware");

// Admin only
router.post(
  "/students",
  protect(["admin"]),
  controller.createStudent
);

module.exports = router;

const router = require("express").Router();
const controller = require("./admin.class.controller");
const { protect } = require("../../auth/auth.middleware");

router.post(
  "/classes",
  protect(["admin"]),
  controller.createClass
);

module.exports = router;

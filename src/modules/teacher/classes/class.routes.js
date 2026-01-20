const router = require("express").Router();
const controller = require("./class.controller");
const { protect } = require("../../auth/auth.middleware");

// Teacher only
router.get("/", protect(["teacher"]), controller.getMyClasses);
router.post("/", protect(["teacher"]), controller.createClass);

module.exports = router;




//UNCOMMENT FOR PROTECTING ROUTES FOR TEACHER
// const router = require("express").Router();
// const controller = require("./class.controller");
// const { protect } = require("../../auth/auth.middleware");

// router.get("/", protect(["teacher"]), controller.getMyClasses);

// module.exports = router;

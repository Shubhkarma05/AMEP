const router = require("express").Router();
const controller = require("./class.controller");
const { protect } = require("../../auth/auth.middleware");

// ✅ Teacher can only READ classes
router.get("/", protect(["teacher"]), controller.getMyClasses);

module.exports = router;





//UNCOMMENT FOR PROTECTING ROUTES FOR TEACHER
// const router = require("express").Router();
// const controller = require("./class.controller");
// const { protect } = require("../../auth/auth.middleware");

// router.get("/", protect(["teacher"]), controller.getMyClasses);

// module.exports = router;

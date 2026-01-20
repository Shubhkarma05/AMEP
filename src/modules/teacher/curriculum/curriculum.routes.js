const router = require("express").Router();
const controller = require("./curriculum.controller");

router.get("/:classId", controller.getModules);
router.post("/:classId", controller.addModule);

// FUTURE AI
// router.post("/:classId/ai", controller.addModuleUsingAI);

module.exports = router;

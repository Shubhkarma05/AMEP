const router = require("express").Router();
const controller = require("./workload.controller");

router.get("/overview", controller.getOverview);
router.get("/distribution", controller.getDistribution);
router.get("/teacher/:id", controller.getIndividualTeacher);

module.exports = router;

// TEMPORARY CODE OF TEACHER CREATION FOR TESTING PURPOSES
// const router = require("express").Router();
// const Teacher = require("../shared/teacher.model");

// // TEMP: add teacher
// router.post("/teacher", async (req, res) => {
//   const teacher = await Teacher.create(req.body);
//   res.json(teacher);
// });

// router.get("/test", (req, res) => {
//   res.json({ message: "Work Balance module working" });
// });

// module.exports = router;


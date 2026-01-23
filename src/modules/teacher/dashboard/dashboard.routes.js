const router = require("express").Router();
const controller = require("./dashboard.controller");

router.get("/timetable", controller.getTimetable);
router.get("/today", controller.getTodayLectures);

module.exports = router;

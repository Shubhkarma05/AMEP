const router = require("express").Router();
const ctrl = require("./timetable.controller");
const { protect } = require("../../auth/auth.middleware");

// teacher-only routes
router.get("/weekly", protect(["teacher"]), ctrl.getWeeklyTimetable);
router.get("/today", protect(["teacher"]), ctrl.getTodayLectures);

module.exports = router;

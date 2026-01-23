const timetableService = require("../timetable/timetable.service");

exports.getDashboard = async (req, res) => {
  const teacherId = req.user.userId;
  const today = new Date().toLocaleDateString("en-US", { weekday: "short" });

  res.json({
    timetable: await timetableService.getTeacherTimetable(teacherId),
    todayLectures: await timetableService.getTodayLectures(teacherId, today)
  });
};

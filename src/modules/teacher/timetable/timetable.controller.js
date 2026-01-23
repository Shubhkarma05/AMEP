const service = require("./timetable.service");

exports.getWeeklyTimetable = async (req, res) => {
  try {
    const teacherId = req.user.userId;
    const data = await service.getTeacherTimetable(teacherId);
    res.json(data);
  } catch (e) {
    res.status(500).json({ message: "Failed to load timetable" });
  }
};

exports.getTodayLectures = async (req, res) => {
  try {
    const teacherId = req.user.userId;
    const today = new Date().toLocaleDateString("en-US", { weekday: "short" });
    const data = await service.getTodayLectures(teacherId, today);
    res.json(data);
  } catch (e) {
    res.status(500).json({ message: "Failed to load today lectures" });
  }
};

const Timetable = require("../timetable/timetable.model");

exports.getTimetable = async (teacherId) => {
  return Timetable.find({ teacher_id: teacherId }).sort({ day: 1 });
};

exports.getTodayLectures = async (teacherId) => {
  const today = new Date().toLocaleDateString("en-US", { weekday: "short" });
  return Timetable.find({ teacher_id: teacherId, day: today });
};

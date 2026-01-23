const Timetable = require("./timetable.model");

exports.getTeacherTimetable = async (teacherId) => {
  return Timetable.find({ teacher_id: teacherId })
    .populate("class_id", "class_name subject")
    .sort({ day: 1, time: 1 });
};

exports.getTodayLectures = async (teacherId, today) => {
  return Timetable.find({
    teacher_id: teacherId,
    day: today
  }).populate("class_id", "class_name subject");
};

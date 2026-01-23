const Class = require("./class.model");

exports.getClassesByTeacher = async (teacherId) => {
  return await Class.find({ teacherId });
};

exports.getClassesByTeacherDashboard = async (teacherAuthUserId) => {
  return await Class.find({ teacher_id: teacherAuthUserId });
};

exports.createClass = async (data) => {
  return await Class.create(data);
};

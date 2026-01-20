const Class = require("./class.model");

exports.getClassesByTeacher = async (teacherId) => {
  return await Class.find({ teacherId });
};

exports.getClassesByTeacherDashboard = async (teacherId) => {
  const classes = await Class.find({ teacherId });

  return classes.map(cls => ({
    id: cls._id,
    name: cls.name,
    subject: cls.subject,
    studentsCount: 0,
    avgProgress: 0,
    upcomingLectures: 0,
    alerts: 0
  }));
};

exports.createClass = async (data) => {
  return await Class.create(data);
};

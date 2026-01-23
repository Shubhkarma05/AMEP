const service = require("./class.service");


exports.getMyClasses = async (req, res) => {
  const teacherAuthUserId = req.user.userId; // from JWT

  const classes =
    await service.getClassesByTeacherDashboard(teacherAuthUserId);

  res.json(classes);
};

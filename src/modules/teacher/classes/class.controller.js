const service = require("./class.service");

exports.getMyClasses = async (req, res) => {
  const teacherId = req.user.userId; // from JWT

  const classes =
    await service.getClassesByTeacherDashboard(teacherId);

  res.json(classes);
};

exports.createClass = async (req, res) => {
  const teacherId = req.user.userId;

  const newClass = await service.createClass({
    name: req.body.name,
    subject: req.body.subject,
    academicYear: req.body.academicYear,
    teacherId
  });

  res.json(newClass);
};

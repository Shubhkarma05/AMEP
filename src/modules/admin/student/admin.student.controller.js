const service = require("./admin.student.service");

exports.createStudent = async (req, res) => {
  const adminId = req.user.userId;

  const student = await service.createStudent(req.body, adminId);
  res.json(student);
};

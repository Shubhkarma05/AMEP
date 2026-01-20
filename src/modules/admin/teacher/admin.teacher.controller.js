const service = require("./admin.teacher.service");

exports.registerTeacher = async (req, res) => {
  try {
    const teacher = await service.registerTeacher(req.body);
    res.json(teacher);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

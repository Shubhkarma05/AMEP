const service = require("./admin.class.service");

exports.createClass = async (req, res) => {
  const adminId = req.user.userId;

  const newClass = await service.createClass(req.body, adminId);
  res.json(newClass);
};

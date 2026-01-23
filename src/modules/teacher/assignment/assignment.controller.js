const service = require("./assignment.service");

exports.createAssignment = async (req, res) => {
  res.json(await service.createAssignment({
    ...req.body,
    created_by_teacher_id: req.user.userId
  }));
};

exports.getAssignmentByClass = async (req, res) => {
  res.json(await service.getAssignmentByClass(req.params.classId));
};

exports.getAssignmentAnalytics = async (req, res) => {
  res.json(await service.getAssignmentAnalytics(req.params.assignmentId));
};

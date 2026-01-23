const AssignmentSubmission = require("./assignmentSubmission.model");

exports.submitAssignment = async (req, res) => {
  res.json(await AssignmentSubmission.create({
    ...req.body,
    student_id: req.user.userId
  }));
};

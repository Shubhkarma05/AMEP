const service = require("./quizSubmission.service");

exports.submitQuiz = async (req, res) => {
  const studentId = req.user.userId;
  res.json(await service.submitQuiz({
    ...req.body,
    student_id: studentId
  }));
};

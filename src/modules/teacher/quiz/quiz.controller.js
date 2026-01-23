// quiz.controller.js
const service = require("./quiz.service");

exports.createQuiz = async (req, res) => {
  const teacherId = req.user.userId;

  const quiz = await service.createQuiz({
    ...req.body,
    created_by_teacher_id: teacherId,
    is_ai_generated: req.body.is_ai_generated || false
  });

  res.json(quiz);
};

exports.getQuizByClass = async (req, res) => {
  const { classId } = req.params;
  res.json(await service.getQuizByClass(classId));
};

exports.getQuizAnalytics = async (req, res) => {
  res.json(await service.getQuizAnalytics(req.params.quizId));
};

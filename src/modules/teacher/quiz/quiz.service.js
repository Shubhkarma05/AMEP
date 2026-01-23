const Quiz = require("./quiz.model");
const QuizSubmission = require("../../student/quizSubmission/quizSubmission.model");
const Student = require("../../shared/student.model");

exports.createQuiz = async (data) => {
  return await Quiz.create(data);
};

exports.getQuizByClass = async (classId) => {
  return await Quiz.find({ class_id: classId });
};

exports.getQuizAnalytics = async (quizId) => {
  const quiz = await Quiz.findById(quizId);
  const students = await Student.find({ class_id: quiz.class_id });
  const submissions = await QuizSubmission.find({ quiz_id: quizId })
    .populate("student_id", "first_name last_name roll_number");

  const questionAnalytics = quiz.questions.map((q, index) => {
    let total = 0, count = 0;
    submissions.forEach(s => {
      const ans = s.answers.find(a => a.question_index === index + 1);
      if (ans) {
        total += ans.score;
        count++;
      }
    });
    return {
      question: `Q${index + 1}`,
      avg_score: count ? Math.round(total / count) : 0
    };
  });

  const studentSubmissions = students.map(stu => {
    const sub = submissions.find(s => s.student_id._id.equals(stu._id));
    return sub ? {
      student_name: `${stu.first_name} ${stu.last_name}`,
      roll_no: stu.roll_number,
      status: "Submitted",
      total_score: sub.total_score
    } : {
      student_name: `${stu.first_name} ${stu.last_name}`,
      roll_no: stu.roll_number,
      status: "Pending"
    };
  });

  return {
    summary: {
      total_students: students.length,
      submitted: submissions.length,
      pending: students.length - submissions.length
    },
    question_analytics: questionAnalytics,
    student_submissions: studentSubmissions
  };
};

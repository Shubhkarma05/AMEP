const Student = require("../../shared/student.model");

// ===== Teacher content =====
const Homework = require("../homework/homework.model");
const Quiz = require("../quiz/quiz.model");
const Assignment = require("../assignment/assignment.model");
const Course = require("../courses/course.model");

// ===== Student submissions =====
const HomeworkSubmission = require("../../student/homeworkSubmission/homeworkSubmission.model");
const QuizSubmission = require("../../student/quizSubmission/quizSubmission.model");
const AssignmentSubmission = require("../../student/assignmentSubmission/assignmentSubmission.model");

// --------------------------------

const buildClassFilter = (classId) =>
  classId && classId !== "all" ? { class_id: classId } : {};

/**
 * ======================
 * OVERVIEW TAB
 * ======================
 */
exports.getOverview = async ({ classId }) => {
  const classFilter = buildClassFilter(classId);

  const totalStudents = await Student.countDocuments(classFilter);

  // Average score from homework + quiz + assignment submissions (simplified)
  const scores = [];

  const hwSubs = await HomeworkSubmission.find().select("total_score");
  const quizSubs = await QuizSubmission.find().select("total_score");
  const assignSubs = await AssignmentSubmission.find().select("total_score");

  hwSubs.forEach(s => s.total_score && scores.push(s.total_score));
  quizSubs.forEach(s => s.total_score && scores.push(s.total_score));
  assignSubs.forEach(s => s.total_score && scores.push(s.total_score));

  const averageScore =
    scores.length > 0
      ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
      : 0;

  const assessmentsGiven =
    (await Homework.countDocuments(classFilter)) +
    (await Quiz.countDocuments(classFilter)) +
    (await Assignment.countDocuments(classFilter));

  return {
    totalStudents,
    averageScore,
    attendanceRate: 91, // placeholder
    assessmentsGiven
  };
};

/**
 * ======================
 * PERFORMANCE TAB
 * ======================
 */
exports.getPerformance = async () => {
  return [
    { month: "Jan", avgScore: 72 },
    { month: "Feb", avgScore: 75 },
    { month: "Mar", avgScore: 78 },
    { month: "Apr", avgScore: 74 },
    { month: "May", avgScore: 82 },
    { month: "Jun", avgScore: 85 }
  ];
};

/**
 * ======================
 * STUDENTS TAB
 * ======================
 */
exports.getStudents = async ({ classId }) => {
  const classFilter = buildClassFilter(classId);
  const students = await Student.find(classFilter);

  return students.map((s) => ({
    name: `${s.first_name} ${s.last_name}`,
    score: Math.floor(Math.random() * 30) + 60,
    attendance: Math.floor(Math.random() * 20) + 80
  }));
};

/**
 * ======================
 * ASSESSMENTS TAB
 * ======================
 */
exports.getAssessments = async ({ classId }) => {
  const classFilter = buildClassFilter(classId);

  return {
    homework: await Homework.countDocuments(classFilter),
    quizzes: await Quiz.countDocuments(classFilter),
    assignments: await Assignment.countDocuments(classFilter)
  };
};

/**
 * ======================
 * COURSES TAB
 * ======================
 */
exports.getCourses = async ({ classId }) => {
  const classFilter = buildClassFilter(classId);

  const courses = await Course.find(classFilter)
    .populate("enrollments.student_id", "first_name last_name");

  return courses.map((c) => {
    const enrolled = c.enrollments.filter(e => e.enrolled).length;
    const avgProgress =
      c.enrollments.reduce((sum, e) => sum + e.progress, 0) /
      (c.enrollments.length || 1);

    return {
      title: c.title,
      platform: c.platform,
      class: c.class_id,
      enrolled,
      total: c.enrollments.length,
      avgProgress: Math.round(avgProgress)
    };
  });
};

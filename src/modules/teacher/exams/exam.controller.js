const service = require("./exam.service");

/**
 * CREATE EXAM (with optional file)
 */
exports.createExam = async (req, res) => {
  try {
    const teacherId = req.user.userId;

    let examData = {
      ...req.body,
      created_by_teacher_id: teacherId
    };

    if (req.body.student_marks) {
      examData.student_marks = JSON.parse(req.body.student_marks);
    }

    if (req.file) {
      examData.marks_file = req.file.path;
    }

    const exam = await service.createExam(examData);
    res.json(exam);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create exam" });
  }
};

/**
 * GET ALL EXAMS (Teacher)
 */
exports.getExams = async (req, res) => {
  const exams = await service.getExamsByTeacher(req.user.userId);
  res.json(exams);
};

/**
 * GET SINGLE EXAM
 */
exports.getExamById = async (req, res) => {
  const exam = await service.getExamById(req.params.id);
  res.json(exam);
};

/**
 * UPDATE EXAM
 */
exports.updateExam = async (req, res) => {
  let data = req.body;

  if (req.body.student_marks) {
    data.student_marks = JSON.parse(req.body.student_marks);
  }

  const exam = await service.updateExam(req.params.id, data);
  res.json(exam);
};

/**
 * DELETE EXAM
 */
exports.deleteExam = async (req, res) => {
  await service.deleteExam(req.params.id);
  res.json({ message: "Exam deleted" });
};

/**
 * EXAM ANALYTICS (MATCHES UI)
 */
exports.getExamAnalytics = async (req, res) => {
  const exam = await service.getExamById(req.params.id);
  if (!exam) return res.status(404).json({ message: "Exam not found" });

  const total = exam.student_marks.length;

  const percent = (m) => (m / exam.total_marks) * 100;

  const above80 = exam.student_marks.filter(s => percent(s.marks) >= 80);
  const between60And80 = exam.student_marks.filter(
    s => percent(s.marks) >= 60 && percent(s.marks) < 80
  );
  const between40And60 = exam.student_marks.filter(
    s => percent(s.marks) >= 40 && percent(s.marks) < 60
  );
  const below40 = exam.student_marks.filter(s => percent(s.marks) < 40);

  const topPerformers = [...exam.student_marks]
    .sort((a, b) => b.marks - a.marks)
    .slice(0, 5);

  const weakPerformers = [...below40].sort((a, b) => a.marks - b.marks);

  const averagePerformers = exam.student_marks.filter(
    s =>
      !topPerformers.find(t => t.student_id === s.student_id) &&
      !weakPerformers.find(w => w.student_id === s.student_id)
  );

  res.json({
    summary: {
      total,
      above80: above80.length,
      between60And80: between60And80.length,
      between40And60: between40And60.length,
      below40: below40.length
    },
    topPerformers,
    weakPerformers,
    averagePerformers
  });
};

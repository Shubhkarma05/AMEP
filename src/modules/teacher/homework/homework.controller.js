const service = require("./homework.service");
const Homework = require("./homework.model");
const Submission = require("../../student/homeworkSubmission/homeworkSubmission.model");
const Student = require("../../shared/student.model");

/**
 * ================================
 * CREATE HOMEWORK (image/pdf supported)
 * ================================
 */
exports.createHomework = async (req, res) => {
  try {
    const teacherId = req.user.userId;

    let homeworkData = {
      ...req.body,
      created_by_teacher_id: teacherId,
      is_ai_generated: false
    };

    // multipart/form-data sends JSON as string
    if (req.body.questions) {
      homeworkData.questions = JSON.parse(req.body.questions);
    }

    // Attach uploaded file to first question (MVP)
    if (req.file && homeworkData.questions && homeworkData.questions.length > 0) {
      homeworkData.questions[0].question_file = req.file.path;
    }

    const homework = await service.createHomework(homeworkData);
    res.json(homework);

  } catch (error) {
    console.error("Create homework error:", error);
    res.status(500).json({ message: "Failed to create homework" });
  }
};

/**
 * ================================
 * GET HOMEWORK BY CLASS
 * ================================
 */
exports.getHomeworkByClass = async (req, res) => {
  try {
    const { classId } = req.params;

    const homework = await service.getHomeworkByClass(classId);
    res.json(homework);

  } catch (error) {
    console.error("Get homework by class error:", error);
    res.status(500).json({ message: "Failed to fetch homework" });
  }
};

/**
 * ================================
 * HOMEWORK ANALYTICS (Teacher Dashboard)
 * ================================
 */
exports.getHomeworkAnalytics = async (req, res) => {
  try {
    const { homeworkId } = req.params;

    // 1️⃣ Homework
    const homework = await Homework.findById(homeworkId);
    if (!homework) {
      return res.status(404).json({ message: "Homework not found" });
    }

    // 2️⃣ No questions → safe empty response
    if (!homework.questions || homework.questions.length === 0) {
      return res.json({
        summary: { total_students: 0, submitted: 0, pending: 0 },
        question_analytics: [],
        student_submissions: []
      });
    }

    // 3️⃣ Students of class
    const students = await Student.find({
      class_id: homework.class_id
    });

    // 4️⃣ Submissions
    const submissions = await Submission.find({
      homework_id: homeworkId
    }).populate("student_id", "first_name last_name roll_number");

    // 5️⃣ Question-wise analytics
    const questionCount = homework.questions.length;
    const questionTotals = Array(questionCount).fill(0);
    const questionCounts = Array(questionCount).fill(0);

    submissions.forEach(sub => {
      (sub.answers || []).forEach(ans => {
        const idx = ans.question_index - 1;
        if (idx >= 0 && idx < questionCount) {
          questionTotals[idx] += ans.score || 0;
          questionCounts[idx]++;
        }
      });
    });

    const questionAnalytics = questionTotals.map((total, i) => ({
      question: `Q${i + 1}`,
      avg_score: questionCounts[i]
        ? Math.round(total / questionCounts[i])
        : 0
    }));

    // 6️⃣ Student-wise submission list
    const studentSubmissions = students.map(stu => {
      const sub = submissions.find(
        s => s.student_id && s.student_id._id.toString() === stu._id.toString()
      );

      if (!sub) {
        return {
          student_name: `${stu.first_name} ${stu.last_name}`,
          roll_no: stu.roll_number,
          status: "Pending"
        };
      }

      return {
        student_name: `${stu.first_name} ${stu.last_name}`,
        roll_no: stu.roll_number,
        status: "Submitted",
        total_score: sub.total_score || 0,
        answers: sub.answers || []
      };
    });

    // 7️⃣ Final response (UI-ready)
    res.json({
      summary: {
        total_students: students.length,
        submitted: submissions.length,
        pending: students.length - submissions.length
      },
      question_analytics: questionAnalytics,
      student_submissions: studentSubmissions
    });

  } catch (error) {
    console.error("Homework analytics error:", error);
    res.status(500).json({ message: "Failed to load analytics" });
  }
};

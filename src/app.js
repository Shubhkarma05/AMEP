const express = require("express");
const app = express();


// Middleware
app.use(express.json());

// Test route (VERY IMPORTANT)
app.get("/", (req, res) => {
  res.send("AMEP Backend is running");
});

// Workload module (can be empty now)
app.use(
  "/api/admin/workload",
  require("./modules/workloadBalance/workload.routes")
);

app.use(
  "/api/teacher/classes",
  require("./modules/teacher/classes/class.routes")
);

app.use(
  "/api/teacher/curriculum",
  require("./modules/teacher/curriculum/curriculum.routes")
);

app.use("/api/auth", require("./modules/auth/auth.routes"));

app.use("/api/admin", require("./modules/admin/teacher/admin.teacher.routes"));

app.use(
  "/api/admin",
  require("./modules/admin/class/admin.class.routes")
);

app.use(
  "/api/admin",
  require("./modules/admin/student/admin.student.routes")
);

app.use(
  "/api/teacher/homework",
  require("./modules/teacher/homework/homework.routes")
);

app.use(
  "/api/dev/submission",
  require("./modules/student/homeworkSubmission/homeworkSubmission.routes")
);

app.use("/api/teacher/quiz", require("./modules/teacher/quiz/quiz.routes"));
app.use("/api/student/quiz", require("./modules/student/quizSubmission/quizSubmission.routes"));

app.use("/api/teacher/assignment", require("./modules/teacher/assignment/assignment.routes"));
app.use("/api/student/assignment", require("./modules/student/assignmentSubmission/assignmentSubmission.routes"));

app.use(
  "/api/student/homeworkSubmission",
  require("./modules/student/homeworkSubmission/homeworkSubmission.routes")
);

app.use(
  "/api/teacher/projects",
  require("./modules/teacher/projects/project.routes")
);

app.use(
  "/api/teacher/exams",
  require("./modules/teacher/exams/exam.routes")
);

app.use("/uploads", express.static("src/uploads"));

app.use(
  "/api/teacher/courses",
  require("./modules/teacher/courses/course.routes")
);

app.use(
  "/api/teacher/analytics",
  require("./modules/teacher/analytics/analytics.routes")
);

app.use("/api/teacher/timetable", require("./modules/teacher/timetable/timetable.routes"));

module.exports = app;

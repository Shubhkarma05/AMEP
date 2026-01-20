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

module.exports = app;

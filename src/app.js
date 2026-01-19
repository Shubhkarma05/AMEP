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

module.exports = app;

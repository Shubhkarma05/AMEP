const mongoose = require("mongoose");

const classSchema = new mongoose.Schema({
  name: String,
  students: Number,
  hoursPerWeek: Number
});

const teacherSchema = new mongoose.Schema({
  name: String,
  maxWeeklyHours: {
    type: Number,
    default: 40
  },
  classes: [classSchema]
});

module.exports = mongoose.model("Teacher", teacherSchema);

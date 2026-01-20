const mongoose = require("mongoose");

const classSchema = new mongoose.Schema({
  name: String,        // 5B, 8A
  subject: String,     // Math, Science
  academicYear: String,
  teacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Teacher"
  }
});

module.exports = mongoose.model("Class", classSchema);

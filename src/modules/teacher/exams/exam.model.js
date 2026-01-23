const mongoose = require("mongoose");

const studentMarkSchema = new mongoose.Schema({
  student_id: String,   // frontend id
  name: String,
  rollNo: String,
  marks: Number
});

const examSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,

    class_id: {
      type: String,   // "10A", "10C"
      required: true
    },

    subject: String,

    exam_date: Date,
    duration: String,
    total_marks: Number,

    marks_file: String, // uploaded file path (optional)

    student_marks: [studentMarkSchema],

    created_by_teacher_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AuthUser"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Exam", examSchema);

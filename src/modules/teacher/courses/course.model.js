const mongoose = require("mongoose");

const enrollmentSchema = new mongoose.Schema({
  student_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true
  },
  enrolled: {
    type: Boolean,
    default: false
  },
  enrolled_at: Date,
  progress: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  }
});

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,

    class_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Class",
      required: true
    },

    subject: String,

    duration: String,
    course_link: { type: String, required: true },
    instructor: String,
    platform: String,
    total_lessons: Number,

    enrollments: [enrollmentSchema],

    created_by_teacher_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AuthUser",
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Course", courseSchema);

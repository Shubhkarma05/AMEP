const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  question_text: String,
  question_file: String,   // image/pdf path
  answer_text: String,
  answer_file: String,
  max_score: Number
});

const homeworkSchema = new mongoose.Schema(
  {
    class_id: {
      type: String,        // STRING to match UI & Student model
      required: true
    },

    subject: String,
    topic: String,

    due_date: Date,
    total_score: Number,

    questions: [questionSchema],

    created_by_teacher_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AuthUser"
    },

    is_ai_generated: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Homework", homeworkSchema);

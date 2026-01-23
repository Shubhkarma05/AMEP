const mongoose = require("mongoose");

const assignmentQuestionSchema = new mongoose.Schema({
  question: String,
  answer_guidelines: String,
  maxScore: Number,
  questionAttachment: String
});

const assignmentSchema = new mongoose.Schema({
  topic: String,
  class_id: String,
  subject: String,
  submission_date: Date,
  total_score: Number,
  is_ai_generated: Boolean,
  created_by_teacher_id: mongoose.Schema.Types.ObjectId,
  questions: [assignmentQuestionSchema],
  isAccessOpen: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model("Assignment", assignmentSchema);

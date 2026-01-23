// modules/teacher/quiz/quiz.model.js
const mongoose = require("mongoose");

const quizQuestionSchema = new mongoose.Schema({
  question: String,
  options: [
    {
      text: String,
      isCorrect: Boolean
    }
  ],
  maxScore: Number,
  questionAttachment: String
});

const quizSchema = new mongoose.Schema({
  topic: String,
  class_id: String,
  subject: String,
  submission_date: Date,
  duration: Number,
  total_score: Number,
  is_ai_generated: Boolean,
  created_by_teacher_id: mongoose.Schema.Types.ObjectId,
  questions: [quizQuestionSchema],
  isAccessOpen: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model("Quiz", quizSchema);

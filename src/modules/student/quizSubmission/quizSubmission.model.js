const mongoose = require("mongoose");

const quizSubmissionSchema = new mongoose.Schema({
  quiz_id: mongoose.Schema.Types.ObjectId,
  student_id: mongoose.Schema.Types.ObjectId,
  answers: [
    {
      question_index: Number,
      selected_option: String,
      score: Number
    }
  ],
  total_score: Number,
  submitted_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("QuizSubmission", quizSubmissionSchema);

const mongoose = require("mongoose");

const answerSchema = new mongoose.Schema({
  question_index: Number,
  answer_text: String,
  score: Number
});

const submissionSchema = new mongoose.Schema(
  {
    homework_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Homework",
      required: true
    },

    student_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true
    },

    answers: [answerSchema],

    total_score: Number
  },
  { timestamps: true }
);

module.exports = mongoose.model("HomeworkSubmission", submissionSchema);

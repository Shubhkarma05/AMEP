const mongoose = require("mongoose");

const assignmentSubmissionSchema = new mongoose.Schema({
  assignment_id: mongoose.Schema.Types.ObjectId,
  student_id: mongoose.Schema.Types.ObjectId,
  answer_text: String,
  attachment: String,
  total_score: Number,
  submitted_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("AssignmentSubmission", assignmentSubmissionSchema);

const mongoose = require("mongoose");

const curriculumSchema = new mongoose.Schema({
  classId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Class"
  },
  title: String,
  description: String,
  duration: String, // "4 weeks"
  status: {
    type: String,
    enum: ["Planned", "In Progress", "Completed"],
    default: "Planned"
  },
  learningObjectives: [String],
  topics: [String],

  // FUTURE AI SUPPORT
  aiGenerated: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

module.exports = mongoose.model("CurriculumModule", curriculumSchema);

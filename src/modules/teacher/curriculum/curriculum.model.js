const mongoose = require("mongoose");

const topicSchema = new mongoose.Schema({
  name: String,
  is_rescheduled: {
    type: Boolean,
    default: false
  }
});

const chapterSchema = new mongoose.Schema({
  name: String,
  topics: [topicSchema]
});

const curriculumSchema = new mongoose.Schema(
  {
    class_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Class",
      required: true
    },

    subject: String,
    academic_year: String,
    deadline: String,
    learning_outcome: String,
    chapters: [chapterSchema]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Curriculum", curriculumSchema);

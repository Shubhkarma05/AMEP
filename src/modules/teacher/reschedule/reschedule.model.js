const mongoose = require("mongoose");

const rescheduleSchema = new mongoose.Schema(
  {
    teacher_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Teacher"
    },

    class_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Class"
    },

    topic_id: mongoose.Schema.Types.ObjectId,
    reason: String,

    type: {
      type: String,
      enum: ["merge", "extra"]
    },

    old_day: String,
    old_time: String,
    new_day: String,
    new_time: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Reschedule", rescheduleSchema);

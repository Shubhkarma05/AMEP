const mongoose = require("mongoose");

const timetableSchema = new mongoose.Schema(
  {
    teacher_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Teacher",
      required: true
    },

    class_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Class",
      required: true
    },

    day: {
      type: String,
      enum: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      required: true
    },

    time: {
      type: String, // "10:00 AM"
      required: true
    },

    room: String,

    topic_id: {
      type: mongoose.Schema.Types.ObjectId
    },

    is_rescheduled: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Timetable", timetableSchema);

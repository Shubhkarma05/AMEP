const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema(
  {
    authUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AuthUser",
      required: true
    },

    name: { type: String, required: true },

    subjects: [String],

    classes: [
      {
        class_id: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Class",
          required: true
        },
        subject: String,
        hoursPerWeek: Number
      }
    ],

    maxWeeklyHours: {
      type: Number,
      default: 40
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Teacher", teacherSchema);

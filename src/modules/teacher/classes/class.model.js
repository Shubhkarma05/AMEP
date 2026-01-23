const mongoose = require("mongoose");

const classSchema = new mongoose.Schema(
  {
    class_name: {
      type: String,
      required: true
    },

    academic_year: {
      type: String,
      required: true
    },

    department: {
      type: String,
      required: true
    },

    course: {
      type: String,
      required: true
    },

    section: {
      type: String,
      required: true
    },

    subject: {
      type: String,
      required: true
    },

    teacher_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Teacher",
      required: true
    },

    max_students: {
      type: Number,
      default: 40
    },

    status: {
      type: String,
      enum: ["Active", "Archived"],
      default: "Active"
    },

    created_by_admin_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AuthUser"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Class", classSchema);

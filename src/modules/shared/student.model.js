const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    first_name: { type: String, required: true },
    last_name: { type: String, required: true },

    gender: { type: String },
    date_of_birth: { type: Date },

    phone_number: { type: String },
    profile_photo: { type: String },

    student_id: { type: String, unique: true, required: true },

    department: { type: String },
    course: { type: String },
    year_or_semester: { type: String },
    section: { type: String },
    batch_year: { type: String },

    parent_name: { type: String },
    parent_phone: { type: String },
    parent_email: { type: String },

    // 🔑 CLASS ASSIGNMENT
    class_id: {
  type: String,   // e.g. "10A", "10B", "10C"
  required: true
},


    created_by_admin_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AuthUser"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);

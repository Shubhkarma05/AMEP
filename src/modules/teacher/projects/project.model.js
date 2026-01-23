const mongoose = require("mongoose");

/* ---------- Sub Schemas ---------- */

const memberSchema = new mongoose.Schema({
  student_id: String,           // frontend id
  name: String,
  rollNo: String,
  isLeader: Boolean
});

const milestoneSchema = new mongoose.Schema({
  title: String,
  dueDate: Date,
  completed: { type: Boolean, default: false }
});

const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  assignedTo: String,           // student_id
  assignedToName: String,
  deadline: Date,
  status: {
    type: String,
    enum: ["pending", "in-progress", "completed"],
    default: "pending"
  }
});

const artifactSchema = new mongoose.Schema({
  title: String,
  type: { type: String, enum: ["file", "link"] },
  url: String,
  addedBy: String,
  addedAt: Date
});

const updateSchema = new mongoose.Schema({
  author: String,
  content: String,
  timestamp: String,
  attachments: [String]
});

const reviewSchema = new mongoose.Schema({
  reviewer: String,
  reviewee: String,
  tasksOnTime: Number,
  communication: Number,
  helpfulness: Number,
  comments: String
});

/* ---------- Main Project Schema ---------- */

const projectSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    startDate: Date,
    dueDate: Date,

    class_id: String, // "10A", "10C"
    subject: String,

    members: [memberSchema],
    milestones: [milestoneSchema],
    tasks: [taskSchema],
    artifacts: [artifactSchema],
    updates: [updateSchema],
    reviews: [reviewSchema],

    created_by_teacher_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AuthUser"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);

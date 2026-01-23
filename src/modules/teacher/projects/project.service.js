const Project = require("./project.model");

exports.createProject = (data) => Project.create(data);

exports.getProjectsByTeacher = (teacherId) =>
  Project.find({ created_by_teacher_id: teacherId });

exports.getProjectById = (id) => Project.findById(id);

exports.updateProject = (id, data) =>
  Project.findByIdAndUpdate(id, data, { new: true });

exports.deleteProject = (id) => Project.findByIdAndDelete(id);

exports.addTask = (id, task) =>
  Project.findByIdAndUpdate(
    id,
    { $push: { tasks: task } },
    { new: true }
  );

exports.addReview = (id, review) =>
  Project.findByIdAndUpdate(
    id,
    { $push: { reviews: review } },
    { new: true }
  );

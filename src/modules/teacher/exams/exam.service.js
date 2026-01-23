const Exam = require("./exam.model");

exports.createExam = (data) => Exam.create(data);

exports.getExamsByTeacher = (teacherId) =>
  Exam.find({ created_by_teacher_id: teacherId });

exports.getExamById = (id) => Exam.findById(id);

exports.updateExam = (id, data) =>
  Exam.findByIdAndUpdate(id, data, { new: true });

exports.deleteExam = (id) => Exam.findByIdAndDelete(id);

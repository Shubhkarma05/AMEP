const Course = require("./course.model");
const Student = require("../../shared/student.model");

exports.createCourse = async (data) => {
  // fetch students of class
  const students = await Student.find({ class_id: data.class_id });

  data.enrollments = students.map(stu => ({
    student_id: stu._id,
    enrolled: false,
    progress: 0
  }));

  return await Course.create(data);
};

exports.getCoursesByTeacher = async (teacherId) => {
  return await Course.find({ created_by_teacher_id: teacherId })
    .populate("class_id", "class_name")
    .sort({ createdAt: -1 });
};

exports.getCourseById = async (courseId) => {
  return await Course.findById(courseId)
    .populate("class_id", "class_name")
    .populate("enrollments.student_id", "first_name last_name roll_number");
};

exports.updateCourse = async (courseId, data) => {
  return await Course.findByIdAndUpdate(courseId, data, { new: true });
};

exports.deleteCourse = async (courseId) => {
  return await Course.findByIdAndDelete(courseId);
};

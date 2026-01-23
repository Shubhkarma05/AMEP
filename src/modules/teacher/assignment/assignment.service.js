const Assignment = require("./assignment.model");
const AssignmentSubmission = require("../../student/assignmentSubmission/assignmentSubmission.model");
const Student = require("../../shared/student.model");

exports.createAssignment = async (data) => Assignment.create(data);

exports.getAssignmentByClass = async (classId) =>
  Assignment.find({ class_id: classId });

exports.getAssignmentAnalytics = async (assignmentId) => {
  const assignment = await Assignment.findById(assignmentId);
  const students = await Student.find({ class_id: assignment.class_id });
  const submissions = await AssignmentSubmission.find({ assignment_id: assignmentId });

  return {
    total_students: students.length,
    submitted: submissions.length,
    pending: students.length - submissions.length
  };
};

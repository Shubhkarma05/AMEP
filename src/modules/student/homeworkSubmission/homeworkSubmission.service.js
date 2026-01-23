const Submission = require("./homeworkSubmission.model");

exports.createSubmission = async (data) => {
  return await Submission.create(data);
};

exports.getByHomework = async (homeworkId) => {
  return await Submission.find({ homework_id: homeworkId })
    .populate("student_id", "first_name last_name roll_number");
};

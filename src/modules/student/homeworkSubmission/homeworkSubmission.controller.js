const service = require("./homeworkSubmission.service");

exports.createSubmission = async (req, res) => {
  try {
    const submission = await service.createSubmission({
      ...req.body,
      student_id: req.user.userId
    });

    res.json(submission);
  } catch (error) {
    console.error("Create submission error:", error);
    res.status(500).json({ message: "Failed to submit homework" });
  }
};

const service = require("./analytics.service");

exports.overview = async (req, res) => {
  try {
    const data = await service.getOverview(req.query);
    res.json(data);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Failed to load overview" });
  }
};

exports.performance = async (req, res) => {
  try {
    res.json(await service.getPerformance(req.query));
  } catch {
    res.status(500).json({ message: "Failed to load performance" });
  }
};

exports.students = async (req, res) => {
  try {
    res.json(await service.getStudents(req.query));
  } catch {
    res.status(500).json({ message: "Failed to load students analytics" });
  }
};

exports.assessments = async (req, res) => {
  try {
    res.json(await service.getAssessments(req.query));
  } catch {
    res.status(500).json({ message: "Failed to load assessments analytics" });
  }
};

exports.courses = async (req, res) => {
  try {
    res.json(await service.getCourses(req.query));
  } catch {
    res.status(500).json({ message: "Failed to load courses analytics" });
  }
};

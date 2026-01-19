const service = require("./workload.service");

exports.getOverview = async (req, res) => {
  const data = await service.getOverview();
  res.json(data);
};

exports.getDistribution = async (req, res) => {
  const data = await service.getDistribution();
  res.json(data);
};

exports.getIndividualTeacher = async (req, res) => {
  const data = await service.getIndividual(req.params.id);

  if (!data) {
    return res.status(404).json({ message: "Teacher not found" });
  }

  res.json(data);
};

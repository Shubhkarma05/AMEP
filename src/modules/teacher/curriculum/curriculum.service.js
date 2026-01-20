const Curriculum = require("./curriculum.model");

exports.getModulesByClass = async (classId) => {
  return await Curriculum.find({ classId });
};

exports.addModule = async (classId, data) => {
  return await Curriculum.create({
    classId,
    ...data,
    aiGenerated: false
  });
};

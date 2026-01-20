const service = require("./curriculum.service");

exports.getModules = async (req, res) => {
  const modules = await service.getModulesByClass(req.params.classId);
  res.json(modules);
};

exports.addModule = async (req, res) => {
  const module = await service.addModule(req.params.classId, req.body);
  res.json(module);
};

/*
 FUTURE AI MODULE INGESTION
 exports.addModuleUsingAI = async (req, res) => {
   // TODO: Upload syllabus
   // TODO: Call AI
   // TODO: Convert to modules
 };
*/

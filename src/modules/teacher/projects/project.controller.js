const service = require("./project.service");

/* =====================
   CREATE PROJECT
===================== */
exports.createProject = async (req, res) => {
  try {
    const teacherId = req.user.userId;

    const project = await service.createProject({
      ...req.body,
      created_by_teacher_id: teacherId
    });

    res.json(project);
  } catch (err) {
    res.status(500).json({ message: "Failed to create project" });
  }
};

/* =====================
   GET ALL PROJECTS
===================== */
exports.getProjects = async (req, res) => {
  const projects = await service.getProjectsByTeacher(req.user.userId);
  res.json(projects);
};

/* =====================
   GET SINGLE PROJECT
===================== */
exports.getProjectById = async (req, res) => {
  const project = await service.getProjectById(req.params.id);
  res.json(project);
};

/* =====================
   UPDATE PROJECT
===================== */
exports.updateProject = async (req, res) => {
  const project = await service.updateProject(req.params.id, req.body);
  res.json(project);
};

/* =====================
   DELETE PROJECT
===================== */
exports.deleteProject = async (req, res) => {
  await service.deleteProject(req.params.id);
  res.json({ message: "Project deleted" });
};

/* =====================
   ADD TASK
===================== */
exports.addTask = async (req, res) => {
  const project = await service.addTask(req.params.id, req.body);
  res.json(project);
};

/* =====================
   ADD REVIEW
===================== */
exports.addReview = async (req, res) => {
  const project = await service.addReview(req.params.id, req.body);
  res.json(project);
};

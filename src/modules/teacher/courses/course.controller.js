const service = require("./course.service");

exports.createCourse = async (req, res) => {
  try {
    const teacherId = req.user.userId;

    const course = await service.createCourse({
      ...req.body,
      created_by_teacher_id: teacherId
    });

    res.json(course);
  } catch (err) {
    console.error("Create course error:", err);
    res.status(500).json({ message: "Failed to create course" });
  }
};

exports.getMyCourses = async (req, res) => {
  try {
    const courses = await service.getCoursesByTeacher(req.user.userId);
    res.json(courses);
  } catch {
    res.status(500).json({ message: "Failed to fetch courses" });
  }
};

exports.getCourseDetails = async (req, res) => {
  try {
    const course = await service.getCourseById(req.params.courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.json(course);
  } catch {
    res.status(500).json({ message: "Failed to load course" });
  }
};

exports.updateCourse = async (req, res) => {
  try {
    const course = await service.updateCourse(req.params.courseId, req.body);
    res.json(course);
  } catch {
    res.status(500).json({ message: "Failed to update course" });
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    await service.deleteCourse(req.params.courseId);
    res.json({ message: "Course deleted" });
  } catch {
    res.status(500).json({ message: "Failed to delete course" });
  }
};

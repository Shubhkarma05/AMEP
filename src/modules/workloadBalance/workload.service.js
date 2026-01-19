const Teacher = require("../shared/teacher.model");
const { calculateWorkload } = require("./workload.utils");

exports.getOverview = async () => {
  const teachers = await Teacher.find();

  let optimal = 0, overloaded = 0, underutilized = 0;

  teachers.forEach(t => {
    const { status } = calculateWorkload(t);
    if (status === "Optimal") optimal++;
    if (status === "Overloaded") overloaded++;
    if (status === "Underutilized") underutilized++;
  });

  return { optimal, overloaded, underutilized };
};

exports.getDistribution = async () => {
  const teachers = await Teacher.find();

  return teachers.map(t => {
    const { workloadPercentage } = calculateWorkload(t);
    return {
      name: t.name,
      workloadPercentage
    };
  });
};

exports.getIndividual = async (teacherId) => {
  const teacher = await Teacher.findById(teacherId);
  if (!teacher) return null;

  return {
    name: teacher.name,
    ...calculateWorkload(teacher)
  };
};

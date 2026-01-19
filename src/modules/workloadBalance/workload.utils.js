exports.calculateWorkload = (teacher) => {
  const totalClasses = teacher.classes.length;

  const totalStudents = teacher.classes.reduce(
    (sum, cls) => sum + cls.students, 0
  );

  const totalHours = teacher.classes.reduce(
    (sum, cls) => sum + cls.hoursPerWeek, 0
  );

  const avgStudents =
    totalClasses === 0 ? 0 : Math.round(totalStudents / totalClasses);

  const workloadPercentage = Math.round(
    (totalHours / teacher.maxWeeklyHours) * 100
  );

  let status = "Optimal";
  if (workloadPercentage > 90) status = "Overloaded";
  else if (workloadPercentage < 50) status = "Underutilized";

  return {
    totalClasses,
    totalStudents,
    avgStudents,
    totalHours,
    workloadPercentage,
    status
  };
};

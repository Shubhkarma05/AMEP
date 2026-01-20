const bcrypt = require("bcryptjs");
const AuthUser = require("../../auth/auth.model");
const Teacher = require("../../shared/teacher.model");

exports.registerTeacher = async (data) => {
  const hashedPassword = await bcrypt.hash(data.password, 10);

  const authUser = await AuthUser.create({
    email: data.email,
    password: hashedPassword,
    role: "teacher"
  });

  const teacher = await Teacher.create({
    authUserId: authUser._id,
    first_name: data.first_name,
    last_name: data.last_name,
    gender: data.gender,
    date_of_birth: data.date_of_birth,
    phone_number: data.phone_number,
    employee_id: data.employee_id,
    department: data.department,
    designation: data.designation,
    subjects_assigned: data.subjects_assigned,
    qualification: data.qualification,
    experience_years: data.experience_years,
    joining_date: data.joining_date,
    class_handled: data.class_handled
  });

  return teacher;
};

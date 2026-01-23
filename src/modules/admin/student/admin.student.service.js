const bcrypt = require("bcryptjs");
const AuthUser = require("../../auth/auth.model");
const Student = require("../../shared/student.model");

exports.createStudent = async (data, adminId) => {
  // 1️⃣ Create login account
  const hashedPassword = await bcrypt.hash(data.password, 10);

  const authUser = await AuthUser.create({
    email: data.email,
    password: hashedPassword,
    role: "student"
  });

  // 2️⃣ Create student profile
  const student = await Student.create({
    authUserId: authUser._id,

    first_name: data.first_name,
    last_name: data.last_name,
    gender: data.gender,
    date_of_birth: data.date_of_birth,
    phone_number: data.phone_number,

    student_id: data.student_id,
    department: data.department,
    course: data.course,
    section: data.section,
    batch_year: data.batch_year,

    parent_name: data.parent_name,
    parent_phone: data.parent_phone,
    parent_email: data.parent_email,

    class_id: data.class_id,
    created_by_admin_id: adminId
  });

  return student;
};
